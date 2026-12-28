#!/bin/bash
set -eu
repo="$HOME/Projects/atlas"

git_at() { /usr/bin/git -C "$repo" "$@"; }
in_history() {
    local status
    git_at merge-base --is-ancestor "$1" "$2" && return 0
    status=$?
    if [[ $status != 1 ]]; then exit "$status"; fi
    return 1
}

if ! git_at rev-parse --show-toplevel >/dev/null 2>&1; then
    echo 'Set repo in commits.sh to the path of a Git checkout.' >&2
    exit 1
fi

head=$(git_at rev-parse --verify -q HEAD) || {
    echo '{"icon":"git-commit-horizontal","text":"No commits","menu":{"text":"This checkout has no commits yet."}}'
    exit 0
}
short_head=$(git_at rev-parse --short=7 "$head")
branch_ref=$(git_at symbolic-ref --quiet HEAD || true)
branch=${branch_ref#refs/heads/}
tips=("$head")
summary="Detached HEAD at $short_head"
upstream_hash=''
upstream_name=''
upstream_only='Upstream only'
if [[ -n "$branch" ]]; then
    summary="HEAD → $branch · $short_head"
    upstream_ref=$(git_at for-each-ref --format='%(upstream)' "$branch_ref")
    if [[ -z "$upstream_ref" ]]; then
        summary+=$'\nNo upstream configured'
    elif upstream_hash=$(git_at rev-parse --verify -q "$upstream_ref^{commit}"); then
        tips+=("$upstream_hash")
        upstream_name=${upstream_ref#refs/heads/}
        if [[ "$upstream_ref" == refs/remotes/* ]]; then
            upstream_name=${upstream_ref#refs/remotes/}
            upstream_only='Remote only'
        fi
        summary+=$'\n'"Upstream → $upstream_name · $(git_at rev-parse --short=7 "$upstream_hash")"
    else
        summary+=$'\nConfigured upstream unavailable'
    fi
fi

shallow=$(git_at rev-parse --is-shallow-repository)
if [[ "$shallow" == true && -n "$upstream_hash" ]]; then
    summary+=$'\nShallow history: membership labels hidden'
fi

history=$(git_at log --date-order -n 8 --no-show-signature --abbrev=7 --format='%H%x09%h%x09%s' "${tips[@]}" --)
rows=()
while IFS=$'\t' read -r hash short subject; do
    detail=$short
    if [[ -n "$upstream_hash" && "$shallow" == false ]]; then
        if ! in_history "$hash" "$head"; then
            detail+=" · $upstream_only"
        elif in_history "$hash" "$upstream_hash"; then
            detail+=' · Both branches'
        else
            detail+=' · Local only'
        fi
    fi
    if [[ "$hash" == "$head" ]]; then detail+=' · HEAD'; fi
    if [[ "$hash" == "$upstream_hash" ]]; then detail+=" · $upstream_name"; fi
    rows+=("${subject:0:100}" "$detail")
done <<< "$history"

/usr/bin/perl -MJSON::PP -MEncode=decode -e '
    my ($short, $summary, @rows) = map { decode("UTF-8", $_) } @ARGV;
    my @items;
    while (@rows) {
        my ($subject, $detail) = splice @rows, 0, 2;
        push @items, { title => $subject || "(no subject)", detail => $detail };
    }
    print encode_json({icon => "git-commit-horizontal", text => $short,
                       menu => {text => $summary, items => \@items}});
' -- "$short_head" "$summary" "${rows[@]}"

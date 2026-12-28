#!/bin/bash
set -eo pipefail
export PATH="/opt/homebrew/bin:/usr/local/bin:${PATH:-/usr/bin:/bin}"
export GH_PROMPT_DISABLED=1
repo="HyperTray/hypertray"
workflow="build.yml"

if [[ ${1:-} == open-failure ]]; then
    url=$(gh run list -R "$repo" -w "$workflow" --status failure --limit 1 \
        --json url --jq '.[0].url // empty')
    if [[ -z "$url" ]]; then
        printf 'status: No failed runs found\n'
        exit 0
    fi
    /usr/bin/open "$url"
    printf 'status: Opened failed run\n'
    exit 0
fi

gh run list -R "$repo" -w "$workflow" --limit 4 \
    --json number,headBranch,status,conclusion,createdAt \
    --jq '
    def runstate:
        if .status == "in_progress" then "Running"
        elif .status != "completed" then .status
        elif .conclusion == "success" then "Passed"
        elif .conclusion == "failure" then "Failed"
        else .conclusion end;
    {
        text: (if length > 0 then (.[0] | runstate) else "No runs" end),
        icon: "git-pull-request",
        menu: {
            text: "Recent workflow runs",
            items: map({
                title: ("#" + (.number | tostring) + " · " + runstate),
                detail: .headBranch,
                timestamp: .createdAt
            }),
            actions: [{id:"failed", title:"Open latest failed run"}]
        }
    }'

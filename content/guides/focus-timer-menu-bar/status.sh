#!/bin/bash
set -eu
dir="$HOME/Library/Application Support/HyperTray Recipes/Focus"
file="$dir/end"
end=0
if [[ -f "$file" ]]; then
    read -r end < "$file" || end=0
fi
[[ "$end" =~ ^([1-9][0-9]{0,10}|0)$ ]] || end=0
now=$(/bin/date +%s)
if (( end > now )); then
    minutes=$(( (end - now + 59) / 60 ))
    finish=$(/bin/date -r "$end" '+%H:%M')
    printf '{"icon":"timer","text":"%dm","menu":{"text":"Focus session ends at %s","actions":[{"id":"cancel","title":"Cancel session"}]}}\n' "$minutes" "$finish"
else
    label="Focus"
    summary="Ready for a 25-minute session."
    if (( end > 0 )); then
        label="Done"
        summary="Your 25 minutes are up."
        # Only the check that removes this session's marker gets to announce it.
        if /bin/rm "$dir/pending-$end" 2>/dev/null; then
            /usr/bin/say 'Time for a break.' </dev/null >/dev/null 2>&1 &
            /usr/bin/osascript -e 'display notification "Your 25 minutes are up." with title "Focus timer"' </dev/null >/dev/null 2>&1 &
        fi
    fi
    printf '{"icon":"timer","text":"%s","menu":{"text":"%s","actions":[{"id":"start","title":"Start 25 minutes"}]}}\n' "$label" "$summary"
fi

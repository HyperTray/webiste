#!/bin/bash
set -eu
umask 077
dir="$HOME/Library/Application Support/HyperTray Recipes/Focus"
mkdir -p "$dir"
now=$(/bin/date +%s)
if [[ -f "$dir/end" ]] && read -r previous < "$dir/end"; then
    if [[ "$previous" =~ ^[1-9][0-9]{0,10}$ ]] && (( previous > now )); then
        echo 'status: Timer already running'
        exit 0
    fi
fi
deadline=$((now + 25 * 60))
temp=$(/usr/bin/mktemp "$dir/end.XXXXXX")
trap 'rm -f "$temp"' EXIT
printf '%s\n' "$deadline" > "$temp"
# Arm this deadline before making it visible to the monitor.
/bin/rm -f "$dir"/pending-*
: > "$dir/pending-$deadline"
/bin/mv -f "$temp" "$dir/end"
echo 'status: Started 25 minutes'

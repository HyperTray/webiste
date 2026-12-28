#!/bin/bash
set -eu
dir="$HOME/Library/Application Support/HyperTray Recipes/Focus"
/bin/rm -f "$dir"/pending-* "$dir/end"
echo 'status: Timer cleared'

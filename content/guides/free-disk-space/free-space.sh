#!/bin/bash
set -o pipefail
export LC_ALL=C

/bin/df -Pk "$HOME" | /usr/bin/awk 'NR == 2 {
    gib = $4 / 1048576
    label = gib < 1024 ? sprintf("%.1f GiB", gib) : sprintf("%.1f TiB", gib / 1024)
    printf "{\"icon\":\"hard-drive\",\"text\":\"%s\"}\n", label
}'

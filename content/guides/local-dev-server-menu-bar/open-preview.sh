#!/bin/bash
set -eu
folder=$(cd "$(dirname "$0")" && pwd)
exec /bin/bash "$folder/server.sh" open-preview

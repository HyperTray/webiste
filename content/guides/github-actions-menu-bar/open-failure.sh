#!/bin/bash
set -eu
folder=$(cd "$(dirname "$0")" && pwd)
exec /bin/bash "$folder/ci.sh" open-failure

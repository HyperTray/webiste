#!/bin/bash
# Keep this file and local-ip.sh together.
exec /bin/bash -- "$(/usr/bin/dirname "$0")/local-ip.sh" copy

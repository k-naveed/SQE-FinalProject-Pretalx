#!/usr/bin/env bash
# Start the development server. PORT defaults to 8000 for existing workflows.
set -euo pipefail
source "$(dirname "$0")/_env.sh"
require_redis
exec $MANAGE runserver "0.0.0.0:${PORT:-8000}"

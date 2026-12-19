#!/bin/sh
set -eu

# Instala ui-design-craft estilo plugin/caveman: vault + puntero + @IDs.
# Uso: sh install.sh [--dry-run|--uninstall]

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
exec python3 "$SCRIPT_DIR/scripts/install_vault.py" \
  --library ui-design-craft \
  --source "$SCRIPT_DIR/skills" \
  "$@"

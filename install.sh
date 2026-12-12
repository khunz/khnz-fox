#!/usr/bin/env bash
#
# khunz-fox installer
# https://github.com/khunz/khunz-fox
#
# Copies user.js and chrome/ into a Firefox profile you choose.
# Anything already there is renamed with a timestamp, never overwritten.
#
# Usage:
#   ./install.sh                  pick a profile from a list
#   ./install.sh /path/to/profile install into a specific profile folder
#
# Written for the bash that ships with macOS (3.2), so it avoids newer
# bash features. Also works on Linux.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STAMP="$(date +%Y%m%d-%H%M%S)"

die() { printf 'Error: %s\n' "$*" >&2; exit 1; }

# --- 1. Check the repo files are here ---------------------------------------
[ -f "$SCRIPT_DIR/user.js" ] || die "user.js not found next to install.sh. Run this from inside the downloaded repo."
[ -d "$SCRIPT_DIR/chrome" ]  || die "chrome/ folder not found next to install.sh. Run this from inside the downloaded repo."

# --- 2. Firefox must be closed -----------------------------------------------
# Firefox reads these files at startup and writes its settings on quit, so
# installing while it runs can be ignored or overwritten.
if pgrep -x firefox >/dev/null 2>&1; then
  die "Firefox is running. Quit it completely (Cmd+Q on macOS) and run this again."
fi

# --- 3. Choose the profile ---------------------------------------------------
if [ "$#" -ge 1 ]; then
  TARGET="${1%/}"
  [ -d "$TARGET" ] || die "Folder not found: $TARGET"
else
  PROFILES_DIR=""
  case "$(uname -s)" in
    Darwin)
      PROFILES_DIR="$HOME/Library/Application Support/Firefox/Profiles" ;;
    Linux)
      for d in "$HOME/.mozilla/firefox" "$HOME/.config/mozilla/firefox"; do
        if [ -d "$d" ]; then PROFILES_DIR="$d"; break; fi
      done ;;
    *)
      die "Unsupported system. Copy user.js and chrome/ into your profile folder by hand (see README)." ;;
  esac
  [ -n "$PROFILES_DIR" ] && [ -d "$PROFILES_DIR" ] || die "No Firefox profiles folder found. Start Firefox once, quit it, and try again."

  # A folder is a real profile if Firefox has written prefs.js into it.
  # (Newer Firefox versions don't list every profile in profiles.ini,
  # so scanning the folders is more reliable.)
  PROFILES=()
  for d in "$PROFILES_DIR"/*/; do
    [ -f "${d}prefs.js" ] && PROFILES+=("${d%/}")
  done
  [ "${#PROFILES[@]}" -gt 0 ] || die "No profiles found in $PROFILES_DIR. Start Firefox once, quit it, and try again."

  echo "Firefox profiles found:"
  echo
  i=1
  for p in "${PROFILES[@]}"; do
    printf '  %d) %s\n' "$i" "$(basename "$p")"
    i=$((i + 1))
  done
  echo
  echo "Not sure which is which? In Firefox, open about:support and look at"
  echo "'Profile Folder' for the profile you want."
  echo

  # Read from the terminal even if the script itself was piped in.
  read -r -p "Install into which profile? [1-${#PROFILES[@]}]: " choice < /dev/tty
  case "$choice" in
    ''|*[!0-9]*) die "Please enter a number." ;;
  esac
  [ "$choice" -ge 1 ] && [ "$choice" -le "${#PROFILES[@]}" ] || die "Please enter a number between 1 and ${#PROFILES[@]}."
  TARGET="${PROFILES[$((choice - 1))]}"
fi

# --- 4. Confirm ---------------------------------------------------------------
echo
echo "This will install into:"
echo "  $TARGET"
echo "Any existing user.js and chrome/ there will be renamed with .bak-$STAMP."
read -r -p "Continue? [y/N]: " answer < /dev/tty
case "$answer" in
  y|Y|yes|YES) ;;
  *) echo "Cancelled. Nothing was changed."; exit 0 ;;
esac

# --- 5. Back up what's there ---------------------------------------------------
BACKUPS=""
for item in user.js chrome; do
  # -L catches symlinks (e.g. a development setup), even broken ones
  if [ -e "$TARGET/$item" ] || [ -L "$TARGET/$item" ]; then
    mv "$TARGET/$item" "$TARGET/$item.bak-$STAMP"
    BACKUPS="$BACKUPS  $item -> $item.bak-$STAMP"$'\n'
  fi
done

# --- 6. Copy the new files ------------------------------------------------------
cp "$SCRIPT_DIR/user.js" "$TARGET/user.js"
cp -R "$SCRIPT_DIR/chrome" "$TARGET/chrome"

# --- 7. Report ------------------------------------------------------------------
echo
echo "Installed."
if [ -n "$BACKUPS" ]; then
  echo
  echo "Backed up in the profile folder:"
  printf '%s' "$BACKUPS"
fi
cat << 'MSG'

Next steps:
  1. Start Firefox with this profile.
  2. Check it loaded: open about:config and search _user.js.parrot.
     It should say "SUCCESS: user.js loaded completely".
  3. Do the manual steps in the README (private-window search engine,
     recommended extensions, reviewing the personal-choice settings).

To undo: quit Firefox, delete user.js and chrome/ from the profile folder,
and rename the .bak files back. See "Uninstalling" in the README: some
settings stay in effect until you reset them.
MSG

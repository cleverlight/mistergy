#!/usr/bin/env bash
# With no arguments, fetch all remotes, fast-forward local main to local staging
# in place and push main to origin. This repository has no app or database to check.
#
# If the branches diverge, stop, preserve any commits unique to either branch
# and wait for the operator to realign main with staging before retrying.
#
# --help or -h prints usage. --dry-run describes the operations. Both exit 0
# without calling Git. Any unknown argument, even after a valid option, causes
# the script to exit 1 before printing a preview or calling Git.
set -euo pipefail

SOURCE_ENV="staging"
TARGET_ENV="main"
USAGE="merge-main: usage: merge-main.sh [--help|-h] [--dry-run]"

# validate every argument before acting on any option
HELP=0
DRY_RUN=0
for ARG in "$@"; do
    case "$ARG" in
        --help|-h) HELP=1 ;;
        --dry-run) DRY_RUN=1 ;;
        *)
            printf '%s\n' "merge-main: unknown argument: $ARG" "$USAGE" >&2
            exit 1
            ;;
    esac
done

if [ "$HELP" = 1 ]; then
    printf '%s\n' "$USAGE" "  --dry-run  print the branch operations without running git"
    exit 0
fi

if [ "$DRY_RUN" = 1 ]; then
    printf 'dry run: would fetch all remotes, fast-forward local %s to local %s, and push %s to origin.\n' \
        "$TARGET_ENV" "$SOURCE_ENV" "$TARGET_ENV"
    exit 0
fi

# resolve the repo from the script's own location so the git commands work from any cwd - invoked via
# ssh or `/push-prod`, the process cwd is often not this repo, and bare `git` then fails "not a git
# repository"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_DIR="$SCRIPT_DIR/../.."

git -C "$REPO_DIR" fetch --all
# advance the target branch to the source and push WITHOUT checking out the target. checking it out
# lets git overwrite or delete working-tree files that are gitignored but still tracked on the target.
# fetch . source:target fast-forwards the local target ref in place and exits nonzero if it is not a
# fast-forward (the same guard as merge --ff-only); the working tree never leaves the source branch.
git -C "$REPO_DIR" fetch . "$SOURCE_ENV:$TARGET_ENV"
git -C "$REPO_DIR" push origin "$TARGET_ENV"

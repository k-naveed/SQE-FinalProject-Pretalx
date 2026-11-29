#!/usr/bin/env bash
# Create the Member 3 triage labels in the current GitHub repository.
# Requires GitHub CLI (gh), an authenticated session, and repo label-write permission.
set -euo pipefail

command -v gh >/dev/null || { echo "GitHub CLI (gh) is required." >&2; exit 1; }
repo="${1:-}"
if [[ -z "$repo" ]]; then
  echo "Usage: $0 OWNER/REPOSITORY" >&2
  exit 2
fi

create_label() {
  local name="$1" color="$2" description="$3"
  gh label create "$name" --repo "$repo" --color "$color" --description "$description" --force
}

# Severity
create_label critical "b60205" "Critical severity"
create_label high "d93f0b" "High severity"
create_label medium "fbca04" "Medium severity"
create_label low "0e8a16" "Low severity"

# Priority
create_label P1 "b60205" "Priority 1"
create_label P2 "fbca04" "Priority 2"
create_label P3 "0e8a16" "Priority 3"

# Status
create_label new "c5def5" "Newly logged"
create_label open "1d76db" "Open and under investigation"
create_label fixed "0e8a16" "Fix implemented"
create_label retested "5319e7" "Fix retested"
create_label closed "6f42c1" "Closed"

# Category
create_label validation "d4c5f9" "Input and data validation"
create_label authorisation "0052cc" "Authentication and authorisation"
create_label state "b60205" "Workflow state and transition"
create_label usability "c2e0c6" "Usability"
create_label accessibility "5319e7" "Accessibility"

echo "Member 3 labels ensured in $repo"

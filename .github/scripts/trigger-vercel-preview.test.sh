#!/usr/bin/env bash
set -euo pipefail

script="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/trigger-vercel-preview.sh"

workdir="$(mktemp -d)"
trap 'rm -rf "$workdir"' EXIT

fake_bin="$workdir/bin"
mkdir -p "$fake_bin"

# curl stub: records the request URL and returns a canned success response.
cat >"$fake_bin/curl" <<EOF
#!/usr/bin/env bash
for arg in "\$@"; do
  case "\$arg" in
    https://*) echo "\$arg" >"$workdir/curl-url" ;;
  esac
done
printf '%s\n' '{"url":"posthog-com-abc123.vercel.app","id":"dpl_abc123"}'
echo 201
EOF
chmod +x "$fake_bin/curl"

output_file="$workdir/github-output"
: >"$output_file"

PATH="$fake_bin:$PATH" VERCEL_TOKEN=token VERCEL_TEAM_ID=team VERCEL_PROJECT_ID=project \
  GITHUB_OUTPUT="$output_file" "$script" "some-pr-branch" >/dev/null

if ! grep -Fq 'forceNew=1' "$workdir/curl-url"; then
  echo "FAIL: expected the Vercel deployment request to include forceNew=1"
  echo "  got: $(cat "$workdir/curl-url")"
  exit 1
fi

echo "Vercel preview trigger regression cases passed."

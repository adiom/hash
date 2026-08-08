#!/usr/bin/env bash
# Regression test: checks golden vectors plus C/JS parity.
# Exit status 0 = all passed, 1 = at least one mismatch.
set -u

cd "$(dirname "$0")"

pass=0
fail=0

check() {
  local label="$1" actual="$2" expected="$3"
  if [ "$actual" = "$expected" ]; then
    pass=$((pass + 1))
  else
    fail=$((fail + 1))
    printf '  FAIL %-34s got %-14s expected %s\n' "$label" "$actual" "$expected"
  fi
}

# Original golden vectors, changed only from uppercase to lowercase.
INPUTS=( "ADIOM" "adiomtimur" "Richu Scented candle 1" "Привет" "" "x" )
EXPECTED=( "lnn2b2ycaaaa" "yo3fp69ffox0" "o28aw95godsh" "1ly7y5007tcq" "rfeaaaaaaaaa" "7d3daaaaaaaa" )

for i in "${!INPUTS[@]}"; do
  in="${INPUTS[$i]}"
  exp="${EXPECTED[$i]}"

  # Independent C parity port.
  c=$(./hash "$in" 2>/dev/null | sed -n 's/^Generated Hash: //p')
  check "C:  $in" "$c" "$exp"

  # JS port (must match the C binary)
  js=$(node -p "require('./src/hashGenerator').generateHash(process.argv[1])" -- "$in")
  check "JS: $in" "$js" "$exp"

  if ! [[ "$js" =~ ^[a-z0-9]{12}$ ]]; then
    fail=$((fail + 1))
    printf '  FAIL %-34s invalid alphabet or length: %s\n' "shape: $in" "$js"
  fi
done

# If the package has been built, verify the published CommonJS artifact too.
if [ -f dist/hash.js ]; then
  dist=$(node -e "console.log(require('./dist/hash').generateHash('adiomtimur'))")
  check "dist: adiomtimur" "$dist" "yo3fp69ffox0"
fi

echo "----"
echo "passed=$pass failed=$fail"
[ "$fail" -eq 0 ]

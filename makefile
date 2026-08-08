# Makefile for Hash Generator
#
# TS source: src/hash.ts      -> package source of truth
# C source: hash.c            -> CLI binary `hash`  (independent parity port)
# JS source: src/hash.js      -> requires Node, parity with the C binary
#
# NOTE: the old `hash_generator` target was orphaned (never referenced by `all`,
# and the real build only worked via make's implicit rule). The target is now
# named `hash` to match the artifact and the .gitignore entry.

CC = gcc
CFLAGS = -Wall -Wextra -std=c11 -O2
TARGET = hash
SRC = hash.c

.PHONY: all clean test

all: $(TARGET)

$(TARGET): $(SRC)
	$(CC) $(CFLAGS) -o $(TARGET) $(SRC)

# Regenerates the binary from C, then checks golden vectors and C/JS parity.
test: $(TARGET)
	@./test.sh

clean:
	rm -f $(TARGET)

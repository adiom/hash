#include <stdint.h>
#include <stdio.h>
#include <string.h>

/*
 * Original djb2 variant, with only one output change: lowercase base-36.
 * Keep this in parity with src/hash.ts and src/hashGenerator.js.
 */
static const char CHARS[] = "abcdefghijklmnopqrstuvwxyz0123456789";

_Static_assert(sizeof(CHARS) - 1 == 36, "hash alphabet must have 36 symbols");

uint64_t customHash(const char *input) {
    uint64_t hash = 5381;
    const unsigned char *p = (const unsigned char *)input;

    while (*p) {
        hash = hash * 33 + *p;
        p++;
    }

    return hash;
}

void generateHash(const char *input) {
    uint64_t hash = customHash(input);
    char result[13];

    /* Preserve the original little-endian base-36 output order. */
    for (int i = 0; i < 12; ++i) {
        result[i] = CHARS[hash % 36];
        hash /= 36;
    }
    result[12] = '\0';

    printf("Input: %s\nGenerated Hash: %s\n", input, result);
}

int main(int argc, char *argv[]) {
    if (argc != 2) {
        printf("Syntax: %s <input_string>\n", argv[0]);
        return 1;
    }

    if (strcmp(argv[1], "version") == 0) {
        printf("Hash Generator Version 2.0\n");
        return 0;
    }
    if (strcmp(argv[1], "help") == 0) {
        printf("Read the README.md for more information.\n");
        return 0;
    }

    generateHash(argv[1]);
    return 0;
}

'use strict';

const { generateHash } = require('./hashGenerator');

const input = process.argv[2];

if (input === undefined) {
  console.log('Syntax: node src/hash.js <input_string>');
  process.exit(1);
}

if (input === 'version') {
  console.log('Hash Generator Version 2.0');
} else if (input === 'help') {
  console.log('Read the README.md for more information.');
} else {
  console.log(`Input: ${input}\nGenerated Hash: ${generateHash(input)}`);
}

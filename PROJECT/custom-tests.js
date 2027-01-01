// RO: Adăugați obiectele pentru testele proprii în această listă. Nu modificați tests.js.
// EN: Add objects to this list. Do not change tests.js.
// Operations: binary, hex, signed, parity-even, parity-odd, parse-error.
// For parse-error use expected: 'ERROR'.
// Pentru operația parse-error, folosiți expected: 'ERROR'.
globalThis.CustomTests = [
  {label: 'Example / Exemplu: binary 255', input: 255, operation: 'binary', expected: '11111111'},
  // Add a comma after the preceding object before adding another object.
  // Înainte de a adăuga un obiect nou, puneți o virgulă după obiectul precedent.
  { label: 'Signed interpretation boundary', input: 128, operation: 'signed', expected: -128 },
  { label: 'B: two 1 bits', input: 3, operation: 'parity-odd', expected: 1 },
  { label: 'B: three 1 bits', input: 7, operation: 'parity-odd', expected: 0 },
  { label: 'Reject 256', input: '256', operation: 'parse-error', expected: 'ERROR' }
];

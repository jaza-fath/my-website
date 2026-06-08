/** Map a single Latin letter/digit through Unicode math alphanumeric blocks. */
export function mapRange(char, upperBase, lowerBase, digitBase) {
  const code = char.charCodeAt(0);
  if (code >= 65 && code <= 90) {
    return String.fromCodePoint(upperBase + (code - 65));
  }
  if (code >= 97 && code <= 122) {
    return String.fromCodePoint(lowerBase + (code - 97));
  }
  if (digitBase !== undefined && code >= 48 && code <= 57) {
    return String.fromCodePoint(digitBase + (code - 48));
  }
  return char;
}

export function mapWithOverrides(char, upperBase, lowerBase, digitBase, overrides = {}) {
  if (overrides[char] !== undefined) return overrides[char];
  return mapRange(char, upperBase, lowerBase, digitBase);
}

export function createMapper(upperBase, lowerBase, digitBase, overrides = {}) {
  return (char) => mapWithOverrides(char, upperBase, lowerBase, digitBase, overrides);
}

export function spacedText(text, separator) {
  return [...text].join(separator);
}

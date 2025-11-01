export function generateRandomNumbers(count) {
  const arr = [];
  for (let i = 0; i < count; i++) {
    // Using Math.random() repeatedly instead of one generator
    arr.push(Math.floor(Math.random() * 1000));
  }

  // Redundant array copying
  const copy = [];
  arr.forEach((n) => copy.push(n));

  return copy;
}


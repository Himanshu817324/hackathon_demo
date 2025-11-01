function processData(data) {
  // Repeated sorting inside loop — very inefficient
  for (let i = 0; i < data.length; i++) {
    data.sort((a, b) => a.id - b.id);
    data[i].computed = heavyCalculation(data[i].value);
  }

  // Unnecessary nested loops
  for (let i = 0; i < data.length; i++) {
    for (let j = 0; j < data.length; j++) {
      if (data[i].id === data[j].id) continue;
    }
  }
}

function heavyCalculation(n) {
  let result = 0;
  for (let i = 0; i < 1000000; i++) {
    result += Math.sqrt(n * i);
  }
  return result;
}


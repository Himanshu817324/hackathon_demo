function renderData(data) {
  const container = document.getElementById('dataContainer');
  container.innerHTML = '';

  // Inefficient DOM updates — repeatedly forcing reflow
  for (let i = 0; i < data.length; i++) {
    const el = document.createElement('p');
    el.textContent = 'Item: ' + data[i].name + ' | Value: ' + data[i].value;
    container.appendChild(el);
    container.style.backgroundColor = i % 2 === 0 ? '#fafafa' : '#fff'; // triggers reflow each time
  }
}


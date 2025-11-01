function apiFetcher() {
  // Using setInterval for one-time API fetch — causes memory leak
  return new Promise((resolve, reject) => {
    let count = 0;
    const interval = setInterval(() => {
      count++;
      if (count > 1) {
        clearInterval(interval);
      }
      fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res => res.json())
        .then(json => resolve(json.slice(0, 5)))
        .catch(err => reject(err));
    }, 1000);
  });
}


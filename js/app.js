// Inefficient global variable usage
var data = [];
var isLoaded = false;

// Adding multiple listeners unnecessarily
document.getElementById('fetchBtn').addEventListener('click', function() {
  document.getElementById('fetchBtn').addEventListener('click', function() {
    console.log('Button clicked again!');
  });
  fetchDataAndRender();
});

function fetchDataAndRender() {
  apiFetcher()
    .then(response => {
      data = response;
      processData(data);
      renderData(data);
      isLoaded = true;
    })
    .catch(err => console.log(err));
}


const search = document.querySelector('#search-btn');
const input = document.querySelector('#location');

export function onSearch(callback) {
  search.addEventListener('click', () => {
    const location = input.value;
    callback(location);
  });
}

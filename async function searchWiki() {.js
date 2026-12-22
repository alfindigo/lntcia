async function searchWiki() {
  const keyword = encodeURIComponent("Artificial Intelligence");
  const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${keyword}&srlimit=5&format=json&origin=*`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const data = await response.json();
    data.query.search.forEach(page => console.log(page.title));
  } catch (error) {
    console.error(error.message);
  }
}
searchWiki();
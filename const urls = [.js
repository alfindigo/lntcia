const urls = [
  "https://jsonplaceholder.typicode.com/users",
  "https://jsonplaceholder.typicode.com/invalid"
];

Promise.allSettled(urls.map(getJSON)).then(results => {
  results.forEach((result, i) => {
    if (result.status === "fulfilled") {
      console.log("Success:", urls[i], result.value);
    } else {
      console.error("Failed:", urls[i], result.reason.message);
    }
  });
});
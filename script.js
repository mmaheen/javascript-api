console.log("test");
document.querySelector("#fetch-api").addEventListener("click", () => {
  const apiEndPoint = "https://jsonplaceholder.typicode.com/posts";
  fetch(apiEndPoint)
    .then((response) => response.json())
    .then((data) => {
      //   console.log(data);
      console.table(data);
    });
  console.log(apiEndPoint);
});

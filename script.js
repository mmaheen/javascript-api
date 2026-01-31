console.log("test");
// document.querySelector("#fetch-api").addEventListener("click", () => {
//   const apiEndPoint = "https://jsonplaceholder.typicode.com/posts";
//   fetch(apiEndPoint)
//     .then((response) => response.json())
//     .then((data) => {
//       //   console.log(data);
//       console.table(data);
//     });
//   console.log(apiEndPoint);
// });

document.querySelector("#fetch-api").addEventListener("click", async () => {
  const apiEndPoint = "https://jsonplaceholder.typicode.com/posts";
  const response = await fetch(apiEndPoint);
  const data = await response.json();
  console.table(data);
});

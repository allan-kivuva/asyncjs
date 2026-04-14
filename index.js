async function getposts() {
  let res = await fetch("https://jsonplaceholder.typicode.com/posts");
  let posts = await res.json();
  getposts();
  displayPosts()
}
function displayPosts() {
  const ul = document.querySelector("#post-list")
  for (let post of posts) {
    let li = document.createElement("li");
    let h1 = document.createElement("h1");
    h1.textContent = "post Title"
    let p = document.createElement("p")
    p.textContent = post
li.appendChild(h1);
li.appendChild(p);
ul.appendChild(li)
  }
}

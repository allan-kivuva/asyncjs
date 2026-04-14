function displayPosts(posts) {
  const ul = document.getElementById("post-list");

  posts.forEach(post => {
    // Create elements
    const li = document.createElement("li");
    const h1 = document.createElement("h1");
    const p = document.createElement("p");

    // Add content
    h1.textContent = post.title;
    p.textContent = post.body;

    // Append h1 + p → li
    li.appendChild(h1);
    li.appendChild(p);

    // Append li → ul
    ul.appendChild(li);
  });
}
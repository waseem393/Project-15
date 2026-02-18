let posts = JSON.parse(localStorage.getItem("advancedBlog")) || [];

function savePosts() {
  localStorage.setItem("advancedBlog", JSON.stringify(posts));
}

function addPost() {
  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const category = document.getElementById("category").value.trim();
  const image = document.getElementById("image").value.trim();
  const content = document.getElementById("content").value.trim();

  if (!title || !author || !content) return alert("Please fill required fields.");

  const wordCount = content.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  const post = {
    id: Date.now(),
    title,
    author,
    category,
    image,
    content,
    likes: 0,
    date: new Date().toLocaleDateString(),
    wordCount,
    readingTime
  };

  posts.unshift(post);
  savePosts();
  renderPosts();
  clearFields();
}

function clearFields() {
  document.querySelectorAll("input, textarea").forEach(el => el.value = "");
}

function deletePost(id) {
  posts = posts.filter(post => post.id !== id);
  savePosts();
  renderPosts();
}

function likePost(id) {
  const post = posts.find(p => p.id === id);
  post.likes++;
  savePosts();
  renderPosts();
}

function searchPosts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = posts.filter(post =>
    post.title.toLowerCase().includes(query) ||
    post.content.toLowerCase().includes(query) ||
    post.category.toLowerCase().includes(query)
  );
  renderPosts(filtered);
}

function renderPosts(filteredPosts = posts) {
  const container = document.getElementById("posts");
  container.innerHTML = "";

  filteredPosts.forEach(post => {
    const div = document.createElement("div");
    div.className = "post";

    div.innerHTML = `
      ${post.image ? `<img src="${post.image}" alt="Featured Image">` : ""}
      <h3>${post.title}</h3>
      <div class="post-meta">
        By ${post.author} | ${post.date} | ${post.category || "General"}  
        | ${post.wordCount} words | ${post.readingTime} min read
      </div>
      <p>${post.content.substring(0, 200)}...</p>
      <button class="like-btn" onclick="likePost(${post.id})">
        ❤️ ${post.likes} Likes
      </button>
      <button class="delete-btn" onclick="deletePost(${post.id})">
        Delete
      </button>
    `;

    container.appendChild(div);
  });
}

window.onload = renderPosts;

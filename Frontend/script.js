const API = "http://localhost:5000/api";

let token = localStorage.getItem("token");

async function register() {

  const data = {
    username: document.getElementById("username").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();

  alert(result.msg);
}

async function login() {

  const data = {
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();

  localStorage.setItem("token", result.token);

  token = result.token;

  alert("Login Successful");
}

async function createPost() {

  const data = {
    title: document.getElementById("title").value,
    content: document.getElementById("content").value
  };

  await fetch(`${API}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token
    },
    body: JSON.stringify(data)
  });

  loadPosts();
}

async function loadPosts() {

  const res = await fetch(`${API}/posts`);

  const posts = await res.json();

  const postsDiv = document.getElementById("posts");

  postsDiv.innerHTML = "";

  for (let post of posts) {

    const commentsRes = await fetch(`${API}/comments/${post._id}`);

    const comments = await commentsRes.json();

    postsDiv.innerHTML += `
      <div class="post">
        <h2>${post.title}</h2>
        <p>${post.content}</p>
        <small>By ${post.author}</small>

        <br><br>

        <textarea id="comment-${post._id}" placeholder="Write comment"></textarea>

        <button onclick="addComment('${post._id}')">
          Add Comment
        </button>

        <h4>Comments</h4>

        ${comments.map(c => `
          <p><b>${c.username}:</b> ${c.text}</p>
        `).join("")}
      </div>
    `;
  }
}

async function addComment(postId) {

  const text = document.getElementById(`comment-${postId}`).value;

  await fetch(`${API}/comments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token
    },
    body: JSON.stringify({
      postId,
      text
    })
  });

  loadPosts();
}

loadPosts();
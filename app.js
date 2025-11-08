const titleInput = document.getElementById("title");
const postContentInput = document.getElementById("postContent");
const addPostBtn = document.getElementById("addPostBtn");
const blogPostLists = document.getElementById("blogPostLists");
const postForm = document.getElementById("postForm");

postForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

addPostBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const postContent = postContentInput.value.trim();

  if (!title || !postContent) {
    alert("Please fill in both the title and content!");
    return;
  }

  const content = document.createElement("li");
  content.innerHTML = `
    <h3>${title}</h3>
    <p class="blogPost">${postContent}</p>
    <div class="buttonsControl">
      <button class="editPost">Edit</button>
      <button class="deletePost">Delete</button>
    </div>
  `;

  blogPostLists.appendChild(content);

  // Clear form inputs
  postForm.reset();
});

blogPostLists.addEventListener("click", (event) => {
     if (event.target.classList.contains("deletePost")) {
    const postItem = event.target.closest("li");
     postItem.remove();
  }
})

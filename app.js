const titleInput = document.getElementById("title");
const postContentInput = document.getElementById("postContent");
const addPostBtn = document.getElementById("addPostBtn");
const blogPostLists = document.getElementById("blogPostLists");
const postForm = document.getElementById("postForm");

postForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

// ---------------- Real-time validation ----------------
titleInput.addEventListener("input", validateTitleInput); // Validate username as user types
postContentInput.addEventListener("input", validatePostContentInput); // Validate email as user types

// ---------------- Adding Posts -------------------------

addPostBtn.addEventListener("click", (event) => {
  event.preventDefault(); // prevent form reload

  // Run both validation checks
  const isTitleValid = validateTitleInput();
  const isContentValid = validatePostContentInput();

  // Only continue if both are valid
  if (!isTitleValid || !isContentValid) {
    alert("Please fill out all fields correctly!");
   
    return; // stop here if any field is invalid
  }

  const title = titleInput.value.trim();
  const postContent = postContentInput.value.trim();

  // Create post item
  const content = document.createElement("li");
  content.innerHTML = `
    <h3>${title}</h3>
    <p class="blogPost">${postContent}</p>
    <div class="buttonsControl">
      <button class="deletePost">Delete</button>
    </div>
  `;

  // Add post to list
  blogPostLists.appendChild(content);

  // Clear form and validation states
  postForm.reset();
  titleInput.parentElement.classList.remove("success", "error");
  postContentInput.parentElement.classList.remove("success", "error");
});

// ---------- Delete Post ----------
blogPostLists.addEventListener("click", (event) => {
  // check if a Delete button (or element with .deletePost) was clicked
  const deleteBtn = event.target.closest(".deletePost");
  if (!deleteBtn) return; // not a delete click

  const postItem = deleteBtn.closest("li");
  if (!postItem) return;

  postItem.remove();
});

// ---------------- Validation functions ----------------

function validateTitleInput() {
  const value = titleInput.value.trim(); // Remove whitespace
  if (value === "") {
    // If empty
    setError(titleInput, "Title is required!"); // Show error
    return false;
  } else if (value.length < 6) {
    // If less than 6 characters
    setError(titleInput, "Title must be at least 6 characters"); // Show error
    return false;
  } else {
    // Valid username
    setSuccess(titleInput); // Show success
    return true;
  }
}

function validatePostContentInput() {
  const value = postContentInput.value.trim(); // <-- use postContentInput here
  if (value === "") {
    setError(postContentInput, "Post Content is required!");
    return false;
  } else if (value.length < 12) {
    setError(postContentInput, "Post Content must be at least 12 characters");
    return false;
  } else {
    setSuccess(postContentInput);
    return true;
  }
}

// ---------------- Helper functions ----------------
const setError = (element, message) => {
  const inputControl = element.parentElement; // Get parent div with class input-control
  const errorDisplay = inputControl.querySelector(".error"); // Get the span for error message
  errorDisplay.innerText = message; // Set error message
  inputControl.classList.add("error"); // Add error class
  inputControl.classList.remove("success"); // Remove success class
};

const setSuccess = (element) => {
  const inputControl = element.parentElement; // Get parent div
  const errorDisplay = inputControl.querySelector(".error"); // Get the error span
  errorDisplay.innerText = ""; // Clear error message
  inputControl.classList.add("success"); // Add success class
  inputControl.classList.remove("error"); // Remove error class
};

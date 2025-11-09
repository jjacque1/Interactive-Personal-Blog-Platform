// ---------------- Grab HTML elements ----------------
const blogTitleInput = document.getElementById("title"); // Input for post title
const blogContentInput = document.getElementById("postContent"); // Textarea for post content
const addPostButton = document.getElementById("addPostBtn"); // Button to add a post
const blogPostList = document.getElementById("blogPostLists"); // UL element to hold posts
const blogPostForm = document.getElementById("postForm"); // The form element

// ---------------- Store posts in memory ----------------
let savedPosts = []; // Initializes an empty array to store blog post objects in memory for easy manipulation.

// ---------------- Prevent default form submit ----------------
blogPostForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Prevents the default form submission which would reload the page.
});

// ---------------- Load posts from localStorage ----------------
window.addEventListener("DOMContentLoaded", () => {
  // Runs this function when the HTML document has fully loaded

  const postsFromStorage = localStorage.getItem("blogPosts");
  // Retrieves saved posts from the browser's localStorage if they exist.

  if (postsFromStorage) {
    savedPosts = JSON.parse(postsFromStorage); // Converts the JSON string from localStorage back into a JavaScript array and stores it in savedPosts array.

    savedPosts.forEach((post) => {
      const postElement = createPostElement(post.id, post.title, post.content); // For each post, create an HTML <li> element representing that post.

      blogPostList.appendChild(postElement); // Adds the created post element to the <ul> so it appears on the page.
    });
  }
});

// ---------------- Real-time validation ----------------
blogTitleInput.addEventListener("input", validateTitleInput);
// Calls validateTitleInput() every time the user types in the title input.

blogContentInput.addEventListener("input", validateContentInput);
// Calls validateContentInput() every time the user types in the content textarea.

// ---------------- Add post when button is clicked ----------------
addPostButton.addEventListener("click", (event) => {
  event.preventDefault(); // Prevents the default button behavior which could submit the form and reload the page.

  const isTitleValid = validateTitleInput(); // Runs title validation and stores it in isTitleValid whether it passed (true) or failed (false).

  const isContentValid = validateContentInput(); // Runs content validation and stores it in isContentValid whether it passed (true) or failed (false).

  if (!isTitleValid || !isContentValid) {
    // If either field is invalid, show an alert .
    alert("Please fill out all fields correctly before submitting.");

    return; //and stop execution
  }

  const postTitle = blogTitleInput.value.trim(); // Gets the title value from the input and trims any leading/trailing spaces.

  const postContent = blogContentInput.value.trim(); // Gets the content value from the textarea and trims any leading/trailing spaces.

  // Create a new post object
  const newPost = {
    id: Date.now().toString(),
    // Generates a unique ID for the post using the current timestamp and converts it to a string.

    title: postTitle, // Assigns the post's title from the input.

    content: postContent, // Assigns the post's content from the textarea.
  };

  // Add post to memory and save to localStorage
  savedPosts.push(newPost); // Adds the new post object to the in-memory array.

  localStorage.setItem("blogPosts", JSON.stringify(savedPosts)); // Converts the array to a JSON string and saves it in localStorage so it persists on page reload.

  // Add post to DOM
  const newPostElement = createPostElement(
    newPost.id,
    newPost.title,
    newPost.content
  ); // Creates the <li> element for the new post.

  blogPostList.appendChild(newPostElement); // Adds the new post to the <ul> so it is visible on the page.

  // Clear form inputs
  blogPostForm.reset(); // Clears the form inputs so the user can add a new post.
  blogTitleInput.parentElement.classList.remove("success", "error"); // Removes any success/error CSS classes from the title input's parent div.

  blogContentInput.parentElement.classList.remove("success", "error"); // Removes any success/error CSS classes from the content input's parent div.
});

// ---------------- Delete post ----------------
blogPostList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".deletePost"); // Checks if the clicked element or its parent has the class "deletePost".

  if (!deleteButton) return; // If no delete button was clicked, exit the function.

  const postItem = deleteButton.closest("li"); // Gets the closest <li> element that represents the post to delete.

  const postId = postItem.dataset.id; // Gets the post's unique ID from the data-id attribute.

  // Remove post from memory and save
  savedPosts = savedPosts.filter((post) => post.id !== postId); // Filters out the deleted post from the in-memory array.

  localStorage.setItem("blogPosts", JSON.stringify(savedPosts)); // Saves the updated array back to localStorage.

  // Remove post from DOM
  postItem.remove(); // Removes the post's <li> element from the page.
});

// ---------------- Create post DOM element ----------------
function createPostElement(postId, postTitle, postContent) {
  const listItem = document.createElement("li"); // Creates a new <li> element to represent the blog post.

  listItem.dataset.id = postId; // Sets a custom data-id attribute on the <li> for easy reference when deleting/editing.

  listItem.innerHTML = `
    <h3>${postTitle}</h3>
    <p class="blogPost">${postContent}</p>
    <div class="buttons"> <button class="editPost">Edit</button>
    <button class="deletePost">Delete</button></div>
    
  `;
  return listItem; // Returns the newly created <li> element so it can be added to the DOM.
}

// ---------------- Validation functions ----------------
function validateTitleInput() {
  const title = blogTitleInput.value.trim(); // Gets the title input value and removes spaces.

  const parentDiv = blogTitleInput.parentElement; // Gets the parent div of the input (used for adding CSS classes).

  const errorSpan = parentDiv.querySelector(".error"); // Finds the span element inside the parent div that displays error messages.

  if (title === "") {
    errorSpan.innerText = "Title is required!"; // Shows an error message if the title is empty.
    parentDiv.classList.add("error");
    parentDiv.classList.remove("success"); // Adds the error class and removes the success class for styling.

    return false; // Returns false because validation failed.
  } else if (title.length < 6) {
    errorSpan.innerText = "Title must be at least 6 characters!"; // Shows an error message if the title is too short.

    parentDiv.classList.add("error");
    parentDiv.classList.remove("success"); // Updates the classes for styling.
    return false; // Returns false because validation failed.
  } else {
    errorSpan.innerText = ""; // Clears any previous error messages.

    parentDiv.classList.add("success");
    parentDiv.classList.remove("error"); // Marks the input as valid with a success class.

    return true; // Validation passed
  }
}

function validateContentInput() {
  const content = blogContentInput.value.trim(); // Gets the content input value and removes spaces.
  const parentDiv = blogContentInput.parentElement; // Gets the parent div of the textarea for styling.
  const errorSpan = parentDiv.querySelector(".error"); // Gets the span for displaying content errors.

  if (content === "") {
    errorSpan.innerText = "Content is required!"; // Error message for empty content.

    parentDiv.classList.add("error");
    parentDiv.classList.remove("success"); // Apply styling classes.

    return false; // Validation failed
  } else if (content.length < 12) {
    errorSpan.innerText = "Content must be at least 12 characters!"; // Error for content too short.

    parentDiv.classList.add("error");
    parentDiv.classList.remove("success"); // Apply styling classes.

    return false; // Validation failed
  } else {
    errorSpan.innerText = ""; // Clear errors if valid.

    parentDiv.classList.add("success");
    parentDiv.classList.remove("error"); // Apply success styling.

    return true; // Validation passed
  }
}

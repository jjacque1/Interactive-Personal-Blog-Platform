# Project Title

Interactive Personal Blog Platform

## Description

This project will test your ability to manipulate the DOM, handle user events, implement form validation, and utilize localStorage for data persistence.

The primary focus is on client-side JavaScript functionality to create a dynamic and interactive web application. While the appearance of the application is important, the focus is on the JavaScript functionality, so do not spend too much time on styling.


## Getting Started

Create New Posts:
A form with fields for a post title and post content (e.g., using <input type="text"> for title and <textarea> for content).

Upon submission, the new post should be added to a list of posts displayed on the page.
The form should be validated: both title and content are required.

Display custom, user-friendly error messages if validation fails.

Display Posts:
All created posts should be displayed on the page. Each displayed post should clearly show its title and content.
Posts should be rendered dynamically using JavaScript.

Edit Posts:
Each displayed post should have an “Edit” button.
Clicking “Edit” should allow the user to modify the title and content of that specific post. This might involve populating the main form (or a modal form) with the existing post data.

After editing, the updated post should be reflected in the display.

Form validation should also apply during editing.

Delete Posts:
Each displayed post should have a “Delete” button.
Clicking “Delete” should remove the post from the display and from localStorage.

Data Persistence with localStorage:
All blog posts (title, content, and perhaps a unique ID and timestamp you generate) must be saved in localStorage.

When the page is loaded or refreshed, any posts previously saved in localStorage should be retrieved and displayed.

Updates (from edits) and deletions must also be reflected in localStorage.

## Instructions to run application

.open live server on the index.html file, type in a title, type in a post and click the "Add Post" botton. You can delete the post by clicking on the "delete" botton on the post card. 




## Acknowledgments

https://ps-lms.vercel.app/curriculum/se/412/lesson-5

https://ps-lms.vercel.app/curriculum/se/412/lesson-6

https://www.youtube.com/watch?v=CYlNJpltjMM

https://www.youtube.com/watch?v=GihQAC1I39Q

https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

https://developer.mozilla.org/en-US/docs/Web/API/Storage/getItem


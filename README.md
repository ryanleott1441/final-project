Awesome Cats Portfolio 
ITC 240 Web Fluency, Fall 2026 
Students: Ryan and Stephanie | UMB emails: ryan.leotti001@umb.edu, stephanie.ha001@umb.edu
## About this project 
This project is a showcase of all the skills we learned from HTML, CSS and Javascript put into a joint portfolio website. This website is mainly for the IT240 class and job recruiters. The website shows information about each of us, our experiences and projects that we have worked on individually. 
## Live site 
NOT PUBLISHED 
## Features 
Feature 1: Dark/Light mode toggle.
The function toggleMode uses a click listener, so when the user clicks on the #toggle-button, the toggleMode() function sets the button's textContent to match the mode. The page is defaulted to a "dark mode" style, but when the user clicks the button the page alternates to a light mode style. 

Feature 2: Projects built from an array the event is none, it runs when the page loads. The renderProjects() function loops through the array and creates a card for each project with all of its information. 

Feature 3: Category filter button with a click event. When a filter button is clicked the listener reads its data-category and used .filter() to select the matching projects before calling the renderProjects() function again. All displays every project and the selected button gets the active class to appear highlighted.

Feature 4: Contact form validation and message character counter.
For this feature there are two arrow functions that I made. 
1. The form validation function listens for the submit button in the form and checks whether or not the user typed in a valid response to each of the form's field. It prints a red error message under the field if it does not pass a rule. Otherwise, the form is replaced with a green thank you message after the form submission is complete. 
2. The message field counter function listens for input in the #message field, it records the count input from the message field's value and displays the number of 
characters out of 200 (max).

Feature 5: Technical skills button with click event. Each project card has a button that switches from showing description to a list of skills and changes the button text to “Description.” Clicking again brings it to its previous state.
## How to run it 
1. Open a browser and paste this link into the search bar: ```https://github.com/ryanleott1441/final-project```
2. Once you are on the github's repository page, click fork on the top left handside of the project title. 
3. After you have forked the respository into a local folder, open a code editor preferably Visual Studios Code (VSC). 
4. Open VSC and open the folder of the forked repository and drag the index.html file to an open browser tab. 
5. You should see the contents of the index.html page where you can interact with the website on the browser tab. 
## Files 
List each file and what it does (index.html, styles.css, script.js, images). 
1. index.html: this file holds the structure and contents (each section) of the website that the users will see, and the browser will parse the html file and downloads its scripts. 
2. styles.css: this file styles the index.html file, it defines the elements using CSS classes and selectors to display/organize groups specific layouts (colors, margins, padding, backgrounds, etc). 
3. script.js: this file holds all the scripts that will be downloaded from the browser, it handles all the event listeners from the form submissions and button clicks on the website.
4. images: this folder holds all the images used in the website, specifically the profile pictures of each student and the project photos. 
## What I learned 
Stephanie: I learned how to structure a full html portfolio site using CSS classes/ids and other selectors. I learned a lot about javascript and how to create functions and event listeners for buttons and form submissions. I learned that DOM helps organize html and css together by grouping them by their ids, classes and selectors which makes editing the colors, margins, pads, sizes much more easier than inline styling. Styling CSS can be a little tricky, so hopefully I can learn how to become a better UI/UX designer in the future. 

Ryan: I learned how to better organize a web page with different HTML sections, navigation links, forms and tables. I got a lot more comfortable with CSS using flexbox and media queries. Working with the DOM in javascript taught me that when making the project cards it was alot easier to make them in an array instead of writing each card out in HTML. 
## A problem I solved 
Stephanie: one problem that I had difficulty in was the message field counter function, I didn't know that the input event listener automatically counts the the characters in the box using the value length. Initially, I created an if statement in the function that if the messageField.value.length was > 200, then I would
have changed the messageField.textContent to #message-error, however users would still be able to submit the form regardless and type past the 200 characters. To solve this, I put maxlength="200" in the inline message field <textarea>, now users were unable to type past 200 characters and I wouldn't need the if statement at all. 

Ryan: One problem was making each project's technical skills button control its card only. I used a separate variable (showingSkills) inside the loop that created the cards and attached a click listener to each button. Keeping the variable inside the loop allowed each card to track its own state.
## Who did what 
Stephanie: Helped write the toggle mode function, color scheme for the CSS 

Ryan: Helped write the HTML and CSS code, and worked on FR3, FR5 and FR2 in javascript. 
## Credits 
Stephanie: Images came from my screenshots, help with code came from the homework and classwork modules/materials. Used .includes() with help from https://www.w3schools.com/jsref/jsref_includes.asp to check whether or not the email was valid (included a "."). CSS colors for the website was taken from https://www.color-hex.com/color-palette/1405. 

Ryan: I used chatGPT to help with some of the CSS code and HTML formatting to get it done the correct way. I also used it for the Javascript code if there were any bugs. The photos for the projects were made in chatGPT as well.

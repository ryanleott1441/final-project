/**
 * FR 1 Dark Mode Toggle/Light mode toggle
 * This function toggles the page to light mode.
 * The page is dark by default 
 */
function toggleMode() {
  document.body.classList.toggle("light");
  if (document.body.classList.contains("light")) {
    toggleButton.textContent = "Dark mode";
  } else {
    toggleButton.textContent = "Light Mode";
  }
}
const toggleButton = document.querySelector("#toggle-button");
toggleButton.addEventListener("click", toggleMode)




// Need 4 projects with imahes of prohects, title, desc, category, and skills
// Will need 2 from Ryan and Stephanie
const projects = [
    {
      title: "Mortgage Payment Calculator",
      description: "A midterm project built with Python that compares mortgage payments and total interest across different loan terms. Supports monthly and twice-monthly payments, with optional closing costs added to the loan.",
      category: "Web",
      image: "images/mortgage-calculator.png",
      skills: ["Python", "Functions", "Loops"]
    } ,
        {
        title: "Shipment & Purchase Analysis",
        description: "Developed SQL queries to analyze shipment and purchase records, identify high-value shipments, and convert purchase amounts into U.S. dollars. Used aggregate functions and grouping to summarize insured values and count purchases by city and store.",
        category: "Data",
        image: "images/sql-shipment-analysis.png",
        skills: ["SQL"]
    },
        {
        title: "DevSkillsSets",
        description: "Refactored the backend for DevSkillSets, an analytics platform for tracking software engineering job market trends for a client. Deployed services using Google Cloud and Firebase storage.",
        category: "Web",
        image: "images/devskills-network.png",
        skills: ["Golang", "Cloud","Backend"]
    },
        {
        title: "Pobby",
        description: "A command-line tool that displays a dashboard to help manage ports.",
        category: "Data",
        image: "images/pobby.png",
        skills: ["Golang", "Cobra","OS"]
    },

];

// taking alot of inspiration here from HW 9
// this is the empty box in html where these are going to be drawn
const projectContainer = document.querySelector("#project-container");

// (FR2), no event, this function creates the projects and displays them when the page first loads
function renderProjects(projects){
    //First need to remove all projects currently on page
    projectContainer.textContent = "";

    // looping through the projects one at at time to build them
    for(const project of projects) {
        // creates the outer card
        const card = document.createElement("article");
        card.classList.add("project-card"); 

        // this creates the image
        const image = document.createElement("img");
        image.classList.add("project-image");
        image.src = project.image;
        image.alt = "Image of " + project.title;
        image.width = 600;
        image.height = 360;

        // Creatin the title
        const title = document.createElement("h3");
        title.textContent = project.title; 

        // this is for the category label
        const category = document.createElement("p");
        category.classList.add("category-tag");
        category.textContent = project.category;

        // this is for the projects description
        const info = document.createElement("p");
        info.classList.add("project-description");
        info.textContent = project.description;

        // this create the tech skills button
        const skillsButton = document.createElement("button");
        skillsButton.type = "button";
        skillsButton.textContent = "Technical Skills";

        // this will allow the project card to switch between description and technical skills
        let showingSkills = false;
        skillsButton.addEventListener("click", () => {
        if (showingSkills) {
            // Skills are showing: switches to the description
            info.textContent = project.description;
            skillsButton.textContent = "Technical Skills";
            showingSkills = false;
        } else {
            // Description is showing: switch to skills
            info.textContent = "Technical Skills: " + project.skills.join(", ");
            skillsButton.textContent = "Description";
            showingSkills = true;
            }
         });


        // now that everything is created we have to add it to the DOM
        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(category);
        card.appendChild(info);
        card.appendChild(skillsButton);
        projectContainer.appendChild(card);
    }
}

// Displays the current year in the footer
const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();

// when the page first loads it should have all 4 projects loaded
renderProjects(projects); 

// okay now for the filter projects button
// this here will get us all of the filter buttons (web, data, and all)
const filterButtons = document.querySelectorAll(".filter-button");

// (FR3) the event is click, show the matching filter button 
filterButtons.forEach((button) => {
    button.addEventListener("click", (event) => {

        // this is going into the html code and finding the data set of each button and storing it into a variable, catgegory to check against
        const category = event.target.dataset.category;

        // empty array
        let list;

        if(category === "all"){
            // if it is all then we will be displaying the whole array
            list = projects;
        } else {
            // only display the projects with the matching category
            list = projects.filter((item) => item.category === category);
        }   

        // now we render the filtered array
        renderProjects(list);

        // Remove the highlight from every filter button
        filterButtons.forEach((b) => b.classList.remove("active"));

        // Highlights the button that is currently clicked
        button.classList.add("active");

    })
});

/**
 * FR4: Contact form validation and the live counter 
 * Checks whether or not the user typed a valid response to each of the form's field
 * Prints a red error message if it does not pass a rule. Otherwise, prints a green thank you message after the form submission is complete
 * 
 */
const form = document.querySelector("#contact-form");
form.addEventListener("submit", (event) => {
event.preventDefault();
document.querySelector("#name-error").textContent = "";
document.querySelector("#email-error").textContent = "";
document.querySelector("#message-error").textContent = "";
document.querySelector("#thanks-message").textContent = "";
const name = document.querySelector("#name").value.trim();
const email = document.querySelector("#email").value.trim();
const message = document.querySelector("#message").value.trim();
/**
 * checks the three rules
 * 1. name is not empty
 * 2. email contains an @ with atleast one . after it
 * 3. message has at least 20 characters 
 */
let pass = true; 
if (name === "") {
  document.querySelector("#name-error").textContent = "Please enter your name";
  pass = false; 
}
if (email === "" || !email.includes("@") || !email.substring(email.indexOf("@")).includes(".")) {
  document.querySelector("#email-error").textContent = "Please enter a valid email";
  pass = false;
}
if (message.length < 20) {
  document.querySelector("#message-error").textContent = "Message must be at least 20 characters"
  pass = false; 
}
// if all rules pass, print thank you message
if (pass) {
  form.classList.add("hidden");
  document.querySelector("#thanks-message").textContent = `Thanks, ${name} your message was sent!`;
}
});

/**FR4 Live counter for the form message field
 * Records the count input from the message field's value and displays the message out of 200 (max). 
 * 
 */
const messageField = document.querySelector("#message");
const messageCounter = document.querySelector("#message-counter");
messageField.addEventListener("input", () => {
  const count = messageField.value.length; 
  messageCounter.textContent = `${count}/200`; 
});

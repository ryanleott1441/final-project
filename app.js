// Need 4 projects with imahes of prohects, title, desc, category, and skills
// Will need 2 from Ryan and Stephanie
const projects = [
    {
        title: "Project 1",
        description: "Desc",
        category: "Web",
        image: "",
        skills: ["skill1", "skill2","skill3"]
    },
        {
        title: "Project 1",
        description: "Desc",
        category: "Web",
        image: "",
        skills: ["skill1", "skill2","skill3"]
    },
        {
        title: "Project 1",
        description: "Desc",
        category: "Data",
        image: "",
        skills: ["skill1", "skill2","skill3"]
    },
        {
        title: "Project 1",
        description: "desc",
        category: "Data",
        image: "",
        skills: ["skill1", "skill2","skill3"]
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


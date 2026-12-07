// ----- Footer -----
// Create a <footer> element and add it to the end of the <body>
const body = document.querySelector("body");
const footerElement = document.createElement("footer");
body.appendChild(footerElement);

// Copyright text with the current year
const today = new Date();
const thisYear = today.getFullYear();

const footer = document.querySelector("footer");
const copyright = document.createElement("p");
copyright.innerHTML = `\u00A9 Miguel Morales ${thisYear}`;
footer.appendChild(copyright);

// ----- Skills -----
const skills = [
  "JavaScript",
  "HTML",
  "CSS",
  "Git & GitHub",
  "Microsoft Entra ID",
  "Active Directory",
  "Splunk",
  "ServiceNow",
];

// Select the Skills section, then the <ul> inside it
const skillsSection = document.getElementById("Skills");
const skillsList = skillsSection.querySelector("ul");

// Loop through the array and add each skill as an <li>
for (let i = 0; i < skills.length; i++) {
  const skill = document.createElement("li");
  skill.innerText = skills[i];
  skillsList.appendChild(skill);
}

// ----- Message Form -----
const messageForm = document.querySelector('form[name="leave_message"]');

messageForm.addEventListener("submit", function (event) {
  // Stop the page from refreshing
  event.preventDefault();

  // Get the values the user typed
  const usersName = event.target.usersName.value;
  const usersEmail = event.target.usersEmail.value;
  const usersMessage = event.target.usersMessage.value;

  console.log(usersName, usersEmail, usersMessage);

  // Display the message in the Messages list
  const messageSection = document.getElementById("messages");
  const messageList = messageSection.querySelector("ul");

  const newMessage = document.createElement("li");
  newMessage.innerHTML = `
    <a href="mailto:${usersEmail}">${usersName}</a>:
    <span>${usersMessage}</span>
  `;

  // Remove button
  const removeButton = document.createElement("button");
  removeButton.innerText = "remove";
  removeButton.type = "button";
  removeButton.addEventListener("click", function () {
    const entry = removeButton.parentNode;
    entry.remove();
  });

  newMessage.appendChild(removeButton);
  messageList.appendChild(newMessage);

  // Clear the form
  messageForm.reset();
});

// ----- Projects (Fetch API) -----
fetch("https://api.github.com/users/Guavasorbet/repos")
  .then(function (response) {
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    return response.json();
  })
  .then(function (data) {
    const repositories = data;
    console.log(repositories);

    const projectSection = document.getElementById("Projects");
    const projectList = projectSection.querySelector("ul");

    for (let i = 0; i < repositories.length; i++) {
      const project = document.createElement("li");
      project.innerText = repositories[i].name;
      projectList.appendChild(project);
    }
  })
  .catch(function (error) {
    console.error("Error fetching repositories:", error);

    const projectSection = document.getElementById("Projects");
    const errorMessage = document.createElement("p");
    errorMessage.innerText = "Sorry, my projects couldn't be loaded right now. Please try again later.";
    projectSection.appendChild(errorMessage);
  });
 
  
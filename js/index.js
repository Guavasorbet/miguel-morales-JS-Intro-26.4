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
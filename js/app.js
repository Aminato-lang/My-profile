
console.log("app.js is connected!");
const profile = {
  name: "Amina Hassan",
  role: "Computer Science Student",
  city: "Lagos",
  yearStarted: 2024,
  skills: [
    "HTML and CSS",
    "Python programming",
    "Content creation",
    "Communication and teamwork",
    "Creative thinking"
  ]
};
console.log(`Hi, I'm ${profile.name}, a ${profile.role} in ${profile.city}.`);
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) {
  greeting.textContent = "Good morning, welcome to my profile!";
} else if (hour < 18) {
  greeting.textContent = "Good afternoon, welcome to my profile!";
} else {
  greeting.textContent = "Good evening, welcome to my profile!";
}

const skillsList = document.getElementById("skills-list");

function showSkills(list) {
  skillsList.textContent = "";

  if (list.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No matching skills";
    skillsList.append(li);
    return;
  }

  for (const skill of list) {
    const li = document.createElement("li");
    li.textContent = skill;
    li.classList.add("skill-pill");
    skillsList.append(li);
  }
}
showSkills(profile.skills);

const projects = [
  { title: "Personal Profile Website", tech: "HTML and CSS", status: "completed", link: "#hero" },
  { title: "Mini Quiz Game", tech: "Python", status: "completed", link: "#projects" },
  { title: "Kids in Tech", tech: "Scratch", status: "in-progress", link: "#projects" }
];

function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card");

  const title = document.createElement("h3");
  title.textContent = project.title;

  const status = document.createElement("p");
  status.textContent = `Status: ${project.status}`;

  const tag = document.createElement("span");
  tag.textContent = project.tech;
  tag.classList.add("project-tag");

  const link = document.createElement("a");
  link.href = project.link;
  link.textContent = "View Project";

  card.append(title, status, tag, link);
  return card;
}

const projectsGrid = document.getElementById("projects-grid");
for (const project of projects) {
  projectsGrid.append(createProjectCard(project));
}

const done = projects.filter((p) => p.status === "completed").length;
document.getElementById("projects-count").textContent = `${projects.length} projects, ${done} completed`;
document.getElementById("skills-count").textContent = `${profile.skills.length} skills`;

const aboutBtn = document.getElementById("toggle-about");
const extraAbout = document.getElementById("extra-about");

aboutBtn.addEventListener("click", () => {
  extraAbout.classList.toggle("hidden");

  if (extraAbout.classList.contains("hidden")) {
    aboutBtn.textContent = "Show more about me";
  } else {
    aboutBtn.textContent = "Show less";
  }
});

const search = document.getElementById("skill-search");

search.addEventListener("input", () => {
  const text = search.value.trim().toLowerCase();
  const matches = profile.skills.filter((s) => s.toLowerCase().includes(text));
  showSkills(matches);
});

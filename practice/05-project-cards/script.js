// Task 5: projectCards (Main task)
// Start your website: create the project cards from the projects array.
//
// - Do not write the card elements again: copy the template "project-card" from index.html.
// - Step 1: copy the template with template.content.cloneNode(true), fill the h3 and the description for projects[0] and append it to #projects.
// - Step 2: use forEach to create a card for every project.
// - Step 3: set the icon text. Add the color class to the banner.
// - Step 4: create a span with the class "tag" for every tag and append it to .tags.
// - Step 5: set the highlight text and the href of the links .code and .demo.
// - Search inside the copy with card.querySelector, not document.querySelector.
//
// Expected result:
// Four cards with a colored banner, title, description, tags,
// highlight and the links "Code" and "Live Demo".

const projects = [
  {
    color: "blue",
    icon: "💻",
    title: "Personal Website",
    description: "My own responsive website with projects, skills and education.",
    tags: ["HTML", "CSS", "JavaScript"],
    highlight: "Responsive layout with flex and grid",
    codeUrl: "https://github.com/",
    demoUrl: "https://example.com/portfolio",
  },
  {
    color: "purple",
    icon: "⛅",
    title: "Weather App",
    description: "A weather app layout built from a Figma design.",
    tags: ["HTML", "CSS"],
    highlight: "Media queries for tablet and phone",
    codeUrl: "https://github.com/",
    demoUrl: "https://example.com/weather",
  },
  {
    color: "orange",
    icon: "🛒",
    title: "Product List",
    description: "A page that shows products from a JavaScript array.",
    tags: ["JavaScript", "DOM"],
    highlight: "Creating elements from data",
    codeUrl: "https://github.com/",
    demoUrl: "https://example.com/products",
  },
  {
    color: "green",
    icon: "📝",
    title: "Contact Form",
    description: "A form that checks the values and shows messages.",
    tags: ["HTML", "JavaScript"],
    highlight: "Form submit and validation",
    codeUrl: "https://github.com/",
    demoUrl: "https://example.com/form",
  },
];

// your code
const template = document.querySelector("#project-card");
const grid = document.querySelector("#projects");
projects.forEach((project) => {
  const card = template.content.cloneNode(true);
  
  card.querySelector('.banner').style.backgroundColor = project.color;
  card.querySelector('.icon').textContent = project.icon;
  card.querySelector('.highlight').textContent = project.highlight;

  card.querySelector("h3").textContent = project.title;
  card.querySelector(".description").textContent = project.description;
  
  card.querySelector('.demo').href = project.demoUrl;
  card.querySelector('.code').href = project.codeUrl;

  const tagsContainer = card.querySelector('.tags');

  project.tags.forEach((tag) => {
    const span = document.createElement('span');
    span.classList.add('tag');
    span.textContent = tag;
    tagsContainer.append(span);
  });

  grid.append(card);

});

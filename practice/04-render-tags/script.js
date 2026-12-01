// Task 4: renderTags (Medium)
// Show every project as a card with tags and a link.
//
// - For each project create a div with the class "card" and an h3 with the title.
// - For each tag create a span with the class "tag" and append it to the card. Use a second forEach.
// - Create a link with the text "Open" and the href from url, and append it to the card.
// - Append the cards to #grid.
//
// Expected result:
// Two cards. Each has a title, its tags and a link.

const projects = [
  { title: "Shop", tags: ["HTML", "CSS"], url: "https://example.com/shop" },
  { title: "Weather", tags: ["JavaScript"], url: "https://example.com/weather" },
];

// your code
const grid = document.querySelector("#grid");
projects.forEach((p) => {
  const div = document.createElement("div");
  div.classList.add("card");
  const h3 = document.createElement("h3");
  h3.textContent = p.title;
  div.append(h3);
  p.tags.forEach((t) => {
    const span = document.createElement("span");
    span.classList.add("tag");
    span.textContent = t;
    div.append(span);
  });
  const a = document.createElement("a");
  a.href = p.url;
  a.textContent = "Open";
  div.append(a);
  grid.append(div);
});

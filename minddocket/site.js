const sections = {
  ideas: { title: "Keep the idea. Keep the context.", copy: "Capture what caught your attention, add your own thoughts, and come back when you’re ready to explore it.", features: ["Original source and your notes", "Multiple tags on every saved post", "Context for your next AI conversation"] },
  workouts: { title: "From saved routine to session.", copy: "Organize a workout into exercises, sets, reps and timing, then use the workout player to follow along.", features: ["Reviewed exercise and session details", "Work and rest timers", "Return to the original routine"] },
  exercises: { title: "Keep a movement worth trying.", copy: "Save individual exercise demonstrations and available instructions, then return to them when you train.", features: ["Instructions and equipment when available", "Movement tags to find the right exercise", "Original source close by"] },
  recipes: { title: "That looks good. Make it.", copy: "Save ingredients, review cooking steps and follow guided cooking with an always-available prep checklist.", features: ["Ingredients and ordered cooking steps", "Track preparation and cooking progress", "Original recipe and available images"] },
  shopping: { title: "Remember what it is. Find it again.", copy: "Keep a product and the reason you saved it together, then revisit its available details when you’re ready.", features: ["Product details supported by the source", "Brand, price and options when captured", "Purchase link or original post"] },
  entertainment: { title: "Your next good thing to watch.", copy: "Save movie and show recommendations in a watchlist with organized available details.", features: ["Movie and series filters", "Title, year, genres and cast when identified", "Watch status and available regional viewing information"] }
};
const tabs = Array.from(document.querySelectorAll("[data-kind]"));
function select(tab, focus = false) {
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
  });
  const key = tab.dataset.kind;
  const section = sections[key];
  const name = tab.textContent.trim().split(/\s+/).pop();
  document.getElementById("section-detail").setAttribute("aria-labelledby", tab.id);
  document.getElementById("section-label").textContent = name;
  document.getElementById("section-title").textContent = section.title;
  document.getElementById("section-description").textContent = section.copy;
  document.getElementById("section-features").replaceChildren(...section.features.map(value => {
    const li = document.createElement("li");
    li.textContent = value;
    return li;
  }));
  const image = document.getElementById("section-image");
  image.src = "/assets/minddocket/" + key + ".jpg";
  image.alt = "MindDocket " + name + " library";
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => select(tab));
  tab.addEventListener("keydown", event => {
    let next;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % tabs.length; break;
      case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    select(tabs[next], true);
  });
});

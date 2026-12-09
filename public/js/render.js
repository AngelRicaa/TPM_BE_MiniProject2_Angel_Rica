import { formatDate, getWaterStatus } from "./helpers.js";

export const renderStats = (plants) => {
  document.querySelector("#totalPlants").textContent = plants.length;
  document.querySelector("#needWater").textContent = plants.filter((plant) => getWaterStatus(plant).due).length;
  document.querySelector("#collectionCount").textContent = new Set(plants.map((plant) => plant.species.toLowerCase())).size;
};

export const renderPlants = (plants, container, handlers) => {
  container.replaceChildren();
  if (!plants.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = "<span>🪴</span><p>No plants found. Add your first plant!</p>";
    container.appendChild(empty);
    return;
  }

  plants.forEach((plant) => {
    const card = document.createElement("article");
    card.className = "plant-card";
    const status = getWaterStatus(plant);
    const emoji = document.createElement("div"); emoji.className = "plant-emoji"; emoji.textContent = "🪴";
    const name = document.createElement("h3"); name.textContent = plant.name;
    const species = document.createElement("p"); species.className = "plant-species"; species.textContent = plant.species;
    const category = document.createElement("p"); category.className = "plant-category"; category.textContent = plant.category?.name || "Uncategorized";
    const info = document.createElement("p"); info.className = "plant-info"; info.textContent = `☀️ ${plant.light} | 💧 Every ${plant.waterEvery} day(s)`;
    const acquired = document.createElement("p"); acquired.className = "plant-info"; acquired.textContent = `Added: ${formatDate(plant.dateAcquired)}`;
    const notes = document.createElement("p"); notes.className = "plant-info"; notes.textContent = plant.notes || "No notes yet.";
    const badge = document.createElement("span"); badge.className = status.due ? "plant-status due" : "plant-status"; badge.textContent = status.message;
    const actions = document.createElement("div"); actions.className = "card-actions";
    const water = document.createElement("button"); water.className = "btn-water"; water.textContent = "💧 Watered"; water.addEventListener("click", () => handlers.onWater(plant.id));
    const edit = document.createElement("button"); edit.className = "btn-edit"; edit.textContent = "Edit"; edit.addEventListener("click", () => handlers.onEdit(plant));
    const remove = document.createElement("button"); remove.className = "btn-delete"; remove.textContent = "Delete"; remove.addEventListener("click", () => handlers.onDelete(plant.id));
    actions.append(water, edit, remove);
    card.append(emoji, name, species, category, info, acquired, notes, badge, actions);
    container.appendChild(card);
  });
};

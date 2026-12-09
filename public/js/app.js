import { api } from "./api.js";
import { renderStats, renderPlants } from "./render.js";

const plantForm = document.querySelector("#plantForm");
const plantList = document.querySelector("#plantList");
const searchInput = document.querySelector("#searchInput");
const formTitle = document.querySelector("#formTitle");
const submitButton = document.querySelector("#submitButton");
const cancelEditButton = document.querySelector("#cancelEdit");
const formMessage = document.querySelector("#formMessage");
const pageStatus = document.querySelector("#pageStatus");
const categorySelect = document.querySelector("#plantCategory");
let plants = [];
let editingId = null;
let searchTimer;

const getToday = () => {
  const date = new Date();
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
};
document.querySelector("#plantDate").value = getToday();

const setPageStatus = (message, type = "info") => {
  pageStatus.textContent = message;
  pageStatus.className = `page-status ${type}`;
};
const setBusy = (busy) => { submitButton.disabled = busy; submitButton.textContent = busy ? "Saving…" : editingId ? "Save Changes" : "+ Add Plant"; };

async function loadCategories() {
  const categories = await api.getCategories();
  categorySelect.replaceChildren(new Option("Choose category", ""));
  categories.forEach((category) => categorySelect.add(new Option(category.name, category.id)));
}

async function loadPlants() {
  setPageStatus("Syncing plants with the database…", "info");
  plantList.innerHTML = '<div class="empty-state">Loading your plants…</div>';
  try {
    plants = await api.getPlants(searchInput.value.trim());
    renderStats(plants);
    renderPlants(plants, plantList, { onEdit: handleEdit, onDelete: handleDelete, onWater: handleWater });
    setPageStatus(`Connected. ${plants.length} plant(s) loaded from MySQL.`, "success");
  } catch (error) {
    plantList.innerHTML = '<div class="empty-state"><span>⚠️</span><p>Could not load plants. Make sure the backend and MySQL are running.</p></div>';
    setPageStatus(`Connection error: ${error.message}`, "error");
    console.error(error);
  }
}

function resetForm() {
  plantForm.reset(); editingId = null;
  formTitle.textContent = "Add a New Plant";
  submitButton.textContent = "+ Add Plant";
  cancelEditButton.classList.add("hidden");
  formMessage.textContent = "";
  document.querySelector("#plantDate").value = getToday();
}

plantForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!plantForm.checkValidity()) { plantForm.reportValidity(); return; }
  const payload = {
    name: document.querySelector("#plantName").value.trim(),
    species: document.querySelector("#plantSpecies").value.trim(),
    dateAcquired: document.querySelector("#plantDate").value,
    waterEvery: Number(document.querySelector("#waterEvery").value),
    light: document.querySelector("#plantLight").value,
    categoryId: Number(categorySelect.value),
    notes: document.querySelector("#plantNotes").value.trim(),
  };
  if (!payload.categoryId) { formMessage.textContent = "Please choose a category."; return; }
  try {
    setBusy(true);
    if (editingId !== null) await api.updatePlant(editingId, payload);
    else await api.createPlant(payload);
    resetForm();
    await loadPlants();
    setPageStatus("Changes saved to the MySQL database.", "success");
  } catch (error) {
    formMessage.textContent = error.message || "Failed to save plant.";
    setPageStatus(`Save failed: ${error.message}`, "error");
  } finally { setBusy(false); }
});

function handleEdit(plant) {
  editingId = plant.id;
  document.querySelector("#plantName").value = plant.name;
  document.querySelector("#plantSpecies").value = plant.species;
  document.querySelector("#plantDate").value = String(plant.dateAcquired).slice(0, 10);
  document.querySelector("#waterEvery").value = plant.waterEvery;
  document.querySelector("#plantLight").value = plant.light;
  document.querySelector("#plantNotes").value = plant.notes || "";
  categorySelect.value = plant.categoryId;
  formTitle.textContent = "Edit Plant";
  submitButton.textContent = "Save Changes";
  cancelEditButton.classList.remove("hidden");
  document.querySelector("#add-plant").scrollIntoView({ behavior: "smooth" });
}

async function handleDelete(id) {
  if (!confirm("Are you sure you want to delete this plant?")) return;
  try { await api.deletePlant(id); await loadPlants(); }
  catch (error) { setPageStatus(`Delete failed: ${error.message}`, "error"); }
}

async function handleWater(id) {
  try { await api.updatePlant(id, { lastWatered: getToday() }); await loadPlants(); }
  catch (error) { setPageStatus(`Could not update watering status: ${error.message}`, "error"); }
}

cancelEditButton.addEventListener("click", resetForm);
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(loadPlants, 250);
});

document.querySelectorAll('.navbar nav a').forEach((link) => link.addEventListener('click', () => {
  document.querySelector('.navbar nav a.active')?.classList.remove('active');
  link.classList.add('active');
}));

async function initializeApp() {
  try { await loadCategories(); await loadPlants(); }
  catch (error) { setPageStatus(`Could not connect to Nyiram API: ${error.message}`, "error"); console.error(error); }
}
initializeApp();

export const formatDate = (dateString) => {
  if (!dateString) return "-";
  const dateOnly = String(dateString).slice(0, 10);
  const [year, month, day] = dateOnly.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
};

export const getWaterStatus = (plant) => {
  const lastWatered = new Date(String(plant.lastWatered).slice(0, 10) + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const nextWatering = new Date(lastWatered);
  nextWatering.setDate(nextWatering.getDate() + Number(plant.waterEvery));
  const daysRemaining = Math.ceil((nextWatering - today) / 86400000);
  return daysRemaining <= 0 ? { due: true, message: "Time to water!" } : { due: false, message: `Water in ${daysRemaining} day(s)` };
};

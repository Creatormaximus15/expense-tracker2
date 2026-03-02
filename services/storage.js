export function saveToStorage(data) {
  try {
    localStorage.setItem("transactions", JSON.stringify(data));
  } catch (error) {
    console.error("Storage error:", error);
  }
}

export function loadFromStorage() {
  try {
    return JSON.parse(localStorage.getItem("transactions")) || [];
  } catch (error) {
    console.error("Load error:", error);
    return [];
  }
}
function saveEntry() {
  const category = document.getElementById("category").value;
  const notes = document.getElementById("notes").value;

  if (!category || !notes) {
    alert("Please select a category and enter notes.");
    return;
  }

  const entry = {
    timestamp: new Date().toISOString(),
    category: category,
    data: {
      note: notes
    }
  };

  const logs = JSON.parse(localStorage.getItem("life_logs") || "[]");
  logs.push(entry);
  localStorage.setItem("life_logs", JSON.stringify(logs));

  document.getElementById("status").innerText = "✔ Entry saved";
  document.getElementById("notes").value = "";
}

function exportLogs() {
  const logs = localStorage.getItem("life_logs") || "[]";
  const blob = new Blob([logs], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "life_logs.json";
  a.click();

  URL.revokeObjectURL(url);
}

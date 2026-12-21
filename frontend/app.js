const tasksEl = document.querySelector("#tasks");
const countEl = document.querySelector("#count");
const messageEl = document.querySelector("#message");

async function api(path, options = {}) {
  const response = await fetch(path, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!response.ok) {
    let detail = `Request failed (${response.status})`;
    try { detail = (await response.json()).detail || detail; } catch {}
    throw new Error(detail);
  }
  if (response.status === 204) return null;
  return response.json();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
}

async function loadTasks() {
  try {
    const tasks = await api("/api/tasks");
    countEl.textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"}`;
    tasksEl.innerHTML = tasks.length ? tasks.map(task => `
      <article class="task">
        <div class="task-main">
          <h3>${escapeHtml(task.title)}</h3>
          <p>${escapeHtml(task.description || "No description")}</p>
        </div>
        <select aria-label="Status for ${escapeHtml(task.title)}" data-status="${task.id}">
          <option value="todo" ${task.status === "todo" ? "selected" : ""}>To do</option>
          <option value="in_progress" ${task.status === "in_progress" ? "selected" : ""}>In progress</option>
          <option value="done" ${task.status === "done" ? "selected" : ""}>Done</option>
        </select>
        <button class="delete" data-delete="${task.id}" type="button">Delete</button>
      </article>`).join("") : '<div class="empty">No tasks yet. Create your first task above.</div>';
  } catch (error) {
    tasksEl.innerHTML = `<div class="empty">${escapeHtml(error.message)}</div>`;
  }
}

document.querySelector("#task-form").addEventListener("submit", async event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  try {
    await api("/api/tasks", { method: "POST", body: JSON.stringify({
      title: form.get("title"), description: form.get("description")
    })});
    event.currentTarget.reset();
    messageEl.textContent = "Task created successfully.";
    await loadTasks();
  } catch (error) { messageEl.textContent = error.message; }
});

tasksEl.addEventListener("change", async event => {
  const id = event.target.dataset.status;
  if (!id) return;
  try {
    await api(`/api/tasks/${id}`, { method: "PATCH", body: JSON.stringify({ status: event.target.value }) });
    await loadTasks();
  } catch (error) { alert(error.message); }
});

tasksEl.addEventListener("click", async event => {
  const id = event.target.dataset.delete;
  if (!id) return;
  if (!confirm("Delete this task?")) return;
  try {
    await api(`/api/tasks/${id}`, { method: "DELETE" });
    await loadTasks();
  } catch (error) { alert(error.message); }
});

api("/health").then(() => document.querySelector("#health").textContent = "API online")
  .catch(() => document.querySelector("#health").textContent = "API unavailable");
loadTasks();

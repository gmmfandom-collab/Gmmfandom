const MASCOTS_DEFAULT = [
  "โปก้าซัง", "ลูน่า", "คิงแมน", "จามมี่", "ปอมปอม", "ดอมิ", "นินิ", "มาม่า",
  "บิบิ", "โคโค่", "พีช", "มินิ", "โบว์", "ทอมมี่", "เจเจ", "อายู",
  "ลัคกี้", "ซันนี่", "คิวท์", "แคนดี้", "มิวสิค", "ฮันนี่", "ยูจิน", "มิโซะ",
  "พุดดิ้ง", "เบลล่า", "ชิโร่", "โมจิ", "บับเบิ้ล", "คัพเค้ก", "คุกกี้", "แพนด้า",
  "เนโกะ", "ดอลลี่"
];

const STORAGE_KEY = "gemmhouse_fandom_v1";
const ADMIN_PASS = "1234"; // เปลี่ยนรหัสแอดมินได้ตรงนี้

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    theme: "light",
    bookmarks: ["โปก้าซัง"],
    events: [
      {
        id: "ev-1",
        date: new Date().toISOString().slice(0, 10),
        start: "13:00",
        end: "15:00",
        title: "GEMMHOUSE Meet & Greet",
        mascots: ["โปก้าซัง", "ลูน่า"],
        type: "open",
        hashtag: "#GEMMHOUSE #อนุบาลหลานเจม"
      }
    ],
    stamps: {}
  };
}

let state = loadState();
let isAdmin = false;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  document.getElementById("themeToggle").textContent = state.theme === "dark" ? "☀️" : "🌙";
}

function renderUpcoming() {
  const container = document.getElementById("upcomingCarousel");
  const today = new Date();
  const days = [0, 1, 2].map(offset => {
    const d = new Date(today);
    d.setDate(today.getDate() + offset);
    return d.toISOString().slice(0, 10);
  });

  container.innerHTML = days.map(dateStr => {
    const evs = state.events.filter(e => e.date === dateStr);
    const items = evs.length
      ? evs.map(e => `<div>• <strong>${e.start}-${e.end}</strong> ${e.title} <span class="badge ${e.type === 'open' ? 'badge-open' : 'badge-closed'}">${e.type === 'open' ? 'งานเปิด' : 'งานปิด'}</span></div>`).join("")
      : `<div style="color:var(--muted)">ยังไม่มีตารางงาน</div>`;
    return `<div class="slide"><strong>${dateStr}</strong>${items}</div>`;
  }).join("");
}

function renderEvents() {
  const list = document.getElementById("eventList");
  const sorted = [...state.events].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  list.innerHTML = sorted.map(e => `
    <div class="event-item">
      <div>
        <strong>${e.title}</strong>
        <span class="badge ${e.type === 'open' ? 'badge-open' : 'badge-closed'}">${e.type === 'open' ? 'งานเปิด' : 'งานปิด'}</span>
        <div style="font-size:0.9rem;color:var(--muted)">${e.date} | ${e.start}–${e.end} | ${e.mascots.join(", ")}</div>
        <div style="font-size:0.85rem">${e.hashtag || ""}</div>
      </div>
      <div style="display:flex;gap:6px">
        <button class="btn btn-sm" onclick="copyTag('${(e.hashtag || "").replace(/'/g, "")}')">คัดลอกแฮชแท็ก</button>
        ${isAdmin ? `<button class="btn btn-sm" onclick="deleteEvent('${e.id}')">ลบ</button>` : ""}
      </div>
    </div>
  `).join("") || `<p style="color:var(--muted)">ยังไม่มีตารางงาน</p>`;
}

function copyTag(text) {
  if (!text) return;
  navigator.clipboard.writeText(text).then(() => alert("คัดลอกแฮชแท็กแล้ว: " + text));
}

function deleteEvent(id) {
  const pwd = prompt("กรอกรหัสผ่านแอดมินเพื่อลบ:");
  if (pwd !== ADMIN_PASS) return alert("รหัสผ่านไม่ถูกต้อง");
  state.events = state.events.filter(e => e.id !== id);
  saveState();
  renderUpcoming();
  renderEvents();
}

function renderMascots() {
  const q = (document.getElementById("mascotSearch").value || "").trim().toLowerCase();
  const grid = document.getElementById("mascotGrid");
  const sorted = [...MASCOTS_DEFAULT]
    .filter(n => n.toLowerCase().includes(q))
    .sort((a, b) => (state.bookmarks.includes(b) ? 1 : 0) - (state.bookmarks.includes(a) ? 1 : 0));

  grid.innerHTML = sorted.map(name => {
    const pinned = state.bookmarks.includes(name);
    return `
      <div class="mascot-card ${pinned ? "bookmarked" : ""}">
        <button class="pin-btn" onclick="toggleBookmark('${name}')" title="ปักหมุด">${pinned ? "★" : "☆"}</button>
        <div style="font-size:1.5rem">🧸</div>
        <strong>${name}</strong>
      </div>
    `;
  }).join("");

  const select = document.getElementById("stampMascot");
  select.innerHTML = MASCOTS_DEFAULT.map(n => `<option value="${n}">${n}</option>`).join("");
}

function toggleBookmark(name) {
  if (state.bookmarks.includes(name)) {
    state.bookmarks = state.bookmarks.filter(x => x !== name);
  } else {
    state.bookmarks.push(name);
  }
  saveState();
  renderMascots();
}

function renderStamps() {
  const container = document.getElementById("stampSummary");
  const dates = Object.keys(state.stamps).sort().reverse();
  container.innerHTML = dates.map(d => `
    <div class="stamp-item">
      <strong>${d}</strong>
      <span>${state.stamps[d].join(" • ")} (${state.stamps[d].length}/3)</span>
    </div>
  `).join("") || `<p style="color:var(--muted)">ยังไม่มีตราปั้มประจำวัน</p>`;
}

// Modal helpers
const overlay = document.getElementById("modalOverlay");
document.getElementById("closeModal").onclick = () => overlay.classList.add("hidden");

document.getElementById("addEventBtn").onclick = () => {
  document.getElementById("modalTitle").textContent = "เพิ่มตารางงานใหม่";
  document.getElementById("modalBody").innerHTML = `
    <label>ชื่องาน <input id="evTitle" class="input" placeholder="เช่น GEMMHOUSE Fan Sign" /></label>
    <label>วันที่ <input id="evDate" type="date" class="input" value="${new Date().toISOString().slice(0,10)}" /></label>
    <label>เวลาเริ่ม <input id="evStart" type="time" class="input" value="13:00" /></label>
    <label>เวลาจบ <input id="evEnd" type="time" class="input" value="15:00" /></label>
    <label>ประเภทงาน
      <select id="evType" class="input">
        <option value="open">งานเปิด</option>
        <option value="closed">งานปิด</option>
      </select>
    </label>
    <label>หลานที่ร่วมงาน (คั่นด้วย ,) <input id="evMascots" class="input" value="โปก้าซัง" /></label>
    <label>แฮชแท็ก <input id="evTag" class="input" value="#GEMMHOUSE #อนุบาลหลานเจม" /></label>
    <div style="margin-top:12px;text-align:right">
      <button id="saveEventBtn" class="btn btn-primary">บันทึก</button>
    </div>
  `;
  overlay.classList.remove("hidden");
  document.getElementById("saveEventBtn").onclick = () => {
    const title = document.getElementById("evTitle").value.trim();
    if (!title) return alert("กรุณากรอกชื่องาน");
    state.events.push({
      id: "ev-" + Date.now(),
      title,
      date: document.getElementById("evDate").value,
      start: document.getElementById("evStart").value,
      end: document.getElementById("evEnd").value,
      type: document.getElementById("evType").value,
      mascots: document.getElementById("evMascots").value.split(",").map(s => s.trim()).filter(Boolean),
      hashtag: document.getElementById("evTag").value.trim()
    });
    saveState();
    renderUpcoming();
    renderEvents();
    overlay.classList.add("hidden");
  };
};

// Wiring
document.getElementById("themeToggle").onclick = () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveState();
  applyTheme();
};

document.getElementById("adminToggle").onclick = () => {
  if (!isAdmin) {
    const pwd = prompt("กรอกรหัสผ่านแอดมิน (ค่าเริ่มต้น: 1234):");
    if (pwd !== ADMIN_PASS) return alert("รหัสผ่านไม่ถูกต้อง");
    isAdmin = true;
    document.body.classList.add("is-admin");
    document.getElementById("adminToggle").textContent = "ออกจากโหมดแอดมิน";
  } else {
    isAdmin = false;
    document.body.classList.remove("is-admin");
    document.getElementById("adminToggle").textContent = "โหมดแอดมิน";
  }
  renderEvents();
};

document.querySelectorAll(".tab").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  };
});

document.getElementById("prevSlide").onclick = () => {
  document.getElementById("upcomingCarousel").scrollBy({ left: -260, behavior: "smooth" });
};
document.getElementById("nextSlide").onclick = () => {
  document.getElementById("upcomingCarousel").scrollBy({ left: 260, behavior: "smooth" });
};

document.getElementById("mascotSearch").oninput = renderMascots;

document.getElementById("stampDate").value = new Date().toISOString().slice(0, 10);
document.getElementById("addStampBtn").onclick = () => {
  const d = document.getElementById("stampDate").value;
  const m = document.getElementById("stampMascot").value;
  if (!d) return alert("กรุณาเลือกวันที่");
  if (!state.stamps[d]) state.stamps[d] = [];
  if (state.stamps[d].includes(m)) return alert("ปั้มหลานคนนี้ไปแล้วในวันนี้");
  if (state.stamps[d].length >= 3) return alert("ปั้มได้สูงสุด 3 หลานต่อวัน");
  state.stamps[d].push(m);
  saveState();
  renderStamps();
};

applyTheme();
renderUpcoming();
renderEvents();
renderMascots();
renderStamps();

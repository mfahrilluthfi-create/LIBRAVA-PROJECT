const STORAGE_KEY = "ruang-baca-library-v1";
const AUTH_KEY = "ruang-baca-demo-session";
const ACCOUNTS = [
  { email: "admin@librava.id", password: "baca123", role: "admin", name: "Admin Perpustakaan", label: "Admin" }
];
let currentUser = ACCOUNTS.find(account => account.role === sessionStorage.getItem("ruang-baca-demo-session")) || null;
function canAct(request) {
  return currentUser?.role === "admin" && request.status.startsWith("pending-");
}
function applyUserBadge() {
  const name = document.querySelector(".user-name"), role = document.querySelector(".user-role");
  if (name && currentUser) name.textContent = currentUser.name;
  const avatar = document.querySelector(".avatar");
  if (avatar && currentUser) avatar.textContent = "AD";
  if (role && currentUser) role.textContent = currentUser.label;
}
const icon = {
  books: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"/></svg>',
  loan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M16 3h5v5M21 3l-9 9M7 8h5"/></svg>',
  people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/></svg>',
  trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m16 4 4 4L8 20H4v-4z"/><path d="m14 6 4 4"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/></svg>',
  return: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-2"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 6-12 12M6 6l12 12"/></svg>'
};
const defaultData = {
  books: [
    { id: "b1", title: "Laut Bercerita", author: "Leila S. Chudori", category: "Fiksi", year: 2017, isbn: "9786024246945", quantity: 5, cover: 1, synopsis: "Kisah Biru Laut dan orang-orang terdekatnya di tengah pergolakan politik Indonesia. Novel ini mengangkat persahabatan, kehilangan, dan keberanian untuk terus mengingat." },
    { id: "b2", title: "Filosofi Teras", author: "Henry Manampiring", category: "Pengembangan Diri", year: 2018, isbn: "9786024125189", quantity: 4, cover: 2, synopsis: "Pengantar praktis filsafat Stoa untuk menghadapi hal-hal yang berada di luar kendali. Gagasan klasik dibawa ke situasi sehari-hari agar lebih mudah diterapkan." },
    { id: "b3", title: "Bumi Manusia", author: "Pramoedya Ananta Toer", category: "Sastra", year: 1980, isbn: "9789799731234", quantity: 3, cover: 3, synopsis: "Mengikuti Minke, pemuda pribumi cerdas yang hidup pada masa kolonial Hindia Belanda. Perjalanannya bersinggungan dengan pendidikan, ketidakadilan, dan pencarian jati diri." },
    { id: "b4", title: "Atomic Habits", author: "James Clear", category: "Pengembangan Diri", year: 2018, isbn: "9780735211292", quantity: 4, cover: 4, synopsis: "James Clear membahas bagaimana perubahan kecil yang dilakukan konsisten dapat membentuk kebiasaan dan hasil jangka panjang. Tersedia kerangka praktis untuk membangun atau mengubah kebiasaan." },
    { id: "b5", title: "Pulang", author: "Tere Liye", category: "Fiksi", year: 2015, isbn: "9786020822129", quantity: 3, cover: 5, synopsis: "Bujang tumbuh dari kehidupan sederhana dan memasuki dunia yang penuh intrik. Perjalanannya membawanya pada pertanyaan tentang keluarga, kesetiaan, dan pilihan hidup." },
    { id: "b6", title: "Sebuah Seni untuk Bersikap Bodo Amat", author: "Mark Manson", category: "Pengembangan Diri", year: 2016, isbn: "9786024526986", quantity: 2, cover: 6, synopsis: "Buku pengembangan diri yang mengajak pembaca memilih nilai hidup secara sadar, menerima keterbatasan, dan berhenti mengejar kesempurnaan." },
    { id: "b7", title: "Laskar Pelangi", author: "Andrea Hirata", category: "Fiksi", year: 2005, isbn: "9789793062792", quantity: 5, cover: 7, synopsis: "Sekelompok anak di Belitung mengejar pendidikan dan mimpi di tengah keterbatasan. Persahabatan serta semangat belajar mereka menjadi inti kisah." },
    { id: "b8", title: "Sapiens", author: "Yuval Noah Harari", category: "Sejarah", year: 2011, isbn: "9780062316097", quantity: 3, cover: 8, synopsis: "Yuval Noah Harari mengulas perjalanan Homo sapiens dari masa prasejarah hingga masyarakat modern, termasuk perkembangan budaya, ekonomi, dan keyakinan manusia." }
  ],
  members: [
    { id: "m1", name: "Aulia Rahman", email: "aulia.rahman@dummy.invalid", phone: "", joined: "2025-01-15" },
    { id: "m2", name: "Bagus Pratama", email: "bagus.pratama@dummy.invalid", phone: "", joined: "2025-02-02" },
    { id: "m3", name: "Citra Lestari", email: "citra.lestari@dummy.invalid", phone: "", joined: "2025-02-18" },
    { id: "m4", name: "Daffa Saputra", email: "daffa.saputra@dummy.invalid", phone: "", joined: "2025-03-06" },
    { id: "m5", name: "Eka Wulandari", email: "eka.wulandari@dummy.invalid", phone: "", joined: "2025-03-21" }
  ],
  loans: [
    { id: "l1", bookId: "b1", memberId: "m1", borrowedAt: dateOffset(-3), dueAt: dateOffset(11), returnedAt: null },
    { id: "l2", bookId: "b4", memberId: "m2", borrowedAt: dateOffset(-1), dueAt: dateOffset(13), returnedAt: null },
    { id: "l3", bookId: "b3", memberId: "m3", borrowedAt: dateOffset(0), dueAt: dateOffset(14), returnedAt: null },
    { id: "l4", bookId: "b2", memberId: "m4", borrowedAt: dateOffset(-18), dueAt: dateOffset(-4), returnedAt: dateOffset(-5) },
    { id: "l5", bookId: "b7", memberId: "m5", borrowedAt: dateOffset(-12), dueAt: dateOffset(2), returnedAt: dateOffset(-2) }
  ],
  activity: [
    { type: "borrow", text: "Aulia Rahman meminjam", detail: "Laut Bercerita", date: sampleTimestamp(-3, 9, 30) },
    { type: "return", text: "Bagus Pratama mengembalikan", detail: "Filosofi Teras", date: sampleTimestamp(-2, 14, 15) },
    { type: "borrow", text: "Citra Lestari meminjam", detail: "Bumi Manusia", date: sampleTimestamp(-1, 10, 0) },
    { type: "borrow", text: "Daffa Saputra meminjam", detail: "Atomic Habits", date: sampleTimestamp(0, 11, 20) }
  ],
  loanRequests: []
};
let data = loadData();
let currentPage = "dashboard";
let loanFilter = "active";
let globalQuery = "";
let bookCategory = "Semua kategori";
let publicQuery = "";
let publicCategory = "";
let requestFilter = "pending";

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return structuredClone(defaultData);
    const parsed = JSON.parse(saved);
    if (!parsed || !Array.isArray(parsed.books) || !Array.isArray(parsed.members) || !Array.isArray(parsed.loans)) throw new Error("Format data tidak sesuai.");
    const books = parsed.books.map(book => {
      const sample = defaultData.books.find(item => item.id === book.id);
      return { ...book, synopsis: String(book.synopsis || sample?.synopsis || "Sinopsis belum ditambahkan oleh pengelola.") };
    });
    return {
      ...defaultData,
      ...parsed,
      books,
      activity: Array.isArray(parsed.activity) ? parsed.activity : [],
      loanRequests: Array.isArray(parsed.loanRequests) ? parsed.loanRequests : []
    };
  } catch (error) {
    console.error("Gagal membaca data perpustakaan:", error);
    return structuredClone(defaultData);
  }
}
function saveData() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); return true; }
  catch (error) { console.error("Gagal menyimpan data perpustakaan:", error); toast("Data gagal disimpan. Periksa ruang penyimpanan browser.", true); return false; }
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function uid(prefix) { return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function getBook(id) { return data.books.find(book => book.id === id); }
function getMember(id) { return data.members.find(member => member.id === id); }
function activeLoans() { return data.loans.filter(loan => !loan.returnedAt); }
function reservedRequestCount(bookId, ignoreRequestId = "") {
  return data.loanRequests.filter(request => request.bookId === bookId && request.id !== ignoreRequestId && request.status.startsWith("pending-")).length;
}
function availableCount(book, ignoreRequestId = "") {
  return Math.max(0, Number(book.quantity) - activeLoans().filter(loan => loan.bookId === book.id).length - reservedRequestCount(book.id, ignoreRequestId));
}
function renderPublicPage() {
  const categories = [...new Set(data.books.map(book => book.category).filter(Boolean))].sort();
  const categoryFilter = document.getElementById("publicCategoryFilter");
  if (publicCategory && !categories.includes(publicCategory)) publicCategory = "";
  categoryFilter.innerHTML = `<option value="">Semua kategori</option>${categories.map(category => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("")}`;
  categoryFilter.value = publicCategory;

  const query = publicQuery.trim().toLowerCase();
  const books = data.books.filter(book => {
    const searchable = `${book.title} ${book.author} ${book.category} ${book.synopsis}`.toLowerCase();
    return searchable.includes(query) && (!publicCategory || book.category === publicCategory);
  });
  document.getElementById("publicResultCount").textContent = `${books.length} buku ditemukan`;
  document.getElementById("publicBookGrid").innerHTML = books.length
    ? books.map(publicBookCard).join("")
    : `<div class="public-empty"><strong>Buku belum ditemukan</strong><span>Coba kata kunci atau kategori yang berbeda.</span></div>`;
}
function publicBookCard(book) {
  const available = availableCount(book);
  const cover = Number(book.cover) >= 1 && Number(book.cover) <= 8 ? book.cover : 1;
  return `<article class="public-book-card">
        <div class="public-book-cover cover-${cover}"><span class="public-cover-title">${escapeHtml(book.title)}</span><span class="public-cover-author">${escapeHtml(book.author)}</span></div>
        <div class="public-book-content">
          <div class="public-book-meta"><span class="public-category">${escapeHtml(book.category)}</span><span class="public-status ${available ? "available" : "unavailable"}"><i></i>${available ? "Tersedia" : "Tidak tersedia"}</span></div>
          <h3>${escapeHtml(book.title)}</h3>
          <p class="public-book-author">${escapeHtml(book.author)} · ${book.year || "—"}</p>
          <p class="public-book-synopsis">${escapeHtml(book.synopsis || "Sinopsis belum ditambahkan oleh pengelola.")}</p>
          <div class="public-stock"><span>Ketersediaan</span><strong>${available} dari ${Number(book.quantity) || 0} eksemplar</strong></div>
          <button class="button button-primary public-request-button" type="button" data-action="apply-loan" data-id="${escapeHtml(book.id)}" ${available ? "" : "disabled"}>Ajukan peminjaman</button>
          <button class="public-book-detail-trigger" type="button" data-public-book-id="${escapeHtml(book.id)}" aria-label="Lihat info ${escapeHtml(book.title)}">Lihat info <span aria-hidden="true">→</span></button>
        </div>
      </article>`;
}
function openPublicBookDetails(bookId) {
  const book = getBook(bookId);
  if (!book) return;
  const available = availableCount(book);
  const cover = Number(book.cover) >= 1 && Number(book.cover) <= 8 ? book.cover : 1;
  const modalRoot = document.getElementById("modalRoot");
  modalRoot.innerHTML = `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal public-detail-modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <header class="modal-head"><div><h2 id="modalTitle">${escapeHtml(book.title)}</h2><p>Detail buku di LIBRAVA</p></div><button type="button" class="close-button" data-action="close-modal" aria-label="Tutup info buku">${icon.close}</button></header>
        <div class="public-book-cover public-detail-cover cover-${cover}"><span class="public-cover-title">${escapeHtml(book.title)}</span><span class="public-cover-author">${escapeHtml(book.author)}</span></div>
        <div class="public-detail-body">
          <div class="public-book-meta"><span class="public-category">${escapeHtml(book.category)}</span><span class="public-status ${available ? "available" : "unavailable"}"><i></i>${available ? "Tersedia" : "Tidak tersedia"}</span></div>
          <p class="public-detail-author">${escapeHtml(book.author)} · ${book.year || "—"}</p>
          <h3>Sinopsis</h3>
          <p class="public-detail-synopsis">${escapeHtml(book.synopsis || "Sinopsis belum ditambahkan oleh pengelola.")}</p>
          <div class="public-stock"><span>Ketersediaan</span><strong>${available} dari ${Number(book.quantity) || 0} eksemplar</strong></div>
          <button class="button button-primary public-request-button" type="button" data-action="apply-loan" data-id="${escapeHtml(book.id)}" ${available ? "" : "disabled"}>Ajukan peminjaman</button>
        </div>
      </section></div>`;
  modalRoot.querySelector(".close-button").focus();
}
function openPublicLoanForm(bookId) {
  const book = getBook(bookId);
  if (!book || availableCount(book) < 1) return toast("Buku sedang tidak tersedia untuk diajukan.", true);
  const body = `<p class="confirm-copy">Permohonan untuk <strong>${escapeHtml(book.title)}</strong> akan diperiksa oleh petugas, lalu diteruskan kepada pimpinan perpustakaan.</p><div class="form-grid">${field("applicantName", "Nama lengkap", "", "text", true, "Nama pemohon")}${field("applicantEmail", "Alamat email", "", "email", true, "nama@email.com")}${field("applicantPhone", "Nomor telepon", "", "tel", false, "08xx-xxxx-xxxx")}</div>`;
  showModal("Ajukan peminjaman buku", "Isi data pemohon. Status dapat dilacak dengan kode permohonan.", body, "Kirim permohonan");
  document.getElementById("modalForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("applicantEmail")).trim().toLowerCase();
    if (availableCount(book) < 1) return toast("Buku baru saja habis dipesan. Pilih buku lain.", true);
    if (data.loanRequests.some(request => request.email.toLowerCase() === email && request.bookId === book.id && request.status.startsWith("pending-"))) {
      return toast("Masih ada permohonan aktif untuk buku ini dengan alamat email tersebut.", true);
    }
    const request = {
      id: uid("r"),
      code: `LIB-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      bookId: book.id,
      name: String(form.get("applicantName")).trim(),
      email,
      phone: String(form.get("applicantPhone")).trim(),
      status: "pending-librarian",
      createdAt: new Date().toISOString()
    };
    data.loanRequests.unshift(request);
    if (!saveData()) {
      data.loanRequests.shift();
      return;
    }
    closeModal();
    renderPublicPage();
    document.getElementById("trackingCode").value = request.code;
    showRequestStatus(request);
    toast("Permohonan terkirim. Simpan kode pelacakan Anda.");
  });
}
function showRequestStatus(request) {
  const result = document.getElementById("trackingResult");
  if (!request) {
    result.className = "tracking-result error";
    result.textContent = "Kode permohonan tidak ditemukan di browser ini.";
    return;
  }
  const book = getBook(request.bookId);
  const descriptions = {
    "pending-librarian": "Menunggu verifikasi petugas perpustakaan",
    "pending-supervisor": "Terverifikasi petugas; menunggu persetujuan pimpinan",
    approved: "Disetujui. Silakan hubungi perpustakaan untuk pengambilan buku",
    rejected: `Tidak disetujui${request.reason ? `: ${request.reason}` : ""}`
  };
  result.className = `tracking-result ${request.status === "rejected" ? "error" : ""}`;
  result.innerHTML = `<strong>${escapeHtml(descriptions[request.status] || "Status tidak diketahui")}</strong><span>${escapeHtml(book?.title || "Buku tidak lagi tersedia")} · Kode ${escapeHtml(request.code)}</span>`;
}
function renderRequests() {
  const query = globalQuery.trim().toLowerCase();
  const requests = data.loanRequests.filter(request => {
    const pending = request.status.startsWith("pending-");
    const matchesStatus = requestFilter === "all" || (requestFilter === "pending" ? pending : !pending);
    return matchesStatus && `${request.name} ${request.email} ${getBook(request.bookId)?.title || ""} ${request.code}`.toLowerCase().includes(query);
  }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return `<div class="page-heading"><div><div class="eyebrow">Kategori B · Tata kelola layanan</div><h1>Permohonan peminjaman</h1><p class="page-description">Tinjau permohonan melalui verifikasi petugas dan persetujuan pimpinan. Setiap tahap memperbarui status pelacakan pemohon.</p></div></div>
    <div class="page-tabs"><button class="tab-button ${requestFilter === "pending" ? "active" : ""}" data-request-filter="pending">Perlu diproses (${data.loanRequests.filter(request => request.status.startsWith("pending-")).length})</button><button class="tab-button ${requestFilter === "completed" ? "active" : ""}" data-request-filter="completed">Selesai (${data.loanRequests.filter(request => !request.status.startsWith("pending-")).length})</button><button class="tab-button ${requestFilter === "all" ? "active" : ""}" data-request-filter="all">Semua (${data.loanRequests.length})</button></div>
    <section class="section-panel"><div class="table-wrap"><table><thead><tr><th>Pemohon</th><th>Buku</th><th>Diajukan</th><th>Tahap / status</th><th>Aksi</th></tr></thead><tbody>${requests.length ? requests.map(requestRow).join("") : `<tr><td colspan="5"><div class="empty-state"><strong>Belum ada permohonan</strong>Permohonan layanan akan muncul di sini.</div></td></tr>`}</tbody></table></div><div class="pagination"><span>Menampilkan ${requests.length} permohonan</span><span>Persetujuan terdiri dari 2 tahap</span></div></section>`;
}
function requestRow(request) {
  const book = getBook(request.bookId);
  const statuses = {
    "pending-librarian": '<span class="status warning">Menunggu verifikasi</span>',
    "pending-supervisor": '<span class="status warning">Menunggu persetujuan</span>',
    approved: '<span class="status neutral">Disetujui</span>',
    rejected: '<span class="status danger">Tidak disetujui</span>'
  };
  let action = '<span class="table-secondary">Selesai</span>';
  if (request.status === "pending-librarian" && !canAct(request)) {
    action = '<span class="table-secondary">Menunggu verifikasi petugas</span>';
  } else if (request.status === "pending-supervisor" && !canAct(request)) {
    action = '<span class="table-secondary">Menunggu persetujuan pimpinan</span>';
  } else if (request.status === "pending-librarian") {
    action = `<div class="request-actions"><button class="row-action" data-action="advance-request" data-id="${escapeHtml(request.id)}">Verifikasi petugas</button><button class="row-action reject-action" data-action="reject-request" data-id="${escapeHtml(request.id)}">Tolak</button></div>`;
  } else if (request.status === "pending-supervisor") {
    action = `<div class="request-actions"><button class="row-action" data-action="approve-request" data-id="${escapeHtml(request.id)}">Setujui sebagai pimpinan</button><button class="row-action reject-action" data-action="reject-request" data-id="${escapeHtml(request.id)}">Tolak</button></div>`;
  }
  return `<tr><td><div class="table-primary">${escapeHtml(request.name)}</div><div class="table-secondary">${escapeHtml(request.email)} · ${escapeHtml(request.code)}</div></td><td><div class="table-primary">${escapeHtml(book?.title || "Buku tidak tersedia")}</div></td><td>${formatDate(String(request.createdAt || "").slice(0, 10))}</td><td>${statuses[request.status] || '<span class="status neutral">Status tidak diketahui</span>'}</td><td>${action}</td></tr>`;
}
function formatDate(date) {
  if (!date) return "—";
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(new Date(date + "T00:00:00"));
}
function relativeDate(date) {
  const diff = Math.floor((new Date(date + "T00:00:00") - new Date(new Date().toDateString())) / 86400000);
  if (diff < 0) return `Terlambat ${Math.abs(diff)} hari`;
  if (diff === 0) return "Jatuh tempo hari ini";
  return `${diff} hari lagi`;
}
function toast(message, error) {
  const el = document.createElement("div");
  el.className = "toast" + (error ? " error" : "");
  el.textContent = message;
  document.getElementById("toastWrap").appendChild(el);
  setTimeout(() => el.remove(), 3200);
}
function setPage(page) {
  currentPage = page;
  document.querySelectorAll("#navigation button").forEach(button => button.classList.toggle("active", button.dataset.page === page));
  document.getElementById("breadcrumbCurrent").textContent = ({ dashboard: "Ringkasan", books: "Koleksi Buku", loans: "Peminjaman", requests: "Permohonan", members: "Anggota" })[page];
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("mobileOverlay").classList.remove("visible");
  render();
}
function updateNav() {
  document.getElementById("navBookCount").textContent = data.books.length;
  document.getElementById("navLoanCount").textContent = activeLoans().length;
  document.getElementById("navRequestCount").textContent = data.loanRequests.filter(request => request.status.startsWith("pending-")).length;
  document.getElementById("navMemberCount").textContent = data.members.length;
}
function render() {
  updateNav();
  const root = document.getElementById("content");
  if (currentPage === "dashboard") root.innerHTML = renderDashboard();
  if (currentPage === "books") root.innerHTML = renderBooks();
  if (currentPage === "loans") root.innerHTML = renderLoans();
  if (currentPage === "requests") root.innerHTML = renderRequests();
  if (currentPage === "members") root.innerHTML = renderMembers();
}
function renderDashboard() {
  const totalCopies = data.books.reduce((sum, book) => sum + Number(book.quantity || 0), 0);
  const overdue = activeLoans().filter(loan => loan.dueAt < today()).length;
  const popular = data.books.map(book => ({ ...book, count: data.loans.filter(loan => loan.bookId === book.id).length })).sort((a, b) => b.count - a.count).slice(0, 4);
  const waitingLibrarian = data.loanRequests.filter(request => request.status === "pending-librarian").length;
  const waitingSupervisor = data.loanRequests.filter(request => request.status === "pending-supervisor").length;
  return `<div class="page-heading"><div><div class="eyebrow">Selamat datang kembali</div><h1>Ringkasan perpustakaan</h1><p class="page-description">Pantau koleksi, anggota, dan aktivitas perpustakaanmu hari ini.</p></div><button class="button button-primary" data-action="add-book">${icon.plus} Tambah buku</button></div>
        <section class="stats-grid">
          ${statCard("Total koleksi", data.books.length, `${totalCopies} eksemplar di katalog`, "books", "")}
          ${statCard("Sedang dipinjam", activeLoans().length, `${overdue} perlu dikembalikan`, "loan", "orange")}
          ${statCard("Anggota aktif", data.members.length, "Terdaftar di perpustakaan", "users", "blue")}
          ${statCard("Total peminjaman", data.loans.length, "Sepanjang waktu", "trend", "pink")}
        </section>
        <section class="dashboard-grid">
          <div class="panel"><div class="panel-heading"><div><h2 class="panel-title">Aktivitas peminjaman</h2><div class="panel-subtitle">Ringkasan peminjaman dan pengembalian</div></div><div class="legend"><span><i></i>Dipinjam</span><span><i class="pale"></i>Dikembalikan</span></div></div>${renderChart()}</div>
          <div class="panel"><div class="panel-heading"><div><h2 class="panel-title">Aktivitas terbaru</h2><div class="panel-subtitle">Pembaruan dari perpustakaanmu</div></div><button class="text-button" data-page="loans">Lihat semua</button></div>${renderActivity()}</div>
        </section>
        <section class="dashboard-grid">
          <div class="section-panel"><div class="section-toolbar"><div><div class="toolbar-title">Koleksi pilihan</div><div class="panel-subtitle">Buku yang paling sering dipinjam</div></div><button class="text-button" data-page="books">Lihat katalog →</button></div>
            <div class="book-grid">${popular.length ? popular.map(bookCard).join("") : `<div class="empty-state">Belum ada buku dalam koleksi.</div>`}</div></div>
          <div class="panel"><div class="panel-heading"><div><h2 class="panel-title">Peminjaman aktif</h2><div class="panel-subtitle">Jangan lupa pantau tanggal kembali</div></div><button class="text-button" data-page="loans">Semua →</button></div>${renderDashboardLoans()}</div>
        </section>
        <section class="section-panel request-summary"><div class="section-toolbar"><div><div class="toolbar-title">Alur persetujuan layanan</div><div class="panel-subtitle">Permohonan peminjaman diproses transparan melalui dua tahap.</div></div><button class="text-button" data-page="requests">Tinjau permohonan →</button></div><div class="request-summary-steps"><div><strong>${waitingLibrarian}</strong><span>Verifikasi petugas</span></div><div><strong>${waitingSupervisor}</strong><span>Persetujuan pimpinan</span></div></div></section>`;
}
function statCard(label, value, note, iconName, color) {
  return `<article class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon ${color}">${icon[iconName]}</span></div><div class="stat-number">${value}</div><div class="stat-foot">${note}</div></article>`;
}
function renderChart() {
  const monthData = [];
  for (let offset = 5; offset >= 0; offset--) {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - offset);
    const year = date.getFullYear(), month = date.getMonth();
    const borrowed = data.loans.filter(loan => { const d = new Date(loan.borrowedAt + "T00:00:00"); return d.getFullYear() === year && d.getMonth() === month; }).length;
    const returned = data.loans.filter(loan => { if (!loan.returnedAt) return false; const d = new Date(loan.returnedAt + "T00:00:00"); return d.getFullYear() === year && d.getMonth() === month; }).length;
    monthData.push({ label: new Intl.DateTimeFormat("id-ID", { month: "short" }).format(date), borrowed, returned });
  }
  const max = Math.max(4, ...monthData.flatMap(item => [item.borrowed, item.returned]));
  return `<div class="chart">${monthData.map(item => `<div class="chart-col"><div class="bar-pair"><div class="bar" title="${item.borrowed} dipinjam" style="height:${Math.max(7, item.borrowed / max * 100)}%"></div><div class="bar secondary" title="${item.returned} dikembalikan" style="height:${Math.max(7, item.returned / max * 100)}%"></div></div><div class="chart-label">${item.label}</div></div>`).join("")}</div>`;
}
function renderActivity() {
  const activities = [...data.activity].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4);
  if (!activities.length) return `<div class="empty-state">Aktivitas akan muncul di sini.</div>`;
  return `<div class="activity-list">${activities.map(item => `<div class="activity-item"><div class="activity-dot ${item.type === "return" ? "return" : ""}">${icon[item.type === "return" ? "return" : "loan"]}</div><div class="activity-copy"><strong>${escapeHtml(item.text)}</strong> ${escapeHtml(item.detail)}<div class="activity-time">${new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(item.date))}</div></div></div>`).join("")}</div>`;
}
function renderDashboardLoans() {
  const loans = activeLoans().slice(0, 4);
  if (!loans.length) return `<div class="empty-state">Tidak ada peminjaman aktif.</div>`;
  return `<div class="activity-list">${loans.map(loan => {
    const book = getBook(loan.bookId), member = getMember(loan.memberId), late = loan.dueAt < today();
    return `<div class="activity-item"><div class="activity-dot">${icon.books}</div><div class="activity-copy"><strong>${escapeHtml(book?.title || "Buku dihapus")}</strong><br>${escapeHtml(member?.name || "Anggota dihapus")} · ${escapeHtml(relativeDate(loan.dueAt))}<div class="activity-time">Batas: ${formatDate(loan.dueAt)} ${late ? " • Terlambat" : ""}</div></div></div>`;
  }).join("")}</div>`;
}
function bookCard(book) {
  const available = availableCount(book);
  return `<article class="book-card"><div class="book-cover cover-${Number(book.cover) >= 1 && Number(book.cover) <= 8 ? book.cover : 1}"><div class="cover-title">${escapeHtml(book.title)}</div><div class="cover-author">${escapeHtml(book.author)}</div></div><div class="book-info"><div class="book-category">${escapeHtml(book.category)}</div><div class="book-title" title="${escapeHtml(book.title)}">${escapeHtml(book.title)}</div><div class="book-author">${escapeHtml(book.author)} · ${book.year || "—"}</div><p class="book-synopsis">${escapeHtml(book.synopsis || "Sinopsis belum ditambahkan oleh pengelola.")}</p><div class="book-meta"><span class="availability ${available === 0 ? "out" : ""}">${available} / ${book.quantity} tersedia</span><span class="card-actions"><button class="mini-button" title="Edit buku" aria-label="Edit ${escapeHtml(book.title)}" data-action="edit-book" data-id="${book.id}">${icon.edit}</button><button class="mini-button" title="Pinjam buku" aria-label="Pinjam ${escapeHtml(book.title)}" data-action="borrow-book" data-id="${book.id}" ${available === 0 || !data.members.length ? "disabled" : ""}>${icon.loan}</button><button class="mini-button" title="Hapus buku" aria-label="Hapus ${escapeHtml(book.title)}" data-action="delete-book" data-id="${book.id}">${icon.trash}</button></span></div></div></article>`;
}
function renderBooks() {
  const query = globalQuery.trim().toLowerCase();
  let books = data.books.filter(book => `${book.title} ${book.author} ${book.category} ${book.isbn} ${book.synopsis}`.toLowerCase().includes(query));
  if (bookCategory !== "Semua kategori") books = books.filter(book => book.category === bookCategory);
  const categories = [...new Set(data.books.map(book => book.category).filter(Boolean))].sort();
  return `<div class="page-heading"><div><div class="eyebrow">Jelajahi koleksi</div><h1>Koleksi buku</h1><p class="page-description">Temukan dan kelola semua buku yang tersedia di perpustakaan.</p></div><button class="button button-primary" data-action="add-book">${icon.plus} Tambah buku</button></div>
        <section class="section-panel"><div class="section-toolbar"><div><div class="toolbar-title">${books.length} buku ditemukan</div><div class="panel-subtitle">Pilih buku untuk melihat ketersediaan atau mulai peminjaman</div></div><div class="toolbar-controls"><select class="select" id="categoryFilter"><option>Semua kategori</option>${categories.map(cat => `<option ${bookCategory === cat ? "selected" : ""}>${escapeHtml(cat)}</option>`).join("")}</select><button class="button button-outline" data-action="add-book">${icon.plus} Buku baru</button></div></div>
        ${books.length ? `<div class="book-grid">${books.map(bookCard).join("")}</div>` : `<div class="empty-state"><strong>Buku tidak ditemukan</strong>Coba kata kunci atau kategori lain.</div>`}</section>`;
}
function renderLoans() {
  const query = globalQuery.trim().toLowerCase();
  let loans = data.loans.filter(loan => loanFilter === "all" || (loanFilter === "active" ? !loan.returnedAt : !!loan.returnedAt));
  loans = loans.filter(loan => {
    const book = getBook(loan.bookId), member = getMember(loan.memberId);
    return `${book?.title || ""} ${member?.name || ""} ${member?.email || ""}`.toLowerCase().includes(query);
  }).sort((a, b) => new Date(b.borrowedAt) - new Date(a.borrowedAt));
  return `<div class="page-heading"><div><div class="eyebrow">Sirkulasi koleksi</div><h1>Peminjaman</h1><p class="page-description">Kelola buku yang sedang dipinjam dan catat pengembaliannya.</p></div><button class="button button-primary" data-action="new-loan">${icon.plus} Pinjam buku</button></div>
        <div class="page-tabs"><button class="tab-button ${loanFilter === "active" ? "active" : ""}" data-filter="active">Sedang dipinjam (${activeLoans().length})</button><button class="tab-button ${loanFilter === "returned" ? "active" : ""}" data-filter="returned">Riwayat pengembalian</button><button class="tab-button ${loanFilter === "all" ? "active" : ""}" data-filter="all">Semua transaksi</button></div>
        <section class="section-panel"><div class="table-wrap"><table><thead><tr><th>Buku</th><th>Anggota</th><th>Tanggal pinjam</th><th>Batas kembali</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${loans.length ? loans.map(loanRow).join("") : `<tr><td colspan="6"><div class="empty-state"><strong>Belum ada transaksi</strong>Transaksi yang sesuai akan muncul di sini.</div></td></tr>`}</tbody></table></div><div class="pagination"><span>Menampilkan ${loans.length} transaksi</span><span>Data tersimpan otomatis</span></div></section>`;
}
function loanRow(loan) {
  const book = getBook(loan.bookId), member = getMember(loan.memberId), overdue = !loan.returnedAt && loan.dueAt < today();
  const status = loan.returnedAt ? `<span class="status neutral">Dikembalikan</span>` : overdue ? `<span class="status danger">Terlambat</span>` : `<span class="status warning">Dipinjam</span>`;
  return `<tr><td><div class="table-primary">${escapeHtml(book?.title || "Buku dihapus")}</div><div class="table-secondary">${escapeHtml(book?.author || "")}</div></td><td><div class="member-cell"><span class="member-avatar">${initials(member?.name || "?")}</span><div><div class="table-primary">${escapeHtml(member?.name || "Anggota dihapus")}</div><div class="table-secondary">${escapeHtml(member?.email || "")}</div></div></div></td><td>${formatDate(loan.borrowedAt)}</td><td>${formatDate(loan.dueAt)}</td><td>${status}</td><td>${loan.returnedAt ? `<span class="table-secondary">Dikembalikan ${formatDate(loan.returnedAt)}</span>` : `<button class="row-action" data-action="return-loan" data-id="${loan.id}">Catat kembali</button>`}</td></tr>`;
}
function renderMembers() {
  const query = globalQuery.trim().toLowerCase();
  const members = data.members.filter(member => `${member.name} ${member.email} ${member.phone}`.toLowerCase().includes(query));
  return `<div class="page-heading"><div><div class="eyebrow">Komunitas pembaca</div><h1>Anggota perpustakaan</h1><p class="page-description">Kelola data anggota dan lihat jumlah buku yang sedang mereka pinjam.</p></div><button class="button button-primary" data-action="add-member">${icon.plus} Tambah anggota</button></div>
        <section class="section-panel"><div class="section-toolbar"><div><div class="toolbar-title">${members.length} anggota terdaftar</div><div class="panel-subtitle">Data anggota perpustakaan</div></div><div class="toolbar-controls"><input class="field table-tools-search" id="memberSearch" placeholder="Cari nama atau email..." value="${escapeHtml(globalQuery)}"></div></div>
        <div class="table-wrap"><table><thead><tr><th>Nama anggota</th><th>Kontak</th><th>Bergabung</th><th>Buku dipinjam</th><th>Aksi</th></tr></thead><tbody>${members.length ? members.map(memberRow).join("") : `<tr><td colspan="5"><div class="empty-state"><strong>Anggota tidak ditemukan</strong>Coba nama atau alamat email lain.</div></td></tr>`}</tbody></table></div><div class="pagination"><span>Menampilkan ${members.length} anggota</span><span>Data tersimpan otomatis</span></div></section>`;
}
function memberRow(member) {
  const count = activeLoans().filter(loan => loan.memberId === member.id).length;
  return `<tr><td><div class="member-cell"><span class="member-avatar">${initials(member.name)}</span><div><div class="table-primary">${escapeHtml(member.name)}</div><div class="table-secondary">ID ${escapeHtml(member.id.slice(-6).toUpperCase())}</div></div></div></td><td><div>${escapeHtml(member.email)}</div><div class="table-secondary">${escapeHtml(member.phone || "—")}</div></td><td>${formatDate(member.joined)}</td><td><span class="status ${count ? "warning" : "neutral"}">${count} buku</span></td><td><button class="mini-button" title="Edit anggota" data-action="edit-member" data-id="${member.id}">${icon.edit}</button> <button class="mini-button" title="Hapus anggota" data-action="delete-member" data-id="${member.id}">${icon.trash}</button></td></tr>`;
}
function initials(name) { return String(name).split(/\s+/).slice(0, 2).map(part => part[0] || "").join("").toUpperCase(); }
function today() { const date = new Date(); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`; }
function dateOffset(days) { const date = new Date(); date.setDate(date.getDate() + days); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`; }
function sampleTimestamp(days, hours, minutes) {
  const date = new Date(); date.setDate(date.getDate() + days); date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
}
function datePlusDays(days) { const date = new Date(); date.setDate(date.getDate() + days); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`; }
function showModal(title, subtitle, body, submitLabel = "Simpan") {
  document.getElementById("modalRoot").innerHTML = `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><header class="modal-head"><div><h2 id="modalTitle">${title}</h2><p>${subtitle}</p></div><button type="button" class="close-button" data-action="close-modal" aria-label="Tutup">${icon.close}</button></header>${body ? `<form class="modal-form" id="modalForm">${body}<div class="modal-actions"><button type="button" class="button button-outline" data-action="close-modal">Batal</button><button type="submit" class="button button-primary">${submitLabel}</button></div></form>` : ""}</section></div>`;
  const firstInput = document.querySelector("#modalForm input, #modalForm select, #modalForm textarea");
  if (firstInput) firstInput.focus();
}
function field(name, label, value = "", type = "text", required = true, placeholder = "") {
  return `<div class="form-field"><label for="${name}">${label}</label><input class="field" id="${name}" name="${name}" type="${type}" value="${escapeHtml(value)}" placeholder="${placeholder}" ${required ? "required" : ""}></div>`;
}
function selectField(name, label, options, selected = "", required = true) {
  return `<div class="form-field"><label for="${name}">${label}</label><select class="field" id="${name}" name="${name}" ${required ? "required" : ""}>${options.map(option => `<option value="${escapeHtml(option.value)}" ${String(option.value) === String(selected) ? "selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}</select></div>`;
}
function openBookForm(bookId) {
  const book = bookId ? getBook(bookId) : null;
  const synopsis = `<div class="form-field full"><label for="synopsis">Sinopsis</label><textarea class="field synopsis-field" id="synopsis" name="synopsis" maxlength="700" placeholder="Ceritakan isi buku secara singkat..." required>${escapeHtml(book?.synopsis || "")}</textarea><span class="field-hint">Ringkasan singkat yang akan tampil di katalog pengunjung.</span></div>`;
  const body = `<div class="form-grid">${field("title", "Judul buku", book?.title || "", "text", true, "Contoh: Negeri 5 Menara")}${field("author", "Nama penulis", book?.author || "", "text", true, "Nama penulis")}${field("category", "Kategori", book?.category || "", "text", true, "Contoh: Fiksi")}${field("year", "Tahun terbit", book?.year || "", "number", true, "2024")}${field("isbn", "ISBN", book?.isbn || "", "text", false, "Opsional")}${field("quantity", "Jumlah eksemplar", book?.quantity ?? 1, "number", true, "1")}${synopsis}</div>`;
  showModal(book ? "Edit informasi buku" : "Tambah buku baru", "Lengkapi detail buku di bawah ini.", body, book ? "Simpan perubahan" : "Tambahkan buku");
  document.getElementById("year").min = "0"; document.getElementById("year").max = "2100";
  document.getElementById("quantity").min = "1";
  document.getElementById("modalForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const quantity = Number(form.get("quantity"));
    if (!Number.isInteger(quantity) || quantity < activeLoans().filter(loan => loan.bookId === bookId).length + reservedRequestCount(bookId)) return toast("Jumlah eksemplar tidak boleh kurang dari jumlah yang sedang dipinjam atau menunggu persetujuan.", true);
    const record = { title: String(form.get("title")).trim(), author: String(form.get("author")).trim(), category: String(form.get("category")).trim(), year: Number(form.get("year")), isbn: String(form.get("isbn")).trim(), quantity, synopsis: String(form.get("synopsis")).trim() };
    if (book) Object.assign(book, record);
    else data.books.unshift({ ...record, id: uid("b"), cover: Math.ceil(Math.random() * 8) });
    saveData(); closeModal(); render(); toast(book ? "Informasi buku berhasil diperbarui." : "Buku berhasil ditambahkan.");
  });
}
function openMemberForm(memberId) {
  const member = memberId ? getMember(memberId) : null;
  const body = `<div class="form-grid">${field("name", "Nama lengkap", member?.name || "", "text", true, "Nama anggota")}${field("phone", "Nomor telepon", member?.phone || "", "tel", false, "08xx-xxxx-xxxx")}${field("email", "Alamat email", member?.email || "", "email", true, "nama@email.com")}${member ? "" : field("joined", "Tanggal bergabung", today(), "date")}</div>`;
  showModal(member ? "Edit data anggota" : "Daftarkan anggota", "Isi informasi kontak anggota perpustakaan.", body, member ? "Simpan perubahan" : "Daftarkan");
  document.getElementById("modalForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget), email = String(form.get("email")).trim();
    if (data.members.some(item => item.email.toLowerCase() === email.toLowerCase() && item.id !== memberId)) return toast("Alamat email sudah digunakan anggota lain.", true);
    const record = { name: String(form.get("name")).trim(), email, phone: String(form.get("phone")).trim() };
    if (member) Object.assign(member, record);
    else data.members.unshift({ ...record, id: uid("m"), joined: String(form.get("joined") || today()) });
    saveData(); closeModal(); render(); toast(member ? "Data anggota berhasil diperbarui." : "Anggota berhasil didaftarkan.");
  });
}
function openLoanForm(bookId = "") {
  const books = data.books.filter(book => availableCount(book) > 0);
  if (!books.length) return toast("Belum ada buku yang tersedia untuk dipinjam.", true);
  if (!data.members.length) return toast("Tambahkan anggota terlebih dahulu.", true);
  const memberOptions = data.members.map(member => ({ value: member.id, label: member.name }));
  const bookOptions = books.map(book => ({ value: book.id, label: `${book.title} (${availableCount(book)} tersedia)` }));
  const selectedBook = books.some(book => book.id === bookId) ? bookId : books[0].id;
  const body = `<div class="form-grid">${selectField("loanBook", "Pilih buku", bookOptions, selectedBook)}${selectField("loanMember", "Nama anggota", memberOptions, data.members[0].id)}${field("borrowDate", "Tanggal pinjam", today(), "date")}${field("dueDate", "Batas pengembalian", datePlusDays(14), "date")}</div>`;
  showModal("Catat peminjaman", "Buku dapat dipinjam maksimal selama 14 hari.", body, "Konfirmasi pinjaman");
  document.getElementById("modalForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const loanBook = getBook(String(form.get("loanBook")));
    if (!loanBook || availableCount(loanBook) < 1) return toast("Buku sudah tidak tersedia. Pilih buku lain.", true);
    const borrowDate = String(form.get("borrowDate")), dueDate = String(form.get("dueDate"));
    if (dueDate < borrowDate) return toast("Batas pengembalian tidak boleh sebelum tanggal pinjam.", true);
    const loanDays = Math.round((new Date(dueDate) - new Date(borrowDate)) / 86400000);
    if (loanDays > 14) return toast("Lama peminjaman maksimal 14 hari.", true);
    const loan = { id: uid("l"), bookId: loanBook.id, memberId: String(form.get("loanMember")), borrowedAt: borrowDate, dueAt: dueDate, returnedAt: null };
    data.loans.unshift(loan);
    const member = getMember(loan.memberId);
    data.activity.unshift({ type: "borrow", text: `${member?.name || "Anggota"} meminjam`, detail: loanBook.title, date: new Date().toISOString() });
    saveData(); closeModal(); render(); toast("Peminjaman berhasil dicatat.");
  });
}
// Menjaga fokus papan ketik tetap berada di dalam dialog yang sedang terbuka.
function trapModalFocus(event) {
  const modal = document.querySelector("#modalRoot .modal");
  if (!modal) return;
  const focusable = [...modal.querySelectorAll("button:not([disabled]), input, select, textarea, a[href]")];
  if (!focusable.length) return;
  const first = focusable[0], last = focusable[focusable.length - 1];
  const outside = !modal.contains(document.activeElement);
  if (event.shiftKey && (outside || document.activeElement === first)) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && (outside || document.activeElement === last)) { event.preventDefault(); first.focus(); }
}
function closeModal() { document.getElementById("modalRoot").innerHTML = ""; }
function advanceRequest(requestId) {
  const request = data.loanRequests.find(item => item.id === requestId);
  if (!request || request.status !== "pending-librarian" || !canAct(request)) return;
  const previousData = structuredClone(data);
  request.status = "pending-supervisor";
  request.verifiedAt = new Date().toISOString();
  if (!saveData()) { data = previousData; return; }
  render();
  toast("Verifikasi petugas selesai. Permohonan diteruskan ke pimpinan.");
}
function approveRequest(requestId) {
  const request = data.loanRequests.find(item => item.id === requestId);
  if (!request || request.status !== "pending-supervisor" || !canAct(request)) return;
  const book = getBook(request.bookId);
  if (!book || availableCount(book, request.id) < 1) return toast("Stok tidak lagi tersedia. Tolak permohonan ini atau periksa inventaris.", true);
  const previousData = structuredClone(data);
  let member = data.members.find(item => item.email.toLowerCase() === request.email);
  if (!member) {
    member = { id: uid("m"), name: request.name, email: request.email, phone: request.phone, joined: today() };
    data.members.unshift(member);
  }
  const loan = { id: uid("l"), bookId: book.id, memberId: member.id, borrowedAt: today(), dueAt: datePlusDays(14), returnedAt: null };
  data.loans.unshift(loan);
  data.activity.unshift({ type: "borrow", text: `${member.name} meminjam`, detail: book.title, date: new Date().toISOString() });
  request.status = "approved";
  request.approvedAt = new Date().toISOString();
  if (!saveData()) { data = previousData; return; }
  render();
  toast("Permohonan disetujui. Peminjaman dan data anggota berhasil dicatat.");
}
function rejectRequest(requestId) {
  const request = data.loanRequests.find(item => item.id === requestId);
  if (!request || !request.status.startsWith("pending-") || !canAct(request)) return;
  const body = `<p class="confirm-copy">Permohonan <strong>${escapeHtml(request.code)}</strong> dari ${escapeHtml(request.name)} akan ditutup dan stok kembali tersedia.</p>${field("rejectionReason", "Alasan (opsional)", "", "text", false, "Contoh: stok perlu diprioritaskan")}`;
  showModal("Tolak permohonan?", "Pemohon dapat melihat status penolakan menggunakan kode pelacakan.", body, "Tolak permohonan");
  document.getElementById("modalForm").addEventListener("submit", event => {
    event.preventDefault();
    const previousData = structuredClone(data);
    request.status = "rejected";
    request.reason = String(new FormData(event.currentTarget).get("rejectionReason")).trim();
    request.rejectedAt = new Date().toISOString();
    if (!saveData()) { data = previousData; return; }
    closeModal();
    render();
    toast("Permohonan ditolak dan status pelacakan diperbarui.");
  });
}
function resetDemoData() {
  showModal("Pulihkan data contoh?", "Semua perubahan lokal akan dihapus.", `<p class="confirm-copy">Koleksi, anggota, peminjaman, dan aktivitas akan dikembalikan ke data awal. Tindakan ini tidak dapat dibatalkan.</p>`, "Ya, pulihkan data");
  document.getElementById("modalForm").addEventListener("submit", event => {
    event.preventDefault();
    const previousData = data;
    data = structuredClone(defaultData);
    if (!saveData()) { data = previousData; return; }
    loanFilter = "active";
    globalQuery = "";
    bookCategory = "Semua kategori";
    publicQuery = "";
    publicCategory = "";
    document.getElementById("globalSearch").value = "";
    document.getElementById("publicSearch").value = "";
    closeModal();
    setPage("dashboard");
    toast("Data contoh berhasil dipulihkan.");
  });
}
function confirmReturn(loanId) {
  const loan = data.loans.find(item => item.id === loanId);
  if (!loan || loan.returnedAt) return;
  const book = getBook(loan.bookId), member = getMember(loan.memberId);
  const body = `<p class="confirm-copy">Konfirmasi pengembalian <strong>${escapeHtml(book?.title || "buku")}</strong> oleh ${escapeHtml(member?.name || "anggota")}. Stok tersedia akan diperbarui otomatis.</p>`;
  showModal("Catat pengembalian", "Pastikan buku sudah diterima kembali.", body, "Ya, sudah kembali");
  document.getElementById("modalForm").addEventListener("submit", event => {
    event.preventDefault();
    loan.returnedAt = today();
    data.activity.unshift({ type: "return", text: `${member?.name || "Anggota"} mengembalikan`, detail: book?.title || "Buku", date: new Date().toISOString() });
    saveData(); closeModal(); render(); toast("Pengembalian berhasil dicatat.");
  });
}
function deleteMember(memberId) {
  const member = getMember(memberId);
  if (!member) return;
  if (activeLoans().some(loan => loan.memberId === memberId)) return toast("Anggota masih memiliki pinjaman aktif. Catat pengembalian terlebih dahulu.", true);
  showModal("Hapus anggota?", "Tindakan ini tidak dapat dibatalkan.", `<p class="confirm-copy">Data <strong>${escapeHtml(member.name)}</strong> akan dihapus dari daftar anggota.</p>`, "Ya, hapus anggota");
  document.getElementById("modalForm").addEventListener("submit", event => {
    event.preventDefault(); data.members = data.members.filter(item => item.id !== memberId);
    saveData(); closeModal(); render(); toast("Anggota berhasil dihapus.");
  });
}
function deleteBook(bookId) {
  const book = getBook(bookId);
  if (!book) return;
  if (activeLoans().some(loan => loan.bookId === bookId)) return toast("Buku masih dipinjam. Catat pengembalian sebelum menghapusnya.", true);
  if (reservedRequestCount(bookId)) return toast("Buku masih memiliki permohonan aktif. Selesaikan permohonan sebelum menghapusnya.", true);
  showModal("Hapus buku?", "Buku yang pernah dipinjam akan tetap tercatat dalam riwayat.", `<p class="confirm-copy"><strong>${escapeHtml(book.title)}</strong> akan dihapus dari katalog. Riwayat transaksi sebelumnya tetap tersimpan.</p>`, "Ya, hapus buku");
  document.getElementById("modalForm").addEventListener("submit", event => {
    event.preventDefault(); data.books = data.books.filter(item => item.id !== bookId);
    saveData(); closeModal(); render(); toast("Buku berhasil dihapus dari katalog.");
  });
}
function exportData() {
  const blob = new Blob([JSON.stringify({ ...data, exportedAt: new Date().toISOString() }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob), anchor = document.createElement("a");
  anchor.href = url; anchor.download = `librava-cadangan-${today()}.json`; anchor.click(); URL.revokeObjectURL(url);
  toast("Cadangan data berhasil diunduh.");
}
function showPublicPage() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("mobileOverlay").classList.remove("visible");
  document.getElementById("publicPage").hidden = false;
  document.getElementById("loginScreen").hidden = true;
  document.getElementById("loginScreen").setAttribute("aria-hidden", "true");
  document.getElementById("appShell").hidden = true;
  renderPublicPage();
}
function showLoginScreen() {
  document.getElementById("publicPage").hidden = true;
  document.getElementById("loginScreen").hidden = false;
  document.getElementById("loginScreen").setAttribute("aria-hidden", "false");
  document.getElementById("appShell").hidden = true;
}
function showAuthenticatedApp(authenticated) {
  document.getElementById("publicPage").hidden = authenticated;
  document.getElementById("loginScreen").hidden = authenticated;
  document.getElementById("loginScreen").setAttribute("aria-hidden", "true");
  document.getElementById("appShell").hidden = !authenticated;
}
document.getElementById("openLoginButton").addEventListener("click", () => {
  showLoginScreen();
  document.getElementById("loginEmail").focus();
});
document.getElementById("aboutLoginButton").addEventListener("click", () => {
  showLoginScreen();
  document.getElementById("loginEmail").focus();
});
document.getElementById("backToPublicButton").addEventListener("click", showPublicPage);
document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const error = document.getElementById("loginError");
  const account = ACCOUNTS.find(item => item.email === email && item.password === password);
  if (!account) {
    error.textContent = "Email atau kata sandi belum sesuai.";
    document.getElementById("loginPassword").setAttribute("aria-invalid", "true");
    document.getElementById("loginPassword").focus();
    return;
  }
  currentUser = account;
  sessionStorage.setItem(AUTH_KEY, account.role);
  applyUserBadge();
  error.textContent = "";
  document.getElementById("loginPassword").removeAttribute("aria-invalid");
  showAuthenticatedApp(true);
  render();
});
document.getElementById("logoutButton").addEventListener("click", () => {
  sessionStorage.removeItem(AUTH_KEY);
  currentUser = null;
  document.getElementById("loginForm").reset();
  document.getElementById("loginError").textContent = "";
  globalQuery = "";
  document.getElementById("globalSearch").value = "";
  closeModal();
  showPublicPage();
});
document.getElementById("publicSearch").addEventListener("input", event => {
  publicQuery = event.target.value;
  renderPublicPage();
});
document.getElementById("publicBookGrid").addEventListener("click", event => {
  const requestButton = event.target.closest("[data-action='apply-loan']");
  if (requestButton) {
    openPublicLoanForm(requestButton.dataset.id);
    return;
  }
  const trigger = event.target.closest("[data-public-book-id]");
  if (trigger) openPublicBookDetails(trigger.dataset.publicBookId);
});
document.getElementById("publicCategoryFilter").addEventListener("change", event => {
  publicCategory = event.target.value;
  renderPublicPage();
});
document.getElementById("publicTrackingForm").addEventListener("submit", event => {
  event.preventDefault();
  const code = document.getElementById("trackingCode").value.trim().toUpperCase();
  showRequestStatus(data.loanRequests.find(request => request.code.toUpperCase() === code));
});
document.getElementById("navigation").addEventListener("click", event => {
  const button = event.target.closest("[data-page]");
  if (button) {
    if (button.dataset.page === "requests") requestFilter = "pending";
    setPage(button.dataset.page);
  }
});
document.getElementById("content").addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) { setPage(pageButton.dataset.page); return; }
  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) { loanFilter = filterButton.dataset.filter; render(); return; }
  const requestFilterButton = event.target.closest("[data-request-filter]");
  if (requestFilterButton) { requestFilter = requestFilterButton.dataset.requestFilter; render(); return; }
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const id = actionButton.dataset.id;
  switch (actionButton.dataset.action) {
    case "add-book": openBookForm(); break;
    case "edit-book": openBookForm(id); break;
    case "delete-book": deleteBook(id); break;
    case "borrow-book": openLoanForm(id); break;
    case "new-loan": openLoanForm(); break;
    case "add-member": openMemberForm(); break;
    case "edit-member": openMemberForm(id); break;
    case "delete-member": deleteMember(id); break;
    case "return-loan": confirmReturn(id); break;
    case "advance-request": advanceRequest(id); break;
    case "approve-request": approveRequest(id); break;
    case "reject-request": rejectRequest(id); break;
  }
});
document.getElementById("content").addEventListener("change", event => {
  if (event.target.id === "categoryFilter") { bookCategory = event.target.value; render(); }
});
document.getElementById("content").addEventListener("input", event => {
  if (event.target.id === "memberSearch") {
    const cursor = event.target.selectionStart;
    globalQuery = event.target.value; render();
    const input = document.getElementById("memberSearch"); input.focus(); input.setSelectionRange(cursor, cursor);
  }
});
document.getElementById("globalSearch").addEventListener("input", event => {
  globalQuery = event.target.value;
  if (currentPage === "dashboard") setPage("books"); else render();
});
document.getElementById("modalRoot").addEventListener("click", event => {
  const requestButton = event.target.closest("[data-action='apply-loan']");
  if (requestButton) {
    const bookId = requestButton.dataset.id;
    closeModal();
    openPublicLoanForm(bookId);
    return;
  }
  if (event.target.matches(".modal-backdrop") || event.target.closest("[data-action='close-modal']")) closeModal();
});
document.getElementById("modalRoot").addEventListener("click", event => {
  if (event.target.closest(".modal")) event.stopPropagation();
});
document.getElementById("backupButton").addEventListener("click", exportData);
document.getElementById("exportButton").addEventListener("click", exportData);
document.getElementById("resetDemoButton").addEventListener("click", resetDemoData);
document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("sidebar").classList.add("open"); document.getElementById("mobileOverlay").classList.add("visible");
});
document.getElementById("mobileOverlay").addEventListener("click", () => {
  document.getElementById("sidebar").classList.remove("open"); document.getElementById("mobileOverlay").classList.remove("visible");
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") { closeModal(); return; }
  if (event.key === "Tab") trapModalFocus(event);
});
const isAuthenticated = Boolean(currentUser);
if (isAuthenticated) {
  applyUserBadge();
  showAuthenticatedApp(true);
  render();
} else {
  showPublicPage();
}

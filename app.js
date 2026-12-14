const STORAGE_PATIENTS = "klinik_annisa_patients_v2";
const STORAGE_DOCTORS = "klinik_annisa_doctors_v1";
const STORAGE_MEDICINES = "klinik_annisa_medicines_v3";
const STORAGE_INVOICES = "klinik_annisa_invoices_v1";
const PAGE_SIZE = 10;
let currentPage = 1;

const INITIAL_PATIENTS = [
  {
    id: "p-1",
    noRm: "P1",
    namaLengkap: "Ahmad Fauzi",
    nik: "3273010405920001",
    tanggalLahir: "1992-04-12",
    gender: "Laki-laki",
    status: "Aktif",
    alamat: "Jl. Merdeka No. 45, Bandung",
    noTelepon: "08123456789",
    keluhan: "Kontrol tekanan darah rutin"
  },
  {
    id: "p-2",
    noRm: "P2",
    namaLengkap: "Hanifah",
    nik: "3171054202010002",
    tanggalLahir: "2001-02-02",
    gender: "Perempuan",
    status: "Rawat Jalan",
    alamat: "Rawasari",
    noTelepon: "4248951",
    keluhan: "Batuk berdahak dan infeksi tenggorokan"
  },
  {
    id: "p-3",
    noRm: "P3",
    namaLengkap: "Budi Santoso",
    nik: "3273030311880003",
    tanggalLahir: "1988-11-03",
    gender: "Laki-laki",
    status: "Aktif",
    alamat: "Jl. Mawar Gg. 3 No. 8",
    noTelepon: "08567890123",
    keluhan: "Pemeriksaan kolesterol dan asam urat"
  },
  {
    id: "p-4",
    noRm: "P4",
    namaLengkap: "Siti Aminah",
    nik: "3278015506950004",
    tanggalLahir: "1995-06-15",
    gender: "Perempuan",
    status: "Aktif",
    alamat: "Jl. Tawang No. 12, Tasikmalaya",
    noTelepon: "081234567804",
    keluhan: "Demam dan sakit kepala"
  },
  {
    id: "p-5",
    noRm: "P5",
    namaLengkap: "Dedi Kurniawan",
    nik: "3278021008900005",
    tanggalLahir: "1990-08-10",
    gender: "Laki-laki",
    status: "Rawat Jalan",
    alamat: "Jl. Indihiang No. 24, Tasikmalaya",
    noTelepon: "081234567805",
    keluhan: "Nyeri lambung dan mual"
  },
  {
    id: "p-6",
    noRm: "P6",
    namaLengkap: "Rina Marlina",
    nik: "3278034801980006",
    tanggalLahir: "1998-01-08",
    gender: "Perempuan",
    status: "Aktif",
    alamat: "Jl. Mangkubumi No. 9, Tasikmalaya",
    noTelepon: "081234567806",
    keluhan: "Alergi kulit dan gatal"
  },
  {
    id: "p-7",
    noRm: "P7",
    namaLengkap: "Agus Setiawan",
    nik: "3278042203870007",
    tanggalLahir: "1987-03-22",
    gender: "Laki-laki",
    status: "Aktif",
    alamat: "Jl. Kawalu No. 17, Tasikmalaya",
    noTelepon: "081234567807",
    keluhan: "Gangguan penglihatan jarak jauh"
  },
  {
    id: "p-8",
    noRm: "P8",
    namaLengkap: "Dewi Lestari",
    nik: "3278056109930008",
    tanggalLahir: "1993-09-21",
    gender: "Perempuan",
    status: "Rawat Jalan",
    alamat: "Jl. Tamansari No. 31, Tasikmalaya",
    noTelepon: "081234567808",
    keluhan: "Radang tenggorokan dan nyeri telan"
  }
];

const INITIAL_DOCTORS = [
  {
    id: "d-1",
    kodeDokter: "D1",
    namaDokter: "dr. Annisa",
    spesialis: "Umum",
    tarif: 50000
  },
  {
    id: "d-2",
    kodeDokter: "D2",
    namaDokter: "dr. Dewi",
    spesialis: "Anak",
    tarif: 60000
  },
  {
    id: "d-3",
    kodeDokter: "D3",
    namaDokter: "dr. Budi",
    spesialis: "Gigi",
    tarif: 75000
  },
  {
    id: "d-4",
    kodeDokter: "D4",
    namaDokter: "dr. Rina",
    spesialis: "Kulit",
    tarif: 80000
  },
  {
    id: "d-5",
    kodeDokter: "D5",
    namaDokter: "dr. Sinta",
    spesialis: "Umum",
    tarif: 50000
  },
  {
    id: "d-6",
    kodeDokter: "D6",
    namaDokter: "dr. Agus",
    spesialis: "Penyakit Dalam",
    tarif: 90000
  },
  {
    id: "d-7",
    kodeDokter: "D7",
    namaDokter: "dr. Maya",
    spesialis: "Mata",
    tarif: 85000
  },
  {
    id: "d-8",
    kodeDokter: "D8",
    namaDokter: "dr. Fajar",
    spesialis: "THT",
    tarif: 80000
  }
];

const INITIAL_MEDICINES = [
  {
    id: "m-1",
    kodeObat: "B08",
    namaObat: "Bisolvon",
    harga: 25000,
    stok: 40
  },
  {
    id: "m-2",
    kodeObat: "B05",
    namaObat: "Amoxillin",
    harga: 2000,
    stok: 120
  },
  {
    id: "m-3",
    kodeObat: "P01",
    namaObat: "Paracetamol 500mg",
    harga: 5000,
    stok: 100
  },
  {
    id: "m-4",
    kodeObat: "P02",
    namaObat: "Paracetamol Sirup 120mg/5ml",
    harga: 18000,
    stok: 45
  },
  {
    id: "m-5",
    kodeObat: "I01",
    namaObat: "Ibuprofen 400mg",
    harga: 8000,
    stok: 85
  },
  {
    id: "m-6",
    kodeObat: "A02",
    namaObat: "Antasida Doen Tablet",
    harga: 5000,
    stok: 110
  },
  {
    id: "m-7",
    kodeObat: "O01",
    namaObat: "Omeprazole 20mg Kapsul",
    harga: 15000,
    stok: 65
  },
  {
    id: "m-8",
    kodeObat: "C01",
    namaObat: "Cetirizine 10mg Tablet",
    harga: 10000,
    stok: 90
  },
  {
    id: "m-9",
    kodeObat: "D01",
    namaObat: "Dexamethasone 0.5mg Tablet",
    harga: 4000,
    stok: 95
  },
  {
    id: "m-10",
    kodeObat: "V01",
    namaObat: "Vitamin B Complex Tablet",
    harga: 6000,
    stok: 130
  },
  {
    id: "m-11",
    kodeObat: "V02",
    namaObat: "Vitamin C 500mg Tablet",
    harga: 8500,
    stok: 105
  },
  {
    id: "m-12",
    kodeObat: "G01",
    namaObat: "GG (Glyceryl Guaiacolate) 100mg",
    harga: 5000,
    stok: 80
  },
  {
    id: "m-13",
    kodeObat: "S01",
    namaObat: "Salbutamol 2mg Tablet",
    harga: 6500,
    stok: 75
  },
  {
    id: "m-14",
    kodeObat: "O02",
    namaObat: "Oralit Sachet",
    harga: 3000,
    stok: 150
  },
  {
    id: "m-15",
    kodeObat: "Z01",
    namaObat: "Zinc Sulfate 20mg Tablet",
    harga: 7500,
    stok: 70
  },
  {
    id: "m-16",
    kodeObat: "A01",
    namaObat: "Amlodipine 5mg Tablet",
    harga: 9000,
    stok: 95
  },
  {
    id: "m-17",
    kodeObat: "A03",
    namaObat: "Asam Mefenamat 500mg Tablet",
    harga: 7000,
    stok: 115
  },
  {
    id: "m-18",
    kodeObat: "L01",
    namaObat: "Loratadine 10mg Tablet",
    harga: 9500,
    stok: 85
  },
  {
    id: "m-19",
    kodeObat: "M01",
    namaObat: "Metformin 500mg Tablet",
    harga: 8000,
    stok: 100
  },
  {
    id: "m-20",
    kodeObat: "S02",
    namaObat: "Simvastatin 10mg Tablet",
    harga: 11000,
    stok: 90
  },
  {
    id: "m-21",
    kodeObat: "C02",
    namaObat: "Captopril 25mg Tablet",
    harga: 6000,
    stok: 80
  },
  {
    id: "m-22",
    kodeObat: "D02",
    namaObat: "Domperidone 10mg Tablet",
    harga: 9000,
    stok: 75
  },
  {
    id: "m-23",
    kodeObat: "L02",
    namaObat: "Loperamide 2mg Tablet",
    harga: 7500,
    stok: 60
  },
  {
    id: "m-24",
    kodeObat: "A04",
    namaObat: "Attapulgite Tablet",
    harga: 6500,
    stok: 85
  },
  {
    id: "m-25",
    kodeObat: "N01",
    namaObat: "Neurobion Forte Tablet",
    harga: 14000,
    stok: 70
  },
  {
    id: "m-26",
    kodeObat: "B09",
    namaObat: "Betadine Solutio 30ml",
    harga: 22000,
    stok: 35
  },
  {
    id: "m-27",
    kodeObat: "H01",
    namaObat: "Hydrocortisone 2.5% Krim 5g",
    harga: 12500,
    stok: 50
  },
  {
    id: "m-28",
    kodeObat: "M02",
    namaObat: "Miconazole 2% Krim 10g",
    harga: 13500,
    stok: 45
  },
  {
    id: "m-29",
    kodeObat: "O03",
    namaObat: "OBH Combi Sirup 100ml",
    harga: 21000,
    stok: 55
  },
  {
    id: "m-30",
    kodeObat: "F01",
    namaObat: "Flunarizine 5mg Tablet",
    harga: 16000,
    stok: 40
  }
];

const INITIAL_INVOICES = [
  {
    id: "inv-1",
    noKwitansi: "K1",
    tglKwitansi: "2009-02-02",
    patientId: "p-2",
    doctorId: "d-2",
    items: [
      { kodeObat: "B08", namaObat: "Bisolvon", harga: 25000, qty: 1 },
      { kodeObat: "B05", namaObat: "Amoxillin", harga: 2000, qty: 10 }
    ],
    tarifDokter: 60000,
    totalObat: 45000,
    totalBayar: 105000
  }
];

let memoryState = {
  patients: [...INITIAL_PATIENTS],
  doctors: [...INITIAL_DOCTORS],
  medicines: [...INITIAL_MEDICINES],
  invoices: [...INITIAL_INVOICES]
};

let draftInvoiceItems = [];

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return JSON.parse(JSON.stringify(fallback));
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : JSON.parse(JSON.stringify(fallback));
  } catch {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Fallback memori sesi
  }
}

function loadPatients() {
  memoryState.patients = readStorage(STORAGE_PATIENTS, memoryState.patients);
  return [...memoryState.patients];
}

function savePatients(data) {
  memoryState.patients = [...data];
  writeStorage(STORAGE_PATIENTS, memoryState.patients);
}

function loadDoctors() {
  memoryState.doctors = readStorage(STORAGE_DOCTORS, memoryState.doctors);
  return [...memoryState.doctors];
}

function saveDoctors(data) {
  memoryState.doctors = [...data];
  writeStorage(STORAGE_DOCTORS, memoryState.doctors);
}

function loadMedicines() {
  memoryState.medicines = readStorage(STORAGE_MEDICINES, memoryState.medicines);
  return [...memoryState.medicines];
}

function saveMedicines(data) {
  memoryState.medicines = [...data];
  writeStorage(STORAGE_MEDICINES, memoryState.medicines);
}

function loadInvoices() {
  memoryState.invoices = readStorage(STORAGE_INVOICES, memoryState.invoices);
  return [...memoryState.invoices];
}

function saveInvoices(data) {
  memoryState.invoices = [...data];
  writeStorage(STORAGE_INVOICES, memoryState.invoices);
}

function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function formatTanggalIndo(isoDate) {
  if (!isoDate) return "-";
  const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const year = parts[0];
  const month = months[parseInt(parts[1], 10) - 1] || parts[1];
  const day = parseInt(parts[2], 10);
  return `${String(day).padStart(2, "0")} ${month} ${year}`;
}

function generateNextNoPasien(patients) {
  let maxNum = 2;
  patients.forEach((p) => {
    const match = (p.noRm || "").match(/^P(\d+)$/i);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxNum) maxNum = n;
    }
  });
  return `P${maxNum + 1}`;
}

/* ================= PASIEN ================= */
function getFilteredPatients() {
  const patients = loadPatients();
  const q = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  const status = document.getElementById("filterStatus")?.value || "";
  const gender = document.getElementById("filterGender")?.value || "";
  const sortBy = document.getElementById("sortBy")?.value || "rm_asc";

  const list = patients.filter((p) => {
    const matchQuery =
      !q ||
      p.namaLengkap.toLowerCase().includes(q) ||
      p.noRm.toLowerCase().includes(q) ||
      p.nik.toLowerCase().includes(q) ||
      p.alamat.toLowerCase().includes(q);
    const matchStatus = !status || p.status === status;
    const matchGender = !gender || p.gender === gender;
    return matchQuery && matchStatus && matchGender;
  });

  list.sort((a, b) => {
    if (sortBy === "rm_asc") return a.noRm.localeCompare(b.noRm);
    if (sortBy === "rm_desc") return b.noRm.localeCompare(a.noRm);
    if (sortBy === "nama_asc") return a.namaLengkap.localeCompare(b.namaLengkap);
    if (sortBy === "nama_desc") return b.namaLengkap.localeCompare(a.namaLengkap);
    return 0;
  });

  return list;
}

function renderTable() {
  const filtered = getFilteredPatients();
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  const tbody = document.getElementById("patientTableBody");
  if (!tbody) return;

  if (pageItems.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#64748b;padding:24px;">Tidak ada data pasien yang sesuai.</td></tr>`;
  } else {
    tbody.innerHTML = pageItems
      .map(
        (p) => `
      <tr>
        <td><span class="rm-badge">${escapeHtml(p.noRm)}</span></td>
        <td><strong>${escapeHtml(p.namaLengkap)}</strong></td>
        <td>
          <div>${escapeHtml(p.noTelepon)}</div>
          <small style="color:#64748b;">${escapeHtml(p.nik)}</small>
        </td>
        <td>${escapeHtml(formatTanggalIndo(p.tanggalLahir))}</td>
        <td>${escapeHtml(p.gender)}</td>
        <td>${escapeHtml(p.alamat)}</td>
        <td class="no-print">
          <div class="action-group">
            <button type="button" class="act-btn" data-action="view" data-id="${p.id}" title="Lihat Detail">👁️</button>
            <button type="button" class="act-btn" data-action="edit" data-id="${p.id}" title="Edit Data">✏️</button>
            <button type="button" class="act-btn del" data-action="delete" data-id="${p.id}" title="Hapus Data">🗑️</button>
            <button type="button" class="act-btn" data-action="print" data-id="${p.id}" title="Cetak Kartu Pasien">🖨️</button>
          </div>
        </td>
      </tr>
    `
      )
      .join("");
  }

  document.getElementById("resultCount").textContent = `${filtered.length} data`;
  document.getElementById("paginationInfo").textContent =
    filtered.length === 0
      ? "Menampilkan 0 data"
      : `Menampilkan ${start + 1}-${Math.min(start + PAGE_SIZE, filtered.length)} dari ${filtered.length} data`;

  renderPagination(totalPages);
  updateDashboardStats();
  populateKwitansiSelects();
}

function renderPagination(totalPages) {
  const container = document.getElementById("paginationControls");
  if (!container) return;
  let html = "";
  for (let i = 1; i <= totalPages; i++) {
    html += `<button type="button" class="page-btn ${i === currentPage ? "active" : ""}" data-page="${i}">${i}</button>`;
  }
  container.innerHTML = html;
}

function goToPage(page) {
  currentPage = page;
  renderTable();
}

function resetFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("filterStatus").value = "";
  document.getElementById("filterGender").value = "";
  document.getElementById("sortBy").value = "rm_asc";
  currentPage = 1;
  renderTable();
}

function openFormModal() {
  switchTab("pasien");
  resetForm();
  document.getElementById("namaLengkap").focus();
  document.getElementById("formPanel").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function resetForm() {
  const patients = loadPatients();
  document.getElementById("editId").value = "";
  document.getElementById("noRm").value = generateNextNoPasien(patients);
  document.getElementById("namaLengkap").value = "";
  document.getElementById("nik").value = "";
  document.getElementById("tanggalLahir").value = "";
  document.getElementById("gender").value = "";
  document.getElementById("status").value = "Aktif";
  document.getElementById("noTelepon").value = "";
  document.getElementById("alamat").value = "";
  document.getElementById("keluhan").value = "";
  document.getElementById("formTitle").textContent = "Form Data Pasien";
  document.getElementById("submitBtn").textContent = "Simpan Data";
}

function handleFormSubmit(e) {
  e.preventDefault();
  const patients = loadPatients();
  const editId = document.getElementById("editId").value;

  const payload = {
    id: editId || `p-${Date.now()}`,
    noRm: document.getElementById("noRm").value.trim(),
    namaLengkap: document.getElementById("namaLengkap").value.trim(),
    nik: document.getElementById("nik").value.trim(),
    tanggalLahir: document.getElementById("tanggalLahir").value,
    gender: document.getElementById("gender").value,
    status: document.getElementById("status").value,
    noTelepon: document.getElementById("noTelepon").value.trim(),
    alamat: document.getElementById("alamat").value.trim(),
    keluhan: document.getElementById("keluhan").value.trim()
  };

  if (editId) {
    const idx = patients.findIndex((p) => p.id === editId);
    if (idx !== -1) {
      patients[idx] = payload;
      savePatients(patients);
      showToast(`Data pasien ${payload.namaLengkap} diperbarui.`);
    }
  } else {
    patients.push(payload);
    savePatients(patients);
    showToast(`Pasien baru ${payload.namaLengkap} (${payload.noRm}) ditambahkan.`);
  }

  resetForm();
  renderTable();
}

function editPatient(id) {
  const p = loadPatients().find((item) => item.id === id);
  if (!p) return;

  switchTab("pasien");
  document.getElementById("editId").value = p.id;
  document.getElementById("noRm").value = p.noRm;
  document.getElementById("namaLengkap").value = p.namaLengkap;
  document.getElementById("nik").value = p.nik;
  document.getElementById("tanggalLahir").value = p.tanggalLahir;
  document.getElementById("gender").value = p.gender;
  document.getElementById("status").value = p.status || "Aktif";
  document.getElementById("noTelepon").value = p.noTelepon;
  document.getElementById("alamat").value = p.alamat;
  document.getElementById("keluhan").value = p.keluhan || "";
  document.getElementById("formTitle").textContent = `Edit Pasien (${p.noRm})`;
  document.getElementById("submitBtn").textContent = "Update Data";
  document.getElementById("namaLengkap").focus();
}

function deletePatient(id) {
  const patients = loadPatients();
  const target = patients.find((item) => item.id === id);
  if (!target) return;
  if (!window.confirm(`Hapus data pasien "${target.namaLengkap}" (${target.noRm})?`)) return;

  savePatients(patients.filter((item) => item.id !== id));
  renderTable();
  showToast(`Data ${target.namaLengkap} telah dihapus.`);
}

function viewPatient(id) {
  const p = loadPatients().find((item) => item.id === id);
  if (!p) return;

  document.getElementById("detailContent").innerHTML = `
    <div class="detail-row"><span>No. Pasien</span><strong>${escapeHtml(p.noRm)}</strong></div>
    <div class="detail-row"><span>Nama Pasien</span><strong>${escapeHtml(p.namaLengkap)}</strong></div>
    <div class="detail-row"><span>NIK</span><span>${escapeHtml(p.nik)}</span></div>
    <div class="detail-row"><span>Tanggal Lahir</span><span>${escapeHtml(formatTanggalIndo(p.tanggalLahir))}</span></div>
    <div class="detail-row"><span>Jenis Kelamin</span><span>${escapeHtml(p.gender)}</span></div>
    <div class="detail-row"><span>Status</span><span>${escapeHtml(p.status || "Aktif")}</span></div>
    <div class="detail-row"><span>No. Telepon / Telp</span><span>${escapeHtml(p.noTelepon)}</span></div>
    <div class="detail-row"><span>Alamat</span><span>${escapeHtml(p.alamat)}</span></div>
    <div class="detail-row"><span>Keluhan Utama</span><span>${escapeHtml(p.keluhan || "-")}</span></div>
  `;

  document.getElementById("modalPrintBtn").onclick = () => {
    closeDetailModal();
    printSinglePatient(p.id);
  };

  document.getElementById("detailModal").hidden = false;
}

function closeDetailModal() {
  document.getElementById("detailModal").hidden = true;
}

/* ================= DOKTER ================= */
function renderDoctors() {
  const q = (document.getElementById("searchDokter")?.value || "").trim().toLowerCase();
  const list = loadDoctors().filter(
    (d) =>
      !q ||
      d.kodeDokter.toLowerCase().includes(q) ||
      d.namaDokter.toLowerCase().includes(q) ||
      d.spesialis.toLowerCase().includes(q)
  );

  const tbody = document.getElementById("dokterTableBody");
  if (!tbody) return;

  tbody.innerHTML =
    list.length === 0
      ? `<tr><td colspan="5" style="text-align:center;color:#64748b;padding:20px;">Belum ada data dokter.</td></tr>`
      : list
          .map(
            (d) => `
      <tr>
        <td><span class="rm-badge">${escapeHtml(d.kodeDokter)}</span></td>
        <td><strong>${escapeHtml(d.namaDokter)}</strong></td>
        <td>${escapeHtml(d.spesialis)}</td>
        <td>${escapeHtml(formatRupiah(d.tarif))}</td>
        <td class="no-print">
          <div class="action-group">
            <button type="button" class="act-btn" data-dokter-action="edit" data-id="${d.id}" title="Edit Dokter">✏️</button>
            <button type="button" class="act-btn del" data-dokter-action="delete" data-id="${d.id}" title="Hapus Dokter">🗑️</button>
          </div>
        </td>
      </tr>
    `
          )
          .join("");

  document.getElementById("dokterCount").textContent = `${list.length} data`;
  updateDashboardStats();
  populateKwitansiSelects();
}

function resetDokterForm() {
  document.getElementById("editDokterId").value = "";
  document.getElementById("kodeDokter").value = "";
  document.getElementById("namaDokter").value = "";
  document.getElementById("spesialis").value = "";
  document.getElementById("tarifDokter").value = "";
  document.getElementById("dokterFormTitle").textContent = "Form Data Dokter";
  document.getElementById("submitDokterBtn").textContent = "Simpan Dokter";
}

function handleDokterSubmit(e) {
  e.preventDefault();
  const doctors = loadDoctors();
  const editId = document.getElementById("editDokterId").value;
  const payload = {
    id: editId || `d-${Date.now()}`,
    kodeDokter: document.getElementById("kodeDokter").value.trim(),
    namaDokter: document.getElementById("namaDokter").value.trim(),
    spesialis: document.getElementById("spesialis").value.trim(),
    tarif: Number(document.getElementById("tarifDokter").value || 0)
  };

  if (editId) {
    const idx = doctors.findIndex((d) => d.id === editId);
    if (idx !== -1) doctors[idx] = payload;
    showToast(`Data dokter ${payload.namaDokter} diperbarui.`);
  } else {
    doctors.push(payload);
    showToast(`Dokter ${payload.namaDokter} ditambahkan.`);
  }

  saveDoctors(doctors);
  resetDokterForm();
  renderDoctors();
}

function editDokter(id) {
  const d = loadDoctors().find((item) => item.id === id);
  if (!d) return;
  document.getElementById("editDokterId").value = d.id;
  document.getElementById("kodeDokter").value = d.kodeDokter;
  document.getElementById("namaDokter").value = d.namaDokter;
  document.getElementById("spesialis").value = d.spesialis;
  document.getElementById("tarifDokter").value = d.tarif;
  document.getElementById("dokterFormTitle").textContent = `Edit Dokter (${d.kodeDokter})`;
  document.getElementById("submitDokterBtn").textContent = "Update Dokter";
}

function deleteDokter(id) {
  const doctors = loadDoctors();
  const target = doctors.find((item) => item.id === id);
  if (!target) return;
  if (!window.confirm(`Hapus dokter "${target.namaDokter}" (${target.kodeDokter})?`)) return;
  saveDoctors(doctors.filter((item) => item.id !== id));
  renderDoctors();
  showToast(`Dokter ${target.namaDokter} dihapus.`);
}

/* ================= OBAT ================= */
function renderMedicines() {
  const q = (document.getElementById("searchObat")?.value || "").trim().toLowerCase();
  const list = loadMedicines().filter(
    (m) => !q || m.kodeObat.toLowerCase().includes(q) || m.namaObat.toLowerCase().includes(q)
  );

  const tbody = document.getElementById("obatTableBody");
  if (!tbody) return;

  tbody.innerHTML =
    list.length === 0
      ? `<tr><td colspan="5" style="text-align:center;color:#64748b;padding:20px;">Belum ada data obat.</td></tr>`
      : list
          .map(
            (m) => `
      <tr>
        <td><span class="rm-badge">${escapeHtml(m.kodeObat)}</span></td>
        <td><strong>${escapeHtml(m.namaObat)}</strong></td>
        <td>${escapeHtml(formatRupiah(m.harga))}</td>
        <td>${escapeHtml(m.stok)}</td>
        <td class="no-print">
          <div class="action-group">
            <button type="button" class="act-btn" data-obat-action="edit" data-id="${m.id}" title="Edit Obat">✏️</button>
            <button type="button" class="act-btn del" data-obat-action="delete" data-id="${m.id}" title="Hapus Obat">🗑️</button>
          </div>
        </td>
      </tr>
    `
          )
          .join("");

  document.getElementById("obatCount").textContent = `${list.length} data`;
  updateDashboardStats();
  populateKwitansiSelects();
}

function resetObatForm() {
  document.getElementById("editObatId").value = "";
  document.getElementById("kodeObat").value = "";
  document.getElementById("namaObat").value = "";
  document.getElementById("hargaObat").value = "";
  document.getElementById("stokObat").value = "";
  document.getElementById("obatFormTitle").textContent = "Form Data Obat";
  document.getElementById("submitObatBtn").textContent = "Simpan Obat";
}

function handleObatSubmit(e) {
  e.preventDefault();
  const meds = loadMedicines();
  const editId = document.getElementById("editObatId").value;
  const payload = {
    id: editId || `m-${Date.now()}`,
    kodeObat: document.getElementById("kodeObat").value.trim(),
    namaObat: document.getElementById("namaObat").value.trim(),
    harga: Number(document.getElementById("hargaObat").value || 0),
    stok: Number(document.getElementById("stokObat").value || 0)
  };

  if (editId) {
    const idx = meds.findIndex((m) => m.id === editId);
    if (idx !== -1) meds[idx] = payload;
    showToast(`Data obat ${payload.namaObat} diperbarui.`);
  } else {
    meds.push(payload);
    showToast(`Obat ${payload.namaObat} ditambahkan.`);
  }

  saveMedicines(meds);
  resetObatForm();
  renderMedicines();
}

function editObat(id) {
  const m = loadMedicines().find((item) => item.id === id);
  if (!m) return;
  document.getElementById("editObatId").value = m.id;
  document.getElementById("kodeObat").value = m.kodeObat;
  document.getElementById("namaObat").value = m.namaObat;
  document.getElementById("hargaObat").value = m.harga;
  document.getElementById("stokObat").value = m.stok;
  document.getElementById("obatFormTitle").textContent = `Edit Obat (${m.kodeObat})`;
  document.getElementById("submitObatBtn").textContent = "Update Obat";
}

function deleteObat(id) {
  const meds = loadMedicines();
  const target = meds.find((item) => item.id === id);
  if (!target) return;
  if (!window.confirm(`Hapus obat "${target.namaObat}" (${target.kodeObat})?`)) return;
  saveMedicines(meds.filter((item) => item.id !== id));
  renderMedicines();
  showToast(`Obat ${target.namaObat} dihapus.`);
}

/* ================= KWITANSI ================= */
function populateKwitansiSelects() {
  const patients = loadPatients();
  const doctors = loadDoctors();
  const medicines = loadMedicines();

  const pSel = document.getElementById("selectPasienKwitansi");
  const dSel = document.getElementById("selectDokterKwitansi");
  const mSel = document.getElementById("selectObatItem");

  if (pSel) {
    const prevP = pSel.value;
    pSel.innerHTML = patients
      .map((p) => `<option value="${p.id}">${escapeHtml(p.noRm)} — ${escapeHtml(p.namaLengkap)}</option>`)
      .join("");
    if (prevP && patients.some((p) => p.id === prevP)) pSel.value = prevP;
  }

  if (dSel) {
    const prevD = dSel.value;
    dSel.innerHTML = doctors
      .map(
        (d) =>
          `<option value="${d.id}">${escapeHtml(d.kodeDokter)} — ${escapeHtml(d.namaDokter)} (${escapeHtml(d.spesialis)})</option>`
      )
      .join("");
    if (prevD && doctors.some((d) => d.id === prevD)) dSel.value = prevD;
    else if (doctors.some((d) => d.kodeDokter === "D2")) dSel.value = doctors.find((d) => d.kodeDokter === "D2").id;
  }

  if (mSel) {
    mSel.innerHTML = medicines
      .map((m) => `<option value="${m.id}">${escapeHtml(m.kodeObat)} — ${escapeHtml(m.namaObat)} (${formatRupiah(m.harga)})</option>`)
      .join("");
  }

  updateKwitansiSummary();
}

function addDraftMedicineItem() {
  const medId = document.getElementById("selectObatItem")?.value;
  const qty = Math.max(1, Number(document.getElementById("qtyObatItem")?.value || 1));
  const med = loadMedicines().find((m) => m.id === medId);
  if (!med) return;

  const existing = draftInvoiceItems.find((item) => item.kodeObat === med.kodeObat);
  if (existing) {
    existing.qty += qty;
  } else {
    draftInvoiceItems.push({
      kodeObat: med.kodeObat,
      namaObat: med.namaObat,
      harga: med.harga,
      qty
    });
  }
  renderDraftInvoiceItems();
}

function renderDraftInvoiceItems() {
  const tbody = document.getElementById("rincianObatBody");
  if (!tbody) return;

  tbody.innerHTML =
    draftInvoiceItems.length === 0
      ? `<tr><td colspan="6" style="text-align:center;color:#64748b;">Belum ada rincian obat.</td></tr>`
      : draftInvoiceItems
          .map(
            (item, idx) => `
      <tr>
        <td>${escapeHtml(item.kodeObat)}</td>
        <td>${escapeHtml(item.namaObat)}</td>
        <td>${escapeHtml(formatRupiah(item.harga))}</td>
        <td>${escapeHtml(item.qty)}</td>
        <td>${escapeHtml(formatRupiah(item.harga * item.qty))}</td>
        <td><button type="button" class="act-btn del" data-remove-item="${idx}">✕</button></td>
      </tr>
    `
          )
          .join("");

  updateKwitansiSummary();
}

function updateKwitansiSummary() {
  const docId = document.getElementById("selectDokterKwitansi")?.value;
  const doc = loadDoctors().find((d) => d.id === docId);
  const tarifDokter = doc ? Number(doc.tarif || 0) : 0;
  const totalObat = draftInvoiceItems.reduce((sum, item) => sum + item.harga * item.qty, 0);
  const totalBayar = tarifDokter + totalObat;

  const elTarif = document.getElementById("kwitansiTarifDokter");
  const elObat = document.getElementById("kwitansiTotalObat");
  const elTotal = document.getElementById("kwitansiTotalBayar");
  if (elTarif) elTarif.textContent = formatRupiah(tarifDokter);
  if (elObat) elObat.textContent = formatRupiah(totalObat);
  if (elTotal) elTotal.textContent = formatRupiah(totalBayar);
}

function resetKwitansiForm() {
  const invoices = loadInvoices();
  document.getElementById("noKwitansi").value = `K${invoices.length + 1}`;
  document.getElementById("tglKwitansi").value = new Date().toISOString().slice(0, 10);
  document.getElementById("qtyObatItem").value = "1";
  draftInvoiceItems = [];
  renderDraftInvoiceItems();
}

function handleKwitansiSubmit(e) {
  e.preventDefault();
  const patients = loadPatients();
  const doctors = loadDoctors();
  const p = patients.find((item) => item.id === document.getElementById("selectPasienKwitansi").value);
  const d = doctors.find((item) => item.id === document.getElementById("selectDokterKwitansi").value);

  const tarifDokter = d ? Number(d.tarif || 0) : 0;
  const totalObat = draftInvoiceItems.reduce((sum, item) => sum + item.harga * item.qty, 0);
  const totalBayar = tarifDokter + totalObat;

  const inv = {
    id: `inv-${Date.now()}`,
    noKwitansi: document.getElementById("noKwitansi").value.trim(),
    tglKwitansi: document.getElementById("tglKwitansi").value,
    patientId: p ? p.id : "",
    doctorId: d ? d.id : "",
    items: JSON.parse(JSON.stringify(draftInvoiceItems)),
    tarifDokter,
    totalObat,
    totalBayar
  };

  const invoices = loadInvoices();
  invoices.push(inv);
  saveInvoices(invoices);
  renderInvoices();
  resetKwitansiForm();
  showToast(`Kwitansi ${inv.noKwitansi} disimpan.`);
}

function renderInvoices() {
  const invoices = loadInvoices();
  const patients = loadPatients();
  const doctors = loadDoctors();
  const tbody = document.getElementById("kwitansiTableBody");
  if (!tbody) return;

  tbody.innerHTML =
    invoices.length === 0
      ? `<tr><td colspan="7" style="text-align:center;color:#64748b;padding:20px;">Belum ada kwitansi pembayaran.</td></tr>`
      : invoices
          .map((inv) => {
            const p = patients.find((x) => x.id === inv.patientId);
            const d = doctors.find((x) => x.id === inv.doctorId);
            return `
        <tr>
          <td><span class="rm-badge">${escapeHtml(inv.noKwitansi)}</span></td>
          <td>${escapeHtml(formatTanggalIndo(inv.tglKwitansi))}</td>
          <td>${escapeHtml(p ? `${p.namaLengkap} (${p.noRm})` : "-")}</td>
          <td>${escapeHtml(d ? d.namaDokter : "-")}</td>
          <td>${escapeHtml(formatRupiah(inv.totalObat))}</td>
          <td><strong>${escapeHtml(formatRupiah(inv.totalBayar))}</strong></td>
          <td class="no-print">
            <div class="action-group">
              <button type="button" class="act-btn" data-inv-action="print" data-id="${inv.id}" title="Cetak Kwitansi">🖨️</button>
              <button type="button" class="act-btn del" data-inv-action="delete" data-id="${inv.id}" title="Hapus Kwitansi">🗑️</button>
            </div>
          </td>
        </tr>
      `;
          })
          .join("");

  document.getElementById("kwitansiCount").textContent = `${invoices.length} data`;
  updateDashboardStats();
}

function printInvoiceById(id) {
  const inv = loadInvoices().find((item) => item.id === id);
  if (!inv) return;
  const p = loadPatients().find((item) => item.id === inv.patientId) || {};
  const d = loadDoctors().find((item) => item.id === inv.doctorId) || {};

  renderPrintInvoice({
    noKwitansi: inv.noKwitansi,
    tglKwitansi: inv.tglKwitansi,
    noPasien: p.noRm || "-",
    namaPasien: p.namaLengkap || "-",
    alamat: p.alamat || "-",
    telp: p.noTelepon || "-",
    kodeDokter: d.kodeDokter || "-",
    namaDokter: d.namaDokter || "-",
    spesialis: d.spesialis || "-",
    tarifDokter: inv.tarifDokter,
    items: inv.items || [],
    totalObat: inv.totalObat,
    totalBayar: inv.totalBayar
  });
}

function printDraftInvoice() {
  const p = loadPatients().find((item) => item.id === document.getElementById("selectPasienKwitansi")?.value) || {};
  const d = loadDoctors().find((item) => item.id === document.getElementById("selectDokterKwitansi")?.value) || {};
  const tarifDokter = Number(d.tarif || 0);
  const totalObat = draftInvoiceItems.reduce((sum, item) => sum + item.harga * item.qty, 0);

  renderPrintInvoice({
    noKwitansi: document.getElementById("noKwitansi")?.value || "K-DRAFT",
    tglKwitansi: document.getElementById("tglKwitansi")?.value || "",
    noPasien: p.noRm || "-",
    namaPasien: p.namaLengkap || "-",
    alamat: p.alamat || "-",
    telp: p.noTelepon || "-",
    kodeDokter: d.kodeDokter || "-",
    namaDokter: d.namaDokter || "-",
    spesialis: d.spesialis || "-",
    tarifDokter,
    items: draftInvoiceItems,
    totalObat,
    totalBayar: tarifDokter + totalObat
  });
}

function renderPrintInvoice(data) {
  const items = Array.isArray(data.items) ? data.items : [];
  const rowsHtml =
    items.length === 0
      ? `<tr>
          <td colspan="5" style="text-align:center;color:#555;">Tidak ada rincian obat</td>
        </tr>`
      : items
          .map(
            (item) => {
              const harga = Number(item.harga || 0);
              const qty = Number(item.qty || 0);
              const jumlah = harga * qty;
              return `
      <tr>
        <td>${escapeHtml(item.kodeObat || "-")}</td>
        <td>${escapeHtml(item.namaObat || "-")}</td>
        <td>${escapeHtml(formatRupiah(harga))}</td>
        <td>${escapeHtml(qty)}</td>
        <td>${escapeHtml(formatRupiah(jumlah))}</td>
      </tr>
    `;
            }
          )
          .join("");

  const printArea = document.getElementById("printArea");
  if (!printArea) return;

  printArea.innerHTML = `
    <div class="print-header">
      <h2 style="margin:0;">Klinik Annisa</h2>
      <h3 style="text-align:center;margin:10px 0 0;">KWITANSI PEMBAYARAN</h3>
    </div>
    <div class="print-card" style="max-width:100%;">
      <div class="print-meta-grid">
        <div>
          <div><strong>No Kwitansi:</strong> ${escapeHtml(data.noKwitansi)}</div>
          <div><strong>No Pasien:</strong> ${escapeHtml(data.noPasien)}</div>
          <div><strong>Nama Pasien:</strong> ${escapeHtml(data.namaPasien)}</div>
          <div><strong>Alamat:</strong> ${escapeHtml(data.alamat)}</div>
          <div><strong>Telp:</strong> ${escapeHtml(data.telp)}</div>
        </div>
        <div>
          <div><strong>Tgl Kwitansi:</strong> ${escapeHtml(formatTanggalIndo(data.tglKwitansi))}</div>
          <div><strong>Kode Dokter:</strong> ${escapeHtml(data.kodeDokter)}</div>
          <div><strong>Nama Dokter:</strong> ${escapeHtml(data.namaDokter)}</div>
          <div><strong>Spesialis:</strong> ${escapeHtml(data.spesialis)}</div>
          <div><strong>Tarif:</strong> ${escapeHtml(formatRupiah(data.tarifDokter))}</div>
        </div>
      </div>
      <div class="print-section-title"><strong>Rincian Obat:</strong></div>
      <table class="print-table">
        <thead>
          <tr>
            <th>Kode Obat</th>
            <th>Nama Obat</th>
            <th>Harga</th>
            <th>Qty</th>
            <th>Jumlah</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div class="print-totals">
        <div><strong>Total Obat:</strong> ${escapeHtml(formatRupiah(data.totalObat))}</div>
        <div style="font-size:15px;margin-top:4px;"><strong>Total Bayar:</strong> ${escapeHtml(formatRupiah(data.totalBayar))}</div>
      </div>
    </div>
  `;

  window.requestAnimationFrame(() => {
    setTimeout(() => {
      window.print();
    }, 60);
  });
}

/* ================= CETAK PASIEN & CSV ================= */
function printSinglePatient(id) {
  const p = loadPatients().find((item) => item.id === id);
  if (!p) return;

  document.getElementById("printArea").innerHTML = `
    <div class="print-header">
      <h2 style="margin:0;">KLINIK ANNISA</h2>
      <small>Kartu / Ringkasan Data Pasien</small>
    </div>
    <div class="print-card">
      <p><strong>No. Pasien:</strong> ${escapeHtml(p.noRm)}</p>
      <p><strong>Nama Pasien:</strong> ${escapeHtml(p.namaLengkap)}</p>
      <p><strong>NIK:</strong> ${escapeHtml(p.nik)}</p>
      <p><strong>Tanggal Lahir:</strong> ${escapeHtml(formatTanggalIndo(p.tanggalLahir))}</p>
      <p><strong>Jenis Kelamin:</strong> ${escapeHtml(p.gender)}</p>
      <p><strong>No. Telepon / Telp:</strong> ${escapeHtml(p.noTelepon)}</p>
      <p><strong>Alamat:</strong> ${escapeHtml(p.alamat)}</p>
      <p><strong>Keluhan Utama:</strong> ${escapeHtml(p.keluhan || "-")}</p>
    </div>
  `;
  window.print();
}

function printAllPatients() {
  const rows = getFilteredPatients();
  document.getElementById("printArea").innerHTML = `
    <div class="print-header">
      <h2 style="margin:0;">LAPORAN DATA PASIEN — KLINIK ANNISA</h2>
      <small>Total data tercetak: ${rows.length} pasien</small>
    </div>
    <table class="print-table">
      <thead>
        <tr>
          <th>No. Pasien</th>
          <th>Nama Pasien</th>
          <th>NIK</th>
          <th>Tanggal Lahir</th>
          <th>Gender</th>
          <th>Alamat</th>
          <th>No. Telepon</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (p) => `
          <tr>
            <td>${escapeHtml(p.noRm)}</td>
            <td>${escapeHtml(p.namaLengkap)}</td>
            <td>${escapeHtml(p.nik)}</td>
            <td>${escapeHtml(formatTanggalIndo(p.tanggalLahir))}</td>
            <td>${escapeHtml(p.gender)}</td>
            <td>${escapeHtml(p.alamat)}</td>
            <td>${escapeHtml(p.noTelepon)}</td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;
  window.print();
}

function exportCSV() {
  const rows = getFilteredPatients();
  const headers = ["No. Pasien", "Nama Pasien", "NIK", "Tanggal Lahir", "Gender", "Status", "Alamat", "No. Telepon", "Keluhan"];
  const csvLines = [
    headers.join(","),
    ...rows.map((p) =>
      [
        p.noRm,
        p.namaLengkap,
        p.nik,
        p.tanggalLahir,
        p.gender,
        p.status || "Aktif",
        p.alamat,
        p.noTelepon,
        p.keluhan || ""
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    )
  ];

  const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "data-pasien-klinik-annisa.csv";
  a.click();
  URL.revokeObjectURL(url);
  showToast("File CSV berhasil diunduh.");
}

/* ================= NAVIGASI, DASHBOARD & PENGATURAN ================= */
function closeMobileMenu() {
  const nav = document.getElementById("mainNavMenu");
  const btn = document.getElementById("mobileMenuBtn");
  if (nav) nav.classList.remove("open");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

function toggleMobileMenu() {
  const nav = document.getElementById("mainNavMenu");
  const btn = document.getElementById("mobileMenuBtn");
  if (!nav) return;
  const isOpen = nav.classList.toggle("open");
  if (btn) btn.setAttribute("aria-expanded", String(isOpen));
}

function switchTab(tabName) {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });

  document.querySelectorAll(".tab-section").forEach((sec) => {
    sec.hidden = true;
  });

  const target = document.getElementById(`tab-${tabName}`);
  if (target) {
    target.hidden = false;
  }

  closeMobileMenu();
}

function updateDashboardStats() {
  const patients = loadPatients();
  const doctors = loadDoctors();
  const medicines = loadMedicines();
  const invoices = loadInvoices();

  const male = patients.filter((p) => p.gender === "Laki-laki").length;
  const female = patients.filter((p) => p.gender === "Perempuan").length;
  const totalBayar = invoices.reduce((sum, inv) => sum + Number(inv.totalBayar || 0), 0);

  const elTotal = document.getElementById("statTotal");
  const elGender = document.getElementById("statGender");
  const elDokter = document.getElementById("statDokter");
  const elObat = document.getElementById("statObat");
  const elKwitansi = document.getElementById("statKwitansi");
  const elPendapatan = document.getElementById("statPendapatan");

  if (elTotal) elTotal.textContent = patients.length;
  if (elGender) elGender.textContent = `L: ${male} / P: ${female}`;
  if (elDokter) elDokter.textContent = doctors.length;
  if (elObat) elObat.textContent = medicines.length;
  if (elKwitansi) elKwitansi.textContent = invoices.length;
  if (elPendapatan) elPendapatan.textContent = `Total: ${formatRupiah(totalBayar)}`;
}

function restoreSampleData() {
  if (!window.confirm("Pulihkan data contoh awal (Pasien, Dokter, Obat, Kwitansi) Klinik Annisa?")) return;
  savePatients([...INITIAL_PATIENTS]);
  saveDoctors([...INITIAL_DOCTORS]);
  saveMedicines([...INITIAL_MEDICINES]);
  saveInvoices([...INITIAL_INVOICES]);
  resetForm();
  resetDokterForm();
  resetObatForm();
  resetKwitansiForm();
  renderTable();
  renderDoctors();
  renderMedicines();
  renderInvoices();
  showToast("Data contoh awal dipulihkan.");
}

function clearAllData() {
  if (!window.confirm("Hapus semua data pasien, dokter, obat, dan kwitansi dari penyimpanan lokal?")) return;
  savePatients([]);
  saveDoctors([]);
  saveMedicines([]);
  saveInvoices([]);
  resetForm();
  resetDokterForm();
  resetObatForm();
  resetKwitansiForm();
  renderTable();
  renderDoctors();
  renderMedicines();
  renderInvoices();
  showToast("Semua data dihapus.");
}

function toggleNotif() {
  const pop = document.getElementById("notifPopover");
  pop.hidden = !pop.hidden;
}

function clearNotif() {
  document.getElementById("notifDot").style.display = "none";
  document.getElementById("notifPopover").hidden = true;
  showToast("Notifikasi ditandai sudah dibaca.");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function bindEvents() {
  document.getElementById("brandBtn")?.addEventListener("click", () => switchTab("dashboard"));
  document.getElementById("mobileMenuBtn")?.addEventListener("click", toggleMobileMenu);
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
  document.addEventListener("click", (e) => {
    const header = document.querySelector(".topbar");
    if (header && !header.contains(e.target)) {
      closeMobileMenu();
    }
  });

  document.getElementById("notifBtn")?.addEventListener("click", toggleNotif);
  document.getElementById("clearNotifBtn")?.addEventListener("click", clearNotif);

  document.getElementById("btnAddTop")?.addEventListener("click", openFormModal);
  document.getElementById("btnPrintTop")?.addEventListener("click", printAllPatients);

  document.getElementById("btnDashAdd")?.addEventListener("click", openFormModal);
  document.getElementById("btnDashOpenTable")?.addEventListener("click", () => switchTab("pasien"));
  document.getElementById("btnDashDokter")?.addEventListener("click", () => switchTab("dokter"));
  document.getElementById("btnDashObat")?.addEventListener("click", () => switchTab("obat"));
  document.getElementById("btnDashKwitansi")?.addEventListener("click", () => switchTab("kwitansi"));

  document.getElementById("searchInput")?.addEventListener("input", renderTable);
  document.getElementById("btnSearch")?.addEventListener("click", renderTable);
  document.getElementById("btnResetFilter")?.addEventListener("click", resetFilters);
  document.getElementById("filterStatus")?.addEventListener("change", renderTable);
  document.getElementById("filterGender")?.addEventListener("change", renderTable);
  document.getElementById("sortBy")?.addEventListener("change", renderTable);

  document.getElementById("patientTableBody")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === "view") viewPatient(id);
    if (action === "edit") editPatient(id);
    if (action === "delete") deletePatient(id);
    if (action === "print") printSinglePatient(id);
  });

  document.getElementById("paginationControls")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-page]");
    if (!btn) return;
    goToPage(Number(btn.dataset.page));
  });

  document.getElementById("btnCloseForm")?.addEventListener("click", resetForm);
  document.getElementById("btnCancelForm")?.addEventListener("click", resetForm);
  document.getElementById("patientForm")?.addEventListener("submit", handleFormSubmit);

  document.getElementById("searchDokter")?.addEventListener("input", renderDoctors);
  document.getElementById("btnResetDokter")?.addEventListener("click", () => {
    document.getElementById("searchDokter").value = "";
    renderDoctors();
  });
  document.getElementById("dokterForm")?.addEventListener("submit", handleDokterSubmit);
  document.getElementById("btnCloseDokterForm")?.addEventListener("click", resetDokterForm);
  document.getElementById("btnCancelDokterForm")?.addEventListener("click", resetDokterForm);
  document.getElementById("dokterTableBody")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-dokter-action]");
    if (!btn) return;
    if (btn.dataset.dokterAction === "edit") editDokter(btn.dataset.id);
    if (btn.dataset.dokterAction === "delete") deleteDokter(btn.dataset.id);
  });

  document.getElementById("searchObat")?.addEventListener("input", renderMedicines);
  document.getElementById("btnResetObat")?.addEventListener("click", () => {
    document.getElementById("searchObat").value = "";
    renderMedicines();
  });
  document.getElementById("obatForm")?.addEventListener("submit", handleObatSubmit);
  document.getElementById("btnCloseObatForm")?.addEventListener("click", resetObatForm);
  document.getElementById("btnCancelObatForm")?.addEventListener("click", resetObatForm);
  document.getElementById("obatTableBody")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-obat-action]");
    if (!btn) return;
    if (btn.dataset.obatAction === "edit") editObat(btn.dataset.id);
    if (btn.dataset.obatAction === "delete") deleteObat(btn.dataset.id);
  });

  document.getElementById("btnTambahItemObat")?.addEventListener("click", addDraftMedicineItem);
  document.getElementById("selectDokterKwitansi")?.addEventListener("change", updateKwitansiSummary);
  document.getElementById("rincianObatBody")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-remove-item]");
    if (!btn) return;
    draftInvoiceItems.splice(Number(btn.dataset.removeItem), 1);
    renderDraftInvoiceItems();
  });
  document.getElementById("kwitansiForm")?.addEventListener("submit", handleKwitansiSubmit);
  document.getElementById("btnResetKwitansiForm")?.addEventListener("click", resetKwitansiForm);
  document.getElementById("btnPreviewPrintKwitansi")?.addEventListener("click", printDraftInvoice);
  document.getElementById("kwitansiTableBody")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-inv-action]");
    if (!btn) return;
    const { invAction, id } = btn.dataset;
    if (invAction === "print") printInvoiceById(id);
    if (invAction === "delete") {
      if (!window.confirm("Hapus kwitansi ini?")) return;
      saveInvoices(loadInvoices().filter((x) => x.id !== id));
      renderInvoices();
      showToast("Kwitansi dihapus.");
    }
  });

  document.getElementById("btnPrintReport")?.addEventListener("click", printAllPatients);
  document.getElementById("btnExportCsv")?.addEventListener("click", exportCSV);

  document.getElementById("btnRestoreSample")?.addEventListener("click", restoreSampleData);
  document.getElementById("btnClearAll")?.addEventListener("click", clearAllData);

  document.getElementById("btnCloseDetail")?.addEventListener("click", closeDetailModal);
  document.getElementById("btnCloseDetailBottom")?.addEventListener("click", closeDetailModal);
}

document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  resetForm();
  resetDokterForm();
  resetObatForm();
  renderTable();
  renderDoctors();
  renderMedicines();
  renderInvoices();
  resetKwitansiForm();
});

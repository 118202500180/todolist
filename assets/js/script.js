
  let dataKegiatan = [];
  let editIndex = -1;

  const form = document.querySelector("form");
  const kegiatanInput = document.getElementById("kegiatan");
  const tanggalInput = document.getElementById("tanggal");
  const tbody = document.querySelector("tbody");

  // FORMAT TANGGAL
  function formatTanggal(tgl) {
    const date = new Date(tgl);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  // RENDER TABLE
  function renderTable() {
    tbody.innerHTML = "";

    dataKegiatan.forEach((item, index) => {
      const row = `
        <tr>
          <th>${index + 1}</th>
          <td>${item.nama}</td>
          <td>${formatTanggal(item.tanggal)}</td>
          <td style="text-align:center;">
            <input type="checkbox" ${
              item.selesai ? "checked" : ""
            } onchange="toggleStatus(${index})">
          </td>
          <td>
            <button onclick="editData(${index})" class="btn btn-warning btn-sm">Edit</button>
            <button onclick="hapusData(${index})" class="btn btn-danger btn-sm">Hapus</button>
          </td>
        </tr>
      `;
      tbody.innerHTML += row;
    });
  }

  // TAMBAH / EDIT DATA
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = kegiatanInput.value;
    const tanggal = tanggalInput.value;

    if (!nama || !tanggal) {
      alert("Isi semua field!");
      return;
    }

    if (editIndex === -1) {
      // tambah
      dataKegiatan.push({
        nama,
        tanggal,
        selesai: false,
      });
    } else {
      // edit
      dataKegiatan[editIndex].nama = nama;
      dataKegiatan[editIndex].tanggal = tanggal;
      editIndex = -1;
    }

    form.reset();
    renderTable();
  });

  // EDIT
  function editData(index) {
    const data = dataKegiatan[index];
    kegiatanInput.value = data.nama;
    tanggalInput.value = data.tanggal;
    editIndex = index;
  }

  // HAPUS
  function hapusData(index) {
    dataKegiatan.splice(index, 1);
    renderTable();
  }

  // STATUS
  function toggleStatus(index) {
    dataKegiatan[index].selesai = !dataKegiatan[index].selesai;
    renderTable();
  }

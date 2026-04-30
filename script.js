let tokoSaya = [];

function tampilkanData() {
  let tbody = document.getElementById("data");
  let total = 0;
  let box = document.getElementById("boxTabel");

  tbody.innerHTML = "";

  if (tokoSaya.length === 0) {
    box.style.display = "none";
  } else {
    box.style.display = "block";

    for (let i = 0; i < tokoSaya.length; i++) {
      total += tokoSaya[i][1];

      tbody.innerHTML += `
        <tr>
          <td>${tokoSaya[i][0]}</td>
          <td>Rp ${tokoSaya[i][1]}</td>
          <td>
            <button class="hapus" onclick="hapusBarang(${i})">hapus</button>
          </td>
        </tr>
      `;
    }
  }

  document.getElementById("totalHarga").innerText = total;
}

function tambahBarang() {
  let nama = document.getElementById("nama").value;
  let harga = document.getElementById("harga").value;

  if (nama === "" || harga === "") {
    alert("Isi semua dulu!");
    return;
  }

  tokoSaya.push([nama, parseInt(harga)]);
  tampilkanData();

  document.getElementById("nama").value = "";
  document.getElementById("harga").value = "";
}

function hapusBarang(index) {
  tokoSaya.splice(index, 1);
  tampilkanData();
}
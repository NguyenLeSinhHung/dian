// Lưu ngày đi chơi
function saveDate() {
  const date = document.getElementById("dateInput").value;
  if (!date) return alert("Em chưa chọn ngày đó nhaaa 😿");
  localStorage.setItem("ngayDiChoi", date);
  window.location.href = "food.html";
}

// Lưu món ăn
function saveFood() {
  const selected = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
                        .map(cb => cb.value);
  localStorage.setItem("monAn", JSON.stringify(selected));
  window.location.href = "dessert.html";
}

// Lưu món tráng miệng
function saveDessert() {
  const selected = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
                        .map(cb => cb.value);
  localStorage.setItem("trangMieng", JSON.stringify(selected));
  window.location.href = "activities.html";
}

// Lưu địa điểm đi chơi
function saveActivities() {
  const selected = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
                        .map(cb => cb.value);
  localStorage.setItem("diaDiem", JSON.stringify(selected));
  window.location.href = "lastpage.html";
}

// Hiển thị dữ liệu ở trang cuối
function showSummary() {
  const ngay = localStorage.getItem("ngayDiChoi") || "Chưa chọn";
  const monAn = JSON.parse(localStorage.getItem("monAn") || "[]");
  const trangMieng = JSON.parse(localStorage.getItem("trangMieng") || "[]");
  const diaDiem = JSON.parse(localStorage.getItem("diaDiem") || "[]");

  const html = `
    <h2>💖 Bé iu đã chọn:</h2>
    <ul>
      <li><strong>Ngày đi chơi:</strong> ${ngay}</li>
      <li><strong>Món ăn:</strong> ${monAn.length ? monAn.join(", ") : "Chưa chọn"}</li>
      <li><strong>Tráng miệng:</strong> ${trangMieng.length ? trangMieng.join(", ") : "Chưa chọn"}</li>
      <li><strong>Địa điểm:</strong> ${diaDiem.length ? diaDiem.join(", ") : "Chưa chọn"}</li>
    </ul>
  `;

  const output = document.getElementById("output");
  if (output) {
    output.innerHTML = html;
  } else {
    console.warn("Không tìm thấy phần tử #output để hiển thị kết quả.");
  }
}
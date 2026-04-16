// Bài 1: Tính tiền lương nhân viên
let btn_TinhLuong = document.getElementById("btnTinhLuong");

btn_TinhLuong.onclick = function () {
  let so_ngay = document.getElementById("so-ngay");
  let luong = Number(so_ngay.value) * 100000;
  let tongluong = document.getElementById("tongluong");
  tongluong.innerHTML = "Luong nhan vien la: " + luong;
};

// Bài 2: Tính giá trị trung bình
let btn_TinhTrungBinh = document.getElementById("btnTinhTrungBinh");
btn_TinhTrungBinh.onclick = function () {
  let so1 = document.getElementById("so-thu-nhat");
  let so2 = document.getElementById("so-thu-hai");
  let so3 = document.getElementById("so-thu-ba");
  let so4 = document.getElementById("so-thu-tu");
  let so5 = document.getElementById("so-thu-nam");

  let trungbinh =
    (Number(so1.value) +
      Number(so2.value) +
      Number(so3.value) +
      Number(so4.value) +
      Number(so5.value)) /
    5;
  let ketqua = document.getElementById("trungbinh");
  ketqua.innerHTML = "Gia tri trung binh la: " + trungbinh;
};

// Bài 3: Quy đổi tiền tệ
let btn_QuyDoi = document.getElementById("btnQuyDoi");
btn_QuyDoi.onclick = function () {
  let so_tien_usd = document.getElementById("so-tien-usd");
  let so_tien_vnd = Number(so_tien_usd.value) * 26000;
  let ketqua = document.getElementById("ketqua-quy-doi");
  ketqua.innerHTML = "So tien VND la: " + so_tien_vnd;
};

// Bai 4:Tinh dien tich, chu vi hinh chu nhat
let btn_TinhDienTich = document.getElementById("btnTinhDienTich");
btn_TinhDienTich.onclick = function () {
  let chieu_dai = document.getElementById("chieu-dai");
  let chieu_rong = document.getElementById("chieu-rong");
  let dien_tich = Number(chieu_dai.value) * Number(chieu_rong.value);
  let chu_vi = 2 * (Number(chieu_dai.value) + Number(chieu_rong.value));
  let ketqua = document.getElementById("ketqua-dien-tich");
  ketqua.innerHTML =
    "Dien tich hinh chu nhat la: " +
    dien_tich +
    "<br>" +
    "Chu vi hinh chu nhat la: " +
    chu_vi;
};

// Bai 5: Tinh tong 2 ky so
let btn_TinhTongKySo = document.getElementById("btnTinhTongKySo");
btn_TinhTongKySo.onclick = function () {
  let so_2_ky_so = document.getElementById("so-2-ky-so");
  let ky_so_1 = Math.floor(Number(so_2_ky_so.value) / 10);
  let ky_so_2 = Number(so_2_ky_so.value) % 10;
  let tong_ky_so = ky_so_1 + ky_so_2;
  let ketqua = document.getElementById("ketqua-tong-ky-so");
  ketqua.innerHTML = "Tong 2 ky so la: " + tong_ky_so;
};

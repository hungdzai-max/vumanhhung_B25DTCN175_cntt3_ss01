let toan = prompt("nhập điểm toán");
let van = prompt("nhập điểm văn");
let anh = prompt("nhập điểm anh");
let trungbinh = (toan + van + anh) / 3;
let xeploai;
 if (dtb >= 8.0) {
    xeploai = "Giỏi";
} else if (dtb >= 6.5) {
    xeploai = "Khá";
} else if (dtb >= 5.0) {
    xeploai = "Trung bình";
} else if (dtb < 5.0) {
    xeploai = "Yếu";
}

alert ("điểm trung bình là " + dtb.toFixed(2) + "xếp loại là " + xeploai);
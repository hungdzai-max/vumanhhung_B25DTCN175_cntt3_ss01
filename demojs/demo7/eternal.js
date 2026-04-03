let a = prompt("Nhập số a:");
let b = prompt("Nhập số b:");

if (isNaN(a) || isNaN(b)) {
    alert("Không hợp lệ");
} else {
    a = parseInt(a);
    b = parseInt(b);

    let result = 1;

    for (let i = 1; i <= b; i++) {
        result *= a;
    }

    alert("Kết quả: " + result);
}
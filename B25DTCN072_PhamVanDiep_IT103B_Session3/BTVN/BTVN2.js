let payBook = parseInt(
  prompt("Hôm nay có bao nhiêu lượt trả sách? (Nhập số nguyên dương)"),
);
let borrow = 0;

for (let i = 1; i <= payBook; i++) {
  console.log(`${i} - BTVN2.js:7`);
  let name = prompt(`Tên người trả lần ${i}`);
  let book = prompt(`Tên sách lần ${i}`);
  let date;

  while (true) {
    date = parseInt(prompt("Số ngày đã mượn thực tế (Nhập số nguyên dương)"));
    if (!isNaN(date) && date >= 1) {
      break;
    } else {
      alert(
        `Số ngày không hợp lệ! Vui lòng nhập số nguyên lớn hơn hoặc bằng 1.`,
      );
    }
  }

  if (date <= 14) {
    console.log(`Trả đúng hạn - BTVN2.js:24`);
  } else if (date <= 21) {
    console.log("Tình trạng: Trả muộn nhẹ - BTVN2.js:26");
    console.log("Hình phạt: Phạt nhắc nhở - BTVN2.js:27");
    borrow++;
  } else {
    console.log("Tình trạng: Quá hạn nghiêm trọng - BTVN2.js:30");
    console.log("Hình phạt: Cần ghi biên bản phạt - BTVN2.js:31");
    borrow++;
  }
}

console.log(`Tổng số lượt trả sách: ${payBook} - BTVN2.js:36`);
console.log(`Số lượt trả muộn (≥ 15 ngày): ${borrow} - BTVN2.js:37`);

let borrow = prompt("Hôm nay có bao nhiêu lượt mượn sách?");
borrow = parseInt(borrow);

if (isNaN(borrow) || borrow < 0) {
  console.log(`Số lượt mượn không hợp lệ. Vui lòng chạy lại chương trình.`);
} else {
  let sumBorrow = 0;
  for (let i = 1; i <= borrow; i++) {
    console.log(`Lượt mượn thứ ${i} - BTVN1.js:11`);
    let name = prompt("Tên người mượn");
    let book = prompt(`Tên sách`);
    let date = prompt(`Số ngày mượn (từ 1 đến 30 ngày)`);
    date = parseInt(date);

    if (date > 14) {
      console.log(`Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)`);
    } else if (date <= 14) {
      console.log(`Mượn thành công - BTVN1.js:22`);
    } else {
      console.log(`Ngày mượn phải là số 1 đến 31 - BTVN1.js:24`);
    }
    sumBorrow++;
  }
  console.log(`Thống kê: Tổng số lượt mượn trong ngày là: ${borrow}`);
}

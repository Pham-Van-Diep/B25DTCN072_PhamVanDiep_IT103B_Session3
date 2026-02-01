function main() {
  let con = true;
  // Khởi tạo biến đếm thống kê
  let thanhCong = 0;
  let khongThanhCong = 0;

  while (con) {
    let extend = prompt(
      "Có yêu cầu gia hạn mới không? (có/không)",
    ).toLowerCase();

    if (extend !== "co" && extend !== "có") {
      console.log(`Dừng chương trình. Tạm biệt thủ thư! - BTVN3.js:13`);
      break;
    }

    let name = prompt("Tên bạn đọc");
    let book = prompt("Tên sách");
    let borrow = parseInt(prompt("Số ngày đã mượn hiện tại (số nguyên ≥ 1)"));
    let extendBook = parseInt(
      prompt("Số ngày muốn gia hạn thêm (số nguyên ≥ 1)"),
    );

    if (isNaN(borrow) || isNaN(extendBook) || borrow < 1 || extendBook < 1) {
      alert("Lỗi: Số ngày phải là số nguyên dương lớn hơn hoặc bằng 1.");
      continue;
    }

    let sum = borrow + extendBook;
    let notification;

    if (sum > 60) {
      notification =
        "Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa";
      khongThanhCong++;
    } else if (borrow > 45) {
      notification = "Không được gia hạn: Đã mượn quá lâu (>45 ngày)";
      khongThanhCong++;
    } else {
      notification = "Gia hạn thành công";
      thanhCong++;
    }
  }

  console.log(`Số lần gia hạn thành công: ${thanhCong} - BTVN3.js:45`);
  console.log(
    `Số lần gia hạn không thành công: ${khongThanhCong} - BTVN3.js:46`,
  );
}

main();

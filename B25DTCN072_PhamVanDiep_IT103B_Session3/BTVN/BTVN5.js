function main() {
  let handle = 0;
  let success = 0;
  let refuse = 0;
  let review = 0;

  while (true) {
    let con = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)")
      .trim()
      .toLowerCase();
    if (con === "không" || con === "khong") {
      break;
    }
    if (con !== "có" && con !== "co") {
      alert("Vui lòng chỉ nhập 'có' hoặc 'không'");
      continue;
    }

    let name = prompt("Tên bạn đọc");
    let code = prompt("Mã sách muốn đặt trước");
    let book = prompt("Tên sách");

    let dateWait;
    while (true) {
      dateWait = parseInt(prompt("Số ngày dự kiến chờ"));
      if (!isNaN(dateWait) && dateWait >= 0) {
        break;
      }
      alert("Vui lòng nhập một số nguyên ≥ 0.");
    }

    let prioritize;
    while (true) {
      prioritize = parseInt(
        prompt(
          "Ưu tiên (nhập số)\n 1 = Sinh viên bình thường \n 2 = Giảng viên/Nghiên cứu sinh \n 3 = Nhân viên thư viện / Đặc cách",
        ),
      );
      if (prioritize === 1 || prioritize === 2 || prioritize === 3) {
        break;
      }
      alert("Vui lòng nhập 1, 2 hoặc 3.");
    }

    handle++;

    if (dateWait > 45) {
      console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày) - BTVN5.js:48");
      refuse++;
    } else if (prioritize === 3) {
      console.log(
        "Đặt trước thành công  Ưu tiên đặc cách cao nhất - BTVN5.js:51",
      );
      success++;
    } else if (prioritize === 2 && dateWait <= 30) {
      console.log(
        "Đặt trước thành công  Ưu tiên giảng viên/nghiên cứu - BTVN5.js:54",
      );
      success++;
    } else if (prioritize === 1 && dateWait <= 21) {
      console.log("Đặt trước thành công - BTVN5.js:57");
      success++;
    } else {
      console.log("Đặt trước tạm thời  Chờ xét duyệt thêm - BTVN5.js:60");
      review++;
    }
  }
  console.log(`Tổng số yêu cầu đã xử lý     : ${handle} - BTVN5.js:64`);
  console.log(`Số yêu cầu đặt trước thành công: ${success} - BTVN5.js:65`);
  console.log(`Số yêu cầu bị từ chối         : ${refuse} - BTVN5.js:66`);
  console.log(`Số yêu cầu chờ xét duyệt      : ${review} - BTVN5.js:67`);
}
main();

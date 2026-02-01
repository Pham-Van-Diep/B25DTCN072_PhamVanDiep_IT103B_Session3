function main() {
  let sum = 0;
  let serious = 0;
  let normal = 0;
  let light = 0;
  let improve = 0;
  let positive = 0;

  while (true) {
    let con = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)")
      .trim()
      .toLowerCase();
    if (con === "không" || con === "khong") {
      break;
    }
    if (con !== "có" && con !== "co") {
      alert("Vui lòng chỉ nhập 'có' hoặc 'không'");
      continue;
    }

    while (true) {
      let name = prompt("Tên bạn đọc").trim();
      if (name !== "") {
        break;
      }
      alert("Tên bạn đọc không được để trống");
    }

    let card = prompt("Mã thẻ bạn đọc (nếu có, có thể để trống)");

    let feedback;
    while (true) {
      feedback = parseInt(
        prompt(
          "Loại phản hồi:\n 1 = Khiếu nại\n 2 = Đề xuất cải thiện \n3 = Khen ngợi",
        ),
      );
      if (feedback === 1 || feedback === 2 || feedback === 3) {
        break;
      }
      alert("Vui lòng nhập 1, 2 hoặc 3.");
    }

    let severityLevel;
    while (true) {
      severityLevel = parseInt(
        prompt(
          "Mức độ nghiêm trọng:\n1 = Nhẹ\n2 = Trung bình\n3 = Nghiêm trọng",
        ),
      );
      if (severityLevel === 1 || severityLevel === 2 || severityLevel === 3) {
        break;
      }
      alert("Vui lòng nhập 1, 2 hoặc 3.");
    }

    let content = prompt("Nội dung ngắn gọn (chỉ để tham khảo)");

    if (feedback === 1 && severityLevel === 3) {
      console.log(
        "→ Chuyển ngay lãnh đạo  Khiếu nại nghiêm trọng - BTVN6.js:60",
      );
      serious++;
    } else if (feedback === 1 && severityLevel === 2) {
      console.log(
        "→ Ghi nhận, sẽ xử lý trong ngày  Khiếu nại trung bình - BTVN6.js:63",
      );
      normal++;
    } else if (feedback === 1 && severityLevel === 1) {
      console.log("→ Xử lý ngay tại quầy  Khiếu nại nhẹ - BTVN6.js:66");
      light++;
    } else if (feedback === 2) {
      console.log("→ Cảm ơn! Đề xuất đã được ghi nhận - BTVN6.js:69");
      improve++;
    } else if (feedback === 3) {
      console.log("→ Cảm ơn bạn đã phản hồi tích cực! - BTVN6.js:72");
      positive++;
    }
    sum++;
  }
  console.log(`Tổng số phản hồi: ${sum} - BTVN6.js:77`);
  console.log(`Khiếu nại nghiêm trọng: ${serious} - BTVN6.js:78`);
  console.log(`Khiếu nại trung bình:   ${normal} - BTVN6.js:79`);
  console.log(`Khiếu nại nhẹ:          ${light} - BTVN6.js:80`);
  console.log(`Đề xuất cải thiện:      ${improve} - BTVN6.js:81`);
  console.log(`Khen ngợi:              ${positive} - BTVN6.js:82`);
}

main();

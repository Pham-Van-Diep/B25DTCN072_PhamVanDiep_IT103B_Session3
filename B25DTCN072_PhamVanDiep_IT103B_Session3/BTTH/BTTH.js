console.log("=== HỆ THỐNG QUẢN LÝ THƯ VIỆN ===\n - BTTH.js:1");

let attempts = 0;
let loggedIn = false;

console.log("=== ĐĂNG NHẬP HỆ THỐNG === - BTTH.js:6");
do {
  let password = prompt("Nhập mật khẩu (admin123):");
  attempts++;

  if (password === "admin123") {
    console.log("Đăng nhập thành công!\n - BTTH.js:12");
    loggedIn = true;
    break;
  } else {
    console.log(`Mật khẩu sai! - BTTH.js:16`);
  }

  if (attempts >= 3) {
    console.log("Hệ thống bị khóa do nhập sai mật khẩu quá 3 lần!");
    break;
  }
} while (attempts < 3);

if (!loggedIn) {
  console.log("Chương trình kết thúc. - BTTH.js:28");
} else {
  // ==================== MENU CHÍNH (VÒNG LẶP VÔ HẠN) ====================
  while (true) {
    console.log("MENU THƯ VIỆN - BTTH.js:32");
    console.log("1. Nhập lô sách mới - BTTH.js:33");
    console.log("2. Vẽ sơ đồ kệ sách - BTTH.js:34");
    console.log("3. Thoát chương trình - BTTH.js:35");

    let choice = prompt(
      "1. Nhập lô sách mới\n2. Vẽ sơ đồ kệ sách\n3. Thoát chương trình\nNhập lựa chọn (1-3): ",
    );

    if (choice === "1") {
      // ================ CHỨC NĂNG 1: NHẬP LÔ SÁCH (For + continue) ================
      console.log("\n NHẬP LÔ SÁCH MỚI - BTTH.js:43");
      let soSach = parseInt(prompt("Bạn muốn nhập bao nhiêu cuốn sách?"));

      if (isNaN(soSach) || soSach <= 0) {
        console.log("Số lượng sách không hợp lệ! - BTTH.js:47");
        continue;
      }

      let tongTien = 0;

      for (let i = 1; i <= soSach; i++) {
        let gia = parseFloat(prompt(`Nhập giá tiền cuốn sách thứ ${i}:`));

        if (gia <= 0) {
          console.log(
            `Giá tiền không hợp lệ (phải > 0). Bỏ qua cuốn sách thứ ${i}.`,
          );
          continue; // Bỏ qua, không cộng vào tổng
        }

        tongTien += gia;
        console.log(`Đã thêm cuốn ${i}: ${gia.toLocaleString()} VNĐ`);
      }

      console.log(
        `\n Tổng giá trị nhập kho đợt này là: ${tongTien.toLocaleString()} VNĐ`,
      );
    } else if (choice === "2") {
      // ================ CHỨC NĂNG 2: VẼ SƠ ĐỒ KỆ SÁCH (Nested Loop + continue) ================
      console.log("\n SƠ ĐỒ KỆ SÁCH THƯ VIỆN - BTTH.js:74");

      for (let khu = 1; khu <= 3; khu++) {
        console.log(`\n Khu vực ${khu}: - BTTH.js:77`);
        for (let ke = 1; ke <= 5; ke++) {
          if (khu === 2 && ke === 3) {
            console.log(`Khu vực ${khu}  Kệ ${ke} (Đang sửa chữa)`);
            continue; // Bỏ qua việc in dòng chuẩn
          }
          console.log(`Khu vực ${khu}  Kệ ${ke} - BTTH.js:85`);
        }
      }
    } else if (choice === "3") {
      // ================ CHỨC NĂNG 3: THOÁT ================
      console.log("\n Hẹn gặp lại! - BTTH.js:90");
      break; // Thoát khỏi vòng lặp menu
    } else {
      console.log("Lựa chọn không hợp lệ! Vui lòng chọn 1, 2 hoặc 3.");
    }
  }
}

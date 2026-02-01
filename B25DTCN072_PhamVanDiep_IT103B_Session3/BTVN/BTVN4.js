function bookInventory() {
  let sumBook = 0;
  let lostBooks = 0;
  let outOfStock = 0;
  let much = 0;
  let normal = 0;

  while (true) {
    let con = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");
    if (!con) break;
    con = con.toLowerCase().trim();

    if (con === "không" || con === "khong") {
      break;
    }
    if (con !== "có" && con !== "co") {
      alert("Vui lòng chỉ nhập 'có' hoặc 'không'");
      continue;
    }

    // 1. Nhập Mã sách
    let code;
    while (true) {
      code = prompt("Mã sách:").trim();
      if (code !== "") break;
      alert("Mã sách không được để trống!");
    }

    let bookName = prompt("Nhập Tên sách:");

    // 2. Nhập số lượng thực tế
    let reality;
    while (true) {
      let inputReality = prompt("Nhập số lượng thực tế:");
      reality = parseInt(inputReality);
      if (!isNaN(reality) && reality >= 0) break;
      alert("Vui lòng nhập một số nguyên ≥ 0.");
    }

    // 3. Nhập tình trạng
    let status;
    while (true) {
      status = prompt("Nhập tình trạng sách:\n1 - Bình thường\n2 - Mất");
      if (status === "1" || status === "2") {
        status = parseInt(status);
        break;
      }
      alert("Vui lòng chỉ nhập số 1 hoặc 2.");
    }

    sumBook++;

    // --- Xử lý logic ---
    if (status === 2) {
      lostBooks++;
      console.log(`Mã ${code}: Sách mất - BTVN4.js:56`);
    } else if (status === 1 && reality === 0) {
      outOfStock++;
      console.log(`Mã ${code}: Sách hết hàng - BTVN4.js:59`);
    } else if (status === 1 && reality >= 10) {
      much++;
      console.log(`Mã ${code}: Tồn kho nhiều - BTVN4.js:62`);
    } else if (status === 1 && reality >= 1 && reality <= 9) {
      normal++;
      console.log(`Mã ${code}: Tồn kho bình thường - BTVN4.js:65`);
    }
  }

  let baoCao = `
    --- BÁO CÁO KIỂM KÊ ---
    Tổng số sách đã kiểm kê: ${sumBook} cuốn
    Số sách mất: ${lostBooks} cuốn
    Số sách hết hàng: ${outOfStock} cuốn
    -----------------------
    Chi tiết bổ sung:
    - Tồn kho nhiều: ${much}
    - Tồn kho bình thường: ${normal}
    `;

  console.log(baoCao);
  alert(baoCao);
}

bookInventory();

console.log(`hello dieu - lt.js:1`);

//vong lap biet truoc so lan lap
for (let i = 0, j = 0; i < 10 && j == 0; i += 1, j++) {
  console.log(`hello dieu lan thu ${i} - lt.js:5`);
}

//ko bt trc so lan lap
let number = 0;
while (number < 10) {
  if (number % 2 == 0) {
    console.log(`${number} la chan - lt.js:12`);
  }
  number++;
}

let pass;
let count = 0;
while (pass == "123") {
  pass = prompt("Nhap mat khau cua ban");
  console.log(`Ban nhap mat khau sai - lt.js:21`);
  count++;
  if (count == 3) {
    break;
  }
}

if (count == 3) {
  console.log(`het cuu - lt.js:29`);
} else {
  console.log(`ban da nhap dung - lt.js:31`);
}

for (let khu = 0; khu < 3; khu++) {
  for (let ke = 0; ke < 5; ke++) {
    let result = "";
    if (khu == 2 && ke == 3) {
      result = "Co nguoio ngoi";
    }
    console.log(`Khu : ${khu}  Ke: ${ke}  (${result}) - lt.js:40`);
  }
}

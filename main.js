//1
let chisl = +prompt("VVEDIT CHISLO");
let new_chisl = +chisl * +chisl
alert(new_chisl);
//2
let chisl_1 = +prompt("VVEDIT CHISLO 1");
let chisl_2 = +prompt("VVEDIT CHISLO 2");
let new_chisl_1 = (+chisl_1 + +chisl_2)/2
alert(new_chisl_1);
//3
 let chisl_3 = +prompt(" vvedit storonu kvadrata");
 new_chisl_2 = +chisl_3 * +chisl_3
 alert("ploshcha= " + new_chisl_2);
//4
let km = +prompt(" vvedit distantsiy ");
const ml = 0.621371
let miles = +km * ml
alert("vsdstan v milah= " + miles);
//5
let fir = +prompt(" vvedit pershe chislo ");
let sec = +prompt(" vvedit druge chislo ");
dod = +fir + +sec
vid = +fir - +sec
mnog = +fir * +sec
dil = +fir / +sec
alert("dodavannya = " + dod);
alert("vsdstan v milah= " + vid);
alert("vsdstan v milah= " + mnog);
alert("vsdstan v milah= " + dil);
//6
let a = +prompt(" vvedit a ");
let b = +prompt(" vvedit b ");
let x = -b / a;
alert("x= " + x);
//7
let go = +prompt(" vvedit godiny ");
let mi = +prompt(" vvedit hviliny ");
let ngo = 23 - go;
let nmi = 60 - mi;
alert("potochniy chas: " + ngo + " g. " + nmi + " хв.");
// 8
const input = +prompt("vvedit trohznachne chislo:");
if (input >= 100 && input <= 999) {
  const sec = Math.floor((input / 10) % 10);
  alert("druga tsyfra chisla: " + sec);
} else {
  alert("chislo ne tryznachne.");
}
//9
let inputt = prompt("vvedi pyatiznachne chislo:");
let last = inputt.charAt(4);
let rem = inputt.substring(0, 4);
alert("result: " + last + rem);
//10
let sales = +prompt("vvedit sumu prodagiv:");
let salary = 250;
let newsalary = 0;
for (let i = 0; i < sales; i++) {
let newsalary = salary + (salary/10);
salary = newsalary;
}
alert("zarplata: " + salary);

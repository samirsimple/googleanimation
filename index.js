let xavta_kuni=Number(prompt("Hafta kunlari"))
switch (xavta_kuni){
  case 1:
    console.log("Dushanba")
    break;

    case 2:
    console.log("Seshanba")
    break;

    case 3:
    console.log("Chorshanba")
    break;

    default:
      console.log("Nomalum kun");
}

let son=Number(prompt("Son kiriting"))
 //1-usul
if (son%2===0){
  console.log("juft son")
}
else{
  console.log("Toq son")
}

//2-usul

natija = son%2===0 ? "Juft":"Toq";
console.log(natija)


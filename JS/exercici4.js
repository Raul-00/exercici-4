function comprovar() {
  let nota = document.getElementById("nota").value;
  let resultat = document.getElementById("resultat");

  if (nota < 5) {
    document.getElementById("resultat").innerHTML = "SUSPES";
  } else {
    document.getElementById("resultat").innerHTML = "APROVAT";
  }
}


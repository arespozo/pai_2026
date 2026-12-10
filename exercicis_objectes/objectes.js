// llistat de empreses amb deudes

function llistarEmpresesAmbDeute(empreses) {
  let text = "<h3>Empreses amb deutes pendents</h3>";
  let hiHaDeutes = false;

  for (let i = 0; i < empreses.length; i++) {
    if (empreses[i].deute > 0) {
      text += `Nom: ${empreses[i].nom} | Adreça: ${empreses[i].adreca} | Deute: ${empreses[i].deute} €<br>`;
      hiHaDeutes = true;
    }
  }

  if (!hiHaDeutes) {
    text += "No hi ha cap empresa amb deutes pendents.<br>";
  }

  document.write(text);
}

//Segon apartat de l'exercici

function llistarPaquetsPendents(paquets) {
  let text = "<h3>Paquets pendents de lliurar</h3>";
  let hiHaPendents = false;

  for (let i = 0; i < paquets.length; i++) {
    if (!paquets[i].lliurat) {
      text += `Origen: ${paquets[i].origen.nom} | Destinació: ${paquets[i].destinacio.nom} | Cost: ${paquets[i].cost} €<br>`;
      hiHaPendents = true;
    }
  }

  if (!hiHaPendents) {
    text += "No hi ha cap paquet pendent de lliurar.<br>";
  }

  document.write(text);
} 
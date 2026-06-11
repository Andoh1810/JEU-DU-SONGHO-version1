const plateau = [[5, 5, 5, 5, 5, 5, 5], [5, 5, 5, 5, 5, 5, 5]];
const scores = [0, 0];
let joueurActuel = 1;

//Fonction pour l'afficher
function afficher() {
    for (let ligne = 0; ligne < 2; ligne++) {
        for (let col = 0; col < 7; col++) {
            let caseHTML = document.querySelector(`[data-ligne="${ligne}"][data-colonne="${col}"]`);
            caseHTML.textContent = plateau[ligne][col];
        }
    }
    document.getElementById('score-nord').textContent = "Nord " + scores[0];
    document.getElementById('score-sud').textContent = "Sud " + scores[1];
    document.getElementById('joueur-actuel').textContent =
        "Tour : Joueur " + (joueurActuel == 1 ? "Sud" : "Nord");
}

//Fonction pour gérer les clic
function gererClic(clic) {
    let ligne = parseInt(clic.target.dataset.ligne);
    let col = parseInt(clic.target.dataset.colonne);

    if (ligne == joueurActuel && plateau[ligne][col] > 0) {
        console.log("coup validé!");
        let [derLigne, derCol] = semer(ligne, col);
        capturer(derLigne, derCol);
        if (!verifierFin()) {
            joueurActuel = 1 - joueurActuel;
        }
        afficher();
    }
    else {
        console.log("Vous ne pouvez pas jouer cette case!");

    }
}

//Fonction pour la semmence
function semer(ligne, col) {
    let graines = plateau[ligne][col];
    plateau[ligne][col] = 0;

    while (graines > 0) {
        if (ligne == 1) {
            col--;
            if (col < 0) {
                ligne = 0;
                col = 0;
            }
        }
        else {
            col++;
            if (col > 6) {
                ligne = 1;
                col = 6;
            }
        }
        plateau[ligne][col] += 1;
        graines--;
    }

    return [ligne, col];
}

//Fonction pour la capture
function capturer(derniereLigne, derniereCol) {
    if (derniereLigne !== joueurActuel && (plateau[derniereLigne][derniereCol] == 2 || plateau[derniereLigne][derniereCol] == 3)) {
        scores[joueurActuel] += plateau[derniereLigne][derniereCol];
        plateau[derniereLigne][derniereCol] = 0;
    }
}

//Fonction pour vérifier la fin de la partie
function verifierFin() {
    let adversaire = 1 - joueurActuel;
    if(scores[joueurActuel]>=40){
        alert("Joueur " + joueurActuel + " a gagné!");
        console.log("Joueur " + joueurActuel + " a gagné!");
        return true;
    }
    else if (plateau[adversaire].every(graine => graine == 0)) {
        for (let c = 0; c < 7; c++) {
            scores[joueurActuel] += plateau[joueurActuel][c];
            plateau[joueurActuel][c] = 0;
        }
        alert("Joueur " + joueurActuel + " a gagné!");
        console.log("Joueur " + joueurActuel + " a gagné!");
        return true;
    }
    else {
        console.log("Partie continue!");
        return false;
    }
}


document.querySelectorAll('.case').forEach(Case => {
    Case.addEventListener('click', gererClic);
});
afficher();
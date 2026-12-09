
// 1. Tableau des questions

let questions = [

    {
        categorie: "HTML",
        question: "Quelle balise permet de créer un lien hypertexte ?",
        choix: ["<link>", "<a>", "<p>", "<href>"],
        reponse: 1,
        explication: "La balise <a> permet de créer un lien hypertexte."
    },

    {
        categorie: "HTML",
        question: "Quel attribut indique la source d'une image ?",
        choix: ["href", "class", "src", "id"],
        reponse: 2,
        explication: "L'attribut src indique le chemin de l'image."
    },

    {
        categorie: "HTML",
        question: "Quelle balise représente un titre de niveau 1 ?",
        choix: ["<h1>", "<title>", "<p>", "<head>"],
        reponse: 0,
        explication: "La balise <h1> représente un titre de niveau 1."
    },

    {
        categorie: "HTML",
        question: "Quel attribut rend un champ obligatoire ?",
        choix: ["checked", "disabled", "selected", "required"],
        reponse: 3,
        explication: "L'attribut required rend la saisie obligatoire."
    },

    {
        categorie: "CSS",
        question: "Quelle propriété permet d'arrondir les coins ?",
        choix: ["margin", "padding", "border-radius", "display"],
        reponse: 2,
        explication: "border-radius permet d'arrondir les coins."
    },

    {
        categorie: "CSS",
        question: "Comment sélectionner une classe appelée carte ?",
        choix: ["#carte", ".carte", "@carte", "carte"],
        reponse: 1,
        explication: "Le point permet de sélectionner une classe CSS."
    },

    {
        categorie: "CSS",
        question: "Quelle propriété change la couleur du texte ?",
        choix: ["color", "font-size", "background", "width"],
        reponse: 0,
        explication: "La propriété color définit la couleur du texte."
    },

    {
        categorie: "CSS",
        question: "Quelle instruction permet d'adapter un site à la taille de l'écran ?",
        choix: ["@keyframes", "@import", "@font-face", "@media"],
        reponse: 3,
        explication: "Les media queries permettent un design responsive."
    },

    {
        categorie: "JavaScript",
        question: "Quel mot-clé déclare une variable modifiable ?",
        choix: ["const", "int", "let", "string"],
        reponse: 2,
        explication: "let permet de déclarer une variable modifiable."
    },

    {
        categorie: "JavaScript",
        question: "Quel est le résultat de 5 + 3 * 2 ?",
        choix: ["16", "13", "10", "11"],
        reponse: 3,
        explication: "La multiplication est prioritaire : 5 + 6 = 11."
    },

    {
        categorie: "JavaScript",
        question: "Quelle méthode sélectionne un élément par son identifiant ?",
        choix: [
            "getElementById()",
            "createElement()",
            "setInterval()",
            "parseInt()"
        ],
        reponse: 0,
        explication: "getElementById() sélectionne un élément HTML par son ID."
    },

    {
        categorie: "JavaScript",
        question: "Quel objet permet de conserver des données dans le navigateur ?",
        choix: ["document", "localStorage", "console", "Math"],
        reponse: 1,
        explication: "localStorage permet de sauvegarder des données localement."
    }

];


// 2. Variables principales

let indice = 0;
let score = 0;
let temps = 20;
let chrono;
let selection = -1;
let nomJoueur = "";
let termine = false;
let resultatSauvegarde = false;
let historique = [];


// 3. Creation des etoiles

function creerEtoiles() {

    let espace = document.getElementById("stars");

    for (let i = 0; i < 100; i++) {

        let etoile = document.createElement("div");

        etoile.className = "etoile";

        etoile.style.left = Math.random() * 100 + "%";
        etoile.style.top = Math.random() * 100 + "%";

        let taille = Math.random() * 3 + 1;

        etoile.style.width = taille + "px";
        etoile.style.height = taille + "px";

        etoile.style.animationDelay =
            Math.random() * 3 + "s";

        espace.appendChild(etoile);
    }
}

creerEtoiles();


// 4. Navigation entre les pages

function afficherPage(id) {

    let pages = document.querySelectorAll(".page");

    for (let i = 0; i < pages.length; i++) {

        pages[i].classList.add("cache");
    }

    document.getElementById(id).classList.remove("cache");

    window.scrollTo(0, 0);
}


// 5. Validation du formulaire

document.getElementById("formulaire").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        nomJoueur = document.getElementById("nom").value.trim();

        if (nomJoueur.length < 2) {

            document.getElementById("erreur").textContent =
                "Ton nom doit contenir au moins 2 caractères.";

        } else {

            document.getElementById("erreur").textContent = "";

            commencerQuiz();
        }
    }
);


// 6. Commencer le quiz

function commencerQuiz() {

    clearInterval(chrono);

    indice = 0;
    score = 0;
    historique = [];
    resultatSauvegarde = false;

    document.getElementById("sauvegarde").textContent = "";

    document.getElementById("joueur").textContent = nomJoueur;

    document.getElementById("score").textContent = "0 XP";

    afficherPage("quiz");

    afficherQuestion();
}


// 7. Affichage des questions

function afficherQuestion() {

    clearInterval(chrono);

    termine = false;
    selection = -1;

    let q = questions[indice];

    document.getElementById("categorie").textContent =
        "PLANÈTE " + q.categorie.toUpperCase();

    document.getElementById("numero").textContent =
        "QUESTION " + (indice + 1) + " / " + questions.length;

    document.getElementById("question").textContent =
        q.question;

    document.getElementById("correction").textContent = "";

    document.getElementById("valider").classList.remove("cache");

    document.getElementById("suivant").classList.add("cache");

    document.getElementById("progression").style.width =
        ((indice + 1) / questions.length) * 100 + "%";

    let zone = document.getElementById("reponses");

    zone.innerHTML = "";

    let lettres = ["A", "B", "C", "D"];

    for (let i = 0; i < q.choix.length; i++) {

        let bouton = document.createElement("button");

        bouton.className = "choix";

        let lettre = document.createElement("span");

        lettre.className = "lettre";
        lettre.textContent = lettres[i];

        bouton.appendChild(lettre);

        bouton.appendChild(
            document.createTextNode(q.choix[i])
        );

        bouton.onclick = function() {

            choisirReponse(i);
        };

        zone.appendChild(bouton);
    }

    afficherMission();

    demarrerChrono();
}


// 8. Progression entre les planetes

function afficherMission() {

    let html = document.getElementById("missionHTML");
    let css = document.getElementById("missionCSS");
    let js = document.getElementById("missionJS");

    html.className = "";
    css.className = "";
    js.className = "";

    if (indice < 4) {

        html.className = "active";

    } else if (indice < 8) {

        html.className = "complete";
        css.className = "active";

    } else {

        html.className = "complete";
        css.className = "complete";
        js.className = "active";
    }
}


// 9. Selection d'une reponse

function choisirReponse(i) {

    if (termine == true) {

        return;
    }

    selection = i;

    let boutons = document.querySelectorAll(".choix");

    for (let j = 0; j < boutons.length; j++) {

        boutons[j].classList.remove("selection");
    }

    boutons[i].classList.add("selection");

    document.getElementById("correction").textContent = "";
}


// 10. Chronometre

function demarrerChrono() {

    temps = 20;

    document.getElementById("temps").textContent = temps + " s";

    document.getElementById("temps").style.color = "#67e8f9";

    document.getElementById("barreTemps").style.width = "100%";

    document.getElementById("barreTemps").style.background =
        "#67e8f9";

    chrono = setInterval(function() {

        temps--;

        document.getElementById("temps").textContent =
            temps + " s";

        document.getElementById("barreTemps").style.width =
            (temps / 20) * 100 + "%";

        if (temps <= 5) {

            document.getElementById("temps").style.color =
                "#fb7185";

            document.getElementById("barreTemps").style.background =
                "#fb7185";
        }

        if (temps == 0) {

            clearInterval(chrono);

            corriger(-1);
        }

    }, 1000);
}


// 11. Validation de la reponse

function valider() {

    if (selection == -1) {

        let correction = document.getElementById("correction");

        correction.textContent =
            "⚠ Choisis une réponse avant de continuer !";

        correction.style.color = "#facc15";

    } else {

        corriger(selection);
    }
}


// 12. Correction et calcul du score

function corriger(reponse) {

    if (termine == true) {

        return;
    }

    termine = true;

    clearInterval(chrono);

    let q = questions[indice];

    let correction = document.getElementById("correction");

    let boutons = document.querySelectorAll(".choix");

    if (reponse == q.reponse) {

        score = score + 100;

        correction.textContent =
            "✦ Excellent ! +100 XP. " + q.explication;

        correction.style.color = "#6ee7b7";

    } else if (reponse == -1) {

        correction.textContent =
            "⏳ Temps écoulé ! " + q.explication;

        correction.style.color = "#facc15";

    } else {

        correction.textContent =
            "✗ Réponse incorrecte. " + q.explication;

        correction.style.color = "#fb7185";

        boutons[reponse].classList.add("incorrect");
    }

    boutons[q.reponse].classList.add("correct");

    for (let i = 0; i < boutons.length; i++) {

        boutons[i].disabled = true;
    }

    document.getElementById("score").textContent =
        score + " XP";

    historique.push({

        question: q.question,

        reponseJoueur:
            reponse == -1 ? "Temps écoulé" : q.choix[reponse],

        bonneReponse: q.choix[q.reponse],

        correct: reponse == q.reponse
    });

    document.getElementById("valider").classList.add("cache");

    document.getElementById("suivant").classList.remove("cache");

    if (indice == questions.length - 1) {

        document.getElementById("suivant").textContent =
            "Découvrir mon résultat 🏆";

    } else {

        document.getElementById("suivant").textContent =
            "Continuer la mission →";
    }
}


// 13. Question suivante

function suivant() {

    if (termine == false) {

        return;
    }

    indice++;

    if (indice < questions.length) {

        afficherQuestion();

    } else {

        afficherResultat();
    }
}


// 14. Resultat final

function afficherResultat() {

    afficherPage("resultat");

    let bonnes = score / 100;

    let mauvaises = questions.length - bonnes;

    let pourcentage = Math.round(
        bonnes / questions.length * 100
    );

    document.getElementById("bonnes").textContent = bonnes;

    document.getElementById("mauvaises").textContent = mauvaises;

    document.getElementById("xpFinal").textContent = score;

    document.getElementById("pourcentage").textContent =
        pourcentage + "%";

    let rang;
    let medaille;

    if (pourcentage == 100) {

        rang = "Légende du Code";
        medaille = "👑";

    } else if (pourcentage >= 75) {

        rang = "Architecte du Web";
        medaille = "🏆";

    } else if (pourcentage >= 50) {

        rang = "Explorateur du Code";
        medaille = "🚀";

    } else {

        rang = "Cadet Spatial";
        medaille = "🌙";
    }

    document.getElementById("rang").textContent = rang;

    document.getElementById("medaille").textContent = medaille;

    document.getElementById("messageFinal").textContent =
        nomJoueur + ", tu as terminé ton voyage dans Codeverse !";

    afficherRapport();
}


// 15. Rapport des corrections

function afficherRapport() {

    let rapport = document.getElementById("rapport");

    rapport.innerHTML = "";

    for (let i = 0; i < historique.length; i++) {

        let bloc = document.createElement("div");

        bloc.className = "rapport-item";

        let titre = document.createElement("strong");

        if (historique[i].correct == true) {

            titre.textContent =
                "✓ " + historique[i].question;

            titre.style.color = "#6ee7b7";

        } else {

            titre.textContent =
                "✗ " + historique[i].question;

            titre.style.color = "#fb7185";
        }

        let reponse = document.createElement("p");

        reponse.textContent =
            "Ta réponse : " + historique[i].reponseJoueur;

        let bonne = document.createElement("p");

        bonne.textContent =
            "Correction : " + historique[i].bonneReponse;

        bloc.appendChild(titre);
        bloc.appendChild(reponse);
        bloc.appendChild(bonne);

        rapport.appendChild(bloc);
    }
}


// 16. Recuperer les scores sauvegardes

function recupererScores() {

    let donnees = localStorage.getItem("codeverseScores");

    if (donnees == null) {

        return [];

    } else {

        return JSON.parse(donnees);
    }
}


// 17. Sauvegarde locale

function sauvegarder() {

    if (resultatSauvegarde == true) {

        document.getElementById("sauvegarde").textContent =
            "Ton résultat est déjà sauvegardé !";

        return;
    }

    let scores = recupererScores();

    scores.push({

        nom: nomJoueur,
        score: score
    });

    localStorage.setItem(
        "codeverseScores",
        JSON.stringify(scores)
    );

    resultatSauvegarde = true;

    document.getElementById("sauvegarde").textContent =
        "✓ Résultat enregistré dans le Hall of Fame !";
}


// 18. Afficher le classement

function afficherClassement() {

    clearInterval(chrono);

    afficherPage("classement");

    let scores = recupererScores();

    scores.sort(function(a, b) {

        return b.score - a.score;
    });

    let liste = document.getElementById("listeScores");

    liste.innerHTML = "";

    if (scores.length == 0) {

        let ligne = document.createElement("tr");

        let cellule = document.createElement("td");

        cellule.colSpan = 3;

        cellule.textContent = "Aucun résultat pour le moment.";

        ligne.appendChild(cellule);

        liste.appendChild(ligne);
    }

    for (let i = 0; i < scores.length && i < 10; i++) {

        let ligne = document.createElement("tr");

        let position = document.createElement("td");

        if (i == 0) {

            position.textContent = "🥇";

        } else if (i == 1) {

            position.textContent = "🥈";

        } else if (i == 2) {

            position.textContent = "🥉";

        } else {

            position.textContent = i + 1;
        }

        let nom = document.createElement("td");

        nom.textContent = scores[i].nom;

        let points = document.createElement("td");

        points.textContent = scores[i].score + " XP";

        ligne.appendChild(position);
        ligne.appendChild(nom);
        ligne.appendChild(points);

        liste.appendChild(ligne);
    }
}


// 19. Effacer le classement

function effacerClassement() {

    let confirmation = confirm(
        "Voulez-vous vraiment effacer le classement ?"
    );

    if (confirmation == true) {

        localStorage.removeItem("codeverseScores");

        afficherClassement();
    }
}


// 20. Recommencer le jeu

function recommencer() {

    clearInterval(chrono);

    afficherPage("accueil");
}

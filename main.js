
// =====================================
// 1. LES ELEMENTS HTML
// =====================================

const homeScreen = document.getElementById("homeScreen");
const planScreen = document.getElementById("planScreen");
const chapterScreen = document.getElementById("chapterScreen");

const enterButton = document.getElementById("enterButton");
const backHomeBtn = document.getElementById("backHomeBtn");
const backPlanBtn = document.getElementById("backPlanBtn");

const chapterNumber = document.getElementById("chapterNumber");
const chapterTitle = document.getElementById("chapterTitle");
const chapterText = document.getElementById("chapterText");


// =====================================
// 2. LES CONTENUS DES SIX CHAPITRES
// =====================================

const chapters = {

    1: {
        title: "Molière et la langue française",

        content: `
            <h2>Un nom devenu universel</h2>

            <p>
                Molière, de son vrai nom <strong>Jean-Baptiste Poquelin</strong>,
                est l'un des écrivains les plus importants de la littérature
                française. Né à Paris le 15 janvier 1622, il a consacré sa vie
                au théâtre et à la comédie. Son talent pour observer les
                comportements humains et les représenter sur scène a profondément
                marqué la culture française.
            </p>

            <h2>Pourquoi parle-t-on de la langue de Molière ?</h2>

            <p>
                On utilise souvent l'expression <strong>« la langue de Molière »</strong>
                pour désigner la langue française. Cette expression montre
                l'importance de son œuvre dans l'histoire culturelle de la France.
                Ses pièces ont contribué à faire connaître la richesse du français,
                notamment grâce à des dialogues vivants, des jeux de mots et
                des expressions mémorables.
            </p>

            <h2>Une langue au service du théâtre</h2>

            <p>
                Dans ses comédies, Molière utilise la langue pour faire rire,
                mais aussi pour révéler les défauts de ses personnages.
                Il joue avec les mots, les malentendus, les répétitions et
                les exagérations. Chaque personnage possède une manière de
                parler qui reflète souvent son caractère, son éducation
                ou sa position sociale.
            </p>

            <p>
                Son théâtre reste aujourd'hui une référence pour les lecteurs,
                les élèves et les artistes. Ses œuvres continuent d'être étudiées
                et jouées dans de nombreux pays.
            </p>

            <h2>À retenir</h2>

            <ul>
                <li>Son vrai nom est Jean-Baptiste Poquelin.</li>
                <li>Il est né à Paris en 1622.</li>
                <li>Il est considéré comme un grand maître de la comédie française.</li>
                <li>L'expression « langue de Molière » désigne la langue française.</li>
            </ul>
        `
    },


    2: {
        title: "La France au XVIIe siècle",

        content: `
            <h2>Un siècle de grands changements</h2>

            <p>
                Molière a vécu au <strong>XVIIe siècle</strong>, une période
                importante de l'histoire de France. Cette époque est marquée
                par le développement des arts, de la littérature, de la
                philosophie et du théâtre. La vie culturelle devient
                particulièrement riche, surtout dans les grandes villes
                et à la cour royale.
            </p>

            <h2>Une société organisée en trois ordres</h2>

            <p>
                La société française de cette époque est traditionnellement
                divisée en trois ordres : le clergé, la noblesse et le tiers état.
                Ces groupes n'ont pas les mêmes privilèges ni les mêmes conditions
                de vie. La noblesse et le clergé bénéficient de nombreux avantages,
                tandis que le tiers état rassemble la majorité de la population,
                notamment les artisans, les commerçants et les paysans.
            </p>

            <h2>La place de la religion et des traditions</h2>

            <p>
                La religion occupe une place essentielle dans la vie quotidienne.
                Les traditions et les règles sociales influencent fortement
                les comportements. La réputation, le mariage, l'argent et
                la position sociale sont des sujets importants dans la société.
            </p>

            <h2>Une époque qui inspire Molière</h2>

            <p>
                Molière observe attentivement cette société. Il remarque
                les contradictions entre les apparences et la réalité,
                ainsi que les comportements exagérés de certaines personnes.
                Il transforme ces observations en situations comiques.
                À travers ses personnages, il critique l'hypocrisie,
                l'orgueil, l'avarice et le désir de paraître supérieur aux autres.
            </p>

            <h2>À retenir</h2>

            <ul>
                <li>Le XVIIe siècle est une période de développement culturel.</li>
                <li>La société est organisée en trois ordres.</li>
                <li>Les privilèges et les inégalités sont importants.</li>
                <li>Molière s'inspire de la société de son temps pour écrire ses pièces.</li>
            </ul>
        `
    },


    3: {
        title: "Louis XIV et Versailles",

        content: `
            <h2>Le Roi-Soleil</h2>

            <p>
                <strong>Louis XIV</strong> est l'un des rois les plus célèbres
                de l'histoire de France. Né en 1638, il devient roi en 1643
                et gouverne personnellement à partir de 1661. Il est surnommé
                le <strong>Roi-Soleil</strong>, un symbole de puissance,
                de lumière et de grandeur. Son règne dure jusqu'en 1715.
            </p>

            <h2>Le château de Versailles</h2>

            <p>
                Louis XIV transforme le château de Versailles en un immense
                centre du pouvoir royal. Il y installe sa cour et y organise
                de grandes cérémonies, des fêtes et des spectacles.
                Versailles devient également un symbole du prestige
                de la monarchie française.
            </p>

            <h2>L'art et le pouvoir royal</h2>

            <p>
                Le roi accorde une grande importance aux arts. Il soutient
                les peintres, les musiciens, les architectes et les écrivains.
                Les spectacles et le théâtre jouent un rôle important
                dans la vie de la cour. Ils permettent de divertir le roi
                et ses invités, mais aussi de montrer la richesse culturelle
                du royaume.
            </p>

            <h2>Molière et Louis XIV</h2>

            <p>
                Molière bénéficie de la protection royale. Ses pièces sont
                présentées devant le roi et la cour. Le soutien de Louis XIV
                contribue à renforcer la place de Molière dans le monde
                du théâtre. Cependant, certaines de ses œuvres provoquent
                des débats, car elles critiquent des comportements influents
                de la société.
            </p>

            <h2>À retenir</h2>

            <ul>
                <li>Louis XIV est surnommé le Roi-Soleil.</li>
                <li>Son règne personnel commence en 1661.</li>
                <li>Versailles devient le centre du pouvoir royal.</li>
                <li>Le roi soutient les arts et protège la troupe de Molière.</li>
            </ul>
        `
    },


    4: {
        title: "La littérature et le théâtre classique",

        content: `
            <h2>Qu'est-ce que le classicisme ?</h2>

            <p>
                Le classicisme est un mouvement artistique et littéraire
                qui se développe en France au XVIIe siècle. Il recherche
                l'ordre, la clarté, l'équilibre et l'harmonie.
                Les auteurs classiques s'inspirent souvent de l'Antiquité
                grecque et romaine.
            </p>

            <h2>Les règles du théâtre classique</h2>

            <p>
                Le théâtre classique est associé à plusieurs règles
                qui cherchent à rendre l'histoire plus cohérente
                et plus vraisemblable pour le public. On parle notamment
                de la règle des trois unités :
            </p>

            <ul>
                <li><strong>L'unité de temps :</strong> l'action doit se dérouler en une journée environ.</li>
                <li><strong>L'unité de lieu :</strong> l'action doit se dérouler dans un seul lieu.</li>
                <li><strong>L'unité d'action :</strong> la pièce doit suivre une intrigue principale.</li>
            </ul>

            <h2>La comédie : faire rire pour faire réfléchir</h2>

            <p>
                La comédie est un genre théâtral qui cherche à divertir
                le public à travers des situations amusantes, des dialogues
                et des personnages comiques. Mais elle ne sert pas seulement
                à faire rire : elle peut aussi dénoncer les défauts
                de la société et inviter les spectateurs à réfléchir.
            </p>

            <h2>La place de Molière</h2>

            <p>
                Molière devient une figure majeure de la comédie française.
                Il crée des personnages mémorables et utilise l'humour
                pour critiquer les comportements humains. Ses pièces
                abordent des thèmes toujours compréhensibles aujourd'hui :
                l'argent, le mensonge, l'hypocrisie, la jalousie,
                l'orgueil et les apparences.
            </p>

            <p>
                Son originalité vient notamment de sa capacité à mélanger
                le divertissement, l'observation de la société et la critique
                des comportements.
            </p>

            <h2>À retenir</h2>

            <ul>
                <li>Le classicisme valorise l'ordre, la clarté et l'équilibre.</li>
                <li>Le théâtre classique est associé à la règle des trois unités.</li>
                <li>La comédie fait rire tout en faisant réfléchir.</li>
                <li>Molière est l'un des grands représentants de la comédie française.</li>
            </ul>
        `
    },


    5: {
        title: "La vie et les œuvres de Molière",

        content: `
            <h2>Son enfance et ses débuts</h2>

            <p>
                <strong>Jean-Baptiste Poquelin</strong> naît à Paris
                le 15 janvier 1622. Son père exerce le métier de tapissier
                du roi. Malgré les attentes de sa famille, le jeune Jean-Baptiste
                choisit de consacrer sa vie au théâtre. Il adopte le nom
                de scène de <strong>Molière</strong>.
            </p>

            <h2>La naissance de sa troupe</h2>

            <p>
                En 1643, il participe à la création de l'Illustre Théâtre,
                avec notamment Madeleine Béjart. Les débuts sont difficiles :
                la troupe rencontre des problèmes financiers et ne réussit
                pas immédiatement à s'imposer à Paris.
            </p>

            <p>
                Molière et ses compagnons partent alors jouer dans différentes
                villes de province. Pendant plusieurs années, il apprend
                à connaître le public, développe son expérience de comédien
                et perfectionne son talent d'auteur.
            </p>

            <h2>Le succès à Paris</h2>

            <p>
                En 1658, la troupe revient à Paris et joue devant le roi
                Louis XIV. Elle obtient ensuite une place importante
                dans la vie théâtrale parisienne. Molière devient célèbre
                grâce à ses comédies et à son observation précise
                des comportements humains.
            </p>

            <h2>Ses œuvres les plus célèbres</h2>

            <p>
                <strong>L'École des femmes (1662) :</strong>
                cette pièce aborde les questions de l'éducation,
                du mariage et de la liberté des femmes.
            </p>

            <p>
                <strong>Tartuffe (1664, version autorisée en 1669) :</strong>
                Molière y critique l'hypocrisie à travers un personnage
                qui utilise la religion pour tromper les autres.
            </p>

            <p>
                <strong>Dom Juan (1665) :</strong>
                cette pièce présente un personnage séducteur et provocateur
                qui refuse les règles morales et sociales.
            </p>

            <p>
                <strong>L'Avare (1668) :</strong>
                cette comédie raconte l'histoire d'Harpagon, un homme
                dominé par son amour excessif pour l'argent.
            </p>

            <p>
                <strong>Le Malade imaginaire (1673) :</strong>
                dans cette pièce, Molière se moque de la peur excessive
                de la maladie et de certains comportements du monde médical
                de son époque.
            </p>

            <h2>Les thèmes principaux de son théâtre</h2>

            <ul>
                <li>L'avarice et l'obsession de l'argent.</li>
                <li>L'hypocrisie et les fausses apparences.</li>
                <li>Le mariage et les relations familiales.</li>
                <li>L'orgueil et le désir de pouvoir.</li>
                <li>La crédulité et le manque d'esprit critique.</li>
            </ul>

            <h2>La fin de sa vie</h2>

            <p>
                Molière meurt à Paris le 17 février 1673, après avoir
                joué dans <strong>Le Malade imaginaire</strong>.
                Il laisse derrière lui une œuvre considérable qui transforme
                durablement l'histoire du théâtre français.
            </p>

            <h2>À retenir</h2>

            <ul>
                <li>Il est né le 15 janvier 1622 à Paris.</li>
                <li>Il fonde l'Illustre Théâtre en 1643 avec ses compagnons.</li>
                <li>Il connaît le succès après son retour à Paris en 1658.</li>
                <li>Il écrit de nombreuses comédies célèbres.</li>
                <li>Il meurt le 17 février 1673 à Paris.</li>
            </ul>
        `
    },


    6: {
        title: "L'héritage de Molière",

        content: `
            <h2>Un auteur qui traverse les siècles</h2>

            <p>
                Même plusieurs siècles après sa mort, Molière reste
                l'un des auteurs les plus connus du théâtre français.
                Ses pièces sont toujours étudiées dans les écoles,
                jouées dans les théâtres et adaptées au cinéma
                ou à la télévision.
            </p>

            <h2>Des personnages toujours actuels</h2>

            <p>
                Les personnages de Molière représentent des défauts
                et des comportements que l'on peut encore observer
                dans la société : l'avarice, l'hypocrisie, la vanité,
                la jalousie et le désir de paraître important.
                C'est l'une des raisons pour lesquelles ses œuvres
                restent proches du public moderne.
            </p>

            <h2>Une influence sur le théâtre</h2>

            <p>
                Molière a profondément marqué la comédie française.
                Il a donné une grande importance à l'observation
                de la société, aux dialogues vivants et aux personnages
                comiques. Son travail continue d'inspirer les auteurs,
                les metteurs en scène et les comédiens.
            </p>

            <h2>La Comédie-Française</h2>

            <p>
                Fondée en 1680, quelques années après la mort de Molière,
                la Comédie-Française conserve une place importante
                dans la tradition théâtrale française. Molière y occupe
                une place symbolique majeure et son répertoire
                fait partie de son histoire.
            </p>

            <h2>Pourquoi Molière reste-t-il célèbre ?</h2>

            <p>
                Molière reste célèbre parce qu'il a su transformer
                les défauts humains en scènes de théâtre amusantes
                et intelligentes. Derrière le rire, il invite le public
                à observer la société, à remettre en question les apparences
                et à réfléchir sur les comportements humains.
            </p>

            <p>
                Son œuvre nous rappelle que le théâtre peut être à la fois
                un divertissement et un moyen de comprendre le monde.
            </p>

            <h2>À retenir</h2>

            <ul>
                <li>Ses pièces sont encore jouées et étudiées aujourd'hui.</li>
                <li>Ses personnages représentent des défauts humains universels.</li>
                <li>Il a profondément influencé la comédie française.</li>
                <li>Son nom reste un symbole du théâtre français.</li>
            </ul>
        `
    }

};


// =====================================
// 3. OUVRIR LE PLAN
// =====================================

enterButton.addEventListener("click", function() {

    homeScreen.classList.add("hidden");
    planScreen.classList.remove("hidden");

});


// =====================================
// 4. RETOUR À L'ACCUEIL
// =====================================

backHomeBtn.addEventListener("click", function() {

    planScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");

});


// =====================================
// 5. OUVRIR UN CHAPITRE
// =====================================

const chapterCards = document.querySelectorAll(".chapter-card");


chapterCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const number = Number(card.dataset.chapter);

        showChapter(number);

    });

});
const bookPage = document.querySelector(".chapter-content");

bookPage.classList.remove("book-turn");

void bookPage.offsetWidth;

bookPage.classList.add("book-turn");




// =====================================
// 6. RETOUR AU PLAN
// =====================================

backPlanBtn.addEventListener("click", function() {

    chapterScreen.classList.add("hidden");
    planScreen.classList.remove("hidden");

});

// =====================================
// NAVIGATION ENTRE LES CHAPITRES
// =====================================

const previousChapterBtn =
    document.getElementById("previousChapterBtn");

const nextChapterBtn =
    document.getElementById("nextChapterBtn");

let currentChapter = 1;


function showChapter(number) {

    if (!chapters[number]) return;

    currentChapter = number;

    chapterNumber.textContent =
"CHAPITRE " + String(number).padStart(2, "0") + " / 06";
    chapterTitle.textContent = chapters[number].title;

    chapterText.innerHTML = chapters[number].content;

    planScreen.classList.add("hidden");
    homeScreen.classList.add("hidden");
    chapterScreen.classList.remove("hidden");

    // Animation du chapitre
    const content = document.querySelector(".chapter-content");

    content.classList.remove("scene-enter");

    void content.offsetWidth;

    content.classList.add("scene-enter");

    previousChapterBtn.disabled = number === 1;

    nextChapterBtn.disabled = false;

    nextChapterBtn.textContent =
        number === 6 ? "QUIZ FINAL →" : "CHAPITRE SUIVANT →";

    chapterScreen.scrollTop = 0;
}


previousChapterBtn.addEventListener("click", function() {
    if (currentChapter > 1) {
        showChapter(currentChapter - 1);
    }
});

nextChapterBtn.addEventListener("click", function() {

    if (currentChapter < 6) {
        showChapter(currentChapter + 1);
    } else {
        openQuiz();
    }

});

// =====================================
// 7. QUIZ FINAL
// =====================================

const quizScreen = document.getElementById("quizScreen");
const conclusionScreen = document.getElementById("conclusionScreen");
const thanksScreen = document.getElementById("thanksScreen");

const quizContainer = document.getElementById("quizContainer");
const submitQuizBtn = document.getElementById("submitQuizBtn");
const quizResult = document.getElementById("quizResult");
const quizContinueBtn = document.getElementById("quizContinueBtn");

const questions = [
    {
        question: "1. Quel est le vrai nom de Molière ?",
        answers: ["Jean Racine", "Jean-Baptiste Poquelin", "Pierre Corneille"],
        correct: 1
    },
    {
        question: "2. En quelle année Molière est-il né ?",
        answers: ["1622", "1643", "1673"],
        correct: 0
    },
    {
        question: "3. Dans quelle ville est-il né ?",
        answers: ["Versailles", "Lyon", "Paris"],
        correct: 2
    },
    {
        question: "4. Comment surnomme-t-on Louis XIV ?",
        answers: ["Le Roi-Soleil", "Le Roi des Arts", "Le Roi de Paris"],
        correct: 0
    },
    {
        question: "5. Auquel de ces siècles Molière a-t-il vécu ?",
        answers: ["XVIe siècle", "XVIIe siècle", "XVIIIe siècle"],
        correct: 1
    },
    {
        question: "6. Quel est le genre théâtral préféré de Molière ?",
        answers: ["La tragédie", "La comédie", "L'opéra"],
        correct: 1
    },
    {
        question: "7. Qui est Harpagon dans L'Avare ?",
        answers: ["Un médecin", "Un roi", "Un homme avare"],
        correct: 2
    },
    {
        question: "8. Quelle pièce critique l'hypocrisie ?",
        answers: ["Tartuffe", "L'Avare", "Dom Juan"],
        correct: 0
    },
    {
        question: "9. En quelle année Molière est-il mort ?",
        answers: ["1668", "1673", "1680"],
        correct: 1
    },
    {
        question: "10. Que cherche souvent Molière dans ses comédies ?",
        answers: [
            "Faire rire et réfléchir",
            "Raconter des guerres",
            "Parler uniquement des rois"
        ],
        correct: 0
    }
];

function openQuiz() {

    homeScreen.classList.add("hidden");
    planScreen.classList.add("hidden");
    chapterScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    quizContainer.innerHTML = "";
    quizResult.textContent = "";
    quizContinueBtn.classList.add("hidden");
    submitQuizBtn.classList.remove("hidden");
    submitQuizBtn.disabled = false;

    questions.forEach(function(q, index) {

        const questionDiv = document.createElement("div");
        questionDiv.className = "quiz-question";

        let html = `<h3>${q.question}</h3>`;

        q.answers.forEach(function(answer, answerIndex) {

            html += `
                <label>
                    <input
                        type="radio"
                        name="question${index}"
                        value="${answerIndex}"
                    >
                    ${answer}
                </label>
            `;

        });

        questionDiv.innerHTML = html;
        quizContainer.appendChild(questionDiv);

    });

}


// =====================================
// 8. CORRECTION DU QUIZ
// =====================================

submitQuizBtn.addEventListener("click", function() {

    let score = 0;

    questions.forEach(function(q, index) {

        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        if (selected && Number(selected.value) === q.correct) {
            score++;
        }

    });

    quizResult.textContent =
        "Votre résultat : " + score + " / 10";

    if (score >= 8) {
        quizResult.textContent += " — Excellent travail !";
    } else if (score >= 5) {
        quizResult.textContent += " — Bon travail !";
    } else {
        quizResult.textContent += " — Continuez à apprendre !";
    }

    submitQuizBtn.disabled = true;
    quizContinueBtn.classList.remove("hidden");

});


// =====================================
// 9. CONCLUSION
// =====================================

quizContinueBtn.addEventListener("click", function() {

    quizScreen.classList.add("hidden");
    conclusionScreen.classList.remove("hidden");

});


// =====================================
// 10. MERCI
// =====================================

const toThanksBtn = document.getElementById("toThanksBtn");

toThanksBtn.addEventListener("click", function() {

    conclusionScreen.classList.add("hidden");
    thanksScreen.classList.remove("hidden");

});


// =====================================
// 11. RECOMMENCER
// =====================================

const restartJourneyBtn =
    document.getElementById("restartJourneyBtn");

restartJourneyBtn.addEventListener("click", function() {

    thanksScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");

    currentChapter = 1;

});


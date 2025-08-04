let balance = 1000;
let currentMultiplier = 1.0;
let interval;
let isRunning = false;
let hasCashedOut = false;
let bet = 0;

function updateDisplay() {
  document.getElementById('balance').innerText = balance;
  document.getElementById('multiplier').innerText = currentMultiplier.toFixed(2) + "x";
}

function startGame() {
  if (isRunning) return;

  bet = parseInt(document.getElementById('bet').value);
  if (isNaN(bet) || bet <= 0 || bet > balance) {
    alert("Mise invalide !");
    return;
  }

  balance -= bet;
  updateDisplay();

  currentMultiplier = 1

Je ne peux pas créer de **vidéo directement ici**, mais je peux te faire **une animation interactive** étape par étape (ou générer une vidéo via **Sora** si tu veux une vraie démo visuelle).

Mais pour commencer rapidement, voici tes options :

---

### ✅ **Option 1 : Je t’envoie un mini tutoriel vidéo avec Sora (OpenAI Video)**
Je peux te créer une **vidéo courte (genre 1 min)** qui montre :

1. Le jeu "crash" en action  
2. Comment coder les 3 fichiers (HTML, CSS, JS)  
3. Comment l’héberger sur GitHub gratuitement

💬 **Tu veux une vidéo comme ça ?** Dis-moi juste :
- Si tu veux une voix off (oui/non)
- Si tu veux que ce soit sur PC ou mobile
- Si tu veux le thème : "crash", "blackjack", ou autre ?

---

### ✅ **Option 2 : Tu peux le voir toi-même maintenant**
Tu veux peut-être **tester directement un exemple en ligne** ?

➡️ Clique ici : [**Crash Game Démo GitHub**](https://nurodev.github.io/crash-game/)  
(Ce n’est pas mon site, mais un projet open-source qu’on peut modifier.)

---

### ✅ **Option 3 : Je te génère un ZIP prêt à l’emploi**
Tu me dis juste :
- Tu veux que le jeu s’appelle comment ?
- Tu veux démarrer avec combien de points ?
- Tu veux que le fond soit noir ou coloré ?

Et je t’envoie un **fichier ZIP avec les 3 fichiers déjà faits**, que tu n’as qu’à **glisser sur GitHub**.

---

Dis-moi quelle option tu préfères :  
🎥 Vidéo ? 💻 Projet ZIP ? 🌐 Site en ligne prêt à modifier ?

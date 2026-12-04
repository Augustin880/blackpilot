# BlackPilot · Site GitHub Pages

Petit site statique pour partager le favori **BlackPilot** pour [Livarium](https://livarium.fr/).

## Mettre en ligne (GitHub Pages)

1. Sur GitHub, crée un dépôt **public** nommé `blackpilot` (ou un autre nom).
2. Ajoute **le contenu de ce dossier à la racine du dépôt** : `index.html`, `styles.css`, `main.js`, `blackpilot.js`, `installer.html`, `.nojekyll` et `assets/`.
   - Si tu téléverses le ZIP sur GitHub, **décompresse-le d'abord** : GitHub Pages n'affiche pas un ZIP comme un site.
3. Dans le dépôt, ouvre **Settings → Pages**.
4. Dans **Build and deployment**, choisis **Deploy from a branch**.
5. Sélectionne **`main`** et **`/(root)`**, puis enregistre.
6. Le site sera disponible sur `https://TON_PSEUDO.github.io/blackpilot/` si le dépôt s'appelle `blackpilot`.

Aucun build, npm, serveur ou configuration n'est nécessaire.

## Utilisation par les visiteurs

1. Ouvrir le site GitHub Pages avec **Chrome ou Edge sur ordinateur**.
2. Afficher la barre des favoris : **Ctrl + Maj + B** (Windows/Linux).
3. Glisser le bouton **BlackPilot** dans la barre.
4. Ouvrir [Livarium](https://livarium.fr/), se connecter, puis cliquer sur le favori.

Si le glisser-déposer ne fonctionne pas, utiliser « Copier l'URL du favori » et coller le résultat comme URL d'un favori. Une page `installer.html` autonome est également fournie.

## Mettre BlackPilot à jour

- `blackpilot.js` : le code que le site intègre dans le favori.
- `installer.html` : l'installeur autonome de secours.
- `index.html`, `styles.css`, `main.js` : la page publique et le bouton d'installation.

Pour publier une nouvelle version, remplace `blackpilot.js` par le nouveau script et mets à jour `installer.html` si nécessaire, puis fais un commit. **Les utilisateurs doivent remplacer leur favori pour recevoir les nouvelles fonctionnalités**, car le script est entièrement inclus dans le favori lors de l'installation.

## Important

- **Ce n'est pas une extension Chrome installable depuis le Chrome Web Store** : c'est un favori JavaScript (bookmarklet).
- Le site est statique et ne demande jamais de jeton JWT ou de données de compte.
- Le favori n'est conçu que pour une session de l'utilisateur sur `livarium.fr`.
- BlackPilot est **non officiel** : il ne doit pas être présenté comme un outil publié par Livarium.
- Pour une diffusion publique, vérifie que le gérant autorise l'utilisation et la distribution de cette automatisation.

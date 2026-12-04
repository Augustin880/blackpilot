# BlackPilot — GitHub Pages

Site statique d'installation du favori BlackPilot. Aucun build, npm ou dépendance externe.

## Mettre en ligne

1. Crée un dépôt GitHub public, par exemple `blackpilot`.
2. Envoie **le contenu** de ce dossier à la racine du dépôt (`index.html`, `styles.css`, `main.js`, `blackpilot.js`, `installer.html`, `assets/`, `.nojekyll`).
3. Dans GitHub, ouvre **Settings → Pages**.
4. Sous **Build and deployment**, sélectionne **Deploy from a branch**, puis `main` / `/(root)` et enregistre.
5. Le site sera accessible à `https://TON_PSEUDO.github.io/blackpilot/`.

## Installer BlackPilot

1. Sur Chrome ou Edge, affiche la barre de favoris avec `Ctrl + Maj + B`.
2. Glisse le bouton **BlackPilot** du site dans cette barre.
3. Connecte-toi à `https://livarium.fr/` et clique sur le favori.

Si le glisser-déposer ne fonctionne pas : clique sur **Copier l'URL du favori**, crée un favori manuellement et colle l'URL copiée dans son champ Adresse. `installer.html` fournit une alternative autonome.

## Mise à jour

Pour changer l'interface du site, modifie `index.html` et `styles.css`. Pour une nouvelle version de l'addon, remplace `blackpilot.js` et régénère l'installeur hors ligne. Les favoris déjà installés **ne se mettent pas à jour automatiquement** : il faut réinstaller le favori.

## Contenu

- `index.html` : page de documentation et d'installation.
- `styles.css` : style responsive noir, minimaliste.
- `main.js` : chargement du favori, copie, apparitions au scroll.
- `blackpilot.js` : script réel de BlackPilot.
- `installer.html` : installeur autonome de secours.
- `assets/mark.svg` : icône.
- `.nojekyll` : configuration GitHub Pages.

BlackPilot est un outil non officiel. Il utilise la session Livarium du navigateur, sans formulaire de connexion propre au site d'installation. Les boosters Légende peuvent dépenser des graines.

# BlackPilot 1.5.2

Mise à jour des règles Livarium V2 (10 décembre 2026) : catalogue de 851 espèces, dont le Mégalodon (Extincta, ID 850), nouveaux poids des mythiques. Le module de probabilités intégré à `blackpilot.js` constitue désormais la source commune des poids.

## Installation / mise à jour du dépôt

Copier le contenu de cette archive à la racine du dépôt existant, sans toucher à `.git`. Supprimer les anciennes copies non utilisées : `analysis-engine.js`, `analysis-ui.js`, `themes.js`, `test-results.json`. Les dossiers locaux `_site/` et `.blackpilot-analysis-backup/` peuvent être supprimés (le premier est régénéré lors du build). Ne pas effacer les données du navigateur.

`version.json` est la source du numéro de version. Le workflow GitHub Pages existant génère et publie le site. Pour compiler localement :

```sh
python build_site.py
node --check _site/blackpilot.js
```

La réponse `old_client` du jeu est respectée : arrêt, désactivation des ouvertures et de la synchronisation du compte depuis l'addon, puis rechargement manuel de Livarium. Aucun remplacement du numéro de version transmis par le client officiel. Les favoris, thèmes et historiques locaux utilisent les mêmes clés qu'avant.

## Tests locaux

```sh
node test-client-version.js
python test_autoupdate.py
node test-probabilities.js /chemin/vers/rules.js
python test_ui.py /chemin/vers/rules.js
```

Les deux derniers tests utilisent les règles V2 fournies séparément ; le test d'interface requiert Playwright et Chromium (`/usr/bin/chromium`). Aucun test n'ouvre de booster réel ni ne contacte le serveur de jeu. Le modèle de probabilité ordinaire ne modélise pas les remplacements spéciaux par les cartes ultimes. Le futur booster Axo n'est pas ajouté.

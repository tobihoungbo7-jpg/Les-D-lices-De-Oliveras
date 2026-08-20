# 🥞 Mettre en ligne "Les Délices de Olivera" — Guide très simple

Objectif : obtenir un **lien permanent** à envoyer sur WhatsApp, que la dame ouvre
sur son iPhone dans Safari.

Tu vas faire **4 petites missions** depuis ton PC. Compte ~30 minutes.

---

## 🧩 MISSION 1 — Créer le "cahier de commandes" (base de données gratuite)

1. Va sur **https://neon.tech** → clique **Sign up** (crée un compte avec ton email ou Google).
2. Clique **Create project** (ou "New Project"). Laisse les options par défaut, clique **Create**.
3. Une fenêtre montre une ligne qui commence par `postgresql://...`
   → C'est ta **CLÉ SECRÈTE**. Clique **Copy** (copier).
4. Colle-la quelque part en sécurité (un bloc-notes). On s'en sert à la Mission 3.
   Cette ligne s'appelle **DATABASE_URL**.

---

## 🧩 MISSION 2 — Mettre le site en ligne (Vercel gratuit)

> Le plus simple : cherche d'abord un bouton **"Publish"** ou **"Deploy"** dans
> l'outil où le site a été créé. S'il existe, utilise-le, c'est le plus rapide.
> Sinon, voici la méthode manuelle :

1. Récupère le dossier du site sur ton PC (bouton **Download / Export** de l'outil).
2. Va sur **https://github.com** → crée un compte gratuit.
3. Clique **New repository** → donne un nom (ex. `olivera`) → **Create**.
4. Clique **"uploading an existing file"** → glisse-dépose les fichiers du site → **Commit**.
5. Va sur **https://vercel.com** → **Sign up** → choisis **Continue with GitHub**.
6. Clique **Add New → Project** → choisis ton dépôt `olivera` → **Import**.
7. **NE CLIQUE PAS encore sur Deploy.** Passe d'abord à la Mission 3 ci-dessous.

---

## 🧩 MISSION 3 — Brancher le cahier au site (la "variable")

Toujours sur la page Vercel (avant de cliquer Deploy) :

1. Ouvre la section **Environment Variables**.
2. Ajoute cette variable :
   - **Name** (nom) : `DATABASE_URL`
   - **Value** (valeur) : colle la CLÉ SECRÈTE copiée à la Mission 1
3. (Recommandé) Ajoute une 2ᵉ variable pour protéger le bouton magique :
   - **Name** : `SETUP_SECRET`
   - **Value** : un mot secret à toi (ex. `olivera2026`)
   - Si tu sautes cette étape, le mot secret par défaut est `olivera`.
4. Clique enfin **Deploy**. Attends 1 à 2 minutes.
5. Vercel te donne un lien du genre : `https://olivera.vercel.app` 🎉

---

## 🧩 MISSION 4 — Remplir la boutique (le bouton magique, une seule fois)

Dans ton navigateur, tape ton lien Vercel **+** `/api/setup?key=TON_MOT_SECRET`

Exemple : `https://olivera.vercel.app/api/setup?key=olivera2026`
(ou `...?key=olivera` si tu n'as pas mis de SETUP_SECRET)

- Un message vert **"Boutique installée et remplie avec succès ✅"** doit apparaître.
- C'est fini ! Ouvre `https://olivera.vercel.app` : les crêpes sont là.

> Cette adresse ne s'utilise qu'UNE fois. Tu peux l'oublier ensuite.

---

## 📲 ENVOYER LE LIEN À LA DAME (iPhone / Safari)

1. Copie ton lien final (ex. `https://olivera.vercel.app`).
2. Envoie-le-lui sur **WhatsApp**.
3. Elle tape dessus → ça s'ouvre dans **Safari**.
4. Pour l'avoir comme une appli : dans Safari, bouton **Partager** (carré + flèche ↑)
   → **"Sur l'écran d'accueil"** → une icône apparaît sur son iPhone.

Le QR code présent sur le site peut aussi être imprimé et collé sur les emballages.

---

## 💡 Bonus (facultatif) — Jolie image dans l'aperçu WhatsApp

Dans Vercel → Settings → Environment Variables, ajoute :
- **Name** : `NEXT_PUBLIC_SITE_URL`
- **Value** : ton lien (ex. `https://olivera.vercel.app`)
Puis Vercel → onglet Deployments → **Redeploy**.

---

## ❓ En cas de souci
- Message d'erreur au bouton magique → vérifie que `DATABASE_URL` est bien collée dans Vercel.
- "Clé incorrecte" → le mot après `?key=` doit être exactement celui de `SETUP_SECRET`.

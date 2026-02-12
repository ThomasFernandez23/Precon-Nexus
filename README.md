# 🎴 Precon Nexus - Commander Upgrade Tracker

En moderne web-applikation til at tracke dine Magic: The Gathering Commander precon upgrades.

![Precon Nexus](https://img.shields.io/badge/MTG-Commander-green)
![React](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-blue)

## ✨ Features

- 📦 **Precon Management** - Hold styr på alle dine Commander precons
- 👑 **Commander Display** - Commander vises særskilt med blå border
- 📚 **Categorized Decklist** - Kort grupperet efter type (Creatures, Instants, etc.)
- 🔢 **Smart Card Grouping** - Flere af samme kort vises som "8x Plains" i stedet for 8 billeder
- 🔄 **Upgrade Tracking** - Track både completed og planned upgrades
- 📤 **Sideboard System** - Removed kort går automatisk til sideboard
- 💰 **Budget Management** - Set budget og track forbrug (USD)
- 💵 **TCGPlayer Prices** - Automatiske priser fra TCGPlayer via Scryfall
- ⭐ **Priority System** - Prioritér dine upgrades (1-5 stjerner)
- 🃏 **Scryfall Integration** - Søg kort og hent info automatisk
- 📝 **Notes** - Gem noter om dine decks
- 💾 **localStorage** - Al data gemmes lokalt i din browser
- 🎨 **Sci-Fi Design** - Futuristisk æstetik med neon farver

## 🚀 Kom i Gang

### Forudsætninger

Du skal have følgende installeret:
- **Node.js** (version 16 eller nyere) - [Download her](https://nodejs.org/)
- **npm** (følger med Node.js)

### Installation

1. **Naviger til projekt mappen**
   ```bash
   cd precon-tracker
   ```

2. **Installer dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```
   
   ⚠️ **VIGTIGT:** Brug `--legacy-peer-deps` flag ligesom i din life counter!

3. **Start development server**
   ```bash
   npm start
   ```

4. **Åbn i browser**
   
   Appen åbner automatisk på `http://localhost:3000`

## 📖 Sådan Bruger Du Appen

### 1. Tilføj Din Første Precon

1. Klik på **"+ Add Precon"**
2. Udfyld:
   - Precon navn (f.eks. "Eldrazi Unbound")
   - Commander navn (f.eks. "Zhulodok, Void Gorger") - fetches automatisk
   - Vælg farver
   - Sæt budget (USD)
   - (Optional) Paste decklist - se format nedenfor
3. Klik **"Add Precon"**

**Decklist Format:**
```
1 Sol Ring
1 Command Tower
8 Plains
10 Mountain
1 Lightning Greaves
```
Appen fetcher alle kort automatisk og grupperer dubletter!

### 1.5. Se Din Decklist

1. Åbn din precon
2. Klik på **"Decklist"** tab
3. Se kort kategoriseret:
   - 👑 Commander (med blå border)
   - 🦁 Creatures
   - ⚡ Instants  
   - 🔮 Sorceries
   - ⚙️ Artifacts
   - ✨ Enchantments
   - 🏔️ Lands
   - 📤 Sideboard (removed kort)

### 2. Tilføj Planned Upgrades

1. Vælg din precon fra listen
2. Gå til **"Planned"** tab
3. Klik **"+ Add Upgrade"**
4. Søg efter kort:
   - **Current Card**: Det kort du vil erstatte
   - **New Card**: Det nye kort du vil upgraden til
5. Vælg **priority** (1-5 stjerner)
6. Tilføj **notes** hvis du vil (valgfrit)
7. Klik **"Add to Planned"**

### 3. Complete Upgrades

1. I **"Planned"** tab, find upgraden
2. Klik på **✓** knappen
3. Upgraden flyttes til **"Completed"** tab
4. Budget opdateres automatisk
5. **NYT:** Gamle kort flyttes til Sideboard, nye kort til Decklist!

### 4. Track Dit Budget

- Se dit **spent** budget
- Se dit **remaining** budget
- Se **planned cost** (hvad dine planlagte upgrades koster)
- Ændr **total budget** direkte i budget oversigten

### 5. Tilføj Notes

1. Gå til **"Notes"** tab
2. Skriv noter om dit deck:
   - Strategi
   - Hvad det mangler
   - Kort at undgå
   - Etc.

## 🎯 Features i Detaljer

### Priority System

- ⭐ **1 stjerne** - Low priority
- ⭐⭐ **2 stjerner** - Medium-Low
- ⭐⭐⭐ **3 stjerner** - Medium
- ⭐⭐⭐⭐ **4 stjerner** - Medium-High
- ⭐⭐⭐⭐⭐ **5 stjerner** - High priority

Højere priority kort vises først i listen.

### Scryfall Integration

- Automatisk kort søgning
- Henter kort billeder
- Henter priser (EUR)
- Fuzzy search (finder kort selv med stavefejl)

### Data Storage

Al data gemmes i din browsers localStorage:
- Overlever browser reload
- Ingen server krævet
- Data er kun på din computer

## 🛠️ Teknisk Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Scryfall API** - Kort data
- **TCGPlayer Prices** - Via Scryfall API
- **localStorage** - Data persistence
- **CSS3** - Custom styling

## 📁 Projekt Struktur

```
precon-tracker/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AddPrecon.tsx
│   │   ├── AddPrecon.css
│   │   ├── CardSearch.tsx
│   │   ├── CardSearch.css
│   │   ├── DecklistView.tsx
│   │   ├── DecklistView.css
│   │   ├── PreconDetail.tsx
│   │   ├── PreconDetail.css
│   │   ├── PreconList.tsx
│   │   ├── PreconList.css
│   │   ├── UpgradeCard.tsx
│   │   └── UpgradeCard.css
│   ├── utils/
│   │   └── scryfall.ts
│   ├── App.tsx
│   ├── App.css
│   ├── types.ts
│   ├── index.tsx
│   └── index.css
├── package.json
├── tsconfig.json
└── README.md
```

## 🚢 Deployment

Du kan deploye appen til **Vercel** ligesom din life counter:

1. **Build produktions version**
   ```bash
   npm run build
   ```

2. **Deploy til Vercel**
   - Opret konto på [vercel.com](https://vercel.com)
   - Forbind dit GitHub repository
   - Vercel builder og deployer automatisk

## 🎨 Customization

### Farver

Ændr farver i `src/App.css`:

```css
:root {
  --neon-green: #00ff88;   /* Primær farve */
  --neon-pink: #ff0055;    /* Danger/delete farve */
  --neon-blue: #00d4ff;    /* Accent farve */
  --dark-bg: #0a0e27;      /* Baggrund */
}
```

### Fonts

Appen bruger Google Fonts:
- **Orbitron** - Headings
- **Rajdhani** - Body text

## 🐛 Troubleshooting

### "Module not found" errors
```bash
npm install --legacy-peer-deps
```

### Port 3000 optaget
Appen vil automatisk spørge om du vil bruge en anden port.

### Scryfall API fejl
- Vent 100ms mellem requests (indbygget i koden)
- Check din internet forbindelse

## 💡 Tips

1. **Brug fuzzy search** - Du behøver ikke skrive hele kort navnet
2. **Prioritér realistisk** - Giv ikke alt 5 stjerner
3. **Tilføj notes** - Det hjælper senere når du skal huske hvorfor
4. **Track budget** - Hold dit budget realistisk
5. **Complete løbende** - Flyt upgrades til completed når du køber kortene

## 📝 Fremtidige Features

Ideer til fremtidige forbedringer:
- Export/import af decks
- Deck deling (share link)
- Card suggestions baseret på commander
- Meta analysis (populære upgrades)
- Multiple currency support
- Dark/light theme toggle

## 🤝 Support

Hvis du har spørgsmål eller problemer:
1. Check README
2. Se console for fejl (F12 i browser)
3. Google fejlmeddelelsen

## 📄 License

Dette projekt er lavet til personlig brug.

---

**Lavet med ❤️ for Commander spillere**

Nyd din deck building! 🎴✨

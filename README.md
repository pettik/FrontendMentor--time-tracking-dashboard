# Time tracking dashboard

Responzivní řešení výzvy [Time tracking dashboard na Frontend Mentor](https://www.frontendmentor.io/challenges/time-tracking-dashboard-UIQ7167Jw).

![Náhled návrhu dashboardu](./preview.jpg)

## První část projektu

- Responzivní rozložení pomocí CSS Grid pro mobil, tablet a desktop.
- Profil a šest aktivit podle dodaných grafických podkladů.
- Přepínání Daily, Weekly a Monthly se statistikami z `data.json`.
- Odpovídající popisky předchozího období a jednotné/množné číslo hodin.
- Hover a viditelný focus, ovládání klávesnicí a oznámení změny období pro čtečky obrazovky.
- Detail všech období aktivity přes tlačítko se třemi tečkami; zavření tlačítkem nebo klávesou Escape.
- Lokální písmo Rubik ve třech řezech, bez externích požadavků při zobrazení stránky.
- Výchozí týdenní přehled zůstává čitelný i bez JavaScriptu nebo při chybě načítání dat.

## Spuštění

Projekt používá čisté HTML, CSS a JavaScript bez sestavení a bez balíčků. V kořenové složce spusťte:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Otevřete `http://127.0.0.1:8000`. Kvůli načítání JSON dat použijte lokální HTTP server; samotné otevření `index.html` přes `file://` přepínání období neumožní.

## Soubory

- `index.html` — sémantická struktura a výchozí týdenní přehled.
- `styles.css` — barvy, typografie, Grid a responzivní styly.
- `script.js` — načtení dat, změna období a dialog detailu.
- `data.json` — dodané statistiky aktivit.
- `images/` — dodané ikony a fotografie.
- `fonts/` — Rubik a jeho licence SIL Open Font License.
- `design/` — dodané referenční návrhy.

## Ruční kontrola

1. Porovnejte rozložení s návrhy při šířkách 1440 px a 375 px; ověřte také 320 px a tablet.
2. Přepněte všechna období a porovnejte všech šest karet s `data.json`.
3. Použijte Tab, Shift+Tab, Enter a mezerník. Otevřete detail aktivity a zavřete jej klávesou Escape; focus se má vrátit na původní tlačítko.
4. Ověřte hover stavy karet a tlačítek i čitelnost po zvětšení stránky.
5. Zablokujte požadavek na `data.json`: musí se zobrazit zpráva o chybě a zachovat výchozí týdenní přehled.

Návrh a podklady: Frontend Mentor. Písmo: Rubik, Google Fonts (SIL OFL 1.1).

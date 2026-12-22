# TypeScript Cheatsheet: Funktioner & DOM-hantering

En komplett referensguide för att typa funktioner, hämta element, arbeta med specifika DOM-gränssnitt och hantera användarhändelser (events) i TypeScript.

---

## 1. Funktioner i TypeScript

```typescript
// Standardfunktion: parametrarna 'a' och 'b' måste vara nummer, och funktionen måste returnera ett nummer
function addera(a: number, b: number): number {
  return a + b;
}

// Arrow-funktion: ': void' betyder att funktionen inte returnerar något värde alls
const loggaMeddelande = (text: string): void => {
  console.log(text);
};

// Valfria (?) och standard-parametrar (=): 'roll' får värdet "Gäst" om inget skickas in, 'alder' är helt valfri
function skapaAnvandare(namn: string, roll: string = "Gäst", alder?: number): string {
  return `${namn} (${roll})`;
}

// Type Alias för funktioner: skapar en återanvändbar mall för hur en event-funktion ska se ut
type KlickHanterare = (event: MouseEvent) => void;
```

---

## 2. Hämta DOM-element (Type Assertion & Generics)

```typescript
// Type Assertion med 'as': talar om för TS att elementet är en knapp (eller null om det inte hittas)
const knapp = document.querySelector("#min-knapp") as HTMLButtonElement | null;

// Hämtar ett textfält så vi får tillgång till egenskaper som '.value'
const input = document.querySelector(".text-falt") as HTMLInputElement | null;

// Hämtar ett formulär via ID (getElementById stöder inte generics, så 'as' krävs här)
const formular = document.getElementById("kontakt-form") as HTMLFormElement | null;

// Generics med '<>': ett renare alternativ till 'as' som fungerar på querySelector (returnerar automatiskt T | null)
const lank = document.querySelector<HTMLAnchorElement>("a.extern");

// querySelectorAll: returnerar en lista (NodeListOf) med alla matchande list-element
const allaPunkter = document.querySelectorAll<HTMLLIElement>("ul.meny li");
```

---

## 3. Vanliga DOM-element, egenskaper & exempel

### Snabböversikt

| HTML-tagg | TypeScript-typ | Vanliga egenskaper & metoder |
| :--- | :--- | :--- |
| `<button>` | `HTMLButtonElement` | `.disabled`, `.type`, `.textContent` |
| `<input>` | `HTMLInputElement` | `.value`, `.checked`, `.placeholder`, `.files` |
| `<form>` | `HTMLFormElement` | `.reset()`, `.submit()`, `.elements` |
| `<select>` | `HTMLSelectElement` | `.value`, `.selectedIndex`, `.options` |
| `<textarea>` | `HTMLTextAreaElement` | `.value`, `.rows`, `.maxLength` |
| `<a>` | `HTMLAnchorElement` | `.href`, `.target` |
| `<img>` | `HTMLImageElement` | `.src`, `.alt`, `.width` |
| `<div>` / `<span>` | `HTMLDivElement` / `HTMLSpanElement` | `.innerHTML`, `.textContent`, `.classList` |

---

### 3.1 `<button>` (`HTMLButtonElement`)
Används för att styra klickbara knappar och deras tillstånd.
* `.disabled` (`boolean`): Stänger av (`true`) eller aktiverar (`false`) knappen.
* `.type` (`"button" | "submit" | "reset"`): Styr om knappen ska skicka ett formulär eller agera vanlig knapp.
* `.textContent` (`string | null`): Ändrar texten på knappen.

```typescript
const btn = document.querySelector<HTMLButtonElement>("#send-btn");
if (btn) {
  btn.disabled = true;            // Gråar ut knappen så den inte kan klickas igen
  btn.textContent = "Skickar..."; // Uppdaterar knapptexten
}
```

### 3.2 `<input>` (`HTMLInputElement`)
Ett mångsidigt element vars egenskaper beror på input-typen.
* `.value` (`string`): Texten som skrivits in (alltid en `string` – använd `.valueAsNumber` för `type="number"`).
* `.checked` (`boolean`): Sant eller falskt för `type="checkbox"` och `type="radio"`.
* `.placeholder` (`string`): Den grå hjälptexten när fältet är tomt.
* `.files` (`FileList | null`): Lista med valda filer i en `type="file"`.

```typescript
const emailInput = document.querySelector<HTMLInputElement>("#email");
const godkannBox = document.querySelector<HTMLInputElement>("#terms");

console.log(emailInput?.value);   // T.ex. "anna@exempel.se"
console.log(godkannBox?.checked); // true eller false
```

### 3.3 `<form>` (`HTMLFormElement`)
Används för att hantera och återställa hela formulär.
* `.reset()`: Tömmer alla fält i formuläret och återställer dem till ursprungsvärden.
* `.submit()` / `.requestSubmit()`: Skickar formuläret via kod (`.requestSubmit()` triggar även validering och `submit`-event).
* `.elements` (`HTMLFormControlsCollection`): Samling av alla fält och knappar inuti formuläret.

```typescript
const form = document.querySelector<HTMLFormElement>("#signup-form");
form?.reset(); // Rensar hela formuläret efter att data har sparats
```

### 3.4 `<select>` (`HTMLSelectElement`)
För rullgardinsmenyer (dropdowns).
* `.value` (`string`): `value`-attributet på det `<option>`-alternativ som är valt just nu.
* `.selectedIndex` (`number`): Indexplatsen på valt alternativ (börjar på `0`).
* `.options` (`HTMLOptionsCollection`): Alla `<option>`-taggar inuti menyn.

```typescript
const landSelect = document.querySelector<HTMLSelectElement>("#country");
if (landSelect) {
  console.log("Valt land:", landSelect.value); // T.ex. "SE"
}
```

### 3.5 `<textarea>` (`HTMLTextAreaElement`)
För flerradiga textfält.
* `.value` (`string`): All text som skrivits i rutan.
* `.rows` (`number`): Antal synliga textrader på höjden.
* `.maxLength` (`number`): Maximalt antal tecken som tillåts.

```typescript
const meddelande = document.querySelector<HTMLTextAreaElement>("#message");
if (meddelande) {
  meddelande.maxLength = 250; // Begränsar texten till 250 tecken
}
```

### 3.6 `<a>` (`HTMLAnchorElement`)
För länkar och navigering.
* `.href` (`string`): Webbadressen (URL:en) som länken pekar till.
* `.target` (`string`): Styr var länken öppnas (t.ex. `"_blank"` för ny flik).

```typescript
const lank = document.querySelector<HTMLAnchorElement>("#docs-link");
if (lank) {
  lank.href = "https://typescriptlang.org";
  lank.target = "_blank"; // Öppnas i ny flik
}
```

### 3.7 `<img>` (`HTMLImageElement`)
För att byta ut eller uppdatera bilder dynamiskt.
* `.src` (`string`): Sökvägen till bildfilen.
* `.alt` (`string`): Alternativtexten för skärmläsare och om bilden inte laddas.
* `.width` (`number`): Bildens bredd i pixlar.

```typescript
const avatar = document.querySelector<HTMLImageElement>("#profile-pic");
if (avatar) {
  avatar.src = "/images/ny-profilbild.jpg";
  avatar.alt = "Profilbild på användaren";
}
```

### 3.8 `<div>` / `<span>` (`HTMLDivElement` / `HTMLSpanElement`)
Generella behållare för layout, text och styling. *(Många andra taggar som `<section>`, `<article>` och `<header>` använder bastypen `HTMLElement` med samma egenskaper).*
* `.textContent` (`string | null`): Läser eller ändrar ren text (säkert mot XSS).
* `.innerHTML` (`string`): Läser eller ändrar HTML-taggar inuti elementet.
* `.classList` (`DOMTokenList`): Verktygslåda för CSS-klasser (`.add()`, `.remove()`, `.toggle()`, `.contains()`).

```typescript
const statusRuta = document.querySelector<HTMLDivElement>("#status");
if (statusRuta) {
  statusRuta.textContent = "Sparat!";
  statusRuta.classList.add("success");   // Lägger till CSS-klassen "success"
  statusRuta.classList.toggle("hidden"); // Växlar klassen "hidden" på/av
}
```

---

## 4. Event Listeners (Knappar, Formulär, Inputs)

### Knappar (`MouseEvent`)
```typescript
// Hämtar knappen från DOM:en
const sparaKnapp = document.querySelector<HTMLButtonElement>("#spara");

// '?.' gör att eventlyssnaren bara läggs till om knappen faktiskt finns. 'e' typas som MouseEvent
sparaKnapp?.addEventListener("click", (e: MouseEvent) => {
  // Förhindrar standardbeteende (t.ex. om knappen råkar ligga i ett formulär)
  e.preventDefault();
  // Nu har vi tillgång till musspecifika egenskaper som X- och Y-koordinater
  console.log("Klickade på koordinat:", e.clientX, e.clientY);
});

// Om du bryter ut event-funktionen separat MÅSTE du typa 'e' manuellt:
function hanteraKlick(e: MouseEvent): void {
  console.log("Musknapp:", e.button);
}
sparaKnapp?.addEventListener("click", hanteraKlick);
```

### Formulär (`SubmitEvent`)
```typescript
// Hämtar formuläret
const loginForm = document.querySelector<HTMLFormElement>("#login");

// Lyssnar på 'submit'-händelsen med typen SubmitEvent
loginForm?.addEventListener("submit", (e: SubmitEvent) => {
  // Stoppar webbläsaren från att ladda om sidan vid inskick
  e.preventDefault();

  // Skapar ett FormData-objekt av formuläret för att enkelt läsa ut alla fält
  const formData = new FormData(loginForm);
  // Hämtar värdet från fältet med name="email" och talar om för TS att det är en sträng
  const epost = formData.get("email") as string;
  console.log("Skickad e-post:", epost);
});
```

### Textfält & Inputs (`Event`)
```typescript
// Hämtar sökfältet
const sokInput = document.querySelector<HTMLInputElement>("#sok");

// Lyssnar på varje tangenttryckning i fältet
sokInput?.addEventListener("input", (e: Event) => {
  // e.target är generiskt, så vi måste typa om det till HTMLInputElement för att läsa '.value'
  const target = e.target as HTMLInputElement;
  console.log("Användaren skriver:", target.value);
});
```

### Tangentbord (`KeyboardEvent`)
```typescript
// Lyssnar på tangenttryckningar i hela dokumentet med typen KeyboardEvent
document.addEventListener("keydown", (e: KeyboardEvent) => {
  // 'e.key' ger oss namnet på tangenten som trycktes ner
  if (e.key === "Enter") {
    console.log("Enter trycktes ner!");
  }
});
```

---

## 5. Skapa och ändra element dynamiskt

```typescript
// createElement listar automatiskt ut att 'kort' är av typen HTMLDivElement
const kort = document.createElement("div");
// Lägger till CSS-klasser på det nya elementet
kort.classList.add("card", "active");
// Sätter ren text inuti elementet (säkrare än innerHTML)
kort.textContent = "Nytt innehåll";

// Skapar en knapp (automatiskt typad som HTMLButtonElement)
const nyKnapp = document.createElement("button");
// Sätter knappens typ (TS vet att bara "button", "submit" eller "reset" är giltiga värden)
nyKnapp.type = "button";
// Gör knappen klickbar
nyKnapp.disabled = false;
// Sätter texten på knappen
nyKnapp.innerText = "Klicka här";

// Lägger in kortet sist i <body>
document.body.appendChild(kort);
// Lägger in knappen inuti kortet
kort.appendChild(nyKnapp);
```

---

## 6. Hantera `null` och reservvärden (Type Guards & Operatorer)

```typescript
// Hämtar en div som kan vara null om den saknas i HTML-koden
const box = document.querySelector<HTMLDivElement>(".box");

// 1. Optional chaining (?.): koden körs bara om 'box' inte är null eller undefined
box?.classList.remove("hidden");

// 2. If-check (Type Narrowing): inuti blocket förstår TS att 'box' garanterat finns (inte är null)
if (box) {
  box.style.backgroundColor = "blue";
  box.textContent = "Uppdaterad!";
}

// 3. Optional chaining (?.) + Nullish coalescing (??):
// Hämtar texten ur h1 om den finns, annars används reservvärdet "Unknown title" om resultatet är null/undefined
const heading = document.querySelector("h1");
const title = heading?.textContent ?? "Unknown title";
console.log(title);
```

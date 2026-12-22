# TypeScript Cheatsheet: Funktioner & DOM-hantering

En komplett referensguide för att typa funktioner, hämta element och hantera användarhändelser (events) i TypeScript.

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

## 2. Hämta DOM-element (Type Assertion)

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

## 3. Vanliga DOM-element och egenskaper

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

## 6. Hantera `null` på ett säkert sätt (Type Guards)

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
```

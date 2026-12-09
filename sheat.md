Datatyper = beskriver datatyp vi använder
-String = bokstäver (denna är enbart typescript ej javascript)
-number = numeriskt värde
-boolean = sant eller falskt (true/false) (1=sant 0=false övriga siffror blir sant)
-null = inget värde avsaknat värde
-undefined = oidentifierat värde

- "|" detta tillåter fler olika Datatyper ex: let dueDate: string | null=null kommer returnera null vid console.log(dueDate)
  ex:
  -let taskTitle = "learn typescript"; skapar en sträng <-----------------------------------------------------------------|
  -let spenMinutes = 0; skapar en number |
  -let isCompleted = false; skapar en boolean |
  -let spenMinutes = "0"; skapar en sträng då vi sätter nummer i "" tecken |
  ------------------------------------------------------------------------------------------------------------- |
  let = låda/namn/variabel för att byta värde på vid behov/flexibelt värde |
  ex: let taskTitle = "learn Typescript" ; |
  (let taskTitle; taskTitle = "learnTypescript"; |
  vid detta fall använder vi let "taskTitle:string;" för att inte få "any" på denna variabel) |
  ------------------------------------------------------------------------------------------------------------- |
  const = låda/namn/variabel som används när nånting inte ska ändras värde / konstant värde |
  ------------------------------------------------------------------------------------------------------------- |
  var = låda/namn/variabel tidigare itteration av let/const fungerar som let |
  ------------------------------------------------------------------------------------------------------------- |
  typeof = kolla datatyp / kan användas för att felsöka |
  ex: console.log(typeof taskTitle) kommer returnera string i consolen i detta fall <-------------------------------------|

---

if = om "sant" så kör den koden innanför måsvingar (måste vara sann för att köras)
else = om tidigare är falskt så kör koden innanför måsvingar (om inget stämmer körs denna)
else if = vid kontroll av flera variabler (måste vara sann för att köras)
enbart 1 av dessa kommer att köras

ex: if( spenMinutes > estimatedMinutes){
console.log ("Warning: Estimated time exceeded!");
} om detta är sant kommer den returnera: Warning: Estimated time exceeded!

detta går att sätta tillsammans med else för att kolla om något annat stämmer
ex: else{console.log("There is time remaining");
} vilket om första påstående är falskt kommer den istället returnera:There is time remaining

---

switch = använder case för att bedömma vad den ska köra
har du flera variabler som kan stämma men bryt vid första sanna så är det bättre att använda switch över if och else
använder break för att hoppa ur vid en sann rad
och avslutas av en default om inget stämmer
case = kontrollerar om den är sann
break = hoppar över, glömmer man detta kommer ex: både case 1 och case 2 att returneras vid console.log
default = om inget annat stämmer körs denna

---

Console.log = skriv ut ex: Console.log(taskTitle)
returnerar: "learn Typescript" vid ny tilldelning returnerar "Hej" i detta fall

---

För att förvandla en input som kommer in i text till number kan vi göra följande
ex:
Const input = "60";
const minutes = Number(input)
kommer input att convertera texten 60 till siffran 60 vid console.log(minutes)
Number() = konverterar till number-format
String() = konverterar till string-format
Boolean() = konverterar till Boolean-format
ParseInt() = tolka första heltal
parseFloat() = tolka ett decimaltal

---

NaN = Not a number
ex:
-console.log(number(42px)) kommer returnera NaN
-console.log(parseInt(42px)) kommer returnera 42 då parseInt letar efter första heltal
-const input = "hello" console.log(number(input)) kommer returnera NaN då "hello" inte kan konverteras till number

---

enkla, dubbla eller backticks: '',"",``
enkla och dubbla funkar likadant behöver använda \n för att bryta rad
backticks kan korta ner rader med ${} för att skriva in din variabel för att inte hålla på med

- för att få in dina värder
  ex: console.log(`task: ${taskTitle}`) hade tidigare sett ut som följande: console.log("task:" + taskTitle)
  ex:
  const estimatedMinutes = 60;
  const spenMinutes = 20;
  console.log(`Remaining time: ${estimatedMinutes - spenMinutes} minutes`)
  detta kommer returnera remaining time: 40 minutes
  pros: lättare att läsa, kan bryta rad utan att använda \n genom att bara byta rad

---

arytmetiska xxxx :
addition = +,
Subtraktion = -,
multiplikation = \*,
division = /,
remainer/rest = %, ex: 10%3 blir 1 då 3 får platts 3ggr i 10 och 1 blir över rest = det som blir över i division
bra användningsområde: %2 för att kolla om det är jämnt eller udda, udda kommer returnera 1 jämnt returnerar 0
potens = **, upphöjt med (2**3 = 8)

---

att omvandla en variabel går att göra med +=, -=, /=, \*=
ex:
let spenMinutes=20
spenMinutes = spenMinutes + 10 | kan skrivas som spenMinutes += 10 för att returnera samma
console.log(spenMinutes) returnerar 30
går även att använda spenMinutes++ vilket betyder: spenMinutes = spenMinutes + 1
-- funkar också för att tag bort 1

## Math.round() = gå till närmaste heltal användbart med %

liknande / bra att komma ihåg saker:
5===5 kommer ge värdet true (denna gemför typen också)
5==5 kommer också ge värdet true
ex:
5=="5" kommer ge värdet true
5==="5" kommer ge värdet false

! vänder
ex: 5!==3 kommer ge true då 5 inte är lika med 3 efter vändning

<=/>= mindre än/mer än eller lika med
användningsområde
ex: const isOverTime = spenMinutes > estimatedMinutes; true

&& = och båda måste vara sanna för att returnera sant annars returnerar den falskt
ex: const needsAttention = hasHighprio && isOverTime returnerar sant om båda är sanna

? kolla om vilket alternativ är sant (likt en if sats men snyggare och bättre) går att köra kod vid sann/falsk istället
för att returnera text
ex: const isCompleted = true;
const status = isCompleted ? "Completed" : "Not completed";
kommer i detta fall returnera: Completed då den är sann hade den varit falsk hade den returnera: Not completed

---

Console kommands:
node --version / node -v | Printar den installerade Node.js versionen
npm --version / npm -v | Printar den installerade npm versionen
npm init -y | skapar ett startpaket med package.json
npm install --save-dev typescript | installerar Typescript med dev dependency för detta projekt
npm install /npm i | installs the package listed in the project manifest/lock file.
npm tsc --init | runs the local Typescript compiler to create a starter tsconfig.json
npm run build | runs the build script in package.json

---

---

## string interpolation, template literals, ternary operator nämdes (kolla upp senare)

## case sensitive! Stora och små bokstäver är viktigt

## initiering/skapa = uppstart ex: let taskTitle = "learn Typescript" tilldela nytt värde ex: taskTitle = "Hej"

## nyckel ord får ej användas för namn ex:console, finns fler

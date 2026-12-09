# React vs Vue comparison:


## Components:

### How React components are created ?

* Les composants React sont créés à l'aide d'un fichier JSX (.jsx) qui commence par une instruction d'importation permettant d'ajouter des icônes, des props ou d'autres composants.

* Sous ces importations, on trouve une section contenant une fonction JavaScript dont le nom du composant qui commence par une majuscule, suivie de la logique, des fonctions, les hooks et un return qui retournera le jsx, les balises, les boutons, les styles en Tailwindcss du composant nécessaires à la création du composant.

* À la fin, on trouve une section permettant d'exporter le composant avec export default.

#### Exemple :

* Header.jsx

```
import { BrainCircuit } from "lucide-react";

import Brand from "../ui/Brand.jsx";
import Button from "../ui/Button.jsx";

function Header() {
  return (
      <header className="top-0 left-0 fixed z-50 bg-slate-950/80 w-full backdrop-blur border-b border-slate-900">
        <div className="max-w-6xl mx-auto h-14 px-6 flex justify-between items-center">
          <Brand href="#top" />

            <nav className="flex flex-row justify-center items-center text-xs text-slate-500 gap-8">
              <ul className="hidden md:flex flex-row justify-center items-center gap-8">
                <li><a href="#about-section" className="hover:text-slate-50">About</a></li>
                <li><a href="#features-section" className="hover:text-slate-50">Features</a></li>
                <li><a href="#insights-section" className="hover:text-slate-50">Insights</a></li>
                <li><a href="#contact-section" className="hover:text-slate-50">Contact</a></li>
              </ul>
              
              <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
                Enroll now
              </Button>
            </nav>


        </div>
      </header>
  );
}

export default Header;
```

### How Vue components are created ?

* Les composants Vue sont créés à l'aide d'un fichier VUE (.vue) qui se découpe en trois parties, une partie script où dedans on va écrire les importations, la logique, les fonctions, les Composition API.

* Puis on a la deuxième partie, le template où on écrit le HTML avec la syntaxe Vue, les balises, les boutons, et le style du composant.

* Il y a une troisième partie de style mais elle est optionnelle.

#### Exemple :

* TheHeader.vue

```
<script setup>
import BaseBrand from "@/components/ui/BaseBrand.vue";
import BaseButton from "@/components/ui/BaseButton.vue";
</script>

<template>
  <header class="top-0 left-0 fixed z-50 bg-slate-950/80 w-full backdrop-blur border-b border-slate-900">
    <div class="max-w-6xl mx-auto h-14 px-6 flex justify-between items-center">
      <BaseBrand href="#top" />

      <nav class="flex flex-row justify-center items-center text-xs text-slate-500 gap-8">
        <ul class="hidden md:flex flex-row justify-center items-center gap-8">
          <li><a href="#about-section" class="hover:text-slate-50">About</a></li>
          <li><a href="#features-section" class="hover:text-slate-50">Features</a></li>
          <li><a href="#insights-section" class="hover:text-slate-50">Insights</a></li>
          <li><a href="#contact-section" class="hover:text-slate-50">Contact</a></li>
        </ul>

        <BaseButton href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
          Enroll now
        </BaseButton>
      </nav>
    </div>
  </header>
</template>

```

### Similarities between both approaches.

* Les similarités entre les deux approches, on a une partie d'importation et une partie où on créer le composant, React dans la function du composant et dans Vue dans le template.

#### Exemple : 

* Header.jsx : 
```
function Header() {
  return (
    {/* Tout le JSX est écrit ici */}
  );
}
```
* TheHeader.vue :

```
<template>
 <!-- Tout le HTML est écrit ici -->
</template>
```

### Differences between both approaches.

* Les différences entre les deux approches sont que la structure de fichier n'est pas construite pareil dans React on écrit la logique, les hooks et les fonctions dans la function du composant avant le return alors que dans Vue on l'écrit dans le script.

* L'autre différence c'est que Vue n'a pas besoin d'écrire à la fin du fichier l'export du composant, c'est le nom du fichier qui fera office d'import et export des données du composant dans Vue et les noms en deux mots obligatoires en Vue (TheHeader).

#### Exemple : 

* Header.jsx : 
```
function Header() {
  {/* Toute la logique est écrite ici */}
  return (
  );
}
```
* TheHeader.vue :

```
<script setup>
 <!-- Toute la logique est écrite ici -->>
</script>
```
---

## Templates:

### JSX templates.

* C'est du JavaScript qui ressemble à du HTML écrit dans le return.
Les variables sont écrites dans des accolades simples : **{classTitle}**.
Les attributs dynamiques sont écrits avec des accolades aussi : **href={link}** et le style est écrit avec l'attribut **className** et pas **class**.
Les boucles et les conditions sont en JavaScript pur : ternaire, **&&**, **.map()**. 
En JSX on ne peut mettre qu'un seul élément racine, d'où le fragment vide : **<> </>**. ex : App.jsx :
```
function App() {
  return (
    <>      <---------
    <Header />
     
    <main>
      <Hero />
      <About />
      <Features />
      <Insights />
      <Contact />
    </main>
    
    <Footer />
    </>      <---------
  );
}
```

### Vue templates.

* Le template Vue est du vrai HTML dans un bloc template.
Les variables sont écrites dans des moustaches : **{{ title }}**.
Les attributs dynamiques sont écrits avec deux-points : **:href="link"** et le style est écrit avec l'attribut normal **class**.
Les directives pour la logique sont remplacées par **v-if**, **v-else**, **v-for**, **v-model**, **@submit**.
Dans Vue on peut mettre plusieurs éléments racine, ex : App.vue :
```
<template>
  <TheHeader />

  <main>
    <HeroSection />
    <AboutSection />
    <FeaturesSection />
    <InsightsSection />
    <ContactSection />
  </main>

  <TheFooter />
</template>
```
### Advantages and disadvantages of each approach.

#### React :

* Les avantages de React tout est en JavaScript, pas besoin d'apprendre et assimiler une nouvelle syntaxe.
La logique et l'affichage sont dans le même endroit c'est mieux découpé.

* Les inconvénients de React est moins lisible quand il y a beaucoup de conditions imbriquées et un seul élément racine.

#### Vue :

* Les avantages de Vue est très proche du HTML, facile à lire.
Avec v-if, v-for, v-model rendent le code plus court, on peut avoir plusieurs éléments racine.

* Les inconvénients de Vue on doit apprendre des directives et une syntaxe propre à Vue ( :, @, v- etc), et il y a moins de liberté que du JavaScript pur pour une logique complexe, on ne peut pas utiliser de if classique, pas de const, pas de boucle for écrite à la main.
On doit systématiquement passer par un v-if, v-for etc ou faire une fonction dans un computed dans le script.

---
## Props:

### React props.

* Les props en React sont des données que le parent donne à l'enfant dans un sens unique.
L'enfant reçoit les données en paramètres de sa fonction, ex :
```
function Button({ children, href, variant = "primary" }) 
```
Il n'y a pas de typage dans React à par avec TypeScript.
**children** contient ce qui est écrit dans la balise dans le composant parent. (ex: \<Button>Enroll now\</Button>)

#### Exemple :
```
function Button({ children, href, variant = "primary" }) {
  let classStyle = "px-4 py-2 font-semibold rounded-md text-violet-50 transition";

  if (variant === "primary") {
    classStyle += " bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40";
  }

    if (variant === "secondary") {
    classStyle += " border border-slate-800 bg-slate-950 hover:bg-slate-900 shadow-lg shadow-slate-950/40";
  }

  return (
    <a className={classStyle} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default Button;
 
```

### Vue props.

* Même chose que React pour les props, parent/enfant.
Dans Vue on déclare le props avec **defineProps**, dans le script setup.
ex : 

```
const props = defineProps({
  href: String,
  variant: { type: String, default: "primary" },
});
```
Et l'équivalent de children dans Vue c'est slot (<slot />) utilisé dans template du même fichier.

#### Exemple :
```
<script setup>
import { computed } from "vue";

const props = defineProps({
  href: String,
  variant: { type: String, default: "primary" },
});

const classStyle = computed(() => {
  let classes = "px-4 py-2 font-semibold rounded-md text-violet-50 transition";

  if (props.variant === "primary") {
    classes += " bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40";
  }

  if (props.variant === "secondary") {
    classes += " border border-slate-800 bg-slate-950 hover:bg-slate-900 shadow-lg shadow-slate-950/40";
  }

  return classes;
});
</script>

<template>
 <a :class="classStyle" :href="href" target="_blank" rel="noopener noreferrer">
  <slot />
 </a>
</template>

```

### Similarities and differences ?

* Ce qui est similaire entre les deux, le flux du parent, enfant à sens unique et les valeurs par defaut existent dans les deux.

* Ce qui est différents les paramètres de fonction pour React et paramètre dans defineProps dans Vue et typage intégré dans Vue et pas dans React.
Et **children** dans React qu'on retrouve avec **slot** dans Vue.

---
## State management:

### React state management.

* Dans React l'état est géré avec le hook useState pour changer les données et ré-afficher.
On ne modifie pas la variable mais on utilise le setter, qui déclenche le nouveau rendu.

#### Exemple :
```
import { useState, useEffect } from "react";

function Insights() {
  const [ insights, setInsights ] = useState([]);   <-------- valeur de départ vide
  const [error, setError ] = useState("");      <-------- valeur de départ vide

  useEffect(function (){
    async function loadInsights() {
      try {
        const dataInsights = await getInsights();
        setInsights(dataInsights);     <-------- on appelle le setter
      } catch (catchError) {
        setError("Can't load insights.");
        console.error(catchError);
      }
    }
    loadInsights();
  }, []);

  return(
  );
}

```
### Vue reactive state.

* Dans Vue l'état est géré avec ref() comme dans React est utilisé pour changer les données et les ré-afficher.
Pour modifier la valeur on utilise **.value** dans le script et dans le template pas de **value**, Vue le déballe normalement.

#### Exemple :
```
<script setup>
import { ref, onMounted } from "vue";
import SectionBadge from "@/components/ui/SectionBadge.vue";
import SectionTitle from "@/components/ui/SectionTitle.vue";
import InsightCard from "@/components/cards/InsightCard.vue";
import getInsights from "@/services/insightsService.js";

const insights = ref([]);    <-------- valeur de départ vide
const error = ref("");       <-------- valeur de départ vide

async function loadInsights() {
  try {
    const dataInsights = await getInsights();
    insights.value = dataInsights;    <-------- on modifie la valeur
  } catch (catchError) {
    error.value = "Can't load insights.";
    console.error(catchError);
  }
}

onMounted(loadInsights);
</script>

```
### Similarities and differences ?

* La similarités entre React et Vue les deux gardent un état dans chaque composant, quand l'état change, l'affichage se met à jour tout seul.
Puis il y a la même logique à l'initialisation de l'état, une liste vide au départ.

* La différence entre les deux c'est la façon de comment on modifie la valeur, l'un avec le **setter** et l'autre avec **.value**.

---
## Lifecycle:

### React lifecycle logic.
### Vue lifecycle logic.
### Similarities and differences ?

## Conditional rendering:

### React conditional rendering.
### Vue conditional rendering.
### Similarities and differences ?

## Dynamic rendering:

### React dynamic rendering.
### Vue dynamic rendering.
### Similarities and differences ?

## Forms:

### React form management.
### Vue form management.
### Similarities and differences ?

## Events:

### React event handling.
### Vue event handling.
### Similarities and differences ?

## Project organization:

### React project structure.
### Vue project structure.
### Similarities and differences ?

## AI-assisted migration:

### What AI tools were used ?
### What worked well ?
### What required manual corrections ?
### Lessons learned during the migration process ?

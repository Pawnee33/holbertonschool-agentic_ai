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

* Dans React on utilise useEffect pour exécuter du code au montage, à la mise à jour et au démontage d'un composant.
Pour pouvoir déterminer quand useEffect s'exécute on utilise le tableau de dépendances, **[]** pour dire exécute-toi une seule fois au montage et **[x]** pour dire à chaque changement de la valeur.

#### Exemple :
```
import { useState, useEffect } from "react";

function Insights() {
  const [ insights, setInsights ] = useState([]);   
  const [error, setError ] = useState("");

  useEffect(function (){
    async function loadInsights() {
      try {
        const dataInsights = await getInsights();
        setInsights(dataInsights);
      } catch (catchError) {
        setError("Can't load insights.");
        console.error(catchError);
      }
    }
    loadInsights();     <-------- chargement des données au montage
  }, []);

  return(
  );
}

```

### Vue lifecycle logic.

* Dans Vue, pour le cycle de vie d'un composant, on utilise **onMounted** pour le montage, **onUpdated** pour la mise à jour et **onUnmounted** pour le démontage.

#### Exemple :
```
<script setup>
import { ref, onMounted } from "vue";
import SectionBadge from "@/components/ui/SectionBadge.vue";
import SectionTitle from "@/components/ui/SectionTitle.vue";
import InsightCard from "@/components/cards/InsightCard.vue";
import getInsights from "@/services/insightsService.js";

const insights = ref([]);
const error = ref("");

async function loadInsights() {
  try {
    const dataInsights = await getInsights();
    insights.value = dataInsights;
  } catch (catchError) {
    error.value = "Can't load insights.";
    console.error(catchError);
  }
}

onMounted(loadInsights);    <-------- chargement des données au montage
</script>

```

### Similarities and differences ?

* Les similarités de React et Vue dans le lifecycle logic, c'est qu'ils ont tous les deux besoins d'exécuter du code au montage, à la mise à jour et nettoyer au démontage.

* Les différences entre React et Vue un seul hook qui utilise une dépendance pour React et plusieurs lifecycle hooks pour Vue.

---
## Conditional rendering:

### React conditional rendering.

* Dans React pour afficher un élément selon une condition, on utilise du JavaScript, **condition && <élément>**.
Reac utilise aussi des ternaire **conditon ? A : B** pour choisir entre deux affichages, si la condition est vrai alors fait A sinon B.
Sinon par deux condition opposées, pour afficher soit un élément soit un autre élément, **{error && ...}** **{!error && insights.map(...)}**.

#### Exemple :
```
function SectionTitle({ children, highlight, size = "default" }) {
  let classTitle = "max-w-4xl text-slate-50 font-black tracking-tight leading-none";

  if (size === "default") {
    classTitle += " text-4xl md:text-5xl";
  }

  if (size === "large") {
    classTitle += " text-5xl md:text-7xl";
  }

  return (
    <h2 className={classTitle}>
      {children}

    {highlight && (      <-------- si highlight existe affiche span
      <span className="block text-violet-300">
        {highlight}
      </span>
    )}
    </h2>
  );
}

export default SectionTitle;

```
### Vue conditional rendering.

* Dans Vue on va utiliser des directives, v-if, v-else-if, v-else et v-show pour afficher selon une condition.

#### Exemple :
```
<script setup>
import { computed } from "vue";

const props = defineProps({
  highlight: String,
  size: { type: String, default: "default" },
});

const classTitle = computed(() => {
  let classes = "max-w-4xl text-slate-50 font-black tracking-tight leading-none";

  if (props.size === "default") {
    classes += " text-4xl md:text-5xl";
  }

  if (props.size === "large") {
    classes += " text-5xl md:text-7xl";
  }

  return classes;
});
</script>

<template>
  <h2 :class="classTitle">
    <slot />

    <span v-if="highlight" class="block text-violet-300">    <-------- si highlight existe affiche span
      {{ highlight }}
    </span>
  </h2>
</template>


```
### Similarities and differences ?

* Les similarités entre les deux même logique de condition, l'élément est retirer du DOM si la condition est fausse ou caché avec v-show.

* Les différences entre les deux React n'a pas d'équivalent avec v-show.

---
## Dynamic rendering:

### React dynamic rendering.

* En React pour avoir un rendu dynamique, on utilise pour les listes **.map** et **key** dans le JSX.
Une classe dynamique change selon une valeur, **classStyle** ou **variant**.
Les composants dynamiques on met le composant dans une variable avec une majuscule, ex : **function FeatureCard({ icon: Icon, title, description })**.

#### Exemple :
```
import SectionBadge from "../ui/SectionBadge.jsx";
import SectionTitle from "../ui/SectionTitle.jsx";
import FeatureCard from "../cards/FeatureCard.jsx";
import features from "../../data/features.js";

function Features() {
  return (
    <section id="features-section" className="scroll-mt-24 relative pb-24 flex flex-col justify-center items-center bg-black overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
        <SectionBadge>Features</SectionBadge>

        <SectionTitle highlight="With powerful AI agents">
          Everything you need to build
        </SectionTitle>

        <div className="w-full mx-auto mt-12 grid md:grid-cols-3 gap-8">
          {features.map(function (feature) {    <------ ici le .map pour parcourir le tableau et le transforme
            return (
              <FeatureCard key={feature.title} icon={feature.icon} title={feature.title} description={feature.description} />    <------ ici le key pour qu'il donne un identifiant unique à chaque élément de la liste.
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;

```

### Vue dynamic rendering.

* Dans Vue, on utilisera pour les listes la directive v-for avec :key, ex : **<FeatureCard v-for="feature in features" :key="feature.title"**.
Pour les composants dynamiques on utilisera <component :is="" />, ex : **<component :is="icon" class="w-5 h-5" />**.
Pour les classes dynamique, on utilisera les :class avec une chaîne , un objet ou un computed. 

#### Exemple :
```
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
```
### Similarities and differences ?

* Les similarités entre les deux, ils ont la même idée, c'est les données qui font l'affichage, et key est dans les deux.

* Les différences entre les deux, sont la syntaxe .map() et variable composant pour React et directive et balise special component :is pour Vue.

---
## Forms:

### React form management.

* Pour récupérer ce que l'utilisateur tape, valider les champs et gérer l'envoi sans recharger la page, React utilise des composants contrôlés, avec l'état formaData créé par useState.
Avec **value** affiche l'état dans le champ, et **onChange** enregistre ce que l'utilisateur tape dans l'état.
À l'envoi, **onSubmit** appelle **handleSubmit**, qui grâce à event.preventDefault() empêche le navigateur de recharger la page.
La validation des champs est recalculée à chaque rendu.
Et les champs sont réinitialisés avec **setFormaData({ name: "", email: "", message: "" })**.

#### Exemple :
```
function Contact() {
  const [ formaData, setFormaData ] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [ sendingMessage, setSendingMessage ] = useState(false);
  const [ submitMessage, setSubmitMessage ] = useState("Please fill all required fields.");

  function handleChange(event) {
    setFormaData(function (prevvalue) {
      return {
        ...prevvalue,
        [event.target.name]: event.target.value
      };
    });

    setSubmitMessage("Please fill all required fields.");
  }

  async function handleSubmit(event) {
    event.preventDefault();     <------ empêche le navigateur de recharger la page
    if (!valid) {
      return;
    }

    setSendingMessage(true);
    setSubmitMessage("Sending message ...");
    await new Promise(function (resolve) {
      setTimeout(resolve, 1500);
    });

    setSendingMessage(false);
    setSubmitMessage("Your message has been sent successfully.");
    setFormaData({ name: "", email: "", message: "" });

    setTimeout(function () {
      setSubmitMessage("Please fill all required fields.");
    }, 8500);
  }

  function nameValid() {
    return formaData.name.trim().length >=2;
  }

  function emailValid() {
    return formaData.email.includes("@") && formaData.email.includes(".");
  }

  function messageValid() {
    return formaData.message.trim().length >=10;
  }

  const valid = nameValid() && emailValid() && messageValid();

  function formField(fieldValid) {
    let fieldStyle= "px-4 py-2 text-sm text-slate-50 rounded-md border border-slate-800 bg-black shadow-xl shadow-slate-950/40 placeholder:text-slate-500 focus:outline-none transition";

    if (fieldValid) {
      fieldStyle += " focus:border-violet-500";
    } else {
      fieldStyle += " focus:border-red-500";
    }
    return fieldStyle;
  }

  function textSubmitButton() {
    if (sendingMessage) {
      return "Sending...";
    }
    return "Send message";
  }

  function submitButton() {
    let submitButtonStyle = "w-full px-4 py-2 font-semibold text-slate-50 rounded-md shadow-lg shadow-violet-500/40 transition";

    if (valid && !sendingMessage) {
      submitButtonStyle += " bg-violet-500 hover:bg-violet-600 cursor-pointer";
    } else {
      submitButtonStyle += " bg-violet-500 opacity-60 cursor-not-allowed";
    }

    return submitButtonStyle;
  }
return (
  <form className="w-full max-w-2xl mt-8 p-8 flex flex-col justify-center items-center gap-8 text-start rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur shadow-2xl shadow-slate-950/40" onSubmit={handleSubmit}>
          <div className="w-full flex flex-col gap-2">
            <label className="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold" htmlFor="name">
              <User className="w-4 h-4 text-violet-500" /> Full name
            </label>

            <input
              id="name"
              className={formField(nameValid())}
              name="name"
              type="text"
              placeholder="Your full name..."
              value={formaData.name}   <---------- Affiche l'état
              onChange={handleChange}  <---------- enregistre ce que l'utilisateur tape
              autoComplete="off"
              required
            />
          </div>

          <div className="w-full flex flex-col gap-2">
            <label className="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold" htmlFor="email">
              <AtSign className="w-4 h-4 text-violet-500" /> Email
            </label>

            <input
              id="email"
              className={formField(emailValid())}
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formaData.email}
              onChange={handleChange}
              autoComplete="off"
              required
            />
          </div>

          <div className="w-full flex flex-col gap-2">
            <label className="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold" htmlFor="message">
              <Mail className="w-4 h-4 text-violet-500" /> Message
            </label>

            <textarea
              id="message"
              className={`${formField(messageValid())} min-h-32 resize-none`}
              name="message"
              placeholder="Tell us about your project or learning goals!"
              value={formaData.message}
              onChange={handleChange}
              autoComplete="off"
              required
            ></textarea>
          </div>

          <button className={submitButton()} type="submit" disabled={!valid || sendingMessage}>
            {textSubmitButton()}
          </button>

          <p className="min-h-5 text-sm text-slate-500 transition">{submitMessage}</p>
        </form>
  );
}
```

### Vue form management.

* Pour récupérer ce que l'utilisateur tape, valider les champs et gérer l'envoi sans recharger la page, Vue utilise la directive v-model sur chaque champ, reliée à l'état réactif du formulaire (créé avec ref ou reactive).
v-model affiche l'état dans le champ et enregistre ce que l'utilisateur tape dans l'état, les deux en même temps.
À l'envoi, @submit.prevent appelle handleSubmit : le modificateur .prevent empêche le navigateur de recharger la page, sans écrire event.preventDefault().
La validation des champs est un computed (valid), recalculé seulement quand un champ change.
Et les champs sont réinitialisés en remettant directement les valeurs à vide, sans setter.

#### Exemple :
```
<script setup>
import { ref, computed } from "vue";
const formData = ref({
  name: "",
  email: "",
  message: ""
});

const sendingMessage = ref(false);
const submitMessage = ref("Please fill all required fields.");

function handleChange() {
  submitMessage.value = "Please fill all required fields.";   
}

function nameValid() {
  return formData.value.name.trim().length >= 2;
}

function emailValid() {
  return formData.value.email.includes("@") && formData.value.email.includes(".");
}

function messageValid() {
  return formData.value.message.trim().length >= 10;
}

const valid = computed(() => {
  return nameValid() && emailValid() && messageValid();
});

async function handleSubmit() {
  if (!valid.value) {
    return;
  }

  sendingMessage.value = true;
  submitMessage.value = "Sending message ...";
  await new Promise(function (resolve) {
    setTimeout(resolve, 1500);
  });

  sendingMessage.value = false;
  submitMessage.value = "Your message has been sent successfully.";
  formData.value = { name: "", email: "", message: "" };

  setTimeout(function () {
    submitMessage.value = "Please fill all required fields.";
  }, 8500);
}

function formField(fieldValid) {
  let fieldStyle = "px-4 py-2 text-sm text-slate-50 rounded-md border border-slate-800 bg-black shadow-xl shadow-slate-950/40 placeholder:text-slate-500 focus:outline-none transition";

  if (fieldValid) {
    fieldStyle += " focus:border-violet-500";
  } else {
    fieldStyle += " focus:border-red-500";
  }

  return fieldStyle;
}

const textSubmitButton = computed(() => {
  if (sendingMessage.value) {
    return "Sending...";
  }

  return "Send message";
});

const submitButton = computed(() => {
  let submitButtonStyle = "w-full px-4 py-2 font-semibold text-slate-50 rounded-md shadow-lg shadow-violet-500/40 transition";

  if (valid.value && !sendingMessage.value) {
    submitButtonStyle += " bg-violet-500 hover:bg-violet-600 cursor-pointer";
  } else {
    submitButtonStyle += " bg-violet-500 opacity-60 cursor-not-allowed";
  }

  return submitButtonStyle;
});
</script>
<template>
      <form
        class="w-full max-w-2xl mt-8 p-8 flex flex-col justify-center items-center gap-8 text-start rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur shadow-2xl shadow-slate-950/40"
        @submit.prevent="handleSubmit">           <------ empêche le navigateur de recharger la page
        <div class="w-full flex flex-col gap-2">
          <label class="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold" for="name">
            <User class="w-4 h-4 text-violet-500" /> Full name
          </label>

          <input id="name" :class="formField(nameValid())" name="name" type="text" placeholder="Your full name..."
            v-model="formData.name" @input="handleChange" autocomplete="off" required />
        </div>

        <div class="w-full flex flex-col gap-2">
          <label class="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold" for="email">
            <AtSign class="w-4 h-4 text-violet-500" /> Email
          </label>

          <input id="email" :class="formField(emailValid())" name="email" type="email" placeholder="you@example.com"
            v-model="formData.email" @input="handleChange" autocomplete="off" required />
        </div>

        <div class="w-full flex flex-col gap-2">
          <label class="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold" for="message">
            <Mail class="w-4 h-4 text-violet-500" /> Message
          </label>

          <textarea id="message" :class="formField(messageValid())" class="min-h-32 resize-none" name="message"
            placeholder="Tell us about your project or learning goals!" v-model="formData.message"
            @input="handleChange" autocomplete="off" required></textarea>
        </div>

        <button :class="submitButton" type="submit" :disabled="!valid || sendingMessage">
          {{ textSubmitButton }}
        </button>

        <p class="min-h-5 text-sm text-slate-500 transition">{{ submitMessage }}</p>
      </form>
</template>

```

### Similarities and differences ?

* Les similarités entre les deux, ils ont la même logique (état du formulaire, validation, envoi bloqué si invalide, message de statut), même async avec le faux délai d'envoi.

* Les différences entre les deux, React demande value + onChange + setter, et Vue fait tout avec v-model. En React preventDefault() contre .prevent en Vue. Fonctions de validation contre computed en cache. Vue a moins de code, React est plus explicite.

---
## Events:

### React event handling.

* Dans React, on écoute un événement avec un attribut comme onClick, onChange ou onSubmit, auquel on passe une fonction entre accolades.
Dans le formulaire de Contact, onChange={handleChange} est appelé à chaque frappe, et onSubmit={handleSubmit} à l'envoi.
La fonction reçoit l'objet event, qui donne accès au champ avec event.target, et permet d'empêcher le comportement par défaut avec event.preventDefault().

### Vue event handling.

* Dans Vue, on écoute un événement avec la directive v-on, le plus souvent écrite en raccourci @, comme @click ou @submit, à laquelle on passe le nom d'une fonction entre guillemets.
Dans ContactSection, @submit.prevent="handleSubmit" est appelé à l'envoi.
Les modificateurs comme .prevent ou .stop remplacent event.preventDefault() et event.stopPropagation() directement dans le template.

### Similarities and differences ?

* Les similarités entre les deux, React et Vue relient tous les deux un événement du navigateur à une fonction du composant, qui reçoit l'objet event, et les données remontent de l'enfant vers le parent par un événement.

* Les différences entre les deux, React utilise des attributs JavaScript (onClick={...}), alors que Vue utilise des directives (@click="..."). Vue a des modificateurs (.prevent) qui évitent d'écrire preventDefault().

## Project organization:

### React project structure.

* Dans React, le projet créé avec Vite place le code dans src/, avec main.jsx qui monte l'application et App.jsx qui assemble les sections.
Les composants sont des fichiers .jsx rangés par rôle dans src/components/ : ui/ pour les petits éléments réutilisables (Button, Brand), layout/ pour Header et Footer, cards/ pour les cartes et sections/ pour les blocs de la page (Hero, About, Contact).
Les données sont dans src/data/ et le chargement dans src/services/ (insightsService.js).
Les composants ont un nom d'un seul mot avec une majuscule, ce qui suffit car le JSX est sensible à la casse.

### Vue project structure.

* Dans Vue, le projet créé avec create-vue garde la même logique, avec main.js qui monte l'application et App.vue qui assemble les sections.
Les composants sont des fichiers .vue (Single File Components) rangés dans les mêmes dossiers : ui/, layout/, cards/ et sections/, et data/ et services/ sont repris tels quels.
Les imports utilisent l'alias @/ qui pointe vers src/ (par exemple @/components/ui/BaseButton.vue).
Les composants ont un nom en deux mots, sauf App, pour éviter les conflits avec les balises HTML : ui/ prend le préfixe Base (BaseButton, BaseBrand), layout/ le préfixe The (TheHeader, TheFooter) et sections/ le suffixe Section (HeroSection).

### Similarities and differences ?

* Les similarités entre les deux, les deux projets utilisent Vite, la même arborescence par rôle (ui, layout, cards, sections, data, services), et un point d'entrée qui monte un composant racine App.

* Les différences entre les deux, React utilise des fichiers .jsx et des noms d'un seul mot, alors que Vue utilise des fichiers .vue, l'alias @/ et des noms en deux mots imposés par son guide de style et ESLint.

---
## AI-assisted migration:

### What AI tools were used ?

* J'ai utilisé Claude comme coach pendant toute la migration, il m'expliquait les notions de Vue, me donnait des indices étape par étape et relisait mon code, mais c'est moi qui ai écrit chaque composant.

### What worked well ?

* La conversion des notions simples s'est bien passée grâce aux explications, {variable} devient {{ variable }}, className devient class, children devient slot, et .map() devient v-for.
Garder la même arborescence et reprendre data/ et services/ tels quels a rendu la migration rapide, composant par composant.
Comparer chaque fichier React avec sa version Vue m'a aidé à comprendre les deux frameworks à la fois.

### What required manual corrections ?

* Les imports d'icônes, lucide-react a dû être remplacé par lucide-vue-next, y compris dans data/features.js.
Les noms des composants, ESLint imposait des noms en deux mots, donc j'ai renommé Button en BaseButton, Header en TheHeader, et les sections avec le suffixe Section.
Les restes de JSX dans les templates (className, accolades simples) et le style du code (indentation à 2 espaces, guillemets doubles, points-virgules) ont dû être corrigés à la main.
La configuration, réglages de vite.config.js (port, base "./"), ESLint, et le déploiement avec gh-pages.

### Lessons learned during the migration process ?

* L'IA est plus utile pour expliquer et relire que pour écrire à ma place, en tapant le code moi-même, j'ai vraiment compris les différences.
Il faut toujours vérifier ce que propose l'IA avec la documentation officielle et l'éditeur (ESLint, extension Vue - Official).
Migrer petit à petit, en affichant chaque composant dans App.vue avant de passer au suivant, permet de repérer les erreurs tout de suite.

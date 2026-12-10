<script>
  import Brand from "../ui/Brand.svelte";
  import SocialLink from "../ui/SocialLink.svelte";

  const year = new Date().getFullYear();
</script>

<footer class="bg-black px-6">
  <div class="max-w-6xl mx-auto pt-24 pb-12 grid md:grid-cols-5 gap-8">
    <div
      class="md:col-span-2 flex flex-col justify-start items-start gap-4"
    >
      <Brand href="#top" />

      <p class="text-xs text-slate-500">
        Explore the future of development with Agentic AI.
      </p>

      <div class="flex flex-row justify-start items-center gap-2">
        <SocialLink
          href="https://www.instagram.com/holbertonfrance/"
          label="Instagram"
          iconName="bi bi-instagram"
        />
        <SocialLink
          href="https://www.tiktok.com/@holbertonfrance"
          label="TikTok"
          iconName="bi bi-tiktok"
        />
        <SocialLink
          href="https://x.com/HolbertonFRA"
          label="X"
          iconName="bi bi-twitter-x"
        />
        <SocialLink
          href="https://www.youtube.com/@HolbertonFrance"
          label="YouTube"
          iconName="bi bi-youtube"
        />
      </div>
    </div>

    <div>
      <h3 class="mb-4 text-sm font-bold">Navigation</h3>
      <ul
        class="flex flex-col justify-start items-start text-xs text-slate-500 gap-2"
      >
        <li>
          <a href="#hero-section" class="hover:text-slate-50">Hero</a>
        </li>
        <li>
          <a href="#about-section" class="hover:text-slate-50">About</a>
        </li>
        <li>
          <a href="#features-section" class="hover:text-slate-50">
            Features
          </a>
        </li>
        <li>
          <a href="#insights-section" class="hover:text-slate-50">
            Insights
          </a>
        </li>
        <li>
          <a href="#contact-section" class="hover:text-slate-50">Contact</a>
        </li>
      </ul>
    </div>

    <div>
      <h3 class="mb-4 text-sm font-bold">Holberton School</h3>

      <ul
        class="flex flex-col justify-start items-start text-xs text-slate-500 gap-2"
      >
        <li>
          <a
            href="https://www.holbertonschool.fr/"
            class="hover:text-slate-50"
            target="_blank"
            rel="noopener noreferrer"
          >
            About
          </a>
        </li>
        <li>
          <a
            href="https://www.holbertonschool.fr/methodologie"
            class="hover:text-slate-50"
            target="_blank"
            rel="noopener noreferrer"
          >
            Methodology
          </a>
        </li>
        <li>
          <a
            href="https://www.holbertonschool.fr/a-propos"
            class="hover:text-slate-50"
            target="_blank"
            rel="noopener noreferrer"
          >
            Story
          </a>
        </li>
        <li>
          <a
            href="https://www.holbertonschool.fr/"
            class="hover:text-slate-50"
            target="_blank"
            rel="noopener noreferrer"
          >
            Agenda
          </a>
        </li>
      </ul>
    </div>

    <div>
      <h3 class="mb-4 text-sm font-bold">Curriculum</h3>

      <ul
        class="flex flex-col justify-start items-start text-xs text-slate-500 gap-2"
      >
        <li>
          <a
            href="https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering"
            class="hover:text-slate-50"
            target="_blank"
            rel="noopener noreferrer"
          >
            Bachelor
          </a>
        </li>
        <li>
          <a
            href="https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering#programme"
            class="hover:text-slate-50"
            target="_blank"
            rel="noopener noreferrer"
          >
            Program
          </a>
        </li>
      </ul>
    </div>
  </div>

  <div
    class="max-w-6xl mx-auto flex flex-col md:flex-row justify-center md:justify-between items-start md:items-center pt-6 pb-24 text-slate-500 text-xs border-t border-slate-900"
  >
    <p>
      © {year}
      <a
        href="https://github.com/Pawnee33"
        class="hover:text-cyan-500"
        target="_blank"
        rel="noopener noreferrer"
      >
        Pawnee Defize
      </a>
    </p>
    <p>Built for the Holberton School Front-end Frameworks curriculum.</p>
  </div>
</footer>

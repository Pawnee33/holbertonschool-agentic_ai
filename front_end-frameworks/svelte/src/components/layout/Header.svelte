<script>
  import Brand from "../ui/Brand.svelte";
  import Button from "../ui/Button.svelte";
</script>

<header
  class="top-0 left-0 fixed z-50 bg-slate-950/80 w-full backdrop-blur border-b border-slate-900"
>
  <div
    class="max-w-6xl mx-auto h-14 px-6 flex justify-between items-center"
  >
    <Brand href="#top" />

    <nav
      class="flex flex-row justify-center items-center text-xs text-slate-500 gap-8"
    >
      <ul class="hidden md:flex flex-row justify-center items-center gap-8">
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

      <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
        Enroll now
      </Button>
    </nav>
  </div>
</header>

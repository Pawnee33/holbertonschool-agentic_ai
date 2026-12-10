<script>
  import {
    FolderCode,
    Users,
    Sparkles,
    User,
    AtSign,
    Mail,
  } from "@lucide/svelte";
  import SectionBadge from "../ui/SectionBadge.svelte";
  import SectionTitle from "../ui/SectionTitle.svelte";
  import Button from "../ui/Button.svelte";

  let formData = $state({
    name: "",
    email: "",
    message: "",
  });
  let sendingMessage = $state(false);
  let submitMessage = $state("Please fill all required fields.");

  function handleChange() {
    submitMessage = "Please fill all required fields.";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!valid) {
      return;
    }

    sendingMessage = true;
    submitMessage = "Sending message ...";
    await new Promise(function (resolve) {
      setTimeout(resolve, 1500);
    });

    sendingMessage = false;
    submitMessage = "Your message has been sent successfully.";
    formData = { name: "", email: "", message: "" };

    setTimeout(function () {
      submitMessage = "Please fill all required fields.";
    }, 8500);
  }

  function nameValid() {
    return formData.name.trim().length >= 2;
  }

  function emailValid() {
    return formData.email.includes("@") && formData.email.includes(".");
  }

  function messageValid() {
    return formData.message.trim().length >= 10;
  }

  let valid = $derived(nameValid() && emailValid() && messageValid());

  function formField(fieldValid) {
    let fieldStyle =
      "px-4 py-2 text-sm text-slate-50 rounded-md border border-slate-800 bg-black shadow-xl shadow-slate-950/40 placeholder:text-slate-500 focus:outline-none transition";

    if (fieldValid) {
      fieldStyle += " focus:border-violet-500";
    } else {
      fieldStyle += " focus:border-red-500";
    }
    return fieldStyle;
  }

  let textSubmitButton = $derived.by(() => {
    if (sendingMessage) {
      return "Sending...";
    }
    return "Send message";
  });

  let submitButton = $derived.by(() => {
    let submitButtonStyle =
      "w-full px-4 py-2 font-semibold text-slate-50 rounded-md shadow-lg shadow-violet-500/40 transition";

    if (valid && !sendingMessage) {
      submitButtonStyle += " bg-violet-500 hover:bg-violet-600 cursor-pointer";
    } else {
      submitButtonStyle += " bg-violet-500 opacity-60 cursor-not-allowed";
    }

    return submitButtonStyle;
  });
</script>

<section
  id="contact-section"
  class="relative py-24 flex flex-col justify-center items-center border-b border-slate-900 overflow-hidden"
>
  <div class="absolute inset-0 hero-background"></div>
  <div
    class="absolute inset-0 hero-linear-background bg-size-[72px_72px] opacity-30"
  ></div>
  <div
    class="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-black"
  ></div>
  <div
    class="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]"
  ></div>

  <div
    class="relative w-full max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center"
  >
    <SectionBadge>Start your AI journey</SectionBadge>

    <SectionTitle highlight="Agentic AI?" size="large">
      Ready to Explore
    </SectionTitle>

    <div
      class="flex flex-col mt-8 sm:flex-row justify-center items-center gap-4"
    >
      <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
        Enroll at Holberton School →
      </Button>

      <Button
        href="https://www.holbertonschool.fr/admission"
        variant="secondary"
      >
        Need more information?
      </Button>
    </div>

    <div
      class="flex flex-wrap justify-center items-center text-sm text-slate-500 gap-8"
    >
      <span class="flex justify-center items-center gap-2">
        <FolderCode class="w-4 h-4 text-violet-500" />
        Project-based learning
      </span>

      <span class="flex justify-center items-center gap-2">
        <Users class="w-4 h-4 text-violet-500" />
        Peer learning environment
      </span>

      <span class="flex justify-center items-center gap-2">
        <Sparkles class="w-4 h-4 text-violet-500" />
        AI-powered workflows
      </span>
    </div>

    <form
      class="w-full max-w-2xl mt-8 p-8 flex flex-col justify-center items-center gap-8 text-start rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur shadow-2xl shadow-slate-950/40"
      onsubmit={handleSubmit}
    >
      <div class="w-full flex flex-col gap-2">
        <label
          class="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold"
          for="name"
        >
          <User class="w-4 h-4 text-violet-500" /> Full name
        </label>

        <input
          id="name"
          class={formField(nameValid())}
          name="name"
          type="text"
          placeholder="Your full name..."
          bind:value={formData.name}
          oninput={handleChange}
          autocomplete="off"
          required
        />
      </div>

      <div class="w-full flex flex-col gap-2">
        <label
          class="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold"
          for="email"
        >
          <AtSign class="w-4 h-4 text-violet-500" /> Email
        </label>

        <input
          id="email"
          class={formField(emailValid())}
          name="email"
          type="email"
          placeholder="you@example.com"
          bind:value={formData.email}
          oninput={handleChange}
          autocomplete="off"
          required
        />
      </div>

      <div class="w-full flex flex-col gap-2">
        <label
          class="ms-2 flex flex-row justify-start items-center gap-2 text-sm font-semibold"
          for="message"
        >
          <Mail class="w-4 h-4 text-violet-500" /> Message
        </label>

        <textarea
          id="message"
          class="{formField(messageValid())} min-h-32 resize-none"
          name="message"
          placeholder="Tell us about your project or learning goals!"
          bind:value={formData.message}
          oninput={handleChange}
          autocomplete="off"
          required></textarea>
      </div>

      <button
        class={submitButton}
        type="submit"
        disabled={!valid || sendingMessage}
      >
        {textSubmitButton}
      </button>

      <p class="min-h-5 text-sm text-slate-500 transition">{submitMessage}</p>
    </form>
  </div>
</section>

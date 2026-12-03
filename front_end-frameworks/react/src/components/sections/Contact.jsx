import { FolderCode, Users, Sparkles, User, AtSign, Mail } from "lucide-react";
import SectionBadge from "../ui/SectionBadge";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { useState } from "react";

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
    event.preventDefault();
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
    <section id="contact-section" className="relative py-24 flex flex-col justify-center items-center border-b border-slate-900 overflow-hidden">
      <div className="absolute inset-0 hero-background"></div>
      <div className="absolute inset-0 hero-linear-background bg-size-[72px_72px] opacity-30"></div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-black"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]"></div>

      <div className="relative w-full max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
        <SectionBadge>Start your AI journey</SectionBadge>

        <SectionTitle highlight="Agentic AI?" size="large">
          Ready to Explore
        </SectionTitle>

        <div className="flex flex-col mt-8 sm:flex-row justify-center items-center gap-4">
          <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
            Enroll at Holberton School →
          </Button>

          <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp" variant="secondary">
            Need more information?
          </Button>
        </div>

        <div className="flex flex-wrap justify-center items-center text-sm text-slate-500 gap-8">
          <span className="flex justify-center items-center gap-2">
            <FolderCode className="w-4 h-4 text-violet-500" />
            Project-based learning
          </span>

          <span className="flex justify-center items-center gap-2">
            <Users className="w-4 h-4 text-violet-500" />
            Peer learning environment
          </span>

          <span className="flex justify-center items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-500" />
            AI-powered workflows
          </span>
        </div>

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
              value={formaData.name}
              onChange={handleChange}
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
      </div>
      </section>
  );
}

export default Contact;

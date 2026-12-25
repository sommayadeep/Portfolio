import ContactForm from "../components/ContactForm";
import { email, seo } from "../../lib/seo";
export const metadata = seo(
  "/contact",
  "Contact Sommayadeep Saha",
  "Discuss software development and applied AI opportunities.",
);
function Contact() {
  return (
    <section id="contact" className="split">
      <div>
        <h2>Start a conversation</h2>
        <p>
          Tell me about the role, your team and the problem you’re working on.
        </p>
        <a href={email}>sommayadeepsaha@gmail.com ↗</a>
      </div>
      <ContactForm />
    </section>
  );
}
export default function Page() {
  return (
    <>
      <h1>Contact Sommayadeep Saha</h1>
      <Contact />
    </>
  );
}

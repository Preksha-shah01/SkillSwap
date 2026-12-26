import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeftRight, BookOpen, GraduationCap, SlidersHorizontal, Users } from "lucide-react";
import "../landing.css";

const steps = [
  [GraduationCap, "Share a skill", "Add what you can teach and what you’d like to learn to your profile."],
  [Users, "Find a partner", "Browse student profiles and send an exchange request to a classmate."],
  [BookOpen, "Keep learning", "Share notes and useful links with other students in the Knowledge Hub."],
];

export default function Landing() {
  return (
    <div className="campus">
      <header>
        <nav aria-label="Main">
          <Link className="wordmark" to="/"><SlidersHorizontal aria-hidden="true"/>SkillSwap</Link>
          <Link to="/login">Log in</Link>
          <Link className="primary" to="/register">Sign up</Link>
        </nav>
      </header>
      <main>
        <section className="welcome">
          <div>
            <p className="kicker"><GraduationCap size={20} aria-hidden="true"/> Campus skill exchange</p>
            <h1>Teach a skill.<br/><em>Learn another.</em></h1>
            <p className="pitch">Help a classmate debug their first Python script. Learn to design your first app in return.</p>
            <Link className="primary" to="/register">Join SkillSwap <ArrowRight size={19} aria-hidden="true"/></Link>
            <a href="#how">How it works</a>
          </div>
          <figure>
            <img src="/hero.jpg" alt="Three students working together around a laptop" />
            <figcaption>
              <span>You teach<b>Python</b></span>
              <ArrowLeftRight aria-label="in exchange for"/>
              <span>You learn<b>UI design</b></span>
            </figcaption>
          </figure>
        </section>
        <section id="how" aria-label="How it works">
          {steps.map(([Icon, title, text]) => (
            <article key={title}>
              <Icon aria-hidden="true"/>
              <div><h2>{title}</h2><p>{text}</p></div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

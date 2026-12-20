import React, { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";
import LiquidGlass from "./Components/LiquidGlass";
import BookPreview from "./Components/BookPreview";
import ContactIpod from "./Components/ContactIpod";
import Monogram from "./Components/Monogram";
import atomicHabitsCover from "./images/books/atomic-habits.jpg";
import flowersForAlgernonCover from "./images/books/flowers-for-algernon.jpg";
import howToWinFriendsCover from "./images/books/how-to-win-friends.jpg";
import makeSomethingWonderfulCover from "./images/books/make-something-wonderful-official.jpg";
import shoeDogCover from "./images/books/shoe-dog.jpg";
import steveJobsCover from "./images/books/steve-jobs.jpg";
import surroundedByIdiotsCover from "./images/books/surrounded-by-idiots.jpg";
import theMomTestCover from "./images/books/the-mom-test.jpg";
import theMountainIsYouCover from "./images/books/the-mountain-is-you.jpg";
import thePsychologyOfMoneyCover from "./images/books/the-psychology-of-money.jpg";
import zeroToOneCover from "./images/books/zero-to-one.jpg";


const work = [
  {
    number: "01",
    title: "Engineering files, made interactive",
    context: "Leidos · 2D / 3D visualization",
    copy: "Built and deployed full-stack applications that streamlined engineering workflows, enabled interactive visualization of complex data, and integrated AI-powered automation through scalable backend APIs.",
    detail: "The work: displaying technical files and building the interactions used to navigate them.",
  },
  {
    number: "02",
    title: "File conversion inside a private network",
    context: "Infrastructure · APIs & deployment",
    copy: "Streamlined engineering workflows with an API-based conversion service that operates within a restricted network, with CI/CD automation for deployment.",
    detail: "The constraint: file processing and deployment had to work within the network boundary.",
  },
  {
    number: "03",
    title: "An interface for service administration",
    context: "Full stack · Keycloak",
    copy: "Integrated AI-powered automation into an administration platform, developing full-stack frontend and backend functionality and integrating Keycloak authentication and service management.",
    detail: "The work: connecting the administrative interface to authentication and backend services.",
  },
  {
    number: "04",
    title: "Build diagnostics for developers",
    context: "Apple · Engineering internship",
    copy: "Developed a tool to extract Clang compiler warnings and errors and email the code author based on compilation flags and build requirements.",
    detail: "Also packaged a command-line tool with self-contained dependency resolution to simplify its setup.",
  },
];

const experience = [
  {
    place: "Leidos",
    role: "Software Engineer",
    dates: "June 2026–Present",
    copy: "Built and deployed full-stack applications that streamlined engineering workflows, enabled interactive visualization of complex data, and integrated AI-powered automation through scalable backend APIs.",
  },
  {
    place: "Apple",
    role: "Software Engineering Intern",
    dates: "Jan–Jun 2023",
    copy: "Developer infrastructure and automation supporting iOS and visionOS engineering workflows.",
  },
  {
    place: "Apple",
    role: "Quantitative Technical Expert",
    dates: "Aug 2021–Jun 2026",
    copy: "Technical support and troubleshooting in Apple Retail.",
  },
  {
    place: "Georgia Tech",
    role: "M.S. Computer Science",
    dates: "In progress · OMSCS",
    copy: "Graduate study focused on artificial intelligence and machine learning.",
  },
  {
    place: "George Mason",
    role: "B.S. Computational and Data Sciences",
    dates: "Spring 2025",
    copy: "Undergraduate study in computational and data sciences.",
  },
];

const readingList = [
  {
    title: "How to Win Friends and Influence People",
    author: "Dale Carnegie",
    image: howToWinFriendsCover,
    summary:
      "A practical guide to earning trust, listening well, and making people feel respected.",
  },
  {
    title: "Steve Jobs",
    author: "Walter Isaacson",
    image: steveJobsCover,
    summary:
      "A biography of Jobs's intensity, taste, contradictions, and product-building obsession.",
  },
  {
    title: "The Mom Test",
    author: "Rob Fitzpatrick",
    image: theMomTestCover,
    summary:
      "A short manual for asking customer questions that reveal truth instead of polite encouragement.",
  },
  {
    title: "Flowers for Algernon",
    author: "Daniel Keyes",
    image: flowersForAlgernonCover,
    summary:
      "A moving novel about intelligence, dignity, loneliness, and what progress can cost.",
  },
  {
    title: "Shoe Dog",
    author: "Phil Knight",
    image: shoeDogCover,
    summary:
      "Nike's origin story told as a messy, stubborn, high-risk founder memoir.",
  },
  {
    title: "Zero to One",
    author: "Peter Thiel with Blake Masters",
    image: zeroToOneCover,
    summary:
      "A startup book about building monopolistic, non-obvious companies instead of copying what exists.",
  },
  {
    title: "Make Something Wonderful",
    author: "Steve Jobs Archive",
    image: makeSomethingWonderfulCover,
    coverFrame: "244 253 1044 1655",
    summary:
      "A curated collection of Steve Jobs's words on craft, ambition, creativity, and building.",
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    image: thePsychologyOfMoneyCover,
    summary:
      "Short lessons on how behavior, patience, luck, and ego shape financial outcomes.",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    image: atomicHabitsCover,
    summary:
      "A system for making tiny behavior changes compound into durable personal results.",
  },
  {
    title: "The Mountain Is You",
    author: "Brianna Wiest",
    image: theMountainIsYouCover,
    summary:
      "A self-reflection book about turning self-sabotage into emotional ownership and change.",
  },
  {
    title: "Surrounded by Idiots",
    author: "Thomas Erikson",
    image: surroundedByIdiotsCover,
    summary:
      "A pop-psychology framework for understanding communication styles and avoiding needless conflict.",
  },
];

const BookCover = ({ book, className }) => book.coverFrame ? (
  <svg className={className} viewBox={book.coverFrame} preserveAspectRatio="none" aria-hidden="true">
    <image href={book.image} width="1539" height="2153" />
  </svg>
) : <img className={className} src={book.image} alt="" loading="lazy" />;

// One shelf row that drifts slowly and loops (the list is rendered twice).
// Drifting stops while a book is open, the pointer is over the shelf, focus is
// inside it, or the visitor scrolled it in the last two seconds.
const SHELF_SPEED = 28; // px per second
const Shelf = ({ books, activeBook, onSelect }) => {
  const scroller = useRef(null);
  const state = useRef({ hover: false, last: 0, open: false });
  state.current.open = Boolean(activeBook);

  useEffect(() => {
    const el = scroller.current;
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const half = () => el.scrollWidth / 2;
    el.scrollLeft = half();
    let pos = el.scrollLeft, previous = performance.now(), frame;
    const touch = () => { state.current.last = performance.now(); };
    const tick = (now) => {
      const dt = Math.min(now - previous, 64);
      previous = now;
      const s = state.current;
      if (Math.abs(el.scrollLeft - pos) > 1) pos = el.scrollLeft; // visitor moved it
      else if (!calm && !s.hover && !s.open && now - s.last > 2000 && !el.contains(document.activeElement)) {
        pos += (SHELF_SPEED * dt) / 1000;
        el.scrollLeft = pos;
      }
      if (el.scrollLeft >= half()) { pos = el.scrollLeft - half(); el.scrollLeft = pos; }
      else if (el.scrollLeft <= 0) { pos = half(); el.scrollLeft = pos; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const events = ["wheel", "touchstart", "pointerdown", "keydown"];
    events.forEach((name) => el.addEventListener(name, touch, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      events.forEach((name) => el.removeEventListener(name, touch));
    };
  }, []);

  return (
    <div className="newsstand" role="group" aria-label="Bookshelf">
      <div
        className="ns-scroll"
        ref={scroller}
        onPointerEnter={(event) => { if (event.pointerType === "mouse") state.current.hover = true; }}
        onPointerLeave={() => { state.current.hover = false; }}
      >
        {[0, 1].map((copy) => books.map((book) => (
          <button
            className="ns-book"
            key={`${copy}-${book.title}`}
            type="button"
            tabIndex={copy ? -1 : undefined}
            aria-hidden={copy ? true : undefined}
            aria-pressed={copy ? undefined : activeBook === book}
            aria-label={copy ? undefined : `More about ${book.title} by ${book.author}`}
            title={book.title}
            onClick={(event) => onSelect(book, event.currentTarget)}
          >
            <BookCover book={book} className="ns-cover" />
          </button>
        )))}
      </div>
      <div className="ns-plank" />
    </div>
  );
};

// The classic "hello" in many languages. Static under reduced motion.
const greetings = ["hello", "hola", "bonjour", "ciao", "こんにちは", "안녕하세요", "你好", "hallo", "olá", "مرحبا"];
const Hello = () => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setInterval(() => setIndex((value) => (value + 1) % greetings.length), 2800);
    return () => clearInterval(timer);
  }, []);
  return <p className="hello" aria-hidden="true"><span key={index}>{greetings[index]}</span></p>;
};

const BeachBall = ({ className = "" }) => (
  <div className={`beach-ball ${className}`} aria-hidden="true">
    <div className="wheel">
      <ul className="colors">
        {Array.from({ length: 12 }).map((_, index) => (
          <li className="color" key={index} />
        ))}
      </ul>
    </div>
  </div>
);

function App() {
  const [activeBook, setActiveBook] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // The switcher ball: a pill that glides to the hovered nav link (zooming up
  // while one is hovered, like the liquid-glass switcher reference) and rests
  // behind the active section's link the rest of the time.
  const [hoveredLink, setHoveredLink] = useState(null);
  const navLinksRef = useRef(null);
  const tabIndicatorRef = useRef(null);
  const linkRefs = useRef(new Map());
  const [activeSection, setActiveSection] = useState("top");
  const stageRef = useRef(null);
  const cardRef = useRef(null);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [closing, setClosing] = useState(false);
  const [bookOpened, setBookOpened] = useState(true);
  const [showTop, setShowTop] = useState(false);

  const bookIndex = readingList.indexOf(activeBook);
  const bookShown = Boolean(activeBook);

  // The card is centred on the shelf but taller than it; if it would spill
  // off-screen, nudge the page once (instantly) before it grows out.
  useEffect(() => {
    const card = cardRef.current;
    if (!bookShown || !card) return;
    const stage = stageRef.current.getBoundingClientRect();
    const middle = stage.top + stage.height / 2;
    const top = middle - card.offsetHeight / 2 - 12;
    const bottom = middle + card.offsetHeight / 2 + 12;
    if (top < 0 || bottom > window.innerHeight) window.scrollBy({ top: middle - window.innerHeight / 2, behavior: "instant" });
  }, [bookShown]);

  const stepBook = (delta) => {
    setBookOpened(true);
    setActiveBook(readingList[(bookIndex + delta + readingList.length) % readingList.length]);
  };

  // The card floats over the shelf: it grows out of the tapped cover and
  // shrinks back into it, then unmounts.
  const closeBook = useCallback(() => setClosing(true), []);
  useEffect(() => {
    if (!closing) return undefined;
    const timer = setTimeout(() => { setActiveBook(null); setClosing(false); }, 240);
    return () => clearTimeout(timer);
  }, [closing]);

  const handleBookClick = (book, element) => {
    if (activeBook === book) { closeBook(); return; }
    if (!activeBook) {
      const stage = stageRef.current.getBoundingClientRect();
      const cover = element.getBoundingClientRect();
      setOrigin({ x: cover.x + cover.width / 2 - (stage.x + stage.width / 2), y: cover.y + cover.height / 2 - (stage.y + stage.height / 2) });
    }
    setClosing(false);
    setBookOpened(true);
    setActiveBook(book);
  };

  // Clicking anywhere outside the card and the shelf (or pressing Escape) closes it.
  useEffect(() => {
    if (!activeBook) return undefined;
    const onPointerDown = (event) => {
      if (!event.target.closest(".book-detail")) closeBook();
    };
    const onKeyDown = (event) => { if (event.key === "Escape") closeBook(); };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeBook, closeBook]);

  useEffect(() => {
    const nav = navLinksRef.current;
    const indicator = tabIndicatorRef.current;
    if (!nav || !indicator) return undefined;
    // The bar keeps morphing for roughly a second after opening; re-measure
    // the target link every frame so the ball stays glued to it as it moves.
    let frame = window.requestAnimationFrame(function follow() {
      const resting = linkRefs.current.has(activeSection) ? activeSection : null;
      const targetId = hoveredLink ?? resting;
      const link = targetId ? linkRefs.current.get(targetId) : null;
      if (!link) {
        indicator.classList.remove("is-visible", "is-zoomed");
      } else {
        const navRect = nav.getBoundingClientRect();
        const rect = link.getBoundingClientRect();
        indicator.style.left = `${rect.left - navRect.left}px`;
        indicator.style.width = `${rect.width}px`;
        indicator.classList.add("is-visible");
        indicator.classList.toggle("is-zoomed", hoveredLink !== null);
      }
      if (menuOpen) frame = window.requestAnimationFrame(follow);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hoveredLink, activeSection, menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (event) => {
      if (!event.target.closest(".topbar")) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  // Reading progress bar and back-to-top visibility, one write per frame.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll-progress", max > 0 ? Math.min(window.scrollY / max, 1).toFixed(4) : "0");
      setShowTop(window.scrollY > window.innerHeight * 0.8);
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("main > section[id], footer[id]");
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: "-20% 0px -65% 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);


  useEffect(() => {
    document.title = "From, Omer";

    const revealItems = document.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.08 }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="identity-site">
      <div className="scroll-progress" aria-hidden="true" />
      <header className={`topbar${menuOpen ? " is-open" : ""}`} aria-label="Site navigation">
        <LiquidGlass expanded={menuOpen} />
        <button className="brand-chip" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
          <span className="brand-monogram" aria-hidden="true"><Monogram /></span>
          <span className="brand-name">Omer</span>
          <span className="brand-menu-indicator" aria-hidden="true">{menuOpen ? "×" : "＋"}</span>
        </button>
        <nav className="nav-links" id="primary-navigation" ref={navLinksRef} aria-label="Primary" aria-hidden={!menuOpen} inert={menuOpen ? undefined : ""}>
          <span className="tab-indicator" ref={tabIndicatorRef} aria-hidden="true" />
          {[["work", "Selected Work"], ["about", "About"], ["experience", "Experience"], ["reading", "On my shelf"], ["contact", "Contact"]].map(([id, label]) => (
            <a
              key={id}
              ref={(el) => { if (el) linkRefs.current.set(id, el); else linkRefs.current.delete(id); }}
              className={activeSection === id ? "is-active" : ""}
              aria-current={activeSection === id ? "location" : undefined}
              href={`#${id}`}
              onMouseEnter={() => setHoveredLink(id)}
              onMouseLeave={() => setHoveredLink((hovered) => (hovered === id ? null : hovered))}
              onFocus={() => setHoveredLink(id)}
              onBlur={() => setHoveredLink((hovered) => (hovered === id ? null : hovered))}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-link-surface">{label}</span>
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero section-shell" id="top">
          <div className="hero-copy" data-reveal>
            <Hello />
            <div className="hero-title-row">
              <h1>Omer</h1>
              <BeachBall className="hero-beachball-inline" />
            </div>
            <p className="hero-text hero-lede">
              Software Engineer at Leidos. Previously an engineering intern at Apple.
            </p>
            <p className="hero-text">
              I build AI systems, developer tools, and software that makes complex work feel simple.
            </p>
          </div>
        </section>

        <section className="areas band section-shell era-leopard" id="work">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">Selected Work</p>
            <h2>Selected engineering work.</h2>
          </div>
          <div className="area-list">
            {work.map((item) => (
              <article className="area-item" key={item.title} data-reveal>
                <div><p className="work-context">{item.context}</p><h3>{item.title}</h3></div>
                <div className="work-description"><p>{item.copy}</p><p className="work-detail">{item.detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="about band section-shell era-aqua-about" id="about">
          <div className="editorial-grid" data-reveal>
            <div>
              <p className="section-kicker">About</p>
              <h2>Complex problems. Simple experiences.</h2>
            </div>
            <div className="editorial-copy">
              <p>
                I'm a software engineer interested in the intersection of
                artificial intelligence, infrastructure, and product design.
              </p>
              <p>
                At Leidos, I work on applied AI systems and engineering tools.
                Previously, at Apple, I contributed to developer infrastructure
                and automation supporting engineering workflows.
              </p>
              <p>
                I care as much about how software feels to use as how it works
                underneath.
              </p>
            </div>
          </div>
        </section>

        <section className="experience section-shell era-flat" id="experience">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">Background</p>
            <h2>Experience</h2>
          </div>
          <ol className="career-timeline">
            {experience.slice(0, 3).map((item) => (
              <li key={`${item.place}-${item.role}`}>
                <p className="career-dates">{item.dates}</p>
                <div><h3>{item.role}</h3><p className="career-place">{item.place}</p><p>{item.copy}</p></div>
              </li>
            ))}
          </ol>
          <h3 className="education-heading">Education</h3>
          <div className="education-grid">
            {experience.slice(3).map((item) => (
              <article key={item.place}>
                <h4>{item.role}</h4><p className="career-place">{item.place}</p><p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section-shell era-ios7" id="reading">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">Library</p>
            <h2>On my shelf.</h2>
            <p>A small selection from the shelf. Select a book to look inside.</p>
          </div>
          <div className="library-stage" ref={stageRef}>
          <Shelf books={readingList} activeBook={activeBook} onSelect={handleBookClick} />
          {activeBook && (
            <article
              className={`book-detail${closing ? " is-closing" : ""}`}
              aria-labelledby="book-detail-title"
              ref={cardRef}
              style={{ "--from-x": `${origin.x}px`, "--from-y": `${origin.y}px` }}
            >
              <BookPreview book={activeBook} opened={bookOpened} />
              <div className="book-detail-body">
                <h3 id="book-detail-title">{activeBook.title}</h3>
                <p className="book-detail-author">{activeBook.author}</p>
                <p>{activeBook.summary}</p>
                <div className="book-detail-actions">
                  <button type="button" aria-label="Previous book" onClick={() => stepBook(-1)}>‹</button>
                  <span aria-label={`Book ${bookIndex + 1} of ${readingList.length}`}>{bookIndex + 1} / {readingList.length}</span>
                  <button type="button" aria-label="Next book" onClick={() => stepBook(1)}>›</button>
                  <button type="button" onClick={() => setBookOpened((value) => !value)}>{bookOpened ? "Cover" : "Open"}</button>
                  <button type="button" className="book-detail-done" onClick={closeBook}>Done</button>
                </div>
              </div>
            </article>
          )}
          </div>
        </section>

      </main>
      <footer className="ipod-footer" id="contact" aria-label="Contact">
        <ContactIpod />
      </footer>
      {showTop && (
        <button type="button" className="back-to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
      )}
    </div>
  );
}

export default App;

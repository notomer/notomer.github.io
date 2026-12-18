import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import LiquidGlass from "./Components/LiquidGlass";
import ContactIpod from "./Components/ContactIpod";
import Monogram from "./Components/Monogram";
import BookPreview from "./Components/BookPreview";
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

// Fallback palettes follow the installed cover editions; only sourced spines use photographs.
const spineStyles = [
  ["#18054c", "#d4ab55", 208], ["#e5dfd0", "#252525", 226],
  ["#c32f70", "#ffffff", 196], ["#272f4a", "#e9c881", 218],
  ["#24201f", "#c99b55", 212], ["#7595b4", "#101b28", 202],
  ["#8d9daa", "#ffffff", 222], ["#eeeade", "#293d30", 210],
  ["#eee5d1", "#835427", 216], ["#090909", "#f5f0e6", 200],
  ["#fff9eb", "#111111", 206],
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

const BookSpine = ({ book }) => {
  if (book.spineImage) return <img className="shelf-spine-image" src={book.spineImage} alt="" loading="lazy" />;
  return <><span className="shelf-spine-title">{book.title}</span><span className="shelf-spine-author">{book.author}</span></>;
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
  const [bookClosing, setBookClosing] = useState(false);
  const [revealedBook, setRevealedBook] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // The switcher ball: a pill that glides to the hovered nav link (zooming up
  // while one is hovered, like the liquid-glass switcher reference) and rests
  // behind the active section's link the rest of the time.
  const [hoveredLink, setHoveredLink] = useState(null);
  const navLinksRef = useRef(null);
  const tabIndicatorRef = useRef(null);
  const linkRefs = useRef(new Map());
  const [activeSection, setActiveSection] = useState("top");
  const dialogRef = useRef(null);
  const bookTrigger = useRef(null);
  const pointerType = useRef("");
  const shelfRef = useRef(null);
  const shelfDrag = useRef({ startX: 0, startScroll: 0, moved: false });
  const [shelfEdges, setShelfEdges] = useState({ start: true, end: false });
  const [showTop, setShowTop] = useState(false);
  const touchStart = useRef(null);

  const openBook = (book, element) => {
    bookTrigger.current = element;
    const rect = element.getBoundingClientRect();
    setActiveBook({ ...book, originX: rect.x + rect.width / 2 - window.innerWidth / 2,
      originY: rect.y + rect.height / 2 - window.innerHeight / 2 });
  };

  const closeBook = () => setActiveBook(null);

  // Flip to the neighbouring book without leaving the viewer; the shelf
  // scrolls so the return flight still lands on the right slot.
  const stepBook = (delta) => {
    if (!activeBook || bookClosing) return;
    const index = readingList.findIndex((book) => book.title === activeBook.title);
    const nextIndex = (index + delta + readingList.length) % readingList.length;
    const shelf = shelfRef.current;
    const button = shelf.querySelectorAll(".shelf-book")[nextIndex];
    shelf.scrollLeft = button.offsetLeft - (shelf.clientWidth - button.offsetWidth) / 2;
    openBook(readingList[nextIndex], button);
  };

  const scrollShelf = (direction) => {
    const shelf = shelfRef.current;
    shelf.scrollBy({ left: direction * shelf.clientWidth * 0.8, behavior: "smooth" });
  };

  const handleShelfKeyDown = (event) => {
    const keys = { ArrowLeft: -1, ArrowRight: 1 };
    const books = [...shelfRef.current.querySelectorAll(".shelf-book")];
    const current = books.indexOf(document.activeElement);
    if (current < 0) return;
    let next = current + (keys[event.key] || 0);
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = books.length - 1;
    else if (!keys[event.key]) return;
    event.preventDefault();
    books[Math.min(Math.max(next, 0), books.length - 1)].focus();
  };

  // Mouse users can grab the shelf and drag it; a drag must not open a book.
  const handleShelfPointerDown = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    shelfDrag.current = { startX: event.clientX, startScroll: shelfRef.current.scrollLeft, moved: false };
  };
  const handleShelfPointerMove = (event) => {
    if (event.pointerType !== "mouse" || !(event.buttons & 1)) return;
    const drag = shelfDrag.current;
    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 5) drag.moved = true;
    if (drag.moved) shelfRef.current.scrollLeft = drag.startScroll - distance;
  };
  const handleShelfClickCapture = (event) => {
    if (!shelfDrag.current.moved) return;
    shelfDrag.current.moved = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const handleViewerKeyDown = (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft") stepBook(-1);
    else if (event.key === "ArrowRight") stepBook(1);
  };
  const handleViewerTouchEnd = (event) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) stepBook(dx < 0 ? 1 : -1);
  };

  // Animating the book back into its shelf slot takes a beat; keep the dialog
  // mounted and ignore repeat close requests until the return flight lands.
  const closeBookAnimated = () => {
    if (bookClosing) return;
    setBookClosing(true);
    setTimeout(() => {
      closeBook();
      setBookClosing(false);
    }, 340);
  };

  const handleBookClick = (book, event) => {
    openBook(book, event.currentTarget);
    pointerType.current = "";
  };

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

  // Shelf arrows only appear in the direction there is more to see.
  useEffect(() => {
    const shelf = shelfRef.current;
    const update = () => setShelfEdges({
      start: shelf.scrollLeft <= 2,
      end: shelf.scrollLeft + shelf.clientWidth >= shelf.scrollWidth - 2,
    });
    update();
    shelf.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      shelf.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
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
    if (!revealedBook) return undefined;
    const reset = (event) => {
      if (!event.target.closest(".shelf-book")) setRevealedBook(null);
    };
    document.addEventListener("pointerdown", reset);
    return () => document.removeEventListener("pointerdown", reset);
  }, [revealedBook]);

  const bookOpen = Boolean(activeBook);
  useEffect(() => {
    if (!bookOpen) return undefined;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      bookTrigger.current?.focus({ preventScroll: true });
    };
  }, [bookOpen]);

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
                <span>{item.number}</span>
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
          <div className="bookshelf-wrap">
          <button type="button" className="shelf-arrow shelf-arrow-prev" aria-label="Scroll shelf left" hidden={shelfEdges.start} onClick={() => scrollShelf(-1)}>‹</button>
          <button type="button" className="shelf-arrow shelf-arrow-next" aria-label="Scroll shelf right" hidden={shelfEdges.end} onClick={() => scrollShelf(1)}>›</button>
          <div
            className="bookshelf"
            ref={shelfRef}
            onKeyDown={handleShelfKeyDown}
            onPointerDown={handleShelfPointerDown}
            onPointerMove={handleShelfPointerMove}
            onClickCapture={handleShelfClickCapture}
          >
            <div className="bookshelf-track">
              {readingList.map((book, index) => (
                <button
                  className={`book shelf-book${revealedBook === book.title ? " is-revealed" : ""}`}
                  style={{ "--spine-color": spineStyles[index][0], "--spine-ink": spineStyles[index][1], "--book-height": `${spineStyles[index][2]}px` }}
                  key={book.title}
                  type="button"
                  aria-haspopup="dialog"
                  aria-expanded={revealedBook === book.title}
                  aria-label={`More about ${book.title} by ${book.author}`}
                  title={book.title}
                  onPointerDown={(event) => { pointerType.current = event.pointerType; }}
                  onClick={(event) => handleBookClick(book, event)}
                >
                  <span className="shelf-book-object" aria-hidden="true">
                    <span className="shelf-book-pages" />
                    <span className="shelf-book-cover"><BookCover book={book} /></span>
                    <span className={`shelf-book-spine${book.spineKind ? " has-source-image" : ""}`} data-spine-source={book.spineKind || "cover-inspired"}>
                      <BookSpine book={book} />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          </div>
          {activeBook && (
            <dialog
              ref={dialogRef}
              aria-labelledby="book-popover-title"
              className={bookClosing ? "book-popover-backdrop is-closing" : "book-popover-backdrop"}
              onCancel={(event) => { event.preventDefault(); closeBookAnimated(); }}
              onKeyDown={handleViewerKeyDown}
              onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
              onTouchEnd={handleViewerTouchEnd}
              onClick={(event) => { if (event.target === event.currentTarget) closeBookAnimated(); }}
            >
              <div
                className="book-popover book-viewer"
                style={{
                  "--cover": `url(${activeBook.image})`,
                  "--open-x": `${activeBook.originX}px`,
                  "--open-y": `${activeBook.originY}px`,
                }}
                onClick={(event) => event.stopPropagation()}
              >
                <BookPreview
                  key={activeBook.title}
                  book={activeBook}
                  onClose={closeBookAnimated}
                  onStep={stepBook}
                  position={`${readingList.findIndex((book) => book.title === activeBook.title) + 1} / ${readingList.length}`}
                />

                </div>
              </dialog>
          )}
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

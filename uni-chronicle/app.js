(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.getElementById("site-header");
  const progress = document.getElementById("reading-progress");
  const nav = document.getElementById("main-nav");
  const menuToggle = document.querySelector(".menu-toggle");
  const chapterTrack = document.getElementById("chapter-track");
  const chapterViewport = document.getElementById("chapter-viewport");
  const chapterPanels = Array.from(document.querySelectorAll(".chapter-panel"));
  const chapterDots = Array.from(document.querySelectorAll(".chapter-dot"));
  const chapterCurrent = document.getElementById("chapter-current");
  const articleDialog = document.getElementById("article-dialog");
  const contactDialog = document.getElementById("contact-dialog");
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  let activeChapter = 0;
  let pointerStart = null;
  let scrollTick = false;

  const stories = {
    commons: {
      title: "A campus finds its voice in the spaces between classes",
      kicker: "THE LONG READ · CAMPUS",
      deck: "A library stairwell, a late-night canteen, the patch of sun outside the studio. Students tell us where campus life really happens.",
      byline: "WORDS BY MAYA SEN · 8 MIN READ",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=82",
      alt: "Students gathered across a university campus in the afternoon",
      paragraphs: [
        "Ask a student to draw a map of campus and the first landmarks are rarely the buildings on the official one. They mark the steps where everyone waits after class, the canteen table with the wobble, and a little strip of afternoon sun that is somehow always taken.",
        "These places are ordinary until they aren't. They hold the first conversation with a stranger who became a friend, the group project that ran past closing, the quiet hour between one version of yourself and the next. In time, a campus becomes legible through the habits we make together.",
        "We spent a week walking slowly and asking students to show us a place they would miss. The answers formed a second map: less about destinations, more about the small rituals that give a shared place its voice.",
        "The library stairwell came up again and again. So did the corner beside the print room, where posters announce meetings that have already happened and ones that might change everything. One student brought us to a bench with a view of nothing in particular. That was the point.",
        "A university is a collection of rooms, but campus life happens between them. It gathers in the pauses, in the detours, in the unplanned ten minutes that turn into an afternoon. The map is always being redrawn by the people who use it.",
        "This issue begins there. Not at the gate, or the lecture hall, but in the spaces that make a place feel like it knows your name."
      ]
    },
    nightshift: {
      title: "The night-shift crew keeping the lights on",
      kicker: "PEOPLE · AFTER HOURS",
      deck: "Meet the people who see the university after everyone else has gone home.",
      byline: "WORDS BY ARJUN RAO · 6 MIN READ",
      image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1400&q=82",
      alt: "Students working together after hours",
      paragraphs: ["At 10:40 p.m., the campus gets quieter but never quite still. A desk lamp glows in the studio. Someone wheels a cart down a corridor. The canteen is closing, though one kettle remains on.", "We followed the late shift through an ordinary evening and learned how much care fits inside a routine: a door checked twice, a light left on for the last person, a cup of tea carried to a desk where someone is still working.", "The people who keep a university running are often the first to arrive and the last to be noticed. This is a small portrait of their hours, told in their own words."]
    },
    seedbank: {
      title: "A seed bank, a changing climate, and a very patient lab",
      kicker: "RESEARCH NOTE · MINDS",
      deck: "The student researchers collecting tomorrow's answers, one carefully labelled envelope at a time.",
      byline: "WORDS BY LEENA DAS · 6 MIN READ",
      image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1400&q=82",
      alt: "A quiet university library lined with books",
      paragraphs: ["The project begins with a drawer of paper envelopes and a list of names that no one can pronounce on the first try. Each seed is labelled, measured, and stored with the patience of someone who understands that useful answers take time.", "The student team is building a small record of what grows, where it grows, and how those patterns shift from season to season. Their work is local by design. They want to know what is changing in the ground they can visit on a walk between classes.", "In the lab, progress looks like a careful notebook and one more question. The researchers say that is part of the point: the future does not arrive as a headline. It grows through attention."]
    },
    openmic: {
      title: "The open-mic that outgrew the room",
      kicker: "BACKSTAGE · ARTS",
      deck: "One borrowed speaker became a standing-room-only Thursday ritual.",
      byline: "WORDS BY NOAH KAPOOR · 4 MIN READ",
      image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1400&q=82",
      alt: "An intimate theatre stage lit before a performance",
      paragraphs: ["The first Thursday had twelve chairs, one borrowed speaker, and a sign written by hand. By the fourth week, the room was full before the first song began.", "The open-mic has grown without much of a plan. Students come to read poems, try a new joke, play a song they are not ready to call finished. The audience has learned the most important rule: listen like you mean it.", "There is no stage light, exactly. Just a row of lamps and a roomful of people choosing to stay. That may be enough to make a ritual."]
    },
    courtyard: {
      title: "The long way back from class",
      kicker: "PHOTO ESSAY · CAMPUS",
      deck: "Why the best route is the one with two extra turns and no particular hurry.",
      byline: "PHOTOGRAPHS BY THE CHRONICLE · 3 MIN READ",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=82",
      alt: "A university building in late afternoon light",
      paragraphs: ["There is a short route from the studio to the dining hall. Nearly everyone knows it. There is also a longer route that passes the old steps, the low wall, and the courtyard where the light changes in the afternoon.", "We asked students why they take the long way. Some said it clears their head. Some wanted to see who else was around. One person admitted there was no reason at all, which may be the best reason.", "A walk does not need a destination to count. Sometimes the campus is the part between where you were and where you are going."]
    },
    longerbreaks: {
      title: "In praise of a longer lunch",
      kicker: "UNFILTERED · OPINION",
      deck: "A case for leaving enough room in the day to notice the people sitting across from us.",
      byline: "A STUDENT OPINION · 4 MIN READ",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=82",
      alt: "Students spending time together on campus",
      paragraphs: ["A lunch break is often treated as a gap to fill. We think it can be a small piece of the day that belongs to no assignment and no schedule.", "A longer lunch makes room for the conversation that starts after the practical question is answered. It gives people time to eat slowly, walk outside, or sit without having to explain why they are still there.", "This is not a complicated proposal. It is an invitation to leave a little space in the day and see what grows in it."]
    },
    finalwhistle: {
      title: "One last practice before the final whistle",
      kicker: "SPORTS · THE PLAYERS",
      deck: "The score is only one part of a season. The work between games tells a longer story.",
      byline: "WORDS BY THE CHRONICLE · 5 MIN READ",
      image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1400&q=82",
      alt: "A team training together on a field",
      paragraphs: ["Practice begins before the field is fully awake. Someone brings cones, someone else finds the spare kit, and the captain checks the weather one more time.", "The season has been measured in matches, but the players remember the small things: the ride back when the bus was too quiet, the teammate who stayed to help, the practice that finally made a difficult move feel possible.", "One last practice is not really about the final whistle. It is about the group that made the season worth showing up for."]
    }
  };

  function updateScroll() {
    const dialogScroll = articleDialog.open ? articleDialog.querySelector(".dialog-scroll") : null;
    const scrollable = dialogScroll ? dialogScroll.scrollHeight - dialogScroll.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
    const currentScroll = dialogScroll ? dialogScroll.scrollTop : window.scrollY;
    const fraction = scrollable > 0 ? currentScroll / scrollable : 0;
    progress.style.width = (fraction * 100).toFixed(2) + "%";
    header.classList.toggle("is-compact", window.scrollY > 42);
    scrollTick = false;
  }

  window.addEventListener("scroll", () => {
    if (!scrollTick) {
      window.requestAnimationFrame(updateScroll);
      scrollTick = true;
    }
  }, { passive: true });
  updateScroll();

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13, rootMargin: "0px 0px -36px 0px" });
    document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));
  } else {
    document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("is-open");
    }));
  }

  function goToChapter(index) {
    activeChapter = (index + chapterPanels.length) % chapterPanels.length;
    chapterTrack.style.transform = "translate3d(-" + (activeChapter * 100 / chapterPanels.length) + "%, 0, 0)";
    chapterCurrent.textContent = String(activeChapter + 1).padStart(2, "0");
    chapterPanels.forEach((panel, i) => {
      panel.setAttribute("aria-hidden", String(i !== activeChapter));
      panel.inert = i !== activeChapter;
      panel.classList.remove("is-expanded");
      const fold = panel.querySelector(".chapter-unfold");
      if (fold) fold.setAttribute("aria-expanded", "false");
      const note = panel.querySelector(".chapter-unfold-note");
      if (note) note.hidden = true;
    });
    chapterDots.forEach((dot, i) => {
      const selected = i === activeChapter;
      dot.classList.toggle("is-active", selected);
      dot.setAttribute("aria-pressed", String(selected));
    });
  }

  chapterPanels.forEach((panel, index) => {
    const fold = document.createElement("button");
    fold.className = "chapter-unfold";
    fold.type = "button";
    fold.setAttribute("aria-expanded", "false");
    fold.textContent = "Unfold this chapter ↕";
    const note = document.createElement("p");
    note.className = "chapter-unfold-note";
    note.hidden = true;
    note.textContent = "This chapter is open to new voices. Follow a story, or bring the editors a thread worth pulling.";
    const copy = panel.querySelector(".chapter-copy");
    copy.append(fold, note);
    fold.addEventListener("click", () => {
      const open = fold.getAttribute("aria-expanded") !== "true";
      fold.setAttribute("aria-expanded", String(open));
      fold.textContent = open ? "Fold this chapter ↕" : "Unfold this chapter ↕";
      panel.classList.toggle("is-expanded", open);
      note.hidden = !open;
    });
    if (index !== 0) {
      panel.setAttribute("aria-hidden", "true");
      panel.inert = true;
    }
  });
  document.getElementById("chapter-prev").addEventListener("click", () => goToChapter(activeChapter - 1));
  document.getElementById("chapter-next").addEventListener("click", () => goToChapter(activeChapter + 1));
  chapterDots.forEach((dot, index) => dot.addEventListener("click", () => goToChapter(index)));
  chapterViewport.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") { event.preventDefault(); goToChapter(activeChapter + 1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); goToChapter(activeChapter - 1); }
  });
  chapterViewport.addEventListener("pointerdown", (event) => { pointerStart = [event.clientX, event.clientY]; });
  chapterViewport.addEventListener("pointerup", (event) => {
    if (!pointerStart) return;
    const deltaX = event.clientX - pointerStart[0];
    const deltaY = event.clientY - pointerStart[1];
    pointerStart = null;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) goToChapter(activeChapter + (deltaX < 0 ? 1 : -1));
  });
  chapterViewport.addEventListener("pointercancel", () => { pointerStart = null; });

  function showArticle(source) {
    const key = source.dataset.story;
    const known = stories[key];
    const titleText = source.dataset.issue ? source.dataset.issue + " — from the archive" : (known ? known.title : source.getAttribute("aria-label") || source.textContent.trim());
    document.getElementById("dialog-kicker").textContent = known ? known.kicker : (source.dataset.issue ? "BACK ISSUE · ARCHIVE" : "FIELD NOTES · THE CHRONICLE");
    document.getElementById("dialog-title").textContent = titleText;
    document.getElementById("dialog-deck").textContent = known ? known.deck : (source.dataset.issue ? "A paper record of the stories, questions, and people that made this issue." : "A note from the student newsroom. This story preview is sample copy for the prototype.");
    document.getElementById("dialog-byline").textContent = known ? known.byline : (source.dataset.issue ? "THE CHRONICLE ARCHIVE · ISSUE NOTE" : "WORDS BY THE CHRONICLE · 4 MIN READ");
    const image = document.getElementById("dialog-image");
    image.src = known ? known.image : "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=82";
    image.alt = known ? known.alt : "Students gathering on a university campus";
    document.getElementById("dialog-caption").textContent = source.dataset.issue ? "BACK ISSUES / THE CHRONICLE ARCHIVE" : "FIELD NOTES / THE CHRONICLE ARCHIVE";
    const body = document.getElementById("dialog-body");
    body.replaceChildren();
    const paragraphs = known ? known.paragraphs : [
      "Every university has stories hiding in plain sight: in a room that stays open late, in a new idea that needs time, in the people who keep showing up for one another. This is one small beginning.",
      "The Chronicle is made to be curious. We ask questions, listen carefully, and look for the detail that makes a familiar place feel new again. This short preview stands in for the reporting we hope to do with student writers and photographers.",
      "Have a detail we missed, or a story you would like to tell? Our editors would like to hear from you."
    ];
    paragraphs.forEach((text, index) => {
      if (index === 2 && known) {
        const quote = document.createElement("blockquote");
        quote.textContent = "A place is made by the people who keep finding their way back.";
        body.appendChild(quote);
      }
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      body.appendChild(paragraph);
    });
    articleDialog.showModal();
    document.body.classList.add("dialog-open");
    document.getElementById("reading-progress").style.width = "0";
  }

  document.body.addEventListener("click", (event) => {
    const contactTrigger = event.target.closest("[data-open-contact]");
    if (contactTrigger) {
      event.preventDefault();
      const articleWasOpen = articleDialog.open;
      if (articleWasOpen) articleDialog.close();
      window.setTimeout(() => contactDialog.showModal(), articleWasOpen ? 250 : 0);
      return;
    }
    const storyTrigger = event.target.closest("[data-story]");
    if (storyTrigger) {
      event.preventDefault();
      if (storyTrigger.classList.contains("issue-card")) {
        showArticle(storyTrigger);
      } else {
        showArticle(storyTrigger);
      }
    }
  });

  document.querySelectorAll(".dialog-close").forEach((button) => button.addEventListener("click", () => {
    const dialog = button.closest("dialog");
    if (dialog) dialog.close();
  }));
  [articleDialog, contactDialog].forEach((dialog) => dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  }));
  articleDialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
  articleDialog.querySelector(".dialog-scroll").addEventListener("scroll", updateScroll, { passive: true });
  contactDialog.addEventListener("close", () => {
    if (form) form.reset();
    if (formStatus) formStatus.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "Thank you. Your note is on the desk in this demo; nothing was sent.";
  });

  document.querySelectorAll(".issue-card").forEach((card) => {
    card.addEventListener("click", () => {
      const label = card.dataset.issue;
      if (label) card.setAttribute("aria-label", "Open " + label + " issue note");
    });
  });
})();


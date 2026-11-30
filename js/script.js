/* Shared navbar, overlay navigation, and footer. */
(function () {
  "use strict";

  // Chrome may restore a small scroll offset on refresh; start a plain reload at the top.
  const navigationEntry = performance.getEntriesByType?.("navigation")?.[0];
  const resetScrollOnReload = navigationEntry?.type === "reload" && !window.location.hash;
  if (resetScrollOnReload) {
    history.scrollRestoration = "manual";
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    requestAnimationFrame(() => { document.documentElement.style.scrollBehavior = ""; });
    window.addEventListener("pagehide", () => { history.scrollRestoration = "auto"; }, { once: true });
  }

  const site = window.SITE_CONTENT;
  if (!site) return;

  const isuContent = window.contentIsu;
  if (isuContent) {
    document.querySelectorAll("[data-isu-text]").forEach((element) => {
      const value = isuContent[element.dataset.isuText];
      if (typeof value === "string") element.textContent = value;
    });
    document.querySelectorAll("[data-isu-aria-label]").forEach((element) => {
      const value = isuContent[element.dataset.isuAriaLabel];
      if (typeof value === "string") element.setAttribute("aria-label", value);
    });
    const mobileClosingTitle = document.querySelector("[data-isu-mobile-title]");
    if (mobileClosingTitle && typeof isuContent.closingHeadline === "string") {
      const words = isuContent.closingHeadline.trim().split(/\s+/);
      const joinedWords = words.splice(-2).join(" ");
      mobileClosingTitle.append(document.createTextNode(`${words.join(" ")} `));
      const unbrokenPhrase = document.createElement("span");
      unbrokenPhrase.className = "isu__closing-title-unbroken";
      unbrokenPhrase.textContent = joinedWords;
      mobileClosingTitle.append(unbrokenPhrase);
    }

    const isuItems = document.querySelector("[data-isu-items]");
    if (isuItems) {
      const issueCards = [];
      let openCardIndex = null;
      const setOpenCard = (nextIndex) => {
        openCardIndex = nextIndex;
        issueCards.forEach((card, cardIndex) => {
          const isOpen = cardIndex === openCardIndex;
          card.article.dataset.open = String(isOpen);
          card.toggle.setAttribute("aria-expanded", String(isOpen));
          card.panelInner.inert = !isOpen;
        });
      };

      isuContent.items.forEach((item, index) => {
        const article = document.createElement("article");
        article.className = "isu__card";
        article.dataset.open = "false";

        const number = document.createElement("span");
        number.className = "isu__number";
        number.setAttribute("aria-hidden", "true");
        number.textContent = item.number;

        const title = document.createElement("h3");
        title.className = "isu__card-title";
        title.textContent = item.title;

        const body = document.createElement("div");
        body.className = "isu__body";
        const text = document.createElement("p");
        text.className = "isu__text";
        text.textContent = item.text;

        const data = document.createElement("div");
        data.className = "isu__data";
        const dataLabel = document.createElement("span");
        dataLabel.className = "isu__data-label";
        dataLabel.textContent = item.dataLabel;
        const dataText = document.createElement("span");
        dataText.className = "isu__data-text";
        item.data.split(/(\*\*.*?\*\*)/g).forEach((part) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            const strong = document.createElement("strong");
            strong.textContent = part.slice(2, -2);
            dataText.append(strong);
          } else {
            dataText.append(document.createTextNode(part));
          }
        });

        const source = document.createElement("p");
        source.className = "isu__source";
        const sourceLabel = document.createElement("span");
        sourceLabel.textContent = isuContent.sourcePrefix;
        const sourceLink = document.createElement("a");
        sourceLink.href = item.sumberUrl;
        sourceLink.target = "_blank";
        sourceLink.rel = "noopener noreferrer";
        sourceLink.textContent = item.sumberLabel;
        source.append(sourceLabel, sourceLink);
        data.append(dataLabel, dataText, source);

        const sila = document.createElement("div");
        sila.className = "isu__sila";
        const silaTag = document.createElement("span");
        silaTag.className = "isu__sila-tag";
        silaTag.textContent = item.sila;
        const silaText = document.createElement("span");
        silaText.className = "isu__sila-text";
        silaText.textContent = item.silaText;
        sila.append(silaTag, silaText);
        const footer = document.createElement("div");
        footer.className = "isu__footer";
        const toggle = document.createElement("button");
        toggle.className = "isu__toggle";
        toggle.type = "button";
        toggle.id = `isu-toggle-${index + 1}`;
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-controls", `isu-panel-${index + 1}`);
        const toggleLabel = document.createElement("span");
        toggleLabel.textContent = "Data & Sila";
        const chevron = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        chevron.setAttribute("class", "isu__toggle-chevron");
        chevron.setAttribute("viewBox", "0 0 16 16");
        chevron.setAttribute("aria-hidden", "true");
        chevron.setAttribute("focusable", "false");
        const chevronPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        chevronPath.setAttribute("d", "m3 6 5 5 5-5");
        chevronPath.setAttribute("fill", "none");
        chevronPath.setAttribute("stroke", "currentColor");
        chevronPath.setAttribute("stroke-width", "1.5");
        chevronPath.setAttribute("stroke-linecap", "round");
        chevronPath.setAttribute("stroke-linejoin", "round");
        chevron.append(chevronPath);
        toggle.append(toggleLabel, chevron);
        const panel = document.createElement("div");
        panel.className = "isu__panel";
        panel.id = `isu-panel-${index + 1}`;
        panel.setAttribute("role", "region");
        panel.setAttribute("aria-labelledby", toggle.id);
        const panelInner = document.createElement("div");
        panelInner.className = "isu__panel-inner";
        panelInner.inert = true;
        panelInner.append(data, sila);
        panel.append(panelInner);
        toggle.addEventListener("click", () => {
          setOpenCard(openCardIndex === index ? null : index);
        });
        article.addEventListener("keydown", (event) => {
          if (event.key === "Escape" && openCardIndex === index && article.contains(event.target)) {
            event.preventDefault();
            setOpenCard(null);
            toggle.focus();
          }
        });
        footer.append(toggle, panel);
        body.append(text, footer);
        article.append(number, title, body);
        isuItems.append(article);
        issueCards.push({ article, toggle, panelInner });
      });
      setOpenCard(null);
    }
  }

  const budayaContent = window.contentBudaya;
  if (budayaContent) {
    document.querySelectorAll("[data-budaya-text]").forEach((element) => {
      const value = budayaContent[element.dataset.budayaText];
      if (typeof value === "string") element.textContent = value;
    });
    const budayaLink = document.querySelector("[data-budaya-link]");
    if (budayaLink) budayaLink.href = budayaContent.href;

    const panelRoot = document.querySelector("[data-budaya-panels]");
    if (panelRoot) {
      budayaContent.panels.forEach((item) => {
        const panel = document.createElement("article");
        panel.className = "budaya__panel";
        panel.tabIndex = 0;

        const imageWrap = document.createElement("div");
        imageWrap.className = "budaya__image-wrap";
        const image = document.createElement("img");
        image.className = "budaya__photo";
        image.src = item.photo;
        image.alt = item.alt;
        image.width = 800;
        image.height = 1200;
        image.loading = "lazy";
        image.addEventListener("error", () => imageWrap.classList.add("is-missing"), { once: true });
        const placeholder = document.createElement("span");
        placeholder.className = "budaya__placeholder";
        placeholder.textContent = budayaContent.fallbackPrefix + item.placeholder;
        imageWrap.append(image, placeholder);

        const overlay = document.createElement("div");
        overlay.className = "budaya__overlay";
        overlay.setAttribute("aria-hidden", "true");

        const content = document.createElement("div");
        content.className = "budaya__content";
        const base = document.createElement("div");
        base.className = "budaya__base";
        const type = document.createElement("p");
        type.className = "budaya__type";
        type.textContent = item.type;
        const name = document.createElement("h3");
        name.className = "budaya__name";
        name.textContent = item.name;
        const description = document.createElement("p");
        description.className = "budaya__description";
        description.textContent = item.description;
        base.append(type, name, description);

        const reveal = document.createElement("div");
        reveal.className = "budaya__reveal";
        const sila = document.createElement("span");
        sila.className = "budaya__sila";
        sila.textContent = item.sila;
        const message = document.createElement("p");
        message.className = "budaya__pesan";
        message.textContent = item.message;
        reveal.append(sila, message);

        content.append(base, reveal);
        panel.append(imageWrap, overlay, content);
        panelRoot.append(panel);
      });

    }
  }

  const etikaContent = window.contentEtika;
  if (etikaContent) {
    document.querySelectorAll("[data-etika-text]").forEach((element) => {
      const value = etikaContent[element.dataset.etikaText];
      if (typeof value === "string") element.textContent = value;
    });
    const etikaLink = document.querySelector("[data-etika-link]");
    if (etikaLink) etikaLink.href = etikaContent.href;

    const rowRoot = document.querySelector("[data-etika-items]");
    if (rowRoot) {
      etikaContent.items.forEach((item) => {
        const row = document.createElement("article");
        row.className = "etika__row";
        row.tabIndex = 0;

        const number = document.createElement("span");
        number.className = "etika__number";
        number.setAttribute("aria-hidden", "true");
        number.textContent = item.number;

        const main = document.createElement("div");
        main.className = "etika__main";
        const title = document.createElement("h3");
        title.className = "etika__row-title";
        title.textContent = item.title;
        const text = document.createElement("p");
        text.className = "etika__text";
        text.textContent = item.text;
        main.append(title, text);
        if (item.linkLabel && item.link) {
          const followup = document.createElement("a");
          followup.className = "etika__row-link";
          followup.href = item.link;
          followup.textContent = item.linkLabel;
          main.append(followup);
        }

        const sila = document.createElement("span");
        sila.className = "etika__sila";
        sila.textContent = item.sila;

        row.append(number, main, sila);
        rowRoot.append(row);
      });

    }
  }

  const makeNode = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  };
  const createRadioOption = ({ name, value, text, checked = false, labelClass, indicatorClass, textClass }) => {
    const label = makeNode("label", labelClass);
    const input = document.createElement("input");
    input.type = "radio";
    input.name = name;
    input.value = String(value);
    input.checked = checked;
    const indicator = makeNode("span", indicatorClass);
    indicator.setAttribute("aria-hidden", "true");
    const optionText = makeNode("span", textClass, text);
    label.classList.toggle("is-selected", checked);
    label.append(input, indicator, optionText);
    return { label, input };
  };
  const makeMark = (kind, className) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 20 20");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.classList.add(className);
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", kind === "check" ? "m4 10 4 4 8-8" : "m5 5 10 10m0-10L5 15");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "2");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.append(path);
    return svg;
  };

  const cekfaktaContent = window.contentCekfakta;
  if (cekfaktaContent) {
    document.querySelectorAll("[data-cekfakta-text]").forEach((el) => {
      const value = cekfaktaContent[el.dataset.cekfaktaText];
      if (typeof value === "string") el.textContent = value;
    });
    const previewLink = document.querySelector("[data-cekfakta-link]");
    if (previewLink) previewLink.href = cekfaktaContent.href;
    const page = cekfaktaContent.page;
    const valueAt = (path) => path.split(".").reduce((value, key) => value && value[key], cekfaktaContent);
    document.querySelectorAll("[data-cf-text]").forEach((el) => {
      const value = valueAt(el.dataset.cfText);
      if (typeof value === "string") el.textContent = value;
    });
    document.querySelectorAll("[data-cf-aria-label]").forEach((el) => {
      const value = valueAt(el.dataset.cfAriaLabel);
      if (typeof value === "string") el.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-cf-href]").forEach((el) => {
      const value = valueAt(el.dataset.cfHref);
      if (typeof value === "string") el.href = value;
    });
    const stepList = document.querySelector("[data-cf-steps]");
    if (stepList) {
      page.steps.items.forEach((item, index) => {
        const row = makeNode("li", "steps__item");
        row.style.setProperty("--i", String(index));
        const number = makeNode("span", "steps__number", String(index + 1).padStart(2, "0"));
        number.setAttribute("aria-hidden", "true");
        const title = makeNode("h3", "steps__title", item.title);
        const text = makeNode("p", "steps__text", item.text);
        row.append(number, title, text);
        stepList.append(row);
      });
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion || !("IntersectionObserver" in window)) stepList.classList.add("is-visible");
      else {
        const flowObserver = new IntersectionObserver((entries, observer) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            stepList.classList.add("is-visible");
            observer.disconnect();
          }
        }, { threshold: 0.12 });
        flowObserver.observe(stepList);
      }
    }
    const buildCard = (root, card, isHome, onAnswer, onReset) => {
      const old = isHome ? "cekfakta__" : "";
      root.classList.add("factcard");
      if (isHome) root.classList.add("cekfakta__card");
      const inner = makeNode("div", (old + "inner") + " factcard__inner");
      const front = makeNode("div", (old + "face " + old + "face--front") + " factcard__face factcard__face--front");
      const back = makeNode("div", (old + "face " + old + "face--back") + " factcard__face factcard__face--back");
      front.style.gridArea = back.style.gridArea = "1 / 1";
      front.append(makeNode("p", old + "claim-label factcard__claim-label", card.type));
      front.append(makeNode("blockquote", old + "claim factcard__claim", card.claim));
      front.append(makeNode("p", old + "question factcard__question", cekfaktaContent.question));
      const choices = makeNode("div", old + "choices factcard__choices");
      const hoax = makeNode("button", old + "choice factcard__choice", cekfaktaContent.hoaxChoice);
      const fact = makeNode("button", old + "choice factcard__choice", cekfaktaContent.factChoice);
      hoax.type = fact.type = "button";
      choices.append(hoax, fact);
      front.append(choices);
      back.setAttribute("aria-hidden", "true");
      back.inert = true;

      const result = makeNode("div", old + "result-row factcard__result-row");
      const verdict = makeNode("span", old + "verdict " + old + "verdict--" + card.verdict + " factcard__verdict factcard__verdict--" + card.verdict, card.verdict.toUpperCase());
      const resultText = makeNode("p", old + "guess-result factcard__guess-result");
      result.append(verdict, resultText);
      const facts = makeNode("h3", old + "facts-title factcard__facts-title", page.cards.factsHeading);
      facts.tabIndex = -1;
      back.append(result, facts, makeNode("p", old + "explanation factcard__explanation", card.explanation));
      back.append(makeNode("h4", old + "steps-title factcard__steps-title", page.cards.stepsHeading));
      const steps = makeNode("ol", old + "steps factcard__steps");
      card.steps.forEach((text) => steps.append(makeNode("li", "", text)));
      back.append(steps);
      const footer = makeNode("div", old + "back-footer factcard__back-footer");
      const source = makeNode("p", old + "source factcard__source");
      source.append(document.createTextNode(cekfaktaContent.sourcePrefix + " "));
      const sourceLink = makeNode("a", "", card.sourceLabel);
      sourceLink.href = card.sourceUrl;
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener noreferrer";
      source.append(sourceLink);
      const retry = makeNode("button", old + "retry factcard__retry", cekfaktaContent.retry);
      retry.type = "button";
      footer.append(source, retry);
      back.append(footer);
      root.append(inner);
      // Both faces share one grid cell, preserving the tallest side's height.
      inner.append(front, back);

      const flip = (guess) => {
        const correct = guess === card.verdict;
        resultText.textContent = correct ? cekfaktaContent.correctGuess : cekfaktaContent.incorrectGuess;
        front.setAttribute("aria-hidden", "true");
        front.inert = true;
        back.setAttribute("aria-hidden", "false");
        back.inert = false;
        root.classList.add("is-flipped");
        if (onAnswer) onAnswer(correct);
        requestAnimationFrame(() => facts.focus());
      };
      const reset = () => {
        root.classList.remove("is-flipped");
        back.setAttribute("aria-hidden", "true");
        back.inert = true;
        front.setAttribute("aria-hidden", "false");
        front.inert = false;
        if (onReset) onReset();
        requestAnimationFrame(() => hoax.focus());
      };
      hoax.addEventListener("click", () => flip("hoaks"));
      fact.addEventListener("click", () => flip("fakta"));
      retry.addEventListener("click", reset);
    };

    document.querySelectorAll("[data-cekfakta-card]").forEach((root) => {
      const live = document.querySelector("[data-cekfakta-live]");
      buildCard(root, cekfaktaContent.cards[0], true,
        (correct) => { if (live) live.textContent = (correct ? cekfaktaContent.correctGuess : cekfaktaContent.incorrectGuess) + " " + cekfaktaContent.verdictAnnouncement + cekfaktaContent.cards[0].verdict + "."; },
        () => { if (live) live.textContent = ""; });
    });

    const cardGrid = document.querySelector("[data-factcards]");
    if (cardGrid) {
      const dots = document.querySelector("[data-factcards-indicators]");
      if (dots) dots.setAttribute("aria-label", page.cards.indicatorsLabel);
      const answered = new Map();
      const paintProgress = () => {
        dots.replaceChildren();
        cekfaktaContent.cards.forEach((card, i) => {
          const dot = makeNode("span", "factcards__indicator");
          dot.setAttribute("role", "img");
          dot.setAttribute("aria-label", page.cards.indicatorLabel + " " + (i + 1) + ": " + (answered.has(i) ? (answered.get(i) ? page.cards.correctAnswerLabel : page.cards.incorrectAnswerLabel) : page.cards.unansweredLabel));
          if (answered.has(i)) {
            const correct = answered.get(i);
            dot.classList.add(correct ? "is-correct" : "is-incorrect");
            dot.append(makeMark(correct ? "check" : "cross", "factcards__indicator-icon"));
          } else dot.setAttribute("aria-hidden", "true");
          dots.append(dot);
        });
      };
      cekfaktaContent.cards.forEach((card, i) => {
        const root = makeNode("article", "factcard");
        root.dataset.cardIndex = String(i);
        buildCard(root, card, false, (correct) => { if (!answered.has(i)) answered.set(i, correct); paintProgress(); });
        cardGrid.append(root);
      });
      paintProgress();
    }

    const quizRoot = document.querySelector("[data-quiz-panel]");
    if (quizRoot) {
      const quiz = page.quiz;
      const live = document.querySelector("[data-quiz-live]");
      let questions = [];
      let current = 0;
      let score = 0;
      const shuffle = (list) => {
        const copy = list.slice();
        for (let i = copy.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      };
      const resultScreen = () => {
        quizRoot.replaceChildren();
        const result = makeNode("div", "quiz__result");
        result.append(makeNode("p", "quiz__score", score + "/" + questions.length));
        const message = score === 5 ? quiz.success : score >= 3 ? quiz.good : quiz.retry;
        result.append(makeNode("p", "quiz__result-message", message));
        const actions = makeNode("div", "quiz__result-actions");
        const retry = makeNode("button", "quiz__button quiz__button--check", quiz.retryButton);
        retry.type = "button";
        const commit = makeNode("a", "quiz__button quiz__button--next", quiz.commitLink);
        commit.href = "komitmen.html";
        actions.append(retry, commit);
        result.append(actions);
        quizRoot.append(result);
        if (live) live.textContent = quiz.finishedAnnouncement + " " + message + " " + quiz.scoreAnnouncementLabel + " " + score + " " + quiz.ofLabel + " " + questions.length + ".";
        retry.addEventListener("click", start);
        requestAnimationFrame(() => quizRoot.classList.add("is-entering"));
        retry.focus();
      };
      const showQuestion = () => {
        quizRoot.classList.remove("is-entering");
        const item = questions[current];
        quizRoot.replaceChildren();
        const progressLabel = makeNode("p", "quiz__progress-label", quiz.questionLabel + " " + (current + 1) + " " + quiz.ofLabel + " " + questions.length);
        const bar = makeNode("div", "quiz__progress");
        bar.setAttribute("role", "progressbar");
        bar.setAttribute("aria-valuemin", "0");
        bar.setAttribute("aria-valuemax", String(questions.length));
        bar.setAttribute("aria-valuenow", String(current + 1));
        bar.setAttribute("aria-label", progressLabel.textContent);
        const fill = makeNode("span", "quiz__progress-fill");
        fill.style.width = ((current + 1) / questions.length * 100) + "%";
        bar.append(fill);
        const fieldset = makeNode("fieldset", "quiz__fieldset");
        const legend = makeNode("legend", "quiz__question", item.question);
        legend.id = "quiz-question";
        legend.tabIndex = -1;
        fieldset.setAttribute("aria-labelledby", legend.id);
        const options = makeNode("div", "quiz__options");
        const controls = [];
        shuffle(item.options).forEach((option, index) => {
          const control = createRadioOption({ name: "cekfakta-answer", value: index, text: option.text, labelClass: "quiz__option", indicatorClass: "quiz__radio", textClass: "quiz__option-text" });
          const status = makeNode("span", "quiz__option-status");
          control.label.dataset.correct = option.correct ? "true" : "false";
          control.label.append(status);
          options.append(control.label);
          controls.push({ ...control, option, status });
          control.input.addEventListener("change", () => {
            controls.forEach((entry) => entry.label.classList.toggle("is-selected", entry.input.checked));
            check.disabled = false;
          });
        });
        fieldset.append(legend, options);
        const feedback = makeNode("div", "quiz__feedback");
        feedback.hidden = true;
        feedback.append(makeNode("p", "quiz__explanation", item.explanation));
        const buttons = makeNode("div", "quiz__controls");
        const check = makeNode("button", "quiz__button quiz__button--check", quiz.checkButton);
        check.type = "button";
        check.disabled = true;
        const next = makeNode("button", "quiz__button quiz__button--next", current === questions.length - 1 ? quiz.resultButton : quiz.nextButton);
        next.type = "button";
        next.hidden = true;
        buttons.append(check, next);
        quizRoot.append(progressLabel, bar, fieldset, feedback, buttons);
        let wasChecked = false;
        check.addEventListener("click", () => {
          const selected = controls.find((entry) => entry.input.checked);
          if (!selected || wasChecked) return;
          wasChecked = true;
          const correct = selected.option.correct === true;
          if (correct) score += 1;
          controls.forEach((entry) => {
            entry.input.disabled = true;
            if (entry.option.correct) {
              entry.label.classList.add("is-correct");
              entry.status.append(makeMark("check", "quiz__status-icon"), makeNode("span", "", quiz.correctFeedback));
            } else if (entry.input.checked) {
              entry.label.classList.add("is-incorrect");
              entry.status.append(makeMark("cross", "quiz__status-icon"), makeNode("span", "", quiz.incorrectFeedback));
            }
          });
          feedback.hidden = false;
          check.hidden = true;
          next.hidden = false;
          if (live) live.textContent = (correct ? quiz.correctFeedback : quiz.incorrectFeedback) + " " + item.explanation;
          next.focus();
        });
        next.addEventListener("click", () => {
          if (current === questions.length - 1) resultScreen();
          else {
            current += 1;
            showQuestion();
            requestAnimationFrame(() => quizRoot.querySelector(".quiz__question").focus());
          }
        });
        requestAnimationFrame(() => quizRoot.classList.add("is-entering"));
      };
      function start() {
        questions = quiz.items.slice();
        current = 0;
        score = 0;
        showQuestion();
      }
      start();
    }
  }
  const komitmenPageData = window.contentKomitmenPage;
  const komitmenPageRoot = document.querySelector("[data-komitmen-page]");
  if (komitmenPageData && komitmenPageRoot) {
    const makePledgeNode = (tag, className, text) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (typeof text === "string") node.textContent = text;
      return node;
    };
    const makePledgeLink = (label, href, className, external = false) => {
      const link = makePledgeNode("a", className, label);
      link.href = href;
      if (external) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
      return link;
    };
    const makePledgeHeader = (section, data, showLabel = true) => {
      const header = makePledgeNode("header", "pledge__section-header");
      if (showLabel && data.label) header.append(makePledgeNode("p", "pledge__eyebrow", data.label));
      const title = makePledgeNode("h2", "pledge__section-title", data.title);
      title.id = section.id + "-title";
      section.setAttribute("aria-labelledby", title.id);
      header.append(title);
      if (data.intro) header.append(makePledgeNode("p", "pledge__section-intro", data.intro));
      return header;
    };
    const makePledgeArrow = (className) => {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 20 20");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
      svg.classList.add(className);
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M3 10h12m-5-5 5 5-5 5");
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "currentColor");
      path.setAttribute("stroke-width", "1.8");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      svg.append(path);
      return svg;
    };
    const makePledgeSection = (id, classes, data, label = true) => {
      const section = makePledgeNode("section", classes);
      section.id = id;
      section.append(makePledgeHeader(section, data, label));
      komitmenPageRoot.append(section);
      return section;
    };

    const heroData = komitmenPageData.hero;
    const hero = makePledgeNode("section", "home-hero pledge__hero");
    hero.id = "pledge-hero";
    hero.setAttribute("aria-labelledby", "pledge-hero-title");
    const slides = makePledgeNode("div", "home-hero__slides");
    slides.setAttribute("aria-hidden", "true");
    ["one", "two", "three"].forEach((name) => slides.append(makePledgeNode("div", "home-hero__slide home-hero__slide--" + name)));
    const shade = makePledgeNode("div", "home-hero__shade");
    shade.setAttribute("aria-hidden", "true");
    const heroContent = makePledgeNode("div", "home-hero__content");
    heroContent.append(makePledgeNode("p", "home-hero__eyebrow", heroData.label));
    const heroTitle = makePledgeNode("h1", "", heroData.title);
    heroTitle.id = "pledge-hero-title";
    heroContent.append(heroTitle, makePledgeNode("p", "home-hero__subtitle", heroData.copy));
    heroContent.append(makePledgeLink(heroData.button, heroData.href, "home-hero__link"));
    const heroScroll = makePledgeLink("", heroData.href, "home-hero__scroll");
    heroScroll.setAttribute("aria-label", heroData.scrollLabel);
    const downArrow = makePledgeNode("img", "", "");
    downArrow.src = "assets/down-arrow.svg";
    downArrow.width = 26;
    downArrow.height = 26;
    downArrow.alt = "";
    heroScroll.append(downArrow);
    const photoNote = makePledgeNode("p", "pledge__hero-photo-note", heroData.photoPlaceholder);
    hero.append(slides, shade, heroContent, heroScroll, photoNote);
    komitmenPageRoot.append(hero);

    const pledgeData = komitmenPageData.pledge;
    const pledgeSection = makePledgeSection("kartu", "pledge__section pledge__section--paper pledge", pledgeData);
    const pledgeLayout = makePledgeNode("div", "pledge__layout");
    const pledgeForm = makePledgeNode("form", "pledge__form");
    pledgeForm.noValidate = true;
    const fieldset = makePledgeNode("fieldset", "pledge__fieldset");
    const legend = makePledgeNode("legend", "komitmen__legend", pledgeData.legend);
    const optionItems = [];
    pledgeData.commitments.forEach((text, index) => {
      const option = createRadioOption({
        name: "komitmen-page-choice",
        value: index,
        text,
        checked: index === 0,
        labelClass: "komitmen__option pledge__option",
        indicatorClass: "komitmen__indicator",
        textClass: "komitmen__option-text"
      });
      optionItems.push({ ...option, text });
      fieldset.append(option.label);
    });
    fieldset.prepend(legend);
    const nameField = makePledgeNode("div", "pledge__name-field");
    const nameLabel = makePledgeNode("label", "komitmen__label pledge__name-label", pledgeData.nameLabel);
    const nameInput = makePledgeNode("input", "komitmen__input pledge__name-input");
    nameInput.type = "text";
    nameInput.placeholder = pledgeData.namePlaceholder;
    nameInput.maxLength = pledgeData.nameMaxLength;
    nameInput.autocomplete = "off";
    nameInput.id = "komitmen-page-name";
    nameLabel.htmlFor = nameInput.id;
    nameField.append(nameLabel, nameInput);
    const controls = makePledgeNode("div", "pledge__controls");
    const downloadButton = makePledgeNode("button", "pledge__button pledge__button--primary", pledgeData.downloadButton);
    downloadButton.type = "button";
    const shareButton = makePledgeNode("button", "pledge__button pledge__button--secondary", pledgeData.shareButton);
    shareButton.type = "button";
    const copyButton = makePledgeNode("button", "pledge__button pledge__button--secondary", pledgeData.copyButton);
    copyButton.type = "button";
    controls.append(downloadButton, shareButton, copyButton);
    const shareFallback = makePledgeNode("p", "pledge__share-fallback", pledgeData.shareUnavailable);
    shareFallback.hidden = true;
    const actionStatus = makePledgeNode("p", "pledge__status", "");
    actionStatus.setAttribute("role", "status");
    actionStatus.setAttribute("aria-live", "polite");
    const announcement = makePledgeNode("p", "visually-hidden", "");
    announcement.setAttribute("aria-live", "polite");
    announcement.setAttribute("data-pledge-announcement", "");
    pledgeForm.append(fieldset, nameField, controls, shareFallback, actionStatus, announcement);

    const previewFigure = makePledgeNode("figure", "pledge__preview");
    const previewCard = makePledgeNode("div", "pledge__card komitmen__card");
    previewCard.setAttribute("aria-label", pledgeData.previewLabel);
    const logo = makePledgeNode("img", "pledge__logo komitmen__logo", "");
    logo.src = "assets/logo-mark.png";
    logo.alt = pledgeData.logoAlt;
    logo.width = 72;
    logo.height = 44;
    const cardCenter = makePledgeNode("div", "pledge__card-center komitmen__card-center");
    cardCenter.append(makePledgeNode("h3", "pledge__card-title komitmen__pledge-title", pledgeData.cardTitle));
    cardCenter.append(makePledgeNode("span", "pledge__card-rule komitmen__rule", ""));
    const previewPledge = makePledgeNode("p", "pledge__card-copy komitmen__pledge", pledgeData.commitments[0]);
    const cardFooter = makePledgeNode("div", "pledge__card-footer komitmen__card-footer");
    const previewName = makePledgeNode("p", "pledge__card-name komitmen__name", pledgeData.defaultName);
    const hashtag = makePledgeNode("p", "pledge__hashtag komitmen__hashtag", pledgeData.hashtag);
    cardFooter.append(previewName, hashtag);
    previewCard.append(logo, cardCenter, previewPledge, cardFooter);
    const figureCaption = makePledgeNode("figcaption", "pledge__caption komitmen__caption", pledgeData.previewLabel);
    previewFigure.append(previewCard, figureCaption);
    pledgeLayout.append(pledgeForm, previewFigure);
    pledgeSection.append(pledgeLayout);

    const selectedText = () => optionItems.find((item) => item.input.checked)?.text || pledgeData.commitments[0];
    const updateName = () => { previewName.textContent = nameInput.value.trim() || pledgeData.defaultName; };
    const captionText = () => pledgeData.captionTemplate.replace("{komitmen}", selectedText());
    let previewTimer = 0;
    optionItems.forEach((item) => item.input.addEventListener("change", () => {
      optionItems.forEach((choice) => choice.label.classList.toggle("is-selected", choice.input.checked));
      window.clearTimeout(previewTimer);
      previewPledge.classList.add("is-changing");
      previewTimer = window.setTimeout(() => {
        previewPledge.textContent = selectedText();
        previewPledge.classList.remove("is-changing");
      }, 200);
      announcement.textContent = pledgeData.changedAnnouncement;
    }));
    nameInput.addEventListener("input", updateName);
    nameInput.addEventListener("blur", () => {
      updateName();
      announcement.textContent = pledgeData.nameAnnouncement;
    });
    pledgeForm.addEventListener("submit", (event) => event.preventDefault());

    const canShareFiles = (() => {
      try {
        if (!("share" in navigator) || typeof navigator.canShare !== "function" || typeof File === "undefined") return false;
        const testFile = new File([new Blob([""])], "kartu-komitmen.png", { type: "image/png" });
        return navigator.canShare({ files: [testFile] });
      } catch (_) { return false; }
    })();
    shareButton.hidden = !canShareFiles;
    shareFallback.hidden = canShareFiles;

    const wrapCanvasText = (context, text, maxWidth) => {
      const output = [];
      let line = "";
      text.split(/\s+/).forEach((word) => {
        const candidate = line ? line + " " + word : word;
        if (!line || context.measureText(candidate).width <= maxWidth) {
          line = candidate;
        } else {
          output.push(line);
          line = word;
        }
      });
      if (line) output.push(line);
      return output;
    };
    const loadPledgeLogo = () => new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("Logo gagal dimuat"));
      image.src = "assets/logo-mark.png";
      if (image.complete && image.naturalWidth) resolve(image);
    });
    const createPledgeBlob = async () => {
      if (document.fonts?.ready) await document.fonts.ready;
      const image = await loadPledgeLogo();
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1920;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas tidak tersedia");
      context.fillStyle = "#1B1A17";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.strokeStyle = "#C9A24B";
      context.lineWidth = 3;
      context.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);
      const logoWidth = 260;
      const logoHeight = logoWidth * image.naturalHeight / image.naturalWidth;
      context.drawImage(image, (canvas.width - logoWidth) / 2, 180, logoWidth, logoHeight);

      context.textAlign = "center";
      context.textBaseline = "top";
      context.fillStyle = "#F3ECDD";
      context.font = '600 84px "Fraunces", Georgia, serif';
      const titleLines = wrapCanvasText(context, pledgeData.cardTitle, 850);
      let y = 560;
      titleLines.forEach((line) => { context.fillText(line, canvas.width / 2, y); y += 104; });
      y += 44;
      context.fillStyle = "#E0AA1E";
      context.fillRect((canvas.width - 120) / 2, y, 120, 3);
      y += 74;
      context.fillStyle = "rgba(243,236,221,0.9)";
      context.font = '400 44px "DM Sans", Arial, sans-serif';
      const pledgeLines = wrapCanvasText(context, selectedText(), 850);
      pledgeLines.forEach((line) => { context.fillText(line, canvas.width / 2, y); y += 62; });

      context.textBaseline = "alphabetic";
      context.fillStyle = "#E0AA1E";
      context.font = 'italic 64px "Fraunces", Georgia, serif';
      const maxNameWidth = 850;
      let cardName = nameInput.value.trim() || pledgeData.defaultName;
      while (context.measureText(cardName).width > maxNameWidth && cardName.length > 1) cardName = cardName.slice(0, -2) + "…";
      context.fillText(cardName, canvas.width / 2, 1635);
      context.fillStyle = "rgba(243,236,221,0.7)";
      context.font = '400 32px "DM Sans", Arial, sans-serif';
      const tag = pledgeData.hashtag;
      const tracking = 4;
      const tagWidth = context.measureText(tag).width + (Array.from(tag).length - 1) * tracking;
      let x = (canvas.width - tagWidth) / 2;
      Array.from(tag).forEach((character) => {
        context.fillText(character, x + context.measureText(character).width / 2, 1770);
        x += context.measureText(character).width + tracking;
      });
      return new Promise((resolve, reject) => {
        try {
          canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Canvas tidak dapat diekspor")), "image/png");
        } catch (error) { reject(error); }
      });
    };
    const savePledgeBlob = (blob) => {
      const url = URL.createObjectURL(blob);
      const download = makePledgeNode("a", "visually-hidden");
      download.href = url;
      download.download = "kartu-komitmen.png";
      document.body.append(download);
      download.click();
      download.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    downloadButton.addEventListener("click", async () => {
      actionStatus.textContent = "";
      try {
        const blob = await createPledgeBlob();
        savePledgeBlob(blob);
        actionStatus.textContent = pledgeData.downloadSuccess;
      } catch (_) { actionStatus.textContent = pledgeData.downloadFailure; }
    });
    shareButton.addEventListener("click", async () => {
      actionStatus.textContent = "";
      try {
        if (!canShareFiles) throw new Error("Berbagi tidak tersedia");
        const blob = await createPledgeBlob();
        const file = new File([blob], "kartu-komitmen.png", { type: "image/png" });
        if (!navigator.canShare({ files: [file] })) throw new Error("Jenis berkas tidak didukung");
        await navigator.share({ files: [file], text: captionText() });
        actionStatus.textContent = pledgeData.shareSuccess;
      } catch (error) {
        if (error.name !== "AbortError") actionStatus.textContent = pledgeData.shareFailure;
      }
    });
    const copyWithFallback = async (text) => {
      if (navigator.clipboard?.writeText) {
        try { await navigator.clipboard.writeText(text); return true; } catch (_) { /* Coba salin manual di bawah. */ }
      }
      const textarea = makePledgeNode("textarea", "");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      textarea.style.opacity = "0";
      document.body.append(textarea);
      textarea.select();
      let copied = false;
      try { copied = document.execCommand("copy"); } catch (_) { copied = false; }
      textarea.remove();
      return copied;
    };
    copyButton.addEventListener("click", async () => {
      actionStatus.textContent = "";
      actionStatus.textContent = await copyWithFallback(captionText()) ? pledgeData.copySuccess : pledgeData.copyFailure;
    });

    const shareData = komitmenPageData.share;
    const shareSection = makePledgeSection("berbagi", "pledge__section pledge__section--white share", shareData);
    const shareSteps = makePledgeNode("ol", "share__steps");
    shareData.steps.forEach((item, index) => {
      const step = makePledgeNode("li", "share__step");
      step.append(makePledgeNode("span", "share__number", String(index + 1).padStart(2, "0")));
      step.append(makePledgeNode("h3", "share__step-title", item.title), makePledgeNode("p", "share__step-copy", item.copy));
      shareSteps.append(step);
    });
    const shareNote = makePledgeNode("p", "share__note", shareData.note);
    const socialNav = makePledgeNode("nav", "share__accounts");
    socialNav.setAttribute("aria-label", shareData.accountsLabel);
    const socialLinks = (window.contentFooter?.social || []).filter((item) => item.url);
    socialLinks.forEach((item) => socialNav.append(makePledgeLink(item.name, item.url, "share__account-link", true)));
    socialNav.hidden = socialLinks.length === 0;
    shareSection.append(shareSteps, shareNote, socialNav);

    const discussionData = komitmenPageData.discussion;
    const discussion = makePledgeSection("diskusi", "pledge__section pledge__section--paper discuss", discussionData);
    const discussionPanel = makePledgeNode("div", "discuss__panel");
    const questions = makePledgeNode("ul", "discuss__questions");
    discussionData.questions.forEach((question) => questions.append(makePledgeNode("li", "", question)));
    discussionPanel.append(questions);
    if (!discussionData.formUrl || discussionData.formUrl.includes("[")) {
      discussionPanel.append(makePledgeNode("p", "discuss__form-unavailable", discussionData.formUnavailable));
    } else {
      const formLink = makePledgeLink(discussionData.formButton, discussionData.formUrl, "discuss__form-link", true);
      formLink.append(makePledgeArrow("discuss__arrow"));
      discussionPanel.append(formLink);
    }
    discussionPanel.append(makePledgeNode("p", "discuss__note", discussionData.replyNote));
    discussion.append(discussionPanel);

    const aboutData = komitmenPageData.about;
    const about = makePledgeSection("tentang", "pledge__section pledge__section--white about", aboutData);
    const aboutGrid = makePledgeNode("div", "about__grid");
    aboutData.items.forEach((item) => {
      const entry = makePledgeNode("article", "about__item");
      entry.append(makePledgeNode("h3", "about__item-title", item.title), makePledgeNode("p", "about__item-copy", item.copy));
      aboutGrid.append(entry);
    });
    about.append(aboutGrid, makePledgeNode("p", "about__issue-note", aboutData.issueNote));
    const siteNav = makePledgeNode("nav", "about__pages");
    siteNav.setAttribute("aria-label", "Navigasi lima halaman proyek");
    const sitePages = makePledgeNode("ol", "about__page-list");
    (window.SITE_CONTENT?.pages || []).forEach((item, index) => {
      const li = makePledgeNode("li", "about__page-item");
      li.append(makePledgeLink(String(index + 1).padStart(2, "0") + " " + item.title, item.url, "about__page-link"));
      sitePages.append(li);
    });
    siteNav.append(sitePages);
    about.append(siteNav);

    const teamData = komitmenPageData.team;
    const team = makePledgeSection("tim", "pledge__section pledge__section--paper team", teamData);
    const teamGrid = makePledgeNode("div", "team__grid");
    teamData.members.forEach((member) => {
      const card = makePledgeNode("article", "team__member");
      const avatar = makePledgeNode("div", "team__avatar");
      const initials = member.name.replace(/[^\p{L} ]/gu, " ").trim().split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase() || "N";
      avatar.append(makePledgeNode("span", "team__initials", initials));
      if (member.photo) {
        const photo = makePledgeNode("img", "team__photo", "");
        photo.src = member.photo;
        photo.alt = "Foto " + member.name;
        photo.addEventListener("error", () => photo.remove());
        avatar.append(photo);
      }
      card.append(avatar, makePledgeNode("h3", "team__name", member.name), makePledgeNode("p", "team__role", member.role));
      const pageTag = makePledgeNode("span", "sila-tag team__page-tag", teamData.pageLabel + " " + member.page);
      card.append(pageTag);
      teamGrid.append(card);
    });
    team.append(teamGrid, makePledgeNode("p", "team__caption", teamData.caption));

    const sourceData = komitmenPageData.sources;
    const sources = makePledgeSection("sumber", "pledge__section pledge__section--white sources", sourceData, false);
    const sourceColumns = makePledgeNode("div", "sources__columns");
    const sourceColumn = makePledgeNode("section", "sources__column");
    const sourceHeading = makePledgeNode("h3", "sources__column-title", sourceData.sourcesTitle);
    const sourceList = makePledgeNode("ul", "sources__list");
    sourceData.links.forEach((item) => {
      const li = makePledgeNode("li", "sources__item");
      li.append(makePledgeLink(item.label, item.url, "sources__link", true));
      sourceList.append(li);
    });
    sourceColumn.append(sourceHeading, sourceList);
    const creditColumn = makePledgeNode("section", "sources__column");
    creditColumn.append(makePledgeNode("h3", "sources__column-title", sourceData.creditsTitle));
    const creditList = makePledgeNode("ul", "sources__credits");
    sourceData.credits.forEach((item) => creditList.append(makePledgeNode("li", "", item)));
    creditColumn.append(creditList);
    sourceColumns.append(sourceColumn, creditColumn);
    sources.append(sourceColumns);

    const closingData = komitmenPageData.closing;
    const closing = makePledgeNode("section", "komitmen-closing");
    closing.id = "penutup-komitmen";
    closing.setAttribute("aria-labelledby", "komitmen-closing-title");
    const closingInner = makePledgeNode("div", "komitmen-closing__inner");
    closingInner.append(makePledgeNode("span", "komitmen-closing__rule", ""));
    const closingTitle = makePledgeNode("h2", "komitmen-closing__title", closingData.title);
    closingTitle.id = "komitmen-closing-title";
    closingInner.append(closingTitle, makePledgeNode("p", "komitmen-closing__copy", closingData.copy));
    const closingLink = makePledgeLink(closingData.button, closingData.href, "komitmen-closing__button");
    closingLink.append(makePledgeArrow("komitmen-closing__arrow"));
    closingInner.append(closingLink);
    closing.append(closingInner);
    komitmenPageRoot.append(closing);
  }
  const komitmenContent = window.contentKomitmen;
  if (komitmenContent) {
    document.querySelectorAll("[data-komitmen-text]").forEach((element) => {
      const value = komitmenContent[element.dataset.komitmenText];
      if (typeof value === "string") element.textContent = value;
    });

    const form = document.querySelector("[data-komitmen-form]");
    const optionsRoot = document.querySelector("[data-komitmen-options]");
    const nameLabel = document.querySelector("[data-komitmen-name-label]");
    const nameInput = document.querySelector("[data-komitmen-name]");
    const pledge = document.querySelector("[data-komitmen-pledge]");
    const previewName = document.querySelector("[data-komitmen-card-name]");
    const nameAnnouncement = document.querySelector("[data-komitmen-name-announcement]");
    const commitLink = document.querySelector("[data-komitmen-link]");
    const logo = document.querySelector(".komitmen__logo");
    if (commitLink) commitLink.href = komitmenContent.href;
    if (logo) logo.alt = komitmenContent.logoAlt;
    if (nameLabel && nameInput) {
      nameLabel.textContent = komitmenContent.nameLabel;
      nameLabel.htmlFor = "komitmen-preview-name";
      nameInput.id = "komitmen-preview-name";
      nameInput.placeholder = komitmenContent.namePlaceholder;
    }

    if (form && optionsRoot && pledge && previewName && nameInput) {
      const selectedOptions = [];
      komitmenContent.commitments.forEach((text, index) => {
        const { label, input } = createRadioOption({
          name: "komitmen-preview-choice",
          value: index,
          text,
          checked: index === 0,
          labelClass: "komitmen__option",
          indicatorClass: "komitmen__indicator",
          textClass: "komitmen__option-text"
        });
        optionsRoot.append(label);
        selectedOptions.push({ input, label, text });
      });

      const legend = document.createElement("legend");
      legend.className = "komitmen__legend";
      legend.textContent = komitmenContent.legend;
      optionsRoot.prepend(legend);
      pledge.textContent = selectedOptions[0]?.text || "";
      previewName.textContent = komitmenContent.defaultName;

      let pledgeTimer = 0;
      selectedOptions.forEach(({ input, label, text }) => {
        input.addEventListener("change", () => {
          selectedOptions.forEach((option) => option.label.classList.toggle("is-selected", option.input.checked));
          window.clearTimeout(pledgeTimer);
          pledge.classList.add("is-changing");
          pledgeTimer = window.setTimeout(() => {
            pledge.textContent = text;
            pledge.classList.remove("is-changing");
          }, 200);
        });
      });

      nameInput.addEventListener("input", () => {
        previewName.textContent = nameInput.value.trim() || komitmenContent.defaultName;
      });
      nameInput.addEventListener("blur", () => {
        if (nameAnnouncement) nameAnnouncement.textContent = `${komitmenContent.nameAnnouncementPrefix}${nameInput.value.trim() || komitmenContent.defaultName}`;
      });
      form.addEventListener("submit", (event) => event.preventDefault());
    }

  }

  const penutupContent = window.contentPenutup;
  if (penutupContent) {
    document.querySelectorAll("[data-penutup-text]").forEach((element) => {
      const value = penutupContent[element.dataset.penutupText];
      if (typeof value === "string") element.textContent = value;
    });
    const penutupLink = document.querySelector("[data-penutup-link]");
    if (penutupLink) penutupLink.href = penutupContent.href;
  }

  // Stagger visible page content as each section enters the viewport.
  const revealGroups = [
    [".isu__intro > *", 80, 0],
    [".isu__card, .isu__note", 90, 0],
    [".isu__closing-content > *, .isu__closing-rule", 80, 0],
    [".budaya__eyebrow, .budaya__title, .budaya__intro p, .budaya__button", 80, 0],
    [".budaya__panel", 90, 0],
    [".rb-card", 90, 0],
    [".bd-section__header > *", 90, 0],
    [".fc-grid--enhanced .fc-card, .fc-grid--fallback .fc-card", 100, 0],
    [".bd-guideline", 120, 0],
    [".fm-card", 100, 0],
    [".fm-score, .fm-finish", 100, 0],
    [".bd-body #site-footer", 100, 0],
    [".etika__eyebrow, .etika__title, .etika__intro", 80, 0],
    [".etika__row", 100, 0],
    [".etika__closing-text, .etika__closing-rule, .etika__button", 80, 0],
    [".etp-section__header > *, .etp-prose > *", 90, 0],
    [".etp-sila-card, .etp-local-card", 100, 0],
    [".etp-closing__inner > *", 100, 0],
    [".et-page #site-footer", 100, 0],
    [".cekfakta-page__section-header > *", 80, 0],
    [".factcard, .quiz__panel, .cekfakta-page__closing-inner > *", 100, 0],
    [".cekfakta__card", 100, 100],
    [".cekfakta__closing-text, .cekfakta__button", 80, 0],
    [".komitmen-page .home-hero__content > *, .komitmen-page .pledge__hero .home-hero__scroll, .komitmen-page .pledge__hero-photo-note", 100, 0],
    [".komitmen-page .pledge__section-header > *", 80, 0],
    [".komitmen-page .pledge__form > *, .komitmen-page .pledge__preview", 100, 0],
    [".komitmen-page .share__step, .komitmen-page .share__note, .komitmen-page .share__accounts", 100, 0],
    [".komitmen-page .discuss__panel, .komitmen-page .about__item, .komitmen-page .team__member, .komitmen-page .sources__column", 100, 0],
    [".komitmen-page .about__issue-note, .komitmen-page .about__pages, .komitmen-page .team__caption", 100, 0],
    [".komitmen-page .komitmen-closing__inner > *", 100, 0],
    [".komitmen-page #site-footer", 100, 0],
    [".komitmen__eyebrow, .komitmen__title, .komitmen__intro, .komitmen__fieldset, .komitmen__name-field, .komitmen__button", 80, 0],
    [".komitmen__preview", 80, 120],
    [".penutup__item", 100, 0],
    [".home-content .page-shell > *", 90, 0]
  ];
  const revealElements = new Set();
  revealGroups.forEach(([selector, stagger, initialDelay]) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      if (revealElements.has(element)) return;
      revealElements.add(element);
      element.classList.add("scroll-reveal");
      element.style.setProperty("--reveal-delay", `${initialDelay + index * stagger}ms`);
    });
  });

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          const delay = Number.parseInt(entry.target.style.getPropertyValue("--reveal-delay"), 10) || 0;
          window.setTimeout(() => entry.target.style.removeProperty("--reveal-delay"), delay + 700);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
      element.style.removeProperty("--reveal-delay");
    });
  }

  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const currentPage = site.pages.find((page) => page.url === currentFile) || site.pages[0];
  const nextPage = currentPage.id === "komitmen" ? site.pages[0] : site.pages[site.pages.indexOf(currentPage) + 1];
  const headerRoot = document.getElementById("site-header");
  const footerRoot = document.getElementById("site-footer");

  if (headerRoot) {
    headerRoot.className = "site-header";
    headerRoot.innerHTML = `
      <div class="site-header__bar">
        <button class="site-header__menu-button" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="menu-panel">
          <span class="menu-icon" aria-hidden="true"><img class="menu-icon__image" src="assets/iconMenu.svg" width="30" height="25" alt=""><span></span><span></span><span></span></span>
        </button>
        <a class="site-logo" href="index.html" aria-label="${site.name}, beranda">
          <img class="site-logo__full" src="assets/logo.png" width="250" height="80" alt="${site.name}" fetchpriority="high">
          <img class="site-logo__mark" src="assets/logo-mark.png" width="75" height="44" alt="" aria-hidden="true">
        </a>
        <a class="site-header__cta" href="${nextPage.url}">
          <span class="site-header__cta-label"><span class="site-header__cta-long">${currentPage.cta}</span><span class="site-header__cta-short">${currentPage.shortCta}</span></span>
        </a>
      </div>`;

    const menuButton = headerRoot.querySelector(".site-header__menu-button");
    const menuPanel = document.createElement("section");
    menuPanel.className = "menu-panel";
    menuPanel.id = "menu-panel";
    menuPanel.setAttribute("role", "dialog");
    menuPanel.setAttribute("aria-modal", "true");
    menuPanel.setAttribute("aria-label", "Menu navigasi");
    menuPanel.setAttribute("aria-hidden", "true");
    menuPanel.inert = true;
    menuPanel.innerHTML = `
      <div class="menu-panel__topbar">
        <button class="menu-panel__close" type="button" aria-label="Tutup menu"><span class="menu-panel__close-icon" aria-hidden="true"><span></span><span></span></span></button>
      </div>
      <div class="menu-panel__content">
        <nav class="menu-panel__nav" aria-label="Halaman situs"><ol class="menu-panel__list">${site.pages.map((page, i) => `
          <li class="menu-panel__item" style="--menu-index:${i}"><a class="menu-panel__link" href="${page.url}"${page.url === currentPage.url ? ' aria-current="page"' : ""}>
            <span class="menu-panel__number"><span>${String(i + 1).padStart(2, "0")}</span>${page.url === currentPage.url ? '<span class="menu-panel__active-dot" aria-hidden="true"></span>' : ""}</span>
            <span class="menu-panel__label">${page.title}</span>
          </a></li>`).join("")}</ol></nav>
      </div>`;
    document.body.insertBefore(menuPanel, footerRoot || null);
    const menuLinks = [...menuPanel.querySelectorAll("a")];
    let isOpen = false;
    let lockedScrollY = 0;
    let bodyLockStyles = null;
    let scrollBehaviorBeforeMenu = "";
    const backgroundStates = new Map();
    const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function setMenu(open) {
      if (open === isOpen) return;
      const scrollAtOpen = open ? window.scrollY : lockedScrollY;
      isOpen = open;
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
      menuPanel.setAttribute("aria-hidden", String(!open));
      menuPanel.inert = !open;
      menuPanel.classList.toggle("is-open", open);
      document.documentElement.classList.toggle("menu-open", open);
      document.body.classList.toggle("menu-open", open);
      if (open) {
        lockedScrollY = scrollAtOpen;
        bodyLockStyles = {
          position: document.body.style.position,
          top: document.body.style.top,
          left: document.body.style.left,
          right: document.body.style.right,
          width: document.body.style.width
        };
        scrollBehaviorBeforeMenu = document.documentElement.style.scrollBehavior;
        document.body.style.position = "fixed";
        document.body.style.top = `-${lockedScrollY}px`;
        document.body.style.left = "0";
        document.body.style.right = "0";
        document.body.style.width = "100%";
        [...document.body.children].forEach((element) => {
          if (element === menuPanel) return;
          backgroundStates.set(element, {
            inert: element.inert,
            ariaHidden: element.getAttribute("aria-hidden")
          });
          element.inert = true;
          element.setAttribute("aria-hidden", "true");
        });
        requestAnimationFrame(() => menuPanel.querySelector(".menu-panel__close").focus({ preventScroll: true }));
      } else {
        [...backgroundStates.entries()].forEach(([element, state]) => {
          element.inert = state.inert;
          if (state.ariaHidden === null) element.removeAttribute("aria-hidden");
          else element.setAttribute("aria-hidden", state.ariaHidden);
        });
        backgroundStates.clear();
        document.body.style.position = bodyLockStyles.position;
        document.body.style.top = bodyLockStyles.top;
        document.body.style.left = bodyLockStyles.left;
        document.body.style.right = bodyLockStyles.right;
        document.body.style.width = bodyLockStyles.width;
        bodyLockStyles = null;
        menuButton.focus({ preventScroll: true });
        document.documentElement.style.scrollBehavior = "auto";
        window.scrollTo(0, lockedScrollY);
        document.documentElement.style.scrollBehavior = scrollBehaviorBeforeMenu;
        scrollBehaviorBeforeMenu = "";
      }
    }

    menuButton.addEventListener("click", () => setMenu(!isOpen));
    menuPanel.querySelector(".menu-panel__close").addEventListener("click", () => setMenu(false));
    menuPanel.addEventListener("click", (event) => {
      if (!event.target.closest(".menu-panel__nav, .menu-panel__close")) setMenu(false);
    });
    menuLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (event) => {
      if (!isOpen) return;
      if (event.key === "Escape") { event.preventDefault(); setMenu(false); return; }
      if (event.key === "Tab") {
        const focusables = [...menuPanel.querySelectorAll(focusableSelector)];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        else if (!menuPanel.contains(document.activeElement)) { event.preventDefault(); first.focus(); }
      }
    });

    let scheduled = false;
    let compact = false;
    function updateHeader() {
      // Hysteresis avoids repeated resize toggles around the scroll threshold.
      if (!compact && window.scrollY > 48) compact = true;
      else if (compact && window.scrollY < 20) compact = false;
      headerRoot.classList.toggle("is-compact", compact);
      scheduled = false;
    }
    window.addEventListener("scroll", () => {
      if (!scheduled) { scheduled = true; requestAnimationFrame(updateHeader); }
    }, { passive: true });
    updateHeader();
  }

  if (footerRoot) {
    const footerContent = window.contentFooter;
    if (footerContent) {
      const createFooterElement = (tag, className, value) => {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (typeof value === "string") element.textContent = value;
        return element;
      };
      footerRoot.className = "footer";
      const inner = createFooterElement("div", "footer__inner");
      const columns = createFooterElement("div", "footer__columns");

      const brand = createFooterElement("div", "footer__brand");
      const logoBox = createFooterElement("div", "footer__logo-box");
      const logo = createFooterElement("img", "footer__logo");
      logo.src = "assets/logo.png";
      logo.alt = footerContent.logoAlt;
      logo.width = 300;
      logo.height = 96;
      logoBox.append(logo);
      brand.append(logoBox,
        createFooterElement("p", "footer__subtitle", footerContent.subtitle),
        createFooterElement("p", "footer__project-note", footerContent.projectNote));

      const navColumn = createFooterElement("div", "footer__nav-column");
      const navTitle = createFooterElement("h2", "footer__column-title", footerContent.exploreTitle);
      const nav = createFooterElement("nav", "footer__nav");
      nav.setAttribute("aria-label", footerContent.navLabel);
      const navList = createFooterElement("ul", "footer__link-list");
      site.pages.forEach((page) => {
        const listItem = createFooterElement("li", "footer__list-item");
        const link = createFooterElement("a", "footer__link", page.title);
        link.href = page.url;
        if (page.url === currentPage.url) link.setAttribute("aria-current", "page");
        listItem.append(link);
        navList.append(listItem);
      });
      nav.append(navList);
      navColumn.append(navTitle, nav);

      const socialColumn = createFooterElement("div", "footer__social-column");
      const socialTitle = createFooterElement("h2", "footer__column-title", footerContent.followTitle);
      const socialList = createFooterElement("ul", "footer__social");
      footerContent.social.forEach((item) => {
        const listItem = createFooterElement("li", "footer__list-item");
        if (item.url && item.url !== "#") {
          const link = createFooterElement("a", "footer__link", item.name);
          link.href = item.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          listItem.append(link);
        } else {
          listItem.append(createFooterElement("span", "footer__social-placeholder", item.name));
        }
        socialList.append(listItem);
      });
      socialColumn.append(socialTitle, socialList, createFooterElement("p", "footer__hashtag", footerContent.hashtag));
      columns.append(brand, navColumn, socialColumn);

      const bottom = createFooterElement("div", "footer__bottom");
      const credits = createFooterElement("div", "footer__credit");
      credits.append(createFooterElement("p", "footer__copyright", footerContent.hakCipta));
      const legal = createFooterElement("div", "footer__legal");
      const toTop = createFooterElement("a", "footer__top-link", footerContent.kembaliKeAtas);
      toTop.href = "#";
      const topArrow = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      topArrow.setAttribute("viewBox", "0 0 16 16");
      topArrow.setAttribute("aria-hidden", "true");
      topArrow.setAttribute("focusable", "false");
      topArrow.innerHTML = '<path d="M8 13V3m-4 4 4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/>';
      toTop.append(topArrow);
      toTop.addEventListener("click", (event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      });
      legal.append(toTop);
      bottom.append(credits, legal);
      inner.append(columns, bottom);
      footerRoot.replaceChildren(inner);
    }
  }
})();







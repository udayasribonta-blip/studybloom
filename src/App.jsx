import AboutStudyBloom from "./AboutStudyBloom.jsx";
import { syllabusModules } from "./syllabus.js";
import syllabusFiles from "virtual:syllabus-library";
import { useEffect, useState } from "react";
import { subjects, marks, questions as base } from "./data.js";
import { iot4 } from "./data4.js";
import { iot56 } from "./data6.js";
import { iot8 } from "./data8.js";
import { iot9 } from "./data9.js";
import { os2 } from "./os2.js";
import { os4 } from "./os4.js";
import { os56 } from "./os5-6.js";
import { aiml2 } from "./aiml2.js";
import { aiml4 } from "./aiml4.js";
import { aiml56 } from "./aiml56.js";
import { aiml56Earlier } from "./aiml56-earlier.js";
import { askTutor, loadTutorMessages, saveTutorMessage, supabaseConfigured } from "./supabase.js";

const bySourceQuestionNumber = (items) => [...items].sort((a, b) => {
  const number = (item) => Number(item.q.match(/^Q(\d+)\./)?.[1] ?? 0);
  return number(a) - number(b);
});

const aiml56All = [
  ...bySourceQuestionNumber(aiml56Earlier),
  ...bySourceQuestionNumber(aiml56),
].map((item, index) => ({
  ...item,
  q: `Q${index + 1}. ${item.q.replace(/^Q\d+\.\s*/, "")}`,
  setLabel: index < aiml56Earlier.length ? "Set 1" : "Set 2",
}));

const questions = [
  ...base,
  ...iot4,
  ...iot56,
  ...iot8,
  ...iot9,
  ...os2,
  ...os4,
  ...os56,
  ...aiml2,
  ...aiml4,
  ...aiml56All,
];

// Only topics explicitly added here appear under "Imp topics".
const importantTopics = {
  "OOPs through Java": [],
  "Embedded Systems with IoT": [],
  "Mathematics for DS & Analytics": [],
  "Operating Systems": [],
  "AI & Machine Learning": [],
};

const projectIcons = {
  "git-vcs-lab": "M6 3v12a4 4 0 0 0 4 4h3 M6 8h7a4 4 0 0 1 4 4v2 M4 3a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M15 16a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M13 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
  "novacart-ecommerce": "M3 4h3l2 11h10l3-8H7 M9 20h.01 M18 20h.01",
  "quiz-app-react": "M5 3h14v18H5z M9 8h6 M9 12h6 M9 16h3",
  "personal-expense-management-system": "M3 7h17v13H3z M3 7l13-4v4 M15 12h6v5h-6z",
  "y25-le": "M4 20V10 M10 20V5 M16 20v-8 M3 21h18",
  "HTML-Project": "M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16",
  "desktop-tutorial": "M3 4h18v13H3z M8 21h8 M12 17v4"
};

function ProjectIcon({ repo }) {
  return (
    <span className="project-icon" data-project={repo} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={projectIcons[repo] || "M8 7l-5 5 5 5 M16 7l5 5-5 5"} />
      </svg>
    </span>
  );
}

const frontEndProjects = [
  { title: "Git VCS Lab", repo: "git-vcs-lab" },
  { title: "NovaCart E-commerce", repo: "novacart-ecommerce" },
  { title: "Quiz App React", repo: "quiz-app-react" },
  { title: "Personal Expense Management System", repo: "personal-expense-management-system" },
  { title: "Y25 LE", repo: "y25-le" },
  { title: "HTML Project", repo: "HTML-Project" },
  { title: "Desktop Tutorial", repo: "desktop-tutorial" },
];

const frontEndPdfs = [
  { title: "FEDF DB-M4 (Part-1)", file: "FEDF DB-M4 (Part-1).pdf" },
  { title: "FEDF DB-M4 (Part-2)", file: "FEDF DB-M4 (Part-2).pdf" },
  { title: "FEDF DB-M4 (Part-3)", file: "FEDF DB-M4 (Part-3).pdf" },
  { title: "FEDF DB-M4 (Part-4)", file: "FEDF DB-M4 (Part-4).pdf" },
  { title: "FEDF DB-M4 (Part-5)", file: "FEDF DB-M4 (Part-5).pdf" },
  { title: "FEDF DB-M4 (Part-6)", file: "FEDF DB-M4 (Part-6).pdf" },
  { title: "FEDF DB-M4 (Part-7)", file: "FEDF DB-M4 (Part-7).pdf" },
  { title: "FEDF DB-M4 (Part-8)", file: "FEDF DB-M4 (Part-8).pdf" },
  { title: "FEDF DB-M4 (Part-9)", file: "FEDF DB-M4 (Part-9).pdf" },
  { title: "FEDF React M-3 (Part-5)", file: "FEDF React M-3 (Part-5).pdf" },
  { title: "FEDF React-M3 (Part-6)", file: "FEDF React-M3 (Part-6).pdf" },
  { title: "FEDF React-M3 (Part-7)", file: "FEDF React-M3 (Part-7).pdf" },
  { title: "FEDF React-M3 (Part-8)", file: "FEDF React-M3 (Part-8).pdf" },
  { title: "FEDF React-M3 (Part-9)", file: "FEDF React-M3 (Part-9).pdf" },
  { title: "FEDF React-M3 (Part-10)", file: "FEDF React-M3 (Part-10).pdf" },
  { title: "FEDF React-M3 (Part-11)", file: "FEDF React-M3 (Part-11).pdf" },
  { title: "FEDF React-M3 (Part-12)", file: "FEDF React-M3 (Part-12).pdf" },
  { title: "FEDF React-M3 2(Part-9)", file: "FEDF React-M3 2(Part-9).pdf" },
  { title: "Online Quiz App", file: "Online_Quiz_App.pdf" },
];

const frontEndPdfGroups = [
  { title: "Database · Module 4", files: frontEndPdfs.filter((pdf) => pdf.title.includes("DB-M4")) },
  { title: "React · Module 3", files: frontEndPdfs.filter((pdf) => pdf.title.includes("React")) },
  { title: "Other resources", files: frontEndPdfs.filter((pdf) => !pdf.title.includes("DB-M4") && !pdf.title.includes("React")) },
];

const previousPapers = {
  "OOPs through Java": [
    { title: "Java Previous Question Papers", file: "Java-Papers.pdf" },
  ],
  "Embedded Systems with IoT": [
    { title: "IoT Previous Question Papers", file: "IOT-PAPERS.pdf" },
  ],
  "Mathematics for DS & Analytics": [
    { title: "Mathematics for DS & Analytics Previous Papers", file: "Maths with DA - Papers.pdf" },
  ],
  "Operating Systems": [
    { title: "Operating Systems Previous Question Papers", file: "Os-Papers.pdf" },
  ],
  "AI & Machine Learning": [
    { title: "AI & Machine Learning Previous Question Papers", file: "Aiml-Papers.pdf" },
  ],
};

const subjectFolders = {
  "OOPs through Java": "oops-through-java",
  "Embedded Systems with IoT": "embedded-systems-with-iot",
  "Mathematics for DS & Analytics": "mathematics-for-ds-analytics",
  "Operating Systems": "operating-systems",
  "AI & Machine Learning": "ai-machine-learning",
};

const getPdfPath = (pdf) =>
  `${import.meta.env.BASE_URL}pdfs/${pdf.folder || "front-end"}/${encodeURIComponent(pdf.file)}`;

function Answer({ text, pointwise = false }) {
  if (pointwise) {
    const points = text
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .flatMap((line) => {
        if (/^(?:\d+[.)]|[•-])\s/.test(line)) return [line];
        return line.split(/(?<=[.!?])\s+(?=[A-Z0-9])/);
      })
      .map((point) => point.replace(/^(?:\d+[.)]|[•-])\s*/, ""));

    return (
      <ul className="answer-points">
        {points.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
    );
  }
  return text.split("```").map((part, i) => {
    const clean = part.replace(/^\n+|\n+$/g, "");
    if (!clean) return null;

    return i % 2 ? (
      <pre key={i}>{clean}</pre>
    ) : (
      <p key={i}>{clean}</p>
    );
  });
}

function FlowChart({ steps }) {
  return (
    <section className="flow-chart" aria-label="Step-by-step flow">
      {steps.map((step, index) => (
        <div className="flow-step" key={step.title + index}>
          <div className="flow-step-heading">
            <strong>{step.title}</strong>
            <div className="flow-arrow" aria-hidden="true">↓</div>
          </div>
          <p>{step.detail}</p>
        </div>
      ))}
    </section>
  );
}

function Schedule({ schedule }) {
  const start = schedule.segments[0]?.start ?? 0;
  const end = schedule.segments[schedule.segments.length - 1]?.end ?? start;
  const duration = end - start || 1;
  const times = [start, ...schedule.segments.map((segment) => segment.end)];
  const averageWTSteps =
    "(" + schedule.results.map((row) => row[5]).join(" + ") + ") / " +
    schedule.results.length +
    " = " +
    schedule.averageWT;
  const averageTATSteps =
    "(" + schedule.results.map((row) => row[4]).join(" + ") + ") / " +
    schedule.results.length +
    " = " +
    schedule.averageTAT;

  return (
    <section className="schedule-card">
      <h3>{schedule.title}</h3>
      <div className="gantt-scroll">
        <div className="gantt-inner">
          <div className="gantt-track">
            {schedule.segments.map((segment, i) => (
              <div
                className="gantt-block"
                key={segment.p + "-" + segment.start + "-" + i}
                style={{ width: ((segment.end - segment.start) / duration) * 100 + "%" }}
                title={segment.p + ": " + segment.start + " to " + segment.end}
              >
                {segment.p}
              </div>
            ))}
          </div>
          <div className="gantt-times">
            {times.map((time, i) => (
              <span
                key={time + "-" + i}
                style={{ left: ((time - start) / duration) * 100 + "%" }}
                className={i === times.length - 1 ? "last" : ""}
              >
                {time}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="scroll">
        <p className="schedule-formula">
          TAT = CT - AT; WT = TAT - BT
          <br />
          AT: arrival · BT: burst · CT: completion · TAT: turnaround · WT: waiting
        </p>
        <table className="schedule-table">
          <thead>
            <tr>
              {[
                "Process",
                "AT",
                "BT",
                "CT",
                "TAT = CT - AT",
                "WT = TAT - BT",
              ].map((heading) => (
                <th key={heading}>{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {schedule.results.map(
              ([process, arrival, burst, completion, turnaround]) => (
                <tr key={process}>
                  <td>{process}</td>
                  <td>{arrival}</td>
                  <td>{burst}</td>
                  <td>{completion}</td>
                  <td>{completion} - {arrival} = {turnaround}</td>
                  <td>{turnaround} - {burst} = {turnaround - burst}</td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
      <p className="schedule-averages">
        Average waiting time: <strong>{averageWTSteps}</strong>
        <br />
        Average turnaround time: <strong>{averageTATSteps}</strong>
      </p>
    </section>
  );
}

function TutorText({ text }) {
  const inline = (line, keyPrefix) => line.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g).map((part, index) => {
    const key = `${keyPrefix}-${index}`;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={key}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={key}>{part.slice(1, -1)}</code>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={key}>{part.slice(1, -1)}</em>;
    return part;
  });

  return (
    <div className="tutor-text">
      {text.split(/\r?\n/).map((line, index) => {
        if (!line.trim()) return <div className="tutor-text-gap" key={index} />;
        const heading = line.match(/^#{1,3}\s+(.*)$/);
        const list = line.match(/^\s*(?:([-*])|(\d+[.)]))\s+(.*)$/);
        const content = heading?.[1] ?? list?.[3] ?? line;
        return (
          <p className={heading ? "tutor-text-heading" : list ? "tutor-text-list" : ""} key={index}>
            {list && <span className="tutor-list-marker">{list[2] || "•"}</span>}
            {inline(content, `line-${index}`)}
          </p>
        );
      })}
    </div>
  );
}

function StudyTutor() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [image, setImage] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [storageStatus, setStorageStatus] = useState(supabaseConfigured ? "Connecting chat history…" : "Supabase setup needed to save chat history.");

  useEffect(() => {
    if (!open || !supabaseConfigured) return;
    let active = true;
    loadTutorMessages()
      .then((rows) => {
        if (!active) return;
        setMessages(rows.map(({ role, content }) => ({ role, content })));
        setStorageStatus("Chat history is saved to Supabase.");
      })
      .catch((loadError) => {
        if (!active) return;
        setStorageStatus(loadError.message || "Could not load saved chat history.");
      });
    return () => { active = false; };
  }, [open]);

  const attachImage = (file) => {
    setError("");
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setError("Please choose a PNG, JPG, or WebP screenshot.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError("Image should be smaller than 8 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setImage({ name: file.name, dataUrl: reader.result });
    reader.onerror = () => setError("Couldn't read that image. Please choose it again.");
    reader.readAsDataURL(file);
  };

  const send = async (event) => {
    event?.preventDefault();
    if (busy || (!question.trim() && !image)) return;
    const text = question.trim();
    const selectedImage = image;
    const savedQuestion = text || (selectedImage ? `Explain this screenshot simply. (${selectedImage.name})` : "");
    const history = messages
      .filter((message) => ['user', 'assistant'].includes(message.role))
      .map(({ role, content }) => ({ role, content }));
    setMessages((previous) => [...previous,
      { role: 'user', content: text || 'Please explain this screenshot simply.', image: selectedImage?.dataUrl },
    ]);
    setQuestion("");
    setImage(null);
    setError("");
    setBusy(true);
    try {
      if (supabaseConfigured) {
        try {
          await saveTutorMessage("user", savedQuestion);
          setStorageStatus("Chat history is saved to Supabase.");
        } catch (saveError) {
          setStorageStatus(saveError.message || "Could not save this message.");
        }
      }
      const result = await askTutor({ question: text, image: selectedImage ? { dataUrl: selectedImage.dataUrl } : null, history });
      setMessages((previous) => [...previous, { role: 'assistant', content: result.answer }]);
      if (supabaseConfigured) {
        try {
          await saveTutorMessage("assistant", result.answer);
          setStorageStatus("Chat history is saved to Supabase.");
        } catch (saveError) {
          setStorageStatus(saveError.message || "Could not save the tutor answer.");
        }
      }
    } catch (requestError) {
      setError(requestError.message || 'Could not reach the tutor. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button className="tutor-launch" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        {open ? '✕ Close tutor' : '✨ Ask AI tutor'}
      </button>
      {open && (
        <aside className={`tutor-panel${expanded ? ' expanded' : ''}`} aria-label="StudyBloom AI tutor">
          <header className="tutor-header">
            <div><strong>StudyBloom Tutor 🌷</strong><small>Ask a doubt or share a screenshot</small><small className="tutor-storage-status">{storageStatus}</small></div>
            <div className="tutor-header-actions">
              <button onClick={() => setExpanded((value) => !value)} aria-label={expanded ? "Restore tutor size" : "Expand tutor"} title={expanded ? "Restore size" : "Expand to screen"}>{expanded ? '❐' : '⛶'}</button>
              <button onClick={() => { setOpen(false); setExpanded(false); }} aria-label="Close tutor">✕</button>
            </div>
          </header>
          <div className="tutor-messages" aria-live="polite">
            {!messages.length && <p className="tutor-welcome">Hi! Type any study question or attach a screenshot. I’ll explain it in simple steps.</p>}
            {messages.map((message, index) => (
              <div className={`tutor-message ${message.role}`} key={index}>
                {message.image && <img src={message.image} alt="Your attached study screenshot" />}
                <TutorText text={message.content} />
              </div>
            ))}
            {busy && <p className="tutor-thinking">Thinking…</p>}
          </div>
          {image && <div className="tutor-attachment"><img src={image.dataUrl} alt="Screenshot ready to send" /><span>{image.name}</span><button onClick={() => setImage(null)} aria-label="Remove screenshot">✕</button></div>}
          {error && <p className="tutor-error" role="alert">{error}</p>}
          <form className="tutor-form" onSubmit={send}>
            <label className="tutor-upload" title="Attach screenshot">
              📎<input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => attachImage(event.target.files?.[0])} />
            </label>
            <textarea value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Type your doubt…" rows="2" onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) send(event); }} />
            <button type="submit" disabled={busy || (!question.trim() && !image)} aria-label="Send question">➤</button>
          </form>
        </aside>
      )}
    </>
  );
}

const subjectIcons = ["☕", "🔌", "📐", "⚙️", "🤖", "🌐", "📡", "☁️", "🧩", "🗃️", "💻", "🧠"];
const questionKey = (item) => JSON.stringify([item.subject, item.id, item.q]);

export default function App() {
  const [showAbout, setShowAbout] = useState(false);
  const [dark, setDark] = useState(false);
  const [appFullscreen, setAppFullscreen] = useState(false);
  const [semester, setSemester] = useState("2-1");
  const [subject, setSubject] = useState(subjects[0]);
  const [mark, setMark] = useState(2);
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("");
  const [view, setView] = useState({ open: false, version: 0 });
  const [activePdf, setActivePdf] = useState(null);
  const [showPreviousPapers, setShowPreviousPapers] = useState(false);
  const [showSyllabus, setShowSyllabus] = useState(false);
  const [frontEndPdfTab, setFrontEndPdfTab] = useState(0);
  const [pdfMinimized, setPdfMinimized] = useState(false);
  const [completed, setCompleted] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("studybloom-completed") || "[]");
      return new Set(Array.isArray(saved) ? saved : []);
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("studybloom-completed", JSON.stringify([...completed]));
    } catch {
      // Progress remains available for this session if storage is unavailable.
    }
  }, [completed]);

  const toggleCompleted = (item) => {
    const key = questionKey(item);
    setCompleted((previous) => {
      const next = new Set(previous);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const progressFor = (name) => {
    const items = questions.filter((item) => item.subject === name);
    const done = items.filter((item) => completed.has(questionKey(item))).length;
    return { done, total: items.length, percent: items.length ? Math.round(done / items.length * 100) : 0 };
  };

  const topics = importantTopics[subject] || [];
  const text = search.trim().toLowerCase();
  const syllabusFolder = subjectFolders[subject] || subject.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const currentSyllabus = syllabusModules[subject] || [];
  const syllabusPdfs = syllabusFiles.filter((pdf) => pdf.path[0] === syllabusFolder && pdf.path.length > 1);
  const browsingPapers = showPreviousPapers && !text && subject !== "Front End";
  const semesterSubjects = semester === "2-1" ? subjects.slice(0, 6) : subjects.slice(6);

  const selectSemester = (value) => {
    if (value === semester) return;
    setSemester(value);
    setSubject(value === "2-1" ? subjects[0] : subjects[6]);
    setTopic("");
    setMark(2);
    setShowPreviousPapers(false);
    setShowSyllabus(false);
  };

  const showAll = (open) => {
    setView({ open, version: view.version + 1 });
  };

  const openPdf = (pdf) => {
    setActivePdf(pdf);
    setPdfMinimized(false);
  };

  const closePdf = () => {
    setActivePdf(null);
    setPdfMinimized(false);
  };

  const toggleAppFullscreen = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen?.();
      return;
    }
    try {
      await document.documentElement.requestFullscreen?.();
    } catch {
      // Full-width layout still uses the complete available browser window.
    }
  };

  useEffect(() => {
    document.body.className = dark ? "dark" : "";
  }, [dark]);

  useEffect(() => {
    const syncFullscreenState = () => setAppFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", syncFullscreenState);
    return () => document.removeEventListener("fullscreenchange", syncFullscreenState);
  }, []);

  const list = questions.filter((item) => {
    if (text) {
      return (item.q + " " + item.a + " " + (item.example || "") + " " + (item.formula || "") + " " + (item.topic || ""))
        .toLowerCase()
        .includes(text);
    }

    if (item.subject !== subject) return false;
    if (topic) return item.topic === topic;

    if (mark === "5/6") {
      return (
        item.marks === 5 ||
        item.marks === 6 ||
        item.marks === "5/6"
      );
    }

    return item.marks === mark;
  });

  return (
    <>
      <div className="sky" aria-hidden="true">
        {Array.from({ length: 25 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDelay: `${-i * 0.7}s`,
            }}
          >
            {dark ? "✦" : "🌸"}
          </span>
        ))}
      </div>

      <main>
        <header>
          <h1>StudyBloom 🌷</h1>
          <div className="header-actions">
            <button type="button" aria-pressed={showAbout} onClick={() => setShowAbout(!showAbout)}>ℹ️ About</button>
            <button onClick={toggleAppFullscreen}>
              {appFullscreen ? "↙ Exit Full Screen" : "⛶ Full Screen"}
            </button>
            <button onClick={() => setDark(!dark)}>
              {dark ? "☀️ Day" : "🌙 Night"}
            </button>
          </div>
        </header>

        {showAbout ? <AboutStudyBloom onBack={() => setShowAbout(false)} /> : (
          <>
        <input
          type="search"
          placeholder="🔍 Search a topic, e.g. overfitting"
          value={search}
          onChange={(event) => { setSearch(event.target.value); setShowSyllabus(false); }}
        />

        {!text && (
          <>
            <section className="semester-section" aria-label="Semester">
              <h2>🌸 Choose a semester</h2>
              <div className="semester-nav">
              {["2-1", "2-2", "3-1", "3-2", "4-1", "4-2"].map((item) => (
                <button
                  key={item}
                  className={`semester-card ${item === semester ? "on" : ""}`}
                  aria-pressed={item === semester}
                  disabled={!["2-1", "2-2"].includes(item)}
                  onClick={() => selectSemester(item)}
                >
                  <span className="semester-icon" aria-hidden="true">{item.startsWith("2") ? "🌷" : "🌱"}</span>
                  <strong>{item} Sem</strong>
                  <small>{!["2-1", "2-2"].includes(item) ? "Coming soon" : `Year 2 · Semester ${item.slice(-1)}`}</small>
                </button>
              ))}
              </div>
            </section>
            <section className="subject-section" aria-label={`${semester} semester subjects`}>
              <h2>📚 Subjects</h2>
              <div className="subject-grid">
              {semesterSubjects.map((item) => (
                <button
                  key={item}
                  className={`subject-card ${item === subject ? "on" : ""}`}
                  aria-pressed={item === subject}
                  onClick={() => {
                    setSubject(item);
                    setTopic("");
                    setShowPreviousPapers(false);
                    setShowSyllabus(false);
                  }}
                >
                  <span className="subject-icon" aria-hidden="true">{subjectIcons[subjects.indexOf(item)] || "📖"}</span>
                  <span className="subject-name">{item}</span>
                  {(() => {
                    const progress = progressFor(item);
                    return (
                      <span className="card-progress">
                        {item !== "Front End" && <span className="progress-caption">
                          {progress.total ? `${progress.done}/${progress.total} studied · ${progress.percent}%` : "No questions yet"}
                        </span>}
                        {item !== "Front End" && <span className="progress-track" aria-hidden="true">
                          <span style={{ width: `${progress.percent}%` }} />
                        </span>}
                      </span>
                    );
                  })()}
                </button>
              ))}
              </div>
            </section>

            <nav>
              <button
                className={showSyllabus ? "on" : ""}
                type="button"
                aria-pressed={showSyllabus}
                onClick={() => { setShowSyllabus(!showSyllabus); setShowPreviousPapers(false) }}
              >
                📘 Syllabus / Handouts
              </button>
            </nav>

            {subject !== "Front End" && (
              <nav>
                <button
                  className={showPreviousPapers ? "on" : ""}
                  onClick={() => {
                    setShowPreviousPapers(!showPreviousPapers);
                    setShowSyllabus(false);
                    setTopic("");
                  }}
                >
                  📄 Previous Question Papers
                </button>
              </nav>
            )}

            {topics.length > 0 && (
              <nav>
                <strong>⭐ Imp topics:</strong>
                {topics.map((item) => (
                  <button
                    key={item}
                    className={item === topic ? "on" : ""}
                    onClick={() =>
                      setTopic(item === topic ? "" : item)
                    }
                  >
                    {item}
                  </button>
                ))}
              </nav>
            )}

            {subject !== "Front End" && (
            <nav>
              {marks.map((item) => (
                <button
                  key={item}
                  className={!topic && item === mark ? "on" : ""}
                  onClick={() => {
                    setMark(item);
                    setTopic("");
                  }}
                >
                  {item} Marks
                </button>
              ))}
            </nav>
            )}
          </>
        )}

        {!text && !showSyllabus && subject === "Front End" && (
          <section className="pdf-library project-showcase" aria-labelledby="front-end-projects-title">
            <h2 id="front-end-projects-title">🌐 My Projects</h2>
            <p>Explore my project repositories on GitHub.</p>
            <ul className="project-card-grid">
              {frontEndProjects.map((project, index) => (
                <li key={project.repo}>
                  <article className="project-card">
                    <div className="project-card-heading"><ProjectIcon repo={project.repo} /><span className="project-number">PROJECT {String(index + 1).padStart(2, "0")}</span></div>
                    <h3>{project.title}</h3>
                    <a href={"https://github.com/udayasribonta-blip/" + project.repo} target="_blank" rel="noopener noreferrer">
                      GitHub Repository ↗
                    </a>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        )}

        {!text && !showSyllabus && subject === "Front End" && (
          <section className="pdf-library resource-library" aria-labelledby="pdf-library-title">
            <h2 id="pdf-library-title">📚 Front End Study PDFs</h2>
            <p>Open and read your lab reference PDFs here during exam preparation.</p>
            {frontEndPdfs.length > 0 ? (
              <>
                <div className="resource-tabs" aria-label="PDF modules">
                  {frontEndPdfGroups.map((group, index) => (
                    <button type="button" key={group.title} aria-pressed={frontEndPdfTab === index}
                      onClick={() => setFrontEndPdfTab(index)}>{group.title}</button>
                  ))}
                </div>
                <ul className="resource-card-grid">
                  {frontEndPdfGroups[frontEndPdfTab].files.map((pdf) => (
                    <li key={pdf.file}>
                      <a href={getPdfPath(pdf)} onClick={(event) => { event.preventDefault(); openPdf(pdf); }}>
                        <span>📄 {pdf.title}</span><small>Open PDF →</small>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="pdf-empty">PDFs inka add cheyaledu. Mee files vachaka ikkada list lo add chestha.</p>
            )}
          </section>
        )}

        {showSyllabus && !text && (
          <section className="pdf-library" aria-labelledby="syllabus-title">
            <h2 id="syllabus-title">📘 {subject} — Syllabus / Handouts</h2>
            {currentSyllabus.map((module) => (
              <details className="syllabus-module" key={module.title}>
                <summary>{module.title}</summary>
                <ul>{module.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
                {module.lab && <p><strong>Lab / Practice</strong> — {module.lab}</p>}
              </details>
            ))}
            {syllabusPdfs.length ? (
              <ul>
                {syllabusPdfs.map((pdf) => (
                  <li key={pdf.path.join("/")}>
                    <button className="paper-link" type="button" onClick={() => openPdf({
                      title: pdf.title,
                      file: pdf.path.at(-1),
                      folder: ["syllabus", ...pdf.path.slice(0, -1)].join("/"),
                    })}>📄 {pdf.title}</button>
                  </li>
                ))}
              </ul>
            ) : currentSyllabus.length === 0 && <p className="pdf-empty">No syllabus handouts added for this subject yet.</p>}
            <button type="button" onClick={() => setShowSyllabus(false)}>← Back to Questions</button>
          </section>
        )}

        {browsingPapers && (
          <section className="pdf-library" aria-labelledby="previous-papers-title">
            <h2 id="previous-papers-title">📚 {subject} — Previous Question Papers</h2>
            {(previousPapers[subject] || []).length > 0 ? (
              <ul>
                {previousPapers[subject].map((pdf) => (
                  <li key={pdf.file}>
                    <button className="paper-link" type="button" onClick={() => openPdf({ ...pdf, folder: pdf.folder || subjectFolders[subject] })}>
                      📄 {pdf.title}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="pdf-empty">No previous question papers added yet.</p>
            )}
            <button type="button" onClick={() => setShowPreviousPapers(false)}>← Back to Questions</button>
          </section>
        )}

        {!browsingPapers && !showSyllabus && list.length > 0 && (
          <nav>
            <button onClick={() => showAll(!view.open)}>
              {view.open ? "➖ Collapse all" : "➕ Expand all"}
            </button>
          </nav>
        )}

        {!browsingPapers && !showSyllabus && list.map((item) => (
          <details key={`${item.id}-${view.version}`} open={view.open}>
            <summary>
              {item.q}
              <small>
                {item.marks}M · {item.subject}{item.setLabel ? ` · ${item.setLabel}` : ""}
              </small>
            </summary>

            <Answer
              text={item.a}
              pointwise={
                item.marks === "5/6" ||
                (item.subject === subjects[4] && [2, 4, 5, 6].includes(item.marks))
              }
            />

            {item.formula && (
              <div className="formula-box">
                <strong>Formula</strong>
                <pre className="formula">{item.formula}</pre>
              </div>
            )}

            {item.example && (
              <p className="answer-example">
                <strong>Example:</strong> {item.example}
              </p>
            )}

            {item.flow && <FlowChart steps={item.flow} />}

            {item.diagram && <pre className="diagram">{item.diagram}</pre>}

            {item.calculation && (
              <div className="calculation-box">
                <strong>Calculation / Working</strong>
                <pre className="calculation">{item.calculation}</pre>
              </div>
            )}

            {item.schedules?.map((schedule) => (
              <Schedule key={schedule.title} schedule={schedule} />
            ))}

            {item.table && (
              <div className="scroll">
                <table>
                  <tbody>
                    {item.table.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {row.map((cell, cellIndex) =>
                          rowIndex === 0 ? (
                            <th key={cellIndex}>{cell}</th>
                          ) : (
                            <td key={cellIndex}>{cell}</td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {item.image && (
              <figure className="question-figure">
                <img src={item.image} alt={item.imageLabel || `Diagram for ${item.q}`} />
                {item.imageLabel && <figcaption>{item.imageLabel}</figcaption>}
              </figure>
            )}
            <button
              type="button"
              className="complete-question"
              aria-pressed={completed.has(questionKey(item))}
              onClick={() => toggleCompleted(item)}
            >
              {completed.has(questionKey(item)) ? "✓ Studied" : "○ Mark as studied"}
            </button>
          </details>
        ))}

        {!browsingPapers && !showSyllabus && list.length === 0 && !(subject === "Front End" && !text) && (
          <p className="empty">
            {text
              ? "No results found 🥺"
              : "Questions not added yet 🌱"}
          </p>
        )}
        <StudyTutor />
          </>
        )}
      </main>
      {activePdf && (
        <section
          className={`pdf-viewer${pdfMinimized ? " minimized" : ""}`}
          aria-label={`${activePdf.title} PDF viewer`}
        >
          <div className="pdf-viewer-toolbar">
            <button type="button" onClick={closePdf}>← Back to StudyBloom</button>
            <strong>{activePdf.title}</strong>
            <div className="pdf-viewer-actions">
              <button type="button" onClick={() => setPdfMinimized(!pdfMinimized)}>
                {pdfMinimized ? "⛶ Maximize" : "− Minimize"}
              </button>
              <a
                className="pdf-download"
                href={getPdfPath(activePdf)}
                download={activePdf.file}
              >
                ⬇ Download PDF
              </a>
            </div>
          </div>
          <iframe
            title={activePdf.title}
            src={getPdfPath(activePdf)}
          />
        </section>
      )}
    </>
  );
}

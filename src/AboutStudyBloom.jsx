import { useEffect } from "react";

export default function AboutStudyBloom({ onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <section className="about-studybloom" aria-labelledby="about-title">
      <button type="button" onClick={onBack}>← Back to StudyBloom</button>
      <div className="about-intro">
        <span className="about-eyebrow">Project Overview</span>
        <h2 id="about-title">About StudyBloom 🌷</h2>
        <p>StudyBloom is a study companion for students preparing for semester exams together, with course material organized by semester and subject.</p>
      </div>
      <div className="about-grid">
        <article>
          <h3>📚 Study Features</h3>
          <ul>
            <li>Semester-wise subjects and question banks</li>
            <li>Topic and marks-based question browsing</li>
            <li>Syllabus handouts and reference PDFs</li>
            <li>Previous question papers and PDF downloads</li>
            <li>Study progress tracking</li>
            <li>Front End project repository links</li>
          </ul>
        </article>
        <article>
          <h3>🛠️ Technology Stack</h3>
          <ul>
            <li>Frontend — React and Vite</li>
            <li>Backend services — Supabase</li>
            <li>Database — PostgreSQL (Supabase)</li>
            <li>Hosting — GitHub Pages</li>
          </ul>
        </article>
        <article>
          <h3>🎯 Project Purpose</h3>
          <p>Bring revision material into one place so students can find questions, read handouts and track what they have studied.</p>
        </article>
      </div>
    </section>
  );
}

import React from "react";
import "./AboutPage.css";

export default function AboutPage() {
  return (
    <div className="about-container">
      <h1 className="about-title">About This App</h1>
      <p className="about-description">
        This Todo application is built using <strong>React + TypeScript</strong>. 
        It helps you stay organized by managing your <em>pending</em> and 
        <em> completed</em> tasks in a clean interface.
      </p>

      <div className="features">
        <h2 className="features-title">✨ Features</h2>
        <ul className="features-list">
          <li>✅ Add, toggle, and delete tasks easily</li>
          <li>📂 Separate sections for Pending & Completed tasks</li>
          <li>🎨 Clean UI with styled components</li>
          <li>🔗 Routing with React Router</li>
          <li>⚡ Powered by custom hooks for state management</li>
        </ul>
      </div>

      <footer className="about-footer">
        <p>Made with ❤️ using React.</p>
      </footer>
    </div>
  );
}

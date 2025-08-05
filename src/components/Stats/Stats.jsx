// src/components/Stats/Stats.js
import React from 'react';
import { TbReportAnalytics} from "react-icons/tb";
import { MdRecordVoiceOver } from "react-icons/md";
import { MdOutlineQuiz } from "react-icons/md";
import './Stats.css';

const Stats = () => {
  const stats = [
    {
      icon: <TbReportAnalytics />,
      title: "Notes Summarization",
      description: "Every Lecture Should be summarized for better understanding"
    },
    {
      icon: <MdOutlineQuiz />,
      title: "Quiz Generation",
      description: "You can Practice your skills using best feature of Quiz generation."
    },
    {
      icon: <MdRecordVoiceOver />,
      title: "Recorded Lectures",
      description: "Access your lectures anytime for revision"
    }
  ];

  return (
    <section className="stats">
      <div className="stats-container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <h3>{stat.title}</h3>
              <p>{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
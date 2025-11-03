import React from "react";
import MemberCard from "./MemberCard";
import "./member-card.css";

const teamMembers = [
  { name: "Alice", role: "Frontend Developer", avatar: "/public/man.jpg" },
  { name: "Bob", role: "Backend Developer", avatar: "/public/man.jpg" },
  { name: "Charlie", role: "UI/UX Designer", avatar: "/public/man.jpg" },
  { name: "Diana", role: "Project Manager", avatar: "/public/man.jpg" },
];

const App = () => {
  return (
    <>
      <h1>CodeVerse Studio Team</h1>
      <hr />
      <div className="team-container">
        {teamMembers.map((m) => ( 
          <MemberCard key={m.name} {...m} />
        ))}
      </div>
    </>
  );
};

export default App;

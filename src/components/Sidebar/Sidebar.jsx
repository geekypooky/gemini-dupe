import React, { useState } from "react";
import "./Sidebar.css"; 

const Sidebar = () => {
  const [extended, setExtended] = useState(false); // collapsed by default

  return (
    <div className={`sidebar ${extended ? "extended" : "collapsed"}`}>
      <div className="top">
        {/* Top icon toggles sidebar */}
        <img 
          src="/flag.jpg" 
          alt="flag" 
          className="flag toggle-btn"
          onClick={() => setExtended(!extended)}
        />

        <div className="newchat">
          <img src="/flag.jpg" alt="flag" className="flag" /> 
          {extended && <p>New Chat</p>}
        </div>

        {extended &&
          <div className="recent">
            <p className="recent-title">Recent</p>
            <div className="recent entry">
              <img src="/flag.jpg" alt="flag" className="flag"/>
              <p>What is React..?</p>
            </div>
          </div>
        }
      </div>

      <div className="bottom">
        <div className="bottom-item">
          <img src="/flag.jpg" alt="flag" className="flag"/>
          {extended && <p>Help</p>}
        </div>

        <div className="bottom-item">
          <img src="/flag.jpg" alt="flag" className="flag"/>
          {extended && <p>History</p>}
        </div>

        <div className="bottom-item">
          <img src="/flag.jpg" alt="flag" className="flag"/>
          {extended && <p>Settings</p>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

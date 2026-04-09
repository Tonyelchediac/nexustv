import React from 'react';

const ScheduleSection = ({ schedule }) => {
  return (
    <section className="schedule-section" id="schedule">
      <h2 className="section-header">Program Schedule</h2>
      <div className="schedule-list">
        {schedule.map((program) => (
          <div key={program.id} className={`schedule-item ${program.isLive ? 'is-live' : ''}`}>
            <div className="schedule-time">{program.time}</div>
            <div className="schedule-details">
              <h3 className="schedule-title">
                {program.title}
                {program.isLive && <span className="live-tag">LIVE</span>}
              </h3>
              <div className="schedule-genre">{program.genre} • {program.duration}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ScheduleSection;

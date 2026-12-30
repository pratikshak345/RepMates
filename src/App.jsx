
import { useEffect, useState } from "react";
import {
  Activity, ArrowRight, Award, CalendarDays, Check, ChevronRight,
  Flame, Heart, Home, Plus, Sparkles, Target, Trophy, Users,
  Zap, Clock, Dumbbell, Footprints, TrendingUp, RotateCcw
} from "lucide-react";
import "./App.css";

const workouts = [
  { id: 0, name: "Morning Stretch", type: "Recovery", time: "8 min", level: "Beginner", kcal: 35, icon: "🧘", color: "mint", description: "Start your day with gentle full-body stretches." },
  { id: 1, name: "Full Body Starter", type: "Strength", time: "20 min", level: "Beginner", kcal: 120, icon: "💪", color: "lime", description: "A simple full-body workout for beginners." },
  { id: 2, name: "Cardio Blast", type: "Cardio", time: "15 min", level: "Intermediate", kcal: 100, icon: "🏃", color: "orange", description: "Get your heart pumping with easy cardio." },
  { id: 3, name: "Core Power", type: "Strength", time: "12 min", level: "Beginner", kcal: 75, icon: "⚡", color: "purple", description: "Build core strength at your own pace." }
];

const initialFriends = [
  { name: "Aarav", activity: "Completed Full Body Starter", emoji: "A", likes: 12 },
  { name: "Sneha", activity: "Started a 7-day streak!", emoji: "S", likes: 8 },
  { name: "Riya", activity: "Completed Morning Stretch", emoji: "R", likes: 5 }
];

const challenges = [
  { id: 1, title: "7-Day Move More", detail: "Move for at least 15 minutes every day.", days: "7 days", icon: "🔥", members: 128 },
  { id: 2, title: "Weekend Warrior", detail: "Complete 3 workouts this weekend.", days: "3 workouts", icon: "🏆", members: 86 },
  { id: 3, title: "Consistency Club", detail: "Build a habit with 5 active days.", days: "5 days", icon: "🎯", members: 214 }
];

export default function App() {
  const [tab, setTab] = useState("Home");
  const [completed, setCompleted] = useState(() => JSON.parse(localStorage.getItem("rep-completed") || "[]"));
  const [joined, setJoined] = useState(() => JSON.parse(localStorage.getItem("rep-joined") || "[]"));
  const [liked, setLiked] = useState([]);
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState("");
  const [showCoach, setShowCoach] = useState(false);
  const [showComeback, setShowComeback] = useState(false);
  const [filter, setFilter] = useState("All");

  useEffect(() => localStorage.setItem("rep-completed", JSON.stringify(completed)), [completed]);
  useEffect(() => localStorage.setItem("rep-joined", JSON.stringify(joined)), [joined]);

  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2400);
  };

  const finishWorkout = (id) => {
    if (!completed.includes(id)) {
      setCompleted([...completed, id]);
      notify("Workout completed! You're amazing. 🎉");
    } else {
      notify("You've already completed this workout!");
    }
    setSelected(null);
  };

  const joinChallenge = (id) => {
    setJoined(joined.includes(id) ? joined.filter(x => x !== id) : [...joined, id]);
    notify(joined.includes(id) ? "Challenge left." : "Challenge joined! Let's go! 💚");
  };

  const totalMinutes = completed.reduce((sum, id) => sum + Number(workouts[id].time.split(" ")[0]), 0);
  const totalCalories = completed.reduce((sum, id) => sum + workouts[id].kcal, 0);
  const filters = ["All", "Strength", "Cardio", "Recovery"];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-icon"><Activity /></span><span>rep<span className="lime-text">mates</span><small>MOVE TOGETHER</small></span></div>
        <div className="side-label">MENU</div>
        {["Home", "Workouts", "Community", "Progress"].map((item, i) => {
          const icons = [Home, Dumbbell, Users, TrendingUp];
          const Icon = icons[i];
          return <button key={item} className={`side-link ${tab === item ? "active" : ""}`} onClick={() => setTab(item)}><Icon size={19}/>{item}</button>;
        })}
        <div className="sidebar-bottom">
          <div className="side-card"><Sparkles size={20}/><b>Small steps.<br/>Big changes.</b><p>Your journey starts today.</p><button onClick={() => setShowCoach(true)}>Meet your coach <ArrowRight size={14}/></button></div>
          <div className="profile"><div className="avatar">P</div><div><b>My Profile</b><small>Beginner explorer</small></div><ChevronRight size={17}/></div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="mobile-brand">rep<span className="lime-text">mates</span></div>
          <div className="date-label"><CalendarDays size={16}/> YOUR FITNESS SPACE</div>
          <div className="top-actions"><span className="demo-pill"><span/> DEMO ACTIVITY</span><div className="avatar">P</div></div>
        </header>

        <div className="content">
          {tab === "Home" && <>
            <section className="welcome-row">
              <div><div className="eyebrow">YOUR JOURNEY STARTS HERE ✦</div><h1>Let's get moving,<br/><span>champion.</span></h1><p>Every little effort counts. Show up for yourself today.</p></div>
              <div className="welcome-graphic"><div className="graphic-circle">💪</div><span>ONE DAY AT A TIME</span></div>
            </section>

            <section className="stats-grid">
              <div className="stat-card"><div className="stat-icon lime-bg"><Flame/></div><span>WORKOUTS DONE</span><strong>{completed.length}<small> sessions</small></strong><p>Keep building your habit</p></div>
              <div className="stat-card"><div className="stat-icon purple-bg"><Clock/></div><span>ACTIVE MINUTES</span><strong>{totalMinutes}<small> min</small></strong><p>Time invested in you</p></div>
              <div className="stat-card"><div className="stat-icon orange-bg"><Zap/></div><span>CALORIES BURNED</span><strong>{totalCalories}<small> kcal</small></strong><p>Energy in action</p></div>
              <div className="stat-card"><div className="stat-icon blue-bg"><Trophy/></div><span>CHALLENGES</span><strong>{joined.length}<small> joined</small></strong><p>Make it a team effort</p></div>
            </section>

            <section className="section-block">
              <div className="section-heading"><div><div className="eyebrow">MADE FOR YOUR LEVEL</div><h2>Today's workouts</h2></div><button className="text-button" onClick={() => setTab("Workouts")}>View all <ArrowRight size={16}/></button></div>
              <div className="workout-grid">{workouts.slice(0, 3).map(w => <WorkoutCard key={w.id} workout={w} done={completed.includes(w.id)} onClick={() => setSelected(w)}/>)}</div>
            </section>

            <section className="lower-grid">
              <div className="panel challenge-panel"><div className="section-heading"><div><div className="eyebrow">GROW TOGETHER</div><h2>Community challenges</h2></div><Trophy className="panel-icon"/></div>{challenges.slice(0, 2).map(c => <ChallengeRow key={c.id} challenge={c} joined={joined.includes(c.id)} onJoin={() => joinChallenge(c.id)}/>)}</div>
              <div className="panel coach-panel"><div className="coach-symbol"><Sparkles/></div><div className="eyebrow">YOUR PERSONAL GUIDE</div><h2>Need a little push?</h2><p>Your Smart Coach can suggest a workout based on your progress and energy.</p><button className="primary-button" onClick={() => setShowCoach(true)}>Ask Smart Coach <ArrowRight size={16}/></button><button className="comeback-button" onClick={() => setShowComeback(true)}><RotateCcw size={15}/> Need a fresh start? Try Comeback Mode</button></div>
            </section>
          </>}

          {tab === "Workouts" && <><PageTitle eyebrow="FIND YOUR FLOW" title="Choose your workout" subtitle="No pressure. Pick what feels right for you today."/><div className="filter-row">{filters.map(f => <button key={f} onClick={() => setFilter(f)} className={filter === f ? "filter active-filter" : "filter"}>{f}</button>)}</div><div className="workout-grid all-workouts">{workouts.filter(w => filter === "All" || w.type === filter).map(w => <WorkoutCard key={w.id} workout={w} done={completed.includes(w.id)} onClick={() => setSelected(w)}/>)}</div></>}

          {tab === "Community" && <><PageTitle eyebrow="STRONGER TOGETHER" title="Your fitness community" subtitle="Celebrate small wins. Cheer each other on."/><div className="panel"><div className="section-heading"><h2>Friends activity</h2><span className="online-label">● DEMO FEED</span></div>{initialFriends.map((f, i) => <div className="friend-row" key={f.name}><div className="avatar friend-avatar">{f.emoji}</div><div className="friend-info"><b>{f.name}</b><p>{f.activity}</p></div><button className={`like-button ${liked.includes(i) ? "liked" : ""}`} onClick={() => setLiked(liked.includes(i) ? liked.filter(x => x !== i) : [...liked, i])}><Heart size={17} fill={liked.includes(i) ? "currentColor" : "none"}/> {f.likes + (liked.includes(i) ? 1 : 0)}</button></div>)}</div><div className="section-heading challenge-title"><h2>Join a challenge</h2></div><div className="challenge-list">{challenges.map(c => <ChallengeRow key={c.id} challenge={c} joined={joined.includes(c.id)} onJoin={() => joinChallenge(c.id)}/>)}</div></>}

          {tab === "Progress" && <><PageTitle eyebrow="LOOK HOW FAR YOU'VE COME" title="Your progress" subtitle="Progress isn't always loud. Sometimes it's just showing up."/><div className="stats-grid"><div className="stat-card"><div className="stat-icon lime-bg"><Dumbbell/></div><span>WORKOUTS</span><strong>{completed.length}</strong><p>Completed sessions</p></div><div className="stat-card"><div className="stat-icon purple-bg"><Clock/></div><span>MINUTES</span><strong>{totalMinutes}</strong><p>Active time</p></div><div className="stat-card"><div className="stat-icon orange-bg"><Flame/></div><span>CALORIES</span><strong>{totalCalories}</strong><p>Estimated kcal</p></div><div className="stat-card"><div className="stat-icon blue-bg"><Award/></div><span>CHALLENGES</span><strong>{joined.length}</strong><p>Joined challenges</p></div></div><div className="panel progress-panel"><div className="section-heading"><h2>Your activity</h2><span className="online-label">ALL TIME</span></div>{workouts.map(w => <div className="progress-row" key={w.id}><span>{w.icon}</span><div><b>{w.name}</b><div className="progress-track"><div style={{width: completed.includes(w.id) ? "100%" : "0%"}}/></div></div><strong>{completed.includes(w.id) ? "Done" : "Not yet"}</strong></div>)}</div></>}
        </div>

        <nav className="mobile-nav">{["Home", "Workouts", "Community", "Progress"].map((item, i) => {const icons = [Home, Dumbbell, Users, TrendingUp]; const Icon = icons[i];return <button key={item} className={tab === item ? "selected" : ""} onClick={() => setTab(item)}><Icon size={20}/><span>{item}</span></button>})}</nav>
      </main>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="modal" onClick={e => e.stopPropagation()}><button className="close-button" onClick={() => setSelected(null)}>×</button><div className="modal-emoji">{selected.icon}</div><div className="eyebrow">{selected.type} WORKOUT</div><h2>{selected.name}</h2><p>{selected.description}</p><div className="modal-details"><span><Clock size={16}/> {selected.time}</span><span><Zap size={16}/> {selected.kcal} kcal</span><span><Target size={16}/> {selected.level}</span></div><button className="primary-button full-button" onClick={() => finishWorkout(selected.id)}>{completed.includes(selected.id) ? "Already completed ✓" : "Mark workout complete"} <Check size={17}/></button></div></div>}

      {showCoach && <div className="modal-backdrop" onClick={() => setShowCoach(false)}><div className="modal" onClick={e => e.stopPropagation()}><button className="close-button" onClick={() => setShowCoach(false)}>×</button><div className="modal-emoji">✨</div><div className="eyebrow">SMART COACH · DEMO</div><h2>Your next small win</h2><p>{completed.length === 0 ? "Start gently with Morning Stretch. Eight minutes is enough to begin building your habit." : completed.length < 3 ? "You're building momentum! Try Full Body Starter next, and remember to take breaks." : "Wonderful consistency! Choose a recovery session and give your body time to recharge."}</p><div className="coach-note">This demo coach uses simple progress-based rules, not a live AI service.</div><button className="primary-button full-button" onClick={() => {setShowCoach(false);setSelected(workouts[completed.length === 0 ? 0 : 1]);}}>See suggested workout <ArrowRight size={16}/></button></div></div>}

      {showComeback && <div className="modal-backdrop" onClick={() => setShowComeback(false)}><div className="modal" onClick={e => e.stopPropagation()}><button className="close-button" onClick={() => setShowComeback(false)}>×</button><div className="modal-emoji">🌱</div><div className="eyebrow">NO GUILT. JUST GROWTH.</div><h2>Welcome back!</h2><p>Missed a few days? That's okay. Start again with a gentle eight-minute stretch. Your journey is still yours.</p><button className="primary-button full-button" onClick={() => {setShowComeback(false);setSelected(workouts[0]);}}>Start my comeback <ArrowRight size={16}/></button></div></div>}

      {toast && <div className="toast"><Check size={17}/>{toast}</div>}
    </div>
  );
}

function PageTitle({ eyebrow, title, subtitle }) {
  return <section className="page-title"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></section>;
}

function WorkoutCard({ workout, done, onClick }) {
  return <article className="workout-card"><div className={`workout-art ${workout.color}`}><span>{workout.icon}</span><small>{workout.type}</small></div><div className="workout-info"><div className="workout-meta"><span><Clock size={14}/>{workout.time}</span><span>{workout.level}</span></div><h3>{workout.name}</h3><p>{workout.description}</p><button className={done ? "completed-button" : "card-button"} onClick={onClick}>{done ? "Completed ✓" : "View workout"} <ArrowRight size={15}/></button></div></article>;
}

function ChallengeRow({ challenge, joined, onJoin }) {
  return <div className="challenge-row"><div className="challenge-emoji">{challenge.icon}</div><div className="challenge-info"><b>{challenge.title}</b><p>{challenge.detail}</p><small><Users size={12}/> {challenge.members} members · {challenge.days}</small></div><button className={joined ? "joined-button" : "join-button"} onClick={onJoin}>{joined ? <><Check size={15}/> Joined</> : <><Plus size={15}/> Join</>}</button></div>;
}
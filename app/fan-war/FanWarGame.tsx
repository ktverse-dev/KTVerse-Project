"use client";

import { useEffect, useMemo, useState } from "react";

type Team = "nihar" | "trigun";
type Scores = { nihar: number; trigun: number };
const STORAGE_KEY = "fandom-war-scores-v1";
const rounds = [
  {
    title: "The Ultimate Fan Flex",
    prompt: "Your fandom gets ONE superpower. What are you choosing?",
    options: [
      { label: "Make every edit go viral overnight 🚀", team: "nihar" as Team, points: 10, roast: "Algorithm: suddenly a fan." },
      { label: "Turn every entry into a mass interval scene 🔥", team: "trigun" as Team, points: 10, roast: "Background score budget: unlimited." },
      { label: "Get unlimited snacks at every fan meet 🍿", team: "nihar" as Team, points: 5, roast: "A deliciously strategic answer." },
      { label: "A 24/7 personal hype squad 📣", team: "trigun" as Team, points: 5, roast: "Volume control has left the chat." },
    ],
  },
  {
    title: "Meme Court",
    prompt: "Someone says, “I’m not even a fan.” Your reply?",
    options: [
      { label: "“Okay… see you in the comments.” 👀", team: "nihar" as Team, points: 10, roast: "The comments section knows your location." },
      { label: "“You will be. Give it one edit.” 😎", team: "trigun" as Team, points: 10, roast: "One edit later: new profile picture." },
      { label: "Send 47 reels. No explanation.", team: "nihar" as Team, points: 5, roast: "A very peaceful information campaign." },
      { label: "Just smile. The aura will do the work.", team: "trigun" as Team, points: 5, roast: "Silent mode, maximum confidence." },
    ],
  },
  {
    title: "Final Boss: Fan Energy",
    prompt: "It’s 2 AM and a new update drops. You are…",
    options: [
      { label: "First like, first comment, first share ⚡", team: "nihar" as Team, points: 15, roast: "Sleep schedule has been officially cancelled." },
      { label: "Already made a poster. It’s been 30 seconds 🎨", team: "trigun" as Team, points: 15, roast: "Creative department never clocks out." },
      { label: "Watching silently, saving everything 🕵️", team: "nihar" as Team, points: 5, roast: "The quietest notification warrior." },
      { label: "Sending it to the entire group chat 💥", team: "trigun" as Team, points: 5, roast: "Group chat: 99+ unread." },
    ],
  },
];

const emptyScores: Scores = { nihar: 0, trigun: 0 };

export default function FanWarGame() {
  const [team, setTeam] = useState<Team | null>(null);
  const [scores, setScores] = useState<Scores>(emptyScores);
  const [round, setRound] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [toast, setToast] = useState("");
  const [sound, setSound] = useState(false);
  const [nickname, setNickname] = useState("");
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setScores({ ...emptyScores, ...JSON.parse(saved) });
    } catch {}
  }, []);

  const total = scores.nihar + scores.trigun;
  const leader = scores.nihar === scores.trigun ? "tie" : scores.nihar > scores.trigun ? "nihar" : "trigun";
  const current = rounds[round];
  const finished = answers.length === rounds.length;

  function updateScore(side: Team, points: number) {
    setScores(previous => {
      const next = { ...previous, [side]: previous[side] + points };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }

  function choose(index: number) {
    if (!team || answers.includes(round)) return;
    const option = current.options[index];
    updateScore(option.team, option.points);
    setAnswers(previous => [...previous, round]);
    setToast(option.roast);
    setPlayed(true);
  }

  function nextRound() {
    setToast("");
    setRound(previous => (previous + 1) % rounds.length);
    if (finished) {
      setAnswers([]);
      setPlayed(false);
    }
  }

  function resetLocalScore() {
    setScores(emptyScores);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    setAnswers([]);
    setRound(0);
    setPlayed(false);
    setToast("Scoreboard reset. The rivalry has been rebooted.");
  }

  const shareText = `I joined the Nihar Mukesh vs Actor Trigun Fandom War! Team ${team === "nihar" ? "Nihar Mukesh" : "Actor Trigun"} ⚔️ Who are you backing? Play here: ${typeof window !== "undefined" ? window.location.href : ""}`;
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: "Fandom War", text: shareText });
      else { await navigator.clipboard.writeText(shareText); setToast("Battle invite copied. Send it to your fan squad!"); }
    } catch {}
  }

  return (
    <main className="fw">
      <div className="fw-noise" />
      <header className="fw-nav">
        <a className="fw-brand" href="/">FAN<span>WAR</span><i>™</i></a>
        <div className="fw-nav-right"><span className="fw-live"><b /> FRIENDLY RIVALRY MODE</span><button className="fw-share" onClick={share}>↗ SHARE THE WAR</button></div>
      </header>

      <section className="fw-hero">
        <div className="fw-kicker"><span>THE INTERNET'S MOST IMPORTANT NON-IMPORTANT BATTLE</span></div>
        <h1>CHOOSE YOUR<br/><em>CHAOS.</em></h1>
        <p className="fw-sub">Two fandoms. One scoreboard. Zero chill.<br/>All jokes, all love. Let the fan war begin.</p>
        <div className="fw-vs-art">
          <div className="fw-orbit fw-orbit-one"/><div className="fw-orbit fw-orbit-two"/>
          <div className="fw-vs-name fw-left"><small>THE EDIT ARMY</small><strong>NIHAR<br/>MUKESH</strong><span>TEAM NIHAR</span></div>
          <div className="fw-vs">VS</div>
          <div className="fw-vs-name fw-right"><small>THE HYPE SQUAD</small><strong>ACTOR<br/>TRIGUN</strong><span>TEAM TRIGUN</span></div>
        </div>
      </section>

      <section className="fw-score-wrap" aria-label="Fandom scoreboard">
        <div className="fw-score-head"><span>GLOBAL SCOREBOARD <i>LOCAL DEVICE SCORE</i></span><span>{total.toLocaleString()} TOTAL POINTS</span></div>
        <div className="fw-score-bar"><div className="fw-bar-nihar" style={{width: total ? (scores.nihar / total * 100) + "%" : "50%"}}/><div className="fw-bar-trigun" style={{width: total ? (scores.trigun / total * 100) + "%" : "50%"}}/></div>
        <div className="fw-score-numbers"><div><b>{scores.nihar.toLocaleString()}</b><span>NIHAR MUKESH</span></div><div className="fw-score-status">{leader === "tie" ? "DEAD HEAT 🤝" : leader === "nihar" ? "NIHAR LEADS ⚡" : "TRIGUN LEADS 🔥"}</div><div className="fw-score-right"><b>{scores.trigun.toLocaleString()}</b><span>ACTOR TRIGUN</span></div></div>
        <p className="fw-local-note">Scores are saved on this device. Bring your squad together and compare your totals!</p>
      </section>

      <section className="fw-game">
        <div className="fw-section-top"><div><span className="fw-overline">01 / PICK YOUR SIDE</span><h2>WHO'S YOUR <em>GOAT?</em></h2></div><span className="fw-round-tag">ROUND {String(round + 1).padStart(2, "0")} / 03</span></div>
        <div className="fw-team-grid">
          <button className={"fw-team-card nihar " + (team === "nihar" ? "selected" : "")} onClick={() => setTeam("nihar")}>
            <span className="fw-team-icon">✦</span><small>TEAM 01</small><strong>NIHAR<br/>MUKESH</strong><span className="fw-team-cta">{team === "nihar" ? "YOU'RE ON THIS TEAM ✓" : "JOIN TEAM NIHAR ↗"}</span>
          </button>
          <div className="fw-team-or">OR</div>
          <button className={"fw-team-card trigun " + (team === "trigun" ? "selected" : "")} onClick={() => setTeam("trigun")}>
            <span className="fw-team-icon">✹</span><small>TEAM 02</small><strong>ACTOR<br/>TRIGUN</strong><span className="fw-team-cta">{team === "trigun" ? "YOU'RE ON THIS TEAM ✓" : "JOIN TEAM TRIGUN ↗"}</span>
          </button>
        </div>

        <div className="fw-player"><label htmlFor="fw-nick">YOUR FAN-WAR ALIAS <span>(OPTIONAL)</span></label><input id="fw-nick" value={nickname} onChange={e => setNickname(e.target.value.slice(0,20))} placeholder="e.g. Meme Minister 007" maxLength={20}/><span>{nickname.length}/20</span></div>

        <div className="fw-challenge">
          <div className="fw-challenge-head"><div><span className="fw-overline">02 / THE BATTLE ARENA</span><h2>{current.title}</h2></div><span className="fw-round-count">0{round + 1} — 03</span></div>
          <p className="fw-question">{current.prompt}</p>
          {!team && <div className="fw-pick-hint">↑ Pick a team first, captain. The memes won't deploy themselves.</div>}
          <div className="fw-options">
            {current.options.map((option, index) => <button key={option.label} disabled={!team || answers.includes(round)} onClick={() => choose(index)} className="fw-option"><span className="fw-option-index">0{index + 1}</span><span>{option.label}</span><b>+{option.points}</b></button>)}
          </div>
          {toast && <div className="fw-toast">💬 {toast}</div>}
          {answers.includes(round) && <div className="fw-result"><span>ROUND LOCKED IN</span><p>Respectfully chaotic. Your move, rival fandom. 😌</p><button onClick={nextRound}>{finished ? "PLAY ANOTHER SET ↻" : "NEXT ROUND →"}</button></div>}
          <div className="fw-progress">{rounds.map((r, i) => <button key={r.title} onClick={() => {setRound(i);setToast("");}} className={i === round ? "active" : answers.includes(i) ? "done" : ""} aria-label={"Go to round " + (i + 1)}/>)}</div>
        </div>
      </section>

      <section className="fw-bonus">
        <div><span className="fw-overline">03 / THE FAN CODE</span><h2>ROAST THE MEME.<br/><em>NOT THE HUMAN.</em></h2><p>Keep it playful. No personal attacks, fake news or fan-on-fan drama. The only thing we cancel here is boring gameplay.</p></div>
        <div className="fw-bonus-stamp">100%<br/><small>FUN ONLY</small></div>
      </section>

      <section className="fw-bottom">
        <div className="fw-overline">THE FINAL VERDICT</div>
        <h2>{leader === "tie" ? "THE INTERNET CAN'T DECIDE." : leader === "nihar" ? "NIHAR'S FANS BROUGHT THE HEAT." : "TRIGUN'S SQUAD BROUGHT THE FIRE."}</h2>
        <p>{leader === "tie" ? "A tie? Suspicious. Someone call the meme department." : "A temporary lead. The other fandom is definitely typing…"}</p>
        <div className="fw-bottom-actions"><button onClick={share}>CHALLENGE YOUR FRIENDS ↗</button><button className="fw-reset" onClick={resetLocalScore}>RESET LOCAL SCORE ↻</button></div>
        <div className="fw-footer"><a href="/">FAN<span>WAR</span></a><span>UNOFFICIAL FAN-MADE GAME · MADE FOR THE MEMES</span><span>NIHAR × TRIGUN — FRIENDLY FIRE ONLY</span></div>
      </section>
    </main>
  );
}

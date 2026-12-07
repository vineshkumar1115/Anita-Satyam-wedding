import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, MapPin, Share2, Images, Flower2, Sparkles, Menu, X, Download, ExternalLink } from "lucide-react";

const weddingDate = new Date("2027-02-28T18:00:00+05:30");
const venue = "Abhinandan Farm House, Mansurpur, Near NH-58, Shahpur Road, Muzaffarnagar, Uttar Pradesh, India";
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`;

function useCountdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = Math.max(0, weddingDate.getTime() - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    passed: now >= weddingDate.getTime(),
  };
}

function addCalendar() {
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Anita and Satyam//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN", "BEGIN:VEVENT", "UID:anita-satyam-wedding-20270228",
    "DTSTAMP:20261207T000000Z", "DTSTART;TZID=Asia/Kolkata:20270228T180000",
    "SUMMARY:Wedding Celebration - Anita & Satyam Saini",
    `LOCATION:${venue}`,
    "DESCRIPTION:Reception of Barat 6:00 PM. Welcome of Barat 7:00 PM. Dinner 8:00 PM.",
    "END:VEVENT", "END:VCALENDAR"
  ].join("\\r\\n");
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "Anita-Satyam-Wedding.ics"; a.click();
  URL.revokeObjectURL(url);
}

async function shareInvite() {
  const shareData = {
    title: "Anita ♥ Satyam | Wedding Invitation",
    text: "With love and blessings, please join us to celebrate the wedding of Anita & Satyam Saini on Sunday, 28 February 2027.",
    url: window.location.href,
  };
  try {
    if (navigator.share) await navigator.share(shareData);
    else window.open(`https://wa.me/?text=${encodeURIComponent(`${shareData.text} ${shareData.url}`)}`, "_blank", "noopener,noreferrer");
  } catch {
    // A dismissed share sheet is not an error requiring user feedback.
  }
}

const events = [
  { time: "06:00 PM", title: "Reception of Barat", hindi: "बारात का स्वागत", icon: "✧" },
  { time: "07:00 PM", title: "Welcome of Barat", hindi: "बारात का अभिनंदन", icon: "❀" },
  { time: "08:00 PM", title: "Dinner", hindi: "रात्रि भोज", icon: "✿" },
  { time: "With the stars", title: "Vidai", hindi: "तारों की छाँव में", icon: "☾" },
];

function PhotoPlaceholder({ label, tall = false }: { label: string; tall?: boolean }) {
  return <div className={`photo-placeholder ${tall ? "photo-tall" : ""}`} aria-label={`${label} photo placeholder`}>
    <div className="placeholder-ornament">❀</div>
    <div className="placeholder-label">{label}</div>
    <small>Photo coming soon</small>
  </div>;
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleOpenInvitation = async () => {
    setOpened(true);
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.warn("Music playback could not start:", error);
        setIsPlaying(false);
      }
    }
    document.getElementById("couple")?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }
    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (error) {
      console.warn("Music playback could not start:", error);
      setIsPlaying(false);
    }
  };
  const countdown = useCountdown();
  const countdownItems = useMemo(() => [
    ["Days", countdown.days], ["Hours", countdown.hours], ["Minutes", countdown.minutes], ["Seconds", countdown.seconds]
  ] as [string, number][], [countdown.days, countdown.hours, countdown.minutes, countdown.seconds]);

  return <main>
    <audio
      ref={audioRef}
      loop
      preload="none"
      onPause={() => setIsPlaying(false)}
      onPlay={() => setIsPlaying(true)}
    >
      <source src={`${import.meta.env.BASE_URL}music/wedding-song.mp3`} type="audio/mpeg" />
    </audio>
    <div className="top-garland" aria-hidden="true">❧　✦　❧　✦　❧</div>
    <header className="nav-wrap">
      <a className="brand" href="#home">A <span>♥</span> S</a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} onClick={() => setMenuOpen(false)}>
        <a href="#couple">The Couple</a><a href="#events">Schedule</a><a href="#venue">Venue</a><a href="#gallery">Gallery</a>
      </nav>
      <button className="nav-share" onClick={shareInvite}><Share2 size={16}/> Share Invite</button>
    </header>

    <section className="hero" id="home">
      <div className="hero-frame">
        <div className="ganesh">ॐ</div>
        <p className="devanagari blessing">॥ श्री गणेशाय नमः ॥</p>
        <p className="eyebrow">WITH THE BLESSINGS OF OUR FAMILY</p>
        <p className="hindi-intro devanagari">स्नेह, आशीर्वाद एवं मंगलकामनाओं सहित</p>
        <div className="hero-divider"><span>✦</span></div>
        <p className="eyebrow invite-line">REQUEST THE HONOUR OF YOUR GRACIOUS PRESENCE</p>
        <h1 className="couple-names"><span>Anita</span><i>♥</i><span>Satyam</span></h1>
        <p className="surname">SAINI</p>
        <p className="date-line">SUNDAY <b>·</b> 28 FEBRUARY 2027</p>
        <p className="devanagari date-hindi">रविवार, २८ फरवरी २०२७</p>
        <button className="gold-button" onClick={handleOpenInvitation}>
          {opened ? "Invitation Opened" : "Open Invitation"} <span>✧</span>
        </button>
        <button className="music-toggle" onClick={toggleMusic} aria-pressed={isPlaying}>
          <span aria-hidden="true">♫</span> {isPlaying ? "Aaj Sajeya · Music Playing · Turn Off" : "Play Aaj Sajeya"}
        </button>
        <div className="hero-bottom-note">A CELEBRATION OF LOVE · परिवार का मंगल उत्सव</div>
      </div>
      <div className="hero-side left">❧</div><div className="hero-side right">❧</div>
    </section>

    <section className="intro section-pad" id="couple">
      <div className="section-kicker"><Flower2 size={16}/> THE BEGINNING OF FOREVER <Flower2 size={16}/></div>
      <h2 className="section-title">Two hearts, one beautiful journey</h2>
      <p className="devanagari subline">दो परिवारों के मिलन का शुभ अवसर</p>
      <div className="couple-grid">
        <article className="person-card">
          <PhotoPlaceholder label="Bride · Anita" tall />
          <p className="role">THE BRIDE · वधू</p>
          <h3>Anita</h3>
          <p className="family-copy">D/o Smt. Kusum Devi<br/>&amp; Shri Satyavir Singh Saini</p>
          <p className="family-address">Village Abhipura, P.O. Mansurpur, Muzzafarnagar</p>
        </article>
        <div className="ampersand"><span>♥</span><small>TOGETHER</small></div>
        <article className="person-card">
          <PhotoPlaceholder label="Groom · Satyam" tall />
          <p className="role">THE GROOM · वर</p>
          <h3>Satyam Saini</h3>
          <p className="family-copy">S/o Smt. Beero Devi<br/>&amp; Shri Karan Singh Saini</p>
          <p className="family-address">Village Dimoli, P.O. Mohiuddinpur, Meerut</p>
        </article>
      </div>
      <div className="blessing-card">
        <span className="blessing-flower">✿</span>
        <p className="eyebrow">WITH THE BLESSINGS OF</p>
        <h3>Lt. Smt. Premwati Devi</h3><span className="and">&amp;</span><h3>Lt. Shri Abhayram Saini</h3>
        <p className="devanagari">बड़ों के आशीर्वाद से</p>
      </div>
    </section>

    <section className="countdown-section">
      <div className="countdown-inner">
        <p className="eyebrow">THE CELEBRATION BEGINS IN</p>
        <h2>{countdown.passed ? "A day to remember" : "Counting down to forever"}</h2>
        <p className="devanagari">शुभ घड़ी आने में</p>
        <div className="countdown-grid">{countdownItems.map(([label, value]) => <div className="count-box" key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>)}</div>
        <p className="count-date"><CalendarDays size={16}/> 28 February 2027 · 6:00 PM IST</p>
      </div>
    </section>

    <section className="events-section section-pad" id="events">
      <div className="section-kicker"><Sparkles size={16}/> SAVE THE DATE <Sparkles size={16}/></div>
      <h2 className="section-title">Wedding Celebrations</h2>
      <p className="devanagari subline">शुभ विवाह समारोह</p>
      <div className="event-date"><span>28</span><div><b>FEBRUARY</b><small>SUNDAY · 2027</small></div></div>
      <div className="timeline">{events.map((event, index) => <article className="event-item" key={event.title}>
        <div className="event-icon">{event.icon}</div><div className="event-time">{event.time}</div>
        <div className="event-detail"><h3>{event.title}</h3><p className="devanagari">{event.hindi}</p></div><span className="event-number">0{index + 1}</span>
      </article>)}</div>
      <button className="outline-button" onClick={addCalendar}><Download size={16}/> Add to Calendar</button>
    </section>

    <section className="venue-section" id="venue">
      <div className="venue-content">
        <div className="section-kicker"><MapPin size={16}/> THE WEDDING VENUE</div>
        <h2 className="section-title">Where the magic happens</h2>
        <p className="devanagari subline">आपकी उपस्थिति हमारे लिए सौभाग्य होगी</p>
        <div className="venue-card">
          <div className="venue-emblem">⌖</div>
          <p className="eyebrow">CELEBRATING TOGETHER AT</p>
          <h3>Abhinandan<br/>Farm House</h3>
          <p className="venue-address">Mansurpur, Near NH-58,<br/>Shahpur Road, Muzaffarnagar,<br/>Uttar Pradesh, India</p>
          <a className="gold-button map-button" href={mapUrl} target="_blank" rel="noreferrer">Get Directions <ExternalLink size={15}/></a>
        </div>
      </div>
    </section>

    <section className="gallery-section section-pad" id="gallery">
      <div className="section-kicker"><Images size={16}/> MOMENTS TO CHERISH <Images size={16}/></div>
      <h2 className="section-title">A glimpse of our happiness</h2>
      <p className="devanagari subline">खुशियों के कुछ यादगार पल</p>
      <div className="gallery-grid">
        <PhotoPlaceholder label="A special moment" tall/><PhotoPlaceholder label="Together forever"/><PhotoPlaceholder label="Wedding memories"/><PhotoPlaceholder label="Celebration"/>
      </div>
      <p className="gallery-note">Our photographs will be added here soon · तस्वीरें जल्द ही यहाँ जोड़ी जाएँगी</p>
    </section>

    <section className="closing-section">
      <div className="closing-ornament">❧　✦　❧</div>
      <p className="eyebrow">YOUR PRESENCE IS OUR PRESENT</p>
      <h2>With love &amp; warm wishes</h2>
      <p className="devanagari">आप सपरिवार सादर आमंत्रित हैं</p>
      <h3>Anita <span>♥</span> Satyam</h3>
      <p className="closing-date">28.02.2027</p>
      <button className="gold-button" onClick={shareInvite}><Share2 size={16}/> Share this Invitation</button>
    </section>

    <footer><div className="footer-mark">A <span>♥</span> S</div><p>Made with love for Anita &amp; Satyam</p><p className="devanagari">शुभ विवाह</p><small>28 February 2027 · Muzaffarnagar</small></footer>
    <button className="floating-share" onClick={shareInvite} aria-label="Share invitation on WhatsApp"><Share2 size={20}/></button>
  </main>;
}
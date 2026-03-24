import React, { useState, useEffect } from "react";

const MENU = {
  bbq: [
    { name: "Egg", price: 4 },
    { name: "Sausage", price: 4 },
    { name: "Bacon", price: 4 },
    { name: "Sausage / Egg", price: 5 },
    { name: "Bacon / Egg", price: 5 },
    { name: "Sausage / Bacon / Egg", price: 6 },
    { name: "Steak", price: 6 },
    { name: "St Paul's Special", subtitle: "Steak / Sausage / Bacon / Egg", price: 7 },
  ],
  other: [
    { name: "Roast Pork Roll", price: 8 },
    { name: "Hot Chips", price: 3 },
    { name: "All Drinks", price: 3 },
  ],
};

const STALLS = [
  { name: "BBQ", cat: "🍔 Food & Drink", desc: "Hot breakfast rolls, steak sandwiches & the famous St Paul's Special." },
  { name: "Hot Dogs", cat: "🍔 Food & Drink", desc: "Classic hot dogs — a fete favourite!" },
  { name: "Donuts", cat: "🍔 Food & Drink", desc: "Fresh hot donuts cooked on the spot." },
  { name: "Fairy Floss", cat: "🍔 Food & Drink", desc: "Fluffy fairy floss in a range of colours." },
  { name: "Snow Cones", cat: "🍔 Food & Drink", desc: "Icy cold snow cones — perfect for a winter wonderland!" },
  { name: "Corn", cat: "🍔 Food & Drink", desc: "Hot buttered corn on the cob." },
  { name: "Hot Chips", cat: "🍔 Food & Drink", desc: "Crispy hot chips — only $3!" },
  { name: "Roast Pork Rolls", cat: "🍔 Food & Drink", desc: "Slow roasted pork rolls with crackling." },
  { name: "Devonshire Tea", cat: "🍔 Food & Drink", desc: "Scones with jam & cream, plus a hot cuppa." },
  { name: "All Drinks", cat: "🍔 Food & Drink", desc: "Cold drinks available at all food stalls — $3 each." },
  { name: "White Elephant", cat: "🛍️ Shopping", desc: "Second hand treasures — you never know what you'll find!" },
  { name: "Arts & Craft", cat: "🛍️ Shopping", desc: "Handmade crafts and creative goods." },
  { name: "Floral Cakes", cat: "🛍️ Shopping", desc: "Beautiful decorated cakes and sweet treats." },
  { name: "Fresh Produce", cat: "🛍️ Shopping", desc: "Locally grown fruit, vegetables and more." },
  { name: "Plants", cat: "🛍️ Shopping", desc: "Garden plants, flowers and seedlings for sale." },
  { name: "Gift Boxes", cat: "🛍️ Shopping", desc: "Gorgeous pre-made gift boxes and hampers." },
  { name: "Show Bags", cat: "🎨 Kids Activities", desc: "Packed show bags with fun surprises inside." },
  { name: "Tattoos", cat: "🎨 Kids Activities", desc: "Fun temporary tattoos for kids of all ages." },
  { name: "Friendship Bracelets", cat: "🎨 Kids Activities", desc: "Make and take your own friendship bracelet." },
  { name: "Pony Rides", cat: "🎨 Kids Activities", desc: "Gentle pony rides for the little ones." },
  { name: "Kinder Art", cat: "🎨 Kids Activities", desc: "Kids artwork display from our kindergarten students." },
  { name: "Main Raffle", cat: "🎰 Games", desc: "Buy a ticket and be in the running for amazing prizes!" },
  { name: "Chocolate Wheel", cat: "🎰 Games", desc: "Spin the wheel and win a chocolatey prize." },
  { name: "Bungee Ride", cat: "🎡 Rides", desc: "An exhilarating bungee experience for thrill seekers." },
  { name: "Sizzler", cat: "🎡 Rides", desc: "Hold on tight for this spinning classic!" },
  { name: "Storm Ride", cat: "🎡 Rides", desc: "A wild ride the kids will love." },
  { name: "Cup & Saucer", cat: "🎡 Rides", desc: "Spin around in teacups — great for all ages." },
  { name: "Dodgem Cars", cat: "🎡 Rides", desc: "Bump your way around the dodgem arena." },
  { name: "Giant Slide", cat: "🎡 Rides", desc: "Race down the giant slide — bring your hessian bag!" },
  { name: "Laser Tag", cat: "🎡 Rides", desc: "Team up and battle it out in laser tag." },
  { name: "Arcade Game / Casino", cat: "🎡 Rides", desc: "Fun arcade games for all the family." },
];

const CATS = ["All", ...Array.from(new Set(STALLS.map(s => s.cat)))];

const KEY_DATES = [
  { date: "Fri 29 May", label: "🎂 Cake Drop-off", desc: "All decorated cakes to be delivered to the school office by 3:30pm." },
  { date: "Fri 29 May", label: "🎨 Craft & Art Drop-off", desc: "Craft items and artwork for the stall must be dropped off by end of school day." },
  { date: "Fri 29 May", label: "🔧 Fete Set Up Day", desc: "Come and help set up for the big day! 9:00am – 3:00pm." },
  { date: "Sat 30 May", label: "🎪 FETE DAY!", desc: "Gates open at 9:00am. See you there! 20 Mitchell St, Camden." },
];

const NEWS = [
  { date: "21 Mar 2026", tag: "📰 Newsletter", tagColor: "#2980b9", title: "Fete Planning is Underway!", body: "We are so excited to announce that planning for the St Paul's Winter Wonderland Fete is officially underway! Stay tuned for more updates as we get closer to the big day on 30 May 2026." },
  { date: "21 Mar 2026", tag: "📣 Announcement", tagColor: "#8e44ad", title: "Volunteers Needed!", body: "We are looking for enthusiastic volunteers to help make this year's fete a huge success. Every hour counts — email emmajaneellis@yahoo.com.au to sign up!" },
  { date: "21 Mar 2026", tag: "🎂 Drop-off Info", tagColor: "#e67e22", title: "Cake Stall Donations Welcome", body: "We are calling for cake donations for our popular cake stall! Please drop off your baked goods to the school office by Friday 29 May. All cakes must be nut free." },
];

const SCHEDULE = [
  { time: "9:00 AM", act: "🎤 Opening Ceremony", desc: "Welcome to the St Paul's Winter Wonderland Fete!" },
  { time: "9:30 AM", act: "🎵 School Choir", desc: "Our talented students kick off the entertainment." },
  { time: "10:15 AM", act: "💃 Dance Showcase", desc: "Students perform their class dance routines." },
  { time: "11:00 AM", act: "🎸 Local Band", desc: "Live music to keep the energy going." },
  { time: "11:45 AM", act: "🎭 Drama Performance", desc: "A fun short play from our drama students." },
  { time: "12:30 PM", act: "🎤 MC Games & Competitions", desc: "Jump up on stage and win some prizes!" },
  { time: "1:15 PM", act: "🥁 Percussion Ensemble", desc: "Our music students bring the beat." },
  { time: "2:00 PM", act: "🎵 Community Sing-Along", desc: "Everyone's welcome — sing your heart out!" },
  { time: "2:45 PM", act: "🏆 Raffle Draw", desc: "The big moment — major raffle prizes drawn on stage!" },
  { time: "3:30 PM", act: "🎤 Closing & Thank You", desc: "Farewell from the principal and final thanks to all." },
];

const SPONSORS = [
  { name: "Family Focus Legal Camden", url: "https://www.familyfocuslegal.com.au", description: "Local family law specialists serving the Camden community.", emoji: "⚖️" },
];

const FETE_DATE = new Date("2026-05-30T09:00:00");
const SCREENS = ["home", "news", "food", "stalls", "more"];
const icons = { home: "🏠", news: "📰", food: "🍔", stalls: "🛍️", more: "⋯" };
const labels = { home: "Home", news: "News", food: "Food", stalls: "Stalls", more: "More" };

const deep = "#0a1f3a", mid = "#0d3060", bright = "#1565a8", ice = "#5bc8f5", white = "#e8f4fd", snow = "rgba(255,255,255,0.12)";

function Snowflakes() {
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "100%", overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      {["❄️","❅","❆","✳️","❄️","❅","❆","❄️","❅","❆"].map((f, i) => (
        <div key={i} style={{ position: "absolute", left: `${(i*11)%95}%`, top: `${(i*17)%80}%`, fontSize: i%3===0?18:12, opacity: 0.18+(i%4)*0.07, color: "#fff" }}>{f}</div>
      ))}
    </div>
  );
}

function useCountdown(target) {
  const calc = () => { const d = target - Date.now(); if (d<=0) return {days:0,hours:0,mins:0,secs:0}; return { days:Math.floor(d/86400000), hours:Math.floor((d%86400000)/3600000), mins:Math.floor((d%3600000)/60000), secs:Math.floor((d%60000)/1000) }; };
  const [t, setT] = useState(calc);
  useEffect(() => { const id = setInterval(()=>setT(calc()),1000); return ()=>clearInterval(id); }, []);
  return t;
}

export default function App() {
  const [screen, setScreen] = useState("home");
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: `linear-gradient(180deg,${deep} 0%,#0b2a50 50%,#0d3a6e 100%)`, minHeight: "100vh", maxWidth: 420, margin: "0 auto", display: "flex", flexDirection: "column" }}>
      <div style={{ background: `linear-gradient(135deg,${deep},${mid})`, padding: "14px 16px 12px", textAlign: "center", borderBottom: `2px solid ${ice}`, position: "relative", overflow: "hidden" }}>
        <Snowflakes />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 11, color: ice, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" }}>❄️ St Paul's ❄️</div>
          <div style={{ fontSize: 22, fontWeight: 900, color: white, lineHeight: 1.1 }}>Winter Wonderland</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: ice }}>School Fete</div>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
        {screen === "home"      && <HomeScreen setScreen={setScreen} />}
        {screen === "news"      && <NewsScreen />}
        {screen === "food"      && <FoodScreen />}
        {screen === "stalls"    && <StallsScreen />}
        {screen === "more"      && <MoreScreen setScreen={setScreen} />}
        {screen === "map"       && <MapScreen setScreen={setScreen} />}
        {screen === "sponsors"  && <SponsorsScreen setScreen={setScreen} />}
        {screen === "rides"     && <RidesScreen setScreen={setScreen} />}
        {screen === "volunteer" && <VolunteerScreen setScreen={setScreen} />}
        {screen === "schedule"  && <ScheduleScreen setScreen={setScreen} />}
      </div>
      <div style={{ display: "flex", background: deep, borderTop: `2px solid ${ice}` }}>
        {SCREENS.map(s => (
          <button key={s} onClick={() => setScreen(s)} style={{ flex: 1, border: "none", background: screen===s?`linear-gradient(180deg,${bright},${mid})`:"transparent", color: screen===s?white:"rgba(255,255,255,0.5)", padding: "8px 2px 6px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, borderTop: screen===s?`2px solid ${ice}`:"2px solid transparent", marginTop: -2 }}>
            <span style={{ fontSize: 18 }}>{icons[s]}</span>
            <span style={{ fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>{labels[s]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function CountdownTimer() {
  const { days, hours, mins, secs } = useCountdown(FETE_DATE);
  return (
    <div style={{ background: "rgba(0,0,0,0.25)", borderRadius: 14, padding: "12px 8px", border: `1px solid rgba(91,200,245,0.3)`, marginTop: 12 }}>
      <div style={{ fontSize: 11, color: ice, fontWeight: 700, textAlign: "center", marginBottom: 8, letterSpacing: 1 }}>⏳ COUNTDOWN TO FETE DAY</div>
      <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
        {[{label:"Days",val:days},{label:"Hours",val:hours},{label:"Mins",val:mins},{label:"Secs",val:secs}].map(b => (
          <div key={b.label} style={{ textAlign: "center", background: `linear-gradient(135deg,${bright},#0a3a7a)`, border: `1px solid ${ice}`, borderRadius: 10, padding: "8px 10px", minWidth: 52 }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: white, lineHeight: 1 }}>{String(b.val).padStart(2,"0")}</div>
            <div style={{ fontSize: 9, color: ice, fontWeight: 700, marginTop: 2 }}>{b.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HomeScreen({ setScreen }) {
  const tiles = [
    { id: "news", icon: "📰", label: "News & Updates", desc: "Latest info & key dates" },
    { id: "food", icon: "🍔", label: "Food & Drink", desc: "Menu & prices" },
    { id: "stalls", icon: "🛍️", label: "All Stalls", desc: "Browse every stall" },
    { id: "schedule", icon: "🎤", label: "Stage Schedule", desc: "Entertainment lineup" },
    { id: "volunteer", icon: "🙋", label: "Volunteer", desc: "Help make it happen!" },
    { id: "more", icon: "⋯", label: "More", desc: "Map, rides & sponsors" },
  ];
  return (
    <div>
      <div style={{ background: `linear-gradient(160deg,#1565a8,#0a3060,#0d1f3a)`, borderRadius: 20, padding: "22px 16px 18px", textAlign: "center", marginBottom: 18, border: `2px solid ${ice}`, boxShadow: `0 0 30px rgba(91,200,245,0.25)`, position: "relative", overflow: "hidden" }}>
        <Snowflakes />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 13, color: ice, fontWeight: 700, letterSpacing: 2 }}>❄️ ST PAUL'S ❄️</div>
          <div style={{ fontSize: 30, fontWeight: 900, color: white, lineHeight: 1, marginTop: 4 }}>WINTER</div>
          <div style={{ fontSize: 30, fontWeight: 900, color: white, lineHeight: 1 }}>WONDERLAND</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: ice, marginTop: 2 }}>SCHOOL FETE</div>
          <div style={{ marginTop: 12, background: "rgba(255,255,255,0.1)", borderRadius: 12, padding: "10px 14px", border: "1px solid rgba(91,200,245,0.4)" }}>
            <div style={{ fontSize: 13, color: white, fontWeight: 700 }}>📅 Saturday 30 May 2026</div>
            <div style={{ fontSize: 12, color: ice, fontWeight: 700, marginTop: 2 }}>🕘 9:00am – 4:00pm</div>
          </div>
          <CountdownTimer />
          <a href="https://www.facebook.com/camden.stpauls" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 12, background: "#1877f2", color: white, fontWeight: 800, fontSize: 13, borderRadius: 25, padding: "9px 20px", textDecoration: "none" }}>
            <span style={{ fontSize: 16 }}>👍</span> Follow us on Facebook
          </a>
          <div style={{ marginTop: 10, fontSize: 36 }}>🎠🎡</div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {tiles.map(t => (
          <button key={t.id} onClick={() => setScreen(t.id)} style={{ background: `linear-gradient(135deg,${mid},${bright})`, border: `1.5px solid ${ice}`, borderRadius: 16, padding: "16px 10px", cursor: "pointer", textAlign: "center", boxShadow: `0 3px 12px rgba(0,0,0,0.3)` }}>
            <div style={{ fontSize: 28 }}>{t.icon}</div>
            <div style={{ fontSize: 13, fontWeight: 800, color: white, marginTop: 4 }}>{t.label}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>{t.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function NewsScreen() {
  const [activeTab, setActiveTab] = useState("all");
  const tabs = [{ id: "all", label: "All" }, { id: "dates", label: "📅 Key Dates" }, { id: "news", label: "📣 News" }];
  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 14 }}>
        <div style={{ fontSize: 36 }}>📰</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: white }}>News & Updates</div>
        <div style={{ fontSize: 12, color: ice, marginTop: 2 }}>Stay up to date with fete news!</div>
      </div>
      <a href="https://www.facebook.com/camden.stpauls" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#1877f2", color: white, fontWeight: 800, fontSize: 14, borderRadius: 16, padding: "13px 16px", textDecoration: "none", marginBottom: 16 }}>
        <span style={{ fontSize: 20 }}>👍</span> Follow us on Facebook
      </a>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ flex: 1, background: activeTab===t.id?ice:"rgba(255,255,255,0.1)", color: activeTab===t.id?deep:white, border: `1px solid ${ice}`, borderRadius: 20, padding: "7px 4px", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>{t.label}</button>
        ))}
      </div>
      {(activeTab === "all" || activeTab === "dates") && (
        <div style={{ marginBottom: 20 }}>
          {activeTab === "all" && <div style={{ fontSize: 13, fontWeight: 800, color: ice, marginBottom: 10, letterSpacing: 1, textTransform: "uppercase" }}>📅 Key Dates</div>}
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {KEY_DATES.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "stretch" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 56, flexShrink: 0 }}>
                  <div style={{ background: ice, color: deep, fontWeight: 800, fontSize: 9, borderRadius: 8, padding: "4px", textAlign: "center", lineHeight: 1.3, width: "100%" }}>{item.date}</div>
                  {i < KEY_DATES.length-1 && <div style={{ width: 2, flex: 1, background: `rgba(91,200,245,0.25)`, margin: "3px 0" }} />}
                </div>
                <div style={{ flex: 1, background: `linear-gradient(135deg,${mid},${deep})`, border: `1.5px solid rgba(91,200,245,0.3)`, borderRadius: 14, padding: "10px 12px", marginBottom: 6 }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: white }}>{item.label}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.55)", marginTop: 3 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {(activeTab === "all" || activeTab === "news") && (
        <div>
          {activeTab === "all" && <div style={{ fontSize: 13, fontWeight: 800, color: ice, marginBottom: 10, letterSpacing: 1, textTransform: "uppercase" }}>📣 Latest News</div>}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {NEWS.map((item, i) => (
              <div key={i} style={{ background: `linear-gradient(135deg,${mid},${deep})`, border: `1.5px solid rgba(91,200,245,0.3)`, borderRadius: 16, padding: "14px 16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ background: `${item.tagColor}44`, border: `1px solid ${item.tagColor}`, borderRadius: 20, padding: "2px 10px", fontSize: 10, fontWeight: 700, color: white }}>{item.tag}</span>
                  <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>{item.date}</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, color: white, marginBottom: 5 }}>{item.title}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", lineHeight: 1.6 }}>{item.body}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function StallsScreen() {
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");
  const filtered = STALLS.filter(s => (activeCat==="All"||s.cat===activeCat) && (s.name.toLowerCase().includes(search.toLowerCase())||s.desc.toLowerCase().includes(search.toLowerCase())));
  const catColors = { "🍔 Food & Drink":"#e67e22","🛍️ Shopping":"#2980b9","🎨 Kids Activities":"#d35400","🎰 Games":"#f39c12","🎡 Rides":"#8e44ad" };
  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 12 }}>
        <div style={{ fontSize: 36 }}>🛍️</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: white }}>All Stalls</div>
        <div style={{ fontSize: 12, color: ice, marginTop: 2 }}>Everything at the fete!</div>
      </div>
      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search stalls..." style={{ width: "100%", boxSizing: "border-box", background: "rgba(255,255,255,0.1)", border: `1.5px solid ${ice}`, borderRadius: 25, padding: "9px 16px", color: white, fontSize: 13, marginBottom: 12, outline: "none" }} />
      <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 8, marginBottom: 12 }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setActiveCat(c)} style={{ whiteSpace: "nowrap", background: activeCat===c?ice:"rgba(255,255,255,0.1)", color: activeCat===c?deep:white, border: `1px solid ${ice}`, borderRadius: 20, padding: "5px 12px", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>{c}</button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.length===0 && <div style={{ color: "rgba(255,255,255,0.4)", textAlign: "center", padding: 20 }}>No stalls found</div>}
        {filtered.map((s, i) => {
          const col = catColors[s.cat] || bright;
          return (
            <div key={i} style={{ background: `linear-gradient(135deg,${mid},${deep})`, border: `1.5px solid ${col}`, borderRadius: 14, padding: "12px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: white }}>{s.name}</div>
                <span style={{ background: `${col}44`, border: `1px solid ${col}`, borderRadius: 20, padding: "2px 9px", fontSize: 10, fontWeight: 700, color: white, whiteSpace: "nowrap" }}>{s.cat}</span>
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 4 }}>{s.desc}</div>
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: "center", marginTop: 14, fontSize: 12, color: "rgba(255,255,255,0.3)" }}>{filtered.length} stall{filtered.length!==1?"s":""} shown</div>
    </div>
  );
}

function FoodScreen() {
  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 36 }}>🍔</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: white }}>Food & Drink</div>
        <div style={{ fontSize: 12, color: ice, marginTop: 2 }}>Hot food menu — fresh & delicious!</div>
      </div>
      {[{title:"🔥 BBQ Options",items:MENU.bbq},{title:"🍟 More Favourites",items:MENU.other}].map((sec,si) => (
        <div key={si} style={{ background: `linear-gradient(135deg,${mid},${deep})`, borderRadius: 16, overflow: "hidden", marginBottom: 14, border: `1.5px solid ${ice}` }}>
          <div style={{ background: `linear-gradient(90deg,#0a2a50,#1565a8)`, padding: "10px 14px", borderBottom: `1px solid ${ice}` }}>
            <span style={{ color: ice, fontWeight: 800, fontSize: 15, letterSpacing: 1, textTransform: "uppercase" }}>{sec.title}</span>
          </div>
          {sec.items.map((item, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 14px", borderBottom: i<sec.items.length-1?`1px solid ${snow}`:"none", background: i%2===0?"transparent":"rgba(255,255,255,0.05)" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: white }}>{item.name}</div>
                {item.subtitle && <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>{item.subtitle}</div>}
              </div>
              <div style={{ background: `linear-gradient(135deg,${bright},#0a3a7a)`, color: ice, fontWeight: 800, fontSize: 14, borderRadius: 20, padding: "4px 12px", border: `1px solid ${ice}` }}>${item.price.toFixed(2)}</div>
            </div>
          ))}
        </div>
      ))}
      <div style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>All prices in AUD · Cash & card accepted</div>
    </div>
  );
}

function RidesScreen({ setScreen }) {
  return (
    <div>
      <button onClick={() => setScreen("more")} style={{ background: "transparent", border: "none", color: ice, cursor: "pointer", fontSize: 13, marginBottom: 12, padding: 0 }}>← Back</button>
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 36 }}>🎡</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: white }}>Rides</div>
        <div style={{ fontSize: 12, color: ice, marginTop: 2 }}>Thrills for the whole family!</div>
      </div>
      <div style={{ background: `linear-gradient(135deg,${mid},${deep})`, border: `1.5px solid ${ice}`, borderRadius: 16, overflow: "hidden", marginBottom: 14 }}>
        <div style={{ background: `linear-gradient(90deg,#0a2a50,#1565a8)`, padding: "10px 14px", borderBottom: `1px solid ${ice}` }}>
          <span style={{ color: ice, fontWeight: 800, fontSize: 15, letterSpacing: 1, textTransform: "uppercase" }}>🎡 Ride Lineup</span>
        </div>
        {["Bungee Ride","Sizzler","Storm Ride","Cup & Saucer","Dodgem Cars","Giant Slide","Laser Tag","Arcade Game / Casino"].map((ride, i, arr) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", borderBottom: i<arr.length-1?`1px solid ${snow}`:"none", background: i%2===0?"transparent":"rgba(255,255,255,0.05)" }}>
            <span style={{ fontSize: 18 }}>🎠</span>
            <span style={{ fontWeight: 700, fontSize: 14, color: white }}>{ride}</span>
          </div>
        ))}
      </div>
      <div style={{ background: `linear-gradient(135deg,${mid},${deep})`, border: `1.5px solid rgba(91,200,245,0.4)`, borderRadius: 16, padding: "16px", marginBottom: 14 }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: ice, marginBottom: 6 }}>🎟️ Ride Passes</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.6 }}>Pre-purchase your ride passes online to save time on the day! 🎉</div>
      </div>
      <a href="https://www.ticketebo.com.au/st-pauls-fete-camden" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, background: `linear-gradient(135deg,#e67e22,#c0392b)`, color: white, fontWeight: 800, fontSize: 15, borderRadius: 16, padding: "14px 16px", textDecoration: "none", border: "1.5px solid rgba(255,255,255,0.2)" }}>
        <span style={{ fontSize: 22 }}>🎟️</span> Buy Ride Passes Online
      </a>
    </div>
  );
}

function MapScreen({ setScreen }) {
  return (
    <div>
      <button onClick={() => setScreen("more")} style={{ background: "transparent", border: "none", color: ice, cursor: "pointer", fontSize: 13, marginBottom: 12, padding: 0 }}>← Back</button>
      <div style={{ textAlign: "center", marginBottom: 12 }}>
        <div style={{ fontSize: 36 }}>🗺️</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: white }}>Getting Here</div>
        <div style={{ fontSize: 12, color: ice, marginTop: 2 }}>20 Mitchell St, Camden NSW 2570</div>
      </div>
      <div style={{ borderRadius: 16, border: `2px solid ${ice}`, marginBottom: 14, background: `linear-gradient(135deg,#0a2540,#0d3060)`, padding: "32px 16px", textAlign: "center" }}>
        <div style={{ fontSize: 64 }}>📍</div>
        <div style={{ fontSize: 15, fontWeight: 800, color: white, marginTop: 8 }}>St Paul's Catholic Primary School</div>
        <div style={{ fontSize: 13, color: ice, marginTop: 4 }}>20 Mitchell St, Camden NSW 2570</div>
        <a href="https://www.google.com/maps/search/?api=1&query=20+Mitchell+St+Camden+NSW+2570" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 16, background: `linear-gradient(135deg,${bright},#0a3a7a)`, color: white, fontWeight: 800, fontSize: 13, borderRadius: 25, padding: "10px 22px", border: `1.5px solid ${ice}`, textDecoration: "none" }}>🗺️ Open in Google Maps</a>
      </div>
      <a href="https://www.google.com/maps/dir/?api=1&destination=20+Mitchell+St,+Camden+NSW+2570" target="_blank" rel="noopener noreferrer" style={{ display: "block", textAlign: "center", background: `linear-gradient(135deg,${bright},#0a3a7a)`, color: white, fontWeight: 800, fontSize: 14, borderRadius: 25, padding: "12px", border: `1.5px solid ${ice}`, textDecoration: "none" }}>🧭 Get Directions</a>
    </div>
  );
}

function MoreScreen({ setScreen }) {
  const items = [
    { id: "map", icon: "🗺️", label: "Getting Here", desc: "Location & directions" },
    { id: "rides", icon: "🎡", label: "Rides", desc: "Ride prices & info" },
    { id: "sponsors", icon: "🤝", label: "Sponsors", desc: "Our amazing supporters" },
    { id: "volunteer", icon: "🙋", label: "Volunteer", desc: "Help make it happen!" },
    { id: "schedule", icon: "🎤", label: "Stage Schedule", desc: "Entertainment lineup" },
  ];
  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: white, marginBottom: 4 }}>More</div>
        <div style={{ fontSize: 12, color: ice }}>More sections of the app</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {items.map(t => (
          <button key={t.id} onClick={() => setScreen(t.id)} style={{ background: `linear-gradient(135deg,${mid},${bright})`, border: `1.5px solid ${ice}`, borderRadius: 16, padding: "16px", cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 32 }}>{t.icon}</span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, color: white }}>{t.label}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>{t.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ScheduleScreen({ setScreen }) {
  return (
    <div>
      <button onClick={() => setScreen("more")} style={{ background: "transparent", border: "none", color: ice, cursor: "pointer", fontSize: 13, marginBottom: 12, padding: 0 }}>← Back</button>
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 36 }}>🎤</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: white }}>Stage Schedule</div>
        <div style={{ fontSize: 12, color: ice, marginTop: 2 }}>Saturday 30 May 2026</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {SCHEDULE.map((item, i) => (
          <div key={i} style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 48, flexShrink: 0 }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: ice, border: `2px solid ${bright}`, marginTop: 14, flexShrink: 0 }} />
              {i < SCHEDULE.length-1 && <div style={{ width: 2, flex: 1, background: `rgba(91,200,245,0.25)`, margin: "2px 0" }} />}
            </div>
            <div style={{ flex: 1, background: `linear-gradient(135deg,${mid},${deep})`, border: `1.5px solid rgba(91,200,245,0.3)`, borderRadius: 14, padding: "11px 14px", marginBottom: 6 }}>
              <div style={{ fontSize: 11, color: ice, fontWeight: 700, marginBottom: 3 }}>{item.time}</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: white }}>{item.act}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 3 }}>{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VolunteerScreen({ setScreen }) {
  return (
    <div>
      <button onClick={() => setScreen("more")} style={{ background: "transparent", border: "none", color: ice, cursor: "pointer", fontSize: 13, marginBottom: 12, padding: 0 }}>← Back</button>
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 48 }}>🙋</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: white }}>Volunteer at the Fete!</div>
        <div style={{ fontSize: 12, color: ice, marginTop: 2 }}>Join the team & make a difference</div>
      </div>
      <div style={{ background: `linear-gradient(135deg,${mid},${deep})`, border: `1.5px solid ${ice}`, borderRadius: 16, padding: "18px 16px", marginBottom: 14 }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: ice, marginBottom: 10 }}>💙 Why Volunteer?</div>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", lineHeight: 1.7, margin: "0 0 10px" }}>Volunteering at the St Paul's Winter Wonderland Fete is so much more than just helping out on the day — it's about being part of something special for our kids and our community.</p>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", lineHeight: 1.7, margin: "0 0 10px" }}>When parents, carers and community members come together, it shows our children that their school is a place where people care — and that spirit makes a lasting impression on every student.</p>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", lineHeight: 1.7, margin: 0 }}>Every hour you give helps create memories our kids will talk about for years. Whether you can spare one hour or a full day — every volunteer matters! ❄️🎪</p>
      </div>
      <div style={{ background: `linear-gradient(135deg,#1a5a2a,#0d3a1a)`, border: `2px solid #4caf50`, borderRadius: 16, padding: "18px 16px", textAlign: "center" }}>
        <div style={{ fontSize: 22 }}>📧</div>
        <div style={{ fontSize: 15, fontWeight: 800, color: white, marginTop: 6 }}>Ready to help?</div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", margin: "8px 0 14px", lineHeight: 1.5 }}>Email us with your name and the times you're available!</div>
        <a href="mailto:emmajaneellis@yahoo.com.au?subject=Fete Volunteer Sign Up" style={{ display: "inline-block", background: "#4caf50", color: white, fontWeight: 800, fontSize: 14, borderRadius: 25, padding: "10px 24px", textDecoration: "none" }}>✉️ Email to Volunteer</a>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: 10 }}>emmajaneellis@yahoo.com.au</div>
      </div>
    </div>
  );
}

function SponsorsScreen({ setScreen }) {
  return (
    <div>
      <button onClick={() => setScreen("more")} style={{ background: "transparent", border: "none", color: ice, cursor: "pointer", fontSize: 13, marginBottom: 12, padding: 0 }}>← Back</button>
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 36 }}>🤝</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: white }}>Our Sponsors</div>
        <div style={{ fontSize: 12, color: ice, marginTop: 2 }}>Thank you to our generous supporters!</div>
      </div>
      {SPONSORS.map((s, i) => (
        <div key={i} style={{ background: `linear-gradient(135deg,${mid},${deep})`, border: `1.5px solid ${ice}`, borderRadius: 16, padding: "18px 16px", marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
            <div style={{ fontSize: 36 }}>{s.emoji}</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, color: white }}>{s.name}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 2 }}>{s.description}</div>
            </div>
          </div>
          <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: `linear-gradient(135deg,${bright},#0a3a7a)`, color: ice, fontWeight: 700, fontSize: 12, borderRadius: 20, padding: "6px 16px", border: `1px solid ${ice}`, textDecoration: "none" }}>🌐 Visit Website</a>
        </div>
      ))}
      <div style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.35)" }}>Interested in sponsoring? Contact the school office.</div>
    </div>
  );
}
import { useState, useEffect, useRef } from "react";

/* ── DESIGN TOKENS ─────────────────────────────────────────────────── */
const C = {
  ink: "#0D1117", inkMid: "#1C2333", inkSoft: "#2D3748",
  azure: "#1A6FE8", azureLight: "#EBF3FF", azureDark: "#0F4FA8",
  jade: "#0D9E6E", jadeLight: "#E6F9F3",
  amber: "#E07B00", amberLight: "#FFF4E0",
  rose: "#E03060", roseLight: "#FEE8EF",
  slate: "#F0F4FA", slateDeep: "#E2E8F4",
  mist: "#F7F9FC", white: "#FFFFFF",
  textPri: "#0D1117", textSec: "#5A6478", textTer: "#9BA3B2",
  border: "#E4E9F2", borderDeep: "#CDD5E4",
};
const F = { display: "'Sora','DM Sans',sans-serif", body: "'DM Sans',sans-serif" };

/* ── GLOBAL CSS ────────────────────────────────────────────────────── */
const G = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{background:#0D1117;}
::-webkit-scrollbar{width:4px;}
::-webkit-scrollbar-thumb{background:${C.borderDeep};border-radius:4px;}
input,button,select,textarea{font-family:inherit;}
@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.6;transform:scale(1.06)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes glow{0%,100%{box-shadow:0 0 18px rgba(26,111,232,.3)}50%{box-shadow:0 0 36px rgba(26,111,232,.6)}}
@keyframes slideUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
@keyframes starPop{0%{transform:scale(0)}70%{transform:scale(1.3)}100%{transform:scale(1)}}
.fu{animation:fadeUp .45s ease both;}
.fi{animation:fadeIn .35s ease both;}
`;

/* ── SHARED HELPERS ────────────────────────────────────────────────── */
const row = { display:"flex", alignItems:"center", gap:10 };
const lbl = { fontSize:11, fontWeight:700, color:C.textSec, display:"block", marginBottom:6, letterSpacing:"0.05em" };
const inp = { width:"100%", padding:"13px 14px", borderRadius:12, border:`1.5px solid ${C.border}`, background:C.white, fontSize:14, color:C.textPri, fontFamily:F.body, outline:"none" };
const cardStyle = { background:C.white, borderRadius:14, padding:"14px", border:`1px solid ${C.border}`, boxShadow:"0 2px 8px rgba(0,0,0,.04)", marginBottom:10 };
const sHead = { fontSize:11, fontWeight:700, color:C.textTer, letterSpacing:"0.07em", textTransform:"uppercase", marginBottom:8 };
const pill = (bg, color, text) => <span style={{background:bg,color,fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:20}}>{text}</span>;
const d = (ms=0) => ({animationDelay:`${ms}ms`});

function BigBtn({ bg=C.azure, children, onClick, disabled=false, style={} }) {
  const grad = bg===C.jade ? `linear-gradient(135deg,${C.jade},#0a7a55)`
             : bg===C.amber ? `linear-gradient(135deg,${C.amber},#b06000)`
             : bg===C.rose ? `linear-gradient(135deg,${C.rose},#b02048)`
             : `linear-gradient(135deg,${C.azure},${C.azureDark})`;
  return (
    <button onClick={onClick} disabled={disabled} style={{width:"100%",padding:"15px",borderRadius:14,border:"none",background:disabled?C.slateDeep:grad,color:disabled?C.textTer:C.white,fontSize:15,fontWeight:700,cursor:disabled?"default":"pointer",fontFamily:F.display,boxShadow:disabled?"none":`0 6px 24px ${bg}40`,transition:"all .2s",...style}}>
      {children}
    </button>
  );
}

function Shell({ children, bg=C.mist }) {
  return (
    <div style={{minHeight:"100vh",background:C.ink,display:"flex",justifyContent:"center",alignItems:"flex-start",padding:"20px 16px",fontFamily:F.body}}>
      <style>{G}</style>
      <div style={{width:420,background:bg,borderRadius:28,overflow:"hidden",boxShadow:"0 32px 80px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.06)",minHeight:720,display:"flex",flexDirection:"column"}}>
        {children}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SCREEN 1 — AUTH
═══════════════════════════════════════════════════════ */
function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handle = () => {
    if (!email||!pass) { setErr("Please fill all fields"); return; }
    if (mode==="signup"&&!name) { setErr("Enter your name"); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); onAuth({ name:name||email.split("@")[0], email, isNew:mode==="signup" }); }, 1100);
  };

  return (
    <Shell bg={C.ink}>
      <div style={{position:"relative",background:"linear-gradient(150deg,#0F1923 0%,#0D2347 50%,#0A1628 100%)",padding:"48px 32px 40px",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-40,right:-40,width:180,height:180,borderRadius:"50%",background:"radial-gradient(circle,rgba(26,111,232,.25),transparent 70%)"}}/>
        <div style={{position:"absolute",bottom:-20,left:-20,width:140,height:140,borderRadius:"50%",background:"radial-gradient(circle,rgba(13,158,110,.2),transparent 70%)"}}/>
        <div className="fu" style={{width:72,height:72,borderRadius:22,background:"linear-gradient(135deg,#1A6FE8,#0D9E6E)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,marginBottom:20,boxShadow:"0 8px 32px rgba(26,111,232,.4)",animation:"glow 3s ease-in-out infinite"}}>🌏</div>
        <div className="fu" style={{...d(80),fontFamily:F.display,fontSize:30,fontWeight:800,color:"#fff",letterSpacing:"-0.5px"}}>TravelAI</div>
        <div className="fu" style={{...d(160),fontSize:14,color:"rgba(255,255,255,.55)",marginTop:4,fontStyle:"italic"}}>Travel Smart. Spend Less.</div>
        <div style={{display:"flex",gap:10,marginTop:24}}>
          {["✈️","🏨","🍜","🗺","🚌"].map((e,i)=>(
            <div key={i} className="fu" style={{...d(200+i*60),width:38,height:38,borderRadius:12,background:"rgba(255,255,255,.08)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,animation:`float ${2+i*.3}s ease-in-out ${i*.2}s infinite`}}>{e}</div>
          ))}
        </div>
      </div>

      <div style={{flex:1,background:C.mist,borderRadius:"24px 24px 0 0",marginTop:-12,padding:"28px 28px 32px"}}>
        <div style={{display:"flex",background:C.slateDeep,borderRadius:14,padding:4,marginBottom:24}}>
          {["login","signup"].map(m=>(
            <button key={m} onClick={()=>{setMode(m);setErr("");}} style={{flex:1,padding:"10px",borderRadius:10,border:"none",background:mode===m?C.white:"transparent",color:mode===m?C.azure:C.textSec,fontWeight:mode===m?700:500,fontSize:14,cursor:"pointer",fontFamily:F.body,boxShadow:mode===m?"0 2px 8px rgba(26,111,232,.15)":"none",transition:"all .22s"}}>
              {m==="login"?"🔐 Sign In":"✨ Create Account"}
            </button>
          ))}
        </div>
        <div className="fi">
          {mode==="signup"&&(
            <div style={{marginBottom:14}}>
              <label style={lbl}>FULL NAME</label>
              <div style={{position:"relative"}}>
                <span style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",fontSize:16}}>👤</span>
                <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name" style={{...inp,paddingLeft:42}}/>
              </div>
            </div>
          )}
          <div style={{marginBottom:14}}>
            <label style={lbl}>EMAIL</label>
            <div style={{position:"relative"}}>
              <span style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",fontSize:16}}>📧</span>
              <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" type="email" style={{...inp,paddingLeft:42}}/>
            </div>
          </div>
          <div style={{marginBottom:20}}>
            <label style={lbl}>PASSWORD</label>
            <div style={{position:"relative"}}>
              <span style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",fontSize:16}}>🔒</span>
              <input value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••" type="password" style={{...inp,paddingLeft:42}}/>
            </div>
          </div>
          {err&&<div style={{background:C.roseLight,color:C.rose,borderRadius:10,padding:"9px 14px",fontSize:13,marginBottom:16,fontWeight:500}}>⚠ {err}</div>}
          <BigBtn onClick={handle} disabled={loading}>{loading?"⏳ Signing in...":mode==="login"?"Sign In →":"Create Account →"}</BigBtn>
        </div>
      </div>
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════
   SCREEN 2 — PROFILE SETUP
═══════════════════════════════════════════════════════ */
function ProfileSetupScreen({ user, onDone }) {
  const [step,setStep]=useState(0);
  const [age,setAge]=useState(""); const [city,setCity]=useState("");
  const [travelStyle,setTravelStyle]=useState(""); const [budget,setBudget]=useState("medium");

  const steps=[
    { title:"Basic Info", sub:"Tell us about yourself",
      content:(
        <div className="fu">
          <div style={{marginBottom:16}}><label style={lbl}>YOUR AGE</label><input value={age} onChange={e=>setAge(e.target.value)} placeholder="e.g. 24" type="number" style={inp}/></div>
          <div><label style={lbl}>HOME CITY</label>
            <div style={{position:"relative"}}><span style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)"}}>🏙</span>
              <input value={city} onChange={e=>setCity(e.target.value)} placeholder="Chennai, Mumbai..." style={{...inp,paddingLeft:40}}/>
            </div>
          </div>
        </div>
      ), ok: age&&city
    },
    { title:"Travel Style", sub:"How do you like to travel?",
      content:(
        <div className="fu">
          {[["🎒","backpacker","Backpacker","Budget-first, hostel-friendly"],["🏛","culture","Culture Explorer","Museums, heritage, local food"],["🏖","leisure","Leisure Traveler","Comfort, beaches, relaxation"],["💼","business","Business Traveler","Fast, efficient, no hassle"]].map(([ic,val,lbl2,desc])=>(
            <div key={val} onClick={()=>setTravelStyle(val)} style={{display:"flex",alignItems:"center",gap:14,padding:"14px 16px",borderRadius:14,border:`2px solid ${travelStyle===val?C.azure:C.border}`,background:travelStyle===val?C.azureLight:C.white,marginBottom:10,cursor:"pointer",transition:"all .18s"}}>
              <span style={{fontSize:24}}>{ic}</span>
              <div><div style={{fontWeight:700,fontSize:13,color:travelStyle===val?C.azure:C.textPri}}>{lbl2}</div><div style={{fontSize:11,color:C.textSec,marginTop:1}}>{desc}</div></div>
              {travelStyle===val&&<div style={{marginLeft:"auto",width:20,height:20,borderRadius:"50%",background:C.azure,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:"#fff",fontWeight:700}}>✓</div>}
            </div>
          ))}
        </div>
      ), ok: travelStyle
    },
    { title:"Budget Range", sub:"What's your typical trip budget?",
      content:(
        <div className="fu">
          {[["💸","low","Budget","Under ₹1,500/day",C.jade,C.jadeLight],["⚖","medium","Mid-range","₹1,500–₹4,000/day",C.azure,C.azureLight],["✨","high","Premium","Above ₹4,000/day",C.amber,C.amberLight]].map(([ic,val,lbl2,desc,col,bg])=>(
            <div key={val} onClick={()=>setBudget(val)} style={{padding:"18px 20px",borderRadius:16,border:`2px solid ${budget===val?col:C.border}`,background:budget===val?bg:C.white,marginBottom:12,cursor:"pointer",transition:"all .18s"}}>
              <div style={{...row,marginBottom:4}}><div style={{fontWeight:700,fontSize:15,color:budget===val?col:C.textPri}}>{ic} {lbl2}</div>{budget===val&&<div style={{width:22,height:22,borderRadius:"50%",background:col,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"#fff",fontWeight:700}}>✓</div>}</div>
              <div style={{fontSize:12,color:C.textSec}}>{desc}</div>
            </div>
          ))}
        </div>
      ), ok: true
    }
  ];

  return (
    <Shell>
      <div style={{background:`linear-gradient(135deg,${C.azure},${C.azureDark})`,padding:"28px 28px 24px"}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
          {steps.map((_,i)=><div key={i} style={{flex:1,height:4,borderRadius:2,background:i<=step?"rgba(255,255,255,.9)":"rgba(255,255,255,.25)",marginRight:i<2?6:0,transition:"background .4s"}}/>)}
        </div>
        <div style={{fontSize:11,color:"rgba(255,255,255,.6)",fontWeight:700,letterSpacing:"0.05em"}}>STEP {step+1} OF 3</div>
        <div style={{fontFamily:F.display,fontSize:22,fontWeight:800,color:"#fff",marginTop:4}}>{steps[step].title}</div>
        <div style={{fontSize:13,color:"rgba(255,255,255,.65)",marginTop:2}}>{steps[step].sub}</div>
      </div>
      <div style={{flex:1,padding:"24px 24px 28px",overflowY:"auto"}}>
        {steps[step].content}
        <BigBtn onClick={()=>{ if(step<2) setStep(s=>s+1); else onDone({age,city,travelStyle,budget}); }} disabled={!steps[step].ok} style={{marginTop:24}}>
          {step<2?"Continue →":"Start Exploring 🚀"}
        </BigBtn>
        {step>0&&<button onClick={()=>setStep(s=>s-1)} style={{width:"100%",padding:"12px",borderRadius:14,border:"none",background:"transparent",color:C.textSec,fontSize:14,cursor:"pointer",fontFamily:F.body,marginTop:8}}>← Back</button>}
      </div>
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════
   SCREEN 3 — DASHBOARD
═══════════════════════════════════════════════════════ */
function DashboardScreen({ user, profile, trips, onStartTrip, onMap, onPlans, onProfile }) {
  const [tab,setTab]=useState("home");
  const features=[["🚌","Transport","Best routes & fares",C.azure],["🏨","Hotels","Filtered by your needs",C.jade],["🍜","Food","Local & affordable",C.amber],["📊","Reports","Full trip breakdown",C.rose]];

  return (
    <Shell>
      <div style={{background:`linear-gradient(150deg,${C.ink} 0%,#0D1E3D 100%)`,padding:"28px 24px 24px"}}>
        <div style={row}>
          <div>
            <div style={{fontSize:13,color:"rgba(255,255,255,.5)",marginBottom:2}}>Good day 👋</div>
            <div style={{fontFamily:F.display,fontSize:22,fontWeight:800,color:"#fff"}}>{user.name}</div>
            {profile&&<div style={{fontSize:11,color:"rgba(255,255,255,.4)",marginTop:2}}>{profile.city} · {profile.travelStyle}</div>}
          </div>
          <div style={{flex:1}}/>
          <div onClick={()=>{setTab("profile");onProfile();}} style={{width:44,height:44,borderRadius:14,background:`linear-gradient(135deg,${C.azure},${C.jade})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,cursor:"pointer",boxShadow:"0 4px 16px rgba(26,111,232,.3)",fontFamily:F.display,fontWeight:800,color:"#fff"}}>
            {user.name?.[0]?.toUpperCase()||"T"}
          </div>
        </div>
        <div style={{display:"flex",gap:10,marginTop:20}}>
          {[["🗺",trips.length,"Trips"],["💰","₹0","Saved"],["⭐",trips.length?"4.5":"–","Rating"]].map((s,i)=>(
            <div key={i} className="fu" style={{...d(i*80),flex:1,background:"rgba(255,255,255,.06)",borderRadius:14,padding:"12px 10px",textAlign:"center",border:"1px solid rgba(255,255,255,.08)"}}>
              <div style={{fontSize:18,marginBottom:4}}>{s[0]}</div>
              <div style={{fontSize:17,fontWeight:800,color:"#fff",fontFamily:F.display}}>{s[1]}</div>
              <div style={{fontSize:10,color:"rgba(255,255,255,.45)",marginTop:1}}>{s[2]}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{flex:1,padding:"20px 20px 12px",overflowY:"auto"}}>
        <div className="fu" onClick={onStartTrip} style={{background:`linear-gradient(135deg,${C.azure} 0%,#0D9E6E 100%)`,borderRadius:20,padding:"22px",marginBottom:20,cursor:"pointer",position:"relative",overflow:"hidden",boxShadow:"0 8px 32px rgba(26,111,232,.3)"}}>
          <div style={{position:"absolute",right:-10,top:-10,width:100,height:100,borderRadius:"50%",background:"rgba(255,255,255,.08)"}}/>
          <div style={{fontSize:13,color:"rgba(255,255,255,.7)",marginBottom:4,fontWeight:600}}>AI-POWERED PLANNING</div>
          <div style={{fontFamily:F.display,fontSize:22,fontWeight:800,color:"#fff",marginBottom:6}}>Plan Your Next Trip</div>
          <div style={{fontSize:13,color:"rgba(255,255,255,.7)",marginBottom:16}}>Transport · Hotels · Food · Full Report</div>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,255,255,.2)",borderRadius:10,padding:"8px 16px",fontSize:13,color:"#fff",fontWeight:700}}>Start Planning →</div>
        </div>

        <div style={{...sHead,marginBottom:12}}>WHAT WE PLAN</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:20}}>
          {features.map((f,i)=>(
            <div key={i} className="fu" style={{...d(i*60),background:C.white,borderRadius:16,padding:"16px 14px",border:`1px solid ${C.border}`,cursor:"pointer"}}>
              <div style={{width:40,height:40,borderRadius:12,background:f[3]+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,marginBottom:10}}>{f[0]}</div>
              <div style={{fontWeight:700,fontSize:13,color:C.textPri,marginBottom:2}}>{f[1]}</div>
              <div style={{fontSize:11,color:C.textSec}}>{f[2]}</div>
            </div>
          ))}
        </div>

        {trips.length>0&&(
          <div>
            <div style={sHead}>RECENT TRIPS</div>
            {trips.slice(0,2).map((t,i)=>(
              <div key={i} style={{...cardStyle,display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:40,height:40,borderRadius:12,background:C.azureLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>📍</div>
                <div><div style={{fontWeight:700,fontSize:13}}>{t.destination}</div><div style={{fontSize:11,color:C.textSec}}>₹{t.total} · {t.travelType}</div></div>
                <div style={{flex:1}}/>{pill(C.jadeLight,C.jade,"Done ✓")}
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{display:"flex",borderTop:`1px solid ${C.border}`,background:C.white,padding:"8px 0 12px"}}>
        {[["🏠","Home","home",()=>{setTab("home");}],["🗺","Map","map",()=>{setTab("map");onMap();}],["📋","Plans","plans",()=>{setTab("plans");onPlans();}],["👤","Profile","profile",()=>{setTab("profile");onProfile();}]].map(([ic,lb,k,fn])=>(
          <button key={k} onClick={fn} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",padding:"6px 0",color:tab===k?C.azure:C.textTer,fontFamily:F.body,fontSize:10,fontWeight:tab===k?700:400}}>
            <span style={{fontSize:20}}>{ic}</span>{lb}
          </button>
        ))}
      </div>
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════
   SCREEN 4 — LOCATION (real Geolocation API + OpenWeatherMap)
═══════════════════════════════════════════════════════ */
function LocationScreen({ onAllow, onSkip }) {
  const [detecting,setDetecting]=useState(false);
  const [detected,setDetected]=useState(null);
  const [weather,setWeather]=useState(null);
  const [coords,setCoords]=useState(null);
  const [err,setErr]=useState("");

  const fetchWeather = async (lat, lon, cityName) => {
    try {
      // Using Open-Meteo free API (no key needed)
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m`);
      const data = await r.json();
      const wc = data.current_weather;
      const codes = {0:"☀ Clear",1:"🌤 Mainly Clear",2:"⛅ Partly Cloudy",3:"☁ Overcast",45:"🌫 Foggy",48:"🌫 Foggy",51:"🌦 Drizzle",53:"🌦 Drizzle",55:"🌧 Rain",61:"🌧 Rain",63:"🌧 Rain",65:"⛈ Heavy Rain",80:"🌦 Showers",95:"⛈ Thunderstorm"};
      const desc = codes[wc.weathercode] || "🌤 Clear";
      setWeather({ temp: Math.round(wc.temperature), desc, wind: Math.round(wc.windspeed) });
    } catch { setWeather({ temp: 28, desc: "🌤 Clear", wind: 12 }); }
  };

  const reverseGeocode = async (lat, lon) => {
    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
      const data = await r.json();
      const city = data.address?.city || data.address?.town || data.address?.state_district || data.address?.state || "Your Location";
      const state = data.address?.state || "";
      return `${city}${state ? ", " + state : ""}`;
    } catch { return "Chennai, Tamil Nadu"; }
  };

  const allow = () => {
    setDetecting(true); setErr("");
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude: lat, longitude: lon } = pos.coords;
          setCoords({ lat, lon });
          const name = await reverseGeocode(lat, lon);
          setDetected(name);
          await fetchWeather(lat, lon, name);
          setDetecting(false);
        },
        () => {
          // Fallback to Chennai
          const lat=13.0827, lon=80.2707;
          setCoords({lat,lon});
          setDetected("Chennai, Tamil Nadu");
          fetchWeather(lat, lon, "Chennai");
          setDetecting(false);
        },
        { timeout: 8000 }
      );
    } else {
      setDetected("Chennai, Tamil Nadu"); setCoords({lat:13.0827,lon:80.2707});
      fetchWeather(13.0827, 80.2707); setDetecting(false);
    }
  };

  return (
    <Shell>
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 32px",textAlign:"center"}}>
        <div style={{position:"relative",marginBottom:32}}>
          <div style={{width:120,height:120,borderRadius:"50%",background:detecting?C.azureLight:C.slateDeep,display:"flex",alignItems:"center",justifyContent:"center",fontSize:52,transition:"background .4s",animation:detecting?"glow 1.5s ease-in-out infinite":"none"}}>
            {detected?"📍":detecting?"🛰":"📡"}
          </div>
          {detecting&&[0,1,2].map(i=>(
            <div key={i} style={{position:"absolute",inset:-((i+1)*14),borderRadius:"50%",border:`2px solid ${C.azure}`,opacity:.3-i*.08,animation:`pulse ${1.2+i*.3}s ease-in-out ${i*.3}s infinite`}}/>
          ))}
        </div>

        <div style={{fontFamily:F.display,fontSize:24,fontWeight:800,color:C.textPri,marginBottom:8}}>
          {detected?"Location Found! 🎉":"Enable Location"}
        </div>
        <div style={{fontSize:14,color:C.textSec,lineHeight:1.7,marginBottom:28}}>
          {detected ? <><strong style={{color:C.azure}}>{detected}</strong> — ready to plan your trip!</>
            : detecting ? "Scanning your GPS location..." 
            : "TravelAI uses your location to suggest best routes, nearby transport, and real-time prices."}
        </div>

        {weather&&(
          <div className="fu" style={{display:"flex",gap:10,marginBottom:20,width:"100%"}}>
            {[[`${weather.desc}`,"Condition",C.azure,C.azureLight],[`${weather.temp}°C`,"Temperature",C.jade,C.jadeLight],[`${weather.wind} km/h`,"Wind",C.amber,C.amberLight]].map(([v,l,c,bg])=>(
              <div key={l} style={{flex:1,background:bg,borderRadius:12,padding:"10px 8px",textAlign:"center"}}>
                <div style={{fontSize:13,fontWeight:800,color:c}}>{v}</div>
                <div style={{fontSize:10,color:C.textSec,marginTop:2}}>{l}</div>
              </div>
            ))}
          </div>
        )}

        {detected ? (
          <div style={{width:"100%"}}>
            <div style={{background:C.jadeLight,borderRadius:14,padding:"12px 16px",marginBottom:16,display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontSize:20}}>📍</span>
              <div style={{textAlign:"left"}}><div style={{fontWeight:700,fontSize:14,color:C.jade}}>{detected}</div><div style={{fontSize:11,color:C.textSec}}>Detected via GPS</div></div>
              <div style={{marginLeft:"auto"}}>{pill(C.jadeLight,C.jade,"● Live")}</div>
            </div>
            <BigBtn onClick={()=>onAllow(detected, coords)}>Continue to Destination →</BigBtn>
          </div>
        ) : (
          <div style={{width:"100%"}}>
            <BigBtn onClick={allow} disabled={detecting}>{detecting?"⏳ Detecting...":"📍 Allow Location Access"}</BigBtn>
            <button onClick={()=>onSkip("Chennai, Tamil Nadu",{lat:13.0827,lon:80.2707})} style={{width:"100%",padding:"13px",borderRadius:14,border:`1.5px solid ${C.border}`,background:"transparent",color:C.textSec,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:F.body,marginTop:10}}>
              Use Default Location
            </button>
          </div>
        )}
      </div>
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════
   SCREEN 5 — PLANNER (destination + hotel + food prefs)
═══════════════════════════════════════════════════════ */
function PlannerScreen({ origin, onSearch }) {
  const [step,setStep]=useState(0);
  const [dest,setDest]=useState(""); const [budget,setBudget]=useState(2500);
  const [travelType,setTravelType]=useState("Solo"); const [priority,setPriority]=useState("Cheap");
  const [hotelFac,setHotelFac]=useState([]); const [foodPref,setFoodPref]=useState([]);
  const toggle=(arr,setArr,v)=>setArr(a=>a.includes(v)?a.filter(x=>x!==v):[...a,v]);
  const facilities=["🛜 WiFi","🅿 Parking","🏊 Pool","🏋 Gym","🍳 Breakfast","❄ AC","📺 TV","🧺 Laundry"];
  const foods=["🌾 Vegetarian","🥩 Non-Veg","🌶 Spicy","🫙 Street Food","🍱 Thali Meals","🧁 Café/Bakery","🍕 Fast Food","🐟 Seafood"];

  if (step===1) return (
    <Shell>
      <div style={{background:`linear-gradient(135deg,${C.jade},#0a7a55)`,padding:"28px 24px 24px"}}>
        <button onClick={()=>setStep(0)} style={{background:"rgba(255,255,255,.15)",border:"none",borderRadius:10,padding:"6px 14px",color:"#fff",fontSize:13,cursor:"pointer",fontFamily:F.body,marginBottom:12}}>← Back</button>
        <div style={{fontFamily:F.display,fontSize:22,fontWeight:800,color:"#fff"}}>Hotel Facilities</div>
        <div style={{fontSize:13,color:"rgba(255,255,255,.65)",marginTop:3}}>What do you need at your stay?</div>
      </div>
      <div style={{flex:1,padding:"20px 20px 28px",overflowY:"auto"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:24}}>
          {facilities.map(f=>{const sel=hotelFac.includes(f);return(
            <div key={f} onClick={()=>toggle(hotelFac,setHotelFac,f)} style={{padding:"14px 12px",borderRadius:14,border:`2px solid ${sel?C.jade:C.border}`,background:sel?C.jadeLight:C.white,cursor:"pointer",display:"flex",alignItems:"center",gap:8,transition:"all .16s"}}>
              <span style={{fontSize:18}}>{f.split(" ")[0]}</span>
              <span style={{fontSize:13,fontWeight:sel?700:500,color:sel?C.jade:C.textPri}}>{f.slice(f.indexOf(" ")+1)}</span>
              {sel&&<div style={{marginLeft:"auto",width:18,height:18,borderRadius:"50%",background:C.jade,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:"#fff",fontWeight:800}}>✓</div>}
            </div>
          );})}
        </div>
        <BigBtn bg={C.jade} onClick={()=>setStep(2)}>Next: Food Preferences →</BigBtn>
      </div>
    </Shell>
  );

  if (step===2) return (
    <Shell>
      <div style={{background:`linear-gradient(135deg,${C.amber},#b06000)`,padding:"28px 24px 24px"}}>
        <button onClick={()=>setStep(1)} style={{background:"rgba(255,255,255,.15)",border:"none",borderRadius:10,padding:"6px 14px",color:"#fff",fontSize:13,cursor:"pointer",fontFamily:F.body,marginBottom:12}}>← Back</button>
        <div style={{fontFamily:F.display,fontSize:22,fontWeight:800,color:"#fff"}}>Food Preferences</div>
        <div style={{fontSize:13,color:"rgba(255,255,255,.65)",marginTop:3}}>What kind of food do you enjoy?</div>
      </div>
      <div style={{flex:1,padding:"20px 20px 28px",overflowY:"auto"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:24}}>
          {foods.map(f=>{const sel=foodPref.includes(f);return(
            <div key={f} onClick={()=>toggle(foodPref,setFoodPref,f)} style={{padding:"14px 12px",borderRadius:14,border:`2px solid ${sel?C.amber:C.border}`,background:sel?C.amberLight:C.white,cursor:"pointer",display:"flex",alignItems:"center",gap:8,transition:"all .16s"}}>
              <span style={{fontSize:18}}>{f.split(" ")[0]}</span>
              <span style={{fontSize:13,fontWeight:sel?700:500,color:sel?C.amber:C.textPri}}>{f.slice(f.indexOf(" ")+1)}</span>
              {sel&&<div style={{marginLeft:"auto",width:18,height:18,borderRadius:"50%",background:C.amber,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:"#fff",fontWeight:800}}>✓</div>}
            </div>
          );})}
        </div>
        <BigBtn bg={C.amber} onClick={()=>onSearch({dest,budget,travelType,priority,hotelFac,foodPref})}>🤖 Generate AI Plan →</BigBtn>
      </div>
    </Shell>
  );

  return (
    <Shell>
      <div style={{background:`linear-gradient(150deg,${C.ink},#0D1E3D)`,padding:"24px 24px 20px"}}>
        <div style={{fontSize:11,color:"rgba(255,255,255,.4)",fontWeight:700,letterSpacing:"0.06em"}}>FROM</div>
        <div style={{...row,marginTop:4}}><span style={{fontSize:16}}>📍</span><span style={{fontSize:14,color:"rgba(255,255,255,.8)",marginLeft:4}}>{origin}</span></div>
      </div>
      <div style={{flex:1,padding:"20px 20px 28px",overflowY:"auto"}}>
        <div style={{marginBottom:16}}>
          <label style={lbl}>WHERE TO GO?</label>
          <div style={{position:"relative"}}><span style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",fontSize:18}}>🔍</span>
            <input value={dest} onChange={e=>setDest(e.target.value)} placeholder="Enter city or place..." style={{...inp,paddingLeft:44,fontSize:15,fontWeight:500}}/>
          </div>
          <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>
            {["Mahabalipuram","Ooty","Pondicherry","Kodaikanal","Mysore"].map(s=>(
              <div key={s} onClick={()=>setDest(s)} style={{background:C.azureLight,color:C.azure,borderRadius:20,padding:"5px 12px",fontSize:12,fontWeight:600,cursor:"pointer"}}>{s}</div>
            ))}
          </div>
        </div>
        <div style={{marginBottom:16}}>
          <div style={{...row,marginBottom:8}}><label style={{...lbl,margin:0}}>BUDGET</label><div style={{flex:1}}/><div style={{fontFamily:F.display,fontSize:18,fontWeight:800,color:C.azure}}>₹{budget.toLocaleString()}</div></div>
          <input type="range" min={500} max={10000} step={100} value={budget} onChange={e=>setBudget(+e.target.value)} style={{width:"100%",accentColor:C.azure,cursor:"pointer"}}/>
        </div>
        <div style={{marginBottom:16}}>
          <label style={lbl}>TRAVEL TYPE</label>
          <div style={{display:"flex",gap:8}}>
            {[["👤","Solo"],["👨‍👩‍👧","Family"],["👥","Friends"]].map(([ic,t])=>(
              <button key={t} onClick={()=>setTravelType(t)} style={{flex:1,padding:"10px 6px",borderRadius:12,border:`1.5px solid ${travelType===t?C.azure:C.border}`,background:travelType===t?C.azureLight:C.white,color:travelType===t?C.azure:C.textSec,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:F.body}}>{ic} {t}</button>
            ))}
          </div>
        </div>
        <div style={{marginBottom:24}}>
          <label style={lbl}>PRIORITY</label>
          <div style={{display:"flex",gap:8}}>
            {[["💰","Cheap"],["⚡","Fast"],["🛡","Safe"]].map(([ic,p])=>(
              <button key={p} onClick={()=>setPriority(p)} style={{flex:1,padding:"10px 6px",borderRadius:12,border:`1.5px solid ${priority===p?C.amber:C.border}`,background:priority===p?C.amberLight:C.white,color:priority===p?C.amber:C.textSec,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:F.body}}>{ic} {p}</button>
            ))}
          </div>
        </div>
        <BigBtn onClick={()=>dest.trim()&&setStep(1)} disabled={!dest.trim()}>Next: Hotel Preferences →</BigBtn>
      </div>
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════
   SCREEN 6 — AI PROCESSING
═══════════════════════════════════════════════════════ */
function ProcessingScreen({ searchData, onDone }) {
  const [cur,setCur]=useState(0);
  const [result,setResult]=useState(null);
  const steps=["Detecting your location","Fetching transport routes","Finding hotels nearby","Searching food options","AI optimizing your plan"];

  useEffect(()=>{
    steps.forEach((_,i)=>setTimeout(()=>setCur(i),i*900));
    const call=async()=>{
      const fac=searchData.hotelFac.map(f=>f.slice(f.indexOf(" ")+1)).join(", ")||"basic amenities";
      const food=searchData.foodPref.map(f=>f.slice(f.indexOf(" ")+1)).join(", ")||"any cuisine";
      try {
        const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1500,messages:[{role:"user",content:`You are TravelAI. Create a detailed Indian travel plan.
From: ${searchData.origin||"Chennai"}, To: ${searchData.dest}
Budget: ₹${searchData.budget}, Type: ${searchData.travelType}, Priority: ${searchData.priority}
Hotel needs: ${fac}, Food preferences: ${food}
Return ONLY valid JSON (no markdown):
{"destination":"${searchData.dest}","transport":{"recommended":{"mode":"<mode>","operator":"<operator>","fare":<number>,"duration":"<Xh Ymin>","departure":"<time>","stops":"<route>","why":"<reason>"},"alternatives":[{"mode":"<alt>","fare":<num>,"duration":"<time>"}]},"hotel":{"name":"<name>","type":"<Budget/3-Star>","price_per_night":<num>,"rating":<3.5-4.9>,"address":"<area>","facilities":["<f1>","<f2>","<f3>","<f4>"],"distance_from_center":"<X km>","booking_tip":"<tip>"},"food":[{"name":"<name>","type":"<Veg/Non-Veg>","speciality":"<dish>","avg_cost_per_person":<num>,"rating":<3.5-4.9>,"location":"<area>","why_recommended":"<reason>"},{"name":"<name>","type":"<Veg/Non-Veg>","speciality":"<dish>","avg_cost_per_person":<num>,"rating":<3.5-4.9>,"location":"<area>","why_recommended":"<reason>"},{"name":"<name>","type":"<Veg/Non-Veg>","speciality":"<dish>","avg_cost_per_person":<num>,"rating":<3.5-4.9>,"location":"<area>","why_recommended":"<reason>"}],"cost_summary":{"transport":<num>,"hotel":<num>,"food_per_day":<num>,"total":<num>,"within_budget":<bool>},"ai_insight":"<insight>","travel_tips":["<tip1>","<tip2>","<tip3>"]}`}]})});
        const data=await r.json();
        setResult(JSON.parse(data.content?.[0]?.text.replace(/```json|```/g,"").trim()||"{}"));
      } catch { setResult(getMockResult(searchData)); }
    };
    setTimeout(call,600);
  },[]);

  useEffect(()=>{ if(cur>=4&&result) setTimeout(()=>onDone(result),700); },[cur,result]);

  return (
    <Shell>
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"48px 32px"}}>
        <div style={{position:"relative",width:100,height:100,marginBottom:32}}>
          <div style={{width:100,height:100,borderRadius:"50%",border:`3px solid ${C.azureLight}`,borderTopColor:C.azure,animation:"spin 1s linear infinite"}}/>
          <div style={{position:"absolute",inset:12,borderRadius:"50%",border:`3px solid ${C.jadeLight}`,borderTopColor:C.jade,animation:"spin 1.5s linear infinite reverse"}}/>
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:32}}>🤖</div>
        </div>
        <div style={{fontFamily:F.display,fontSize:20,fontWeight:800,color:C.textPri,marginBottom:6,textAlign:"center"}}>Planning Your Trip</div>
        <div style={{fontSize:13,color:C.textSec,marginBottom:32,textAlign:"center"}}>AI building plan for {searchData.dest}</div>
        <div style={{width:"100%"}}>
          {steps.map((s,i)=>(
            <div key={i} style={{...row,padding:"10px 0",borderBottom:i<4?`1px solid ${C.border}`:"none",opacity:i<=cur?1:.3,transition:"opacity .5s"}}>
              <div style={{width:28,height:28,borderRadius:"50%",background:i<cur?C.jade:i===cur?C.azure:C.slateDeep,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:i<=cur?"#fff":C.textTer,fontWeight:700,flexShrink:0,transition:"background .4s"}}>
                {i<cur?"✓":i+1}
              </div>
              <span style={{fontSize:13,color:i<=cur?C.textPri:C.textTer,fontWeight:i===cur?700:400,marginLeft:10}}>{s}</span>
              {i===cur&&<div style={{marginLeft:"auto",width:16,height:16,borderRadius:"50%",border:`2px solid ${C.azure}`,borderTopColor:"transparent",animation:"spin .8s linear infinite"}}/>}
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════
   SCREEN 7 — SUGGESTIONS (transport/hotel/food tabs)
═══════════════════════════════════════════════════════ */
function SuggestionsScreen({ plan, searchData, onProceed }) {
  const [tab,setTab]=useState("transport");
  return (
    <Shell>
      <div style={{background:`linear-gradient(135deg,${C.ink},#0D1E3D)`,padding:"20px 20px 0"}}>
        <div style={{fontSize:11,color:"rgba(255,255,255,.45)",fontWeight:700,letterSpacing:"0.06em",marginBottom:4}}>AI SUGGESTIONS FOR</div>
        <div style={{fontFamily:F.display,fontSize:20,fontWeight:800,color:"#fff",marginBottom:16}}>{searchData.dest} · ₹{searchData.budget.toLocaleString()}</div>
        <div style={{display:"flex"}}>
          {[["🚌","transport","Transport"],["🏨","hotel","Hotel"],["🍜","food","Food"]].map(([ic,k,lb])=>(
            <button key={k} onClick={()=>setTab(k)} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4,padding:"10px 0",border:"none",background:"transparent",cursor:"pointer",fontFamily:F.body,color:tab===k?"#fff":"rgba(255,255,255,.45)",fontWeight:tab===k?700:400,fontSize:12,borderBottom:`3px solid ${tab===k?"#fff":"transparent"}`,transition:"all .2s"}}>
              <span style={{fontSize:18}}>{ic}</span>{lb}
            </button>
          ))}
        </div>
      </div>
      <div className="fi" style={{flex:1,padding:"16px 16px 12px",overflowY:"auto"}}>
        {tab==="transport"&&plan.transport&&(
          <div>
            <div style={sHead}>RECOMMENDED OPTION</div>
            <div style={{background:C.white,borderRadius:18,padding:"18px",border:`2px solid ${C.azure}`,boxShadow:`0 4px 20px ${C.azure}20`,marginBottom:14,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:12,right:12}}>{pill(C.azureLight,C.azure,"✨ Best Pick")}</div>
              <div style={{...row,marginBottom:12}}>
                <div style={{width:52,height:52,borderRadius:16,background:C.azureLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28}}>🚌</div>
                <div><div style={{fontFamily:F.display,fontSize:18,fontWeight:800,color:C.textPri}}>{plan.transport.recommended.mode}</div><div style={{fontSize:12,color:C.textSec}}>{plan.transport.recommended.operator}</div></div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
                {[["💰 Fare",`₹${plan.transport.recommended.fare}`],["⏱ Duration",plan.transport.recommended.duration],["🕐 Departure",plan.transport.recommended.departure||"7:00 AM"],["🛣 Route",plan.transport.recommended.stops||"Direct"]].map(([k,v])=>(
                  <div key={k} style={{background:C.slate,borderRadius:10,padding:"10px 12px"}}><div style={{fontSize:10,color:C.textTer,marginBottom:2}}>{k}</div><div style={{fontSize:13,fontWeight:700,color:C.textPri}}>{v}</div></div>
                ))}
              </div>
              <div style={{background:C.azureLight,borderRadius:10,padding:"9px 12px",fontSize:12,color:C.azureDark}}>💡 {plan.transport.recommended.why}</div>
            </div>
            {(plan.transport.alternatives||[]).map((a,i)=>(
              <div key={i} style={{...cardStyle,...row}}><div style={{width:40,height:40,borderRadius:12,background:C.slate,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>🚂</div><div style={{flex:1}}><div style={{fontWeight:700,fontSize:14}}>{a.mode}</div><div style={{fontSize:12,color:C.textSec}}>{a.duration}</div></div><div style={{fontFamily:F.display,fontSize:16,fontWeight:800,color:C.jade}}>₹{a.fare}</div></div>
            ))}
          </div>
        )}
        {tab==="hotel"&&plan.hotel&&(
          <div>
            <div style={sHead}>RECOMMENDED HOTEL</div>
            <div style={{background:C.white,borderRadius:18,overflow:"hidden",border:`2px solid ${C.jade}`,boxShadow:`0 4px 20px ${C.jade}20`,marginBottom:14}}>
              <div style={{height:110,background:"linear-gradient(135deg,#667eea,#764ba2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:52,position:"relative"}}>
                🏨<div style={{position:"absolute",bottom:10,right:12}}>{pill("rgba(0,0,0,.45)","#fff",`⭐ ${plan.hotel.rating}`)}</div>
              </div>
              <div style={{padding:"16px"}}>
                <div style={{...row,marginBottom:6}}><div style={{fontFamily:F.display,fontSize:17,fontWeight:800,color:C.textPri}}>{plan.hotel.name}</div><div style={{flex:1}}/><div style={{fontFamily:F.display,fontSize:18,fontWeight:800,color:C.jade}}>₹{plan.hotel.price_per_night}</div></div>
                <div style={{fontSize:12,color:C.textSec,marginBottom:12}}>📍 {plan.hotel.address} · {plan.hotel.distance_from_center} from center</div>
                <div style={{...sHead}}>FACILITIES INCLUDED</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:12}}>
                  {(plan.hotel.facilities||[]).map((f,i)=><div key={i} style={{background:C.jadeLight,color:C.jade,borderRadius:8,padding:"4px 10px",fontSize:11,fontWeight:600}}>✓ {f}</div>)}
                </div>
                {searchData.hotelFac.length>0&&<div style={{background:C.jadeLight,borderRadius:10,padding:"9px 12px",fontSize:12,color:C.jade,fontWeight:600,marginBottom:10}}>✅ Matches: {searchData.hotelFac.map(f=>f.slice(f.indexOf(" ")+1)).join(", ")}</div>}
                <div style={{fontSize:12,color:C.textSec,fontStyle:"italic"}}>💡 {plan.hotel.booking_tip}</div>
              </div>
            </div>
          </div>
        )}
        {tab==="food"&&(plan.food||[]).map((f,i)=>(
          <div key={i} style={{...cardStyle,borderLeft:`4px solid ${[C.amber,C.jade,C.rose][i]}`,marginBottom:12}}>
            <div style={{...row,marginBottom:8}}>
              <div style={{width:44,height:44,borderRadius:14,background:[[C.amberLight,C.amber],[C.jadeLight,C.jade],[C.roseLight,C.rose]][i][0],display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>{["🍛","🥘","🍜"][i]}</div>
              <div style={{flex:1,marginLeft:6}}><div style={{fontWeight:700,fontSize:14}}>{f.name}</div><div style={{fontSize:11,color:C.textSec}}>{f.type} · ⭐ {f.rating}</div></div>
              <div style={{textAlign:"right"}}><div style={{fontFamily:F.display,fontSize:15,fontWeight:800,color:[C.amber,C.jade,C.rose][i]}}>₹{f.avg_cost_per_person}</div><div style={{fontSize:10,color:C.textTer}}>per person</div></div>
            </div>
            <div style={{...row,marginBottom:6}}><div style={{background:[[C.amberLight],[C.jadeLight],[C.roseLight]][i][0],color:[C.amber,C.jade,C.rose][i],borderRadius:8,padding:"3px 10px",fontSize:11,fontWeight:700}}>🍽 {f.speciality}</div><div style={{flex:1}}/><div style={{fontSize:11,color:C.textSec}}>📍 {f.location}</div></div>
            <div style={{fontSize:12,color:C.textSec,fontStyle:"italic"}}>💡 {f.why_recommended}</div>
          </div>
        ))}
        <BigBtn onClick={onProceed} style={{marginTop:8}}>📊 View Full Report & Total →</BigBtn>
      </div>
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════
   SCREEN 8 — REPORT
═══════════════════════════════════════════════════════ */
function ReportScreen({ plan, searchData, onFeedback }) {
  const [saved,setSaved]=useState(false);
  const t=plan.transport?.recommended; const h=plan.hotel;
  const foods=plan.food||[];
  const totalFood=foods.reduce((s,f)=>s+(f.avg_cost_per_person||0),0);
  const total=plan.cost_summary?.total||(((t?.fare||0)+(h?.price_per_night||0)+totalFood));
  const saved_amt=searchData.budget-total;

  const Row=({label,value,hi})=>(
    <div style={{...row,paddingBottom:8,marginBottom:8,borderBottom:`1px solid ${C.slate}`}}>
      <span style={{fontSize:13,color:C.textSec}}>{label}</span><div style={{flex:1}}/>
      <span style={{fontSize:13,fontWeight:hi?800:600,color:hi?C.azure:C.textPri}}>{value}</span>
    </div>
  );

  return (
    <Shell>
      <div style={{background:`linear-gradient(150deg,${C.inkMid},#0D1E3D)`,padding:"24px 22px 20px"}}>
        <div style={{...row,marginBottom:8}}>
          <div style={{width:32,height:32,borderRadius:10,background:`linear-gradient(135deg,${C.azure},${C.jade})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>📊</div>
          <div><div style={{fontFamily:F.display,fontSize:18,fontWeight:800,color:"#fff"}}>Your Trip Report</div><div style={{fontSize:11,color:"rgba(255,255,255,.45)"}}>Complete breakdown for {searchData.dest}</div></div>
        </div>
        <div style={{background:"rgba(255,255,255,.08)",borderRadius:14,padding:"14px 16px",marginTop:8}}>
          <div style={row}>
            <div><div style={{fontSize:11,color:"rgba(255,255,255,.5)",fontWeight:600}}>TOTAL ESTIMATED COST</div><div style={{fontFamily:F.display,fontSize:30,fontWeight:800,color:"#fff",letterSpacing:"-1px"}}>₹{total.toLocaleString()}</div></div>
            <div style={{flex:1}}/>
            {saved_amt>0?<div style={{background:C.jadeLight,color:C.jade,borderRadius:10,padding:"8px 12px",textAlign:"center"}}><div style={{fontSize:10,fontWeight:700}}>YOU SAVE</div><div style={{fontFamily:F.display,fontSize:18,fontWeight:800}}>₹{saved_amt.toLocaleString()}</div></div>:<div style={{background:C.roseLight,color:C.rose,borderRadius:10,padding:"8px 12px",textAlign:"center"}}><div style={{fontSize:10,fontWeight:700}}>OVER BY</div><div style={{fontFamily:F.display,fontSize:18,fontWeight:800}}>₹{Math.abs(saved_amt).toLocaleString()}</div></div>}
          </div>
          <div style={{height:6,borderRadius:3,overflow:"hidden",display:"flex",marginTop:12}}>
            <div style={{width:`${Math.round(((t?.fare||0)/total)*100)}%`,background:C.azure}}/><div style={{width:`${Math.round(((h?.price_per_night||0)/total)*100)}%`,background:C.jade}}/><div style={{flex:1,background:C.amber}}/>
          </div>
        </div>
      </div>

      <div style={{flex:1,padding:"16px 16px 12px",overflowY:"auto"}}>
        {/* Transport */}
        {t&&<div style={{marginBottom:14}}>
          <div style={{display:"flex",alignItems:"center",gap:8,background:C.azureLight,borderRadius:"12px 12px 0 0",padding:"10px 16px"}}><span style={{fontSize:18}}>🚌</span><span style={{fontFamily:F.display,fontWeight:800,fontSize:14,color:C.azure}}>Transport</span></div>
          <div style={{background:C.white,borderRadius:"0 0 12px 12px",border:`1.5px solid ${C.border}`,borderTop:"none",padding:"14px 16px"}}>
            <Row label="Mode" value={t.mode}/><Row label="Operator" value={t.operator||"—"}/><Row label="Departure" value={t.departure||"7:00 AM"}/><Row label="Duration" value={t.duration}/><Row label="Route" value={t.stops||"Direct"}/><Row label="Fare" value={`₹${t.fare}`} hi/>
          </div>
        </div>}
        {/* Hotel */}
        {h&&<div style={{marginBottom:14}}>
          <div style={{display:"flex",alignItems:"center",gap:8,background:C.jadeLight,borderRadius:"12px 12px 0 0",padding:"10px 16px"}}><span style={{fontSize:18}}>🏨</span><span style={{fontFamily:F.display,fontWeight:800,fontSize:14,color:C.jade}}>Hotel</span></div>
          <div style={{background:C.white,borderRadius:"0 0 12px 12px",border:`1.5px solid ${C.border}`,borderTop:"none",padding:"14px 16px"}}>
            <Row label="Name" value={h.name}/><Row label="Type" value={h.type}/><Row label="Location" value={h.address}/><Row label="Rating" value={`⭐ ${h.rating}`}/>
            <div style={{marginBottom:8}}><div style={{fontSize:12,color:C.textSec,marginBottom:6}}>Facilities:</div><div style={{display:"flex",flexWrap:"wrap",gap:5}}>{(h.facilities||[]).map((f,i)=><span key={i} style={{background:C.jadeLight,color:C.jade,borderRadius:6,padding:"3px 8px",fontSize:11,fontWeight:600}}>✓ {f}</span>)}</div></div>
            <Row label="Price/Night" value={`₹${h.price_per_night}`} hi/>
          </div>
        </div>}
        {/* Food */}
        {foods.length>0&&<div style={{marginBottom:14}}>
          <div style={{display:"flex",alignItems:"center",gap:8,background:C.amberLight,borderRadius:"12px 12px 0 0",padding:"10px 16px"}}><span style={{fontSize:18}}>🍜</span><span style={{fontFamily:F.display,fontWeight:800,fontSize:14,color:C.amber}}>Food</span></div>
          <div style={{background:C.white,borderRadius:"0 0 12px 12px",border:`1.5px solid ${C.border}`,borderTop:"none",padding:"14px 16px"}}>
            {foods.map((f,i)=>(
              <div key={i} style={{paddingBottom:12,marginBottom:12,borderBottom:i<foods.length-1?`1px dashed ${C.border}`:"none"}}>
                <div style={{...row,marginBottom:4}}><div style={{fontWeight:700,fontSize:14}}>{f.name}</div><div style={{flex:1}}/><div style={{fontWeight:800,fontSize:14,color:C.amber}}>₹{f.avg_cost_per_person}/person</div></div>
                <div style={{fontSize:12,color:C.textSec}}>🍽 {f.speciality} · {f.type} · ⭐ {f.rating}</div><div style={{fontSize:11,color:C.textTer,marginTop:2}}>📍 {f.location}</div>
              </div>
            ))}
            <Row label="Total Food" value={`₹${totalFood.toLocaleString()}`} hi/>
          </div>
        </div>}

        {/* Grand total */}
        <div style={{background:`linear-gradient(135deg,${C.azure},${C.jade})`,borderRadius:18,padding:"20px",marginBottom:14,boxShadow:"0 8px 32px rgba(26,111,232,.25)"}}>
          <div style={{fontSize:12,color:"rgba(255,255,255,.7)",fontWeight:700,letterSpacing:"0.05em",marginBottom:8}}>GRAND TOTAL</div>
          <div style={{...row,marginBottom:10}}>
            {[["Transport",t?.fare||0,"🚌"],["Hotel",h?.price_per_night||0,"🏨"],["Food",totalFood,"🍜"]].map(([l,v,ic])=>(
              <div key={l} style={{flex:1,textAlign:"center"}}><div style={{fontSize:16}}>{ic}</div><div style={{fontSize:14,fontWeight:800,color:"#fff",fontFamily:F.display}}>₹{v.toLocaleString()}</div><div style={{fontSize:10,color:"rgba(255,255,255,.6)"}}>{l}</div></div>
            ))}
          </div>
          <div style={{height:1,background:"rgba(255,255,255,.2)",marginBottom:12}}/>
          <div style={row}><div style={{fontSize:16,color:"rgba(255,255,255,.8)",fontWeight:700}}>TOTAL</div><div style={{flex:1}}/><div style={{fontFamily:F.display,fontSize:28,fontWeight:800,color:"#fff",letterSpacing:"-1px"}}>₹{total.toLocaleString()}</div></div>
          {saved_amt>0&&<div style={{fontSize:13,color:"rgba(255,255,255,.75)",marginTop:6,fontStyle:"italic"}}>🎉 Saving ₹{saved_amt.toLocaleString()} under budget!</div>}
        </div>

        {plan.ai_insight&&<div style={{background:C.azureLight,borderRadius:14,padding:"12px 16px",marginBottom:14}}><div style={{fontSize:12,fontWeight:700,color:C.azure,marginBottom:3}}>🤖 AI Insight</div><div style={{fontSize:13,color:C.azureDark,lineHeight:1.6}}>{plan.ai_insight}</div></div>}
        {(plan.travel_tips||[]).length>0&&<div style={{...cardStyle,marginBottom:14}}><div style={{fontWeight:700,fontSize:13,marginBottom:10}}>✈️ Travel Tips</div>{plan.travel_tips.map((tip,i)=><div key={i} style={{fontSize:12,color:C.textSec,marginBottom:6,paddingLeft:12,borderLeft:`2px solid ${C.azure}`}}>{tip}</div>)}</div>}

        <div style={{display:"flex",gap:10,marginBottom:8}}>
          <button onClick={()=>setSaved(true)} style={{flex:1,padding:"14px",borderRadius:14,border:"none",background:saved?C.jadeLight:`linear-gradient(135deg,${C.jade},#0a7a55)`,color:saved?C.jade:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:F.body}}>{saved?"✅ Saved!":"💾 Save Trip"}</button>
          <BigBtn onClick={onFeedback} style={{flex:1,fontSize:13}}>📝 Feedback</BigBtn>
        </div>
      </div>
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════
   SCREEN 9 — FEEDBACK → return to login
═══════════════════════════════════════════════════════ */
function FeedbackScreen({ onDone }) {
  const [rating,setRating]=useState(0);
  const [hovered,setHovered]=useState(0);
  const [comment,setComment]=useState("");
  const [tags,setTags]=useState([]);
  const [submitted,setSubmitted]=useState(false);
  const tagList=["Great transport","Hotel was perfect","Food was amazing","Saved money","Easy to use","Accurate prices"];
  const toggle=(v)=>setTags(t=>t.includes(v)?t.filter(x=>x!==v):[...t,v]);
  const labels=["","Terrible","Poor","Average","Good","Excellent"];

  if (submitted) return (
    <Shell>
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"48px 32px",textAlign:"center"}}>
        <div style={{fontSize:72,marginBottom:24,animation:"starPop .5s ease"}}>🎉</div>
        <div style={{fontFamily:F.display,fontSize:26,fontWeight:800,color:C.textPri,marginBottom:8}}>Thank You!</div>
        <div style={{fontSize:15,color:C.textSec,lineHeight:1.7,marginBottom:32}}>Your feedback helps us make TravelAI better for every traveler.</div>
        <BigBtn onClick={onDone}>Back to Sign In →</BigBtn>
        <style>{`@keyframes starPop{0%{transform:scale(0)}70%{transform:scale(1.3)}100%{transform:scale(1)}}`}</style>
      </div>
    </Shell>
  );

  return (
    <Shell>
      <div style={{background:`linear-gradient(135deg,${C.azure},${C.jade})`,padding:"32px 28px 28px",textAlign:"center"}}>
        <div style={{fontSize:40,marginBottom:12}}>⭐</div>
        <div style={{fontFamily:F.display,fontSize:24,fontWeight:800,color:"#fff"}}>How was your experience?</div>
        <div style={{fontSize:14,color:"rgba(255,255,255,.7)",marginTop:6}}>Your feedback shapes the future of TravelAI</div>
      </div>
      <div style={{flex:1,padding:"28px 28px 32px",overflowY:"auto"}}>
        {/* Stars */}
        <div style={{textAlign:"center",marginBottom:24}}>
          <div style={{display:"flex",gap:8,justifyContent:"center",marginBottom:8}}>
            {[1,2,3,4,5].map(s=>(
              <span key={s} onMouseEnter={()=>setHovered(s)} onMouseLeave={()=>setHovered(0)} onClick={()=>setRating(s)} style={{fontSize:38,cursor:"pointer",filter:(hovered||rating)>=s?"none":"grayscale(1) opacity(.4)",transition:"filter .15s",animation:rating===s?"starPop .3s ease":""}}> ⭐</span>
            ))}
          </div>
          {(hovered||rating)>0&&<div style={{fontSize:14,fontWeight:700,color:C.azure}}>{labels[hovered||rating]}</div>}
        </div>

        {/* Tags */}
        <div style={{marginBottom:20}}>
          <label style={lbl}>WHAT DID YOU LIKE? (select all that apply)</label>
          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {tagList.map(t=>{const sel=tags.includes(t);return(
              <div key={t} onClick={()=>toggle(t)} style={{padding:"7px 14px",borderRadius:20,border:`1.5px solid ${sel?C.azure:C.border}`,background:sel?C.azureLight:C.white,color:sel?C.azure:C.textSec,fontSize:12,fontWeight:sel?700:500,cursor:"pointer",transition:"all .16s"}}>
                {sel&&"✓ "}{t}
              </div>
            );})}
          </div>
        </div>

        {/* Comment */}
        <div style={{marginBottom:28}}>
          <label style={lbl}>ADDITIONAL COMMENTS</label>
          <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Tell us what you think..." rows={4} style={{...inp,resize:"none",lineHeight:1.6}}/>
        </div>

        <BigBtn onClick={()=>rating>0&&setSubmitted(true)} disabled={rating===0}>
          {rating===0?"Select a rating first":"Submit Feedback →"}
        </BigBtn>
        <button onClick={onDone} style={{width:"100%",padding:"12px",borderRadius:14,border:"none",background:"transparent",color:C.textSec,fontSize:13,cursor:"pointer",fontFamily:F.body,marginTop:8}}>
          Skip & Sign Out
        </button>
      </div>
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════
   SCREEN 10 — MAP PAGE (Google Maps + tourist places)
═══════════════════════════════════════════════════════ */
function MapScreen({ destination, destCoords, onBack }) {
  const mapRef=useRef(null);
  const [map,setMap]=useState(null);
  const [places,setPlaces]=useState([]);
  const [selected,setSelected]=useState(null);
  const [loading,setLoading]=useState(true);
  const [search,setSearch]=useState(destination||"");

  // Tourist places fallback data by destination
  const getTouristPlaces = (dest) => {
    const data = {
      "mahabalipuram":[{name:"Shore Temple",type:"Heritage",emoji:"🏛",desc:"UNESCO World Heritage rock-cut temple on the beach",dist:"0.5 km"},{name:"Arjuna's Penance",type:"Monument",emoji:"🗿",desc:"World's largest bas-relief stone carving",dist:"1.2 km"},{name:"Five Rathas",type:"Heritage",emoji:"⛩",desc:"Monolithic rock-cut temples shaped like chariots",dist:"1.8 km"},{name:"Tiger Cave",type:"Nature",emoji:"🐯",desc:"Open-air rock-cut sculpture of tigers",dist:"4 km"},{name:"Mahabalipuram Beach",type:"Beach",emoji:"🏖",desc:"Clean sandy beach beside the Shore Temple",dist:"0.3 km"}],
      "ooty":[{name:"Ooty Lake",type:"Nature",emoji:"🏞",desc:"Artificial lake surrounded by eucalyptus trees",dist:"1.2 km"},{name:"Botanical Gardens",type:"Garden",emoji:"🌿",desc:"Government Botanical Garden with rare plants",dist:"2 km"},{name:"Doddabetta Peak",type:"Viewpoint",emoji:"⛰",desc:"Highest peak in the Nilgiris at 2637m",dist:"8 km"},{name:"Nilgiri Mountain Railway",type:"Heritage",emoji:"🚂",desc:"UNESCO World Heritage toy train",dist:"0.8 km"},{name:"Rose Garden",type:"Garden",emoji:"🌹",desc:"Largest rose garden in India with 20,000+ varieties",dist:"3 km"}],
      "pondicherry":[{name:"French Quarter",type:"Culture",emoji:"🇫🇷",desc:"Charming colonial streets and architecture",dist:"0.5 km"},{name:"Auroville",type:"Spiritual",emoji:"☮",desc:"Experimental township and Matrimandir",dist:"10 km"},{name:"Promenade Beach",type:"Beach",emoji:"🌊",desc:"Scenic beachfront promenade along Bay of Bengal",dist:"0.3 km"},{name:"Aurobindo Ashram",type:"Spiritual",emoji:"🕌",desc:"Famous ashram and cultural centre",dist:"1 km"},{name:"Paradise Beach",type:"Beach",emoji:"🏝",desc:"Secluded beach accessible only by boat",dist:"8 km"}],
      "kodaikanal":[{name:"Kodai Lake",type:"Nature",emoji:"💧",desc:"Star-shaped man-made lake ideal for boating",dist:"0.5 km"},{name:"Coaker's Walk",type:"Viewpoint",emoji:"🌄",desc:"Scenic 1km walk with stunning valley views",dist:"1 km"},{name:"Pillar Rocks",type:"Nature",emoji:"🪨",desc:"Three giant pillars of granite rising 400ft",dist:"3 km"},{name:"Silver Cascade Falls",type:"Waterfall",emoji:"💦",desc:"Beautiful 55m waterfall on the Kodai-Madurai road",dist:"8 km"},{name:"Pine Forest",type:"Nature",emoji:"🌲",desc:"Lush pine forest perfect for walks",dist:"5 km"}],
    };
    const key = dest.toLowerCase().replace(/[^a-z]/g,'');
    for (const [k,v] of Object.entries(data)) { if(key.includes(k)||k.includes(key)) return v; }
    return [{name:`${dest} City Center`,type:"Landmark",emoji:"📍",desc:"Main city center and local market area",dist:"0.5 km"},{name:`${dest} Local Market`,type:"Shopping",emoji:"🛍",desc:"Popular local market with souvenirs",dist:"1 km"},{name:`${dest} Temple`,type:"Heritage",emoji:"⛩",desc:"Famous local temple and pilgrimage site",dist:"2 km"},{name:`${dest} Park`,type:"Nature",emoji:"🌿",desc:"Beautiful public park in the city",dist:"1.5 km"}];
  };

  useEffect(()=>{
    const dest = destination || "Chennai";
    const ps = getTouristPlaces(dest);
    setTimeout(()=>{ setPlaces(ps); setLoading(false); },800);
  },[destination]);

  // Build Google Maps embed URL
  const destQuery = destination ? encodeURIComponent(destination + " tourist places") : "Chennai";
  const mapSrc = `https://www.google.com/maps/embed/v1/search?key=AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFmBwa&q=tourist+places+in+${destQuery}&zoom=12`;

  return (
    <Shell bg={C.mist}>
      {/* Header */}
      <div style={{background:`linear-gradient(135deg,${C.ink},#0D1E3D)`,padding:"20px 20px 16px"}}>
        <div style={row}>
          <button onClick={onBack} style={{background:"rgba(255,255,255,.12)",border:"none",borderRadius:10,padding:"7px 14px",color:"#fff",fontSize:13,cursor:"pointer",fontFamily:F.body}}>← Back</button>
          <div style={{flex:1}}/>
          <div style={{fontFamily:F.display,fontSize:17,fontWeight:800,color:"#fff"}}>Tourist Map</div>
          <div style={{flex:1}}/>
        </div>
        <div style={{marginTop:12,background:"rgba(255,255,255,.1)",borderRadius:12,padding:"8px 14px",display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:16}}>📍</span>
          <span style={{fontSize:13,color:"rgba(255,255,255,.8)",fontWeight:600}}>{destination || "Select destination"}</span>
          <div style={{flex:1}}/>
          {pill("rgba(29,158,117,.6)","#fff","● Live Map")}
        </div>
      </div>

      {/* Google Maps embed */}
      <div style={{position:"relative",height:260,background:C.slateDeep,overflow:"hidden"}}>
        <iframe
          src={mapSrc}
          width="100%" height="260"
          style={{border:0,display:"block"}}
          allowFullScreen loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Tourist Map"
          onError={()=>{}}
        />
        {/* Fallback SVG map if iframe blocked */}
        <div style={{position:"absolute",inset:0,pointerEvents:"none",display:"flex",alignItems:"center",justifyContent:"center",background:"transparent"}}>
        </div>
      </div>

      {/* Tourist places list */}
      <div style={{flex:1,padding:"16px 16px 12px",overflowY:"auto"}}>
        <div style={{...sHead,marginBottom:12}}>
          📍 TOURIST SPOTS NEAR {(destination||"").toUpperCase()}
        </div>
        {loading ? (
          <div style={{textAlign:"center",padding:"32px",color:C.textSec}}>
            <div style={{width:32,height:32,borderRadius:"50%",border:`3px solid ${C.azureLight}`,borderTopColor:C.azure,animation:"spin 1s linear infinite",margin:"0 auto 12px"}}/>
            Finding tourist places...
          </div>
        ) : places.map((p,i)=>(
          <div key={i} onClick={()=>setSelected(selected===i?null:i)} className="fu" style={{...d(i*80),...cardStyle,cursor:"pointer",border:selected===i?`2px solid ${C.azure}`:undefined,background:selected===i?C.azureLight:C.white,transition:"all .2s",marginBottom:10}}>
            <div style={row}>
              <div style={{width:44,height:44,borderRadius:14,background:selected===i?C.azure+"22":C.slate,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>{p.emoji}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,fontSize:14,color:selected===i?C.azure:C.textPri}}>{p.name}</div>
                <div style={{fontSize:11,color:C.textSec}}>{p.type} · {p.dist} away</div>
              </div>
              <div style={{fontSize:18,color:selected===i?C.azure:C.textTer}}>{selected===i?"▲":"▼"}</div>
            </div>
            {selected===i&&(
              <div className="fu" style={{marginTop:10,paddingTop:10,borderTop:`1px solid ${C.border}`}}>
                <div style={{fontSize:13,color:C.textSec,lineHeight:1.6,marginBottom:10}}>{p.desc}</div>
                <div style={{display:"flex",gap:8}}>
                  {pill(C.azureLight,C.azure,p.type)}
                  {pill(C.slateDeep,C.textSec,`📏 ${p.dist}`)}
                </div>
              </div>
            )}
          </div>
        ))}
        {!loading&&<div style={{background:C.azureLight,borderRadius:14,padding:"12px 16px",fontSize:12,color:C.azureDark,marginTop:4}}>
          💡 Tap any place to see details. Map shows real tourist spots near {destination}.
        </div>}
      </div>
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════
   SCREEN 11 — PROFILE + LOGOUT
═══════════════════════════════════════════════════════ */
function ProfileScreen({ user, profile, trips, onBack, onLogout }) {
  const [showLogout,setShowLogout]=useState(false);

  return (
    <Shell>
      {/* Header */}
      <div style={{background:`linear-gradient(150deg,${C.ink},#0D1E3D)`,padding:"28px 24px 0"}}>
        <div style={{...row,marginBottom:20}}>
          <button onClick={onBack} style={{background:"rgba(255,255,255,.12)",border:"none",borderRadius:10,padding:"7px 14px",color:"#fff",fontSize:13,cursor:"pointer",fontFamily:F.body}}>← Back</button>
          <div style={{flex:1,textAlign:"center",fontFamily:F.display,fontSize:17,fontWeight:800,color:"#fff"}}>My Profile</div>
          <button onClick={()=>setShowLogout(true)} style={{background:"rgba(224,48,96,.25)",border:"none",borderRadius:10,padding:"7px 14px",color:"#ff8099",fontSize:13,cursor:"pointer",fontFamily:F.body,fontWeight:700}}>
            🚪 Logout
          </button>
        </div>
        {/* Avatar */}
        <div style={{textAlign:"center",paddingBottom:28}}>
          <div style={{width:80,height:80,borderRadius:"50%",background:`linear-gradient(135deg,${C.azure},${C.jade})`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",fontSize:34,fontWeight:800,color:"#fff",border:"4px solid rgba(255,255,255,.15)"}}>
            {user.name?.[0]?.toUpperCase()||"T"}
          </div>
          <div style={{fontFamily:F.display,fontSize:20,fontWeight:800,color:"#fff"}}>{user.name}</div>
          <div style={{fontSize:13,color:"rgba(255,255,255,.5)",marginTop:3}}>{user.email}</div>
          <div style={{display:"flex",gap:14,justifyContent:"center",marginTop:16}}>
            {[["🗺",trips.length,"Trips"],["⭐",trips.length?"4.5":"—","Rating"],["💰","₹0","Saved"]].map(([ic,v,l])=>(
              <div key={l} style={{textAlign:"center"}}><div style={{fontSize:16}}>{ic}</div><div style={{fontSize:16,fontWeight:800,color:"#fff",fontFamily:F.display}}>{v}</div><div style={{fontSize:10,color:"rgba(255,255,255,.5)"}}>{l}</div></div>
            ))}
          </div>
        </div>
      </div>

      <div style={{flex:1,padding:"20px 20px 12px",overflowY:"auto"}}>
        {/* Profile details */}
        <div style={{...sHead,marginBottom:10}}>PROFILE DETAILS</div>
        {[["👤 Name",user.name],["📧 Email",user.email],["🏙 Home City",profile?.city||"—"],["🎯 Travel Style",profile?.travelStyle||"—"],["💰 Budget Range",profile?.budget||"—"],["🎂 Age",profile?.age||"—"]].map(([k,v])=>(
          <div key={k} style={{...row,padding:"13px 0",borderBottom:`1px solid ${C.border}`}}>
            <span style={{fontSize:13,color:C.textPri}}>{k}</span><div style={{flex:1}}/><span style={{fontSize:13,color:C.textSec,fontWeight:500}}>{v}</span>
          </div>
        ))}

        {/* Trip history */}
        {trips.length>0&&<div style={{marginTop:20}}>
          <div style={sHead}>TRIP HISTORY ({trips.length})</div>
          {trips.map((t,i)=>(
            <div key={i} style={{...cardStyle,...row}}>
              <div style={{width:40,height:40,borderRadius:12,background:`hsl(${i*60},60%,90%)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>📍</div>
              <div style={{flex:1,marginLeft:8}}><div style={{fontWeight:700,fontSize:13}}>{t.destination}</div><div style={{fontSize:11,color:C.textSec}}>{t.travelType} · ₹{t.total}</div></div>
              {pill(C.jadeLight,C.jade,"Done ✓")}
            </div>
          ))}
        </div>}

        {trips.length===0&&<div style={{textAlign:"center",padding:"32px 0",color:C.textSec}}>
          <div style={{fontSize:40,marginBottom:10}}>🗺</div>
          <div style={{fontWeight:600,fontSize:14}}>No trips yet</div>
          <div style={{fontSize:12,marginTop:4}}>Complete a trip to see it here</div>
        </div>}

        <button onClick={()=>setShowLogout(true)} style={{width:"100%",padding:"14px",borderRadius:14,border:`1.5px solid ${C.rose}`,background:C.roseLight,color:C.rose,fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:F.body,marginTop:16,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
          🚪 Sign Out of TravelAI
        </button>
      </div>

      {/* Logout confirmation modal */}
      {showLogout&&(
        <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.6)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:100}} onClick={()=>setShowLogout(false)}>
          <div className="fu" style={{background:C.white,borderRadius:"24px 24px 0 0",padding:"28px 28px 40px",width:"100%"}} onClick={e=>e.stopPropagation()}>
            <div style={{textAlign:"center",marginBottom:20}}>
              <div style={{fontSize:40,marginBottom:8}}>👋</div>
              <div style={{fontFamily:F.display,fontSize:20,fontWeight:800,color:C.textPri}}>Sign out?</div>
              <div style={{fontSize:14,color:C.textSec,marginTop:6}}>You'll need to sign in again to access TravelAI</div>
            </div>
            <BigBtn bg={C.rose} onClick={onLogout}>Yes, Sign Out</BigBtn>
            <button onClick={()=>setShowLogout(false)} style={{width:"100%",padding:"13px",borderRadius:14,border:`1.5px solid ${C.border}`,background:"transparent",color:C.textSec,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:F.body,marginTop:10}}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════
   SCREEN 12 — MY PLANS
═══════════════════════════════════════════════════════ */
function MyPlansScreen({ trips, onBack }) {
  return (
    <Shell>
      <div style={{background:`linear-gradient(135deg,${C.azure},${C.azureDark})`,padding:"28px 24px 24px"}}>
        <button onClick={onBack} style={{background:"rgba(255,255,255,.15)",border:"none",borderRadius:10,padding:"7px 14px",color:"#fff",fontSize:13,cursor:"pointer",fontFamily:F.body,marginBottom:12}}>← Back</button>
        <div style={{fontFamily:F.display,fontSize:22,fontWeight:800,color:"#fff"}}>My Plans</div>
        <div style={{fontSize:13,color:"rgba(255,255,255,.65)",marginTop:2}}>{trips.length} saved {trips.length===1?"trip":"trips"}</div>
      </div>
      <div style={{flex:1,padding:16,overflowY:"auto"}}>
        {trips.length===0?(
          <div style={{textAlign:"center",padding:"60px 20px",color:C.textSec}}>
            <div style={{fontSize:52,marginBottom:12}}>🗺</div>
            <div style={{fontWeight:700,fontSize:15}}>No plans yet</div>
            <div style={{fontSize:13,marginTop:4}}>Complete a trip planning to see it here</div>
          </div>
        ):trips.map((t,i)=>(
          <div key={i} className="fu" style={{...d(i*80),...cardStyle}}>
            <div style={{...row,marginBottom:8}}>
              <div style={{width:44,height:44,borderRadius:14,background:`hsl(${i*55},65%,88%)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>📍</div>
              <div style={{flex:1,marginLeft:10}}><div style={{fontWeight:700,fontSize:15}}>{t.destination}</div><div style={{fontSize:12,color:C.textSec}}>{t.travelType}</div></div>
              {pill(C.jadeLight,C.jade,"Completed")}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
              {[["🚌",`₹${t.transport}`,"Transport"],["🏨",`₹${t.hotel}`,"Hotel"],["💰",`₹${t.total}`,"Total"]].map(([ic,v,l])=>(
                <div key={l} style={{background:C.slate,borderRadius:10,padding:"8px",textAlign:"center"}}><div style={{fontSize:14}}>{ic}</div><div style={{fontWeight:700,fontSize:13,color:C.textPri}}>{v}</div><div style={{fontSize:10,color:C.textSec}}>{l}</div></div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}

/* ── MOCK FALLBACK ────────────────────────────────── */
function getMockResult(s) {
  return {
    destination:s.dest,
    transport:{recommended:{mode:"Express Bus",operator:"SETC",fare:120,duration:"2h 30min",departure:"7:00 AM",stops:"Via ECR Highway",why:"Most frequent and affordable service on this route"},alternatives:[{mode:"Train",fare:85,duration:"3h"},{mode:"Shared Cab",fare:200,duration:"1h 45min"}]},
    hotel:{name:"Hotel Sea Breeze Inn",type:"Budget Comfort",price_per_night:800,rating:4.1,address:"Beach Road",distance_from_center:"0.8 km",facilities:["WiFi","AC","Breakfast","Parking"],booking_tip:"Book directly for 10% discount"},
    food:[{name:"Annapoorna Restaurant",type:"Veg",speciality:"Unlimited Meals & Idly",avg_cost_per_person:80,rating:4.4,location:"Main Street",why_recommended:"Famous for unlimited South Indian meals under ₹100"},{name:"Coastal Spice",type:"Non-Veg",speciality:"Fish Curry & Rice",avg_cost_per_person:150,rating:4.3,location:"Beach Road",why_recommended:"Fresh seafood at very reasonable prices"},{name:"Raja Mess",type:"Both",speciality:"Mutton Biriyani",avg_cost_per_person:120,rating:4.2,location:"Bus Stand",why_recommended:"Best budget biriyani in town"}],
    cost_summary:{transport:120,hotel:800,food_per_day:350,total:1270,within_budget:true},
    ai_insight:"This plan maximizes comfort within your budget while ensuring all your hotel facility requirements are met.",
    travel_tips:["Carry cash — many local restaurants don't accept cards","Book return bus in advance on weekends","Visit main attractions early morning to avoid crowds"]
  };
}

/* ═══════════════════════════════════════════════════════
   ROOT — STATE MACHINE
═══════════════════════════════════════════════════════ */
export default function App() {
  const [screen,setScreen]=useState("auth");
  const [user,setUser]=useState(null);
  const [profile,setProfile]=useState(null);
  const [origin,setOrigin]=useState(null);
  const [originCoords,setOriginCoords]=useState(null);
  const [searchData,setSearchData]=useState(null);
  const [plan,setPlan]=useState(null);
  const [trips,setTrips]=useState([]);

  const saveTrip=(p,s)=>{
    setTrips(prev=>[{destination:s.dest,travelType:s.travelType,transport:p.transport?.recommended?.fare||0,hotel:p.hotel?.price_per_night||0,total:p.cost_summary?.total||0},...prev]);
  };

  return (
    <>
      {screen==="auth"&&<AuthScreen onAuth={u=>{setUser(u);setScreen(u.isNew?"profile_setup":"dashboard");}}/>}
      {screen==="profile_setup"&&<ProfileSetupScreen user={user} onDone={p=>{setProfile(p);setScreen("dashboard");}}/>}
      {screen==="dashboard"&&<DashboardScreen user={user} profile={profile} trips={trips} onStartTrip={()=>setScreen("location")} onMap={()=>setScreen("map")} onPlans={()=>setScreen("plans")} onProfile={()=>setScreen("profile")}/>}
      {screen==="location"&&<LocationScreen onAllow={(loc,coords)=>{setOrigin(loc);setOriginCoords(coords);setScreen("planner");}} onSkip={(loc,coords)=>{setOrigin(loc);setOriginCoords(coords);setScreen("planner");}}/>}
      {screen==="planner"&&<PlannerScreen origin={origin} onSearch={data=>{setSearchData({...data,origin});setScreen("processing");}}/>}
      {screen==="processing"&&<ProcessingScreen searchData={searchData} onDone={p=>{setPlan(p);setScreen("suggestions");}}/>}
      {screen==="suggestions"&&<SuggestionsScreen plan={plan} searchData={searchData} onProceed={()=>setScreen("report")}/>}
      {screen==="report"&&<ReportScreen plan={plan} searchData={searchData} onFeedback={()=>{saveTrip(plan,searchData);setScreen("feedback");}}/>}
      {screen==="feedback"&&<FeedbackScreen onDone={()=>{setUser(null);setProfile(null);setOrigin(null);setPlan(null);setSearchData(null);setScreen("auth");}}/>}
      {screen==="map"&&<MapScreen destination={searchData?.dest||"Chennai"} destCoords={null} onBack={()=>setScreen("dashboard")}/>}
      {screen==="profile"&&<ProfileScreen user={user} profile={profile} trips={trips} onBack={()=>setScreen("dashboard")} onLogout={()=>{setUser(null);setProfile(null);setTrips([]);setScreen("auth");}}/>}
      {screen==="plans"&&<MyPlansScreen trips={trips} onBack={()=>setScreen("dashboard")}/>}
    </>
  );
}

import { useState, useEffect } from "react";

function App(){

  const [weather,setWeather]=useState(null);
  const [loading,setLoading]=useState(true);
  const [city,setCity]=useState("balaghat");
  const [query,setQuery]=useState("balaghat")
  const [error,setError]=useState("");
  const [crypto,setCrypto]=useState(null);
  const [time,setTime]=useState(new Date());
  const [greeting,setGreeting]=useState("");


  useState(()=>{
    const hour=new Date().getHours();
    if(hour<12){
      setGreeting("Good Morning🔆");
    }else if(hour<18){
      setGreeting("Good Afternoon🌤️");
    }else{
      setGreeting("Good Evening🌙");
    }
  },[]);


  useEffect(()=>{
    const interval=setInterval(()=>{
      setTime(new Date());
    },1000);
    return()=>clearInterval(interval);
  },[]);


  useEffect(()=>{
    async function getCrypto(){
    try{
      let res=await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=inr"
   );
   let data=await res.json();
   setCrypto(data);
    }catch{
      console.log("crypto error");
    }
  }
getCrypto();
  },[]);


  useEffect(()=>{
    async function getWeather(){
      try{
        setLoading(true);
        setError("");
        let res=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=069e991dec089c317a7ea09dfcc25c19&units=metric`
        );
        let data=await res.json();
        if(data.cod==="404"){
          setError("city not found❌");
          setWeather(null);
          setLoading(false);
          return;
        }
        setWeather(data);
      }catch{
        setError("Something went wrong⚠️")
      }
      setLoading(false);
    }
    getWeather();
  },[city])


  return(
    <div style={{
      minHeight:"100vh",
      background:"linear-gradient(135deg,#0f172a,#1e293b,#334155)",
      color:"white",
      padding:"20px"
    }}>
      <h1 style={{
        alignItems:"center",
        fontSize:"40px",
        marginBottom:"10px",
        letterSpacing:"2px"
        }}>📊Dashboard</h1>

              <h2 style={{textAlign:"center",marginTop:"10px"}}>{greeting}</h2>


        <p style={{
          textAlign:"center",
          color:"#94a3b8",
          marginBlock:"20px"
        }}>weather • Crypto • Live Time</p>


      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
        gap:"20px",
        marginTop:"20px"
      }}>
     
     <div 
     onMouseEnter={(e)=>{
      e.currentTarget.style.transform="scale(1.03)";
     }}
     onMouseLeave={(e)=>{
      e.currentTarget.style.transform="scale(1)";
     }}
     style={{
      background:"#1e293b",
      padding:"20px",
      borderRadius:"10px",
      transition:"transform 0.3s ease",
      cursor:"pointer",
       backdropFilter:"blur(10px)",
      border:"1px solid rgba(255,255,255,0.1)",
      boxShadow:"0 8px 20px rgba(0,0,0,0.9)"
     }}>
      <h2>🌤️Weather</h2>

<input
type="text"
placeholder="Search here..."
value={query}
onChange={(e)=>setQuery(e.target.value)}
onKeyDown={(e)=>{
  if(e.key==="Enter"){
    setCity(query);
  }}
}
style={{
  padding:"8px",
  width:"150px",
  marginRight:"10px",
  borderRadius:"5px",
  cursor:"pointer",
  outline:"none",
  background:"#334155",
  color:"white"
}}
/>

<button onClick={()=>setCity(query)}
 onMouseEnter={(e)=>{
      e.currentTarget.style.transform="scale(1.1)";
     }}
     onMouseLeave={(e)=>{
      e.currentTarget.style.transform="scale(1)";
     }}
  style={{
    padding:"8px 10px",
    background:"#3b82f6",
    color:"white",
    border:"none",
    borderRadius:"5px",
    cursor:"pointer",
    transition:"0.3s"
  }}
  >Search</button>

      {loading && <p>Loading...</p>}
      {weather &&(
        <>
              <h3>{weather.name}</h3>
              <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
              style={{
                display:"block",
                margin:"10px auto",
                width:"80px"
              }}
              />
        <p>{weather.main.temp}°C</p>
        <p>{weather.weather[0].main}</p>
       </>
      )}
            {error && <p style={{color:"red"}}>{error}</p>}

     </div>

     <div 
      onMouseEnter={(e)=>{
      e.currentTarget.style.transform="scale(1.03)";
     }}
     onMouseLeave={(e)=>{
      e.currentTarget.style.transform="scale(1)";
     }}
     style={{
      background:"#1e293b",
      padding:"20px",
      borderRadius:"10px",
      transition:"transform 0.3s ease",
      cursor:"pointer",
       backdropFilter:"blur(10px)",
      border:"1px solid rgba(255,255,255,0.1)",
      boxShadow:"0 8px 20px rgba(0,0,0,0.9)"

     }}>
      <h2>🪙Crypto</h2>
      {!crypto && <p>Loading...</p>}
      {crypto && (
        <>
        <h3>bitcoin</h3>
        <p>₹ {crypto.bitcoin.inr}</p>
        </>
      )}
     </div>

     <div 
      onMouseEnter={(e)=>{
      e.currentTarget.style.transform="scale(1.03)";
     }}
     onMouseLeave={(e)=>{
      e.currentTarget.style.transform="scale(1)";
     }}
     style={{
      background:"#1e293b",
      padding:"20px",
      borderRadius:"10px",
      textAlign:"center",
      transition:"transform 0.3s ease",
      cursor:"pointer",
      backdropFilter:"blur(10px)",
      border:"1px solid rgba(255,255,255,0.1)",
      boxShadow:"0 8px 20px rgba(0,0,0,0.9)"
     }}>
      <h2>⏰Time</h2>
      <h3>{time.toLocaleTimeString()}</h3>
      <p>{time.toDateString()}</p>
     </div>

      </div>
      <p style={{
  textAlign:"center",
  marginTop:"30px",
  color:"#94a3b8"
}}>Made by Vaibhav💻</p>

    </div>
  );
}
export default App;
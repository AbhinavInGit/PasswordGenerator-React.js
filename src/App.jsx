import { useState, useCallback, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null); 


  const passwordGenerator = ()=>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    numberAllowed ? str += "0123456789" : !numberAllowed;
    characterAllowed ? str += "!@#$%^&*()_-+=[]{}~`" : !characterAllowed;
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);

      pass += str.charAt(char);
    }
    setPassword(pass);
    
  }; 
  const copyPasswordToClipboard = ()=>{
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password); 
  }
  useEffect(()=>{
    copyPasswordToClipboard(); 
  }, [])
  useEffect(()=>{
    passwordGenerator(); 
  }, [length, numberAllowed, characterAllowed])


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white px-4 py-10">
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-center drop-shadow-sm">
        Password generator
      </h1>

      <div
        className="w-full max-w-md mx-auto shadow-xl rounded-2xl px-5 py-6 mt-8
                    border border-white/10 bg-white/5 backdrop-blur-lg"
      >
        <div className="flex flex-col shadow rounded-xl overflow-hidden mb-4 gap-3">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-3 px-4 bg-white/90 text-slate-900
                     placeholder:text-slate-500 sm:rounded-l-xl
                     focus:bg-white focus:ring-2 focus:ring-sky-400/50"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />

          <div
            className="flex items-center justify-between gap-3 px-3 py-2
                        bg-white/5 sm:bg-transparent"
          >
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer accent-sky-500 w-40 sm:w-44"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label className="text-sm text-slate-200">Length: {length}</label>
            
            <input 
            type="checkbox" 
            defaultChecked={numberAllowed}
            id="numberInput"
            onChange={()=>{
              setNumberAllowed((prev)=>!prev)
            }}
            className="flex flex-col" 
            />
            <label htmlFor="numberInput">Numbers</label>

            <input 
            type="checkbox" 
            defaultChecked={characterAllowed}
            id="characterInput"
            onChange={()=>{
              setCharacterAllowed((prev)=>!prev)
            }}
            className="flex flex-col" 
            />
            <label htmlFor="characterInput">Character</label>
          </div>

          <button
            className="outline-none bg-sky-500 hover:bg-sky-400 active:bg-sky-500/90
                     text-white px-5 py-2 sm:py-0.5 font-medium shrink-0
                     transition active:scale-95 sm:rounded-r-xl"
            onClick={copyPasswordToClipboard}
          >
            Copy
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

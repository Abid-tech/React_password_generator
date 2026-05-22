import { useState,useCallback,useEffect, useEffectEvent,useRef, use } from 'react'
import './App.css'

function App() {
  const [length, setlength] = useState(5)
  const [upper,setupper] = useState(false)
  const [number,setnumber] = useState(false)
  const [symbol,setsymbol] = useState(false)
  const [password,setpassword] = useState('')


  const generatePassword = useCallback(()=>{
    const pass = ''
    const str = 'abcdefghijklmnopqrstuvwxyz'
    if(upper) str+='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if(number) str+= '0123456789'
    if(symbol) str+='@#$/!'

    for (let index = 0; index < length; index++) {
      const randomNumber = Math.floor(Math.random() * str.length);
      pass += str.charAt(randomNumber)
    }

    setpassword(pass)
  },[length,upper,number,symbol])


  const clickcopy = useCallback(()=>{
    refpoint.current?.select();
    window.navigator.clipboard.writeText(password)
  },[password])



  useEffect(()=>{
    generatePassword()
  },[length,upper,number,symbol,generatePassword])


  const refreshPassword = useCallback(() => {
    generatePassword()
  }, [generatePassword])


  const refpoint = useRef(null)


  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="upper-txt">
              <h3>Password Generator</h3>
              <h6>Create strong passwords and protect your digital life</h6>
            </div>
          </div>
        </div>

        <div className="form-field">
          <div className="row">
            <div className="col-lg-12">
              <div className="password-field">
                <input type="text" className='form-control' value={password} readOnly ref={refpoint}/> 
                <button id='refresh-btn' onClick={refreshPassword}>
                  <i className="fas fa-sync-alt"></i>
                </button>
                <input type="button"value="Copy" id='copy-btn' onClick={clickcopy}/>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="password-control">
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="len-range">
                        <label for="customRange2" class="form-label">Password Length {length}</label>
                        <input type="range" class="form-range" min="5" max="50" value={length} id="customRange2" onChange={(e) => setlength(e.target.value)}/>
                      </div>
                      <div className="character-control">
                        <label>Character Used</label>
                        <div class="form-check form-switch">
                            <input class="form-check-input" type="checkbox" id="flexSwitchCheckDefault" defaultChecked={upper} onChange={()=>{setupper((prev)=>!prev)}}/>
                            <label class="form-check-label" for="flexSwitchCheckDefault">Use Uppercase Letters</label>
                        </div>
                         <div class="form-check form-switch">
                            <input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked" defaultChecked={number} onChange={()=>{setnumber((prev)=>!prev)}}/>
                            <label class="form-check-label" for="flexSwitchCheckChecked">Use Numbers</label>
                        </div>

                        <div class="form-check form-switch">
                            <input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked" defaultChecked={symbol} onChange={()=>{setsymbol((prev)=>!prev)}}/>
                            <label class="form-check-label" for="flexSwitchCheckChecked">Use Special Symbols</label>
                        </div>
                      </div>
                    </div>
                  </div>
              </div>
            </div>
          </div>
        
        </div>
      </div>
    </>
  )
}

export default App

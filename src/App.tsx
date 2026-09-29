import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {

  const [length, setlength] = useState<number>(5)
  const [upper, setupper] = useState<boolean>(false)
  const [number, setnumber] = useState<boolean>(false)
  const [symbol, setsymbol] = useState<boolean>(false)
  const [password, setpassword] = useState<string>('')
  const refpoint = useRef<HTMLInputElement | null>(null)

  const generatePassword = useCallback(() => {
    let pass = ''
    let str = 'abcdefghijklmnopqrstuvwxyz'

    const requiredChars: string[] = []

    if (upper) {
      str += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

      const upperChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

      requiredChars.push(
        upperChars.charAt(
          Math.floor(Math.random() * upperChars.length)
        )
      )
    }

    if (number) {
      str += '0123456789'

      const numberChars = '0123456789'

      requiredChars.push(
        numberChars.charAt(
          Math.floor(Math.random() * numberChars.length)
        )
      )
    }

    if (symbol) {
      str += '@#$/!'

      const symbolChars = '@#$/!'

      requiredChars.push(
        symbolChars.charAt(
          Math.floor(Math.random() * symbolChars.length)
        )
      )
    }

    const remainingLength = length - requiredChars.length

    for (let index = 0; index < remainingLength; index++) {
      const randomNumber = Math.floor(Math.random() * str.length)

      pass += str.charAt(randomNumber)
    }

    pass += requiredChars.join('')

    pass = pass
      .split('')
      .sort(() => Math.random() - 0.5)
      .join('')

    setpassword(pass)

  }, [length, upper, number, symbol])


  const clickcopy = useCallback(() => {

    refpoint.current?.select()

    window.navigator.clipboard.writeText(password)

  }, [password])


  useEffect(() => {

    generatePassword()

  }, [generatePassword])


  const refreshPassword = useCallback(() => {

    generatePassword()

  }, [generatePassword])


  return (
    <main className="app">

      <section className="generator-wrapper">


        <header className="generator-header">

          <div className="header-badge">
            Secure Utility
          </div>

          <h1>Password Generator</h1>

          <p>
            Create strong, secure passwords in seconds.
          </p>

        </header>



        <div className="generator-card">


          <div className="password-section">

            <div className="section-label">
              Generated Password
            </div>

            <div className="password-field">

              <input
                type="text"
                className="password-input"
                value={password}
                readOnly
                ref={refpoint}
              />

              <button
                type="button"
                className="refresh-btn"
                onClick={refreshPassword}
                aria-label="Generate new password"
              >
                <i className="fas fa-sync-alt"></i>
              </button>

              <button
                type="button"
                className="copy-btn"
                onClick={clickcopy}
              >
                Copy
              </button>

            </div>

          </div>



          <div className="settings-section">

            <div className="settings-heading">

              <div>
                <h2>Password Settings</h2>

                <p>
                  Customize your password requirements.
                </p>
              </div>

            </div>



            <div className="length-control">

              <div className="control-header">

                <label htmlFor="customRange2">
                  Password Length
                </label>

                <span className="length-value">
                  {length}
                </span>

              </div>

              <input
                type="range"
                className="password-range"
                min="5"
                max="50"
                value={length}
                id="customRange2"
                onChange={(e) =>
                  setlength(Number(e.target.value))
                }
              />

              <div className="range-labels">
                <span>5</span>
                <span>50</span>
              </div>

            </div>



            <div className="character-control">

              <div className="character-heading">

                <h3>Character Options</h3>

                <span>
                  Customize complexity
                </span>

              </div>


              <div className="options-list">

                <label
                  className="option"
                  htmlFor="upperSwitch"
                >

                  <div className="option-info">

                    <span className="option-title">
                      Uppercase Letters
                    </span>

                    <span className="option-description">
                      Include A-Z characters
                    </span>

                  </div>

                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="upperSwitch"
                    checked={upper}
                    onChange={() =>
                      setupper((prev) => !prev)
                    }
                  />

                </label>


                <label
                  className="option"
                  htmlFor="numberSwitch"
                >

                  <div className="option-info">

                    <span className="option-title">
                      Numbers
                    </span>

                    <span className="option-description">
                      Include 0-9 characters
                    </span>

                  </div>

                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="numberSwitch"
                    checked={number}
                    onChange={() =>
                      setnumber((prev) => !prev)
                    }
                  />

                </label>


                <label
                  className="option"
                  htmlFor="symbolSwitch"
                >

                  <div className="option-info">

                    <span className="option-title">
                      Special Symbols
                    </span>

                    <span className="option-description">
                      Include special characters
                    </span>

                  </div>

                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="symbolSwitch"
                    checked={symbol}
                    onChange={() =>
                      setsymbol((prev) => !prev)
                    }
                  />

                </label>

              </div>

            </div>

          </div>

        </div>


        <footer className="generator-footer">
          Built for stronger digital security.
        </footer>

      </section>

    </main>
  )
}

export default App

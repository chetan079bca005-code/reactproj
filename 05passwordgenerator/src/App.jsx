      import { useState,useCallback,useEffect,useRef } from 'react'


      function App() {
        const [length, setLength] = useState(8)
        const [numberAllowed, setNumberAllowed] = useState(false)
        const [characterAllowed, setCharacterAllowed] = useState(false)
        const[password, setPassword] = useState('')

        //ref hook to copy password
        const passwordRef = useRef(null)

        const passwordGenerator = useCallback(() => {
          let pass = ''
          let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
          
          if (numberAllowed) str += '0123456789'
          if (characterAllowed) str += '!@#$%^&*()_+~`|}{[]:;?><,./-='

          for (let i = 1; i <= length; i++) {
            let char = Math.floor(Math.random() * str.length + 1)

            pass += str.charAt(char)
          }
          setPassword(pass)
            

        },[length,numberAllowed,characterAllowed,setPassword])

        const copyPasswordToClipboard = useCallback(() => {
          passwordRef.current.select();
          passwordRef.current.setSelectionRange(0, 9999); // For mobile devices
          window.navigator.clipboard.writeText(passwordRef.current.value)
        }, [passwordRef, password])

        useEffect(() => {passwordGenerator()}, [length,numberAllowed,characterAllowed,passwordGenerator])

        return (
          <>
            <div className="w-full max-w-md mx-auto shadow-md p-4 rounded-lg my-8 text-orange-500 bg-gray-800">
              <h1 className='text-2xl font-bold mb-4 text-center'>Password Generator</h1>
              <div className='m-15 p-2 bg-amber-300' >
                              <div className='flex shadow rounded-lg bg-blue-500 overflow-hidden mb-4'>
                <input type="text" className='w-full p-2 outline-none bg-gray-600 text-white'  value={password} readOnly placeholder='password' 
                ref={passwordRef}/>
                <button onClick={copyPasswordToClipboard} className='bg-orange-500 text-white p-2 hover:bg-orange-600'>copy</button>
              </div>
              </div>

              <div className='flex text-sm gap-x-2'>
                <div className='flex items-center gap-x-1'>
                  <input type="range" min={6} max={100} value={length} className='cursor-pointer'
                  onChange={(e) => {setLength(e.target.value)}}/>
                  <label className='text-white'>Length: {length}</label>
                </div>
                <div className='flex items-center gap-x-1'>
                  <input type="checkbox" defaultChecked={numberAllowed} id='numberInput' onChange={() => {
                    setNumberAllowed((prev) => !prev);
                  }}
                  />
                  <label className='text-white' htmlFor='numberInput'>Numbers</label>
              </div>

              <div className='flex items-center gap-x-1'>
                  <input type="checkbox" defaultChecked={numberAllowed} id='numberInput' onChange={() => {
                    setNumberAllowed((prev) => !prev);
                  }}
                  />
                  <label className='text-white' htmlFor='numberInput'>Characters</label>

              </div>

      </div>
              </div>     
          </>
        )
      }

      export default App

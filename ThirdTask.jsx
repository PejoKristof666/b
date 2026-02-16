import { useState, useEffect } from 'react'

function ThirdTask()
{
    const [username, setUsername] = useState("")
    const [message, setMessage] = useState("")
    const [loggedIn, setLoggedIn] = useState(false)

    async function sendinput()
    {
        const response = await fetch('http://127.1.1.1:3000/third', {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({username: username})
        })
        const result = await response.json()
        setMessage(result.message)
        setLoggedIn(true)
    }

    function logout()
    {
        setLoggedIn(false)
    }

    return <>
        {!loggedIn ? (
            <>
               <input type='text' placeholder='Adj egy felhasználó nevet' value={username} onChange={e => setUsername(e.target.value)}></input>
                <button onClick={sendinput}>Bejelentkezés</button>
            </>
        ) : (
            <>
                <p>{message}</p>
                <button onClick={logout}>Kijelentkezés</button>
            </>
        )}
    </>
}

export default ThirdTask
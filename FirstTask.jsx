import { useState, useEffect } from 'react'

function FirstTask({h2text,p1text,p2text})
{
    return <>
        <section>
            <h2>{h2text}</h2>
            <p>{p1text}</p>
            <p>{p2text}</p>
        </section>
    </>
}

export default FirstTask
import {useState} from 'react'
import {generateSelector} from "./selectorGenerator-1.js"

function Specificity() {
    const [prompt , setPrompt] = useState([])
    const [guess,setguess] = useState(["","",""])
    const [feedback, setFeedback] = useState<(boolean | null)[]>([null,null,null])

    const randomize = () => {
        setPrompt(generateSelector())
        setguess(["","",""])
        setFeedback([null,null,null])
    }

    const changeGuess = (index: number, value: string) => {
        const newGuess = [...guess]
        newGuess[index] = value
        setguess(newGuess)
        if (value === calculator(prompt.join(" "))[index].toString()) {
            const newFeedback = [...feedback]
            newFeedback[index] = true
            setFeedback(newFeedback)
        } else {
            const newFeedback = [...feedback]
            newFeedback[index] = false
            setFeedback(newFeedback)
        }
    }

    const calculator = (selector: string) => {
        let idCount = 0
        let classCount = 0
        let elementCount = 0
        const parts = selector.split(/[\s>+~]+|(?=[.#:])/)
        for (const part of parts) {
            if (part.startsWith('#')) {
                idCount++
            } 
            else if (part.startsWith('::')) {
                elementCount++
            }
            else if (part.startsWith('.') || part.startsWith(':')) {
                classCount++
            }
            else if (part.trim() !== '') {
                elementCount++
            }
        }
        return [idCount, classCount, elementCount]
    }

    return (
        <>
        <div className='prompt'>
            <div className='prompt-heading'>
                <h1 id='title'>Specificity</h1>
                <button id = "randomize-button" onClick={randomize}>Randomize!</button>
            </div>
            <p>Guess the Specificity of the following selector</p>
            <h2>{prompt.join(" ")}</h2>
            <div className='answer'>
                <div className='textbox'>
                    {guess.map((g, index) => (
                        <input 
                        key={index}
                        value={g}
                        onChange={(e) => changeGuess(index, e.target.value)}
                        className={feedback[index] === null ? '' : feedback[index] ? 'correct' : 'incorrect'}
                        />
                    ))}
                </div>
            </div>
        </div>
        </> 
    )
}

export default Specificity
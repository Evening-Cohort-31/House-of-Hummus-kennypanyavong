import { setsSideChoice } from "./transientState.js"

const handleSideChoice = (event) => {
    if (event.target.name === "sideOptions") {
        setsSideChoice(parseInt(event.target.value))
    }
}

document.addEventListener("change", handleSideChoice)

export const Sides = async () => {
    const response = await fetch("http://localhost:8088/sides")
    const allSides = await response.json()

    let html = `
                <div class="sides-options-list">
                    <section class="choices__sides options">
                        <h2>Sides</h2>
    `

    const sidesHTML = allSides.map((side) => {
        return `
                <ul>
                    <input type="radio" value="${side.id}" name="sideOptions"/> ${side.title}
                </ul>       
    `
    })

    html += sidesHTML.join("")

    html += `
            </section>
        </div>
    `
    return html
}


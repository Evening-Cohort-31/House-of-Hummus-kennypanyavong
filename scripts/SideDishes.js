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
                    <input type="radio" value="${side.id}" name="sidesOptions"/> ${side.title}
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


export const Veggies = async () => {
    const response = await fetch("http://localhost:8088/vegetables")
    const allVegetables = await response.json()

    let html = `
                <div class="vegetables-options-list">
                    <section class="choices__vegetables options"
                        <h2>Vegetable</h2>
    `

    const vegetablesHTML = allVegetables.map((vegetable) => {
        return `
                <ul>
                    <input type="radio" value="${vegetable.id}" name="veggieOption" />
                        ${vegetable.type}
                </ul>
        `
    })

    html += vegetablesHTML.join("")

    html += `
            </section>
        </div>
    `

    return html
}

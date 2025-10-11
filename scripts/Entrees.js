export const Entrees = async () => {
    const response = await fetch("http://localhost:8088/entrees")
    const allEntrees = await response.json()

    let html = `
                <div class="entree-options-list">
                    <section class="choices__entrees options"
                        <h2>Base Dish</h2>
    `

    const entreesHTML = allEntrees.map((entree) => {
        return `
                <ul>
                    <input type="radio" value="${entree.id}" name="entreeOption" /> ${entree.name}
                </ul>
    `
    })

    html += entreesHTML.join("")

    html += `
            </section>
        </div>
    `

    return html
}
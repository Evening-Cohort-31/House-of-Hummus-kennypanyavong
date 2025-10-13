import { Entrees } from "./Entrees.js"
import { PurchaseButton } from "./PurchaseButton.js"
import { Sales } from "./Sales.js"
import { Sides } from "./SideDishes.js"
import { Veggies } from "./Vegetables.js"

export const FoodTruck = async () => {
    const entreesHTML = await Entrees()
    const vegetablesHTML = await Veggies()
    const sidesHTML = await Sides()
    const salesHTML = await Sales()
    const purchaseButton = PurchaseButton()

    return `
        <header class="header">
            <img src="./images/hummus.png" class="logo" />
            <h1 class="title">Laura Kathryn's House of Hummus</h1>
        </header>


        <section class="choices-container">
            <article class="choices">
                ${entreesHTML}
            </article>

            <article class="choices">
                ${vegetablesHTML}
            </article>

            <article class="choices">
                ${sidesHTML}
            </article>
        </section>

        <article class="purchase-button">
            ${purchaseButton}
        </article>

        <article class="customerOrders">
            <h2>Monthly Sales</h2>
            ${salesHTML}
        </article>

    `
}

import { submitOrder } from "./transientState.js"

const purchaseCombo = (clickEvent) => {
    if (clickEvent.target.id === "purchase") {
        submitOrder()
    }
}

document.addEventListener("click", purchaseCombo)

export const PurchaseButton = () => {
    return `<button id="purchase">Purchase Combo</button>`
}
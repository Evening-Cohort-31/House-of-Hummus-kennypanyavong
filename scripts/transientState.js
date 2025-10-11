const transientState = {
    entreeId: 0,
    vegetableId: 0,
    sideId: 0
}

export const setsEntreeChoice = (chosenEntree) => {
    transientState.entreeId = chosenEntree
}

export const setsVegetableChoice = (chosenVegetable) => {
    transientState.vegetableId = chosenVegetable
}

export const setsSideChoice = (chosenSide) => {
    transientState.sideId = chosenSide
}

export const submitOrder = async () => {

    const postOptions = {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(transientState)
    }

    const response = await fetch("http://localhost:8088/purchases", postOptions)

    const customEvent = new CustomEvent("newPurchaseMade")
    document.dispatchEvent(customEvent)
}
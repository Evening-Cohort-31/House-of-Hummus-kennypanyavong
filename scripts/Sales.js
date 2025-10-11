export const Sales = async () => {
    const sales = await fetch("http://localhost:8088/purchases?_expand=entree&_expand=vegetable&_expand=side").then(res => res.json())


    let salesDivs = sales.map((sale) => {

        const totalOrderPrice = (sale.entree.price + sale.vegetable.price + sale.side.price)

        const formattedCost = totalOrderPrice.toLocaleString("en-US", {
            style: "currency",
            currency: "USD"
        })

        return `
                <p>Receipt #${sale.id} = ${formattedCost}</p>
                
        `
    })

    salesDivs = salesDivs.join("")

    return salesDivs
}


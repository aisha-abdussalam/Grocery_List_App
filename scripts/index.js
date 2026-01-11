let allGroceries = JSON.parse(localStorage.getItem("allGroceries")) || []
displayGroceries()

function addGrocery() {
    let grocery = document.getElementById("grocery").value
    let price = document.getElementById("price").value
    let quantity = document.getElementById("quantity").value
    let image = document.getElementById("image").value


    let groceryList = {
        grocery,
        price,
        quantity,
        image,
        isPurchased: false
    }
    allGroceries.push(groceryList)
    localStorage.setItem("allGroceries", JSON.stringify(allGroceries))
    displayGroceries()

    document.getElementById("grocery").value = ""
    document.getElementById("price").value = ""
    document.getElementById("quantity").value = ""
    document.getElementById("image").value = ""
}

function displayGroceries() {
    let myScreen = document.getElementById("myScreen")

    let groceryHTML = ""
    allGroceries.forEach((groceryItem, index) => {
        groceryHTML += `<div style="display: flex; gap:15px;">
            <p>${index + 1}</p>
            <p>${groceryItem.grocery}</p>
            <p>${groceryItem.price}</p>
            <p>${groceryItem.quantity}</p>
            <img src="${groceryItem.image}" alt="" height=50>
            <button onclick="markGrocery(${index})">${groceryItem.isPurchased ? "Undo" : "Done"}</button>
            <button onclick="editGrocery(${index})">Edit</button>
            <button onclick="deleteGrocery(${index})">Delete</button>
        </div>`
    })
    myScreen.innerHTML = groceryHTML
}

function markGrocery(i) {
    allGroceries[i].isPurchased = !allGroceries[i].isPurchased
    localStorage.setItem("allGroceries", JSON.stringify(allGroceries))
    displayGroceries()
}

function editGrocery(i) {
    let newGrocery = prompt("Enter a new item", allGroceries[i].grocery)
    let newPrice = prompt("Enter a new price", allGroceries[i].price)
    let newQuantity = prompt("Enter a new quantity", allGroceries[i].quantity)
    let newImage = prompt("Enter a new image", allGroceries[i].image)

    if (newGrocery !== null && newPrice !== null && newQuantity !== null && newImage !== null) {
        allGroceries[i].grocery = newGrocery
        allGroceries[i].price = newPrice
        allGroceries[i].quantity = newQuantity
        allGroceries[i].image = newImage

        localStorage.setItem("allGroceries", JSON.stringify(allGroceries))
        displayGroceries()
    }
}

function deleteGrocery(i) {
    let confirmDelete = confirm(`Are you sure you want to delete ${allGroceries[i].grocery}?`)
    if (confirmDelete) {
        allGroceries.splice(i, 1)
        localStorage.setItem("allGroceries", JSON.stringify(allGroceries))
        displayGroceries()
    }
}

function deleteAllGroceries() {
    let confirmDelete = confirm("Are you sure you want to delete all items?")
    if (confirmDelete) {
        allGroceries = []
        localStorage.setItem("allGroceries", JSON.stringify(allGroceries))
        displayGroceries()
    }
}

let filteredGroceries = [];

function searchGrocery() {
    let searchItem = document.getElementById("searchItem").value

    let storedGroceries = JSON.parse(localStorage.getItem("allGroceries")) || []

    filteredGroceries = storedGroceries.filter(groceryItem => {
        return groceryItem.grocery.includes(searchItem) || groceryItem.price.includes(searchItem)
    })

    if (filteredGroceries.length > 0) {
        displayFilteredGroceries()
    }
    else {
        myScreen.innerHTML = "No item found."
    }

    document.getElementById("searchItem").value = ""
}

function filterGroceryPrice() {
    let storedGroceries = JSON.parse(localStorage.getItem("allGroceries")) || []

    let filteredPrice = document.getElementById("filteredPrice").value

    if (filteredPrice === "below2000") {
        filteredGroceries = storedGroceries.filter(groceryItem => {
            return groceryItem.price < 2000
        })
        displayFilteredGroceries()
    }
    else if (filteredPrice === "2000-5000") {
        filteredGroceries = storedGroceries.filter(groceryItem => {
            return (groceryItem.price >= 2000) && (groceryItem.price <= 5000)
        })
        displayFilteredGroceries()
    }
    else if (filteredPrice === "above5000") {
        filteredGroceries = storedGroceries.filter(groceryItem => {
            return groceryItem.price > 5000
        })
        displayFilteredGroceries()
    }
    else{
        myScreen.innerHTML = "No item found."
    }

}

function displayFilteredGroceries() {
    let myScreen = document.getElementById("myScreen")

    let groceryHTML = ""
    filteredGroceries.forEach((groceryItem, index) => {
        groceryHTML += `<div style="display: flex; gap:15px;">
            <p>${index + 1}</p>
            <p>${groceryItem.grocery}</p>
            <p>${groceryItem.price}</p>
            <p>${groceryItem.quantity}</p>
            <img src="${groceryItem.image}" alt="" height=50>
            <button onclick="markGrocery(${index})">${groceryItem.isPurchased ? "Undo" : "Done"}</button>
            <button onclick="editGrocery(${index})">Edit</button>
            <button onclick="deleteGrocery(${index})">Delete</button>
        </div>`
    })
    myScreen.innerHTML = groceryHTML
}

function reset() {
    displayGroceries()
}
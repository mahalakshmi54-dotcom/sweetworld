
const products = {
    cakes: [
    {
        name: "Chocolate Cake",
        price: 500,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400"
    },
    {
        name: "Black Forest Cake",
        price: 600,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvQjHQoZYMJOxfmOxUHRsZtoIeuSTnSFE_nlB-HKgmLw&s=10"
    },
    {
        name: "Vanilla Cake",
        price: 450,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCK01Op-EcXbeRNzlSt3n1ogE3ckEDC4P1FXeL33wdkA&s=10"
    },
    {
        name: "Red Velvet Cake",
        price: 700,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF2N_D7l9bnSALF3Xrhi4B_TiOoidqr4MMDjAwaQx8aQ&s=10"
    },
    {
        name: "Strawberry Cake",
        price: 550,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzk1HoFQ-xhpvjBYhSRv1xi3kriKXNzVb5C30lsZHrhQ&s=10"
    },
    {
        name: "Pineapple Cake",
        price: 480,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiYgo3VGZSCLu0kRCO2uakqLyh5HT5OnCIYVurSu_XgQ&s=10"
    },
    {
        name: "Butterscotch Cake",
        price: 520,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx5fIhtp-F95JqwCzS6E6_t0ywsPgmqr8ryYtcZEGYCw&s=10"
    },
    {
        name: "Blackcurrant Cake",
        price: 580,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgxvPUu07UPcUnqZIwGEOUOgYMarD6FkCBw1T-UKzoNA&s=10"
    },
    {
        name: "Mango Cake",
        price: 500,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB5oeuoSJZobPZeXtfGMmi78tPMmYc1LeiHnnoOen3Sg&s=10"
    },
    {
        name: "Blueberry Cake",
        price: 650,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1fU62UGGWaxyZ1mp80Ik8pXUHXV4CyzhjO1usKt2W0A&s=10"
    },
    {
        name: "Oreo Cake",
        price: 620,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm-hXrcjhVM-kp7-4n7I--YkdtSpanqsZQeyUVfXSW7g&s=10"
    },
    {
        name: "Cheesecake",
        price: 750,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB2HOc44kLWUHoEFdf4hMi22kUqVNAdwd56zZqn8MQeA&s=10"
    },
    {
        name: "Fruit Cake",
        price: 600,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsxAJH4EPEedxMSkV89vg_vHfdN4mPu5b2rnV8jGGDAA&s=10"
    },
    {
        name: "White Forest Cake",
        price: 650,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKD4qis3meZdsicHrol1cWv5WYoKG9u_8j8QJ2O7qBrg&s=10"
    },
    {
        name: "Red Rose Cake",
        price: 800,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzZVjBJq5DlsQJNXxKIrEdo3-RJogvlqwNZuQ9i6YsjA&s=10"
    },
    {
        name: "KitKat Cake",
        price: 700,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKHqIpPJNJrZErHEGyp6yczD2B1smpsgtUb3MVR17wNg&s=10"
    },
],

chocolates: [
    {
        name: "Dark Chocolate",
        price: 180,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiNxcLJSj_iBk1SRA4T07QUNi_2OpqJOXFKhI9ob-uTQ&s=10"
    },
    {
        name: "Milk Chocolate",
        price: 150,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXc2HeEkXw3oqHwncqc1otR8IlH0zjwbfVw-8vwI1fhw&s=10"
    },
    {
        name: "White Chocolate",
        price: 170,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPzaDhBbuX_nttZm6E6u5Um6-RDm-bOJfS8yt2VlgTMg&s=10"
    },
    {
        name: "KitKat Chocolate",
        price: 100,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWm6d4sh-aiQcYuDolFcn7gNAcx_uXAe5_fWuUw31tWkIClel7J7XEIYE&s=10"
    },
    {
        name: "Dairy Milk Chocolate",
        price: 120,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo7KWdUmJoA3glF6ePARzX6UnyPbvFVUGCaf1ZQ8H79w&s=10"
    },
    {
        name: "Ferrero Rocher",
        price: 350,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROkEuuAVeys-6QgB7gLf9GapMsJFzg3wOQltH19aJbVQ&s=10"
    },
    {
        name: "Chocolate Truffles",
        price: 250,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7swXqMMoSyJXqGw81oVpkGhhROreaX4v_jNO70fRBOA&s=10"
    },
    {
        name: "Hazelnut Chocolate",
        price: 220,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwqvHV6ci_LFtOWJtWwZEY7_T7mL94BUg0kKYSy2M19A&s=10"
    },
    {
        name: "Caramel Chocolate",
        price: 190,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP4xnvkUnkyf5ZxP5PefXw97kVWh94CshwEtu7IihCpg&s=10"
    },
    {
        name: "Almond Chocolate",
        price: 200,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5z6O7ouItZnvytNY1UVyx6QOjRNmSrMdpzr6LDkGd3g&s"
    },

    {
        name: "Chocolate Fudge",
        price: 280,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzZJmMwEXiW1yiG1aQuCF5YEDpKgjRNJCeTrYAUkdKOA&s=10"
    },
    {
        name: "Coconut Chocolate",
        price: 160,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVEqEZp9acJ_j2DQlAWCTL-Kjj5nOTncBpGMoM_2R6ZA&s=10"
    },

    {
        name: "Chocolate Lollipop",
        price: 80,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpGm19JpvHP6ino-vQtW1M2mmraVfW36R4jh0Q313_cA&s=10"
    },
    {
        name: "Chocolate Brownie",
        price: 100,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-0mEEWS288ffRTeN9zHkCwoy2vp_1QB_XUMV2Ksskrg&s=10"
    },
    {
        name: "Chocolate Wafer",
        price: 90,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM1NbDZUlIHgFOMGuy6PuQe0BnflRAv0TJbvAQyVGv0g&s=10"
    },
    {
        name: "Chocolate Gift Box",
        price: 500,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSLGVR89BRT8SSgkSqm6HjPR_1-qlsoxOwiBskiuj74Q&s=10"
    },
],

donuts: [
    {
        name: "Chocolate Donut",
        price: 80,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9_joDqciw6eIQlJmoAGkRxDaOT2rqNn3-45w0k_BkVQ&s=10"
    },
    {
        name: "Strawberry Donut",
        price: 90,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkqclD599f6kHmSgAC7ZPe1SPedeq6DpNMt4-8XqwuDQ&s=10"
    },
    {
        name: "Cream Donut",
        price: 100,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCx-QxtfsoUhgIqhixi4_LYWvtZENODWDfHnt77uQHww&s=10"
    },
    {
        name: "Sprinkle Donut",
        price: 85,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGPFo6-wOi7NCTl8yxcMNInF8PNYEZaO11rb3q_lhVBA&s=10"
    },
    {
        name: "Vanilla Donut",
        price: 75,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTydibQJmgiwyO9rzdTHjwgkn7WpRqliJoaMFwr7alSbw&s=10"
    },
    {
        name: "Blueberry Donut",
        price: 110,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnlyMZ4vF9x-rQuUFy4LXAPKvTIE_Pc8_t3rRxsQS_3Q&s=10"
    },
    {
        name: "Caramel Donut",
        price: 95,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPhfVwt95EwSdz2fIaSA4nVvunjSCvMs9EeqzHnM8u4A&s=10"
    },
    {
        name: "Oreo Donut",
        price: 120,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtEnZECPAr6lif7Pu1W2NofgHZYzK3iU_dQ_SLzI0l0g&s=10"
    },
    {
        name: "Red Velvet Donut",
        price: 130,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBHi7zI8H-gd21fgO1iEY1bY_-DEGAoUEpDl1AccuEBA&s=10"
    },
    {
        name: "Nutella Donut",
        price: 140,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-d_2DlYQuW4cb58ugvUf07JLThnthAGVR7cFrUXwpew&s=10"
    },
    {
        name: "Honey Donut",
        price: 85,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjDwRSsFn-mgG_6tzKfjm4XpOEOdnyzX1WCAxYll4SWQ&s=10"
    },
    {
        name: "Peanut Donut",
        price: 110,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj68uzwy34W33aDo-er8CwqYUpC5gBCEQXogckPmrlOQ&s=10"
    },
    {
        name: "Coconut Donut",
        price: 95,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_JcKBlSdeV_2tVoA9-9pfYTEat99efxur17WKUzZpvQ&s=10"
    },
    {
        name: "Rainbow Donut",
        price: 150,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWhRvuYCsWc6j6XR9t4QUDXQqKBH-FG1kWLw7UbWwphw&s=10"
    },
],
}

let cart = [];

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.style.display = "none";
    });

    document.getElementById(pageId).style.display = "block";
}

function displayProducts() {
    for (let category in products) {
        let container = document.getElementById(category + "Products");

        products[category].forEach((product, index) => {
            let card = document.createElement("div");
            card.className = "product";

            let image = document.createElement("img");
            image.src = product.image;
            image.alt = product.name;

            let name = document.createElement("h3");
            name.textContent = product.name;

            let price = document.createElement("p");
            price.textContent = "Price: ₹" + product.price;

            let button = document.createElement("button");
            button.textContent = "Add to Cart";
            button.onclick = () => addToCart(category, index);

            card.append(image, name, price, button);
            container.appendChild(card);
        });
    }
}

function addToCart(category, index) {
    let product = products[category][index];

    cart.push(product);
    updateCart();

    alert(product.name + " added to cart!");
}

function updateCart() {
    let container = document.getElementById("cartItems");
    container.innerHTML = "";

    let total = 0;

    cart.forEach((product, index) => {
        total += product.price;

        let item = document.createElement("div");
        item.className = "cart-item";

        let name = document.createElement("span");
        name.textContent = product.name + " - ₹" + product.price + " ";

        let removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.onclick = function() {
            cart.splice(index, 1);
            updateCart();
        };

        item.append(name, removeButton);
        container.appendChild(item);
    });

    document.getElementById("total").textContent = total;
}

function clearCart() {
    cart = [];
    updateCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping!");

    cart = [];
    updateCart();

    showPage("success");
}

displayProducts();
updateCart();
let bar = document.getElementById("bar");
let links = document.querySelector("#link");
bar.addEventListener("click", () => {
    console.log("Toggle menu");
    links.classList.toggle("active");

});

async function loadProducts() {
    try {
        const response = await fetch("products.json");
        const data = await response.json();
        allProducts = data.products;
        displayProducts(allProducts);
    } catch (error) {
        console.error("خطأ في تحميل المنتجات:", error);
    }
}

function displayProducts(products) {
    const container = document.getElementById("productsContainer");
    container.innerHTML = "";
    products.forEach(product => {
        container.innerHTML += `
        <div class="product" >
            <div class="img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="content">
                <h4>${product.name}</h4>
                <p class="disc">${product.description}</p>
                <p class="price">Egp ${product.price}</p>
            </div>
        </div>
     
    `;
    });
}

function filterProducts(category) {
    if (category === "all") {
        displayProducts(allProducts);
    } else {
        const filtered = allProducts.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

loadProducts();


//timer
let timers = document.querySelectorAll(".timer");
timers.forEach((timer)=>{
    let endTime = new Date().getTime() + (24 * 60 * 60 * 1000);

    function updateTimer() {
        let now = new Date().getTime();
        let remaining = endTime - now;

        if (remaining > 0) {
            let hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
            let minutes = Math.floor((remaining / (1000 * 60)) % 60);
            let seconds = Math.floor((remaining / 1000) % 60);

            hours = hours < 10 ? "0" + hours : hours;
            minutes = minutes < 10 ? "0" + minutes : minutes;
            seconds = seconds < 10 ? "0" + seconds : seconds;

            timer.innerHTML = `<span>${hours}</span> <span>${minutes}</span> <span>${seconds}</span>`;
        } else {
            clearInterval(countdown);
            timer.innerHTML = "Time's up!";
        }
    }

    let countdown = setInterval(updateTimer, 1000);
    updateTimer();

});
//slider outo
let allSliders = document.querySelectorAll(".slides");

allSliders.forEach((slides) => {
    let totalSlides = slides.children.length;
    let index = 0;

    function showSlide(i) {
        index = (i + totalSlides) % totalSlides;
        slides.style.transform = `translateX(${-index * 100}%)`;
    }

    function nextSlide() {
        showSlide(index + 1);
    }

    function prevSlide() {
        showSlide(index - 1);
    }

    setInterval(nextSlide, 4000);
});




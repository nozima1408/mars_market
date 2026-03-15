const swiperImg = document.getElementById("swiper");
const products = document.getElementById("products");
const srchInp = document.getElementById("srchInp");

async function getData() {
  try {
    let res = await fetch("http://localhost:3000/swipers");
    let data = await res.json();

    data.forEach((swiper) => {
      let slide = document.createElement("div");
      slide.className = "swiper-slide";

      let img = document.createElement("img");
      img.src = swiper.img;

      slide.appendChild(img);
      swiperImg.appendChild(slide);
    });

    new Swiper(".mySwiper", {
      spaceBetween: 30,
      centeredSlides: true,
      loop: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
    });

    console.log(data);
  } catch (err) {
    console.log(err);
  }
}

getData();

async function storeProducts() {
  try {
    let res = await fetch("http://localhost:3000/products");
    let productsData = await res.json();

    products.innerHTML = "";

    function renderProducts(data) {
      data.forEach((product) => {
        products.innerHTML += `
       <div
          class="shadow-[0_2px_10px_rgba(255,255,255,0.25)] hover:shadow-[0_6px_18px_rgba(255,255,255,0.35)] transition-all duration-300 w-full h-full rounded-xl bg-[#1A1D24] flex flex-col"
        >
  <img src="${product.img}" loading="lazy" class="w-full rounded-t-xl max-[650px]:h-auto h-[299px] object-cover" />

          <div class="p-5 flex flex-col gap-3 flex-grow">
            <p class="font-semibold text-white">${product.name}</p>
            <p class="text-[#E23E3E]">${product.price} so'm</p>
            <p class="text-[#9A9A9A]">${product.brand} • ${product.category}</p>
            <div class="flex justify-between text-white text-sm">
              <p>Stock: ${product.stock}</p>
              <p>${product.reviews} reviews</p>
            </div>
            <div class="flex justify-center mt-auto">
              <button
                class="bg-[#E13E3E] text-white py-2 w-full max-w-[268px] mt-5 rounded-md cursor-pointer"
              >
                Buy now
              </button>
            </div>
          </div>
        </div>
      `;
      });
    }

    renderProducts(productsData);

    srchInp.addEventListener("input", () => {
      let value = srchInp.value.toLowerCase();

      products.innerHTML = "";
      let filtered = productsData.filter((product) => {
        return product.name.toLowerCase().includes(value);
      });

      renderProducts(filtered);
    });
  } catch (err) {
    console.log(err);
  }
}

storeProducts();

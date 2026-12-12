(() => {
  "use strict";

  const DAYS_ORDER = [
    "Saturday",
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ];

  const SCHEDULES = {
    opening: {
      title: "Cafe Opening Hours",
      subtitle: "Dine-in Parisian patio & upstairs velvet lounge",
      badge: "Open Till 1:00 AM",
      rows: {
        Saturday: "8:00 AM – 1:00 AM",
        Sunday: "8:00 AM – 1:00 AM",
        Monday: "8:30 AM – 1:00 AM",
        Tuesday: "8:30 AM – 1:00 AM",
        Wednesday: "8:30 AM – 1:00 AM",
        Thursday: "8:30 AM – 1:00 AM",
        Friday: "8:30 AM – 1:00 AM",
      },
    },
    happyHours: {
      title: "Happy Hours",
      subtitle: "Weekday afternoon brews & comfort pairings",
      badge: "Mon–Fri · 1–5 PM",
      rows: {
        Saturday: "Closed",
        Sunday: "Closed",
        Monday: "1:00 PM – 5:00 PM",
        Tuesday: "1:00 PM – 5:00 PM",
        Wednesday: "1:00 PM – 5:00 PM",
        Thursday: "1:00 PM – 5:00 PM",
        Friday: "1:00 PM – 5:00 PM",
      },
    },
    delivery: {
      title: "Delivery Hours",
      subtitle: "Freshly packed specialty coffee & vegetarian meals",
      badge: "Late-Night Delivery",
      rows: {
        Saturday: "8:00 AM – 1:00 AM",
        Sunday: "8:00 AM – 1:00 AM",
        Monday: "8:30 AM – 1:00 AM",
        Tuesday: "8:30 AM – 1:00 AM",
        Wednesday: "8:30 AM – 1:00 AM",
        Thursday: "8:30 AM – 1:00 AM",
        Friday: "8:30 AM – 1:00 AM",
      },
    },
    breakfast: {
      title: "Breakfast Hours",
      subtitle: "Morning pours, toast, sandwiches & waffles",
      badge: "All-Day Breakfast",
      rows: {
        Saturday: "8:00 AM – 1:00 AM",
        Sunday: "8:30 AM – 1:00 AM",
        Monday: "8:30 AM – 1:00 AM",
        Tuesday: "8:30 AM – 1:00 AM",
        Wednesday: "8:30 AM – 1:00 AM",
        Thursday: "8:30 AM – 1:00 AM",
        Friday: "8:30 AM – 12:00 AM",
      },
    },
    dinner: {
      title: "Dinner Hours",
      subtitle: "Pasta bowls, Thai curries, burgers & late-night snacks",
      badge: "Till 1:00 AM",
      rows: {
        Saturday: "8:00 AM – 1:00 AM",
        Sunday: "8:00 AM – 1:00 AM",
        Monday: "8:30 AM – 1:00 AM",
        Tuesday: "8:30 AM – 1:00 AM",
        Wednesday: "8:30 AM – 1:00 AM",
        Thursday: "8:30 AM – 1:00 AM",
        Friday: "8:30 AM – 1:00 AM",
      },
    },
  };

  const SPACES = {
    salon: {
      img: "assets/images/interior-salon-wide.webp",
      alt: "Upstairs velvet banquette seating, crimson trim, botanical ceiling, and black chandelier at A Votre Santé Cafe",
      title: "The Upstairs Velvet Salon",
      desc: "Botanical ceiling murals, crimson moldings, navy velvet banquettes, and warm sconce lighting — designed for deep work by day and unhurried dinners by night.",
    },
    patio: {
      img: "assets/images/exterior-patio-day.webp",
      alt: "Parisian blue storefront and black-and-white chevron outdoor bistro patio at A Votre Santé Cafe",
      title: "Parisian Bistro Patio",
      desc: "Cobalt-blue French doors, black-and-white striped awnings, and wrought-iron outdoor seating over classic chevron tiles — right in Nahar Shopping Complex.",
    },
    nook: {
      img: "assets/images/interior-armchair-menu.webp",
      alt: "Cozy patterned wingback armchair with A Votre Santé printed food menu and table bell",
      title: "Armchair & Board Games Nook",
      desc: "Sink into vintage armchairs with our printed menu, table bell, free Wi-Fi, and house board games including Jenga, Sequence, and Crossword.",
    },
  };

  const SIGNATURE_DISHES = [
    {
      name: "Artisan Rosette Cappuccino",
      price: "House Brew",
      category: "coffee",
      badge: "Specialty Coffee",
      img: "assets/images/coffee-rosette-closeup.webp",
      desc: "Velvety microfoam over freshly pulled espresso, served with a crisp butter cookie.",
      bestseller: true,
      jainVegan: true,
    },
    {
      name: "Citrus Mint Botanical Tea",
      price: "House Brew",
      category: "coffee",
      badge: "Happy Hour Pick",
      img: "assets/images/tea-citrus-infusion.webp",
      desc: "Warm glass teapot steeped with fresh orange wheels and garden mint leaves.",
      bestseller: false,
      jainVegan: true,
    },
    {
      name: "Creamy Alfredo Penne",
      price: "House Favorite",
      category: "snacks-meals",
      badge: "Chef’s Plate",
      img: "assets/images/food-alfredo-pasta.webp",
      desc: "Rich parmesan-herb cream pasta with sweet corn, veggies, and toasted garlic bread.",
      bestseller: true,
      jainVegan: true,
    },
    {
      name: "Pink Sauce Penne & Herb Bread",
      price: "House Favorite",
      category: "snacks-meals",
      badge: "Bestseller",
      img: "assets/images/food-pink-sauce-pasta.webp",
      desc: "Tangy tomato-cream fusion sauce topped with fresh basil and crisp garlic toast.",
      bestseller: true,
      jainVegan: true,
    },
    {
      name: "Crispy Loaded Veg Tacos",
      price: "Sharing Plate",
      category: "snacks-meals",
      badge: "Table Favorite",
      img: "assets/images/food-crispy-tacos.webp",
      desc: "Crunchy golden shells layered with spiced salsa, crisp lettuce, and grated cheese.",
      bestseller: true,
      jainVegan: true,
    },
    {
      name: "Barbecue Paneer Burger & Fries",
      price: "₹250",
      category: "burgers-sandwiches",
      badge: "From Menu",
      img: "assets/images/food-burger-fries.webp",
      desc: "Toasted sesame bun stacked with smoky paneer patty, crisp greens, and golden fries.",
      bestseller: true,
      jainVegan: false,
    },
    {
      name: "Golden Sweet Corn Cheese Pizza",
      price: "Oven Baked",
      category: "snacks-meals",
      badge: "100% Veg",
      img: "assets/images/food-corn-pizza.webp",
      desc: "Stone-baked crust bubbling with mozzarella and sweet golden corn.",
      bestseller: false,
      jainVegan: true,
    },
    {
      name: "Classic Glass-Jar Tiramisu",
      price: "House Dessert",
      category: "desserts",
      badge: "Sweet Finish",
      img: "assets/images/dessert-tiramisu.webp",
      desc: "Espresso-kissed layers with whipped mascarpone cream and cocoa dusting.",
      bestseller: true,
      jainVegan: false,
    },
  ];

  const MENU_CATEGORIES = [
    {
      id: "coffee",
      title: "Specialty Coffee, Matcha & Beverages",
      subtitle: "Freshly brewed hot & iced pours",
      items: [
        { name: "Classic Cappuccino / Cafe Latte", price: "House Menu", desc: "Double-shot specialty espresso balanced with velvety steamed milk.", tags: ["Bestseller", "Vegan Milk Option"] },
        { name: "Vanilla Matcha Latte (Hot / Iced)", price: "House Menu", desc: "Ceremonial-style matcha whisked with subtle vanilla sweetness.", tags: ["Bestseller", "Vegan Option"] },
        { name: "Mocha Heart Espresso", price: "House Menu", desc: "Dark cocoa blended into rich espresso with handcrafted latte art.", tags: ["Jain Friendly"] },
        { name: "Cold Brew & Iced Vietnamese Style", price: "House Menu", desc: "Slow-steeped smooth brew served chilled for Powai afternoons.", tags: ["Vegan Option"] },
        { name: "Citrus Orange & Mint Infusion Pot", price: "House Menu", desc: "Aromatic loose-leaf tea steeped with fresh orange slices & mint.", tags: ["Jain & Vegan"] },
        { name: "Thick Milkshakes & Artisanal Coolers", price: "House Menu", desc: "Chocolate shakes, iced teas, and refreshing green apple coolers.", tags: ["Jain Friendly"] },
      ],
    },
    {
      id: "burgers-sandwiches",
      title: "Burgers, Wraps & Sandwiches",
      subtitle: "White or Multigrain Bread · Add French Fries ₹100",
      items: [
        { name: "French Corn & Bean Burger", price: "₹190", desc: "Crisp corn & bean patty with house herb dressing.", tags: [] },
        { name: "Sizzling Tofu Burger", price: "₹220", desc: "Seared spiced tofu patty in a toasted sesame bun.", tags: ["Vegan Option"] },
        { name: "Barbecue Paneer Burger", price: "₹250", desc: "Char-glazed cottage cheese with smoky BBQ drizzle.", tags: ["Bestseller"] },
        { name: "Korean Cheese Bun", price: "₹250", desc: "Warm garlic-butter brioche filled with velvety cream cheese.", tags: ["Bestseller"] },
        { name: "Falafal Tahini / Veg Exotic Wrap", price: "₹240", desc: "Choice of Falafal Tahini, Veg Exotic, Schezwan Cottage Cheese, or BBQ Paneer.", tags: ["Jain Option"] },
        { name: "Avocado Toast", price: "₹350", desc: "Smashed seasoned avocado over toasted artisan bread.", tags: ["Vegan", "Bestseller"] },
        { name: "AVS Special / Spinach Mushroom Sandwich", price: "₹250 / ₹230", desc: "Also available in Veg Grilled (₹150), Grilled Cheese (₹200) & BBQ Paneer (₹250).", tags: ["Jain Option"] },
      ],
    },
    {
      id: "snacks-meals",
      title: "Snacks, Appetizers & Super Hungry Meals",
      subtitle: "Shareable plates & hearty vegetarian bowls",
      items: [
        { name: "Crispy Lotus Honey Stem", price: "₹290", desc: "Crisp tossed lotus stem glazed in sweet chilli honey.", tags: ["Bestseller"] },
        { name: "Garlic Bread / Cheesy Garlic Bread", price: "₹150 / ₹200", desc: "Also try Green Chilly Garlic Bread (₹180) straight from the oven.", tags: ["Jain Option"] },
        { name: "Steamed / Fried Veg Momos", price: "₹150 / ₹180", desc: "Delicate vegetable dumplings served with fiery house dip.", tags: ["Vegan"] },
        { name: "Cheese Corn Balls / Roasted Garlic Mash", price: "₹250", desc: "Golden crisp bites or creamy roasted garlic mashed potatoes.", tags: ["Jain Option"] },
        { name: "Cheesy / Loaded Nachos", price: "₹250 / ₹300", desc: "Tortilla chips piled with melted cheese, salsa, and jalapenos.", tags: ["Bestseller", "Jain Option"] },
        { name: "Chilli Paneer (Dry / Gravy)", price: "₹300", desc: "Wok-tossed cottage cheese with crisp peppers and spring greens.", tags: [] },
        { name: "Mexican Meal Bowl / 3 Pepper Rice", price: "₹350", desc: "Hearty single-bowl meal with herbed rice, beans, or paneer gravy.", tags: ["Bestseller"] },
        { name: "Green / Red Thai Curry with Plain Rice", price: "₹425", desc: "Fragrant coconut-herb Thai curry paired with steamed rice.", tags: ["Vegan Option"] },
        { name: "Veg Fried Rice / Asian Noodles / Baked Beans", price: "₹250 / ₹290", desc: "Comforting wok classics and baked beans with rice (₹290).", tags: ["Jain Option"] },
      ],
    },
    {
      id: "desserts",
      title: "Waffles, Pancakes & Artisanal Desserts",
      subtitle: "Add Vanilla / Chocolate Ice Cream Scoop ₹50",
      items: [
        { name: "Nutella Waffle", price: "₹200", desc: "Crisp golden Belgian waffle generously drizzled with Nutella.", tags: ["Bestseller"] },
        { name: "Triple Chocolate Waffle", price: "₹200", desc: "Dark, milk, and white chocolate cascade over warm waffle.", tags: ["Bestseller"] },
        { name: "Biscoff Waffle", price: "₹250", desc: "Caramelized Lotus Biscoff spread & biscuit crunch.", tags: ["Bestseller"] },
        { name: "Honey Cinnamon Waffle", price: "₹250", desc: "Lightly spiced cinnamon waffle finished with pure golden honey.", tags: [] },
        { name: "Banana / Strawberry Pancake", price: "₹180 / ₹200", desc: "Fluffy pancake stack with fresh fruit compote or slices.", tags: [] },
        { name: "Nutella / Maple Cinnamon Pancake", price: "₹200", desc: "Warm golden stacks finished with rich hazelnut cocoa or maple syrup.", tags: [] },
        { name: "Classic Glass-Jar Tiramisu", price: "House Special", desc: "Layered espresso sponge & mascarpone cream dusted with cocoa.", tags: ["Bestseller"] },
      ],
    },
  ];

  const GALLERY_PHOTOS = [
    { src: "assets/images/exterior-patio-day.webp", cat: "ambience", wide: true, caption: "Parisian Cobalt Storefront & Chevron Bistro Patio — Chandivali" },
    { src: "assets/images/interior-salon-wide.webp", cat: "ambience", wide: true, caption: "Upstairs Velvet Salon with Botanical Ceiling & Chandelier" },
    { src: "assets/images/coffee-latte-menu.webp", cat: "drinks", wide: false, caption: "Latte Art & Our Signature 'Toasting to Love, Laughter and Friendship' Menu" },
    { src: "assets/images/food-alfredo-pasta.webp", cat: "food", wide: false, caption: "Creamy Alfredo Penne with Toasted Garlic Bread" },
    { src: "assets/images/exterior-evening.webp", cat: "ambience", wide: false, caption: "Warm Evening Glow — Open Daily Until 1:00 AM" },
    { src: "assets/images/tea-citrus-infusion.webp", cat: "drinks", wide: false, caption: "Citrus Orange & Fresh Mint Glass Teapot Infusion" },
    { src: "assets/images/food-pink-sauce-pasta.webp", cat: "food", wide: false, caption: "Tangy Pink Sauce Penne Finished with Fresh Basil" },
    { src: "assets/images/food-platter-games.webp", cat: "food", wide: false, caption: "Loaded Fries, Crispy Rolls, Green Cooler & Table Jenga" },
    { src: "assets/images/coffee-rosette-closeup.webp", cat: "drinks", wide: false, caption: "Freshly Pulled Cappuccino with Brass Spoon & Cookie" },
    { src: "assets/images/interior-velvet-lounge.webp", cat: "ambience", wide: false, caption: "Star-Patterned Floor & Navy Velvet Seating Upstairs" },
    { src: "assets/images/food-crispy-tacos.webp", cat: "food", wide: false, caption: "Crunchy Veg Tacos & Crossword Conversations" },
    { src: "assets/images/dessert-tiramisu.webp", cat: "food", wide: false, caption: "Layered Tiramisu Jar & Printed Dessert Menu" },
    { src: "assets/images/food-burger-fries.webp", cat: "food", wide: false, caption: "Barbecue Paneer Burger & Golden Fries" },
    { src: "assets/images/coffee-heart-art.webp", cat: "drinks", wide: false, caption: "Hand-Drawn Chocolate Heart Mocha Art" },
    { src: "assets/images/food-corn-pizza.webp", cat: "food", wide: false, caption: "Golden Sweet Corn & Mozzarella Pizza" },
    { src: "assets/images/interior-staircase.webp", cat: "ambience", wide: false, caption: "Wooden Staircase Leading from the French Blue Entrance" },
  ];

  // Utility: Mumbai IST Time Helpers
  function getMumbaiNow() {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "long",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(new Date());

    const map = {};
    parts.forEach((p) => {
      map[p.type] = p.value;
    });
    const hour = Number(map.hour === "24" ? 0 : map.hour);
    const minute = Number(map.minute);
    return {
      weekday: map.weekday || "Saturday",
      minutesOfDay: hour * 60 + minute,
    };
  }

  function updateLiveMumbaiStatus() {
    const { weekday, minutesOfDay } = getMumbaiNow();
    const isWeekend = weekday === "Saturday" || weekday === "Sunday";
    const openMins = isWeekend ? 8 * 60 : 8 * 60 + 30; // 8:00 AM or 8:30 AM
    const isOpen = minutesOfDay >= openMins || minutesOfDay < 60; // Open until 1:00 AM

    const isWeekdayHappyHour =
      !isWeekend && minutesOfDay >= 13 * 60 && minutesOfDay < 17 * 60;

    const statusPill = document.getElementById("liveStatusPill");
    const statusText = document.getElementById("liveStatusText");
    const heroTodayHours = document.getElementById("heroTodayHours");
    const hhStatusLabel = document.getElementById("hhStatusLabel");
    const todaySummaryGrid = document.getElementById("todaySummaryGrid");
    const scheduleTodayLabel = document.getElementById("scheduleTodayLabel");

    const todayOpening = SCHEDULES.opening.rows[weekday];
    const todayHH = SCHEDULES.happyHours.rows[weekday];
    const todayDelivery = SCHEDULES.delivery.rows[weekday];
    const todayBreakfast = SCHEDULES.breakfast.rows[weekday];

    if (heroTodayHours) heroTodayHours.textContent = todayOpening;
    if (scheduleTodayLabel) scheduleTodayLabel.textContent = `${weekday} in Mumbai (IST)`;

    if (statusPill && statusText) {
      statusPill.classList.toggle("is-closed", !isOpen);
      if (isWeekdayHappyHour) {
        statusText.textContent = `Open Now · Happy Hours Active Until 5:00 PM (${weekday})`;
      } else if (isOpen) {
        statusText.textContent = `Open Now · ${todayOpening} (${weekday})`;
      } else {
        const nextOpen = isWeekend ? "8:00 AM" : "8:30 AM";
        statusText.textContent = `Opens Today at ${nextOpen} (${weekday})`;
      }
    }

    if (hhStatusLabel) {
      if (isWeekdayHappyHour) {
        hhStatusLabel.textContent = "Happening Right Now · Until 5:00 PM";
      } else if (isWeekend) {
        hhStatusLabel.textContent = "Weekend Break · Resumes Monday 1:00 PM";
      } else {
        hhStatusLabel.textContent = "Mon–Fri · 1:00 PM to 5:00 PM";
      }
    }

    if (todaySummaryGrid) {
      todaySummaryGrid.innerHTML = `
        <div class="today-pill">
          <span>Dine-In</span>
          <strong>${todayOpening}</strong>
        </div>
        <div class="today-pill">
          <span>Happy Hours</span>
          <strong>${todayHH}</strong>
        </div>
        <div class="today-pill">
          <span>Breakfast</span>
          <strong>${todayBreakfast}</strong>
        </div>
        <div class="today-pill">
          <span>Delivery</span>
          <strong>${todayDelivery}</strong>
        </div>
      `;
    }

    return weekday;
  }

  // Space Showcase Switcher
  function initSpaceTabs() {
    const tabs = document.querySelectorAll(".space-tab");
    const img = document.getElementById("spaceShowcaseImg");
    const title = document.getElementById("spaceShowcaseTitle");
    const desc = document.getElementById("spaceShowcaseDesc");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.space;
        const data = SPACES[key];
        if (!data) return;

        tabs.forEach((t) => {
          t.classList.toggle("is-active", t === tab);
          t.setAttribute("aria-selected", String(t === tab));
        });

        img.src = data.img;
        img.alt = data.alt;
        title.textContent = data.title;
        desc.textContent = data.desc;
      });
    });
  }

  // Menu Rendering & Filtering
  let activeMenuCat = "all";
  let activeDiet = "all";
  let searchQuery = "";

  function renderMenu() {
    const sigGrid = document.getElementById("signatureGrid");
    const board = document.getElementById("menuBoard");
    const q = searchQuery.trim().toLowerCase();

    // 1. Signature Photo Cards
    const filteredSigs = SIGNATURE_DISHES.filter((item) => {
      const catMatch = activeMenuCat === "all" || item.category === activeMenuCat;
      const dietMatch =
        activeDiet === "all" ||
        (activeDiet === "bestseller" && item.bestseller) ||
        (activeDiet === "jain-vegan" && item.jainVegan);
      const qMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q);
      return catMatch && dietMatch && qMatch;
    });

    if (filteredSigs.length > 0) {
      sigGrid.hidden = false;
      sigGrid.innerHTML = filteredSigs
        .map(
          (d) => `
          <article class="signature-card">
            <div class="signature-card__img-wrap">
              <img src="${d.img}" alt="${d.name}" loading="lazy" />
              <span class="signature-card__badge">${d.badge}</span>
            </div>
            <div class="signature-card__body">
              <div class="signature-card__top">
                <h3>${d.name}</h3>
                <span class="price-tag">${d.price}</span>
              </div>
              <p>${d.desc}</p>
            </div>
          </article>
        `
        )
        .join("");
    } else {
      sigGrid.hidden = true;
      sigGrid.innerHTML = "";
    }

    // 2. Full Menu Board
    const filteredCategories = MENU_CATEGORIES.filter(
      (cat) => activeMenuCat === "all" || cat.id === activeMenuCat
    )
      .map((cat) => {
        const items = cat.items.filter((item) => {
          const tagsText = item.tags.join(" ").toLowerCase();
          const dietMatch =
            activeDiet === "all" ||
            (activeDiet === "bestseller" && tagsText.includes("bestseller")) ||
            (activeDiet === "jain-vegan" &&
              (tagsText.includes("jain") || tagsText.includes("vegan")));
          const qMatch =
            !q ||
            item.name.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q);
          return dietMatch && qMatch;
        });
        return { ...cat, items };
      })
      .filter((cat) => cat.items.length > 0);

    if (filteredCategories.length === 0) {
      board.innerHTML = `
        <div class="menu-empty">
          No dishes match "${searchQuery}". Try clearing the search or switching category filters.
        </div>
      `;
      return;
    }

    board.innerHTML = filteredCategories
      .map(
        (cat) => `
        <div class="menu-category-card">
          <div class="menu-category-card__head">
            <h3>${cat.title}</h3>
            <span>${cat.subtitle}</span>
          </div>
          <div class="menu-items-list">
            ${cat.items
              .map(
                (item) => `
              <div class="menu-item-row">
                <div>
                  <div class="menu-item-row__title">
                    <span>${item.name}</span>
                    ${item.tags
                      .map(
                        (tag) =>
                          `<span class="item-tag ${
                            tag === "Bestseller" ? "item-tag--star" : ""
                          }">${tag}</span>`
                      )
                      .join("")}
                  </div>
                  <p class="menu-item-row__desc">${item.desc}</p>
                </div>
                <span class="price-tag">${item.price}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      )
      .join("");
  }

  function initMenuControls() {
    document.querySelectorAll(".menu-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMenuCat = btn.dataset.category;
        document.querySelectorAll(".menu-tab").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderMenu();
      });
    });

    document.querySelectorAll(".diet-filters .filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDiet = btn.dataset.diet;
        document
          .querySelectorAll(".diet-filters .filter-chip")
          .forEach((b) => b.classList.toggle("is-active", b === btn));
        renderMenu();
      });
    });

    const searchInput = document.getElementById("menuSearch");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderMenu();
      });
    }
  }

  // Timings Matrix
  function renderSchedule(scheduleKey, todayName) {
    const data = SCHEDULES[scheduleKey];
    if (!data) return;

    document.getElementById("scheduleTitle").textContent = data.title;
    document.getElementById("scheduleSubtitle").textContent = data.subtitle;
    document.getElementById("scheduleBadge").textContent = data.badge;

    const table = document.getElementById("timingsTable");
    table.innerHTML = DAYS_ORDER.map((day) => {
      const hours = data.rows[day];
      const isToday = day === todayName;
      const isClosed = hours.toLowerCase() === "closed";
      return `
        <div class="timing-row ${isToday ? "is-today" : ""}">
          <span class="timing-row__day">
            <span>${day}</span>
            ${isToday ? '<span class="today-chip">Today</span>' : ""}
          </span>
          <span class="timing-row__hours ${isClosed ? "is-closed" : ""}">${hours}</span>
        </div>
      `;
    }).join("");
  }

  function initScheduleTabs(todayName) {
    const tabs = document.querySelectorAll(".timing-tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.toggle("is-active", t === tab);
          t.setAttribute("aria-selected", String(t === tab));
        });
        renderSchedule(tab.dataset.schedule, todayName);
      });
    });
    renderSchedule("opening", todayName);
  }

  // Gallery & Lightbox
  let activeGalleryCat = "all";
  let visibleGalleryItems = [...GALLERY_PHOTOS];
  let currentLightboxIdx = 0;

  function renderGallery() {
    const grid = document.getElementById("galleryGrid");
    visibleGalleryItems =
      activeGalleryCat === "all"
        ? GALLERY_PHOTOS
        : GALLERY_PHOTOS.filter((p) => p.cat === activeGalleryCat);

    grid.innerHTML = visibleGalleryItems
      .map(
        (photo, idx) => `
        <button
          type="button"
          class="gallery-item ${photo.wide && activeGalleryCat === "all" ? "is-wide" : ""}"
          data-lightbox-idx="${idx}"
          aria-label="Open photo: ${photo.caption}"
        >
          <img src="${photo.src}" alt="${photo.caption}" loading="lazy" />
          <span class="gallery-item__caption">${photo.caption}</span>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll(".gallery-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(Number(btn.dataset.lightboxIdx));
      });
    });
  }

  function openLightbox(idx) {
    const modal = document.getElementById("lightboxModal");
    const img = document.getElementById("lightboxImg");
    const caption = document.getElementById("lightboxCaption");

    currentLightboxIdx = (idx + visibleGalleryItems.length) % visibleGalleryItems.length;
    const item = visibleGalleryItems[currentLightboxIdx];
    img.src = item.src;
    img.alt = item.caption;
    caption.textContent = item.caption;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function openSingleImageLightbox(src, captionText) {
    const modal = document.getElementById("lightboxModal");
    const img = document.getElementById("lightboxImg");
    const caption = document.getElementById("lightboxCaption");

    img.src = src;
    img.alt = captionText;
    caption.textContent = captionText;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    document.getElementById("lightboxModal").hidden = true;
    document.body.style.overflow = "";
  }

  function initGalleryAndLightbox() {
    document.querySelectorAll(".gallery-filters .filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGalleryCat = btn.dataset.gallery;
        document
          .querySelectorAll(".gallery-filters .filter-chip")
          .forEach((b) => b.classList.toggle("is-active", b === btn));
        renderGallery();
      });
    });

    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightboxPrev").addEventListener("click", () => openLightbox(currentLightboxIdx - 1));
    document.getElementById("lightboxNext").addEventListener("click", () => openLightbox(currentLightboxIdx + 1));
    document.getElementById("lightboxModal").addEventListener("click", (e) => {
      if (e.target.id === "lightboxModal") closeLightbox();
    });

    const printedMenuBtn = document.getElementById("viewPrintedMenuBtn");
    if (printedMenuBtn) {
      printedMenuBtn.addEventListener("click", () => {
        openSingleImageLightbox(
          "assets/images/interior-armchair-menu.webp",
          "Actual Printed In-Cafe Food Menu at A Votre Santé Cafe (Jain & Vegan Options Available)"
        );
      });
    }

    document.addEventListener("keydown", (e) => {
      const lb = document.getElementById("lightboxModal");
      if (!lb.hidden) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") openLightbox(currentLightboxIdx - 1);
        if (e.key === "ArrowRight") openLightbox(currentLightboxIdx + 1);
      }
      const bm = document.getElementById("bookingModal");
      if (!bm.hidden && e.key === "Escape") {
        closeBookingModal();
      }
    });

    renderGallery();
  }

  // Booking Modal & WhatsApp Handoff
  function openBookingModal(preset) {
    const modal = document.getElementById("bookingModal");
    const dateInput = document.getElementById("bookingDate");
    const timeSelect = document.getElementById("bookingTime");
    const sizeSelect = document.getElementById("partySize");

    if (dateInput && !dateInput.value) {
      const today = new Date();
      dateInput.value = today.toISOString().split("T")[0];
      dateInput.min = dateInput.value;
    }

    if (preset === "happy-hour" && timeSelect) {
      timeSelect.value = "01:30 PM (Happy Hours · Mon–Fri)";
    } else if (preset === "event" && sizeSelect) {
      sizeSelect.value = "Private Venue (Party / Podcast / Workshop)";
    }

    document.getElementById("bookingFormState").hidden = false;
    document.getElementById("bookingSuccessState").hidden = true;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeBookingModal() {
    document.getElementById("bookingModal").hidden = true;
    document.body.style.overflow = "";
  }

  function initBookingModal() {
    document.querySelectorAll("[data-open-booking]").forEach((btn) => {
      btn.addEventListener("click", () => openBookingModal(btn.dataset.openBooking));
    });

    document.getElementById("closeBookingModal").addEventListener("click", closeBookingModal);
    document.getElementById("bookingModal").addEventListener("click", (e) => {
      if (e.target.id === "bookingModal") closeBookingModal();
    });

    document.getElementById("resetBookingBtn").addEventListener("click", () => {
      document.getElementById("bookingFormState").hidden = false;
      document.getElementById("bookingSuccessState").hidden = true;
    });

    document.getElementById("bookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("guestName").value.trim();
      const phone = document.getElementById("guestPhone").value.trim();
      const date = document.getElementById("bookingDate").value;
      const time = document.getElementById("bookingTime").value;
      const size = document.getElementById("partySize").value;
      const zone = document.getElementById("seatingZone").value;
      const notes = document.getElementById("bookingNotes").value.trim();

      const summary = `${name} (${phone}) — ${size} on ${date} at ${time} (${zone})${
        notes ? ` · Note: ${notes}` : ""
      }.`;

      document.getElementById("bookingSummaryText").textContent = summary;

      const waText = encodeURIComponent(
        `Hello A Votre Santé Cafe! I'd like to request a reservation:\n• Name: ${name}\n• Phone: ${phone}\n• Date: ${date}\n• Time: ${time}\n• Guests: ${size}\n• Seating: ${zone}${
          notes ? `\n• Notes: ${notes}` : ""
        }`
      );
      document.getElementById("whatsappConfirmLink").href = `https://wa.me/917400221263?text=${waText}`;

      document.getElementById("bookingFormState").hidden = true;
      document.getElementById("bookingSuccessState").hidden = false;
    });
  }

  // Toast & Address Copy + Header Scroll + Mobile Nav
  function showToast(msg) {
    const toast = document.getElementById("toastNotice");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function initChrome() {
    const header = document.getElementById("siteHeader");
    window.addEventListener(
      "scroll",
      () => {
        header.classList.toggle("is-scrolled", window.scrollY > 24);
      },
      { passive: true }
    );

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileNav = document.getElementById("mobileNav");
    mobileBtn.addEventListener("click", () => {
      const nextHidden = !mobileNav.hidden;
      mobileNav.hidden = nextHidden;
      mobileBtn.setAttribute("aria-expanded", String(!nextHidden));
    });

    mobileNav.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    const copyBtn = document.getElementById("copyAddressBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = document.getElementById("fullAddressText").textContent.replace(/\s+/g, " ").trim();
        try {
          await navigator.clipboard.writeText(text);
          showToast("Cafe address copied to clipboard!");
        } catch {
          showToast("Address: Shop No 5 / 6, Nahar Shopping Complex, Chandivali, Powai");
        }
      });
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  // Boot
  const todayName = updateLiveMumbaiStatus();
  initSpaceTabs();
  initMenuControls();
  renderMenu();
  initScheduleTabs(todayName);
  initGalleryAndLightbox();
  initBookingModal();
  initChrome();
})();

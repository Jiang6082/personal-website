const galleryCollections = {
  trips: {
    description:
      "Use this mode for vacations, road trips, weekends away, or city walks. Each card can represent a place and hold a short feeling, favorite moment, or mini itinerary.",
    items: [
      {
        title: "Kyoto in Rain",
        meta: "Trip collection",
        summary:
          "A calm set of temple walks, train windows, and wet streets that turned the whole trip into a soft gray postcard.",
        tag: "Japan",
        linkLabel: "Add route notes",
        visual:
          "linear-gradient(135deg, rgba(44, 58, 87, 0.35), rgba(212, 93, 61, 0.22)), url('https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80')"
      },
      {
        title: "California Coast",
        meta: "Trip collection",
        summary:
          "Ocean turns, roadside stops, and those late golden-hour photos you always end up loving most later.",
        tag: "Road trip",
        linkLabel: "Add favorite stops",
        visual:
          "linear-gradient(135deg, rgba(83, 103, 86, 0.35), rgba(216, 170, 82, 0.24)), url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80')"
      },
      {
        title: "Winter in Montreal",
        meta: "Trip collection",
        summary:
          "Snow textures, bright windows, and a version of the city that felt quiet enough to actually remember in detail.",
        tag: "City break",
        linkLabel: "Add cafe list",
        visual:
          "linear-gradient(135deg, rgba(30, 36, 48, 0.32), rgba(83, 103, 86, 0.22)), url('https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=900&q=80')"
      }
    ]
  },
  dates: {
    description:
      "Use this mode like a visual diary. Organize pictures by month, season, or a specific date when you want the timeline itself to tell the story.",
    items: [
      {
        title: "April 2026",
        meta: "Timeline entry",
        summary:
          "Spring light, slower weekends, and the beginning of a season that finally felt open enough to document.",
        tag: "Monthly log",
        linkLabel: "Add more dates",
        visual:
          "linear-gradient(135deg, rgba(216, 170, 82, 0.28), rgba(255, 255, 255, 0.14)), url('https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&w=900&q=80')"
      },
      {
        title: "January 14, 2026",
        meta: "Day entry",
        summary:
          "One of those ordinary days that mattered mostly because it felt ordinary in exactly the right way.",
        tag: "Single day",
        linkLabel: "Add people and place",
        visual:
          "linear-gradient(135deg, rgba(212, 93, 61, 0.24), rgba(44, 58, 87, 0.22)), url('https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80')"
      },
      {
        title: "Summer 2025",
        meta: "Season entry",
        summary:
          "Long walks, evening colors, and the collection you go back to whenever you want to remember how a season felt.",
        tag: "Seasonal archive",
        linkLabel: "Add highlights",
        visual:
          "linear-gradient(135deg, rgba(83, 103, 86, 0.28), rgba(216, 170, 82, 0.18)), url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80')"
      }
    ]
  },
  stories: {
    description:
      "Use story notes when photos need more than labels. Add names, context, what happened before or after, or why the image still matters to you.",
    items: [
      {
        title: "The Photo I Almost Missed",
        meta: "Story note",
        summary:
          "A place for the behind-the-scenes memory: the weather change, the wrong turn, the friend who noticed the shot first.",
        tag: "Long caption",
        linkLabel: "Write the full story",
        visual:
          "linear-gradient(135deg, rgba(30, 36, 48, 0.36), rgba(212, 93, 61, 0.26)), url('https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=900&q=80')"
      },
      {
        title: "Why This Place Stayed With Me",
        meta: "Story note",
        summary:
          "A reflection card for meaning instead of logistics, useful when you want your site to feel thoughtful instead of just organized.",
        tag: "Reflection",
        linkLabel: "Expand notes",
        visual:
          "linear-gradient(135deg, rgba(83, 103, 86, 0.3), rgba(255, 255, 255, 0.14)), url('https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80')"
      },
      {
        title: "People in the Frame",
        meta: "Story note",
        summary:
          "Useful for attaching names, small details, or the part of the memory that never shows up in the picture itself.",
        tag: "Context",
        linkLabel: "Add names and details",
        visual:
          "linear-gradient(135deg, rgba(216, 170, 82, 0.22), rgba(212, 93, 61, 0.18)), url('https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80')"
      }
    ]
  }
};

const grid = document.querySelector("#gallery-grid");
const description = document.querySelector("#gallery-description");
const buttons = document.querySelectorAll(".filter-button");

function renderGallery(collectionKey) {
  const collection = galleryCollections[collectionKey];

  if (!collection || !grid || !description) {
    return;
  }

  description.textContent = collection.description;
  grid.innerHTML = "";

  collection.items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "gallery-card";
    card.innerHTML = `
      <div class="gallery-card-visual" style="background-image: ${item.visual};"></div>
      <div class="gallery-meta">${item.meta}</div>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <div class="gallery-footer">
        <span class="gallery-tag">${item.tag}</span>
        <a class="gallery-link" href="#pictures">${item.linkLabel}</a>
      </div>
    `;
    grid.appendChild(card);
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((entry) => entry.classList.remove("is-active"));
    button.classList.add("is-active");
    renderGallery(button.dataset.filter);
  });
});

renderGallery("trips");

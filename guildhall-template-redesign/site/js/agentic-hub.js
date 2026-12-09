(() => {
    const themeButton = document.getElementById("theme");
    themeButton?.addEventListener("click", () => {
      const isLight = document.body.classList.toggle("light");
      themeButton.setAttribute("aria-pressed", String(isLight));
    });

    let filter = "all";
    const search = document.getElementById("search");
    const cards = [...document.querySelectorAll(".cap")];
    const filterButtons = [...document.querySelectorAll("[data-filter]")];
    function applyCapabilityFilter() {
      const query = (search?.value || "").toLowerCase().trim();
      cards.forEach(card => {
        const statusMatch = filter === "all" || card.dataset.status === filter;
        const textMatch = !query || card.innerText.toLowerCase().includes(query);
        card.hidden = !(statusMatch && textMatch);
      });
    }
    filterButtons.forEach(button => button.addEventListener("click", () => {
      filter = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      applyCapabilityFilter();
    }));
    search?.addEventListener("input", applyCapabilityFilter);

    const samples = {coffee:['Find a nearby café where I can get an espresso to go.','I can look across connected local providers, compare distance, opening information and espresso options, then show you the best matches. I’ll ask before placing any order.','Show me the closest options first.'],product:['Compare three fragrance-free shampoos for sensitive skin.','I can structure the key criteria, discover participating providers and present comparable product details, prices and conditions. You choose which option to review further.','Prioritize ingredients and total price.'],pharmacy:['Can you find a pharmacy that may have this item?','I can identify relevant pharmacy sources and compare the information they publish. Availability would need confirmation from the pharmacy.','Only show sources with a way to confirm.'],discount:['Let me know if this product gets a meaningful discount.','With approved preferences and connected offer sources, an assistant could monitor matching offers and surface relevant changes.','Only alert me if the final price is lower.'],repeat:['I want to reorder the coffee beans I bought last month.','With approved history access, an assistant could identify the previous item, check current details and ask before placing a repeat order.','Show me the previous item first.']};
    const chat = document.getElementById("chat");
    const renderChat = data => {
      chat.innerHTML = [
        '<div class="chat_message is-you" data-chat="message"><div class="chat_bubble is-you"><div class="chat_name is-you">YOU · SAMPLE REQUEST</div><p class="chat_text is-you">' + data[0] + '</p></div></div>',
        '<div class="chat_message" data-chat="message"><div class="chat_bubble"><div class="chat_name">ASSISTANT · ILLUSTRATIVE RESPONSE</div><p class="chat_text">' + data[1] + '</p></div></div>',
        '<div class="chat_message is-you" data-chat="message"><div class="chat_bubble is-you"><div class="chat_name is-you">YOU</div><p class="chat_text is-you">' + data[2] + '</p></div></div>',
        '<p class="disclaimer">Conceptual simulation with fictional sample data. No live map, inventory, provider, payment or ordering integration is connected.</p>'
      ].join("");
    };
    renderChat(samples.coffee);
    document.querySelectorAll("[data-demo]").forEach(button => button.addEventListener("click", () => {
      document.querySelectorAll("[data-demo]").forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderChat(samples[button.dataset.demo]);
    }));
  })();
async function displayFilteredEvents() {
  const eventsList = document.getElementById("eventsList");

  // Fetch events from server
  const response = await fetch("content/load.php?type=events");
  const events = (await response.json()) || [];

  const typeFilter = document.getElementById("eventTypeFilter").value;
  const dateFilter = document.getElementById("eventDateFilter").value;
  const monthFilter = document.getElementById("eventMonthFilter").value;
  const today = new Date();

  eventsList.innerHTML = "";

  const filteredEvents = events.filter((event) => {
    const eventDate = new Date(event.date);
    const isUpcoming = eventDate >= today;
    const eventMonth = eventDate.getMonth() + 1; // getMonth() returns 0-11

    return (
      (typeFilter === "all" || event.type === typeFilter) &&
      (dateFilter === "all" ||
        (dateFilter === "upcoming" && isUpcoming) ||
        (dateFilter === "past" && !isUpcoming)) &&
      (monthFilter === "all" || eventMonth === parseInt(monthFilter))
    );
  });

  filteredEvents.forEach((event) => {
    const eventCard = document.createElement("div");
    eventCard.classList.add("event-card");
    eventCard.innerHTML = `
            <div class="event-type">${event.type}</div>
            <div class="event-content">
            <h3 class="event-title">${event.title}</h3>
            <div class="event-datetime">
                <svg class="event-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 002 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM5 8V6h14v2H5zm2 4h10v2H7v-2z"/>
                </svg>
                <span>${new Date(event.date).toLocaleDateString("en-US", {
                  weekday: "long",
                })}</span>
                  <span>${event.date}</span>
            </div>
            
            <div class="datetime-group">
              <svg class="event-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
              </svg>
              <span>${event.startTime} - ${event.endTime}</span>
            </div>

            <div class="event-place">
              <svg class="event-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <p>${event.place}</p>
            </div>
            
            <p class="event-description">${event.description}</p>
            </div>
        `;
    eventsList.appendChild(eventCard);
  });
}

// Add event listeners for all filters
document
  .getElementById("eventTypeFilter")
  .addEventListener("change", displayFilteredEvents);
document
  .getElementById("eventDateFilter")
  .addEventListener("change", displayFilteredEvents);
document
  .getElementById("eventMonthFilter")
  .addEventListener("change", displayFilteredEvents);

// Initial display
displayFilteredEvents();

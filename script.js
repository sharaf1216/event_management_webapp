// Predefined Array of Event Objects
let events = [
    {
        id: 1,
        name: "Tech Nexus Seminar",
        date: "2026-08-15",
        description: "A grand seminar discussing the future of AI and Web 3.0 technologies."
    },
    {
        id: 2,
        name: "DevOps BootCamp",
        date: "2026-02-10", // Past date relative to June 2026
        description: "Hands-on learning session for Docker, Kubernetes, and CI/CD pipelines."
    },
    {
        id: 3,
        name: "UI/UX Design Hackathon",
        date: "2026-07-01",
        description: "Showcase your creativity and design user-friendly digital interfaces."
    }
];

const eventContainer = document.getElementById('event-container');
const eventForm = document.getElementById('event-form');
const errorMsg = document.getElementById('error-message');
const searchBar = document.getElementById('search-bar');


function displayEvents(eventsToDisplay) {
    eventContainer.innerHTML = ''; 

    if (eventsToDisplay.length === 0) {
        eventContainer.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:#888;">No events found.</p>';
        return;
    }

    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    eventsToDisplay.forEach(event => {
        const eventDate = new Date(event.date);
        eventDate.setHours(0, 0, 0, 0);

    
        const isPast = eventDate < today;
        const statusClass = isPast ? 'past' : 'upcoming';

        const card = document.createElement('div');
        card.className = `event-card ${statusClass}`;
        card.innerHTML = `
            <div>
                <h3>${event.name}</h3>
                <p class="event-date">📅 ${event.date}</p>
                <p class="event-desc">${event.description}</p>
            </div>
            <button class="delete-btn" onclick="deleteEvent(${event.id})">Delete Event</button>
        `;
        eventContainer.appendChild(card);
    });
}


function sortEvents() {
    events.sort((a, b) => new Date(a.date) - new Date(b.date));
}


eventForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Page refresh ہونے سے روکیں

    const name = document.getElementById('event-name').value.trim();
    const date = document.getElementById('event-date').value;
    const description = document.getElementById('event-desc').value.trim();


    if (!name || !date || !description) {
        errorMsg.textContent = "⚠️ Warning: All fields are required to add an event!";
        errorMsg.style.display = "block";
        return;
    }

  
    errorMsg.style.display = "none";


    const newEvent = {
        id: Date.now(), 
        date: date,
        description: description
    };

  
    events.push(newEvent);
    sortEvents();
    displayEvents(events);

    eventForm.reset();
});


function deleteEvent(id) {
 
    events = events.filter(event => event.id !== id);

    displayEvents(events);
}

searchBar.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    const filteredEvents = events.filter(event => {
        return event.name.toLowerCase().includes(searchTerm) || 
               event.date.includes(searchTerm);
    });

    displayEvents(filteredEvents);
});

sortEvents();
displayEvents(events);
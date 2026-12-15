const form = document.getElementById("requestForm");
const requestsList = document.getElementById("requestsList");


// GET all requests
async function getRequests() {

    const response = await fetch("/api/requests");

    const requests = await response.json();

    displayRequests(requests);
}


// Display requests on webpage
function displayRequests(requests) {

    requestsList.innerHTML = "";

    requests.forEach(request => {

        const card = document.createElement("div");

        card.className = "request-card";

        card.innerHTML = `
            <h3>${request.category}</h3>

            <p><strong>Student:</strong> ${request.studentName}</p>

            <p><strong>Email:</strong> ${request.email}</p>

            <p>
                <strong>Problem:</strong>
                ${request.description}
            </p>

            <p class="priority">
                Priority: ${request.priority}
            </p>

            <button
                class="edit-btn"
                onclick="editRequest(${request.id})">
                Edit
            </button>

            <button
                class="delete-btn"
                onclick="deleteRequest(${request.id})">
                Delete
            </button>
        `;

        requestsList.appendChild(card);
    });
}


// POST - Submit new request
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const requestData = {

        studentName:
            document.getElementById("studentName").value,

        email:
            document.getElementById("email").value,

        category:
            document.getElementById("category").value,

        description:
            document.getElementById("description").value,

        priority:
            document.getElementById("priority").value
    };


    await fetch("/api/requests", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(requestData)
    });


    form.reset();

    getRequests();
});


// DELETE request
async function deleteRequest(id) {

    await fetch(`/api/requests/${id}`, {

        method: "DELETE"
    });

    getRequests();
}


// PUT - Update request
async function editRequest(id) {

    const studentName =
        prompt("Enter student name:");

    const email =
        prompt("Enter email:");

    const category =
        prompt("Enter category:");

    const description =
        prompt("Enter problem description:");

    const priority =
        prompt("Enter priority (Low/Medium/High):");


    await fetch(`/api/requests/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            studentName,
            email,
            category,
            description,
            priority
        })
    });


    getRequests();
}


// Load requests when page opens
getRequests();

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const filePath = path.join(__dirname, "students.json");

// Function to read student records
function getStudents() {
    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data);
}

// Function to save student records
function saveStudents(students) {
    fs.writeFileSync(filePath, JSON.stringify(students, null, 2));
}

// Create HTTP server
const server = http.createServer((req, res) => {

    // Home page: Display student form
    if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <html>
            <head>
                <title>Student Record Management</title>
            </head>
            <body>
                <h1>Welcome to Student Record Management System</h1>

                <h2>Add Student Details</h2>

                <form action="/add-student" method="POST">
                    <label>Student Name:</label>
                    <input type="text" name="name" required>
                    <br><br>

                    <label>Roll Number:</label>
                    <input type="text" name="roll" required>
                    <br><br>

                    <label>Course:</label>
                    <input type="text" name="course" required>
                    <br><br>

                    <label>Email:</label>
                    <input type="email" name="email" required>
                    <br><br>

                    <button type="submit">Add Student</button>
                </form>

                <br>
                <a href="/students">View All Students</a>
            </body>
            </html>
        `);
    }

    // Receive form data and store it
    else if (req.method === "POST" && req.url === "/add-student") {
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            const formData = new URLSearchParams(body);

            const student = {
                name: formData.get("name"),
                roll: formData.get("roll"),
                course: formData.get("course"),
                email: formData.get("email")
            };

            const students = getStudents();
            students.push(student);

            saveStudents(students);

            res.writeHead(302, { Location: "/students" });
            res.end();
        });
    }

    // Display all student records
    else if (req.method === "GET" && req.url === "/students") {
        const students = getStudents();

        res.writeHead(200, { "Content-Type": "text/html" });

        let html = `
            <html>
            <head>
                <title>Student Records</title>
            </head>
            <body>
                <h1>All Student Records</h1>
        `;

        if (students.length === 0) {
            html += "<p>No student records found.</p>";
        } else {
            students.forEach(student => {
                html += `
                    <div>
                        <p><b>Name:</b> ${student.name}</p>
                        <p><b>Roll Number:</b> ${student.roll}</p>
                        <p><b>Course:</b> ${student.course}</p>
                        <p><b>Email:</b> ${student.email}</p>
                        <hr>
                    </div>
                `;
            });
        }

        html += `
                <a href="/">Go Back</a>
            </body>
            </html>
        `;

        res.end(html);
    }

    // Handle invalid routes
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 - Page Not Found");
    }
});

// Start the server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

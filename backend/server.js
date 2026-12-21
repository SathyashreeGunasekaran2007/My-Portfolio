
const http = require("http");
const pool = require("./db");

const server = http.createServer(async (req, res) => {

    // CORS configuration
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    // Handle preflight requests
    if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
    }

    console.log("Requested URL:", req.url);
    console.log("Request Method:", req.method);

    const pathname = new URL(req.url, "http://localhost:3000").pathname;

    // --------------------------------
    // 1. GET API - Load Projects
    // --------------------------------

    if (pathname === "/api/projects" && req.method === "GET") {

        try {
            const result = await pool.query(
                "SELECT * FROM projects ORDER BY project_id"
            );

            res.writeHead(200, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify(result.rows));

        } catch (err) {
            console.log("Projects API Error:", err.message);

            res.writeHead(500, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                error: "Unable to load projects"
            }));
        }
    }

    // --------------------------------
    // 2. POST API - Save Contact Message
    // --------------------------------

    else if (pathname === "/api/contact" && req.method === "POST") {

        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", async () => {

            try {
                const { name, email, subject, message } = JSON.parse(body);

                // Validate required fields
                if (
                    typeof name !== "string" ||
                    typeof email !== "string" ||
                    typeof message !== "string" ||
                    !name.trim() ||
                    !email.trim() ||
                    !message.trim()
                ) {
                    res.writeHead(400, {
                        "Content-Type": "application/json"
                    });

                    res.end(JSON.stringify({
                        message: "Please enter your name, email and message."
                    }));

                    return;
                }

                // Insert contact details into PostgreSQL
                await pool.query(
                    `INSERT INTO contact_messages
                    (name, email, subject, message)
                    VALUES ($1, $2, $3, $4)`,
                    [
                        name.trim(),
                        email.trim(),
                        typeof subject === "string" ? subject.trim() || null : null,
                        message.trim()
                    ]
                );

                res.writeHead(201, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "Your message has been sent successfully!"
                }));

                console.log("Contact message saved successfully!");

            } catch (err) {
                console.log("Contact API Error:", err.message);

                res.writeHead(500, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "Unable to save your message."
                }));
            }
        });
    }

    // --------------------------------
    // 3. Handle Unknown Routes
    // --------------------------------

    else {
        res.writeHead(404, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "API route not found"
        }));
    }

});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

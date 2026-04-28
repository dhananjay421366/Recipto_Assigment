// Generate ramdom users for testing purpose
import fs from "fs";

const users = [];

for (let i = 1; i <= 5000; i++) {
  users.push({
    name: `User${i}`,
    email: `user${i}@example.com`,
    age: Math.floor(Math.random() * 50) + 18
  });
}

fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

console.log(" 5000 users generated in users.json");
require("dotenv").config();
const bcrypt = require("bcrypt");
const { User } = require("./models");

async function createAdmin() {
  try {
    const hashedPassword = await bcrypt.hash("admin123", 10); // mot de passe crypté

    const admin = await User.create({
      nom: "Admin",
      email: "admin@example.com",
      mot_de_passe: hashedPassword,
      role: "admin",
    });

    console.log("✅ Admin créé avec succès :", admin.email);
  } catch (err) {
    console.error("❌ Erreur :", err);
  }
}

createAdmin();

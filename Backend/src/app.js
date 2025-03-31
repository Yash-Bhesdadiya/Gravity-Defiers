import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/authRoutes.js";
import passwordResetRoutes from "./routes/passwordResetRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import aboutRoutes from "./routes/aboutRoutes.js";
import footerRoutes from "./routes/footerRoutes.js"



 

dotenv.config();

const app = express();

app.use(cors({origin :["http://localhost:5173", "http://localhost:5174"] ,credentials:true}));

app.use(cookieParser());

app.use(bodyParser.json());

app.get('/', (req,res)=> res.send("api working"))
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);

app.use("/password-reset", passwordResetRoutes);
app.use("/contacts", contactRoutes );
app.use("/about", aboutRoutes);
app.use("/footer",footerRoutes);




const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Handle process exit to release the port
process.on("SIGINT", () => {
  console.log("Shutting down server...");
  server.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});
 
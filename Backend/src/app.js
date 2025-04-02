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
import footerRoutes from "./routes/footerRoutes.js";
import pickupCityRoutes from "./routes/pickupCityRoutes.js";  // Import Pickup City Routes
import difficultyRoutes from "./routes/difficultyRoutes.js";  // Import Difficulty Routes
import transportationRoutes from "./routes/transportationRoutes.js";  // Import Transportation Routes
import tourPickupPriceRoutes from './routes/tourPickupPriceRoutes.js';
import tourAvailabilityRoutes from './routes/tourAvailabilityRoutes.js';  // Import the new routes
import tourRoutes from './routes/tourRoutes.js';  // Import the new routes
import bookingRoutes from "./routes/bookingRoutes.js";
 






 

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
app.use("/api/pickup-cities", pickupCityRoutes);
app.use("/api/difficulty", difficultyRoutes); // Use Difficulty Routes
app.use("/api/transportation", transportationRoutes); // Use Transportation Routes
app.use('/api/tourPickupPrice', tourPickupPriceRoutes);  // Define the route for TourPickupPrice
app.use('/api/tourAvailability', tourAvailabilityRoutes);  // Define the route for TourAvailability
app.use('/api/tours', tourRoutes);  // Define the route for Tours
app.use("/api", bookingRoutes);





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
 
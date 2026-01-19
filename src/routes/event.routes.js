import express from "express";
import {
  getAllEvents,
  getEventById,
  registerForEvent,
  cancelRegistration
} from "../controllers/event.controller.js";

const router = express.Router();

router.get("/events", getAllEvents);
router.get("/events/:id", getEventById);
router.post("/register", registerForEvent);
router.delete("/register/:id", cancelRegistration);

export default router;

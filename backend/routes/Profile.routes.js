import express from "express";

import multer from "multer";

import {
  saveProfile,
  getProfile,
} from "../controllers/Profile.controller.js";

const router = express.Router();



// MULTER STORAGE
const storage = multer.diskStorage({

  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {
    cb(
      null,
      Date.now() + "-" + file.originalname
    );
  },

});

const upload = multer({
  storage: storage,
});



// ROUTES
router.post(
  "/save",
  upload.single("profilePhoto"),
  saveProfile
);

router.get("/", getProfile);

export default router;
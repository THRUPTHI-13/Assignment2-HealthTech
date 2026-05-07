const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const authorizeRole = require("../middleware/roleMiddleware");

const {
    create,
    doctorPrescriptions,
    patientPrescriptions,
    update,
} = require("../controllers/prescriptionController");

router.post(
    "/",
    verifyToken,
    authorizeRole("doctor"),
    create
);

router.put(
    "/:id",
    verifyToken,
    authorizeRole("doctor"),
    update
);

router.get(
    "/doctor",
    verifyToken,
    authorizeRole("doctor"),
    doctorPrescriptions
);

router.get(
    "/patient",
    verifyToken,
    authorizeRole("patient"),
    patientPrescriptions
);

module.exports = router;
const {
    createPrescription,
    getDoctorPrescriptions,
    getPatientPrescriptions,
    updatePrescription,
} = require("../models/prescriptionModel");

const create = (req, res) => {

    const data = {
        doctor_id: req.user.id,
        patient_id: req.body.patient_id,
        diagnosis: req.body.diagnosis,
        medicines: req.body.medicines,
        dosage: req.body.dosage,
        notes: req.body.notes,
    };

    createPrescription(data, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(201).json({
            message: "Prescription created"
        });
    });
};

const doctorPrescriptions = (req, res) => {

    getDoctorPrescriptions(req.user.id, (err, rows) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(rows);
    });
};

const patientPrescriptions = (req, res) => {

    getPatientPrescriptions(req.user.id, (err, rows) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(rows);
    });
};

const update = (req, res) => {

    updatePrescription(req.params.id, req.body, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Prescription updated"
        });
    });
};

module.exports = {
    create,
    doctorPrescriptions,
    patientPrescriptions,
    update,
};
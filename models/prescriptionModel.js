const db = require("./db");

const createPrescription = (data, callback) => {

    const sql = `
    INSERT INTO prescriptions
    (doctor_id, patient_id, diagnosis, medicines, dosage, notes)
    VALUES(?,?,?,?,?,?)
    `;

    db.run(
        sql,
        [
            data.doctor_id,
            data.patient_id,
            data.diagnosis,
            data.medicines,
            data.dosage,
            data.notes
        ],
        callback
    );
};

const getDoctorPrescriptions = (doctor_id, callback) => {

    const sql =
        "SELECT * FROM prescriptions WHERE doctor_id=?";

    db.all(sql, [doctor_id], callback);
};

const getPatientPrescriptions = (patient_id, callback) => {

    const sql =
        "SELECT * FROM prescriptions WHERE patient_id=?";

    db.all(sql, [patient_id], callback);
};

const updatePrescription = (id, data, callback) => {

    const sql = `
    UPDATE prescriptions
    SET diagnosis=?, medicines=?, dosage=?, notes=?
    WHERE id=?
    `;

    db.run(
        sql,
        [
            data.diagnosis,
            data.medicines,
            data.dosage,
            data.notes,
            id
        ],
        callback
    );
};

module.exports = {
    createPrescription,
    getDoctorPrescriptions,
    getPatientPrescriptions,
    updatePrescription
};
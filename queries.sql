SELECT *
FROM users;
SELECT *
FROM prescriptions;
INSERT INTO prescriptions (
        doctor_id,
        patient_id,
        diagnosis,
        medicines,
        dosage,
        notes
    )
VALUES (1, 1, 'Cold', 'Tablet', '2 times', 'Rest');
UPDATE prescriptions
SET diagnosis = 'Updated Fever'
WHERE id = 1;
DELETE FROM prescriptions
WHERE id = 100;
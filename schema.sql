CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    password TEXT,
    role VARCHAR(50)
);
CREATE TABLE prescriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    doctor_id INTEGER,
    patient_id INTEGER,
    diagnosis TEXT,
    medicines TEXT,
    dosage TEXT,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (doctor_id) REFERENCES users(id),
    FOREIGN KEY (patient_id) REFERENCES users(id)
);
INSERT INTO prescriptions (
        doctor_id,
        patient_id,
        diagnosis,
        medicines,
        dosage,
        notes
    )
VALUES (
        2,
        1,
        'Fever',
        'Paracetamol',
        '2 times daily',
        'Drink water'
    );
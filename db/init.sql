CREATE TABLE IF NOT EXISTS employees (
    employee_id INT GENERATED ALWAYS AS IDENTITY UNIQUE,
    employee_name VARCHAR NOT NULL
);

INSERT INTO employees (employee_name) VALUES
    ('Sakke Siivooja'),
    ('Sari Siistijä'),
    ('Pertti Puunaaja'),
    ('Heikki Harjaaja')
;

CREATE TYPE STATUS AS ENUM ('pending', 'complete', 'cancelled');

CREATE TABLE IF NOT EXISTS jobs (
    job_id INT GENERATED ALWAYS AS IDENTITY,
    job_start TIMESTAMPTZ NOT NULL,
    job_end TIMESTAMPTZ NOT NULL,
    x_coord INT NOT NULL,
    y_coord INT NOT NULL,
    assigned_employee INT REFERENCES employees (employee_id) ON DELETE SET NULL,
    job_status STATUS NOT NULL DEFAULT 'pending'
);

INSERT INTO jobs (job_start, job_end, x_coord, y_coord) VALUES
    ('2026-12-01 08:00:00+02', '2026-12-01 10:00:00+02', 0, 0),
    ('2026-12-01 09:00:00+02', '2026-12-01 11:00:00+02', 20, 15),
    ('2026-12-01 13:00:00+02', '2026-12-01 14:00:00+02', 30, 80),
    ('2026-12-01 15:00:00+02', '2026-12-01 16:00:00+02', 35, 85),
    ('2026-12-01 13:00:00+02', '2026-12-01 14:00:00+02', 20, 20),
    ('2026-12-01 15:00:00+02', '2026-12-01 16:00:00+02', 50, 50),
    ('2026-12-01 12:00:00+02', '2026-12-01 13:00:00+02', 40, 40),
    ('2026-12-01 13:00:00+02', '2026-12-01 16:00:00+02', 30, 30),
    ('2026-12-01 16:00:00+02', '2026-12-01 18:00:00+02', 10, 10),
    ('2026-12-01 17:00:00+02', '2026-12-01 18:00:00+02', 90, 90),
    ('2026-12-01 17:00:00+02', '2026-12-01 18:00:00+02', 75, 30)
;

CREATE TABLE IF NOT EXISTS auth (
    username VARCHAR UNIQUE,
    hash VARCHAR
);
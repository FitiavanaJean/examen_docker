-- Création des tables de référence
CREATE TABLE car_names (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE fuel_types (
    id SERIAL PRIMARY KEY,
    type VARCHAR(20) UNIQUE NOT NULL
);

CREATE TABLE seller_types (
    id SERIAL PRIMARY KEY,
    type VARCHAR(20) UNIQUE NOT NULL
);

CREATE TABLE transmissions (
    id SERIAL PRIMARY KEY,
    type VARCHAR(20) UNIQUE NOT NULL
);

INSERT INTO car_names (name) VALUES 
('ritz'), ('sx4'), ('ciaz'), ('wagon r'), ('swift'), ('vitara brezza'), 
('s cross'), ('alto 800'), ('ertiga'), ('dzire'), ('alto k10'), ('ignis'), 
('baleno'), ('800'), ('omni'), ('fortuner'), ('innova'), ('corolla altis'), 
('etios cross'), ('etios g'), ('etios liva'), ('corolla'), ('camry'), 
('land cruiser'), ('Royal Enfield Thunder 500'), ('UM Renegade Mojave'), 
('KTM RC200'), ('Bajaj Dominar 400'), ('Royal Enfield Classic 350'), 
('KTM RC390'), ('Hyosung GT250R'), ('Royal Enfield Thunder 350'), 
('KTM 390 Duke'), ('Mahindra Mojo XT300'), ('Royal Enfield Classic 500'), 
('Bajaj Avenger 220'), ('Bajaj Avenger 150'), ('Honda CB Hornet 160R'), 
('Yamaha FZ S V 2.0'), ('Yamaha FZ 16'), ('Bajaj Avenger 220 dtsi'), 
('Bajaj Avenger 150 street'), ('Bajaj Pulsar NS 200'), ('TVS Apache RTR 160'), 
('Hero Extreme'), ('Bajaj Pulsar 220 F'), ('TVS Apache RTR 180'), 
('Hero Passion X pro'), ('Yamaha Fazer'), ('Honda Activa 4G'), ('TVS Sport'), 
('Honda Dream Yuga'), ('Bajaj Avenger Street 220'), ('Hero Splender iSmart'), 
('Activa 3g'), ('Hero Passion Pro'), ('Honda CB Trigger'), ('Yamaha FZ S'), 
('Bajaj Pulsar 135 LS'), ('Activa 4g'), ('Honda CB Unicorn'), 
('Hero Honda CBZ extreme'), ('Honda Karizma'), ('Honda Activa 125'), 
('TVS Jupyter'), ('Hero Honda Passion Pro'), ('Hero Splender Plus'), 
('Honda CB Shine'), ('Bajaj Discover 100'), ('Bajaj Pulsar 150'), 
('Suzuki Access 125'), ('TVS Wego'), ('Honda CB twister'), ('Hero Glamour'), 
('Hero Super Splendor'), ('Bajaj Discover 125'), ('Hero Hunk'), 
('Hero Ignitor Disc'), ('Hero CBZ Xtreme'), ('Bajaj ct 100'), 
('i20'), ('grand i10'), ('i10'), ('eon'), ('xcent'), ('elantra'), ('creta'), 
('verna'), ('city'), ('brio'), ('amaze'), ('jazz');

INSERT INTO fuel_types (type) VALUES 
('Petrol'), ('Diesel'), ('CNG');

INSERT INTO seller_types (type) VALUES 
('Dealer'), ('Individual');

INSERT INTO transmissions (type) VALUES 
('Manual'), ('Automatic');
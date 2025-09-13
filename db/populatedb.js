const { Client } = require('pg');

const SQL = `
CREATE TABLE IF NOT EXISTS developer (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(100) NOT NULL,
    founded DATE,
    headquarters VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS games (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    title VARCHAR(100) NOT NULL,
    release_date DATE,
    description TEXT,
    developer_id INT REFERENCES developer(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS genres (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS game_genres (
    game_id INT REFERENCES games(id) ON DELETE CASCADE,
    genre_id INT REFERENCES genres(id) ON DELETE CASCADE,
    PRIMARY KEY (game_id, genre_id)
);

INSERT INTO developer (name, founded, headquarters) VALUES 
('Nintendo', '1889-09-23', 'Kyoto, Japan'),
('Cd Projekt Red', '2002-05-01', 'Warsaw, Poland'),
('Rockstar Games', '1998-12-01', 'New York, USA')
ON CONFLICT (name) DO NOTHING;

INSERT INTO genres (name) VALUES 
('Action'),
('Adventure'),
('RPG'),
('Strategy'),
('Simulation'),
('Platformer'),
('Puzzle'),
('Shooter')
ON CONFLICT (name) DO NOTHING;

INSERT INTO games (title, release_date, description, developer_id) VALUES 
('The Legend of Zelda: Breath of the Wild', '2017-03-03', 'An open-world adventure game set in the land of Hyrule.', (SELECT id FROM developer WHERE name='Nintendo')),
('Cyberpunk 2077', '2020-12-10', 'A futuristic RPG set in the dystopian Night City.', (SELECT id FROM developer WHERE name='Cd Projekt Red')),
('Red Dead Redemption 2', '2018-10-26', 'An epic tale of life in America\'s unforgiving heartland.', (SELECT id FROM developer WHERE name='Rockstar Games')),
('Super Mario Odyssey', '2017-10-27', 'A 3D platformer featuring Mario\'s globe-trotting adventure.', (SELECT id FROM developer WHERE name='Nintendo'))
ON CONFLICT (title) DO NOTHING;

INSERT INTO game_genres (game_id, genre_id) VALUES 
((SELECT id FROM games WHERE title='The Legend of Zelda: Breath of the Wild'), (SELECT id FROM genres WHERE name='Action')),
((SELECT id FROM games WHERE title='The Legend of Zelda: Breath of the Wild'), (SELECT id FROM genres WHERE name='Adventure')),
((SELECT id FROM games WHERE title='Cyberpunk 2077'), (SELECT id FROM genres WHERE name='RPG')),
((SELECT id FROM games WHERE title='Red Dead Redemption 2'), (SELECT id FROM genres WHERE name='Action')),
((SELECT id FROM games WHERE title='Red Dead Redemption 2'), (SELECT id FROM genres WHERE name='Adventure')),
((SELECT id FROM games WHERE title='Super Mario Odyssey'), (SELECT id FROM genres WHERE name='Platformer'))
ON CONFLICT DO NOTHING;
`;

async function populateDB() {
    console.log("Starting database population...");
    const client = new Client({
        host: process.env.HOST,
        user: process.env.USER,
        password: process.env.PASSWORD,
        database: process.env.DATABASE,
        port: process.env.PORT
    });
    try {
        await client.connect();
        console.log("Connected to the database.");
        await client.query(SQL);
        console.log("Database populated successfully.");
    } catch (err) {
        console.error("Error populating the database:", err);
    } finally {
        await client.end();
        console.log("Database connection closed.");
    }
}

populateDB();
import db from "./database";

const seedData = [
  {
    id: 1,
    type: "ambulance",
    title: "City Emergency Ambulance",
    description:
      "24/7 emergency ambulance service with advanced life support equipment",
    location: "Downtown Medical Center, 123 Main St",
    image:
      "https://images.unsplash.com/photo-1587745416684-47953f16f02f?w=400&h=300&fit=crop",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    type: "doctor",
    title: "Dr. Sarah Johnson - Cardiologist",
    description: "Specialist in heart diseases and emergency cardiac care",
    location: "Heart Care Clinic, 456 Oak Avenue",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    type: "ambulance",
    title: "Rapid Response Ambulance",
    description: "Fast response ambulance service covering metro area",
    location: "North District Hospital, 789 Pine Road",
    image:
      "https://images.unsplash.com/photo-1613068687893-5e85b4638b56?w=400&h=300&fit=crop",
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    type: "doctor",
    title: "Dr. Michael Chen - Emergency Physician",
    description: "ER specialist with 15+ years experience in trauma care",
    location: "Central Emergency Hospital, 321 Elm Street",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=300&fit=crop",
    createdAt: new Date().toISOString(),
  },
  {
    id: 5,
    type: "ambulance",
    title: "Life Support Ambulance Service",
    description: "Critical care ambulance with ICU facilities",
    location: "West Medical Complex, 654 Maple Drive",
    image: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: 6,
    type: "doctor",
    title: "Dr. Emily Rodriguez - Trauma Surgeon",
    description: "Expert trauma surgeon available for emergency cases",
    location: "Trauma Center, 987 Cedar Lane",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=300&fit=crop",
    createdAt: new Date().toISOString(),
  },
  {
    id: 7,
    type: "ambulance",
    title: "Metro Medical Ambulance",
    description:
      "Providing city-wide ambulance coverage with GPS tracking and trained paramedics",
    location: "Metro Health Center, 222 River Street",
    image:
      "https://images.unsplash.com/photo-1624300629298-3d8a49cb3f71?w=400&h=300&fit=crop",
    createdAt: new Date().toISOString(),
  },
  {
    id: 8,
    type: "doctor",
    title: "Dr. Priya Kapoor - Pediatrician",
    description: "Specialist in children’s health and emergency pediatric care",
    location: "Children’s Wellness Clinic, 145 Birch Avenue",
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=300&fit=crop",
    createdAt: new Date().toISOString(),
  },
  {
    id: 9,
    type: "ambulance",
    title: "Rural Emergency Response Ambulance",
    description:
      "Dedicated rural ambulance service ensuring quick medical aid in remote areas",
    location: "Rural Health Unit, 908 Valley Road",
    image:
      "https://images.unsplash.com/photo-1622278647420-3e4f5ff2c22f?w=400&h=300&fit=crop",
    createdAt: new Date().toISOString(),
  },
  {
    id: 10,
    type: "doctor",
    title: "Dr. Alex Thompson - Neurologist",
    description:
      "Brain and nervous system specialist with experience in critical neuro emergencies",
    location: "Neuro Care Institute, 777 Willow Lane",
    image:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=300&fit=crop",
    createdAt: new Date().toISOString(),
  },
];

// ensure the table has a createdAt column
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      location TEXT,
      image TEXT,
      type TEXT,
      createdAt TEXT
    )
  `);

  const insert = db.prepare(`
    INSERT INTO records (id, title, description, location, image, type, createdAt)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  seedData.forEach((record) => {
    insert.run(
      record.id,
      record.title,
      record.description,
      record.location,
      record.image,
      record.type,
      record.createdAt
    );
  });

  insert.finalize();

  console.log("Seed data inserted successfully!");
});

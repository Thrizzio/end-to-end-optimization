const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// BROKEN ENDPOINT: N+1 Query, No Pagination, Over-fetching, No Compression
app.get('/api/missions', async (req, res) => {
  console.log('--- GET /api/missions called ---');
  let queryCount = 0;

  try {
    // 1st Query: Fetch all missions
    const missions = await prisma.mission.findMany();
    queryCount++;

    const detailedMissions = [];

    // N+1 Problem: For each mission, we do multiple queries manually
    const missions = await prisma.mission.findMany({
    select: { id: true, name: true, rocket: true }
  });
  res.json(missions);

    console.log(`Executed ${queryCount} database queries for this request.`);
    
    // We send ALL 200 items in one response
    res.json(detailedMissions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch missions' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

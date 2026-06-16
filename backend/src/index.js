const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(compression());
app.use(express.json());

// BROKEN ENDPOINT: N+1 Query, No Pagination, Over-fetching, No Compression
app.get('/api/missions', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    prisma.mission.findMany({ skip, take: limit }),
    prisma.mission.count()
  ]);
  res.json({ data, meta: { total, page, totalPages: Math.ceil(total / limit) } });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

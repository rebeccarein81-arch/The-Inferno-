import express from "express";
import jwt from "jsonwebtoken";

const app = express();
app.use(express.json());

// This part checks if you are a Leader before showing data
const requireRole = (roles: string[]) => (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.sendStatus(401);
  const payload: any = jwt.verify(token, process.env.JWT_SECRET || 'secret');
  if (!roles.includes(payload.role)) return res.sendStatus(403);
  req.user = payload;
  next();
};

app.get("/api/stats", (req, res) => {
  res.json({ respect: 50000, chain: 10 });
});

app.listen(3001, () => console.log("Black Inferno API running on port 3001"));
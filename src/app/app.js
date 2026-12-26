import express from 'express'
import cookieparser from 'cookie-parser'
import authroutes from '../router/auth.routes.js'
const app=express()
app.get("/", (req, res) => {
  res.json({ message: "Authentication API is running" });
});
app.use(express.json())
app.use(cookieparser())
app.use('/api/auth',authroutes)

export default app
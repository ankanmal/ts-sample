import express, { type Application, type Request, type Response } from "express";
import { dbConnect } from "./config/dbConnect.ts";
import todoRouter from "./route/todoRoute.ts";

const app: Application = express();
const PORT: number = 9000;

app.get("/", (req: Request, res: Response): void => {
  res.send("Express + TypeScript Server Running!");
});

app.use(express.json())
dbConnect()

app.use('/',todoRouter)

app.listen(PORT, ()=> {
console.log("Server Started")
  console.log(`Server Running on Port:${PORT}`)
});



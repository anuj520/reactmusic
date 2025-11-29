import express from "express";
import { router } from "./Router/auth-router.js"; 
import {  connectdbs  } from "./dbs/sbs.js";
import cors from "cors"
import { middleerror } from "./middleware/error-middleware.js";
import {Contectrouter} from "./Router/contect-router.js"
import{serviceRouter} from "./Router/servies.router.js"
import { adminRouter } from "./Router/admin-router.js";

import path from "path"
import { fileURLToPath } from "url";

//Resloving dirnamem of Es model
const __filename = fileURLToPath(import.meta.url)
const _dirname = path.dirname(__filename)

const app = express();
///use the my-vite-app





const corsOption = {
origin : ["http://localhost:5173","https://mern-stack-app.onrender.com"],
methods : "GET , POST , PUT, ,DELETE , PATCH , HEAD",
credentials: true
}

app.use(cors (corsOption))

app.use(express.json())

app.use("/api/auth", router);
app.use("/api/from", Contectrouter);
app.use("/api/data", serviceRouter);

//admin route
app.use("/api/admin", adminRouter)

app.use(express.static(path.join(_dirname,'/my-vite-app/dist')))

// Render client to any path

app.use('*',(req,res)=>
  res.sendFile(path.join(_dirname,"/my-vite-app/dist/index.html"))
)

app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome Anuj Negi for backend developer</h1>");
});
//connection cheek kerna se phala hum error check ker reha ha
app.use(middleerror)
const PORT = 5000;
connectdbs().then(()=>{
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);

});
})

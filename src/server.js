import app from "./app/app.js"
import {connectDb} from './config/db.js'

connectDb()
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});

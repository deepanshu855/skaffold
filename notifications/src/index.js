import express from "express";
import axios from "axios";
import morgan from "morgan";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(morgan("dev"));
app.use(express.json());

app.get("/api/notification", async (req, res) => {
  const response = await axios.get("http://core-service");
  res.json({ message: "This is the notification from notifications", coreMessage: response.data.message });
});

app.listen(PORT, () => {
  console.log(`Notification service is running on port ${PORT}`);
});
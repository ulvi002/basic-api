const express = require("express");
require("dotenv").config();

const app = express();


app.use(express.json());


const authRoutes = require("./src/routes/auth.r");
const userRoutes = require("./src/routes/user.r");
const productRoutes = require("./src/routes/product.r");

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/products", productRoutes);


app.get("/", (req, res) => {
  res.send("API is running");
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

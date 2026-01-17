const express = require("express");
const bodyParser = require("body-parser");
const authorizeRoles = require("./roleMiddleware.js");
const cors = require("cors");
const app = express();
app.use(express.json());
const { open } = require("sqlite");
const sqlite3 = require("sqlite3");
const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { type } = require("os");
const dbPath = path.resolve(__dirname, "..", "usersData.db");
const PORT = process.env.PORT || 5000;
let db = null;
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:3000",
  })
);
const initializeDBAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });
    app.listen(PORT, () => {
      console.log(`server started listening at PORT:${PORT}`);
    });
    db.run("PRAGMA foreign_keys = ON;", (err) => {
      if (err) console.error("Failed to enable foreign keys", err);
    });
  } catch (error) {
    console.log(error.message);
  }
};
initializeDBAndServer();

// Middleware Function

const authenticateToken = (request, response, next) => {
  let jwtToken;
  const authHeader = request.headers["authorization"];
  if (authHeader !== undefined) {
    jwtToken = authHeader.split(" ")[1];
  }
  if (jwtToken === undefined) {
    response.status(401);
    response.send({ message: "Invalid JWT Token" });
  } else {
    jwt.verify(jwtToken, "MY_SECRET_TOKEN", async (error, payload) => {
      if (error) {
        response.status(401);
        response.send({ message: "Invalid JWT Token" });
      } else {
        request.name = payload.name;
        request.role = payload.role;
        request.id = payload.id;
        next();
      }
    });
  }
};

// Register User API

app.post("/register", async (request, response) => {
  const { name, email, password, address, role } = request.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const selectUserQuery = `SELECT * FROM Users WHERE name = '${name}'`;
  const dbUser = await db.get(selectUserQuery);
  if (dbUser === undefined) {
    const createUserQuery = `
      INSERT INTO 
        Users (name, email, password, address, role) 
      VALUES 
        (
          '${name}',
          '${email}',
          '${hashedPassword}', 
          '${address}',
          '${role}'
        )`;
    const dbResponse = await db.run(createUserQuery);
    const newUserId = dbResponse.lastID;
    response.status = 200;
    response.send({ message: `Created new user with ID:${newUserId}` });
  } else {
    response.status = 400;
    response.send({ message: "User already exists" });
  }
});

// Login User API

app.post("/login", async (request, response) => {
  const { name, password } = request.body;
  const selectUserQuery = `SELECT * FROM Users WHERE name = '${name}'`;
  const dbUser = await db.get(selectUserQuery);
  if (dbUser === undefined) {
    response.status(400);
    response.send({ message: "Invalid User" });
  } else {
    const isPasswordMatched = await bcrypt.compare(password, dbUser.password);
    if (isPasswordMatched === true) {
      const payload = { name: name, role: dbUser.role, id: dbUser.lastID };
      const jwtToken = jwt.sign(payload, "MY_SECRET_TOKEN", {
        expiresIn: "1h",
      });
      response.status(200);
      response.send({ jwtToken, message: "Logged In Successfully" });
    } else {
      response.status(400);
      response.send({ message: "Invalid Password" });
    }
  }
});

// CHANGE PASSWORD API

app.post(
  "/changePassword",
  authenticateToken,
  authorizeRoles("Admin", "User", "Owner"),
  async (request, response) => {
    const { oldPassword, newPassword } = request.body;
    const selectUserQuery = `SELECT * FROM Users`;
    const dbUser = await db.get(selectUserQuery);
    console.log(dbUser);
    if (dbUser === undefined) {
      response.status(400);
      response.send({ message: "User not found" });
    } else {
      const isPasswordMatched = await bcrypt.compare(
        oldPassword,
        dbUser.password
      );
      if (isPasswordMatched === true) {
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        const updatePasswordQuery = `
              UPDATE 
                Users
              SET password = '${hashedPassword}'
              WHERE 
                Users.id = '${dbUser.id}'`;
        await db.run(updatePasswordQuery);
        response.status(200);
        response.send({ message: "Changed Password Successfully" });
      } else {
        response.status(400);
        response.send({ message: "Invalid Old Password" });
      }
    }
  }
);

// ADD NEW USER API

app.post(
  "/addUser",
  authenticateToken,
  authorizeRoles("Admin"),
  async (request, response) => {
    const { name, email, password, address, role } = request.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const selectUserQuery = `SELECT * FROM Users WHERE name = '${name}'`;
    const dbUser = await db.get(selectUserQuery);
    if (dbUser === undefined) {
      const createUserQuery = `
      INSERT INTO 
        Users (name, email, password, address, role) 
      VALUES 
        (
          '${name}',
          '${email}',
          '${hashedPassword}', 
          '${address}',
          '${role}'
        )`;
      const dbResponse = await db.run(createUserQuery);
      const newUserId = dbResponse.lastID;
      response.status = 200;
      response.send({ message: `Added new user with ID:${newUserId}` });
    } else {
      response.status = 400;
      response.send({ message: "User already exists" });
    }
  }
);

// ADD NEW STORE API

app.post(
  "/newStore",
  authenticateToken,
  authorizeRoles("Admin"),
  async (request, response) => {
    const { name, email, address } = request.body;
    const addStoreQuery = `
        INSERT INTO Stores (name, email, address)
        VALUES ('${name}', '${email}', '${address}')`;
    const addStore = await db.run(addStoreQuery);
    const newStoreId = addStore.lastID;
    response.send({ message: `Created new store with ID:${newStoreId}` });
  }
);

// TOTAL NO. OF USERS

app.get(
  "/usersCount",
  authenticateToken,
  authorizeRoles("Admin"),
  async (request, response) => {
    const getCountQuery = `
        SELECT
          COUNT(*) AS totalUsers
        FROM 
        Users`;
    const result = await db.all(getCountQuery);
    response.send(result);
  }
);

// TOTAL NO. OF Stores

app.get(
  "/storesCount",
  authenticateToken,
  authorizeRoles("Admin"),
  async (request, response) => {
    const getCountQuery = `
        SELECT
         COUNT(name) As storesCount
        FROM 
        Stores`;
    const result = await db.all(getCountQuery);
    response.send(result);
  }
);

// TOTAL NO. OF Ratings

app.get(
  "/ratingsCount",
  authenticateToken,
  authorizeRoles("Admin"),
  async (request, response) => {
    const getCountQuery = `
        SELECT
         COUNT(*) As ratingsCount
        FROM 
        Ratings`;
    const result = await db.all(getCountQuery);
    response.send(result);
  }
);

app.get(
  "/stores",
  authenticateToken,
  authorizeRoles("Admin", "User", "Owner"),
  async (request, response) => {
    const storeListQuery = `
        SELECT
          *
        FROM
         Stores`;
    const getStoreList = await db.all(storeListQuery);
    response.send(getStoreList);
  }
);

app.get(
  "/ratingsData",
  authenticateToken,
  authorizeRoles("Owner"),
  async (request, response) => {
    const getRatingsQuery = `
        SELECT
          Users.name AS userName, Stores.name AS storeName, 
          Ratings.rating AS rating, AVG(rating) AS averageRating, Ratings.createdAt
        FROM
           (Ratings INNER JOIN Users 
        ON Ratings.userId = Users.id) AS T
        INNER JOIN Stores ON T.storeId = Stores.id
        GROUP BY 
        storeName`;
    const rating = await db.all(getRatingsQuery);
    response.send(rating);
  }
);

app.get(
  "/adminData",
  authenticateToken,
  authorizeRoles("Admin"),
  async (request, response) => {
    const getusersList = `
        SELECT
          name, email, address, role
        FROM
          Users`;
    const result = await db.all(getusersList);
    response.send(result);
  }
);

module.exports = app;

const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const path = require("path");
const Listing = require("./models/listing");

const app = express();
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// MongoDB Connection
main()
  .then(() => console.log("✅ Connected to DB"))
  .catch((err) => console.error("❌ DB Error:", err));

async function main() {
  await mongoose.connect(MONGO_URL);
}

// Middleware Setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// 🌐 Root Route
app.get("/", (req, res) => {
  res.send("🌍 Wanderlust Home");
});

// 📃 INDEX Route - List all listings
app.get("/listings", async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
});

// ➕ NEW Route - Form to create listing
app.get("/listings/new", (req, res) => {
  res.render("listings/new.ejs");
});

// ✅ CREATE Route - Add listing to DB
app.post("/listings", async (req, res) => {
  try {
    console.log("📥 REQ.BODY =", req.body);

    const data = req.body.listing;

    const newListing = new Listing({
      title: data.title,
      description: data.description,
      price: data.price,
      location: data.location,
      country: data.country,
      image: {
        url: data.image,
        filename: "listingimage", // placeholder
      },
    });

    await newListing.save();
    console.log("✅ New listing saved:", newListing);
    res.redirect(`/listings/${newListing._id}`);
  } catch (err) {
    console.error("❌ Error while creating listing:", err);
    res.status(500).send("Error creating listing");
  }
});

// 🔍 SHOW Route - Single listing
app.get("/listings/:id", async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/show.ejs", { listing });
});

// 📝 EDIT Route - Form to edit listing
app.get("/listings/:id/edit", async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/edit.ejs", { listing });
});

// 🔄 UPDATE Route - Apply edit
app.put("/listings/:id", async (req, res) => {
  const { id } = req.params;
  const data = req.body.listing;

  await Listing.findByIdAndUpdate(id, {
    ...data,
    image: {
      url: data.image,
      filename: "listingimage", // optional
    },
  });

  res.redirect(`/listings/${id}`);
});

// ❌ DELETE Route - Remove listing
app.delete("/listings/:id", async (req, res) => {
  const { id } = req.params;
  const deletedListing = await Listing.findByIdAndDelete(id);
  console.log("🗑️ Deleted:", deletedListing);
  res.redirect("/listings");
});

// 🚀 Server Start
app.listen(8080, () => {
  console.log("✅ Server running on http://localhost:8080");
});






// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const Listing = require("./models/listing.js");
// const path = require("path");
// // const methodOverride = require("method-override");
// const methodOverride = require("method-override");


// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// main()
//   .then(() => {
//     console.log("connected to DB");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// async function main() {
//   await mongoose.connect(MONGO_URL);
// }

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));
// app.use(express.urlencoded({ extended: true }));
// app.use(methodOverride("_method"));

// app.get("/", (req, res) => {
//   res.send("Hi, I am root");
// });

// //Index Route
// app.get("/listings", async (req, res) => {
//   const allListings = await Listing.find({});
//   res.render("listings/index.ejs", { allListings });
// });

// //New Route
// app.get("/listings/new", (req, res) => {
//   res.render("listings/new.ejs");
// });

// //Show Route
// app.get("/listings/:id", async (req, res) => {
//   let { id } = req.params;
//   const listing = await Listing.findById(id);
//   res.render("listings/show.ejs", { listing });
// });

// //Create Route
// app.post("/listings", async (req, res) => {
//   const newListing = new Listing(req.body.listing);
//   await newListing.save();
//   res.redirect("/listings");
// });

// //Edit Route
// app.get("/listings/:id/edit", async (req, res) => {
//   let { id } = req.params;
//   const listing = await Listing.findById(id);
//   res.render("listings/edit.ejs", { listing });
// });

// //Update Route
// app.put("/listings/:id", async (req, res) => {
//   let { id } = req.params;
//   await Listing.findByIdAndUpdate(id, { ...req.body.listing });
//   res.redirect(`/listings/${id}`);
// });

// //Delete Route
// app.delete("/listings/:id", async (req, res) => {
//   let { id } = req.params;
//   let deletedListing = await Listing.findByIdAndDelete(id);
//   console.log(deletedListing);
//   res.redirect("/listings");
// });

// // app.get("/testListing", async (req, res) => {
// //   let sampleListing = new Listing({
// //     title: "My New Villa",
// //     description: "By the beach",
// //     price: 1200,
// //     location: "Calangute, Goa",
// //     country: "India",
// //   });

// //   await sampleListing.save();
// //   console.log("sample was saved");
// //   res.send("successful testing");
// // });

// app.listen(8080, () => {
//   console.log("server is listening to port 8080");
// });

















// // const express = require("express");
// // const app = express();
// // const mongoose = require("mongoose");
// // const Listing = require("./models/listing.js");
// // const path = require("path");
// // // const methodOverride = require("method-override");

// // const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// // // Database Connection
// // main()
// //   .then(() => {
// //     console.log("Connected to DB");
// //   })
// //   .catch((err) => {
// //     console.error("DB Connection Error:", err);
// //   });

// // async function main() {
// //   await mongoose.connect(MONGO_URL);
// // }

// // // App Configuration
// // app.set("view engine", "ejs");
// // app.set("views", path.join(__dirname, "views"));
// // // app.use(express.urlencoded({ extended: true }));
// // // app.use(methodOverride("_method"));
// // app.use(express.static(path.join(__dirname, "public")));

// // // Routes
// // app.get("/", (req, res) => {
// //   res.send("Hi, I am root");
// // });

// // // Index Route - Show all listings
// // app.get("/listings", async (req, res) => {
// //   try {
// //     const allListings = await Listing.find({});
// //     res.render("listings/index.ejs", { allListings });
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).send("Error retrieving listings");
// //   }
// // });

// // // // New Route - Show form to create new listing
// // // app.get("/listings/new", (req, res) => {
// // //   res.render("listings/new.ejs");
// // // });

// // // Create Route - Add new listing to DB
// // // app.post("/listings", async (req, res) => {
// // //   try {
// // //     const newListing = new Listing(req.body.listing);
// // //     await newListing.save();
// // //     res.redirect("/listings");
// // //   } catch (err) {
// // //     console.error(err);
// // //     res.status(500).send("Error creating listing");
// // //   }
// // // });

// // // Show Route - Show details about one listing
// // // app.get("/listings/:id", async (req, res) => {
// // //   try {
// // //     const { id } = req.params;
// // //     const listing = await Listing.findById(id);
// // //     res.render("listings/show.ejs", { listing });
// // //   } catch (err) {
// // //     console.error(err);
// // //     res.status(500).send("Error retrieving listing");
// // //   }
// // // });

// // // Edit Route - Show edit form for one listing
// // // app.get("/listings/:id/edit", async (req, res) => {
// // //   try {
// // //     const { id } = req.params;
// // //     const listing = await Listing.findById(id);
// // //     res.render("listings/edit.ejs", { listing });
// // //   } catch (err) {
// // //     console.error(err);
// // //     res.status(500).send("Error retrieving listing for edit");
// // //   }
// // // });

// // // // Update Route - Update a particular listing
// // // app.put("/listings/:id", async (req, res) => {
// // //   try {
// // //     const { id } = req.params;
// // //     await Listing.findByIdAndUpdate(id, { ...req.body.listing });
// // //     res.redirect(`/listings/${id}`);
// // //   } catch (err) {
// // //     console.error(err);
// // //     res.status(500).send("Error updating listing");
// // //   }
// // // });

// // // // Delete Route - Delete a particular listing
// // // app.delete("/listings/:id", async (req, res) => {
// // //   try {
// // //     const { id } = req.params;
// // //     await Listing.findByIdAndDelete(id);
// // //     res.redirect("/listings");
// // //   } catch (err) {
// // //     console.error(err);
// // //     res.status(500).send("Error deleting listing");
// // //   }
// // // });

// // // // Error Handling Middleware
// // // app.use((err, req, res, next) => {
// // //   console.error(err.stack);
// // //   res.status(500).send('Something broke!');
// // // });

// // // Server Start
// // app.listen(8080, () => {
// //   console.log("Server is listening on port 8080");
// // });
const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: {
    url: String,
    filename: String,
  },
  price: Number,
  location: String,
  country: String,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;


// const mongoose = require("mongoose");
// const Schema = mongoose.Schema;

// const listingSchema = new Schema({
//   title: {
//     type: String,
//     required: true,
//   },
//   description: String,
  
//   image: {
//     filename: {
//       type: String,
//       default: "defaultfilename"
//     },
//     url: {
//       type: String,
//       default: "https://unsplash.com/photos/venlo-mural-stands-in-front-of-colorful-buildings-eOegBlhF4lk",
//       set: (v) =>
//         v === ""
//           ? "https://unsplash.com/photos/venlo-mural-stands-in-front-of-colorful-buildings-eOegBlhF4lk"
//           : v
//     }
//   },

//   price: Number,
//   location: String,
//   country: String,
// });

// const Listing = mongoose.model("Listing", listingSchema);
// module.exports = Listing;

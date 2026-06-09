import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({

  username: {
    type: String,
  },

  email: {
    type: String,
  },

  phone: {
    type: String,
  },

  address: {
    type: String,
  },

  company: {
    type: String,
  },

  profilePhoto: {
    type: String,
  },

});

const Profile = mongoose.model(
  "Profile",
  profileSchema
);

export default Profile;
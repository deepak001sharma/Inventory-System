import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const Profile = () => {

  const [profile, setProfile] = useState({

    username: "",
    email: "",
    phone: "",
    address: "",
    company: "",

  });

  const [profilePhoto, setProfilePhoto] =
    useState(null);



  // HANDLE CHANGE
  const handleChange = (e) => {

    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });

  };



  // IMAGE
  const handleImage = (e) => {

    setProfilePhoto(e.target.files[0]);

  };



  // SAVE PROFILE
  const handleSubmit = async (e) => {

    e.preventDefault();

    const formData = new FormData();

    formData.append(
      "username",
      profile.username
    );

    formData.append(
      "email",
      profile.email
    );

    formData.append(
      "phone",
      profile.phone
    );

    formData.append(
      "address",
      profile.address
    );

    formData.append(
      "company",
      profile.company
    );

    formData.append(
      "profilePhoto",
      profilePhoto
    );



    try {

      await axios.post(
        "http://localhost:5000/api/profile/save",
        formData
      );

      alert("Profile Saved");

    } catch (error) {

      console.log(error);

    }

  };



  return (

    <div className="profile-page">

      <h2 className="profile-title">
        My Profile
      </h2>



      <form
        className="profile-form"
        onSubmit={handleSubmit}
      >
        <div className="profile-grid">

        <input
          type="text"
          name="username"
          placeholder="Username"
          onChange={handleChange}
        />



        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />



        <input
          type="text"
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
        />



        <input
          type="text"
          name="company"
          placeholder="Company"
          onChange={handleChange}
        />



        <textarea
          name="address"
          placeholder="Address"
          onChange={handleChange}
        ></textarea>



        <input
          type="file"
          onChange={handleImage}
        />
        </div>



        <button type="submit">
          Save Profile
        </button>

      </form>

    </div>

  );

};

export default Profile;
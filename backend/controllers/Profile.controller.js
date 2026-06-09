import Profile from "../models/Profile.model.js";



// CREATE OR UPDATE PROFILE
export const saveProfile = async (req, res) => {

  try {

    const profileData = {
      username: req.body.username,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address,
      company: req.body.company,
      profilePhoto: req.file
        ? req.file.path
        : "",
    };

    const profile = await Profile.create(
      profileData
    );

    res.status(201).json({
      success: true,
      profile,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};



// GET PROFILE
export const getProfile = async (req, res) => {

  try {

    const profile = await Profile.findOne();

    res.status(200).json({
      success: true,
      profile,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};
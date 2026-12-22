// Controller: reads the request, calls the model, and sends the HTTP response.
const Profile = require('../models/profileModel');

// Turns the :id from the URL into a number. Returns null if it is not a number.
function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) ? id : null;
}

function getAllProfiles(req, res) {
  res.status(200).json(Profile.getAll());
}

function getProfileById(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'Bad Request', message: 'Profile id must be a number' });
  }

  const profile = Profile.getById(id);
  if (!profile) {
    return res.status(404).json({ error: 'Not Found', message: `Profile with id ${id} not found` });
  }

  res.status(200).json(profile);
}

function createProfile(req, res) {
  const { name, email, title, bio } = req.body;
  const profile = Profile.create({ name, email, title, bio });
  res.status(201).json(profile);
}

function updateProfile(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'Bad Request', message: 'Profile id must be a number' });
  }

  const { name, email, title, bio } = req.body;
  const profile = Profile.update(id, { name, email, title, bio });
  if (!profile) {
    return res.status(404).json({ error: 'Not Found', message: `Profile with id ${id} not found` });
  }

  res.status(200).json(profile);
}

function deleteProfile(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'Bad Request', message: 'Profile id must be a number' });
  }

  const deleted = Profile.remove(id);
  if (!deleted) {
    return res.status(404).json({ error: 'Not Found', message: `Profile with id ${id} not found` });
  }

  res.status(200).json({ message: 'Profile deleted', profile: deleted });
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};

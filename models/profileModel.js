// Model: stores profile data in a JavaScript array (no database needed).
let profiles = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    title: 'Software Engineer',
    bio: 'Backend developer who likes Node.js and Express.'
  }
];

let nextId = 2;

function getAll() {
  return profiles;
}

function getById(id) {
  return profiles.find((p) => p.id === id);
}

function create(data) {
  const profile = { id: nextId, ...data };
  nextId += 1;
  profiles.push(profile);
  return profile;
}

function update(id, data) {
  const profile = getById(id);
  if (!profile) {
    return null;
  }
  Object.assign(profile, data);
  return profile;
}

function remove(id) {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) {
    return null;
  }
  const [deleted] = profiles.splice(index, 1);
  return deleted;
}

module.exports = { getAll, getById, create, update, remove };

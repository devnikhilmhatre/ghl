// routes/userRoutes.js
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const ajv = new Ajv({ allErrors: true });
addFormats(ajv); // for formats like "email"

// POST body validation schema
const userSchema = {
  type: 'object',
  required: ['name', 'email'],
  properties: {
    name: { type: 'string', minLength: 1 },
    email: { type: 'string', format: 'email' },
  },
  additionalProperties: false,
};

// GET query param schema for pagination
const querySchema = {
  type: 'object',
  properties: {
    pageNo: { type: 'string', pattern: '^[0-9]+$' },      // query params come as strings
    pageSize: { type: 'string', pattern: '^[0-9]+$' },
  },
  additionalProperties: false,
};

// User ID parameter validation schema
const userIdSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string', minLength: 1 },
  },
  additionalProperties: false,
};

const createUser = ajv.compile(userSchema);
const getUsers = ajv.compile(querySchema);
const getUserById = ajv.compile(userIdSchema);

module.exports = {
    createUser,
    getUsers,
    getUserById,
}
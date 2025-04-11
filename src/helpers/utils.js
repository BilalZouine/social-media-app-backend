const { Types } = require('mongoose');

const isValidObjectId = (id) => Types.ObjectId.isValid(id);

const formatError = (msg) => ({ error: msg });

module.exports = {
    isValidObjectId,
    formatError,
};

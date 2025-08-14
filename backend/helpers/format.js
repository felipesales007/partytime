function removeMetaFields(obj, showId = false) {
  const { _id, __v, createdAt, updatedAt, ...rest } = obj.toObject
    ? obj.toObject()
    : obj;
  if (showId) return { id: _id, ...rest };
  return rest;
}

function formatResp(data, message, showId = false) {
  let filteredData;

  if (Array.isArray(data)) {
    filteredData = data.map((item) => removeMetaFields(item, showId));
  } else if (data && typeof data === "object") {
    filteredData = removeMetaFields(data, showId);
  } else {
    filteredData = data;
  }

  return {
    data: filteredData,
    message,
  };
}

module.exports = {
  formatResp,
};

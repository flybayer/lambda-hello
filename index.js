exports.handler = async (event) => {
  const response = {
    statusCode: 200,
    body: JSON.stringify("Hey dawg from Lambda!"),
  };
  return response;
};

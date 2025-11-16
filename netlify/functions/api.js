exports.handler = async (event, context) => {
  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "Backend API from Netlify Functions is working!"
    })
  };
};

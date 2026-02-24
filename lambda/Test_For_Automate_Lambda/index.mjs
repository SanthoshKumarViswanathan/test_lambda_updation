export const handler = async (event) => {
  console.log('EVENT: ' + JSON.stringify(event));
  // TODO implement
  const response = {
    statusCode: 200,
    body:` ENV : `+  event.stageVariables.env
  };
  return response;
};

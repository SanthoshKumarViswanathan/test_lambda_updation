export const handler = async (event) => {
  console.log('EVENT: ' + JSON.stringify(event));
  console.log('EVENT: ' + JSON.stringify(event.body));
  // TODO implement

  let data = {
    env: event.stageVariables.env,
    data: event.body
  }

  const response = {
    statusCode: 200,
    body: JSON.stringify(data)
  };
  return response;
};

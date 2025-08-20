import axios from "axios";

const getRandomUser = async () => {
  const response = await axios.get(
    "",                          //"http://random-data-api.com/api/v2/users?size=2",  // "https://random-data-api.com",
    {
      headers: {},
      params: {
        size: 1,
      },
    }
  );
  return response;
};

export { getRandomUser };
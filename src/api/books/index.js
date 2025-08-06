import instance from "/src/lib/axios";

const getBooks = async () => {
  const response = await instance.get(`Books`);
  return response.data;
};

const addBooks = async () => {
  const response = await instance.post(`Books`);
  return response.data;
};

export { getBooks, addBooks };

import axios from "axios";

export const fetchUsers = () =>
  axios.get("https://reqres.in/api/users?page=1");

import { apiConnector } from "../apiConnector";
import { studentTopperEndpoints } from "../apis";

const {
  GET_ALL_TOPPER,
} = studentTopperEndpoints;

export const getAllStudentTopper = async () => {
  let result = null;
  try {
    const response = await apiConnector("GET", GET_ALL_TOPPER);

    // console.log("TOPPER FULL DETAILS API RESPONSE...", response);

    if (!response?.data?.success) {
      throw new Error(response.data.message);
    }

    result = response?.data?.data;
    // console.log("result", result);
  } catch (error) {
    console.log("TOPPER FULL DETAIL API ERROR...", error);
    result = error.response.data;
  }
  return result;
};
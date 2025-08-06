import { apiConnector } from "../apiConnector";
import {emagazineEndpoints } from "../apis";

const {
  GET_ALL_EMAGAZINE,
} = emagazineEndpoints;

export const getAllEmagazine = async () => {
  let result = null;
  try {
    const response = await apiConnector("GET", GET_ALL_EMAGAZINE);

    console.log("EMAGAZINE FULL DETAILS API RESPONSE...", response);

    if (!response?.data?.success) {
      throw new Error(response.data.message);
    }

    result = response?.data?.data;
    console.log("result", result);
  } catch (error) {
    console.log("EMAGAZINE FULL DETAIL API ERROR...", error);
    result = error.response.data;
  }
  return result;
};
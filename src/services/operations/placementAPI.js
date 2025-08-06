import { apiConnector } from "../apiConnector";
import { placementDetailEndpoints } from "../apis";

const {
  GET_ALL_PLACEMENT_DETAIL,
} = placementDetailEndpoints;

export const getAllPlacementDetails = async () => {
  let result = null;
  try {
    const response = await apiConnector("GET", GET_ALL_PLACEMENT_DETAIL);

    console.log("PLACEMENT FULL DETAILS API RESPONSE...", response);

    if (!response?.data?.success) {
      throw new Error(response.data.message);
    }

    result = response?.data?.data;
    console.log("result", result);
  } catch (error) {
    console.log("PLACEMENT FULL DETAIL API ERROR...", error);
    result = error.response.data;
  }
  return result;
};
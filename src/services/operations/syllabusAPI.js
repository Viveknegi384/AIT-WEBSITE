import { apiConnector } from "../apiConnector";
import { syllabusEndpoints } from "../apis";

const {
  GET_ALL_SYLLABUS,
} = syllabusEndpoints;

export const getAllSyllabus = async () => {
  let result = null;
  try {
    const response = await apiConnector("GET", GET_ALL_SYLLABUS);

    console.log("SYLLABUS FULL DETAILS API RESPONSE...", response);

    if (!response?.data?.success) {
      throw new Error(response.data.message);
    }

    result = response?.data?.data;
    console.log("result", result);
  } catch (error) {
    console.log("SYLLABUS FULL DETAIL API ERROR...", error);
    result = error.response.data;
  }
  return result;
};
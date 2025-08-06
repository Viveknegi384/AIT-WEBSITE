import { apiConnector } from "../apiConnector";
import { studentRollEndpoints } from "../apis";

const { GET_ALL_STUDENT_ROLL } = studentRollEndpoints;

export const getAllStudentRoll = async () => {
  let result = null;
  try {
    const response = await apiConnector("GET", GET_ALL_STUDENT_ROLL);

    console.log("STUDENT ROLL FULL DETAILS API RESPONSE...", response);

    if (!response?.data?.success) {
      throw new Error(response.data.message);
    }

    result = response?.data?.data;
  } catch (error) {
    console.log("STUDENT ROLL FULL DETAIL API ERROR...", error);
    result = error.response.data;
  }
  return result;
};

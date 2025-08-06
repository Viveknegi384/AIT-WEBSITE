import { apiConnector } from "../apiConnector";
import { facultyStaffEndpoints } from "../apis";

const {
  GET_ALL_FACULTY_STAFF,
} = facultyStaffEndpoints;

export const getAllFacultyStaff = async () => {
  let result = null;
  try {
    const response = await apiConnector("GET", GET_ALL_FACULTY_STAFF);

    console.log("FACULTY STAFF FULL DETAILS API RESPONSE...", response);

    if (!response?.data?.success) {
      throw new Error(response.data.message);
    }

    result = response?.data?.data;
    console.log("result", result);
  } catch (error) {
    console.log("FACULTY STAFF FULL DETAIL API ERROR...", error);
    result = error.response.data;
  }
  return result;
};
import { apiConnector } from "../apiConnector";
import { departmentNoticeEndpoints } from "../apis";

const { GET_ALL_DEPARTMENT_NOTICE } = departmentNoticeEndpoints;

export const getAllDepartmentNotice = async () => {
  let result = null;
  try {
    const response = await apiConnector("GET", GET_ALL_DEPARTMENT_NOTICE);

    console.log("NOTICE FULL DETAILS API RESPONSE...", response);

    if (!response?.data?.success) {
      throw new Error(response.data.message);
    }

    result = response?.data?.data;
    console.log("result", result);
  } catch (error) {
    console.log("NOTICE FULL DETAIL API ERROR...", error);
    result = error.response.data;
  }
  return result;
};

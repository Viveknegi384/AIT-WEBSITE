import { emailProxyEndPoint } from "../apis";
import { apiConnector } from "../apiConnector";
const { GET_EMAIL } = emailProxyEndPoint;

export const fetchEmail = async (key) => {
  try {
    const endpoint = GET_EMAIL + `${key}`;
    const response = await apiConnector("GET", endpoint);
    if (response.data.success) {
      return response.data.email;
    } else {
      throw new Error(response.data.message || "Email not found");
    }
  } catch (error) {
    console.error("Error fetching email:", error);
    throw new Error("Unable to fetch email. Please try again later.");
  }
};

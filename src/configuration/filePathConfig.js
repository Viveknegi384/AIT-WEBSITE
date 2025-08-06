const isUsingAWS = false;

const BASE_URL = isUsingAWS
  ? "https://s3.ap-south-1.amazonaws.com/edu.aitpune.in/files"
  : "../../..";

export default BASE_URL;

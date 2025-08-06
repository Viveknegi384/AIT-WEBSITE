import BASE_URL from "../configuration/filePathConfig";

const getFilePath = (relativePath) => `${BASE_URL}${relativePath}`;

export default getFilePath;

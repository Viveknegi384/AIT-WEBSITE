// Email encoding function
export const encodeEmail = (email) => {
  return btoa(email); // Encodes the email in Base64 format
};

// Email decoding function
export const decodeEmail = (encodedEmail) => {
  return atob(encodedEmail); // Decodes Base64 encoded email
};

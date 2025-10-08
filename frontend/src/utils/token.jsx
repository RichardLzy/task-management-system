
// Define a constant key for storing the token in localStorage
const TOKENKEY = 'token_key'
// Stores a token value in the browser's localStorage
function setTokenLS(token_val){
  localStorage.setItem(TOKENKEY, token_val)
}
// Retrieves the token value from the browser's localStorage
function getTokenLS(){
  return localStorage.getItem(TOKENKEY)
}
// Removes the token from the browser's localStorage
function removeTokenLS(){
  localStorage.removeItem(TOKENKEY)
}

// Export the functions for managing token storage in localStorage
export{
  setTokenLS,
  getTokenLS,
  removeTokenLS,
}
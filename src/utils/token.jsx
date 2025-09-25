//

const TOKENKEY = 'token_key'

function setTokenLS(token_val){
  localStorage.setItem(TOKENKEY, token_val)
}
function getTokenLS(){
  return localStorage.getItem(TOKENKEY)
}
function removeTokenLS(){
  localStorage.removeItem(TOKENKEY)
}

export{
  setTokenLS,
  getTokenLS,
  removeTokenLS,
}
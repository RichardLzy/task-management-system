const UserInfoKey = 'user_info_key';

function setUserInfoLS(userInfo) {
  if (typeof userInfo !== "object" || userInfo === null) {
    console.warn("User info to be stored must be an object");
    return;
  }
  localStorage.setItem(UserInfoKey, JSON.stringify(userInfo));
}

function getUserInfoLS() {
  const userInfoStr = localStorage.getItem(UserInfoKey);
  if (!userInfoStr) return {};
  
  try {
      console.log(JSON.parse(userInfoStr));
    return JSON.parse(userInfoStr);
  } catch (error) {
    console.error("Failed to parse user info, invalid data has been cleared", error);
    removeUserInfoLS();
    return {};
  }
}

function removeUserInfoLS() {
  localStorage.removeItem(UserInfoKey);
}

export {
  setUserInfoLS,
  getUserInfoLS,
  removeUserInfoLS,
};
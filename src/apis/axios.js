import axiosInstance from "./axiosInstance";

export const postLogin = async (user_id, user_password) => {
  try {
    const response = await axiosInstance.post("/auth/login", {
      user_id,
      user_password,
    });

    const { accessToken, refreshToken } = response.data;

    // 액세스 토큰은 메모리에 저장 (보안을 위해 localStorage 대신 메모리에 저장하는 것이 권장됩니다)
    localStorage.setItem("accessToken", accessToken);

    // 리프레시 토큰은 로컬 스토리지에 저장
    localStorage.setItem("refreshToken", refreshToken);
    return { accessToken, refreshToken };
  } catch (error) {
    throw error;
  }
};

export const postLost = async (item_name, found_in, file) => {
  try {
    const formData = new FormData();
    formData.append("item_name", item_name);
    formData.append("found_in", found_in);
    formData.append("file", file);

    const response = await axiosInstance.post("/lostItems/", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    const { accessToken, refreshToken } = response.data;

    // 액세스 토큰은 메모리에 저장 (보안을 위해 localStorage 대신 메모리에 저장하는 것이 권장됩니다)
    localStorage.setItem("accessToken", accessToken);

    // 리프레시 토큰은 로컬 스토리지에 저장
    localStorage.setItem("refreshToken", refreshToken);
    return { accessToken, refreshToken };
  } catch (error) {
    throw error;
  }
};

export const postInfo = async (title, content) => {
  try {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);

    const response = await axiosInstance.post("/notices/", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    const { accessToken, refreshToken } = response.data;

    // 액세스 토큰은 메모리에 저장 (보안을 위해 localStorage 대신 메모리에 저장하는 것이 권장됩니다)
    localStorage.setItem("accessToken", accessToken);

    // 리프레시 토큰은 로컬 스토리지에 저장
    localStorage.setItem("refreshToken", refreshToken);
    return { accessToken, refreshToken };
  } catch (error) {
    throw error;
  }
};

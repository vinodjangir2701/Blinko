import { cookies } from "next/headers";
import { axiosClient } from "@/utils/helper";
export const instant = false

const getMe = async () => {

  const cookiesStore = await cookies();
  const token = cookiesStore.get("jwtCookie")?.value ?? null;

  if (!token) return { user: null };

  try {
    const response = await axiosClient.get("api/auth/getUser", {
      headers: {
        Authorization: `Bearer ${token}`,
        Cookie: `jwtCookie=${token}`
      },
    });

    return response.data;
  } catch (e) {
    console.log(e.response?.status, e.response?.data || e.message);
    return { user: null };
  }
};


 

export { getMe };
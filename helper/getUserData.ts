export type User = {
  _id: string;
  name: string;
  email: string;
  image: string;
};

export function getUserFromLocalStorage(): User | null {
  if (typeof window === "undefined") return null;

  try {
    const data = localStorage.getItem("userData");
    if (!data) return null;

    const parsed = JSON.parse(data);

    if (!parsed?._id || !parsed?.email) return null;

    return parsed as User;
  } catch (error) {
    console.error("Failed to parse userData from localStorage:", error);
    return null;
  }
}
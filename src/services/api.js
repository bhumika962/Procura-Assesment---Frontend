const BASE_URL = "http://localhost:3000"; // your NestJS backend link (Imp cannot be shared)

export const apiRequest = async (endpoint, method = "GET", data = null) => {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: data ? JSON.stringify(data) : null,
    });

    return await res.json();
  } catch (error) {
    console.error("API Error:", error);
  }
};
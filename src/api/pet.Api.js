const BASE_URL = "http://localhost:8000";

export async function getPet(id) {
  const res = await fetch(`${BASE_URL}/pet/${id}`);
  if (!res.ok) throw new Error("펫 정보를 불러오지 못했습니다.");
  return res.json();
}
export async function api(path, method = "GET", body) {
  const token = sessionStorage.getItem("token");
  const res = await fetch("/api/" + path, {
    method,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: "Token " + token }) },
    body: body && JSON.stringify(body),
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(Object.values(data).flat(3).map((x) => typeof x === "string" ? x : JSON.stringify(x)).join(" ") || "Request failed");
  return data;
}

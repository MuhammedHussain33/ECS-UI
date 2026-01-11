const API_URL = "http://localhost:8080/api/claims";

export const submitExpense = async (data) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw result; 
  }

  return result;
};  
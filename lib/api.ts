export const API = "http://localhost:3001"; // backend port

export async function fetchAPI(url: string) {
    const token = localStorage.getItem("token");

    const res = await fetch(API + url, {
        headers: {
            Authorization: "Bearer " + token,
        },
    });

    return res.json();
}

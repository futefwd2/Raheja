const BASE_URL="https://krahejabackend.onrender.com/api";

export async function fetchAPI<T>(endpoint:string): Promise<T>{
    const res=await fetch(`${BASE_URL}/${endpoint}/`);

    if(!res.ok){
        throw new Error(`Error: ${res.status}`);
    }
    return res.json();
}
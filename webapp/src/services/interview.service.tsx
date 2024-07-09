const BASE_URL = 'https://fa-np-tl-interviewai.azurewebsites.net/api/';

export async function getInterview(uuid:string) {
  const url = `${BASE_URL}interview?Uuid=${uuid}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
}
const BASE_URL = 'https://fa-np-tl-interviewai.azurewebsites.net/api/';

export async function getInterview(uuid:string, accestoken:string) {
  const url = `${BASE_URL}interview?Uuid=${uuid}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    console.log('accestoken', accestoken)
    return await response.json();
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
}


export async function generateInterviewGPT(
  prompt: string,
  setResponse: any,
  setLoader: any
) {
  try {
    const response = await fetch(
      `https://af-tl-np-openai.azurewebsites.net/api/interview-gpt-openai?`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          temperature: 0.5,
          prompt: prompt,
        }),
      }
    );

    if (response.body !== null) {
      setLoader(false);
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        const chunk = decoder.decode(value, { stream: true });
        setResponse((prevData: string) => prevData + chunk);
      }
    }
  } catch (error) {
    console.error("Error while streaming:", error);
    throw error;
  }
}
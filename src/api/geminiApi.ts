export async function getWeatherInsights(city: string, weatherData: any) {
  const API_KEY = import.meta.env.VITE_GOOGLE_AI_STUDIO;
  const MODEL_NAME = 'gemini-flash-lite-latest';
  const URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;

 const prompt = `
    Ти — експерт-еколог та метеоролог. Місто: ${city}. Дата: ${new Date().toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' })}.
    Поточні дані: Температура ${weatherData.temp}°C, AQI (індекс якості повітря): ${weatherData.airQuality.aqi}.
    Показники часток: PM2.5: ${weatherData.airQuality.pm25}, PM10: ${weatherData.airQuality.pm10}.

    Надай історичну метео-статистику та проаналізуй поточний екологічний стан.
    
    Відповідь має бути СУВОРИМ JSON-об'єктом:
    {
      "avgTemp": "число",
      "recordHigh": { "temp": "число", "year": "рік" },
      "recordLow": { "temp": "число", "year": "рік" },
      "history": "Текст з історичною довідкою про цей день у місті ${city}",
      "clothing": "Порада щодо одягу для ${weatherData.temp}°C ТА обов'язкова екологічна рекомендація на основі AQI ${weatherData.airQuality.aqi} (наприклад, чи можна відчиняти вікна або чи потрібна маска)"
    }
  `;

  try {
    const response = await fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();

      if (response.status === 429) {
        throw new Error('Забагато запитів. Зачекайте хвилину.');
      }
      console.error('Деталі помилки:', errorData);
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    const rawText = data.candidates[0].content.parts[0].text;

    const cleanJson = rawText.replace(/```json|```/g, '').trim();

    return JSON.parse(cleanJson);
  }
  catch (error) {
    console.error('Помилка в Gemini сервісі:', error);
    throw error;
  }
}

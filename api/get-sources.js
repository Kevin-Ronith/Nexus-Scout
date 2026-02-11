// api/get-sources.js
export default async function handler(req, res) {
    // 1. Get the movie name from the frontend request
    const { title } = req.query;
    const API_KEY = process.env.WATCHMODE_API_KEY; // Secret key hidden here!

    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }

    try {
        // Step A: Search for the ID
        const searchUrl = `https://api.watchmode.com/v1/search/?apiKey=${API_KEY}&search_field=name&search_value=${encodeURIComponent(title)}&types=movie`;
        const searchRes = await fetch(searchUrl);
        const searchData = await searchRes.json();

        if (!searchData.title_results?.length) {
            return res.status(404).json({ error: "Movie not found" });
        }

        // Step B: Get sources using the ID
        const titleId = searchData.title_results[0].id;
        const detailsUrl = `https://api.watchmode.com/v1/title/${titleId}/details/?apiKey=${API_KEY}&append_to_response=sources`;
        const detailsRes = await fetch(detailsUrl);
        const detailsData = await detailsRes.json();

        // Send results back to your frontend
        res.status(200).json(detailsData);
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
    }
}
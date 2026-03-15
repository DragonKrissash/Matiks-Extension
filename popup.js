document.getElementById("run").onclick = async () => {

    const model = document.getElementById("model").value
    const apiKey = document.getElementById("apikey").value

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: model,
            messages: [
                {
                    role: "user",
                    content: "Hello from extension"
                }
            ]
        })
    })

    const data = await response.json()

    document.getElementById("result").innerText =
        data.choices?.[0]?.message?.content || "Error"
}
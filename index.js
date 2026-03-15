const { log } = require('node:console');
const {getCleanData}=require('./match_data.js')
const { getData } = require("./match_json.js");

data=getData().then(data=>{    
getCleanData(data);
})

const fs=require('fs');
document.getElementById("run").onclick = async () => {

    const model = document.getElementById("model").value
    const apiKey = document.getElementById("apikey").value
    start(data,model,apiKey);
    // const data = await response.json()
}

async function start(data,model,apikey){
    const jsonData = data;

        const prompt = `
        Analyze the following math duel data and generate insights.

        ${JSON.stringify(jsonData)}
        `;

        const response = await fetch("https://api.groq.com/openai/v1/responses", {
            method: "POST",
            headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json"
            },
            body: JSON.stringify({
            model: model,
            input: prompt
            })
        });

        const data = await response.json();
        console.log(data);
        fs.writeFileSync('./llm_output.json',JSON.stringify(data,null,2));
        if(data.error){
            console.log('Limit exceeded');
            document.getElementById('result').innerText="Error"
        }
        else{
            output=data.output[1]
            content=output.content
            text=content[0].text
            console.log(text);
            document.getElementById("result").innerText=text
        }
        }

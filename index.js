import {config} from 'dotenv'
import {ChatGoogleGenerativeAI} from "@langchain/google-genai"
import {PromptTemplate} from "@langchain/core/prompts"
config()


const model  = new ChatGoogleGenerativeAI({
     model:"gemini-2.5-flash",
     apiKey: process.env.GEMINI_API_KEY
})

const prompt = PromptTemplate.fromTemplate(" explain {topic}  in  ELI5")

const chain = prompt.pipe(model)

chain.invoke({topic:"why we use dotenv in react project,if we didn't use it what happen and when use it then what happen"}).then(r => console.log(r.content))


// model.invoke("Write a poem about AI in 4 lines").then(r => console.log(r))
import "dotenv/config";
import z from "zod";
import appConstant from "../constant/app.constant.js";

const envSchema = z.object({
    PORT: z.coerce.number().default(appConstant.PORT),
    MONGODB_URI: z.string().default(appConstant.MONGODB_URI),
    NODE_ENV: z.string().default(appConstant.NODE_ENV),
    LOGGER_LEVEL: z.string().default(appConstant.LOGGER_LEVEL),
    RATELIMIT_WINDOWMS: z.coerce.number().default(appConstant.RATELIMIT_WINDOWMS),
   RATELIMIT: z.coerce.number().default(appConstant.RATELIMIT),
   CORS_ORIGIN: z.string(),
   GOOGLE_CLIENT_ID: z.string(),
   GOOGLE_CLIENT_SECRET: z.string(),
   GOOGLE_CALLBACK_URL: z.string(),
   REFRESH_TOKEN_SECRET: z.string(),
   ACCESS_TOKEN_SECRET: z.string(),
   REDIRECT_URL: z.string(),
});

const parsed = envSchema.safeParse({
    ...process.env,
    MONGODB_URI: process.env.MONGODB_URI ?? process.env.MONGO_URL,
});
if(!parsed.success) {
    console.error("Invalid environment variables" , JSON.stringify(parsed.error.format(), null, 2));
}
// console.log("Parsed environment variables: ", parsed.data);
export default parsed.data;
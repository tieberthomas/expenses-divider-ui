import {createClient} from "@supabase/supabase-js";

const supabaseUrl = requireEnv("REACT_APP_SUPABASE_URL");
const supabaseKey = requireEnv("REACT_APP_SUPABASE_PUBLISHABLE_DEFAULT_KEY");

export const supabase = createClient(supabaseUrl, supabaseKey);

function requireEnv(name: string): string {
    const value = process.env[name];

    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }

    return value;
}

export async function invokeEdgeFunction(functionName: string, payload: any): Promise<any> {
    const res = await fetch(
        buildEdgeFunctionUrl(functionName),
        {
            method: "POST",
            headers: {"Content-Type": "application/json",},
            body: JSON.stringify(payload),
        }
    );

    return await res.json();
}

export function buildEdgeFunctionUrl(functionName: string) {
    return `https://rmlrmvmfejoecluyzora.supabase.co/functions/v1/${functionName}`
}

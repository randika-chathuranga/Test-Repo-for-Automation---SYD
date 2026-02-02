export default class ENV{
    public static BASE_URL: string = process.env.BASE_URL || '';
    public static ENV: string = process.env.ENV || '';
    public static AZURE_TOKEN: string = process.env.AZURE_TOKEN || '';
    public static MAILSLURP_API_KEY: string = process.env.MAILSLURP_API_KEY || '';
    }
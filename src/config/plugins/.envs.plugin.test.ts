import { envs } from "./envs.plugin";

describe("envs", () => {

    test("should return the correct environment variables", () => {
        expect(envs).toEqual({
            "MAILER_EMAIL": "jeanm0804@gmail.com",
            "MAILER_PROVIDER": "gmail",
            "MAILER_SECRET": "123456",
            "MONGO_DB_NAME": "NOC-TEST",
            "MONGO_PASS": "123456",
            "MONGO_URL": "mongodb://jeanmi:123456@localhost:27017/",
            "MONGO_USER": "jeanmi",
            "PORT": 3000,
            "PROD": false,
        });
    });

    test("should return error if not found environment variable", () => {
        jest.resetModules();
        process.env.PORT = "ABC";
        
        expect(() => {
            jest.isolateModules(() => {
                require("./envs.plugin");
            });
        }).toThrow("env-var: \"PORT\" should be a valid integer" );
    });


});
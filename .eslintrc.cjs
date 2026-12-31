/** @type {import("eslint").Linter.Config} */
module.exports = {
    extends: ["plugin:astro/recommended", "prettier"],
    parser: "@typescript-eslint/parser",
    parserOptions: {
        tsconfigRootDir: __dirname,
        sourceType: "module",
        ecmaVersion: "latest",
    },
    plugins: ["prettier"],
    rules: {
        "prettier/prettier": "error",
    },
    overrides: [
        {
            // <script> blocks inside .astro files are checked as part of the whole file
            files: ["**/*.astro/*.js", "**/*.astro/*.ts"],
            rules: { "prettier/prettier": "off" },
        },
        {
            files: ["*.astro"],
            parser: "astro-eslint-parser",
            parserOptions: {
                parser: "@typescript-eslint/parser",
                extraFileExtensions: [".astro"],
            },
            rules: {
                // override/add rules settings here, such as:
                // "astro/no-set-html-directive": "error"
            },
        },
    ],
};

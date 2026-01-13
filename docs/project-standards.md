# Project standards

The following coding standards are enforced within this project to ensure code readability, maintainability, collaboration, and overall quality.

## Eslint

ESLint is a valuable linting tool for JavaScript, helping developers in maintaining code quality and adhering to coding standards. By configuring rules in the .eslintrc.config.mjs file, ESLint helps identify and prevent common errors, ensuring code correctness and promoting consistency throughout the project's codebase. This approach not only helps in catching mistakes early but also enforces uniformity in coding practices, enhancing the overall quality and readability of the code.

[ESlint configuration file](../.eslintrc.json)

## Prettier

Prettier is a very useful tool for maintaining consistent code formatting in your project.

It is recommended that the "format on save" feature in your IDE of choice is enabled so that code is automatically formatted. If the auto-formatting fails, it can help flag a potential syntax error.

## Typescript

TypeScript excels at making development faster, easier and less prone to bugs.

It's important to note that while TypeScript enhances development confidence by performing type checking at build time, it does not prevent runtime failures. [Zod](https://zod.dev/) is the recommended library to validate types at runtime.

## Husky

Husky is a valuable tool for implementing and executing git hooks in your workflow. By utilising Husky to run code validations before each commit, we can ensure that our code maintains high standards and that no faulty commits are pushed to the repository. Husky enables you to perform various tasks such as linting, code formatting, and type checking before allowing code pushes.

[Husky configuration](../.husky)

## Absolute imports

Absolute imports should always be configured and used because it makes it easier to move files around and avoid messy import paths such as ../../../component. Wherever you move the file, all the imports will remain intact. Absolute imports can be configured in the tsconfig.json file:

```js
"paths": {
	"@/*": ["./src/*"],
	"@/patterns/*": ["./src/components/patterns/*"],
	"@/lib/*": ["./src/lib/*"],
	"@/graphql/*": ["./src/graphql/*"],
	"@/styles/*": ["./src/styles/*"],
	"@/icons/*": ["./src/icons/*"]
}
```

[TSConfig configuration file](../tsconfig.json)

## Committing

As with any project stored in version control it is important to have clear and consistent commit messages. This way commit messages become a useful tool to understand the changes that happened to the project over time.

### Conventional commits

This project follows the following standard: https://www.conventionalcommits.org/en/v1.0.0/

We support the following types:

- `fix` A bugfix
- `feat` A new feature
- `chore` A simple chore, like updating the build tool configuration and/or any non functional change that does not belong to a different type
- `docs` A documentation change
- `style` A change that does not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
- `revert` A revert of previously committed code

### Additional

Please follow the following rules when writing commit messages:

- The commit should use the Imperative Verb Form. A good way to formulate the commit is to ensure it can be used within the following sentence: "If applied, my commit will (INSERT COMMIT MESSAGE TEXT)".
- The commit a short summary (first line) with a maximum length of 72 characters.
- The body of the commit should describe what and why you have done, not the how.
- Ensure a reference to the JIRA stories affected is present in the footer.

### Examples

```
chore: implement conventional commits standard

* add documentation on used commit standard
* add commitlint for automatic commit linting

relates to: SPH-171
```

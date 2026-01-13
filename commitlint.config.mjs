const config = {
    extends: ['@commitlint/config-conventional'],
    rules: {
        'type-enum': [
            2,
            'always',
            ['fix', 'feat', 'chore', 'docs', 'style', 'revert'],
        ],
        'references-empty': [2, 'never'],
    },
    parserPreset: {
        parserOpts: {
            issuePrefixes: ['P002937-'],
        },
    },
}

export default config

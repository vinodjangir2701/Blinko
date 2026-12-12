module.exports = {
    testEnvironment: "node",

    transform: {
        "^.+\\.js$": "babel-jest"
    },

    testMatch: [
        "**/_test_/**/*.test.js"
    ]
};
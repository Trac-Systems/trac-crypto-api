// Bare 1.39 can link the dependency without its import map if require.resolve runs first.
const keyTree = require("@metamask/key-tree", {
    with: { imports: "../package.json" },
});

// Pear v2's static parser skips require() calls with options.
// Explicitly include the dependency and its import map in the bundle.
require.resolve("@metamask/key-tree");
require.resolve("../package.json");

module.exports = keyTree;

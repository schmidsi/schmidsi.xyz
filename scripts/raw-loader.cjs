// Turbopack loader: a text file as a JS module exporting its content
module.exports = (source) => `export default ${JSON.stringify(source)};`;

const fs = require('fs');
try {
  const data = fs.readFileSync('data/blogs.json', 'utf8');
  fs.writeFileSync('js/blogs-data.js', 'const BLOG_POSTS = ' + data + ';');
  console.log('Successfully created js/blogs-data.js');
} catch (err) {
  console.error(err);
}

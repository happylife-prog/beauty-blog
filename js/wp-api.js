// WordPress REST API の設定
const WP_API_BASE = 'https://your-wordpress-site.com/wp-json/wp/v2';

async function fetchPosts(perPage = 6, page = 1, categoryId = null) {
  let url = `${WP_API_BASE}/posts?per_page=${perPage}&page=${page}&_embed`;
  if (categoryId) url += `&categories=${categoryId}`;
  const res = await fetch(url);
  const total = res.headers.get('X-WP-Total');
  const posts = await res.json();
  return { posts, total: parseInt(total) };
}

async function fetchPost(slug) {
  const res = await fetch(`${WP_API_BASE}/posts?slug=${slug}&_embed`);
  const posts = await res.json();
  return posts[0] || null;
}

async function fetchCategories() {
  const res = await fetch(`${WP_API_BASE}/categories`);
  return res.json();
}

function getFeaturedImage(post) {
  return post?._embedded?.['wp:featuredmedia']?.[0]?.source_url || 'images/no-image.jpg';
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' });
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const submitContactForm = async (formData) => {
  try {
    const response = await fetch(`${API_URL}/public/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// ── Blog API ──

/**
 * @param {{ page?: number, limit?: number, category?: string, search?: string }} [options]
 */
export const getBlogs = async ({ page = 1, limit = 6, category, search, isPublished = 'true' } = {}) => {
  const params = new URLSearchParams();
  params.set('page', page);
  params.set('limit', limit);
  params.set('isPublished', isPublished);
  if (category && category !== 'All' && category !== 'all') params.set('category', category.toLowerCase());
  if (search) params.set('search', search);

  const response = await fetch(`${API_URL}/blogs?${params.toString()}`, {
    cache: 'no-store',  // ← changed from revalidate to no-store so category filtering always works fresh
  });

  const data = await response.json();
  console.log('Fetched blogs:', data);

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch blogs');
  }

  return data.data; // { blogs, pagination }
};

export const getBlogBySlug = async (slug) => {
  const response = await fetch(`${API_URL}/blogs/${slug}`, {
    cache: 'no-store',
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Blog not found');
  }

  return data.data; // single blog object
};

// ── News API ──

/**
 * @param {{ page?: number, limit?: number, category?: string, search?: string }} [options]
 */
export const getNewsList = async ({ page = 1, limit = 6, category, search } = {}) => {
  const params = new URLSearchParams();
  params.set('page', page);
  params.set('limit', limit);
  params.set('isPublished', 'true');
  if (category && category !== 'All') params.set('category', category.toLowerCase());
  if (search) params.set('search', search);

  const response = await fetch(`${API_URL}/news?${params.toString()}`, {
    next: { revalidate: 60 },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch news');
  }

  return data.data; // { news, pagination }
};

export const getNewsBySlug = async (slug) => {
  const response = await fetch(`${API_URL}/news/${slug}`, {
    next: { revalidate: 60 },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'News not found');
  }

  return data.data;
};

// ── Courses API ──

/**
 * @param {string} cls - e.g. '6', '7', '8', '9', '10'
 */
export const getCoursesByClass = async (cls) => {
  const response = await fetch(`${API_URL}/courses/class/${cls}`, {
    next: { revalidate: 60 },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch courses');
  }

  return data.data; // array of courses
};

export const getCourseBySlug = async (slug) => {
  const response = await fetch(`${API_URL}/courses/${slug}`, {
    next: { revalidate: 60 },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Course not found');
  }

  return data.data; // single course object
};

// ── Categories API ──

export const getCategories = async () => {
  const response = await fetch(`${API_URL}/categories`, {
    next: { revalidate: 300 }, // cache for 5 mins
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch categories');
  }

  return data.data; // array of { _id, name, slug }
};

// ── Grouped Blogs API ──

export const getBlogsGrouped = async () => {
  const response = await fetch(`${API_URL}/blogs/grouped`, {
    next: { revalidate: 60 },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch grouped blogs');
  }

  return data.data; // array of { category: { _id, name, slug }, blogs: [...] }
};

// ── Resource Pages API ──

export const getResourcePageBySlug = async (slug) => {
  const response = await fetch(
    `${API_URL}/resource-pages/by-slug?slug=${encodeURIComponent(slug)}`,
    { next: { revalidate: 3600 } }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Page not found');
  }

  return data.data; // { page, siblings }
};
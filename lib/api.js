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
  // #region agent log
  fetch('http://127.0.0.1:7289/ingest/c6eedd87-797f-4212-9c80-37b16e0a6024',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'b2d545'},body:JSON.stringify({sessionId:'b2d545',location:'lib/api.js:getCategories',message:'getCategories start',data:{apiUrlDefined:API_URL!=null,apiUrlType:typeof API_URL},timestamp:Date.now(),hypothesisId:'A'})}).catch(()=>{});
  try{require('fs').appendFileSync('/Users/saquelain/projects/ss3/.cursor/debug-b2d545.log',JSON.stringify({sessionId:'b2d545',location:'lib/api.js:getCategories',message:'getCategories start',data:{apiUrlDefined:API_URL!=null,apiUrlType:typeof API_URL},timestamp:Date.now(),hypothesisId:'A'})+'\n');}catch{}
  // #endregion
  const response = await fetch(`${API_URL}/categories`, {
    next: { revalidate: 300 }, // cache for 5 mins
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch categories');
  }

  // #region agent log
  fetch('http://127.0.0.1:7289/ingest/c6eedd87-797f-4212-9c80-37b16e0a6024',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'b2d545'},body:JSON.stringify({sessionId:'b2d545',location:'lib/api.js:getCategories',message:'getCategories done',data:{ok:response.ok,count:Array.isArray(data?.data)?data.data.length:null,dataType:typeof data?.data},timestamp:Date.now(),hypothesisId:'B'})}).catch(()=>{});
  try{require('fs').appendFileSync('/Users/saquelain/projects/ss3/.cursor/debug-b2d545.log',JSON.stringify({sessionId:'b2d545',location:'lib/api.js:getCategories',message:'getCategories done',data:{ok:response.ok,count:Array.isArray(data?.data)?data.data.length:null,dataType:typeof data?.data},timestamp:Date.now(),hypothesisId:'B'})+'\n');}catch{}
  // #endregion
  return data.data; // array of { _id, name, slug }
};

// ── Grouped Blogs API ──

export const getBlogsGrouped = async () => {
  // #region agent log
  fetch('http://127.0.0.1:7289/ingest/c6eedd87-797f-4212-9c80-37b16e0a6024',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'b2d545'},body:JSON.stringify({sessionId:'b2d545',location:'lib/api.js:getBlogsGrouped',message:'getBlogsGrouped start',data:{apiUrlDefined:API_URL!=null},timestamp:Date.now(),hypothesisId:'A'})}).catch(()=>{});
  try{require('fs').appendFileSync('/Users/saquelain/projects/ss3/.cursor/debug-b2d545.log',JSON.stringify({sessionId:'b2d545',location:'lib/api.js:getBlogsGrouped',message:'getBlogsGrouped start',data:{apiUrlDefined:API_URL!=null},timestamp:Date.now(),hypothesisId:'A'})+'\n');}catch{}
  // #endregion
  const response = await fetch(`${API_URL}/blogs/grouped`, {
    next: { revalidate: 60 },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch grouped blogs');
  }

  // #region agent log
  const grouped = data?.data;
  fetch('http://127.0.0.1:7289/ingest/c6eedd87-797f-4212-9c80-37b16e0a6024',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'b2d545'},body:JSON.stringify({sessionId:'b2d545',location:'lib/api.js:getBlogsGrouped',message:'getBlogsGrouped done',data:{ok:response.ok,isArray:Array.isArray(grouped),groups:Array.isArray(grouped)?grouped.length:null,blogs:Array.isArray(grouped)?grouped.reduce((n,g)=>n+(g?.blogs?.length||0),0):null},timestamp:Date.now(),hypothesisId:'C'})}).catch(()=>{});
  try{require('fs').appendFileSync('/Users/saquelain/projects/ss3/.cursor/debug-b2d545.log',JSON.stringify({sessionId:'b2d545',location:'lib/api.js:getBlogsGrouped',message:'getBlogsGrouped done',data:{ok:response.ok,isArray:Array.isArray(grouped),groups:Array.isArray(grouped)?grouped.length:null,blogs:Array.isArray(grouped)?grouped.reduce((n,g)=>n+(g?.blogs?.length||0),0):null},timestamp:Date.now(),hypothesisId:'C'})+'\n');}catch{}
  // #endregion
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

// ── Q&A API ──

export const getQASubjects = async (classLevel) => {
  const params = new URLSearchParams();
  if (classLevel) params.set('classLevel', classLevel);

  const response = await fetch(`${API_URL}/qa/subjects?${params.toString()}`, {
    next: { revalidate: 3600 },
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Failed to fetch subjects');
  return data.data;
};

export const getQAChapters = async (subjectId, classLevel) => {
  const params = new URLSearchParams();
  if (subjectId) params.set('subject', subjectId);
  if (classLevel) params.set('classLevel', classLevel);

  const response = await fetch(`${API_URL}/qa/chapters?${params.toString()}`, {
    next: { revalidate: 3600 },
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Failed to fetch chapters');
  return data.data;
};

export const getQAQuestions = async ({ subjectId, classLevel, chapterId, page = 1, limit = 10 } = {}) => {
  const params = new URLSearchParams();
  if (subjectId) params.set('subject', subjectId);
  if (classLevel) params.set('classLevel', classLevel);
  if (chapterId) params.set('chapter', chapterId);
  params.set('page', page);
  params.set('limit', limit);

  const response = await fetch(`${API_URL}/qa/questions?${params.toString()}`, {
    cache: 'no-store',
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Failed to fetch questions');
  return data.data;
};

export const getQAQuestionBySlug = async (slug) => {
  const response = await fetch(`${API_URL}/qa/questions/${slug}`, {
    cache: 'no-store',
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Question not found');
  return data.data; // { question, similar }
};

// ── Quiz API ──

export const getQuizQuestions = async (chapterId, limit = 8) => {
  const params = new URLSearchParams();
  params.set('chapter', chapterId);
  params.set('limit', limit);

  const response = await fetch(`${API_URL}/qa/quiz/questions?${params.toString()}`, {
    cache: 'no-store',
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Failed to fetch quiz questions');
  return data.data;
};

export const submitQuizScore = async ({ chapterId, subjectId, classLevel, name, score, total, timeTaken, answers }) => {
  const response = await fetch(`${API_URL}/qa/quiz/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chapterId, subjectId, classLevel, name, score, total, timeTaken, answers }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Failed to submit quiz');
  return data.data;
};

export const getQuizLeaderboard = async (chapterId) => {
  const response = await fetch(`${API_URL}/qa/quiz/leaderboard?chapter=${chapterId}`, {
    cache: 'no-store',
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Failed to fetch leaderboard');
  return data.data;
};

export const checkQuizIP = async (chapterId) => {
  const response = await fetch(`${API_URL}/qa/quiz/check-ip?chapter=${chapterId}`, {
    cache: 'no-store',
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Failed to check IP');
  return data.data; // { exists: boolean, name?: string }
};
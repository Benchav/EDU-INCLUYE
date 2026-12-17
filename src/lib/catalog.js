import categories from '../data/categories.json';
import contents from '../data/contents.json';
import videos from '../data/videos.json';
import practica from '../data/practica.json';

export { categories, contents, videos, practica };

export const TOPIC_LABELS = {
  lsn: 'Lengua de señas',
  cultura: 'Cultura sorda',
  docencia: 'Docencia e inclusión',
  historias: 'Historias',
};

export const getCategory = (id) => categories.find((c) => c.id === id) || null;

export const categoryContents = (categoryId) =>
  contents
    .filter((item) => item.categoryId === categoryId)
    .sort((a, b) => a.order - b.order);

export const getContent = (id) => contents.find((item) => item.id === id) || null;

export const getVideoById = (id) =>
  videos.find((video) => video.id === id || video.youtubeId === id) || null;

export const categoryVideos = (categoryId) =>
  videos.filter((video) => video.categoryId === categoryId);

export const videosByTopic = (topic) =>
  topic === 'all' ? videos : videos.filter((video) => video.topic === topic);

export const featuredVideos = () => videos.filter((video) => video.featured);

export const videoForCategory = (category) =>
  category ? getVideoById(category.videoId) || null : null;

export const practiceQuestions = () => practica;

export const categoriesWithCounts = () =>
  categories.map((category) => ({
    ...category,
    count: contents.filter((item) => item.categoryId === category.id).length,
  }));

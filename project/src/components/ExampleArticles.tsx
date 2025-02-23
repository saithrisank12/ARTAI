import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Article {
  _id: string;
  userId: string;
  title: string;
  content: string;
}

const ExampleArticles = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axios.get('http://localhost:3002/api/example-articles');
        setArticles(response.data);
      } catch (err) {
        setError('Failed to fetch articles');
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Example Articles</h1>
      {articles.map((article) => (
        <div key={article._id} className="mb-6 p-4 border rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold">{article.title}</h2>
          <p className="mt-2 text-gray-700">{article.content}</p>
        </div>
      ))}
    </div>
  );
};

export default ExampleArticles;

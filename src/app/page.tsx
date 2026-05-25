'use client'
import { use, useEffect, useState } from "react";

export default function Home() {
  const [articles, setArticles] = useState([])

  const handleFetchArticles = async () => {
    try {
      const response = await fetch("/blog");
      const data = await response.json();
      setArticles(data);
    } catch (error) {
      console.log(error); 
      
    }
  }

  useEffect(() => {
    handleFetchArticles();
  }, []);

  return (
    <>  
      <h2>liste des Articles</h2>
      {articles.map((article) => {
        return (
          <div key={article.id}>
            <h3>{article.title}</h3>
          </div>
        );
      })}
    </>
  );
}

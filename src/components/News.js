import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem';

const News = ({category}) => {
    //Create a state to store the news articles
    const [articles,setArticles] = useState ([]);

    // Use effect runs when the category changes 
    useEffect(() => {
        //fetch app url

        fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=d6e3c5c39a2f4277b395c40529b5988a`)
        .then(res => res.json())
        .then(data => {
            setArticles(data.articles || []); 
        });
    }, [category]);


  return (
    <div>
      <p>{category}News</p>
      <div style ={{display: "grid",
        gridTemplateColumns : "repeat(3, 1fr)",
        gap: "15px" 
      }} >

        {articles.map((news, index) => (
            <NewsItem
            key = {index}
            title = {news.title}
            description = {news.description}
            image = {news.urlToImage}
            url= {news.url}
            />
        )
        )
         }

      </div>
    </div>
  )
}

export default News

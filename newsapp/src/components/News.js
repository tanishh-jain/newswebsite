import React, { useState, useEffect, useCallback } from 'react';
import NewsItems from '../NewsItems';
import Spinner from './Spinner';
import PropTypes from 'prop-types';
import InfiniteScroll from 'react-infinite-scroll-component';

const News = ({ country = 'in', pageSize = 5, category = 'general', setProgress }) => {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchNews = useCallback(async () => {
    setProgress(10); // Start loading progress

    const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=19d9c27646214d42a0877eafc9ff3535&page=${page+1}&pageSize=${pageSize}`;

    try {
      let response = await fetch(url);
      let parsedData = await response.json();

      if (parsedData.articles.length === 0) {
        setHasMore(false);
        setProgress(100); // Complete loading progress
        return;
      }

      setArticles((prevArticles) => [...prevArticles, ...parsedData.articles]);
      setProgress(100); // Complete loading progress
    } catch (error) {
      console.error('Error fetching news:', error);
      setProgress(0); // Reset loading progress on error
    }
  }, [country, category, page, pageSize, setProgress]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  const fetchMoreData = () => {
    setPage((prevPage) => prevPage + 1);
  };

  return (
    <div className='container my-4 text-center'>
      <h2 className='my-8' style={{ marginTop: '90px', marginBottom: '40px' }}>
        News - Top Headlines
      </h2>

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={hasMore}
        loader={<Spinner />}
        endMessage={
          <p style={{ textAlign: 'center' }}>
            <b>No more articles to load.</b>
          </p>
        }
        className='row'
      >
        {articles.map((element) => (
          <div className='col-md-4 d-flex align-items-stretch' key={element.url}>
            <NewsItems
              title={element.title}
              description={element.description}
              imageUrl={element.urlToImage}
              newsUrl={element.url}
              author={element.author}
              date={element.publishedAt}
            />
          </div>
        ))}
      </InfiniteScroll>
    </div>
  );
};

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
  setProgress: PropTypes.func.isRequired
};

export default News;

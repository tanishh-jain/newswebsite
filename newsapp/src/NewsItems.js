import React from 'react';

const NewsItems = ({ title, description, imageUrl, newsUrl, author, date }) => {
  const defaultDescription = "No description available.";
  const defaultImage = 'https://via.placeholder.com/150?text=No+Image';

  return (
    <div className='my-3'>
      <div className="card h-100">
        <img
          src={imageUrl || defaultImage}
          className="card-img-top"
          alt={title || 'News image'}
          style={{ height: "150px", objectFit: "cover" }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{title || 'No Title'}</h5>
          <p className="card-text">{description || defaultDescription}</p>
          <p className='card-text'>
            <small className='text-muted'>
              By {author || "Unknown"} on {date ? new Date(date).toLocaleDateString() : 'Unknown Date'}
            </small>
          </p>
          <a
            href={newsUrl}
            target='_blank'
            rel="noopener noreferrer"
            className="btn btn-sm btn-primary mt-auto"
          >
            Read More
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsItems;

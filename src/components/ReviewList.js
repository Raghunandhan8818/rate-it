import React from 'react';
import './../App.css';


function ReviewList({ ratings, onEdit, onDelete }) {
  return (
    <div className="ratings-section">
      <h2>All Reviews</h2>
      {Object.keys(ratings).length === 0 ? (
        <div>
          <center><p>No reviews yet. Add your first review!</p></center>
        </div>
      ) : (
        <div className="ratings-grid">
          {Object.entries(ratings).map(([id, review]) => (
            <div key={id} className="rating-card">
              <div className="card-header">
                <h3 className="card-title">{review.title}</h3>
                <div className="rating-badge">{review.rating}</div>
              </div>
              <div className="card-body">
                <p className="card-description">{review.description}</p>
              </div>
              <div className="card-footer">
                <button onClick={() => onEdit(id)} className="submit-button" style={{marginRight: 8}}>Edit</button>
                <button onClick={() => onDelete(id)} className="cancel-button">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ReviewList;

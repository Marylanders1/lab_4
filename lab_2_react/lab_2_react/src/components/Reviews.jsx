import { useState, useEffect } from "react";

function Reviews() {
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts/6/comments")
            .then(response => response.json())
            .then(data => setReviews(data))
            .catch(error => console.error(error));
    }, []);

    return (
        <section>
            <h2>Відгуки</h2>

            {reviews.map(review => (
                <div key={review.id} className="review-card">
                    <h3>{review.name}</h3>
                    <p>{review.email}</p>
                    <p>{review.body}</p>
                </div>
            ))}
        </section>
    );
}

export default Reviews;
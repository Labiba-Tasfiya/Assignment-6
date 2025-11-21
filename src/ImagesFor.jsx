import { useState, useEffect } from "react";

function ImagesFor({ id }) {
  const [images, setImages] = useState([]); // Store images in state
  const [loading, setLoading] = useState(true); // Track loading state

  useEffect(() => {
    // Fetch images for the person with the given id
    fetch(`https://api.themoviedb.org/3/person/${id}/images?api_key=679c30a6c66339606d6bb5b413ccb55c`)
      .then((res) => res.json()) // Convert response to JSON
      .then((data) => {
        setImages(data.profiles || []); // Store the profiles in state
        setLoading(false); // Stop loading
      })
      .catch((err) => {
        console.error("Error fetching images:", err);
        setLoading(false); // Stop loading on error
      });
  }, [id]); // This effect runs whenever the id changes

  return (
    <div>
      <h3>Images of this person:</h3>
      
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {images.length === 0 ? (
            <p>No images available for this person.</p>
          ) : (
            images.map((image) => (
              <img
                key={image.file_path}
                src={`https://image.tmdb.org/t/p/w185${image.file_path}`} // Use the file_path to generate the image URL
              />
            ))
          )}
        </div>
    </div>
  );
}

export default ImagesFor;

import React from "react";
import Masonry from "react-masonry-css";

const photos = [
  "/img/images/about_img01.jpg",
  "/img/images/apartment-cleaning.jpg",
  "/img/images/steam-carpet.jpg",
  "/img/images/apartment-cleaning.jpg",
  "/img/images/download_bg.jpg",
  "/img/images/estimate_img.jpg",
  "/img/images/post-construction-cleaning.png",
  "/img/images/steam-carpet.jpg",
  // Add more images
];

const MyGallery = () => {
  const breakpointColumnsObj = {
    default: 3, // 3 columns
    1100: 2,    // 2 columns for screens < 1100px
    700: 1      // 1 column for screens < 700px
  };

  return (
    <div>
      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="my-masonry-grid"
        columnClassName="my-masonry-grid_column"
      >
        {photos.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Cleaning work ${index + 1}`}
            style={{ width: "100%", cursor: "pointer", marginBottom: "10px" }}
            //onClick={() => openLightbox(index)}
          />
        ))}
      </Masonry>

     
    </div>
  );
};

export default MyGallery;

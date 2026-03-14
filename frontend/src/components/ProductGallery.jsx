// export default function ProductGallery({ images, selectedVariant }) {
//   const selectedImage = images[selectedVariant];

//   return (
//     <div className="flex gap-6">
//       {/* thumbnails */}

//       <div className="flex flex-col gap-3">
//         {images.map((img, i) => (
//           <img key={i} src={`/images/${img}`} className="w-16 border rounded" />
//         ))}
//       </div>

//       {/* main image */}

//       <img
//         src={`/images/${selectedImage}`}
//         className="w-[350px] object-contain"
//       />
//     </div>
//   );
// }





import { useState } from "react";

export default function ProductGallery({ image }) {
  const [selected, setSelected] = useState(image);

  if (!image) return null;

  const imgPath = `/images/${selected}`;

  return (
    <div className="flex gap-4">
      <div className="flex flex-col gap-3">
        {[image, image, image].map((img, index) => {
          const thumbPath = `/images/${img}`;

          return (
            <img
              key={index}
              src={thumbPath}
              alt="thumb"
              className="w-16 h-16 object-contain border cursor-pointer"
              onClick={() => setSelected(img)}
            />
          );
        })}
      </div>

      <div>
        <img src={imgPath} alt="product" className="w-[400px] object-contain" />
      </div>
    </div>
  );
}

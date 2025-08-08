import { useEffect, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchImages } from './features/images/imageSlice';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { images, loading, page } = useSelector((state) => state.images);

  const observer = useRef();
  const lastImageElementRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          dispatch(fetchImages(page));
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading, page, dispatch]
  );

  useEffect(() => {
    dispatch(fetchImages(page));
  }, [dispatch, page]);

  return (
    <div className="App">
      <h1>Infinite Scroll</h1>
      <div className="image-grid">
        {images.map((image, index) => {
          if (images.length === index + 1) {
            return (
              <div ref={lastImageElementRef} key={image.id}>
                <img src={image.download_url} alt={image.author} />
              </div>
            );
          } else {
            return (
              <div key={image.id}>
                <img src={image.download_url} alt={image.author} />
              </div>
            );
          }
        })}
      </div>
      {loading && <h2>Loading...</h2>}
    </div>
  );
}

export default App;
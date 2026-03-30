import React, { useEffect, useRef, useState } from "react";

// 🔹 Mock API (fake backend)
const mockApi = (page, limit = 10) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const start = (page - 1) * limit;
      const end = start + limit;

      // simulate total 50 records
      const total = 500;

      if (start >= total) {
        resolve([]);
      } else {
        const data = Array.from({ length: limit }, (_, i) => ({
          id: start + i + 1,
          title: `Item ${start + i + 1}`,
        }));
        resolve(data);
      }
    }, 800); // simulate network delay
  });
};

export default function InfiniteScrollMock() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const observer = useRef();
  const lastElementRef = useRef();

  // 🔹 Fetch data
  const fetchData = async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    const newData = await mockApi(page);

    if (newData.length === 0) {
      setHasMore(false);
    } else {
      setData((prev) => [...prev, ...newData]);
      setPage((prev) => prev + 1);
    }

    setLoading(false);
  };

  // 🔹 Initial load
  useEffect(() => {
    fetchData();
  }, []);

  // 🔹 Intersection Observer
  useEffect(() => {
    if (loading) return;

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        fetchData();
      }
    });

    if (lastElementRef.current) {
      observer.current.observe(lastElementRef.current);
    }
  }, [loading, hasMore]);

  return (
    <div style={{ padding: "20px",height: "50vh", overflow: "auto" }}>
      <h2>Infinite Scroll (Mock API)</h2>

      {data.map((item, index) => {
        if (index === data.length - 1) {
          return (
            <p ref={lastElementRef} key={item.id}>
              {item.title}
            </p>
          );
        }
        return <p key={item.id}>{item.title}</p>;
      })}

      {loading && <p>Loading...</p>}
      {!hasMore && <p>No more data</p>}
    </div>
  );
}
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { createClient } from '@sanity/client'

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
}

const client = createClient({
  projectId: 'your-project-id',
  dataset: 'production',
  apiVersion: '2022-03-25',
  token: 'your-sanity-token',
  useCdn: true
})

export default function Studio() {
  const router = useRouter();
  const [data, setData] = useState<Product[]>([]);

  useEffect(() => {
    client.fetch(`*[_type == 'product'] { _id, name, description, price }`).then(setData);
  }, []);

  if (data.length === 0) return <div>Loading...</div>;

  return (
    <div>
      <h1>Sanity Studio</h1>
      <ul>
        {data?.map((product) => (
          <li key={product?._id}>{product?.name}</li>
        ))}
      </ul>
    </div>
  );
}

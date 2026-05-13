import Head from 'next/head';
import Link from 'next/link';
import Layout, { siteTitle } from '../components/layout';
import { getSortedPostsData } from '../lib/posts';
import Date from '../components/date';

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}

export default function Home({ allPostsData }) {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>

      <section style={{ marginBottom: '2rem' }}>
        <p style={{ fontSize: '1.1rem', color: '#555' }}>
          Xin chào! Đây là blog Next.js của tôi.
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#111' }}>
          📝 Blog
        </h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {allPostsData.map(({ id, date, title }) => (
            <li key={id} style={{
              background: '#fff',
              border: '1px solid #eaeaea',
              borderRadius: '8px',
              padding: '1rem 1.25rem',
              marginBottom: '1rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }}>
              <Link href={`/posts/${id}`} style={{ fontSize: '1.1rem', fontWeight: '600' }}>
                {title}
              </Link>
              <br />
              <small style={{ color: '#666', fontSize: '0.85rem' }}>
                <Date dateString={date} />
              </small>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
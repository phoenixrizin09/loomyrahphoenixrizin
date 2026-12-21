import Link from 'next/link';
import Header from '../../../components/Header';
import SEO from '../../../components/SEO';

const postContent = {
  'introducing-phoenixrizin-revamped': {
    title: 'Introducing phoenixrizin revamped: LOOMYRAH, memes, creativity',
    date: 'December 21, 2026',
    author: 'PhoenixRizin09',
    readTime: '4 min read',
    hero: 'phoenixrizin-revamped',
    sections: [
      {
        type: 'text',
        content: `A new chapter.

LOOMYRAH is born from injured worker activism, creative resistance, and the flat-out refusal to let broken systems define our stories. This isn't a corporate platform. It's personal. It's mine. It's ours.

I'm PhoenixRizin09 — injured worker, advocate, maker of 3mpwrapr, and creator of LOOMYRAH.`

      },
      {
        type: 'heading',
        content: 'Two Recognizable Signatures'
      },
      {
        type: 'text',
        content: `LOOMYRAH has two signatures:

**🔥 PhoenixRizin09's Creative Voice** — Memes, satire, art, and creative resistance that make people stop and think. Personal expression as advocacy — honest, unfiltered, human.

**👁️ The All-Seeing Eye's Watchful Perspective** — Research, evidence, and institutional scrutiny that make people look closer. Accountability through documentation, transparency, and questions that won't go away.

One makes people stop and think. The other makes people look closer. Together, they are LOOMYRAH.`

      },
      {
        type: 'heading',
        content: 'Why I Make My Own Memes'
      },
      {
        type: 'text',
        content: `Memes aren't decoration here. They're creative voice. They're social commentary. They're advocacy.

When you've been denied, dismissed, and pushed through a system that treats you like a file number, humour becomes a weapon. A meme can say in one image what takes 2,000 words to explain in bureaucratic language. It can make someone feel seen when they've felt invisible for years.

All 344 memes in the LOOMYRAH gallery are ones I made. Each one is a small act of creative resistance. Each one says: I'm still here. I'm still fighting. And I'm not doing it alone.`

      },
      {
        type: 'heading',
        content: 'A Smidge About 3mpwrapp'
      },
      {
        type: 'text',
        content: `LOOMYRAH is my personal activism platform. But it's connected — in spirit and in values — to 3mpwrapp, the justice workflow app I'm building for injured workers and persons with disabilities.

3mpwrapp is the practical tool. LOOMYRAH is the voice. Both serve the same communities: injured workers, disability advocates, seniors, veterans, and everyone the system has forgotten.

They're separate projects with separate identities. But they share the same compass: justice without barriers, accountability without exceptions.`

      },
      {
        type: 'heading',
        content: 'What Comes Next'
      },
      {
        type: 'text',
        content: `LOOMYRAH is just getting started. There will be more memes, more investigations, more uncomfortable truths, and more conversations that matter.

This is PhoenixRizin09's creative voice. And it's only getting louder.`

      },
    ],
  },
};

export default function BlogPost({ post, slug }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #050505 0%, #001a1a 50%, #050505 100%)',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 'clamp(1rem, 4vw, 2rem)'
    }} id="main-content">
      <Header active="/blog" />
      <SEO
        title={post.title}
        description={post.sections.find(s => s.type === 'text')?.content.slice(0, 160) || ''}
        image={`/images/og-${post.hero}.png`}
        url={`/blog/${slug}`}
      />

      <Link href="/blog" style={{
        color: '#B99AEF',
        textDecoration: 'none',
        marginBottom: '2rem',
        display: 'inline-block'
      }}>
        ← Back to Blog
      </Link>

      <div style={{
        textAlign: 'center',
        marginBottom: '3rem'
      }}>
        <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>📝</div>
        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: '900',
          marginBottom: '0.5rem',
          color: '#B99AEF'
        }}>
          {post.title}
        </h1>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
          marginBottom: '1rem',
          fontSize: '0.9rem',
          color: '#888'
        }}>
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
          <span>•</span>
          <span>{post.author}</span>
        </div>
      </div>

      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        lineHeight: 1.8,
        color: '#B99AEF',
        fontSize: '1.1rem'
      }}>
        {post.sections.map((section, i) => {
          if (section.type === 'heading') {
            return (
              <h2 key={i} style={{
                color: '#D9B66F',
                marginTop: '2rem',
                marginBottom: '1rem',
                fontSize: '1.75rem'
              }}>
                {section.content}
              </h2>
            );
          }
          return (
            <p key={i} style={{
              marginBottom: '1.5rem',
              color: '#F3F0F8',
              lineHeight: 1.8,
              whiteSpace: 'pre-line'
            }}>
              {section.content}
            </p>
          );
        })}
      </div>

      <div style={{
        maxWidth: '800px',
        margin: '3rem auto',
        padding: '2rem',
        background: 'rgba(86, 50, 138, 0.08)',
        border: '1px solid rgba(86, 50, 138, 0.2)',
        borderRadius: '15px',
        textAlign: 'center'
      }}>
        <p style={{ color: '#B99AEF', fontWeight: 'bold', marginBottom: '0.5rem' }}>
          Share this post
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <a href={`https://x.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=https://loomyrahphoenixrizin.pages.dev/blog/${slug}`} target="_blank" rel="noopener noreferrer" style={{
            padding: '0.75rem 1rem',
            background: 'transparent',
            border: '1px solid #42C8C1',
            borderRadius: '6px',
            color: '#42C8C1',
            textDecoration: 'none',
            fontSize: '0.9rem'
          }}>
            𝕏
          </a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=https://loomyrahphoenixrizin.pages.dev/blog/${slug}`} target="_blank" rel="noopener noreferrer" style={{
            padding: '0.75rem 1rem',
            background: 'transparent',
            border: '1px solid #56328A',
            borderRadius: '6px',
            color: '#56328A',
            textDecoration: 'none',
            fontSize: '0.9rem'
          }}>
            📘
          </a>
          <a href={`https://bsky.app/intent/compose?text=${encodeURIComponent(post.title)}%20https://loomyrahphoenixrizin.pages.dev/blog/${slug}`} target="_blank" rel="noopener noreferrer" style={{
            padding: '0.75rem 1rem',
            background: 'transparent',
            border: '1px solid #56328A',
            borderRadius: '6px',
            color: '#56328A',
            textDecoration: 'none',
            fontSize: '0.9rem'
          }}>
            🦋
          </a>
          <a href={`mailto:?subject=${encodeURIComponent(post.title)}&body=Check%20out%20this%20post%20on%20LOOMYRAH:%20https://loomyrahphoenixrizin.pages.dev/blog/${slug}`} style={{
            padding: '0.75rem 1rem',
            background: 'transparent',
            border: '1px solid #42C8C1',
            borderRadius: '6px',
            color: '#42C8C1',
            textDecoration: 'none',
            fontSize: '0.9rem'
          }}>
            ✉️
          </a>
        </div>
      </div>
    </div>
  );
}

export async function getStaticPaths() {
  return {
    paths: Object.keys(postContent).map((slug) => ({
      params: { slug },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const slug = params.slug;
  const post = postContent[slug];

  if (!post) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      post,
      slug,
    },
  };
}

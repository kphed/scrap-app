import { memo } from 'react';
import Error from 'next/error';
import { Container } from '@mui/material';
import { Layout as DocsLayout } from '../../layouts/docs';
import { ArticleContent } from '../../sections/docs/article-content';
import { getArticle, getArticles } from '../../utils/docs';

export const getStaticPaths = () => {
  const articles = getArticles(['slug']);

  const paths = articles.reduce((acc, article) => {
    if (typeof article.slug !== 'undefined') {
      acc.push({
        params: {
          slug: article.slug,
        },
      });
    }

    return acc;
  }, []);

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps = ({ params }) => {
  const { slug } = params;

  const article = getArticle(slug, ['content', 'slug', 'title']);

  return {
    props: {
      article,
    },
  };
};

const Docs = ({ article }) => {
  if (!article) {
    return <Error statusCode={404} />;
  }

  return (
    <DocsLayout>
      <Container
        maxWidth="lg"
        sx={{ pb: '120px' }}
      >
        <ArticleContent content={article.content || ''} />
      </Container>
    </DocsLayout>
  );
};

export default memo(Docs);

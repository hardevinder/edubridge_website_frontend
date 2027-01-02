import RolePage from '../../components/roles/RolePage';
import { roleMap, roles } from '../../data/roleCatalog';
import { leadership } from '../../data/roles/leadership';
import { academic } from '../../data/roles/academic';
import { operations } from '../../data/roles/operations';
import { college } from '../../data/roles/college';
import { community } from '../../data/roles/community';

export default function RoleDetail({ role, content }) {
  return <RolePage key={role.slug} role={role} c={content} />;
}

export async function getStaticPaths() {
  return { paths: roles.map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
  const all = { ...leadership, ...academic, ...operations, ...college, ...community };
  const { slug, title, category, where, people } = roleMap[params.slug];
  return { props: { role: { slug, title, category, where, people }, content: all[slug] } };
}

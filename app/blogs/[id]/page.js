import getBlog from "@/lib/getBlog";

export default async function BlogPage({ params }) {
  const { id } = await params;
  const blogPromise = await getBlog(id);

  const blog = await blogPromise;

  return <div className="mt-6">
    <h1>The blog ID is: {id}</h1>
    <p>{blog.title}</p>
  </div>;
}

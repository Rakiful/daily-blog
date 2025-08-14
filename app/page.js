import getAllBlogs from "@/lib/getAllBlog";
import Link from "next/link";

export default async function Home() {
  const blogs = await getAllBlogs();
  return (
    <main>
      <div
        className="container mx-auto rounded-4xl mt-5"
        style={{
          backgroundImage: `url("https://newbreak.church/wp-content/uploads/2021/08/qofjunxy9ly.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "200px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
        }}
      >
        <h1 className="text-6xl font-black">Read Our Blog</h1>
      </div>

      <div className="container mx-auto grid grid-cols-3 gap-20 my-10">
        {blogs.map((item, i) => (
          <div key={i} className="card bg-base-100 shadow-sm">
            <figure>
              <img
                src="https://images.pexels.com/photos/262508/pexels-photo-262508.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
                alt="Blogs"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{item.title}</h2>
              <p>
                A card component has a figure, a body part, and inside body
                there are title and actions parts
              </p>
              <div className="card-actions justify-end">
                <Link href={`/blogs/${item.id}`} className="btn bg-black text-white">Read this Blog</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

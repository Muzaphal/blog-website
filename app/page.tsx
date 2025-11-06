import Image from "next/image";
import { client } from "@/sanity/lib/client";
import Link from "next/link";

export interface Blog {
  heading: string;
  description: string;
  slug: string;
  imageUrl: string;
}

export default async function Home() {

  const data:Blog[] = await  client.fetch(`*[_type == 'blog']{
  heading,
    description,
    'slug':slug.current,
    'imageUrl':image.asset->url
}`)

  return (
   <main className="h-screen flex justify-center items-center flex-col">

    <div className="text-yellow-700 text-bold text-5xl p-2 text-center">
      BlogWeb
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {
        data.map((blog, index) => {
          return (
             <Link key={index} href={`/blog/${blog.slug}`}>     
    <div className="p-2 shadow-lg rounded-md max-w-[13rem] hover:scale-105 active:scale-100 transition-all cursor-pointer">
      <Image 
        src={blog.imageUrl} 
        alt="abc"
        height={300} 
        width={200} 
      />
      <div className="p-2">
        <h2 className="text-xl font-bold"> 
          {blog.heading}
        </h2>
        <p className="text-sm line-clamp-2 ">
          {blog.description}
        </p>
      </div>
    </div>
    </Link>
          )
        })
      }
    </div>

    <div>
    </div>      
   </main>
  );
}

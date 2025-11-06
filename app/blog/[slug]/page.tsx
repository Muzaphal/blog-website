// import React from 'react'
// import Image from 'next/image'
// import { client } from '@/sanity/lib/client'
// import { Blog } from '@/app/page'

// interface Params{
//     params: {
//         slug:string
//     }
// }

// const BlogPost = async (params:Params) => {

//     const { slug } = await params.params;

//   const data:Blog = await  client.fetch(`*[_type == 'blog' && slug.current == $slug]{
//     heading,
//       description,
//       'slug':slug.current,
//       'imageUrl':image.asset->url  
//   }`,
//     {slug}
// ); 

//   return (
//     <main>
//         <div>
//             <Image src={data.imageUrl} alt={data.heading} height={600} width={600} />
//         </div>
//         <div>
//             <h2>
//                 {data.heading}
//             </h2>
//             <p>
//                 {data.description}
//             </p>
//         </div>
//     </main>
//   )
// }

// export default BlogPost


import { client } from "@/sanity/lib/client";
import { Blog } from "@/app/page";
import { PortableText } from "next-sanity";

const BlogPost = async (props: { params: Promise<{ slug: string }> }) => {
  const { slug } = await props.params; // ✅ unwrap params

  const data: Blog = await client.fetch(
    `*[_type == "blog" && slug.current == $slug][0]{
      heading,
      description,
      'slug': slug.current,
      'imageUrl': image.asset->url
    }`,
    { slug } // ✅ provide slug here
  );

  return (
    <main className=" max-w-5xl my-20 shadow-xl rounded-lg mx-auto p-4 flex flex-col gap-4 items-center">
      {data.imageUrl && (
        <img
          src={data.imageUrl}
          alt={data.heading}
          className="rounded-lg object-cover h-[20rem]"
        />
      )}
      <h2 className="text-3xl font-bold mb-10">{data.heading}</h2>
      <p className="text-lg">
        {data.description}
      </p>
    </main>
  );
};

export default BlogPost;

import Image from "next/image";

export default function PostCard({ post }) {
  return (
    <div className="border rounded bg-white max-w-lg">
      <Image
        src={post.image_url}
        alt="post image"
        width={500}
        height={500}
        className="w-full"
      />

      <div className="p-3">
        <p className="font-semibold">{post.caption}</p>
        <p className="text-sm text-gray-500">
          {new Date(post.created_at).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}

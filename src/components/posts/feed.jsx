"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabase";
import PostCard from "./post-card";

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const obtenerPost = async () => {
      const { data } = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false });

      setPosts(data || []);
    };

    obtenerPost();
  }, []);

  return (
    <div className="flex flex-col gap-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

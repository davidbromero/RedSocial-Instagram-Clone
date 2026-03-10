"use client";

import { useState } from "react";
import { supabase } from "@/utils/supabase";

export default function CreatePost({ user }) {
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState("");

  const crearPost = async () => {
    if (!image) return;

    const fileName = Date.now() + "-" + image.name;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("posts")
      .upload(fileName, image);

    if (uploadError) {
      collectRoutesUsingEdgeRuntime.log(uploadError);
      return;
    }

    const imageUrl = supabase.storage.from("posts").getPublicUrl(fileName)
      .data.publicUrl;
    await supabase.from("posts").insert([
      {
        user_id: user.id,
        image_url: imageUrl,
        caption: caption,
      },
    ]);
    setCaption("");
  };

  return (
    <div className="flex flex-col gap-3 p-4 border rounded w-96">
      <input type="file" onChange={(e) => setImage(e.target.filr[0])} />
      <input
        type="text"
        placeholder="Escribe una decripción"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      />
      <button className="bg-blue-500 text-white p-2 rounded">Publicar</button>
    </div>
  );
}

"use client";

import * as React from "react";
import Image from "next/image";
import { Eye, Trash2 } from "lucide-react";
import { blogPosts as seedPosts } from "@/lib/data/blog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import Link from "next/link";

export default function AdminBlogPage() {
  const [posts, setPosts] = React.useState(seedPosts);
  const { toast } = useToast();

  return (
    <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="bg-navy-50/50 text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="px-5 py-3">Post</th>
            <th className="px-5 py-3">Category</th>
            <th className="px-5 py-3">Author</th>
            <th className="px-5 py-3">Published</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.slug} className="border-t border-navy-50">
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg">
                    <Image src={post.coverImage} alt={post.title} fill sizes="56px" className="object-cover" />
                  </div>
                  <p className="line-clamp-2 max-w-xs font-medium text-navy-900">{post.title}</p>
                </div>
              </td>
              <td className="px-5 py-3.5"><Badge variant="soft">{post.category}</Badge></td>
              <td className="px-5 py-3.5 text-muted-foreground">{post.author}</td>
              <td className="px-5 py-3.5 text-muted-foreground">{formatDate(post.publishedAt)}</td>
              <td className="px-5 py-3.5">
                <div className="flex items-center justify-end gap-1.5">
                  <Button variant="ghost" size="icon" asChild>
                    <Link href={`/blog/${post.slug}`} target="_blank" aria-label="View post">
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setPosts((prev) => prev.filter((p) => p.slug !== post.slug));
                      toast("Post removed", post.title);
                    }}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

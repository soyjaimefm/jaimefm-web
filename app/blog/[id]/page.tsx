import { getFileBySlug, getAllFilesMetadata } from "@/lib/mdx";
import { MDXRemote } from 'next-mdx-remote/rsc';
import MDXComponents from "@/components/MDXComponents";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import Image from "next/image";
import type { Metadata } from 'next'

type Props = {
    params: Promise<{ id: string }>
}

const rehypeOptions = {
    theme: 'one-dark-pro'
}

const mdxOptions: any = {

    remarkPlugins: [[remarkGfm]],
    rehypePlugins: [[rehypePrettyCode, rehypeOptions]],
}

export async function generateStaticParams() {
    const postsData = getAllFilesMetadata();
    return postsData.map((post) => ({
        id: post.slug,
    }));
}

export async function generateMetadata(
    { params }: Props
): Promise<Metadata> {
    const { id } = await params;
    const { meta } = getFileBySlug(id);

    return {
        title: meta.title,
        description: meta.description,
        keywords: meta.tags,
        openGraph: {
            title: meta.title,
            description: meta.description
        }
    }
}


export default async function Post({ params }: Props) {
    const { id } = await params;
    const { content, meta } = await getFileBySlug(id);
    const { heroImage, title } = meta;

    return (
        <div className="prose dark:prose-invert lg:prose-xl mx-auto px-4 py-12">
            <div className="overflow-hidden mb-2">
                {
                    heroImage && (
                        <figure className="max-w-xl w-auto h-auto object-cover mx-auto">
                            <Image
                                className="rounded-lg"
                                src={heroImage}
                                alt={title}
                                width={960}
                                height={480}
                                decoding="async"
                                loading="lazy"
                            />
                        </figure>
                    )
                }
            </div>
            {/* blockJS: false so the posts' inline style={{...}} attributes still render;
                blockDangerousJS stays on (default). Only safe because the MDX lives in this repo. */}
            <MDXRemote
                source={content}
                options={{ mdxOptions, blockJS: false, blockDangerousJS: true }}
                components={MDXComponents}
            />
        </div>
    )
}
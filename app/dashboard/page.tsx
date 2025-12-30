import Link from 'next/link';
import PostCard from '../../components/PostCard';
import { PostType } from '../../lib/posts';
import { fetchPosts } from '@/lib/data/fetchPost';
import CardCustom from '@/components/CardCustom';

export default async function DashboardPage() {

    const posts = await fetchPosts();

    return (

        <div className="grid grid-cols-4 gap-1 cursor-pointer p-1.5 items-center justify-between">
            {
                posts.map((post) => (

                    <Link href={`dashboard/blog/${post.id}`} key={post.id} >
                        <CardCustom key={post.id}
                            userId={post.userId}
                            id={post.id}
                            title={post.title}
                            body={post.body}
                        >
                        </CardCustom>
                    </Link>

                ))
            }
        </div>
    );
}
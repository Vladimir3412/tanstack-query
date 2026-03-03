import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from './../api/api';




type Post = {
  id: number,
  title: string,
  views: number
}


function getPosts() {
  return api.get<Post[]>('/posts').then((res) => res.data)
}

// function getAuthData() {
//   return new Promise((res) => {
//     setTimeout(() => res({ userData: {} }), 1500);
//   })
// }

// function getPostById(id: number) {
//   return api.get<Post>(`/posts/${id}`).then((res) => res.data)
// }

function PostLits() {
  const queryClient =  useQueryClient()

  const { data: posts, isFetching, isLoading, isPending, refetch} = useQuery({
    queryKey: ['posts'],
    queryFn: getPosts,
    retry: false,
  })

  
  // const invalidatePosts = () => {
  //   queryClient.invalidateQueries({ 
  //     queryKey: ['posts']
  //   })
  //   // помечает данные как устаревшие (stale) + необязательно запускает запрос
  // }

  // const refetchPosts = () => {
  //   queryClient.refetchQueries({
  //     queryKey: ['posts']
  //   }) // запускает запрос немедленно
  // }

  // const resetQueries = () => {
  //   // например при выходе из системы, чтоб фулл стереть данные о пользователи
  //   queryClient.resetQueries({
  //     queryKey: ['posts']
  //   }) // сбросит состояние, удаляет данные из кэша
  // }
  return (
    <div>
      <button onClick={() => refetch()} className="bg-emerald-400 p-1 rounded-sm">INVALIDATE</button>


      {isFetching && <div>isFetching...</div>}
      {isLoading && <div>isLoading...</div>}
      {isPending && <div>isPending...</div>}

      {posts?.map(post => (
        <div key={post.id}>{post.id}.{post.title} {post.views}</div>
      ))}


    </div>
  )
}

export const PostsPage = () => {
  return (
    <div className="flex flex-col gap-4">
      <PostLits/>
    </div>
  );
};

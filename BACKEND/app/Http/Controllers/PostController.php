<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use App\Models\PostAttachment;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class PostController extends Controller
{
    //

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'caption' => 'required',
            'attachments' => 'required | array',
            'attachments.*' => 'mimes:jpg, jpeg,webp, png, gif'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Invalid field',
                'errors' => $validator->errors(),
            ], 422);


        }

        $post = Post::create([
            'caption' => $request->caption,
            'user_id' => Auth::user()->id
        ]);

        foreach ($request->file('attachments') as $index => $item) {
            $name = Str::uuid() . '.' . $item->getOriginalClientExtension();
            $path = '/post';
            $item->storeAs('public' . $path, $name);


            PostAttachment::create([
                'post_id' => $post->id,
                'storage_path' => $path . '/' . $name
            ]);

        }

        return response()->json([
            'message' => 'Create post success'
        ], 201);
    }

    public function destroy($id)
    {
        $post = Post::whereId($id)->first();

        if (!$post) {
            return response()->json([
                'message' => 'Post not found',
            ], 404);
        }



        if ($post->user_id != Auth::user()->id) {
            return response()->json([
                'message' => 'Forbidden access'
            ], 403);
        }


        $post->delete();

        return response()->json([
        ], 204);
    }

    public function index()
    {
        $validator = Validator::make(\request()->only(['page', 'size']), [
            'page' => 'numeric|min:0',
            'size' => 'numeric|min:1'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Invalid field',
                'errors' => $validator->errors(),
            ], 422);
        }

        $page = \request()->input('page', 0);
        $size = \request()->input('size', 10);

        $user = Auth::user();
        $posts = Post::with('user', 'attachments')->whereIn('user_id', $user->following_id)->orderBy('created_at', 'desc')->get()->values();

        foreach ($posts as $index => $post) {
            foreach ($post->attachments as $index => $item) {
                $item->makeHidden('post_id');
            }
        }

        return response()->json([
            'page' => $page,
            'size' => $size,
            'posts' => $posts->slice($page * $size, $size)->values(),
        ]);
    }
}

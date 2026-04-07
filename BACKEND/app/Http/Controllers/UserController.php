<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Follow;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    public function index()
    {
        $users = User::whereNotIn('id', Auth::user()->following_id)->whereNotIn('id', [Auth::user()->id])->get();


        foreach ($users as $index => $user) {
            $user->updated_at = null;
        }
        return response()->json([
            'users' => $users
        ]);
    }

    public function show($username)
    {
        $user = User::with('posts.attachments')->whereUsername($username)->first();


        if ($user !== null) {
            $user->append(['posts_count', 'followers_count', 'following_count']);
        } else {
            // Tangani kasus di mana $user adalah null
            return response()->json([
                'message' => 'User not found'
            ], 404);
        }



        foreach ($user->posts as $index => $post) {

            $post->makeHidden('user_id');
            foreach ($post->attachments as $index => $attachment) {
                $attachment->makeHidden('post_id');
            }
        }


        $following = Follow::whereFollowerId(Auth::user()->id)->whereFollowingId($user->id)->first();


        if (!$following) {
            $user->following_status = 'not-following';
        } else if (!$following->is_accepted) {
            $user->following_status = 'requested';
        } else {
            $user->following_status = 'following';
        }


        $user->is_your_account = $user->id === Auth::user()->id;
        return response()->json($user);


    }
}

<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Follow;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class FollowingController extends Controller
{
    public function store($username)
    {
        $target = User::whereUsername($username)->first();

        $user = Auth::user();
        if (!$target) {
            return response()->json([
                'message' => 'User not found'
            ], 404);
        }

        if ($target->id === $user->id) {
            return response()->json([
                'message' => 'You are not allowed to follow yourself',
            ], 422);
        }

        $following = Follow::whereFollowerId($user->id)->whereFollowingId($target->id)->first();


        if ($following) {
            return response()->json([
                'message' => 'You are already followed',
                'status' => $following->is_accepted ? 'following' : 'requested'
            ], 422);
        }

        $follow = Follow::create([
            'follower_id' => $user->id,
            'following_id' => $target->id,
            'is_accepted' => $target->is_private ? false : true,
        ]);

        return response()->json([
            'message' => 'Follow success',
            'status' => $follow->is_accepted ? 'following' : 'requested'
        ]);
    }

    public function destroy($username)
    {
        $target = User::whereUsername($username)->first();
        $user = Auth::user();

        if (!$target) {
            return response()->json([
                'message' => 'User not found'
            ], 404);
        }

        if ($target->id === $user->id) {
            return response()->json([
                'message' => 'You are not allowed to unfollow yourself',
            ], 422);
        }

        $following = Follow::whereFollowerId($user->id)->whereFollowingId($target->id)->first();

        if (!$following) {
            return response()->json([
                'message' => 'You are not following the user',
            ], 422);
        }

        $following->delete();
        return response()->json([], 204);
    }

    public function index()
    {
        $followingUsers = Auth::user()->following()->get()->map(function ($user) {
            $user->makeHidden('pivot');
            $following = Follow::whereFollowerId(Auth::user()->id)->whereFollowingId($user->id)->first();
            $user->is_requested = @$following->is_accepted ? false : true;
            return $user;
        });


        return response()->json([
            'following' => $followingUsers
        ]);
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Follow;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class FollowerController extends Controller
{

    public function store($username)
    {
        $target = User::whereUsername($username)->first();

        if (!$target) {
            return response()->json([
                'message' => 'User not found'
            ], 404);
        }

        $follow = Follow::whereFollowerId($target->id)->whereFollowingId(Auth::user()->id)->first();




        if (!$follow) {
            return response()->json([
                'message' => 'The user is not following you'
            ], 422);
        }


        if ($follow->is_accepted) {
            return response()->json([
                'message' => 'Follow request is already accepted',

            ], 422);
        }

        $follow->update([
            'is_accepted' => true
        ]);

        return response()->json([
            'message' => 'Follow request accepted'
        ]);
    }

    public function index($username)
    {
        $user = User::whereUsername($username)->first();

        if (!$user) {
            return response()->json([
                'message' => 'User not found'
            ], 404);
        }

        $followerUsers = $user->follower()->get()->map(function ($item) use (&$user) {
            $item->makeHidden('pivot');
            $following = Follow::whereFollowingId($user->id)->whereFollowerId($item->id)->first();

            $item->is_requested = @$following->is_accepted ? false : true;
            return $item;
        });

        return response()->json([
            'followers' => $followerUsers
        ]);
    }
}

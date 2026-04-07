<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */

    protected $guarded = [];
    public $timestamps = false;

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
    ];


    // relatishipn
    public function following()
    {
        return $this->belongsToMany(User::class, 'follow', 'follower_id', 'following_id');
    }

    public function posts()
    {
        return $this->hasMany(Post::class, 'user_id', 'id');
    }

    public function follower()
    {
        return $this->belongsToMany(User::class, 'follow', 'following_id', 'follower_id');
    }


    public function getFollowingIdAttribute()
    {
        return $this->following()->get()->pluck('id');
    }

    public function getFollowerNotAcceptedIdAttribute()
    {
        return $this->follower()->whereIsAccepted(false)->get();
    }


    public function getFollowersCountAttribute()
    {
        return $this->follower()->get()->count();
    }

    public function getFollowingCountAttribute()
    {
        return $this->following()->get()->count();
    }

    public function getPostsCountAttribute()
    {
        return $this->posts()->get()->count();
    }
}

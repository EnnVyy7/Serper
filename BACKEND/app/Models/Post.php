<?php

namespace App\Models;

use App\Models\PostAttachment;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Post extends Model
{
    use HasFactory;

    protected $guarded = [];
    public $timestamps = false;


    // relationship

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }


    public function attachments()
    {
        return $this->hasMany(PostAttachment::class, 'post_id', 'id');
    }


}

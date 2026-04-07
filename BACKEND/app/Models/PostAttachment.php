<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PostAttachment extends Model
{
    use HasFactory;
    protected $guarded = [];
    public $timestamps = false;

    public function getStoragePathAttribute($value)
    {
        return url('/public/storage/' . $value);
    }

}

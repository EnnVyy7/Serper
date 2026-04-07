<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\FollowerController;
use App\Http\Controllers\FollowingController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::prefix('v1')->group(function () {
    Route::post('auth/register', [AuthController::class, "register"]);
    Route::post('auth/login', [Authcontroller::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('auth/logout', [AuthController::class, 'logout']);

        Route::resource('posts', PostController::class);

        Route::post('users/{username}/follow', [FollowingController::class, 'store']);

        Route::delete('users/{username}/unfollow', [FollowingController::class, 'destroy']);

        Route::get('following', [FollowingController::class, 'index']);

        Route::put('users/{username}/accept', [FollowerController::class, 'store']);

        Route::get('users/{username}/followers', [FollowerController::class, 'index']);


        Route::get('users', [UserController::class, 'index']);

        Route::get('users/{username}', [UserController::class, 'show']);
    });
});

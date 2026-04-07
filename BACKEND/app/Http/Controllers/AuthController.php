<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'full_name' => 'required',
            'bio' => 'required|max:100',
            'username' => 'required|min:3|unique:users,username|regex:/^[a-zA-Z0-9_.]+$/',
            'password' => 'required|min:6',
            'is_private' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Invalid field',
                'errors' => $validator->errors(),
            ], 422);
        }

        $data = $request->only(['full_name', 'bio', 'username', 'is_private']);
        $data['password'] = Hash::make($request->password);



        $user = User::create($data);
        $token = $user->createToken('token_login')->plainTextToken;


        return response()->json([
            'message' => 'Register success',
            'token' => $token,
            'user' => $user,
        ], 201);
    }

    public function login(Request $request)
    {
        if (!Auth::attempt($request->only(['username', 'password']))) {
            return response()->json([
                'message' => 'Wrong username or password'
            ], 401);
        }


        $user = Auth::user();
        $token = $user->createToken('token_login')->plainTextToken;
        $user['created_at'] = $user->created_at;


        return response()->json([
            'message' => 'Login success',
            'token' => $token,
            'user' => $user,
        ], 200);
    }


    public function logout()
    {
        $user = Auth::user();

        $user->tokens()->delete();

        return response()->json([
            'message' => 'Logout success'
        ]);
    }
}

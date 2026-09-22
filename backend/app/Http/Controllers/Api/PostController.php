<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PostController extends Controller
{
    public function index(Request $request)
    {
        $query = Post::query();
        if (!$request->user()) {
            $query->where('status', 'PUBLISHED');
        }
        $posts = $query->orderBy('created_at', 'desc')->get();
        return response()->json(['posts' => $posts]);
    }

    public function show($slugOrId)
    {
        $post = Post::where('slug', $slugOrId)->orWhere('id', $slugOrId)->firstOrFail();
        return response()->json(['post' => $post]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string|max:100',
            'content' => 'required|string',
            'excerpt' => 'nullable|string',
            'cover_image' => 'nullable|string',
            'author' => 'nullable|string',
            'status' => 'nullable|string',
        ]);

        $validated['slug'] = Str::slug($validated['title']) . '-' . rand(100, 999);
        $validated['status'] = $validated['status'] ?? 'PUBLISHED';
        $validated['author'] = $validated['author'] ?? 'Direction FBCOM';
        $post = Post::create($validated);

        return response()->json(['message' => 'Annonce créée avec succès', 'post' => $post], 201);
    }

    public function update(Request $request, $id)
    {
        $post = Post::findOrFail($id);
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string|max:100',
            'content' => 'required|string',
            'excerpt' => 'nullable|string',
            'cover_image' => 'nullable|string',
            'author' => 'nullable|string',
            'status' => 'nullable|string',
        ]);

        $post->update($validated);
        return response()->json(['message' => 'Annonce mise à jour', 'post' => $post]);
    }

    public function destroy($id)
    {
        $post = Post::findOrFail($id);
        $post->delete();
        return response()->json(['message' => 'Annonce supprimée']);
    }
}

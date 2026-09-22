<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ProjectController extends Controller
{
    public function index(Request $request)
    {
        $query = Project::query();

        if (!$request->user()) {
            $query->where('is_published', true);
        }

        if ($request->has('category') && $request->category !== 'Tous' && !empty($request->category)) {
            $query->where('category', $request->category);
        }

        if ($request->has('featured') && $request->featured == '1') {
            $query->where('is_featured', true);
        }

        $projects = $query->orderBy('created_at', 'desc')->get();
        return response()->json(['projects' => $projects]);
    }

    public function show($slugOrId)
    {
        $project = Project::where('slug', $slugOrId)->orWhere('id', $slugOrId)->firstOrFail();
        return response()->json(['project' => $project]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'client' => 'required|string|max:255',
            'year' => 'required|string|max:10',
            'category' => 'required|string|max:100',
            'description' => 'required|string',
            'cover_image' => 'nullable|string',
            'video_url' => 'nullable|string',
            'gallery' => 'nullable|array',
            'services_performed' => 'nullable|array',
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
        ]);

        $validated['slug'] = Str::slug($validated['title']) . '-' . rand(100, 999);
        $project = Project::create($validated);

        return response()->json(['message' => 'Projet créé avec succès', 'project' => $project], 201);
    }

    public function update(Request $request, $id)
    {
        $project = Project::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'client' => 'required|string|max:255',
            'year' => 'required|string|max:10',
            'category' => 'required|string|max:100',
            'description' => 'required|string',
            'cover_image' => 'nullable|string',
            'video_url' => 'nullable|string',
            'gallery' => 'nullable|array',
            'services_performed' => 'nullable|array',
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
        ]);

        $project->update($validated);
        return response()->json(['message' => 'Projet mis à jour', 'project' => $project]);
    }

    public function destroy($id)
    {
        $project = Project::findOrFail($id);
        $project->delete();
        return response()->json(['message' => 'Projet supprimé']);
    }
}

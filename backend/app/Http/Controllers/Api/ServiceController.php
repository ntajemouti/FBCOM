<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ServiceController extends Controller
{
    public function index()
    {
        $services = Service::where('is_active', true)->orderBy('order', 'asc')->get();
        return response()->json(['services' => $services]);
    }

    public function show($slugOrId)
    {
        $service = Service::where('slug', $slugOrId)->orWhere('id', $slugOrId)->firstOrFail();
        return response()->json(['service' => $service]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category_name' => 'required|string|max:255',
            'tagline' => 'nullable|string',
            'description' => 'required|string',
            'icon' => 'nullable|string',
            'cover_image' => 'nullable|string',
            'deliverables' => 'nullable|array',
            'order' => 'integer',
            'is_active' => 'boolean',
        ]);

        $validated['slug'] = Str::slug($validated['title']);
        $service = Service::create($validated);

        return response()->json(['message' => 'Service créé', 'service' => $service], 201);
    }

    public function update(Request $request, $id)
    {
        $service = Service::findOrFail($id);
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category_name' => 'required|string|max:255',
            'tagline' => 'nullable|string',
            'description' => 'required|string',
            'icon' => 'nullable|string',
            'cover_image' => 'nullable|string',
            'deliverables' => 'nullable|array',
            'order' => 'integer',
            'is_active' => 'boolean',
        ]);

        $service->update($validated);
        return response()->json(['message' => 'Service mis à jour', 'service' => $service]);
    }

    public function destroy($id)
    {
        $service = Service::findOrFail($id);
        $service->delete();
        return response()->json(['message' => 'Service supprimé']);
    }
}

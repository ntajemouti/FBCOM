<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Partner;
use Illuminate\Http\Request;

class PartnerController extends Controller
{
    public function index()
    {
        $partners = Partner::orderBy('order', 'asc')->get();
        return response()->json(['partners' => $partners]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'logo_url' => 'required|string',
            'website' => 'nullable|string',
            'order' => 'integer',
        ]);

        $partner = Partner::create($validated);
        return response()->json(['message' => 'Partenaire ajouté', 'partner' => $partner], 201);
    }

    public function destroy($id)
    {
        $partner = Partner::findOrFail($id);
        $partner->delete();
        return response()->json(['message' => 'Partenaire supprimé']);
    }
}

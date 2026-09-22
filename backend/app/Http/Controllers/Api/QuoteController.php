<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\QuoteRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class QuoteController extends Controller
{
    // Public: Soumission d'une demande de devis
    public function store(Request $request)
    {
        $validated = $request->validate([
            'service_type' => 'required|string|max:255',
            'client_name' => 'required|string|max:255',
            'company' => 'nullable|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:50',
            'event_date' => 'nullable|string|max:100',
            'budget_range' => 'nullable|string|max:100',
            'description' => 'required|string',
        ]);

        $refNumber = 'DEV-' . date('Y') . '-' . strtoupper(Str::random(5));
        $validated['reference'] = $refNumber;
        $validated['status'] = 'NOUVELLE';

        $quote = QuoteRequest::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Votre demande de devis a été enregistrée avec succès. Notre équipe vous recontactera sous 24h ouvrées.',
            'reference' => $quote->reference,
            'data' => $quote
        ], 201);
    }

    // Admin: Liste des devis avec filtres
    public function index(Request $request)
    {
        $query = QuoteRequest::query()->orderBy('created_at', 'desc');

        if ($request->has('status') && $request->status !== 'ALL') {
            $query->where('status', $request->status);
        }

        if ($request->has('search') && !empty($request->search)) {
            $s = $request->search;
            $query->where(function($q) use ($s) {
                $q->where('client_name', 'like', "%{$s}%")
                  ->orWhere('company', 'like', "%{$s}%")
                  ->orWhere('reference', 'like', "%{$s}%")
                  ->orWhere('email', 'like', "%{$s}%");
            });
        }

        $quotes = $query->get();

        return response()->json([
            'quotes' => $quotes,
            'total' => $quotes->count()
        ]);
    }

    public function show($id)
    {
        $quote = QuoteRequest::findOrFail($id);
        return response()->json(['quote' => $quote]);
    }

    // Admin: Mise à jour du statut ou des notes
    public function updateStatus(Request $request, $id)
    {
        $quote = QuoteRequest::findOrFail($id);

        $request->validate([
            'status' => 'required|string|in:NOUVELLE,EN_ETUDE,CONTACTEE,ACCEPTEE,REFUSEE,TERMINEE',
            'admin_notes' => 'nullable|string',
        ]);

        $quote->status = $request->status;
        if ($request->has('admin_notes')) {
            $quote->admin_notes = $request->admin_notes;
        }
        $quote->save();

        return response()->json([
            'message' => 'Statut du devis mis à jour',
            'quote' => $quote
        ]);
    }

    public function destroy($id)
    {
        $quote = QuoteRequest::findOrFail($id);
        $quote->delete();

        return response()->json(['message' => 'Devis supprimé avec succès']);
    }
}

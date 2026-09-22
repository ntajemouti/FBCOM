<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'full_name' => 'required|string|max:255',
            'company' => 'nullable|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        $msg = ContactMessage::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Merci pour votre message ! Notre équipe FBCOM vous répondra dans les plus brefs délais.',
            'data' => $msg
        ], 201);
    }

    public function index()
    {
        $messages = ContactMessage::orderBy('created_at', 'desc')->get();
        return response()->json([
            'messages' => $messages,
            'unread_count' => ContactMessage::where('is_read', false)->count()
        ]);
    }

    public function markAsRead($id)
    {
        $msg = ContactMessage::findOrFail($id);
        $msg->is_read = true;
        $msg->save();

        return response()->json(['message' => 'Message marqué comme lu', 'data' => $msg]);
    }

    public function destroy($id)
    {
        $msg = ContactMessage::findOrFail($id);
        $msg->delete();

        return response()->json(['message' => 'Message supprimé']);
    }
}

<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Livre;

class LivreController extends Controller
{
    // 1. Afficher tous les livres
    public function index()
    {
        $livres = Livre::all();

        return response()->json([
            'success' => true,
            'data' => $livres
        ], 200);
    }

    // 2. Afficher un livre par son ID
    public function show($id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json([
                'success' => false,
                'message' => 'Livre introuvable'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $livre
        ], 200);
    }

    // 3. Ajouter un livre
    public function store(Request $request)
    {
        $validated = $request->validate([
            'titre' => 'required|string|max:255',
            'auteur' => 'required|string|max:150',
            'prix' => 'required|numeric|min:0',
            'quantite' => 'required|integer|min:0'
        ]);

        $livre = Livre::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Livre ajouté avec succès',
            'data' => $livre
        ], 201);
    }

    // 4. Modifier complètement ou partiellement
    public function update(Request $request, $id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json([
                'success' => false,
                'message' => 'Livre introuvable'
            ], 404);
        }

        if ($request->isMethod('put')) {
            $rules = [
                'titre' => 'required|string|max:255',
                'auteur' => 'required|string|max:150',
                'prix' => 'required|numeric|min:0',
                'quantite' => 'required|integer|min:0'
            ];
        } else {
            $rules = [
                'titre' => 'sometimes|required|string|max:255',
                'auteur' => 'sometimes|required|string|max:150',
                'prix' => 'sometimes|required|numeric|min:0',
                'quantite' => 'sometimes|required|integer|min:0'
            ];
        }

        $validated = $request->validate($rules);

        $livre->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Livre modifié avec succès',
            'data' => $livre
        ], 200);
    }

    // 5. Supprimer un livre
    public function destroy($id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json([
                'success' => false,
                'message' => 'Livre introuvable'
            ], 404);
        }

        $livre->delete();

        return response()->json([
            'success' => true,
            'message' => 'Livre supprimé avec succès'
        ], 200);
    }
}

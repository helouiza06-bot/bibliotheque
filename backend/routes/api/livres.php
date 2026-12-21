<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\LivreController;

Route::prefix('livres')->group(function () {
    Route::get('/', [LivreController::class, 'index']);
    Route::get('/{id}', [LivreController::class, 'show'])->whereNumber('id');
    Route::post('/', [LivreController::class, 'store']);
    Route::put('/{id}', [LivreController::class, 'update'])->whereNumber('id');
    Route::patch('/{id}', [LivreController::class, 'update'])->whereNumber('id');
    Route::delete('/{id}', [LivreController::class, 'destroy'])->whereNumber('id');
});


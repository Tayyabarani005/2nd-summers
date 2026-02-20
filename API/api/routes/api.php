<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\studentController;
use App\Http\Models\Student;
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/test',function(Request $req){
    return ['name'=>'Tayyaba','course'=>'computer system eng'];
});
Route::get('list',[studentController::class,'list']);
Route::post('add',[studentController::class,'addStudent']);
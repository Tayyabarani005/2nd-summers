<?php

namespace App\Http\Controllers;
use App\Models\Student;
use Illuminate\Http\Request;

class studentController extends Controller
{
    function list(){
        return Student::all();
    }
   // function addStudent(Request $req){
   //     $student = new Student();
   //     $student->name = $req->name;
   //     $student->email = $req->email;
   //     if($student->save()){
    //    return "student added";
     //   }
    //}

    
}

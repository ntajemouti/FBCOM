<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $guarded = [];
    protected $casts = ['gallery' => 'array', 'services_performed' => 'array', 'is_featured' => 'boolean', 'is_published' => 'boolean'];
}

<?php

namespace App\Providers;

use App\Events\TaskStatusChanged;
use App\Listeners\LogTaskStatusChanged;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;

class EventServiceProvider extends ServiceProvider
{
    protected $listen = [
        TaskStatusChanged::class => [
            LogTaskStatusChanged::class,
        ],
    ];

    public function boot(): void
    {
        parent::boot();

        //
    }
}

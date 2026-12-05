<?php

namespace App\Enums;

enum TaskStatusCategory: string
{
    case Backlog = 'backlog';
    case Todo = 'todo';
    case InProgress = 'in_progress';
    case Blocked = 'blocked';
    case InReview = 'in_review';
    case Done = 'done';
    case Cancelled = 'cancelled';

    public function isTerminal(): bool
    {
        return in_array($this->value, [self::Done->value, self::Cancelled->value]);
    }

    public function isActive(): bool
    {
        return ! $this->isTerminal();
    }
}

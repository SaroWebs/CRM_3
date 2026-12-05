<?php

namespace App\Exceptions;

use Exception;

class InvalidTaskTransitionException extends Exception
{
    public static function from(string $from, string $to): self
    {
        return new self("Cannot transition task status from \"{$from}\" to \"{$to}\".");
    }
}

class DomainRecordNotFoundException extends Exception
{
    public static function for(string $model, mixed $id): self
    {
        return new self("{$model} [{$id}] not found.");
    }
}

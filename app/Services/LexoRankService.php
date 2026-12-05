<?php

namespace App\Services;

class LexoRankService
{
    private const CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

    private const MID = 'U'; // roughly middle of char set

    public static function initial(): string
    {
        return self::MID.str_repeat(self::MID, 5);
    }

    public static function between(string $prev, string $next): string
    {
        $p = str_pad($prev, 8, self::CHARS[0]);
        $n = str_pad($next, 8, self::CHARS[strlen(self::CHARS) - 1]);
        $result = '';
        for ($i = 7; $i >= 0; $i--) {
            $pv = strpos(self::CHARS, $p[$i]);
            $nv = strpos(self::CHARS, $n[$i]);
            $diff = ($nv - $pv + strlen(self::CHARS)) % strlen(self::CHARS);
            if ($diff > 1) {
                $result = self::CHARS[$pv + intdiv($diff, 2)].$result;
                break;
            }
            $result = self::CHARS[$pv].$result;
        }
        // Fallback: append mid char
        if (strlen($result) <= strlen($prev)) {
            $result = $prev.self::MID;
        }

        return $result;
    }

    public static function after(string $rank): string
    {
        return self::between($rank, str_repeat(self::CHARS[strlen(self::CHARS) - 1], 8));
    }

    public static function before(string $rank): string
    {
        return self::between(str_repeat(self::CHARS[0], 8), $rank);
    }
}

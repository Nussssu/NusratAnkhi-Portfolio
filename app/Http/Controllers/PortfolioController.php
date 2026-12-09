<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class PortfolioController extends Controller
{
    private function cvPath(): string
    {
        return public_path('cv/Nusrat-Jahan-Ankhi-CV.pdf');
    }

    public function home(): Response
    {
        $content = config('portfolio');
        $content['cvUrl'] = is_file($this->cvPath()) ? '/cv' : null;

        return Inertia::render('Home', ['content' => $content]);
    }

    public function cv(): BinaryFileResponse
    {
        abort_unless(is_file($this->cvPath()), 404);

        return response()->file($this->cvPath(), ['Content-Type' => 'application/pdf']);
    }
}

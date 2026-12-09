<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class CvDownloadTest extends TestCase
{
    private string $path;

    protected function setUp(): void
    {
        parent::setUp();
        $this->path = public_path('cv/Nusrat-Jahan-Ankhi-CV.pdf');
    }

    protected function tearDown(): void
    {
        if (file_exists($this->path) && str_contains((string) file_get_contents($this->path), 'TEST-STUB')) {
            unlink($this->path);
        }
        parent::tearDown();
    }

    public function test_cv_route_is_404_and_button_hidden_when_file_missing(): void
    {
        if (file_exists($this->path)) {
            $this->markTestSkipped('A real CV is present.');
        }
        $this->get('/cv')->assertNotFound();
        $this->get('/')->assertInertia(fn (Assert $p) => $p->where('content.cvUrl', null));
    }

    public function test_cv_is_served_and_linked_when_file_exists(): void
    {
        if (file_exists($this->path)) {
            $this->markTestSkipped('A real CV is present.');
        }
        @mkdir(dirname($this->path), 0777, true);
        file_put_contents($this->path, '%PDF-1.4 TEST-STUB');

        $this->get('/cv')->assertOk()->assertHeader('content-type', 'application/pdf');
        $this->get('/')->assertInertia(fn (Assert $p) => $p->where('content.cvUrl', '/cv'));
    }
}

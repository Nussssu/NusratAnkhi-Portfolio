<?php

namespace Tests\Feature;

use Tests\TestCase;

class SeoTest extends TestCase
{
    public function test_health_route_responds_ok(): void
    {
        $this->get('/up')->assertOk();
    }

    public function test_home_html_has_title_description_and_open_graph(): void
    {
        $html = $this->get('/')->assertOk()->getContent();

        $this->assertStringContainsString('<title inertia>Nusrat Jahan Ankhi | Full-Stack Developer</title>', $html);
        $this->assertStringContainsString('<meta name="description"', $html);
        $this->assertStringContainsString('property="og:title" content="Nusrat Jahan Ankhi | Full-Stack Developer"', $html);
        $this->assertStringContainsString('property="og:type" content="website"', $html);
    }
}

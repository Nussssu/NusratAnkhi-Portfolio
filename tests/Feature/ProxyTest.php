<?php

namespace Tests\Feature;

use Tests\TestCase;

class ProxyTest extends TestCase
{
    public function test_og_url_uses_https_behind_a_forwarding_proxy(): void
    {
        $html = $this->withServerVariables(['REMOTE_ADDR' => '10.0.0.5'])
            ->get('/', ['X-Forwarded-Proto' => 'https', 'X-Forwarded-Host' => 'nusrat.onrender.com', 'X-Forwarded-Port' => '443'])
            ->getContent();

        $this->assertStringContainsString('property="og:url" content="https://nusrat.onrender.com', $html);
    }
}

<?php

namespace Tests\Feature;

use Tests\TestCase;

class PortfolioContentTest extends TestCase
{
    private function flatten(array $data): array
    {
        $out = [];
        array_walk_recursive($data, function ($v) use (&$out) {
            if (is_string($v)) {
                $out[] = $v;
            }
        });

        return $out;
    }

    public function test_identity_is_full_stack_developer(): void
    {
        $c = config('portfolio');
        $this->assertSame('Nusrat Jahan Ankhi', $c['name']);
        $this->assertSame('Full-Stack Developer', $c['role']);
        $this->assertStringContainsString('Sky Tech', $c['experience'][0]['org']);
    }

    public function test_private_details_are_never_published(): void
    {
        $text = implode("
", $this->flatten(config("portfolio"))).$this->get("/")->getContent();

        // Any Bangladeshi mobile number, in local or +880 form.
        $this->assertDoesNotMatchRegularExpression("/(\+?880[\s-]?|\b0)1[3-9][\d\s-]{8,10}/", $text);
        // Home address words, stored rot13 so this file does not itself publish them.
        foreach (["Funzrrz", "Funenav", "Furjencnen", "Zveche"] as $w) {
            $this->assertStringNotContainsStringIgnoringCase(str_rot13($w), $text);
        }
    }

    public function test_company_projects_are_not_listed(): void
    {
        $titles = array_column(config('portfolio')['projects'], 'title');
        foreach (['HomeTech', 'SKy-Square', 'Meena-IVF-Redesign', 'PTI_Development',
            'Freelencer-Summit-Bangladesh2026', 'Summit_bd', 'marketorr'] as $banned) {
            $this->assertNotContains($banned, $titles);
        }
    }

    public function test_research_has_exact_doi_and_venue(): void
    {
        $r = config('portfolio')['research'];
        $this->assertSame('10.1109/QPAIN69676.2026.11546357', $r[0]['doi']);
        $this->assertStringStartsWith('DenseViT', $r[0]['title']);
        $this->assertStringContainsString('IDAA 2025', $r[1]['venue']);
    }

    public function test_every_social_link_has_label_and_https_url(): void
    {
        foreach (config('portfolio')['socials'] as $s) {
            $this->assertNotEmpty($s['label']);
            $this->assertStringStartsWith('https://', $s['url']);
        }
    }

    public function test_home_still_renders_when_optional_fields_are_missing(): void
    {
        config(['portfolio.research' => [['title' => 'X', 'venue' => 'Y', 'points' => []]]]);
        config(['portfolio.projects' => [['title' => 'P', 'stack' => [], 'points' => []]]]);
        config(['portfolio.certifications' => []]);

        $this->get('/')->assertOk();
    }

    public function test_only_sourced_claims_are_published(): void
    {
        $c = config('portfolio');
        $skills = array_merge(...array_column($c['skills'], 'items'));
        $this->assertNotContains('React', $skills);
        $this->assertSame('Dhaka, Bangladesh', $c['location']);

        $html = $this->get('/')->getContent();
        $this->assertStringNotContainsString('React', $html);
        $this->assertStringNotContainsString('real client and company', implode(' ', $this->flatten($c)));
    }

    public function test_fonts_are_loaded_by_the_root_view(): void
    {
        $html = $this->get('/')->getContent();
        $this->assertMatchesRegularExpression('/instrument-serif-400-normal-[\w-]+\.woff2/', $html);
    }

    public function test_redesign_content_blocks_exist_and_are_sourced(): void
    {
        $c = config('portfolio');
        $this->assertNotEmpty($c['about']);
        $this->assertContains('Full-Stack Developer', $c['roles']);
        foreach ($c['stats'] as $s) {
            $this->assertIsNumeric($s['value']);
            $this->assertNotEmpty($s['label']);
        }
        $byLabel = array_column($c['stats'], 'value', 'label');
        $this->assertSame(3.76, (float) $byLabel['CGPA out of 4.00']);
        $this->assertSame(2, (int) $byLabel['Research papers']);
    }

    public function test_marquee_shows_only_the_github_profile_tech(): void
    {
        $this->assertSame(
            ['JavaScript', 'TypeScript', 'Vue.js', 'PHP', 'Python', 'Jupyter Notebook', 'HTML5', 'CSS3', 'Git', 'GitHub'],
            config('portfolio.marquee'),
        );
    }
}

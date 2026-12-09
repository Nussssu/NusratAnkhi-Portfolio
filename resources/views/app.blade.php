@php
    $title = config('portfolio.name').' | '.config('portfolio.role');
    $description = config('portfolio.name').' is a Full-Stack Developer at '.config('portfolio.company').', building web products with Laravel, Inertia and Vue, with a machine learning background.';
@endphp
<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title inertia>{{ $title }}</title>
    <meta name="description" content="{{ $description }}">
    <meta property="og:title" content="{{ $title }}">
    <meta property="og:description" content="{{ $description }}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="{{ url('/') }}">
    <meta name="theme-color" content="#050505">
    <script>
        (function () {
            try {
                var d = document.documentElement;
                if (localStorage.getItem('theme') === 'light') { d.classList.remove('dark'); }
                var m = localStorage.getItem('motion');
                if (m === 'off' || (!m && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
                    d.classList.add('motion-off');
                }
            } catch (e) {}
        })();
    </script>
    @fonts
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    @inertiaHead
</head>
<body>
    @inertia
</body>
</html>

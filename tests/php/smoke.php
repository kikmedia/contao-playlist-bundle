<?php

declare(strict_types=1);

use Symfony\Component\Config\FileLocator;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\DependencyInjection\Loader\YamlFileLoader;

require dirname(__DIR__, 2).'/vendor/autoload.php';

$root = dirname(__DIR__, 2);
$errors = [];

$files = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root.'/src', FilesystemIterator::SKIP_DOTS));

foreach ($files as $file) {
    if ('php' !== $file->getExtension()) {
        continue;
    }

    $relative = substr($file->getPathname(), strlen($root.'/src/'), -4);
    $class = 'Kikmedia\\PlaylistBundle\\'.str_replace('/', '\\', $relative);

    if (str_contains($class, 'ContaoManager')) {
        continue;
    }

    if (!class_exists($class) && !interface_exists($class)) {
        $errors[] = 'Klasse nicht ladbar: '.$class;
        continue;
    }

    new ReflectionClass($class);
}

$container = new ContainerBuilder();
(new YamlFileLoader($container, new FileLocator($root.'/config')))->load('services.yaml');

foreach (['playlist', 'playlist_tabs'] as $tpl) {
    $path = sprintf('%s/contao/templates/content_element/%s.html.twig', $root, $tpl);

    if (!is_file($path)) {
        $errors[] = 'Template fehlt: '.$path;
    }
}

$dca = $root.'/contao/dca/tl_content.php';

if (!is_file($dca)) {
    $errors[] = 'DCA fehlt';
}

if ($errors) {
    fwrite(STDERR, implode("\n", $errors)."\n");
    exit(1);
}

echo "OK\n";

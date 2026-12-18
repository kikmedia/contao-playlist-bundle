<?php

declare(strict_types=1);

namespace Kikmedia\PlaylistBundle\Controller\ContentElement;

use Contao\ContentModel;
use Contao\CoreBundle\Controller\ContentElement\AbstractContentElementController;
use Contao\CoreBundle\DependencyInjection\Attribute\AsContentElement;
use Contao\CoreBundle\Filesystem\FilesystemItem;
use Contao\CoreBundle\Filesystem\FilesystemUtil;
use Contao\CoreBundle\Filesystem\VirtualFilesystemInterface;
use Contao\CoreBundle\Image\Studio\Studio;
use Contao\CoreBundle\Twig\FragmentTemplate;
use Contao\StringUtil;
use Symfony\Component\Filesystem\Path;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

#[AsContentElement('playlist', category: 'media')]
class PlaylistController extends AbstractContentElementController
{
    private const EXTENSIONS = ['mp3', 'm4a', 'ogg'];

    public function __construct(
        private readonly VirtualFilesystemInterface $filesStorage,
        private readonly Studio $studio,
    ) {
    }

    protected function getResponse(FragmentTemplate $template, ContentModel $model, Request $request): Response
    {
        $tracks = [];

        foreach (FilesystemUtil::listContentsFromSerialized($this->filesStorage, $model->playlistSRC) as $item) {
            if (null !== ($track = $this->buildTrack($item))) {
                $tracks[] = $track;
            }
        }

        $isEditorView = $this->isBackendScope($request);

        if ([] === $tracks && !$isEditorView) {
            return new Response();
        }

        $headline = StringUtil::deserialize($model->headline, true);

        $cover = $model->playlistCover
            ? $this->studio->createFigureBuilder()->fromUuid($model->playlistCover)->setSize([480, 480, 'crop'])->buildIfResourceExists()
            : null;

        $template->set('tracks', $tracks);
        $template->set('cover', $cover);
        $template->set('playlist_title', StringUtil::stripInsertTags((string) ($headline['value'] ?? '')));

        return $template->getResponse();
    }

    /**
     * @return array{src: string, type: string, title: string, subtitle: string}|null
     */
    private function buildTrack(FilesystemItem $item): array|null
    {
        if (!$item->isFile() || !\in_array(Path::getExtension($item->getPath(), true), self::EXTENSIONS, true)) {
            return null;
        }

        if (!$publicUri = $this->filesStorage->generatePublicUri($item->getPath())) {
            return null;
        }

        $metadata = $item->getExtraMetadata()->getLocalized()?->getDefault();

        $title = $metadata?->getTitle() ?: str_replace(['_', '-'], ' ', pathinfo($item->getName(), PATHINFO_FILENAME));

        return [
            'src' => (string) $publicUri,
            'type' => $item->getMimeType(''),
            'title' => StringUtil::stripInsertTags($title),
            'subtitle' => StringUtil::stripInsertTags((string) $metadata?->getCaption()),
        ];
    }
}

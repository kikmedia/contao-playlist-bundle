<?php

declare(strict_types=1);

$GLOBALS['TL_DCA']['tl_content']['palettes']['playlist'] = '{type_legend},type,headline,title;{source_legend},playlistSRC,playlistCover;{template_legend:hide},customTpl;{protected_legend:hide},protected;{expert_legend:hide},cssID;{invisible_legend:hide},invisible,start,stop';

$GLOBALS['TL_DCA']['tl_content']['palettes']['playlist_tabs'] = '{type_legend},type,headline,title;{template_legend:hide},customTpl;{protected_legend:hide},protected;{expert_legend:hide},cssID;{invisible_legend:hide},invisible,start,stop';

$GLOBALS['TL_DCA']['tl_content']['fields']['playlistSRC'] = [
    'inputType' => 'fileTree',
    'eval' => [
        'multiple' => true,
        'fieldType' => 'checkbox',
        'files' => true,
        'isSortable' => true,
        'extensions' => 'mp3,m4a,ogg',
        'mandatory' => true,
    ],
    'sql' => 'blob NULL',
];

$GLOBALS['TL_DCA']['tl_content']['fields']['playlistCover'] = [
    'inputType' => 'fileTree',
    'eval' => [
        'fieldType' => 'radio',
        'files' => true,
        'filesOnly' => true,
        'extensions' => '%contao.image.valid_extensions%',
    ],
    'sql' => 'binary(16) NULL',
];

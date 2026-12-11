// Asset: layered_sandstone_block | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Description: A beautiful stylized, layered sandstone block optimized for arid environments.
// Features: Dynamic organic layers, chiseled beveling, customizable colorways, and fossilized runes.

export const meta = {
    id: 'layered_sandstone_block',
    name: 'Layered Sandstone Block',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 1.0,
    placement: { surface: 'floor', clearanceRadius: 0.8, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rock_climb', 'stackable_terrain', 'cover_object'],
    sceneTags: ['rock', 'sandstone', 'desert', 'barrier', 'geology', 'ruin'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_gold', options: ['desert_gold', 'red_canyon', 'fossil_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        layerCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        taper: { type: 'number', group: 'proportion', default: 0.88, min: 0.75, max: 0.95, step: 0.05 },
        erodedLook: { type: 'boolean', group: 'structure', default: true },
        blockScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.4, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Desert Sentry', values: { colorway: 'desert_gold', accentColor: '', layerCount: 4, taper: 0.88, erodedLook: true, blockScale: 1.0, nightMode: false } },
        compact_min: { label: 'Smooth White Pebble', values: { colorway: 'fossil_white', accentColor: '', layerCount: 3, taper: 0.95, erodedLook: false, blockScale: 0.7, nightMode: false } },
        grand_max: { label: 'Mesa Titan Obelisk', values: { colorway: 'red_canyon', accentColor: '', layerCount: 6, taper: 0.75, erodedLook: true, blockScale: 1.4, nightMode: false } },
        night_or_state: { label: 'Glowing Desert Runestone', values: { colorway: 'desert_gold', accentColor: '#FFA726', layerCount: 4, taper: 0.88, erodedLook: true, blockScale: 1.1, nightMode: true } },
        alt_silhouette: { label: 'Eroded Crimson Monolith', values: { colorway: 'red_canyon', accentColor: '#FF5722', layerCount: 5, taper: 0.80, erodedLook: true, blockScale: 1.2, nightMode: false } }
    },
    relatedAssets: ['stylized_cacti_cluster', 'arid_ruin_arch', 'desert_dune_scatter', 'nomad_tent_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_gold', 'red_canyon', 'fossil_white'], 'desert_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const layerCount = clamp(options.layerCount, 3, 6, 4);
    const taper = clamp(options.taper, 0.75, 0.95, 0.88);
    const erodedLook = options.erodedLook !== undefined ? Boolean(options.erodedLook) : true;
    const blockScale = clamp(options.blockScale, 0.7, 1.4, 1.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, layerCount, taper, erodedLook, blockScale, nightMode });

    const PALETTES = {
        desert_gold: { primary: '#E2C285', secondary: '#D1AB6A', accent: '#D4A24C', core: '#FFA726' },
        red_canyon: { primary: '#B85E46', secondary: '#9D4833', accent: '#823724', core: '#FF5722' },
        fossil_white: { primary: '#EAE5D9', secondary: '#DCD4C4', accent: '#C8BAA7', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_gold;
    const runeGlowHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        baseW: 1.2 * blockScale,
        baseD: 1.2 * blockScale,
        totalH: 1.4 * blockScale,
        layerGap: 0.008
    });

    const matPrimary = makeMat('mat_sandstone_pri', 'stone_mineral', {
        color: pal.primary,
        roughness: 0.90,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.65,
        aoYRange: [0, L.totalH]
    });

    const matSecondary = makeMat('mat_sandstone_sec', 'stone_mineral', {
        color: pal.secondary,
        roughness: 0.92,
        metalness: 0.01,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.8
    });

    const matRune = makeMat('mat_rune_glow', 'emissive_core', {
        color: runeGlowHex,
        roughness: 0.15,
        emissive: runeGlowHex,
        emissiveIntensity: nightMode ? 1.85 : 0.05,
        dayEmissive: runeGlowHex,
        dayEmissiveIntensity: 0.05,
        nightEmissive: runeGlowHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_gold;
        const glow = rHex(applied.accentColor, p.core);
        if (matByName.mat_sandstone_pri) matByName.mat_sandstone_pri.color.set(p.primary);
        if (matByName.mat_sandstone_sec) matByName.mat_sandstone_sec.color.set(p.secondary);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(glow);
            setDayEmissive(matByName.mat_rune_glow, glow, 0.05);
            setNightEmissive(matByName.mat_rune_glow, glow, 1.85);
        }
    });

    const layerH = L.totalH / layerCount;

    for (let i = 0; i < layerCount; i++) {
        const progress = i / (layerCount - 1);
        const currentTaper = 1.0 - (1.0 - taper) * progress;

        const currentW = L.baseW * currentTaper;
        const currentD = L.baseD * currentTaper;

        const erosionShiftX = erodedLook ? (Math.sin(i * 1.7) * 0.035 * blockScale) : 0;
        const erosionShiftZ = erodedLook ? (Math.cos(i * 1.3) * 0.035 * blockScale) : 0;

        const rotationAngleY = erodedLook ? (Math.sin(i * 2.1) * 0.045) : 0;

        const layerGroup = makeOffsetGroup(animGroup, `layer_group_${i}`, {
            rot: [0, rotationAngleY, 0],
            pos: [erosionShiftX, i * layerH + L.layerGap, erosionShiftZ]
        });

        let geo = makeRoundedBox(
            currentW,
            layerH - L.layerGap * 2,
            currentD,
            0.04 * blockScale,
            { segments: 2, smoothness: 2.4 }
        );

        if (erodedLook) {
            geo = makeFaceted(geo);
        }
        geo = bakeConvexEdgeHighlight(geo);

        const mat = i % 2 === 0 ? matPrimary : matSecondary;
        const layerMesh = markNamedPart(makeMesh(`sandstone_layer_${i}`, geo, mat));
        layerMesh.position.set(0, (layerH - L.layerGap * 2) * 0.5, 0);
        layerGroup.add(layerMesh);

        if (i === Math.floor(layerCount / 2) && (nightMode || accentColor !== '')) {
            const decalMat = makeCanvasDecal('motif_rune_glow', (ctx, w, h) => {
                drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
                    bgColor: 'transparent',
                    primaryColor: runeGlowHex,
                    accentColor: runeGlowHex,
                    transparentBg: true
                });
            }, {
                transparent: true,
                emissive: runeGlowHex,
                emissiveIntensity: nightMode ? 1.5 : 0.1,
                roughness: 0.2
            });

            mountSurfaceDecal('layer_rune_decal', layerMesh, decalMat, [0.4 * blockScale, 0.4 * blockScale], {
                face: '+z',
                surfaceOffset: 0.008
            });
        }
    }

    addSocket('block_top_mount', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['nature_scatter', 'prop'] });
    addAutoCollider(animGroup, { name: 'col_sandstone_block', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
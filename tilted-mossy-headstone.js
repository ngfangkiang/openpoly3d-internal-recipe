// Asset: tilted_mossy_headstone | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Miniature Chibi Moss-Covered Gravestone with micro-AO

export const meta = {
    id: 'tilted_mossy_headstone',
    name: 'Tilted Mossy Headstone',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['scenery_scatter', 'magic_runes', 'climbable_vfx'],
    sceneTags: ['nature', 'headstone', 'grave', 'mossy', 'cemetery', 'gothic', 'ruin'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_granite', options: ['weathered_granite', 'dark_slate', 'mossy_overgrowth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tiltAngle: { type: 'number', group: 'proportion', default: 8.5, min: 4.0, max: 15.0, step: 1.0 },
        stoneHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.90, max: 1.45, step: 0.05 },
        hasCracks: { type: 'boolean', group: 'structure', default: true },
        hasRunicGlow: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tilted Weathered Granite', values: { colorway: 'weathered_granite', accentColor: '', tiltAngle: 8.5, stoneHeight: 1.15, hasCracks: true, hasRunicGlow: false, scale: 1.0 } },
        compact_min: { label: 'Small Sunken Slate', values: { colorway: 'dark_slate', accentColor: '', tiltAngle: 12.0, stoneHeight: 0.90, hasCracks: false, hasRunicGlow: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gothic Monolith', values: { colorway: 'mossy_overgrowth', accentColor: '', tiltAngle: 5.0, stoneHeight: 1.45, hasCracks: true, hasRunicGlow: true, scale: 1.15 } },
        night_or_state: { label: 'Glowing Crypt Epitaph', values: { colorway: 'dark_slate', accentColor: '#00E5FF', tiltAngle: 8.5, stoneHeight: 1.25, hasCracks: true, hasRunicGlow: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Overgrown Slab', values: { colorway: 'mossy_overgrowth', accentColor: '#FF9E2C', tiltAngle: 14.0, stoneHeight: 1.10, hasCracks: true, hasRunicGlow: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_medieval_tavern', 'golden_dungeon_arch_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_granite', 'dark_slate', 'mossy_overgrowth'], 'weathered_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tiltAngle = clamp(options.tiltAngle, 4.0, 15.0, 8.5);
    const stoneHeight = clamp(options.stoneHeight, 0.90, 1.45, 1.15);
    const hasCracks = options.hasCracks !== undefined ? Boolean(options.hasCracks) : true;
    const hasRunicGlow = Boolean(options.hasRunicGlow);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tiltAngle, stoneHeight, hasCracks, hasRunicGlow, scale: S });

    const PALETTES = {
        weathered_granite: { stone: '#7A828E', dirt: '#504438', moss: '#56A846', glow: '#00E5FF' },
        dark_slate: { stone: '#3A414A', dirt: '#352D26', moss: '#3B8C5A', glow: '#FF3B6B' },
        mossy_overgrowth: { stone: '#525964', dirt: '#443A30', moss: '#64C14E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        dirtW: 1.10 * S, dirtH: 0.14 * S, dirtD: 1.10 * S,
        plinthW: 0.82 * S, plinthH: 0.22 * S, plinthD: 0.52 * S,
        stoneW: 0.64 * S, stoneH: stoneHeight * S, stoneD: 0.24 * S
    });

    // 5-Tier PBR Roughness Enforced
    const matStone = makeMat('mat_headstone_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.04, microKind: 'stone' });
    const matDirt = makeMat('mat_headstone_dirt', 'primary_surface', { color: pal.dirt, roughness: 0.92, metalness: 0.02 });
    const matMoss = makeMat('mat_headstone_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.01 });
    const matRuneGlow = makeMat('mat_headstone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: hasRunicGlow ? 1.50 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setNightEmissive, setDayEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_headstone_stone) matByName.mat_headstone_stone.color.set(p.stone);
        if (matByName.mat_headstone_dirt) matByName.mat_headstone_dirt.color.set(p.dirt);
        if (matByName.mat_headstone_moss) matByName.mat_headstone_moss.color.set(p.moss);
        if (matByName.mat_headstone_glow) {
            matByName.mat_headstone_glow.color.set(g);
            setDayEmissive(matByName.mat_headstone_glow, g, 0.10);
            setNightEmissive(matByName.mat_headstone_glow, g, applied.hasRunicGlow ? 1.50 : 0.0);
        }
    });

    // 1. Earth/Dirt Plinth Base
    const dirtBase = makeMesh('headstone_dirt', makeRoundedBox(L.dirtW, L.dirtH, L.dirtD, 0.06 * S, 2, 2.3), matDirt);
    dirtBase.position.set(0, L.dirtH * 0.45, 0);
    animGroup.add(dirtBase);

    // 2. Pivot Group for the Tilted Stone and its immediate components
    const radTilt = (tiltAngle * Math.PI) / 180;
    const stonePivot = K.makeOffsetGroup(animGroup, 'headstone_tilt_pivot', { rot: [0, 0, radTilt], pos: [0, L.dirtH - 0.01 * S, 0] });

    // 3. Stone Plinth Foundation (Tilted)
    const baseStone = makeMesh('headstone_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.05 * S, 2, 2.5)), matStone);
    baseStone.position.set(0, L.plinthH * 0.5, 0);
    stonePivot.add(baseStone);

    // 4. Main Epitaph Arch Slab
    // Tapered: wide at bottom, slightly narrower at top (Chibi architecture styling)
    const headstoneGeo = makeRoundedBox(L.stoneW, L.stoneH, L.stoneD, 0.06 * S, 3, { segments: 2, smoothness: 2.50, taper: 0.90, taperAnchor: 'bottom' });
    const mainSlab = markNamedPart(makeMesh('headstone_main_slab', bakeConvexEdgeHighlight(headstoneGeo), matStone));
    mainSlab.position.set(0, L.plinthH - 0.01 * S + L.stoneH * 0.5, 0);
    stonePivot.add(mainSlab);

    // 5. Recessed Epitaph Inset
    const recessW = L.stoneW * 0.72;
    const recessH = L.stoneH * 0.76;
    const recessD = L.stoneD + 0.01 * S;
    const epitaphFrame = makeMesh('headstone_epitaph_recess', makeRecessedPanel(recessW, recessH, recessD, 0.06 * S, 0.04 * S, 0.02 * S), matStone);
    epitaphFrame.position.set(0, L.plinthH + L.stoneH * 0.52, 0.01 * S);
    stonePivot.add(epitaphFrame);

    // 6. Runic Glowing Inlay Decal (Inside Recess)
    const runeMat = makeCanvasDecal('mat_headstone_runes', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.glow;
        ctx2d.strokeStyle = pal.glow;
        ctx2d.lineWidth = 14;
        ctx2d.lineJoin = 'round';
        ctx2d.lineCap = 'round';

        // Abstract Runic Epitaph lines
        ctx2d.beginPath();
        // Ring around outer frame
        ctx2d.arc(w * 0.5, h * 0.4, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();

        // Core Runic Cross/Glyph
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.15);
        ctx2d.lineTo(w * 0.5, h * 0.75);
        ctx2d.moveTo(w * 0.32, h * 0.40);
        ctx2d.lineTo(w * 0.68, h * 0.40);
        ctx2d.stroke();

        // Miniature Accent glyphs
        ctx2d.font = 'bold 36px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ᛉ ᚛ ᛗ ᚜ ᛦ', w * 0.5, h * 0.88, w * 0.8);
    }, { width: 512, height: 512, roughness: 0.14, metalness: 0.15 });

    mountSurfaceDecal('headstone_rune_decal', epitaphFrame, runeMat, [recessW * 0.90, recessH * 0.90], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.04 * S,
        surfaceOffset: 0.005 * S,
        parent: stonePivot
    });

    // 7. Mossy Blob Coverings (Vinyl Cloud-Puff style)
    const mossBlob1 = makeMesh('headstone_moss_crest', makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.3, scaleY: 0.7, scaleZ: 1.0 }), matMoss);
    mossBlob1.position.set(-L.stoneW * 0.35, L.plinthH + L.stoneH * 0.92, -0.02 * S);
    stonePivot.add(mossBlob1);

    const mossBlob2 = makeMesh('headstone_moss_shoulder', makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.8, scaleZ: 1.1 }), matMoss);
    mossBlob2.position.set(L.stoneW * 0.42, L.plinthH + L.stoneH * 0.68, 0.03 * S);
    stonePivot.add(mossBlob2);

    const mossBlob3 = makeMesh('headstone_moss_base', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.6, scaleY: 0.5, scaleZ: 1.4 }), matMoss);
    mossBlob3.position.set(-L.plinthW * 0.32, L.plinthH * 0.42, L.plinthD * 0.35);
    stonePivot.add(mossBlob3);

    // 8. Physical Cracks and Weathering (Faceted asymmetry modeling)
    if (hasCracks) {
        const crackBlock = makeMesh('headstone_crack_chip', makeRoundedBox(0.12 * S, 0.12 * S, 0.12 * S, 0.01 * S, 1, { smoothness: 1, taper: 0.7 }), matStone);
        crackBlock.position.set(L.stoneW * 0.44, L.plinthH + L.stoneH * 0.88, 0.02 * S);
        crackBlock.rotation.set(0.3, 0.4, -0.5);
        stonePivot.add(crackBlock);
    }

    // 9. Sockets and Colliders
    addSocket('vfx_whisper_ground', animGroup, [0, L.dirtH, L.dirtD * 0.45], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_headstone_bounding', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
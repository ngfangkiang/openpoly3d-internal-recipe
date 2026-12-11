// Asset: three_stringed_shamisen | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Description: A stylized, traditional Japanese three-stringed lute (Shamisen) complete with a skin-covered soundbox (dou),
// elegant neck (sao), three large pegs (itomaki), and a resting bachi (plectrum). Crafted with warm wood and ivory-vinyl tones.

export const meta = {
    id: 'three_stringed_shamisen',
    name: 'Three-Stringed Shamisen',
    pack: 'feudal_japan',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'musical_instrument'],
    sceneTags: ['instrument', 'shamisen', 'traditional', 'japan', 'feudal_japan', 'stringed', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'legendary'] },
        woodTone: { type: 'select', group: 'style', default: 'dark_cherry', options: ['dark_cherry', 'natural_oak', 'ebony'] },
        neckLength: { type: 'number', group: 'proportion', default: 0.74, min: 0.62, max: 0.86, step: 0.04 },
        soundboxSize: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.22, step: 0.02 },
        hasBachiPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Maple Shamisen', values: { rarity: 'rare', woodTone: 'dark_cherry', neckLength: 0.74, soundboxSize: 0.18, hasBachiPlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Traveler Mini-Shamisen', values: { rarity: 'common', woodTone: 'natural_oak', neckLength: 0.62, soundboxSize: 0.14, hasBachiPlinth: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Kabuki Masterpiece', values: { rarity: 'legendary', woodTone: 'ebony', neckLength: 0.86, soundboxSize: 0.22, hasBachiPlinth: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Spirited Moon Glow', values: { rarity: 'legendary', woodTone: 'ebony', neckLength: 0.78, soundboxSize: 0.18, hasBachiPlinth: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ronin Plain Lute', values: { rarity: 'common', woodTone: 'natural_oak', neckLength: 0.70, soundboxSize: 0.18, hasBachiPlinth: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['feudal_wooden_biwa', 'taiko_drum_shrine', 'kabuki_stage_plinth', 'koto_zither_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'rare');
    const woodTone = pick(options.woodTone, ['dark_cherry', 'natural_oak', 'ebony'], 'dark_cherry');
    const neckLength = clamp(options.neckLength, 0.62, 0.86, 0.74);
    const soundboxSize = clamp(options.soundboxSize, 0.14, 0.22, 0.18);
    const hasBachiPlinth = options.hasBachiPlinth !== undefined ? Boolean(options.hasBachiPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, woodTone, neckLength, soundboxSize, hasBachiPlinth, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // 60-30-10 Palette Config
    const WOOD_PALETTES = {
        dark_cherry: { wood: '#6E2C1B', core: '#502014', trim: '#C59B27' },
        natural_oak: { wood: '#A06E40', core: '#7A502C', trim: '#E5C05B' },
        ebony: { wood: '#232323', core: '#121212', trim: '#D4A24C' }
    };
    const activeWood = WOOD_PALETTES[woodTone] || WOOD_PALETTES.dark_cherry;

    const SKIN_COLOR = '#F4EAD4'; // Ivory/parchment tone
    const GOLD_HARDWARE = '#E5B842';
    const SILK_STRINGS = '#FCE6A2';
    const GLOW_COLOR = '#00F0FF'; // Mystical cyan glow for legendary/night states

    const L = strictLayout({
        S,
        neckH: neckLength * S,
        neckW: 0.024 * S,
        neckD: 0.020 * S,
        boxW: soundboxSize * S,
        boxH: soundboxSize * 1.1 * S,
        boxD: 0.068 * S,
        headstockH: 0.12 * S,
        bachiW: 0.082 * S
    });

    // Material Definitions
    const matWood = makeMat('mat_shamisen_wood', 'wood_natural', { color: activeWood.wood, roughness: 0.68, metalness: 0.05, microKind: 'wood' });
    const matDeepWood = makeMat('mat_shamisen_deep_wood', 'wood_natural', { color: activeWood.core, roughness: 0.74, metalness: 0.02 });
    const matSkin = makeMat('mat_shamisen_skin', 'organic_skin', { color: SKIN_COLOR, roughness: 0.82, metalness: 0.01, microKind: 'leather' });
    const matHardware = makeMat('mat_shamisen_hardware', 'metal_hardware', { color: GOLD_HARDWARE, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
    const matStrings = makeMat('mat_strings', 'cloth_accent', { color: SILK_STRINGS, roughness: 0.50, metalness: 0.05, microKind: 'cloth' });
    
    // Mystical/Enchanted glowing gems and strings for Legendaries or Night Mode
    const matGlow = makeMat('mat_shamisen_glow', 'emissive_core', {
        color: GLOW_COLOR, roughness: 0.10, metalness: 0.20,
        emissive: GLOW_COLOR, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: GLOW_COLOR, dayEmissiveIntensity: 0.1, nightEmissive: GLOW_COLOR, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const wp = WOOD_PALETTES[applied.woodTone] || WOOD_PALETTES.dark_cherry;
        if (matByName.mat_shamisen_wood) matByName.mat_shamisen_wood.color.set(wp.wood);
        if (matByName.mat_shamisen_deep_wood) matByName.mat_shamisen_deep_wood.color.set(wp.core);
        if (matByName.mat_shamisen_glow) {
            const glowInt = applied.nightMode ? 1.5 : 0.2;
            setDayEmissive(matByName.mat_shamisen_glow, GLOW_COLOR, 0.1);
            setNightEmissive(matByName.mat_shamisen_glow, GLOW_COLOR, glowInt);
        }
    });

    // 1. SOUNDBOX (Dou)
    // The main resonance chamber, rounded cushion box
    const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.026 * S, 3, 2.5), 0.12);
    const soundbox = markNamedPart(makeMesh('soundbox_rim', boxGeo, matWood));
    soundbox.position.set(0, -L.boxH * 0.42, 0); // Positioned slightly below grip origin
    animGroup.add(soundbox);
    boxGeo.dispose();

    // Front skin membrane (where the bachi strikes)
    const skinGeoFront = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.90, L.boxH * 0.90, 0.008 * S, 0.020 * S, 2, 2.5), 0.08);
    const skinFront = makeMesh('soundbox_skin_front', skinGeoFront, matSkin);
    skinFront.position.set(0, -L.boxH * 0.42, L.boxD * 0.50 + 0.001 * S);
    animGroup.add(skinFront);
    skinGeoFront.dispose();

    // Back skin membrane
    const skinGeoBack = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.90, L.boxH * 0.90, 0.008 * S, 0.020 * S, 2, 2.5), 0.08);
    const skinBack = makeMesh('soundbox_skin_back', skinGeoBack, matSkin);
    skinBack.position.set(0, -L.boxH * 0.42, -L.boxD * 0.50 - 0.001 * S);
    animGroup.add(skinBack);
    skinGeoBack.dispose();

    // 2. NECK (Sao) & GRIP
    // Built along +Y as a vertical handheld weapon-style neck.
    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckW, L.neckH, L.neckD, 0.006 * S, 2, 2.3), 0.1);
    const neck = markNamedPart(makeMesh('shamisen_neck', neckGeo, matWood));
    neck.position.set(0, L.neckH * 0.5, 0);
    animGroup.add(neck);
    neckGeo.dispose();

    // Tailpiece spike (Nakago) emerging from bottom of soundbox
    const tailSpikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.058 * S, 0.016 * S, 0.004 * S, 2, 2.0));
    const tailSpike = makeMesh('neck_tail_spike', tailSpikeGeo, matHardware);
    tailSpike.position.set(0, -L.boxH * 0.92 - 0.012 * S, 0);
    animGroup.add(tailSpike);
    tailSpikeGeo.dispose();

    // Tailpiece string-holder anchor (Neo)
    const neoGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, -0.012 * S], [0.018 * S, -0.012 * S],
        [0.012 * S, 0.020 * S], [-0.012 * S, 0.020 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S }));
    const neo = makeMesh('string_neo_holder', neoGeo, matDeepWood);
    neo.position.set(0, -L.boxH * 0.84, L.boxD * 0.52 + 0.006 * S);
    animGroup.add(neo);
    neoGeo.dispose();

    // 3. HEADSTOCK (Tenjin)
    // Elaborately carved curved scroll housing the tuning pegs.
    const headstockY = L.neckH + 0.01 * S;
    const headstockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.neckW * 0.8, 0], [L.neckW * 0.8, 0],
        [L.neckW * 1.3, L.headstockH * 0.7], [L.neckW * 0.6, L.headstockH],
        [-L.neckW * 0.6, L.headstockH], [-L.neckW * 1.3, L.headstockH * 0.7]
    ], L.neckD * 1.32, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S }), 0.12);
    const headstock = makeMesh('headstock_scroll', headstockGeo, matWood);
    headstock.position.set(0, headstockY, 0);
    animGroup.add(headstock);
    headstockGeo.dispose();

    // 4. TUNING PEGS (Itomaki)
    // Traditional bulky, faceted pegs sticking out from the sides of the headstock.
    const pegBaseGeo = new THREE.CylinderGeometry(0.006 * S, 0.004 * S, 0.048 * S, 8);
    const pegFacetedCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.028 * S, 0.022 * S, 0.003 * S, 2, 2.0));

    // Peg positions: asymmetrical configuration (two on left, one on right)
    const PEG_CONFIGS = [
        { name: 'peg_1', side: -1, y: headstockY + 0.03 * S, xOffset: -L.neckW * 1.0 },
        { name: 'peg_2', side: 1,  y: headstockY + 0.06 * S, xOffset: L.neckW * 1.1 },
        { name: 'peg_3', side: -1, y: headstockY + 0.09 * S, xOffset: -L.neckW * 1.0 }
    ];

    PEG_CONFIGS.forEach((cfg) => {
        const pegGroup = mountPivotAtLocal(`${cfg.name}_pivot`, animGroup, [cfg.xOffset, cfg.y, 0], {
            role: 'rotary_mechanism', order: 'YXZ', axes: ['x'],
            idleMotion: { spinRpm: 0, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        });
        
        // Peg shaft insertion
        const shaft = makeMesh(`${cfg.name}_shaft`, pegBaseGeo, matHardware);
        shaft.rotation.z = Math.PI / 2 * cfg.side;
        shaft.position.set(0.016 * S * cfg.side, 0, 0);
        pegGroup.add(shaft);

        // Bulky paddle handle on the peg
        const paddle = makeMesh(`${cfg.name}_paddle`, pegFacetedCapGeo, matDeepWood);
        paddle.rotation.z = Math.PI / 2 * cfg.side;
        paddle.position.set(0.040 * S * cfg.side, 0, 0);
        pegGroup.add(paddle);
    });
    pegBaseGeo.dispose();
    pegFacetedCapGeo.dispose();

    // 5. BRIDGE (Koma)
    // Small ivory wedge holding strings over the soundbox skin
    const komaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, 0], [0.016 * S, 0], [0.008 * S, 0.012 * S], [-0.008 * S, 0.012 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S }));
    const koma = makeMesh('bridge_koma', komaGeo, matDeepWood);
    koma.position.set(0, -L.boxH * 0.68, L.boxD * 0.52 + 0.006 * S);
    animGroup.add(koma);
    komaGeo.dispose();

    // 6. THREE SILK STRINGS
    // Stretching from bottom soundbox tailpiece, over the bridge, up to the tuning pegs.
    const stringOffsets = [-0.008 * S, 0, 0.008 * S];
    stringOffsets.forEach((offset, idx) => {
        const stringMesh = makeSkinnedTube(`string_${idx + 1}`, [
            [offset, -L.boxH * 0.82, L.boxD * 0.52 + 0.008 * S],
            [offset, -L.boxH * 0.42, L.boxD * 0.52 + 0.010 * S],
            [offset, L.neckH * 0.5, L.neckD * 0.52 + 0.004 * S],
            [offset * 0.4, headstockY + 0.04 * S + idx * 0.02 * S, L.neckD * 0.60]
        ], 0.0022 * S, (rarity === 'legendary' ? matGlow : matStrings), {
            boneCount: 4, bonePrefix: `string_${idx + 1}_b`, parent: animGroup, profile: 'round'
        });
    });

    // 7. THE BACHI (Traditional Large Fan Plectrum)
    if (hasBachiPlinth) {
        // Flat, elegant triangular ivory blade plectrum mounted artistically resting over the soundbox rim
        const bachiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.05 * S],
            [-L.bachiW * 0.5, 0.04 * S],
            [0, 0.03 * S],
            [L.bachiW * 0.5, 0.04 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S }), 0.1);
        
        const bachi = makeMesh('bachi_plectrum', bachiGeo, matSkin);
        bachi.position.set(L.boxW * 0.40, -L.boxH * 0.38, L.boxD * 0.50 + 0.012 * S);
        bachi.rotation.set(0.1, -0.15, -Math.PI / 6);
        animGroup.add(bachi);
        bachiGeo.dispose();
    }

    // Traditional Kamon (Flower/Crest Emblem) on the skin of the Soundbox
    const kamonMat = makeCanvasDecal('mat_kamon_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = activeWood.wood;
        ctx2d.lineWidth = 14;
        // Draw elegant circle border
        ctx2d.beginPath();
        ctx2d.arc(w / 2, h / 2, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        
        // Inside Flower Petals (Asymmetric stylized blossom)
        ctx2d.fillStyle = activeWood.wood;
        for (let i = 0; i < 5; i++) {
            const angle = (i * Math.PI * 2) / 5;
            const cx = w / 2 + Math.cos(angle) * w * 0.16;
            const cy = h / 2 + Math.sin(angle) * h * 0.16;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 256, height: 256, roughness: 0.70, metalness: 0.05, transparent: true });
    mountSurfaceDecal('soundbox_kamon', skinFront, kamonMat, [0.064 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.002 * S, parent: animGroup });

    // Enforce interactive/instrument sockets & hardware collision bounds
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.neckH * 0.4, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headstockY + L.headstockH, 0], [0, 0, 0], { accepts: ['vfx_music_notes', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shamisen_neck', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
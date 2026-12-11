// Asset: monument_stone_sword | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Description: A monumental ancient stone sword plunged into a giant stone plinth, acting as a historical landmark.

export const meta = {
    id: 'monument_stone_sword',
    name: 'Colossal Stone Sword Monument',
    pack: 'medieval_kingdom',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'ancient_ruin', 'night_beacon'],
    sceneTags: ['monument', 'sword', 'ruin', 'statue', 'shrine', 'medieval', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_brass', options: ['granite_brass', 'mossy_iron', 'obsidian_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasVines: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Stone Sword', values: { colorway: 'granite_brass', accentColor: '', bladeHeight: 1.0, hasVines: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Crumbling Relic Spire', values: { colorway: 'mossy_iron', accentColor: '', bladeHeight: 0.85, hasVines: true, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Colossal Titan Sword', values: { colorway: 'granite_brass', accentColor: '', bladeHeight: 1.2, hasVines: true, hasFloodlights: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Runic Shadow Obelisk', values: { colorway: 'obsidian_magenta', accentColor: '#FF3B6B', bladeHeight: 1.05, hasVines: false, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ancient Ironblade Shrine', values: { colorway: 'mossy_iron', accentColor: '#FF9E2C', bladeHeight: 1.1, hasVines: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['monument_guardian_statue', 'medieval_castle_keep', 'medieval_market_shrine', 'ancient_runic_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFaceted,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_brass', 'mossy_iron', 'obsidian_magenta'], 'granite_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeHeight = clamp(options.bladeHeight, 0.85, 1.2, 1.0);
    const hasVines = options.hasVines !== undefined ? Boolean(options.hasVines) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeHeight, hasVines, hasFloodlights, nightMode, scale: S });

    const PALETTES = {
        granite_brass: { stone: '#A6A29A', trim: '#D4A24C', dark: '#4E535C', glow: '#FF9E2C', vine: '#3B8C5A' },
        mossy_iron: { stone: '#7D8570', trim: '#737F8C', dark: '#383D34', glow: '#00E5FF', vine: '#2E6F40' },
        obsidian_magenta: { stone: '#2C2B30', trim: '#5A3A22', dark: '#151417', glow: '#FF3B6B', vine: '#8A3B5C' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 10.5 * S,
        plinthH: 2.5 * S,
        altarW: 7.8 * S,
        altarH: 1.8 * S,
        guardW: 8.2 * S,
        guardH: 1.4 * S,
        guardD: 2.2 * S,
        bladeW: 3.4 * S,
        bladeH: 16.5 * S * bladeHeight,
        bladeD: 0.95 * S,
        hiltH: 4.8 * S,
        hiltR: 0.65 * S,
        pommelR: 1.1 * S
    });

    const matStone = makeMat('mat_ms_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matTrim = makeMat('mat_ms_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matDark = makeMat('mat_ms_dark', 'stone_mineral', { color: pal.dark, roughness: 0.92, metalness: 0.04 });
    const matVine = makeMat('mat_ms_vines', 'organic_skin', { color: pal.vine, roughness: 0.85, metalness: 0.01 });
    const matGlow = makeMat('mat_ms_runes', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ms_stone) matByName.mat_ms_stone.color.set(p.stone);
        if (matByName.mat_ms_trim) matByName.mat_ms_trim.color.set(p.trim);
        if (matByName.mat_ms_dark) matByName.mat_ms_dark.color.set(p.dark);
        if (matByName.mat_ms_vines) matByName.mat_ms_vines.color.set(p.vine);
        if (matByName.mat_ms_runes) {
            matByName.mat_ms_runes.color.set(g);
            setDayEmissive(matByName.mat_ms_runes, g, 0.25);
            setNightEmissive(matByName.mat_ms_runes, g, 1.85);
        }
    });

    const baseSteps = markNamedPart(makeMesh('monument_steps', makeRoundedBox(L.plinthW + 1.5 * S, 0.6 * S, L.plinthW + 1.5 * S, 0.12 * S, 1, 2.5), matStone));
    baseSteps.position.set(0, 0.3 * S, 0);
    animGroup.add(baseSteps);

    const plinth = markNamedPart(makeMesh('monument_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.2 * S, 2, 2.5), matDark));
    plinth.position.set(0, 0.6 * S + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const altar = markNamedPart(makeMesh('monument_altar', bakeConvexEdgeHighlight(makeRoundedBox(L.altarW, L.altarH, L.altarW, 0.15 * S, 2, 2.5, 0.85)), matStone));
    altar.position.set(0, 0.6 * S + L.plinthH + L.altarH * 0.5 - 0.02 * S, 0);
    animGroup.add(altar);

    const entryPortal = markNamedPart(makeMesh('monument_vestibule', makeRecessedPanel(2.2 * S, 1.9 * S, 0.7 * S, 0.25 * S, 0.45 * S, 0.06 * S), matDark));
    entryPortal.position.set(0, 0.6 * S + L.plinthH + 0.95 * S, L.altarW * 0.5 + 0.04 * S);
    animGroup.add(entryPortal);

    const matPlaque = makeCanvasDecal('mat_ms_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D1C20';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 16;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 36px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SACRED SWORD MONUMENT', w * 0.5, h * 0.42, w - 100);
        ctx2d.fillRect(80, h * 0.65, w - 160, 20);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.3 });
    mountSurfaceDecal('monument_altar_plaque', altar, matPlaque, [2.5 * S, 0.75 * S], { face: '+z', offsetUV: [0, 0.52 * S], surfaceOffset: 0.015 * S, parent: animGroup });

    const bladeBaseY = 0.6 * S + L.plinthH + L.altarH - 0.5 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW, L.bladeH, L.bladeD, 0.12 * S, 2, 2.6, 0.65));
    const blade = markNamedPart(makeMesh('monument_blade', bladeGeo, matStone));
    blade.position.set(0, bladeBaseY + L.bladeH * 0.5, 0);
    animGroup.add(blade);

    const fullerGeo = makeRoundedBox(L.bladeW * 0.28, L.bladeH * 0.72, L.bladeD * 0.35, 0.05 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const fuller = makeMesh(`monument_blade_fuller_${sz > 0 ? 'f' : 'b'}`, fullerGeo, matDark);
        fuller.position.set(0, bladeBaseY + L.bladeH * 0.45, sz * (L.bladeD * 0.42));
        animGroup.add(fuller);
    }
    fullerGeo.dispose();

    const guardBaseY = bladeBaseY + L.bladeH - 0.2 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardW, L.guardH, L.guardD, 0.18 * S, 2, 2.55, 0.82));
    const guard = markNamedPart(makeMesh('monument_guard', guardGeo, matTrim));
    guard.position.set(0, guardBaseY + L.guardH * 0.5, 0);
    animGroup.add(guard);

    const hiltBaseY = guardBaseY + L.guardH - 0.05 * S;
    const hiltGeo = makeRoundedBox(L.hiltR * 2, L.hiltH, L.hiltR * 2, 0.1 * S, 1, 2.5);
    const hilt = markNamedPart(makeMesh('monument_hilt_grip', hiltGeo, matStone));
    hilt.position.set(0, hiltBaseY + L.hiltH * 0.5, 0);
    animGroup.add(hilt);

    const hiltRibbonGeo = wrapRibbonOnSurface((y, t) => L.hiltR + 0.06 * S, hiltBaseY + 0.2 * S, hiltBaseY + L.hiltH - 0.2 * S, {
        turns: 4.0, samples: 32, thickness: 0.08 * S, width: 0.16 * S, embed: 0.02 * S
    });
    animGroup.add(markNamedPart(makeMesh('monument_hilt_wrap', hiltRibbonGeo, matTrim)));
    hiltRibbonGeo.dispose();

    const pommelY = hiltBaseY + L.hiltH;
    const pommelGeo = makeRoundedBox(L.pommelR * 2, 1.2 * S, L.pommelR * 2, 0.25 * S, 2, 2.5);
    const pommel = markNamedPart(makeMesh('monument_pommel', pommelGeo, matTrim));
    pommel.position.set(0, pommelY + 0.6 * S, 0);
    animGroup.add(pommel);

    const beaconGeo = new THREE.SphereGeometry(0.35 * S, 10, 8);
    const beacon = makeMesh('monument_apex_orb', beaconGeo, matGlow, false);
    beacon.position.set(0, pommelY + 1.2 * S + 0.25 * S, 0);
    animGroup.add(beacon);
    beaconGeo.dispose();

    const wingGeo = makeRoundedBox(1.5 * S, L.bladeH * 0.42, 1.5 * S, 0.15 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const wing = makeMesh(`monument_buttress_${sx > 0 ? 'l' : 'r'}`, wingGeo, matDark);
        wing.position.set(sx * (L.altarW * 0.54), bladeBaseY + L.bladeH * 0.2, 0);
        animGroup.add(wing);
    }
    wingGeo.dispose();

    const stepCapGeo = makeRoundedBox(L.altarW + 0.4 * S, 0.35 * S, L.altarW + 0.4 * S, 0.08 * S, 1, 2.5);
    const altarCornice = makeMesh('monument_altar_cornice', stepCapGeo, matTrim);
    altarCornice.position.set(0, 0.6 * S + L.plinthH + L.altarH - 0.15 * S, 0);
    animGroup.add(altarCornice);
    stepCapGeo.dispose();

    const bollardGeo = makeRoundedBox(0.45 * S, 1.0 * S, 0.45 * S, 0.06 * S, 1, 2.5);
    const bollardRingGeo = makeRoundedBox(0.55 * S, 0.12 * S, 0.55 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bol = makeMesh(`monument_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matStone);
            bol.position.set(sx * (L.plinthW * 0.45), 0.6 * S + 0.5 * S, sz * (L.plinthW * 0.45));
            animGroup.add(bol);
            const ring = makeMesh(`monument_bollard_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardRingGeo, matTrim);
            ring.position.set(bol.position.x, bol.position.y + 0.35 * S, bol.position.z);
            animGroup.add(ring);
        }
    }
    bollardGeo.dispose(); bollardRingGeo.dispose();

    const runeGeo = makeRoundedBox(0.24 * S, 0.55 * S, 0.12 * S, 0.03 * S, 1, 2.5);
    for (let ri = 0; ri < 3; ri++) {
        const ry = bladeBaseY + L.bladeH * (0.28 + ri * 0.18);
        for (const sz of [-1, 1]) {
            const rune = makeMesh(`monument_runic_node_${ri + 1}_${sz > 0 ? 'f' : 'b'}`, runeGeo, matGlow, false);
            rune.position.set(0, ry, sz * (L.bladeD * 0.44));
            animGroup.add(rune);
        }
    }
    runeGeo.dispose();

    if (hasVines) {
        const vineRibbonGeo = wrapRibbonOnSurface((y, t) => (L.bladeW * 0.48) + 0.08 * S, bladeBaseY + 0.5 * S, bladeBaseY + L.bladeH * 0.6, {
            turns: 1.2, samples: 24, thickness: 0.1 * S, width: 0.28 * S, embed: 0.02 * S
        });
        const vines = markNamedPart(makeMesh('monument_vines_cascade', vineRibbonGeo, matVine));
        animGroup.add(vines);
        vineRibbonGeo.dispose();
    }

    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.6 * S, 0.9 * S, 0.6 * S, 0.08 * S, 1, 2.5);
        const bulbGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`monument_floodpost_${fx}_${fz}`, postGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.3 * S, embed: 0.04 * S });
            animGroup.add(post);
            const bulb = makeMesh(`monument_floodlight_bulb_${fx}_${fz}`, bulbGeo, matGlow, false);
            bulb.position.set(post.position.x, post.position.y + 0.54 * S, post.position.z);
            animGroup.add(bulb);
        }
        postGeo.dispose(); bulbGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0.6 * S + L.plinthH, L.altarW * 0.5 + 0.6 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, pommelY + 1.2 * S + 0.6 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_sword_monument', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
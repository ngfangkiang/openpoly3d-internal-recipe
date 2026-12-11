// Asset: colossal_stone_sword_monument | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama | Height: ~29m

export const meta = {
    id: 'colossal_stone_sword_monument',
    name: 'Colossal Stone Sword Monument',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'monument', 'sword', 'stone', 'ancient', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_bronze', options: ['granite_bronze', 'obsidian_cyan', 'sandstone_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasButtresses: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Hero Monument', values: { colorway: 'granite_bronze', accentColor: '', spireRatio: 1.0, hasButtresses: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Wayside Blade', values: { colorway: 'sandstone_gold', accentColor: '', spireRatio: 0.9, hasButtresses: false, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Citadel Greatsword', values: { colorway: 'granite_bronze', accentColor: '', spireRatio: 1.15, hasButtresses: true, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Obsidian Runic Beacon', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', spireRatio: 1.05, hasButtresses: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Terrace Monolith', values: { colorway: 'obsidian_cyan', accentColor: '#FF9E2C', spireRatio: 1.0, hasButtresses: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ancient_rune_waystone', 'ruined_colossus_gate', 'sanctuary_brazier_pillar', 'heroic_knight_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeFaceted,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_bronze', 'obsidian_cyan', 'sandstone_gold'], 'granite_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasButtresses = options.hasButtresses !== undefined ? Boolean(options.hasButtresses) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasButtresses, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_bronze: { stone: '#868E99', blade: '#A2ABB6', dark: '#4A515C', trim: '#C99646', banner: '#A83240', glow: '#FF9E2C' },
        obsidian_cyan: { stone: '#363E4D', blade: '#4E5869', dark: '#212630', trim: '#B4C1CE', banner: '#2A5CAA', glow: '#00E5FF' },
        sandstone_gold: { stone: '#CBB084', blade: '#DFC79F', dark: '#5E4B38', trim: '#D4A24C', banner: '#3B7A54', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseStepW: 11.6 * S, baseStepH: 0.52 * S,
        plinthW: 10.0 * S, plinthH: 1.50 * S,
        tier2W: 7.6 * S, tier2H: 2.10 * S,
        bladeBaseY: 2.60 * S,
        bladeH: 15.8 * S * spireRatio,
        bladeHalfW: 1.58 * S,
        bladeThickZ: 0.92 * S,
        guardHalfW: 5.15 * S,
        guardHubW: 2.85 * S,
        guardH: 1.85 * S,
        guardD: 1.68 * S,
        gripH: 5.40 * S * spireRatio,
        rGripBot: 0.72 * S,
        rGripTop: 0.62 * S,
        pommelH: 3.10 * S * spireRatio,
        rPommel: 1.24 * S,
        rBeacon: 0.48 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_sw_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matBlade = makeMat('mat_sw_blade', 'stone_mineral', { color: pal.blade, roughness: 0.82, metalness: 0.04, microKind: 'stone' });
    const matDark = makeMat('mat_sw_dark', 'stone_mineral', { color: pal.dark, roughness: 0.90, metalness: 0.04, microKind: 'stone' });
    const matTrim = makeMat('mat_sw_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBanner = makeMat('mat_sw_banner', 'cloth_accent', { color: pal.banner, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_sw_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sw_stone) matByName.mat_sw_stone.color.set(p.stone);
        if (matByName.mat_sw_blade) matByName.mat_sw_blade.color.set(p.blade);
        if (matByName.mat_sw_dark) matByName.mat_sw_dark.color.set(p.dark);
        if (matByName.mat_sw_trim) matByName.mat_sw_trim.color.set(p.trim);
        if (matByName.mat_sw_banner) matByName.mat_sw_banner.color.set(p.banner);
        if (matByName.mat_sw_beacon) {
            matByName.mat_sw_beacon.color.set(g);
            setDayEmissive(matByName.mat_sw_beacon, g, 0.35);
            setNightEmissive(matByName.mat_sw_beacon, g, 1.65);
        }
    });

    // --- 1. Stepped Monumental Plinth & Sanctuary Dais ---
    const baseStep = markNamedPart(makeMesh('monument_base_step', makeRoundedBox(L.baseStepW, L.baseStepH, L.baseStepW, 0.12 * S, 2, L.smooth), matStone));
    baseStep.position.set(0, L.baseStepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh('monument_plinth_lower', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, L.smooth), matDark));
    plinth.position.set(0, L.baseStepH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);
    const plinthTopY = L.baseStepH + L.plinthH - 0.04 * S;

    const tier2 = markNamedPart(makeMesh('monument_plinth_upper', makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.14 * S, 2, L.smooth, 0.94), matStone));
    tier2.position.set(0, plinthTopY + L.tier2H * 0.5 - 0.04 * S, 0);
    animGroup.add(tier2);
    const terraceY = plinthTopY + L.tier2H - 0.04 * S;

    const tierCornice = makeMesh('monument_tier_cornice', makeRoundedBox(L.tier2W + 0.32 * S, 0.30 * S, L.tier2W + 0.32 * S, 0.07 * S, 1, L.smooth), matTrim);
    tierCornice.position.set(0, terraceY - 0.10 * S, 0);
    animGroup.add(tierCornice);

    const ringGeo = makeLatheProfile([
        [0, 0], [3.05 * S, 0], [3.10 * S, 0.12 * S], [2.85 * S, 0.22 * S], [0, 0.22 * S]
    ], 12);
    const terraceRing = makeMesh('monument_terrace_ring', ringGeo, matDark);
    terraceRing.position.set(0, terraceY - 0.03 * S, 0);
    animGroup.add(terraceRing);
    ringGeo.dispose();

    // Front (+Z) ceremonial stairs & recessed sanctuary alcove
    for (let si = 0; si < 4; si++) {
        const sw = (3.6 - si * 0.18) * S;
        const sh = 0.40 * S;
        const sd = 0.52 * S;
        const step = makeMesh(`monument_front_stair_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.05 * S, 1, L.smooth), matStone);
        step.position.set(0, sh * 0.5 + si * 0.38 * S, L.plinthW * 0.5 + 0.58 * S - si * 0.42 * S);
        animGroup.add(step);
    }
    const cheekGeo = makeRoundedBox(0.42 * S, 1.35 * S, 1.95 * S, 0.06 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`monument_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matDark);
        cheek.position.set(sx * 1.98 * S, 0.68 * S, L.plinthW * 0.5 - 0.04 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const entryPortal = markNamedPart(makeMesh('monument_entry_portal', makeRecessedPanel(2.35 * S, 1.68 * S, 0.65 * S, 0.26 * S, 0.40 * S, 0.05 * S), matDark));
    entryPortal.position.set(0, plinthTopY + 0.86 * S, L.tier2W * 0.5 + 0.12 * S);
    animGroup.add(entryPortal);

    const backAlcove = markNamedPart(makeMesh('monument_back_alcove', makeRecessedPanel(2.15 * S, 1.56 * S, 0.60 * S, 0.24 * S, 0.36 * S, 0.05 * S, { upAxis: '-z' }), matDark));
    backAlcove.position.set(0, plinthTopY + 0.86 * S, -(L.tier2W * 0.5 + 0.12 * S));
    animGroup.add(backAlcove);

    const matPlaque = makeCanvasDecal('mat_sw_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#22262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BLADE OF THE ANCIENTS', w * 0.5, h * 0.42, w - 96);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(96, h * 0.68, w - 192, 16);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('monument_plaque_sign', tier2, matPlaque, [2.75 * S, 0.74 * S], { face: '+z', offsetUV: [0, 0.62 * S], surfaceOffset: 0.022 * S, parent: animGroup });

    // Corner pilasters & lower plinth bollards
    const pilGeo = makeRoundedBox(0.58 * S, L.tier2H - 0.16 * S, 0.58 * S, 0.08 * S, 1, L.smooth);
    const bolGeo = makeRoundedBox(0.46 * S, 0.96 * S, 0.46 * S, 0.07 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`monument_corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDark);
            pil.position.set(sx * (L.tier2W * 0.46), plinthTopY + L.tier2H * 0.5 - 0.06 * S, sz * (L.tier2W * 0.46));
            animGroup.add(pil);
            const bol = makeMesh(`monument_plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bolGeo, matTrim);
            bol.position.set(sx * (L.plinthW * 0.43), plinthTopY + 0.44 * S, sz * (L.plinthW * 0.43));
            animGroup.add(bol);
        }
    }
    pilGeo.dispose(); bolGeo.dispose();

    // --- 2. Cleft Stone Altar Boulder & Macro Asymmetric Rune Stele ---
    const cleftMainGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(2.55 * S, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.1, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: 11 })));
    const cleftMain = markNamedPart(makeMesh('monument_cleft_boulder_main', cleftMainGeo, matDark));
    cleftMain.position.set(0, terraceY + 1.15 * S, 0);
    animGroup.add(cleftMain);
    cleftMainGeo.dispose();

    const shardDefs = [
        { name: 'cleft_shard_fl', pos: [1.75, 0.72, 1.35], r: 1.15, sx: 1.05, sy: 0.92, sz: 0.95, ry: 0.4, seed: 21 },
        { name: 'cleft_shard_fr', pos: [-1.80, 0.68, 1.25], r: 1.08, sx: 0.98, sy: 0.85, sz: 1.08, ry: -0.5, seed: 22 },
        { name: 'cleft_shard_bl', pos: [1.65, 0.78, -1.42], r: 1.22, sx: 1.10, sy: 1.02, sz: 0.92, ry: 1.1, seed: 23 },
        { name: 'cleft_shard_br', pos: [-1.72, 0.74, -1.35], r: 1.12, sx: 1.00, sy: 0.96, sz: 1.04, ry: -1.2, seed: 24 }
    ];
    for (const sd of shardDefs) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sd.r * S, { wSeg: 8, hSeg: 6, amp: 0.20, freq: 2.3, scaleX: sd.sx, scaleY: sd.sy, scaleZ: sd.sz, seed: sd.seed })));
        const shard = makeMesh(`monument_${sd.name}`, sGeo, matStone);
        shard.position.set(sd.pos[0] * S, terraceY + sd.pos[1] * S, sd.pos[2] * S);
        shard.rotation.set((rand() - 0.5) * 0.08, sd.ry, (rand() - 0.5) * 0.08);
        animGroup.add(shard);
        sGeo.dispose();
    }

    // Macro asymmetric focal accent: tilted ancient rune stele + banner + rubble on +X terrace
    const steleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.95 * S, 3.40 * S, 0.68 * S, 0.09 * S, 2, L.smooth, 0.76));
    const stele = markNamedPart(makeMesh('monument_asymmetric_stele', steleGeo, matStone));
    stele.position.set(2.85 * S, terraceY + 1.52 * S, 1.65 * S);
    stele.rotation.set(0.05, -0.35, -0.09);
    animGroup.add(stele);
    steleGeo.dispose();

    const bannerGeo = makeRoundedBox(0.62 * S, 1.95 * S, 0.10 * S, 0.03 * S, 1, L.smooth, 0.85);
    const banner = makeMesh('monument_stele_banner', bannerGeo, matBanner);
    banner.position.set(2.74 * S, terraceY + 1.68 * S, 2.02 * S);
    banner.rotation.set(0.05, -0.35, -0.09);
    animGroup.add(banner);
    bannerGeo.dispose();

    for (let ri = 0; ri < 2; ri++) {
        const rGeo = makeFaceted(makeSmoothBlob((0.46 + ri * 0.14) * S, { wSeg: 7, hSeg: 5, amp: 0.22, freq: 2.5, scaleX: 1.2, scaleY: 0.75, scaleZ: 1.0, seed: 40 + ri }));
        const rubble = makeMesh(`monument_stele_rubble_${ri + 1}`, rGeo, matDark);
        rubble.position.set((2.35 + ri * 0.65) * S, terraceY + 0.24 * S, (2.35 - ri * 0.35) * S);
        animGroup.add(rubble);
        rGeo.dispose();
    }

    // --- 3. Colossal Stone Sword Blade ---
    const bladePts = [
        [0, 0],
        [L.bladeHalfW * 0.72, L.bladeH * 0.15],
        [L.bladeHalfW, L.bladeH * 0.86],
        [L.bladeHalfW * 0.82, L.bladeH * 0.90],
        [L.bladeHalfW * 0.96, L.bladeH],
        [-L.bladeHalfW * 0.96, L.bladeH],
        [-L.bladeHalfW * 0.82, L.bladeH * 0.90],
        [-L.bladeHalfW, L.bladeH * 0.86],
        [-L.bladeHalfW * 0.72, L.bladeH * 0.15]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickZ, 0.16 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true, cornerRadius: 0.06 * S
    }));
    const blade = markNamedPart(makeMesh('monument_sword_blade', bladeGeo, matBlade));
    blade.position.set(0, L.bladeBaseY, 0);
    animGroup.add(blade);
    bladeGeo.dispose();

    // Central spine fullers & bronze anvil clamps (front +Z and back -Z)
    const fullerGeo = makeRoundedBox(0.56 * S, L.bladeH * 0.78, 0.26 * S, 0.05 * S, 1, L.smooth, 0.90);
    for (const sz of [-1, 1]) {
        const fuller = makeMesh(`monument_blade_fuller_${sz > 0 ? 'f' : 'b'}`, fullerGeo, matDark);
        fuller.position.set(0, L.bladeBaseY + L.bladeH * 0.54, sz * (L.bladeThickZ * 0.5 + 0.14 * S));
        animGroup.add(fuller);
    }
    fullerGeo.dispose();

    const clampGeo = makeRoundedBox(L.bladeHalfW * 2.28, 0.68 * S, L.bladeThickZ + 0.52 * S, 0.09 * S, 2, L.smooth);
    for (const [ci, cy] of [[1, terraceY + 2.35 * S], [2, L.bladeBaseY + L.bladeH * 0.88]]) {
        const clampMesh = makeMesh(`monument_blade_collar_${ci}`, clampGeo, matTrim);
        clampMesh.position.set(0, cy, 0);
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // Localized glowing rune inlays along blade center (front & back)
    const runeGeo = makeRoundedBox(0.24 * S, 1.35 * S, 0.12 * S, 0.03 * S, 1, L.smooth);
    for (let ri = 0; ri < 3; ri++) {
        const ry = L.bladeBaseY + L.bladeH * (0.34 + ri * 0.20);
        for (const sz of [-1, 1]) {
            const rune = makeMesh(`monument_blade_rune_${ri + 1}_${sz > 0 ? 'f' : 'b'}`, runeGeo, matGlow, false);
            rune.position.set(0, ry, sz * (L.bladeThickZ * 0.5 + 0.28 * S));
            animGroup.add(rune);
        }
    }
    runeGeo.dispose();

    // --- 4. Colossal Winged Crossguard ---
    const guardY = L.bladeBaseY + L.bladeH + L.guardH * 0.35;
    const guardHub = markNamedPart(makeMesh('monument_crossguard_hub', bakeConvexEdgeHighlight(makeRoundedBox(L.guardHubW, L.guardH, L.guardD, 0.16 * S, 2, L.smooth)), matDark));
    guardHub.position.set(0, guardY, 0);
    animGroup.add(guardHub);

    for (const sz of [-1, 1]) {
        const crest = makeMesh(`monument_guard_crest_${sz > 0 ? 'f' : 'b'}`, makeRecessedPanel(1.65 * S, 1.18 * S, 0.36 * S, 0.20 * S, 0.20 * S, 0.04 * S, { upAxis: sz > 0 ? '+z' : '-z' }), matTrim);
        crest.position.set(0, guardY, sz * (L.guardD * 0.5 + 0.04 * S));
        animGroup.add(crest);
        const gem = makeMesh(`monument_guard_gem_${sz > 0 ? 'f' : 'b'}`, makeFaceted(new THREE.OctahedronGeometry(0.36 * S, 0)), matGlow, false);
        gem.position.set(0, guardY, sz * (L.guardD * 0.5 + 0.20 * S));
        animGroup.add(gem);
    }

    const quillons = [];
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rawPts = [
            [sx * 1.10 * S, -0.78 * S],
            [sx * (L.guardHalfW - 0.65 * S), -0.45 * S],
            [sx * L.guardHalfW, 0.48 * S],
            [sx * (L.guardHalfW - 0.45 * S), 1.12 * S],
            [sx * (L.guardHalfW * 0.52), 0.58 * S],
            [sx * 1.10 * S, 0.72 * S]
        ];
        const qPts = sx > 0 ? rawPts : rawPts.slice().reverse();
        const qGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(qPts, L.guardD * 0.72, 0.12 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true }));
        const quillon = markNamedPart(makeMesh(`monument_quillon_wing_${tag}`, qGeo, matStone));
        quillon.position.set(0, guardY, 0);
        animGroup.add(quillon);
        quillons.push(quillon);
        qGeo.dispose();

        const cap = makeMesh(`monument_quillon_cap_${tag}`, makeRoundedBox(0.68 * S, 0.92 * S, L.guardD * 0.84, 0.10 * S, 1, L.smooth), matTrim);
        cap.position.set(sx * (L.guardHalfW - 0.18 * S), guardY + 0.62 * S, 0);
        cap.rotation.z = sx * 0.24;
        animGroup.add(cap);

        makeStrutBetween(
            `monument_quillon_brace_${tag}`,
            [sx * (L.bladeHalfW * 0.92), L.bladeBaseY + L.bladeH * 0.88, 0],
            [sx * (L.guardHalfW * 0.68), guardY - 0.35 * S, 0],
            [0.24 * S, 0.20 * S],
            matTrim,
            { embed: 0.18 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // --- 5. Colossal Grip & Helical Bronze Wrap ---
    const gripBaseY = guardY + L.guardH * 0.46;
    const gripTopY = gripBaseY + L.gripH;
    const gripGeo = makeLatheProfile([
        [0, 0], [L.rGripBot * 1.08, 0], [L.rGripBot, L.gripH * 0.08],
        [L.rGripBot * 0.94, L.gripH * 0.50], [L.rGripTop, L.gripH * 0.92],
        [L.rGripTop * 1.06, L.gripH], [0, L.gripH]
    ], 14);
    const grip = markNamedPart(makeMesh('monument_sword_grip', gripGeo, matDark));
    grip.position.set(0, gripBaseY, 0);
    animGroup.add(grip);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface((y, t) => (L.rGripBot + (L.rGripTop - L.rGripBot) * t) + 0.04 * S, gripBaseY + 0.42 * S, gripTopY - 0.42 * S, {
        turns: 3.0, samples: 36, thickness: 0.12 * S, width: 0.32 * S, embed: 0.03 * S
    });
    animGroup.add(markNamedPart(makeMesh('monument_grip_helical_wrap', wrapGeo, matTrim)));
    wrapGeo.dispose();

    const gCollarGeo = makeRoundedBox(L.rGripBot * 2.38, 0.44 * S, L.rGripBot * 2.38, 0.09 * S, 1, L.smooth);
    const gripCollarBot = makeMesh('monument_grip_collar_bot', gCollarGeo, matTrim);
    gripCollarBot.position.set(0, gripBaseY + 0.16 * S, 0);
    const gripCollarTop = makeMesh('monument_grip_collar_top', gCollarGeo, matTrim);
    gripCollarTop.scale.set(0.90, 1, 0.90);
    gripCollarTop.position.set(0, gripTopY - 0.14 * S, 0);
    animGroup.add(gripCollarBot, gripCollarTop);
    gCollarGeo.dispose();

    // --- 6. Colossal Pommel Crown & Apex Beacon ---
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGripTop * 1.15, 0], [L.rPommel, L.pommelH * 0.36],
        [L.rPommel * 0.92, L.pommelH * 0.68], [L.rPommel * 0.36, L.pommelH], [0, L.pommelH]
    ], 8));
    const pommel = markNamedPart(makeMesh('monument_pommel_crown', pommelGeo, matStone));
    pommel.position.set(0, gripTopY - 0.06 * S, 0);
    animGroup.add(pommel);
    pommelGeo.dispose();

    const pBandGeo = makeRoundedBox(L.rPommel * 2.08, 0.34 * S, L.rPommel * 2.08, 0.07 * S, 1, L.smooth);
    const pBand = makeMesh('monument_pommel_band', pBandGeo, matTrim);
    pBand.position.set(0, gripTopY + L.pommelH * 0.42, 0);
    animGroup.add(pBand);
    pBandGeo.dispose();

    const pFinGeo = makeRoundedBox(0.32 * S, 1.55 * S, 0.32 * S, 0.06 * S, 1, L.smooth, 0.72);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`monument_pommel_fin_${sx > 0 ? 'l' : 'r'}`, pFinGeo, matTrim);
        fin.position.set(sx * (L.rPommel * 0.88), gripTopY + L.pommelH * 0.72, 0);
        fin.rotation.z = -sx * 0.18;
        animGroup.add(fin);
    }
    pFinGeo.dispose();

    const apexY = gripTopY + L.pommelH;
    const beacon = markNamedPart(makeMesh('monument_apex_beacon', makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 1)), matGlow, false));
    beacon.position.set(0, apexY + L.rBeacon * 0.92, 0);
    animGroup.add(beacon);

    // --- 7. Structure Knob: Stone Flying Buttresses ---
    if (hasButtresses) {
        const pierGeo = makeRoundedBox(1.12 * S, 2.35 * S, 1.12 * S, 0.10 * S, 1, L.smooth, 0.88);
        const capGeo = makeRoundedBox(1.26 * S, 0.28 * S, 1.26 * S, 0.06 * S, 1, L.smooth);
        const bCoords = [
            ['fl', 2.85, 2.85], ['fr', -2.85, 2.85], ['bl', 2.85, -2.85], ['br', -2.85, -2.85]
        ];
        for (const [tag, bx, bz] of bCoords) {
            const pier = makeMesh(`monument_buttress_pier_${tag}`, pierGeo, matStone);
            pier.position.set(bx * S, terraceY + 1.12 * S, bz * S);
            const pCap = makeMesh(`monument_buttress_cap_${tag}`, capGeo, matTrim);
            pCap.position.set(bx * S, terraceY + 2.30 * S, bz * S);
            animGroup.add(pier, pCap);
            makeStrutBetween(
                `monument_buttress_strut_${tag}`,
                [bx * 0.92 * S, terraceY + 2.15 * S, bz * 0.92 * S],
                [(bx > 0 ? 1 : -1) * (L.bladeHalfW * 0.82), L.bladeBaseY + L.bladeH * 0.30, (bz > 0 ? 1 : -1) * (L.bladeThickZ * 0.42)],
                [0.34 * S, 0.26 * S],
                matDark,
                { embed: 0.24 * S, radialSeg: 8, parent: animGroup }
            );
        }
        pierGeo.dispose(); capGeo.dispose();
    }

    // --- 8. Structure Knob: Plinth Floodlight Braziers ---
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.62 * S, 0.96 * S, 0.62 * S, 0.09 * S, 1, L.smooth, 1.12);
        const lensGeo = makeFaceted(new THREE.OctahedronGeometry(0.28 * S, 0));
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const brazier = makeMesh(`monument_flood_brazier_${tag}`, lampGeo, matDark);
            placeOnPlinth(brazier, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(brazier);
            const lens = makeMesh(`monument_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(brazier.position.x, brazier.position.y + 0.62 * S, brazier.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose(); lensGeo.dispose();
    }

    // --- 9. Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, plinthTopY, L.tier2W * 0.5 + 0.85 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, apexY + L.rBeacon * 1.95, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseStep, plinth, tier2], { name: 'col_monument_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cleftMain, blade, grip, pommel], { name: 'col_monument_sword', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([guardHub, quillons[0], quillons[1]], { name: 'col_monument_crossguard', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'auto-bottom', rigMetrics: {}
    });
}
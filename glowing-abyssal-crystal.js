// Asset: glowing_abyssal_crystal | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama
// Silhouette: Porous basalt plinth + multi-tiered faceted crystal cluster + sunken bronze rune collar & floating core

export const meta = {
    id: 'glowing_abyssal_crystal',
    name: 'Glowing Abyssal Crystal',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_glow', 'equippable_sockets', 'environmental_prop'],
    sceneTags: ['crystal', 'abyssal', 'underwater', 'bioluminescent', 'reef', 'mineral', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_cyan', options: ['abyssal_cyan', 'trench_amethyst', 'thermal_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 2.05, step: 0.15 },
        crystalCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasAbyssalRelicRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Cyan Cluster',
            values: { colorway: 'abyssal_cyan', accentColor: '', spireHeight: 1.55, crystalCount: 5, hasAbyssalRelicRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Trench Outcrop',
            values: { colorway: 'abyssal_cyan', accentColor: '', spireHeight: 1.15, crystalCount: 3, hasAbyssalRelicRing: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Amethyst Spire',
            values: { colorway: 'trench_amethyst', accentColor: '', spireHeight: 2.05, crystalCount: 7, hasAbyssalRelicRing: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Deep Bioluminescence',
            values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', spireHeight: 1.70, crystalCount: 6, hasAbyssalRelicRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Raw Thermal Geode',
            values: { colorway: 'thermal_amber', accentColor: '#FF9E2C', spireHeight: 1.40, crystalCount: 4, hasAbyssalRelicRing: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['abyssal_hydrothermal_vent', 'bioluminescent_coral_arch', 'sunken_bronze_lantern', 'deep_sea_angler_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cyan', 'trench_amethyst', 'thermal_amber'], 'abyssal_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 1.15, 2.05, 1.55);
    const crystalCount = clampInt(options.crystalCount, 3, 7, 5);
    const hasAbyssalRelicRing = options.hasAbyssalRelicRing !== undefined ? Boolean(options.hasAbyssalRelicRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, crystalCount, hasAbyssalRelicRing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_cyan: {
            rock: '#364152', rockDark: '#262E3B',
            crystal: '#1B8FB8', crystalTip: '#5CE6FF',
            glow: '#00E5FF', bronze: '#9E7B42', coral: '#2C6E73', barnacle: '#7E8C99'
        },
        trench_amethyst: {
            rock: '#3C364D', rockDark: '#292438',
            crystal: '#7D3AC1', crystalTip: '#D88CFF',
            glow: '#E040FB', bronze: '#B08A4F', coral: '#5E3D7A', barnacle: '#8B8299'
        },
        thermal_amber: {
            rock: '#453B38', rockDark: '#2E2725',
            crystal: '#C96A24', crystalTip: '#FFC266',
            glow: '#FF9E2C', bronze: '#8C6A3E', coral: '#7A4733', barnacle: '#8E837B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireHeight,
        crystalCount,
        hasAbyssalRelicRing,
        plinthH: 0.16 * S,
        rPlinth: 0.86 * S,
        moundH: 0.42 * S,
        rMound: 0.76 * S,
        heroH: spireHeight * S,
        rHeroBase: 0.21 * S,
        rHeroMid: 0.24 * S,
        rRing: 0.56 * S,
        ringY: 0.44 * S,
        coreY: (0.42 + spireHeight + 0.26) * S,
        crownSocketY: (0.42 + spireHeight + 0.44) * S
    });

    const matRock = makeMat('mat_abyssal_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'cool', aoBottom: 0.52, aoTop: 1.0
    });
    const matRockDark = makeMat('mat_abyssal_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.92, metalness: 0.02,
        aoMode: 'cool', aoBottom: 0.48, aoTop: 0.96
    });
    const matCrystal = makeMat('mat_abyssal_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08,
        emissive: pal.crystalTip, emissiveIntensity: nightMode ? 0.36 : 0.12,
        dayEmissive: pal.crystalTip, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.crystalTip, nightEmissiveIntensity: 0.36,
        aoMode: 'cool', aoBottom: 0.65, aoTop: 1.05
    });
    const matCoreGlow = makeMat('mat_abyssal_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.48, pulseAmpRange: [0.78, 1.32] });

    const matBronze = makeMat('mat_abyssal_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        weathering: 'subtle'
    });
    const matCoral = makeMat('mat_abyssal_coral', 'secondary_trim', {
        color: pal.coral, roughness: 0.72, metalness: 0.04, microKind: 'scales'
    });
    const matBarnacle = makeMat('mat_abyssal_barnacle', 'secondary_trim', {
        color: pal.barnacle, roughness: 0.82, metalness: 0.02, microKind: 'horn_bone'
    });

    const runeDecalMat = makeCanvasDecal('mat_abyssal_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.rockDark, primaryColor: glowHex, accentColor: pal.bronze
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(4, w * 0.018);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.66, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.34, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_abyssal_rock) matByName.mat_abyssal_rock.color.set(p.rock);
        if (matByName.mat_abyssal_rock_dark) matByName.mat_abyssal_rock_dark.color.set(p.rockDark);
        if (matByName.mat_abyssal_crystal) {
            matByName.mat_abyssal_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_abyssal_crystal, p.crystalTip, 0.12);
            setNightEmissive(matByName.mat_abyssal_crystal, p.crystalTip, 0.36);
        }
        if (matByName.mat_abyssal_core_glow) {
            matByName.mat_abyssal_core_glow.color.set(g);
            setDayEmissive(matByName.mat_abyssal_core_glow, g, 0.48);
            setNightEmissive(matByName.mat_abyssal_core_glow, g, 1.55);
        }
        if (matByName.mat_abyssal_bronze) matByName.mat_abyssal_bronze.color.set(p.bronze);
        if (matByName.mat_abyssal_coral) matByName.mat_abyssal_coral.color.set(p.coral);
        if (matByName.mat_abyssal_barnacle) matByName.mat_abyssal_barnacle.color.set(p.barnacle);
        if (matByName.mat_abyssal_rune_decal) {
            setDayEmissive(matByName.mat_abyssal_rune_decal, g, 0.24);
            setNightEmissive(matByName.mat_abyssal_rune_decal, g, 0.95);
        }
    });

    const buildCrystalGeo = (height, rBase, rMid, sides = 6) => {
        const pts = [
            [0, 0],
            [rBase * 0.92, 0.0],
            [rBase, height * 0.08],
            [rMid, height * 0.72],
            [rMid * 0.88, height * 0.79],
            [0, height]
        ];
        return bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pts, sides, null, 28)), 0.14);
    };

    // 1. Grounded Basalt Plinth & Porous Abyssal Rock Mound (y >= 0)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.55],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('abyssal_basalt_plinth', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(plinthProfile, 10, [1.06, 1.0, 0.95], 25)), 0.08), matRockDark));
    plinthMesh.position.set(0, 0, 0);
    animGroup.add(plinthMesh);

    const moundGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.28 * S, 0], rx: 0.68 * S, ry: 0.24 * S, rz: 0.62 * S },
        { op: 'add', pos: [0.34 * S, 0.24 * S, 0.18 * S], rx: 0.34 * S, ry: 0.20 * S, rz: 0.30 * S },
        { op: 'add', pos: [-0.32 * S, 0.25 * S, -0.22 * S], rx: 0.36 * S, ry: 0.22 * S, rz: 0.32 * S },
        { op: 'add', pos: [-0.12 * S, 0.27 * S, 0.34 * S], rx: 0.32 * S, ry: 0.19 * S, rz: 0.28 * S },
        { op: 'sub', pos: [0.46 * S, 0.34 * S, -0.26 * S], r: 0.16 * S },
        { op: 'sub', pos: [-0.42 * S, 0.32 * S, 0.24 * S], r: 0.14 * S }
    ], { resolution: 20, blend: 0.16 * S, noiseAmp: 0.025 * S, noiseFreq: 3.4, seed: 42 })), 0.09);
    const moundMesh = markNamedPart(makeMesh('abyssal_reef_mound', moundGeo, matRock));
    moundMesh.position.set(0, 0.04 * S, 0);
    animGroup.add(moundMesh);

    const boulderConfigs = [
        { name: 'abyssal_boulder_rear_l', pos: [0.56 * S, 0.16 * S, -0.44 * S], r: 0.22 * S, sc: [1.18, 0.78, 0.96], ry: 0.4 },
        { name: 'abyssal_boulder_rear_r', pos: [-0.54 * S, 0.17 * S, -0.42 * S], r: 0.25 * S, sc: [1.12, 0.85, 1.05], ry: -0.6 },
        { name: 'abyssal_boulder_flank_r', pos: [-0.62 * S, 0.14 * S, 0.24 * S], r: 0.19 * S, sc: [1.05, 0.72, 1.15], ry: 1.1 }
    ];
    for (const cfg of boulderConfigs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(cfg.r, {
            wSeg: 8, hSeg: 6, amp: 0.16, scaleX: cfg.sc[0], scaleY: cfg.sc[1], scaleZ: cfg.sc[2], seed: Math.floor(rand() * 1000)
        })), 0.07);
        const bMesh = makeMesh(cfg.name, bGeo, matRockDark);
        bMesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        bMesh.rotation.set((rand() - 0.5) * 0.08, cfg.ry, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
    }

    // 2. Hero Central Abyssal Crystal Spire + Internal Luminous Vein
    const heroSpireGeo = buildCrystalGeo(L.heroH, L.rHeroBase, L.rHeroMid, 6);
    const heroSpire = markNamedPart(makeMesh('crystal_spire_hero', heroSpireGeo, matCrystal));
    heroSpire.position.set(0.03 * S, 0.30 * S, -0.02 * S);
    heroSpire.rotation.set(-0.06, 0.22, -0.08);
    animGroup.add(heroSpire);

    const coreVeinGeo = buildCrystalGeo(L.heroH * 0.56, L.rHeroBase * 0.34, L.rHeroMid * 0.32, 5);
    const coreVein = markNamedPart(makeMesh('crystal_hero_glow_vein', coreVeinGeo, matCoreGlow, false));
    coreVein.position.set(0.08 * S, 0.36 * S, 0.15 * S);
    coreVein.rotation.set(0.14, 0.45, -0.16);
    animGroup.add(coreVein);

    // 3. Surrounding Multi-Tiered Flanking Spires (Driven by crystalCount)
    const flankSlots = [
        { ang: 0.42, dist: 0.34, hFrac: 0.66, rFrac: 0.64, tilt: 0.30, sides: 6 },
        { ang: 2.18, dist: 0.36, hFrac: 0.72, rFrac: 0.68, tilt: 0.28, sides: 6 },
        { ang: 4.10, dist: 0.35, hFrac: 0.62, rFrac: 0.62, tilt: 0.34, sides: 5 },
        { ang: 1.28, dist: 0.42, hFrac: 0.52, rFrac: 0.54, tilt: 0.40, sides: 6 },
        { ang: 3.16, dist: 0.40, hFrac: 0.58, rFrac: 0.56, tilt: 0.36, sides: 5 },
        { ang: 5.18, dist: 0.38, hFrac: 0.48, rFrac: 0.52, tilt: 0.42, sides: 6 },
        { ang: 2.68, dist: 0.46, hFrac: 0.44, rFrac: 0.48, tilt: 0.46, sides: 5 }
    ];
    for (let i = 0; i < L.crystalCount; i++) {
        const slot = flankSlots[i];
        const sH = L.heroH * slot.hFrac;
        const rSpireBase = L.rHeroBase * slot.rFrac;
        const rSpireMid = L.rHeroMid * slot.rFrac;
        const sGeo = buildCrystalGeo(sH, rSpireBase, rSpireMid, slot.sides);
        const spire = markNamedPart(makeMesh(`crystal_spire_flank_${i + 1}`, sGeo, matCrystal));
        const sx = Math.cos(slot.ang) * slot.dist * S;
        const sz = Math.sin(slot.ang) * slot.dist * S;
        spire.position.set(sx, 0.26 * S, sz);
        spire.rotation.order = 'YXZ';
        spire.rotation.y = Math.atan2(sx, sz);
        spire.rotation.x = slot.tilt + (rand() - 0.5) * 0.05;
        spire.rotation.z = (rand() - 0.5) * 0.06;
        animGroup.add(spire);
    }

    // 4. Micro Basal Shards (Big-Medium-Small Crevice Massing)
    const microAngles = [0.05, 1.02, 2.52, 3.66, 4.78];
    for (let m = 0; m < microAngles.length; m++) {
        const ang = microAngles[m];
        const dist = (0.48 + (m % 2) * 0.08) * S;
        const mH = (0.28 + (m % 3) * 0.08) * S;
        const rShard = (0.068 + (m % 2) * 0.015) * S;
        const mGeo = buildCrystalGeo(mH, rShard, rShard * 1.08, 5);
        const shard = makeMesh(`crystal_micro_shard_${m + 1}`, mGeo, m % 2 === 0 ? matCrystal : matCoreGlow, m % 2 === 0);
        const mx = Math.cos(ang) * dist;
        const mz = Math.sin(ang) * dist;
        shard.position.set(mx, 0.20 * S, mz);
        shard.rotation.order = 'YXZ';
        shard.rotation.y = Math.atan2(mx, mz);
        shard.rotation.x = 0.52 + (rand() - 0.5) * 0.08;
        animGroup.add(shard);
    }

    // 5. Abyssal Bioluminescent Tube-Coral Anemones & Deep-Sea Barnacles
    const anemoneConfigs = [
        { name: 'abyssal_anemone_1', base: [0.46 * S, 0.22 * S, 0.34 * S], tip: [0.60 * S, 0.52 * S, 0.44 * S] },
        { name: 'abyssal_anemone_2', base: [0.36 * S, 0.24 * S, -0.44 * S], tip: [0.48 * S, 0.54 * S, -0.58 * S] },
        { name: 'abyssal_anemone_3', base: [-0.46 * S, 0.22 * S, -0.18 * S], tip: [-0.62 * S, 0.48 * S, -0.26 * S] }
    ];
    for (let a = 0; a < anemoneConfigs.length; a++) {
        const cfg = anemoneConfigs[a];
        const mid = [
            (cfg.base[0] + cfg.tip[0]) * 0.5 + (a % 2 === 0 ? 0.04 : -0.04) * S,
            (cfg.base[1] + cfg.tip[1]) * 0.5 + 0.04 * S,
            (cfg.base[2] + cfg.tip[2]) * 0.5
        ];
        const tubeGeo = makeTaperedTube([cfg.base, mid, cfg.tip], [0.055 * S, 0.042 * S, 0.030 * S], 8, 6, { capEnds: true });
        const stalk = makeMesh(cfg.name, tubeGeo, matCoral);
        animGroup.add(stalk);

        const bulbGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.15 });
        const bulb = makeMesh(`${cfg.name}_glow_tip`, bulbGeo, matCoreGlow, false);
        bulb.position.set(cfg.tip[0], cfg.tip[1], cfg.tip[2]);
        animGroup.add(bulb);
    }

    const barnacleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.072 * S, 0.11 * S], [0.048 * S, 0.12 * S], [0.042 * S, 0.07 * S], [0, 0.07 * S]
    ], 7, null, 30), 0.08);
    for (const [bi, bx, by, bz, rx, rz] of [
        [1, -0.44 * S, 0.24 * S, 0.36 * S, 0.18, 0.22],
        [2, 0.54 * S, 0.20 * S, -0.12 * S, -0.12, -0.24]
    ]) {
        const barn = makeMesh(`abyssal_barnacle_${bi}`, barnacleGeo, matBarnacle);
        barn.position.set(bx, by, bz);
        barn.rotation.set(rx, bi * 1.2, rz);
        animGroup.add(barn);
    }
    barnacleGeo.dispose();

    // 6. Optional Sunken Abyssal Relic Collar, Buttress Clamps, Rune Tablet & Floating Core
    if (L.hasAbyssalRelicRing) {
        const ringProfile = [
            [L.rRing - 0.06 * S, -0.045 * S],
            [L.rRing + 0.06 * S, -0.038 * S],
            [L.rRing + 0.072 * S, 0.0],
            [L.rRing + 0.06 * S, 0.038 * S],
            [L.rRing - 0.06 * S, 0.045 * S],
            [L.rRing - 0.072 * S, 0.0],
            [L.rRing - 0.06 * S, -0.045 * S]
        ];
        const relicRing = markNamedPart(makeMesh('abyssal_bronze_collar', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(ringProfile, 12, null, 24)), 0.12), matBronze));
        relicRing.position.set(0, L.ringY, 0);
        animGroup.add(relicRing);

        const rivetGeo = makeRoundedBox(0.055 * S, 0.055 * S, 0.055 * S, 0.015 * S, 1, 2.4);
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 + 0.52;
            const c = Math.cos(ang), sn = Math.sin(ang);
            const pBot = [c * (L.rPlinth * 0.78), L.plinthH * 0.72, sn * (L.rPlinth * 0.78)];
            const pTop = [c * L.rRing, L.ringY, sn * L.rRing];
            makeStrutBetween(`abyssal_collar_strut_${k + 1}`, pBot, pTop, [0.048 * S, 0.038 * S], matBronze, { parent: animGroup, embed: 0.03 * S });

            const rivet = makeMesh(`abyssal_collar_rivet_${k + 1}`, rivetGeo, matBronze);
            rivet.position.set(c * (L.rRing + 0.052 * S), L.ringY, sn * (L.rRing + 0.052 * S));
            rivet.rotation.y = -ang;
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        // Recessed Abyssal Rune Tablet on Front Plinth Shoulder (+Z)
        const tabletW = 0.36 * S, tabletH = 0.30 * S, tabletD = 0.12 * S;
        const runeTablet = markNamedPart(makeMesh('abyssal_rune_tablet', makeRecessedPanel(tabletW, tabletH, tabletD, 0.04 * S, 0.045 * S, 0.014 * S), matRockDark));
        runeTablet.position.set(0, L.plinthH + tabletH * 0.44, L.rMound * 0.84);
        animGroup.add(runeTablet);
        mountSurfaceDecal('abyssal_rune_plaque', runeTablet, runeDecalMat, [tabletW * 0.72, tabletH * 0.72], {
            face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: animGroup
        });

        // Levitating Abyssal Heart Prism under zeroed core_pivot
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.028 * S, bobHz: 0.65 }
        });
        const corePrismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.15 * S],
            [0.095 * S, -0.02 * S],
            [0.095 * S, 0.02 * S],
            [0, 0.15 * S]
        ], 6, null, 28)), 0.16);
        const corePrism = markNamedPart(makeMesh('abyssal_floating_core', corePrismGeo, matCoreGlow, false));
        corePrism.userData.allowFloat = true;
        corePivot.add(corePrism);

        const haloRingGeo = makeLatheProfile([
            [0.145 * S, -0.014 * S],
            [0.172 * S, -0.012 * S],
            [0.172 * S, 0.012 * S],
            [0.145 * S, 0.014 * S],
            [0.145 * S, -0.014 * S]
        ], 12, null, 24);
        const coreHalo = makeMesh('abyssal_core_halo_ring', bakeConvexEdgeHighlight(makeFaceted(haloRingGeo), 0.10), matBronze, false);
        coreHalo.rotation.set(0.32, 0, -0.24);
        coreHalo.userData.allowFloat = true;
        corePivot.add(coreHalo);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.crownSocketY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(animGroup, { name: 'col_abyssal_crystal_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([plinthMesh, moundMesh], { name: 'col_abyssal_rock_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
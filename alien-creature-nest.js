// Asset: alien_creature_nest | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'alien_creature_nest',
    name: 'Alien Creature Nest',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['organic_habitat', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['alien', 'nest', 'eggs', 'hive', 'exoplanet', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_violet', options: ['abyssal_violet', 'emerald_xeno', 'crimson_hive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nestSpread: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.2, step: 0.2 },
        eggCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasCarapaceArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Brood Nest', values: { colorway: 'abyssal_violet', accentColor: '', nestSpread: 2.6, eggCount: 4, hasCarapaceArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open Xeno Clutch', values: { colorway: 'emerald_xeno', accentColor: '', nestSpread: 2.2, eggCount: 3, hasCarapaceArch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Matriarch Hive Mound', values: { colorway: 'crimson_hive', accentColor: '', nestSpread: 3.2, eggCount: 6, hasCarapaceArch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Hatchery', values: { colorway: 'abyssal_violet', accentColor: '#00E5FF', nestSpread: 2.8, eggCount: 5, hasCarapaceArch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Exposed Spore Crater', values: { colorway: 'emerald_xeno', accentColor: '#7CFF3B', nestSpread: 3.0, eggCount: 5, hasCarapaceArch: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_spore_tree', 'bioluminescent_crystal_cluster', 'exoplanet_hive_spire', 'xeno_hatchling_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_violet', 'emerald_xeno', 'crimson_hive'], 'abyssal_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nestSpread = clamp(options.nestSpread, 2.2, 3.2, 2.6);
    const eggCount = clampInt(options.eggCount, 3, 6, 4);
    const hasCarapaceArch = options.hasCarapaceArch !== undefined ? Boolean(options.hasCarapaceArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, nestSpread, eggCount, hasCarapaceArch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_violet: { regolith: '#3D374A', chitin: '#5B4578', tendril: '#48355E', egg: '#C7D8E8', bone: '#9C8FB3', glow: '#00E5FF', metal: '#586274' },
        emerald_xeno: { regolith: '#39463E', chitin: '#2F6652', tendril: '#264D3E', egg: '#D8E8C8', bone: '#8FAE95', glow: '#7CFF3B', metal: '#4D6158' },
        crimson_hive: { regolith: '#47363B', chitin: '#7A3548', tendril: '#592836', egg: '#EAD4C8', bone: '#B88F8C', glow: '#FF9E2C', metal: '#614B50' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBaseRaw = nestSpread * 0.5 * S;
    const rimTopYRaw = 0.54 * S;
    const basinFloorYRaw = 0.24 * S;
    const archTopYRaw = hasCarapaceArch ? (1.88 * S + (nestSpread - 2.6) * 0.14 * S) : (rimTopYRaw + 0.52 * S);

    const L = strictLayout({
        S,
        eggCount,
        rBase: rBaseRaw,
        rRimOuter: rBaseRaw * 0.84,
        rBasin: rBaseRaw * 0.58,
        rimTopY: rimTopYRaw,
        basinFloorY: basinFloorYRaw,
        archTopY: archTopYRaw,
        rEggHero: 0.27 * S,
        hEggHero: 0.72 * S,
        rChimney: 0.22 * S,
        hChimney: 1.18 * S
    });

    const matRegolith = makeMat('mat_nest_regolith', 'stone_mineral', {
        color: pal.regolith, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matChitin = makeMat('mat_nest_chitin', 'organic_skin', {
        color: pal.chitin, roughness: 0.50, metalness: 0.08, microKind: 'scales', surfaceFinish: 'satin'
    });
    const matTendril = makeMat('mat_nest_tendril', 'organic_skin', {
        color: pal.tendril, roughness: 0.72, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matEggShell = makeMat('mat_nest_egg_shell', 'primary_surface', {
        color: pal.egg, roughness: 0.32, metalness: 0.08, surfaceFinish: 'satin', aoMode: 'cool'
    });
    const matBone = makeMat('mat_nest_bone', 'secondary_trim', {
        color: pal.bone, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone'
    });
    const matMetal = makeMat('mat_nest_mineral_ore', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBiolum = makeMat('mat_nest_biolum', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matBiolum, { pulseHz: 0.6, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nest_regolith) matByName.mat_nest_regolith.color.set(p.regolith);
        if (matByName.mat_nest_chitin) matByName.mat_nest_chitin.color.set(p.chitin);
        if (matByName.mat_nest_tendril) matByName.mat_nest_tendril.color.set(p.tendril);
        if (matByName.mat_nest_egg_shell) matByName.mat_nest_egg_shell.color.set(p.egg);
        if (matByName.mat_nest_bone) matByName.mat_nest_bone.color.set(p.bone);
        if (matByName.mat_nest_mineral_ore) matByName.mat_nest_mineral_ore.color.set(p.metal);
        if (matByName.mat_nest_biolum) {
            matByName.mat_nest_biolum.color.set(g);
            setDayEmissive(matByName.mat_nest_biolum, g, 0.34);
            setNightEmissive(matByName.mat_nest_biolum, g, 1.55);
        }
    });

    const baseGroup = makeGroup('nest_base_group');
    animGroup.add(baseGroup);

    const craterProfile = [
        [0, 0],
        [L.rBase * 0.94, 0],
        [L.rBase, 0.10 * S],
        [L.rBase * 0.95, 0.24 * S],
        [L.rRimOuter * 1.02, L.rimTopY * 0.84],
        [L.rRimOuter * 0.86, L.rimTopY],
        [L.rBasin * 1.06, L.rimTopY * 0.88],
        [L.rBasin * 0.88, L.basinFloorY + 0.04 * S],
        [0, L.basinFloorY]
    ];
    const craterBase = markNamedPart(makeMesh('nest_crater_base', makeLatheProfile(craterProfile, lodSeg(24, 14), [1.04, 1.0, 0.96]), matRegolith));
    baseGroup.add(craterBase);

    const rimCollarPts = [];
    const rimCount = 12;
    for (let i = 0; i <= rimCount; i++) {
        const ang = (i / rimCount) * Math.PI * 2;
        const wobble = 1.0 + 0.06 * Math.sin(ang * 3 + 0.5);
        rimCollarPts.push([
            Math.cos(ang) * L.rRimOuter * 0.88 * wobble,
            L.rimTopY * 0.92 + 0.03 * S * Math.cos(ang * 2),
            Math.sin(ang) * L.rRimOuter * 0.84 * wobble
        ]);
    }
    const rimCollar = markNamedPart(makeMesh('nest_chitin_rim_collar', makeTaperedTube(rimCollarPts, 0.12 * S, lodSeg(28, 16), lodSeg(10, 6), { closed: true }), matChitin));
    baseGroup.add(rimCollar);

    const basinLinerProfile = [
        [0, L.basinFloorY - 0.02 * S],
        [L.rBasin * 0.92, L.basinFloorY - 0.02 * S],
        [L.rBasin * 0.96, L.basinFloorY + 0.06 * S],
        [L.rBasin * 0.72, L.basinFloorY + 0.08 * S],
        [0, L.basinFloorY + 0.05 * S]
    ];
    const basinLiner = makeMesh('nest_brood_lining', makeLatheProfile(basinLinerProfile, lodSeg(18, 12)), matTendril);
    baseGroup.add(basinLiner);

    const eggProfile = [
        [0, 0],
        [0.62, 0.06],
        [0.96, 0.24],
        [1.0, 0.44],
        [0.86, 0.70],
        [0.54, 0.90],
        [0.22, 0.98],
        [0, 1.0]
    ];
    const cupProfile = [
        [0, 0],
        [1.18, 0],
        [1.26, 0.14],
        [1.06, 0.30],
        [0.82, 0.24],
        [0, 0.10]
    ];
    const eggGeo = makeLatheProfile(eggProfile, lodSeg(18, 10));
    const cupGeo = makeLatheProfile(cupProfile, lodSeg(14, 8));
    const crownCapGeo = makeLatheProfile([
        [0, 0.78], [0.46, 0.82], [0.36, 0.93], [0.16, 1.01], [0, 1.03]
    ], lodSeg(12, 8));

    const eggSlots = [
        { x: 0.04 * S, z: 0.08 * S, s: 1.06, tx: 0.14, tz: -0.08 },
        { x: -0.34 * S, z: -0.06 * S, s: 0.84, tx: -0.10, tz: 0.18 },
        { x: 0.36 * S, z: -0.12 * S, s: 0.80, tx: -0.14, tz: -0.16 },
        { x: -0.14 * S, z: 0.34 * S, s: 0.72, tx: 0.20, tz: 0.12 },
        { x: 0.26 * S, z: 0.30 * S, s: 0.70, tx: 0.18, tz: -0.14 },
        { x: -0.04 * S, z: -0.34 * S, s: 0.76, tx: -0.18, tz: 0.06 }
    ];
    const spreadRatio = L.rBasin / (0.75 * S);
    for (let i = 0; i < L.eggCount; i++) {
        const slot = eggSlots[i];
        const ex = slot.x * Math.min(1.12, spreadRatio);
        const ez = slot.z * Math.min(1.12, spreadRatio);
        const rEgg = L.rEggHero * slot.s;
        const hEgg = L.hEggHero * slot.s;

        const eggHolder = makeGroup(`nest_egg_unit_${i + 1}`);
        eggHolder.position.set(ex, L.basinFloorY + 0.02 * S, ez);
        eggHolder.rotation.set(slot.tx + (rand() - 0.5) * 0.06, rand() * Math.PI * 2, slot.tz + (rand() - 0.5) * 0.06);

        const eggMesh = markNamedPart(makeMesh(`nest_egg_${i + 1}`, eggGeo, matEggShell));
        eggMesh.scale.set(rEgg, hEgg, rEgg);
        eggHolder.add(eggMesh);

        const cupMesh = makeMesh(`nest_egg_cup_${i + 1}`, cupGeo, matChitin);
        cupMesh.scale.set(rEgg * 1.04, hEgg * 0.56, rEgg * 1.04);
        cupMesh.position.y = -0.03 * S;
        eggHolder.add(cupMesh);

        const capMesh = makeMesh(`nest_egg_glow_cap_${i + 1}`, crownCapGeo, matBiolum, false);
        capMesh.scale.set(rEgg * 1.03, hEgg * 1.01, rEgg * 1.03);
        eggHolder.add(capMesh);

        baseGroup.add(eggHolder);
    }
    eggGeo.dispose();
    cupGeo.dispose();
    crownCapGeo.dispose();

    const tendrilAngles = [-0.55, 0.42, 1.38, 2.25, 3.12, -1.62];
    for (let t = 0; t < tendrilAngles.length; t++) {
        const ang = tendrilAngles[t];
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const tx = -sa, tz = ca;
        const sway = (t % 2 === 0 ? 1 : -1) * 0.14 * S;
        const pts = [
            [ca * L.rRimOuter * 0.78, L.rimTopY * 0.88, sa * L.rRimOuter * 0.74],
            [ca * L.rRimOuter * 0.94 + tx * sway, L.rimTopY * 0.62, sa * L.rRimOuter * 0.90 + tz * sway],
            [ca * L.rBase * 0.92 - tx * sway * 0.5, 0.18 * S, sa * L.rBase * 0.88 - tz * sway * 0.5],
            [ca * L.rBase * 0.95, 0.04 * S, sa * L.rBase * 0.92]
        ];
        const tendril = makeMesh(`nest_tendril_${t + 1}`, makeTaperedTube(pts, [0.095 * S, 0.072 * S, 0.048 * S, 0.024 * S], lodSeg(12, 8), lodSeg(8, 6)), matTendril);
        baseGroup.add(tendril);
    }

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.11 * S, 0.02 * S], [0.13 * S, 0.24 * S], [0.08 * S, 0.48 * S], [0, 0.60 * S]
    ], 6)));
    const crystalSpots = [
        [L.rRimOuter * 0.84, 0.22 * S, L.rRimOuter * 0.36, 0.22, -0.32, 0.92],
        [L.rRimOuter * 0.78, 0.24 * S, L.rRimOuter * 0.50, 0.30, -0.18, 0.64],
        [-L.rRimOuter * 0.82, 0.22 * S, L.rRimOuter * 0.42, 0.24, 0.34, 0.82],
        [-L.rRimOuter * 0.74, 0.24 * S, -L.rRimOuter * 0.54, -0.26, 0.28, 0.78],
        [L.rRimOuter * 0.66, 0.24 * S, -L.rRimOuter * 0.64, -0.28, -0.24, 0.72]
    ];
    for (let c = 0; c < crystalSpots.length; c++) {
        const [cx, cy, cz, rx, rz, cs] = crystalSpots[c];
        const crys = makeMesh(`nest_crystal_${c + 1}`, crystalGeo, matBiolum, false);
        crys.position.set(cx, cy, cz);
        crys.rotation.set(rx, c * 1.1, rz);
        crys.scale.setScalar(cs);
        baseGroup.add(crys);
    }
    crystalGeo.dispose();

    const noduleGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05 });
    const noduleSpots = [
        [L.rRimOuter * 0.92, 0.14 * S, 0.08 * S],
        [-L.rRimOuter * 0.90, 0.14 * S, -0.14 * S],
        [0.24 * S, 0.14 * S, L.rRimOuter * 0.88],
        [-0.42 * S, 0.14 * S, L.rRimOuter * 0.82],
        [0.46 * S, 0.14 * S, -L.rRimOuter * 0.82],
        [-0.18 * S, 0.14 * S, -L.rRimOuter * 0.86]
    ];
    for (let n = 0; n < noduleSpots.length; n++) {
        const [nx, ny, nz] = noduleSpots[n];
        const nod = makeMesh(`nest_nodule_${n + 1}`, noduleGeo, n % 2 === 0 ? matRegolith : matBone);
        nod.position.set(nx, ny, nz);
        nod.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
        nod.scale.setScalar(0.8 + (n % 3) * 0.18);
        baseGroup.add(nod);
    }
    noduleGeo.dispose();

    const crestPlaque = markNamedPart(makeMesh('nest_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.34 * S, 0.14 * S, 0.03 * S, 2, 2.4)), matBone));
    crestPlaque.position.set(0.56 * S, 0.28 * S, L.rRimOuter * 0.84);
    crestPlaque.rotation.set(-0.22, 0.36, 0);
    baseGroup.add(crestPlaque);

    for (const sx of [-1, 1]) {
        const rivet = makeMesh(`nest_plaque_rivet_${sx > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matMetal);
        rivet.position.set(sx * 0.19 * S, 0.10 * S, 0.068 * S);
        crestPlaque.add(rivet);
    }

    const bioMotifMat = makeCanvasDecal('mat_nest_bio_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.regolith, primaryColor: glowHex, accentColor: pal.egg });
    }, {
        width: 512, height: 512, roughness: 0.32, metalness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('nest_brood_emblem', crestPlaque, bioMotifMat, [0.34 * S, 0.24 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: crestPlaque
    });

    if (hasCarapaceArch) {
        const archGroup = makeGroup('nest_carapace_arch_group');
        animGroup.add(archGroup);

        const ribConfigs = [
            { az: Math.PI * 0.92, lift: 1.0, leanFwd: 0.42, rStart: 0.16 * S, rMid: 0.13 * S, rTip: 0.045 * S },
            { az: Math.PI * 1.12, lift: 0.94, leanFwd: 0.36, rStart: 0.14 * S, rMid: 0.11 * S, rTip: 0.04 * S },
            { az: Math.PI * 0.72, lift: 0.90, leanFwd: 0.34, rStart: 0.14 * S, rMid: 0.11 * S, rTip: 0.04 * S },
            { az: Math.PI * 1.32, lift: 0.76, leanFwd: 0.24, rStart: 0.12 * S, rMid: 0.095 * S, rTip: 0.036 * S },
            { az: Math.PI * 0.52, lift: 0.72, leanFwd: 0.22, rStart: 0.12 * S, rMid: 0.095 * S, rTip: 0.036 * S }
        ];

        for (let r = 0; r < ribConfigs.length; r++) {
            const cfg = ribConfigs[r];
            const ca = Math.cos(cfg.az), sa = Math.sin(cfg.az);
            const yPeak = L.rimTopY + (L.archTopY - L.rimTopY) * cfg.lift;
            const ribPts = [
                [ca * L.rRimOuter * 0.86, L.rimTopY * 0.65, sa * L.rRimOuter * 0.82],
                [ca * L.rRimOuter * 0.94, L.rimTopY + (yPeak - L.rimTopY) * 0.48, sa * L.rRimOuter * 0.90],
                [ca * L.rRimOuter * 0.48, yPeak, sa * L.rRimOuter * 0.42 + cfg.leanFwd * 0.35 * S],
                [ca * L.rRimOuter * 0.12, yPeak - 0.16 * S, sa * L.rRimOuter * 0.08 + cfg.leanFwd * 0.85 * S]
            ];
            const rib = markNamedPart(makeMesh(`nest_carapace_rib_${r + 1}`, makeTaperedTube(ribPts, [cfg.rStart, cfg.rMid, cfg.rMid * 0.82, cfg.rTip], lodSeg(16, 10), lodSeg(10, 6)), matChitin));
            archGroup.add(rib);

            const barbPts = [
                [ca * L.rRimOuter * 0.84, L.rimTopY + (yPeak - L.rimTopY) * 0.58, sa * L.rRimOuter * 0.80],
                [ca * L.rRimOuter * 1.06, L.rimTopY + (yPeak - L.rimTopY) * 0.74, sa * L.rRimOuter * 1.02]
            ];
            const barb = makeMesh(`nest_dorsal_barb_${r + 1}`, makeTaperedTube(barbPts, [0.055 * S, 0.016 * S], 6, 6), matBone);
            archGroup.add(barb);
        }

        const hoodSpanPts = [
            [-L.rRimOuter * 0.78, L.rimTopY + 0.52 * S, -L.rRimOuter * 0.38],
            [-L.rRimOuter * 0.42, L.archTopY - 0.24 * S, -L.rRimOuter * 0.66],
            [0.06 * S, L.archTopY - 0.12 * S, -L.rRimOuter * 0.68],
            [L.rRimOuter * 0.52, L.archTopY - 0.28 * S, -L.rRimOuter * 0.58],
            [L.rRimOuter * 0.80, L.rimTopY + 0.46 * S, -L.rRimOuter * 0.28]
        ];
        const hoodBridge = markNamedPart(makeMesh('nest_carapace_ridge_bridge', makeTaperedTube(hoodSpanPts, [0.08 * S, 0.12 * S, 0.14 * S, 0.12 * S, 0.08 * S], lodSeg(18, 12), lodSeg(8, 6)), matBone));
        archGroup.add(hoodBridge);

        const chimX = -L.rRimOuter * 0.68;
        const chimZ = -L.rRimOuter * 0.38;
        const chimProfile = [
            [0, 0],
            [L.rChimney * 1.38, 0],
            [L.rChimney * 1.18, L.hChimney * 0.25],
            [L.rChimney * 0.84, L.hChimney * 0.74],
            [L.rChimney * 1.06, L.hChimney * 0.94],
            [L.rChimney * 0.96, L.hChimney],
            [L.rChimney * 0.62, L.hChimney * 0.96],
            [L.rChimney * 0.54, L.hChimney * 0.82],
            [0, L.hChimney * 0.80]
        ];
        const sporeChimney = markNamedPart(makeMesh('nest_spore_chimney', makeLatheProfile(chimProfile, lodSeg(18, 10)), matChitin));
        sporeChimney.position.set(chimX, L.rimTopY * 0.62, chimZ);
        sporeChimney.rotation.set(-0.12, 0, 0.16);
        archGroup.add(sporeChimney);

        const ventCore = makeMesh('nest_spore_vent_core', makeSmoothBlob(L.rChimney * 0.52, { wSeg: 10, hSeg: 8, amp: 0.08, scaleY: 0.55 }), matBiolum, false);
        ventCore.position.set(0, L.hChimney * 0.86, 0);
        sporeChimney.add(ventCore);

        const ventCollar = makeMesh('nest_spore_vent_collar', makeLatheProfile([
            [0, 0], [L.rChimney * 1.24, 0], [L.rChimney * 1.32, 0.10 * S], [L.rChimney * 1.12, 0.18 * S], [0, 0.16 * S]
        ], lodSeg(16, 10)), matBone);
        ventCollar.position.set(0, L.hChimney * 0.42, 0);
        sporeChimney.add(ventCollar);

        addAutoCollider(archGroup, { name: 'col_nest_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    addSocket('front_entry', animGroup, [0, L.rimTopY * 0.35, L.rBase * 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.archTopY + 0.04 * S, hasCarapaceArch ? -L.rBase * 0.18 : 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('tile_center', animGroup, [0, L.basinFloorY + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_nest_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
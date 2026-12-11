// Asset: kelp_forest_stalk | Pack: underwater | OpenPoly3D V1.0 Recipe
// Underwater kelp forest diorama on eroded seabed reef plinth with holdfast roots, pneumatocyst bladders, and ribbon fronds.

export const meta = {
    id: 'kelp_forest_stalk',
    name: 'Kelp Forest Stalk',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_flora', 'bioluminescent_night', 'seabed_plinth', 'equippable_sockets'],
    sceneTags: ['kelp', 'seaweed', 'underwater', 'reef', 'flora', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_kelp', options: ['emerald_kelp', 'golden_giant', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.4, max: 5.8, step: 0.6 },
        stalkCount: { type: 'integer', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasCoralAndShells: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Kelp Grove', values: { colorway: 'emerald_kelp', accentColor: '', stalkHeight: 4.6, stalkCount: 3, hasCoralAndShells: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Young Stalk', values: { colorway: 'emerald_kelp', accentColor: '', stalkHeight: 3.4, stalkCount: 1, hasCoralAndShells: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Giant Golden Canopy', values: { colorway: 'golden_giant', accentColor: '', stalkHeight: 5.8, stalkCount: 4, hasCoralAndShells: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Biolume', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', stalkHeight: 5.2, stalkCount: 3, hasCoralAndShells: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin Sunlit Stalks', values: { colorway: 'golden_giant', accentColor: '#FF9E2C', stalkHeight: 4.0, stalkCount: 2, hasCoralAndShells: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['coral_reef_arch', 'glowing_sea_anemone', 'sunken_anchor_prop', 'reef_manta_ray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeImplicitBlob, makeTaperedTube,
        makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_kelp', 'golden_giant', 'abyssal_teal'], 'emerald_kelp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkHeight = clamp(options.stalkHeight, 3.4, 5.8, 4.6);
    const stalkCount = clampInt(options.stalkCount, 1, 4, 3);
    const hasCoralAndShells = options.hasCoralAndShells !== undefined ? Boolean(options.hasCoralAndShells) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stalkHeight, stalkCount, hasCoralAndShells, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_kelp: {
            stalk: '#2E7D4F', frond: '#42A862', holdfast: '#4B5E3A',
            coral: '#E86A58', bladder: '#7CE06C', glow: '#3DF5B8',
            rock: '#5D6C78', sand: '#D8C08E', shell: '#F4E6CF'
        },
        golden_giant: {
            stalk: '#8C6B28', frond: '#C49A38', holdfast: '#634A22',
            coral: '#D9544D', bladder: '#E8B84B', glow: '#FFAE38',
            rock: '#696E75', sand: '#E0C68C', shell: '#F7ECD8'
        },
        abyssal_teal: {
            stalk: '#1F6A73', frond: '#2CA39C', holdfast: '#2C4952',
            coral: '#D65A8E', bladder: '#4AE3D6', glow: '#00E5FF',
            rock: '#485666', sand: '#A6B0B8', shell: '#DCE8EC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_kelp;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stalkCount,
        hasCoralAndShells,
        rPlinth: 1.18 * S,
        plinthH: 0.34 * S,
        rockTopY: 0.62 * S,
        stalkH: stalkHeight * S,
        rStalkBase: 0.076 * S,
        rStalkTip: 0.022 * S,
        rBladder: 0.054 * S
    });

    const matSand = makeMat('mat_kelp_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.0,
        weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_kelp_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matHoldfast = makeMat('mat_kelp_holdfast', 'wood_natural', {
        color: pal.holdfast, roughness: 0.72, metalness: 0.02,
        microKind: 'bark'
    });
    const matStalk = makeMat('mat_kelp_stalk', 'organic_skin', {
        color: pal.stalk, roughness: 0.44, metalness: 0.04,
        microKind: 'hide_wrinkle'
    });
    const matFrond = makeMat('mat_kelp_frond', 'primary_surface', {
        color: pal.frond, roughness: 0.36, metalness: 0.06,
        aoBottom: 0.68, aoTop: 1.05
    });
    const matBladder = makeMat('mat_kelp_bladder', 'organic_skin', {
        color: pal.bladder, roughness: 0.28, metalness: 0.06
    });
    const matBladderGlow = makeMat('mat_kelp_bladder_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCoral = makeMat('mat_kelp_coral', 'secondary_trim', {
        color: pal.coral, roughness: 0.56, metalness: 0.04
    });
    const matShell = makeMat('mat_kelp_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.08
    });
    const matPearl = makeMat('mat_kelp_pearl', 'glass_clear', {
        color: '#FFF8F0', roughness: 0.10, metalness: 0.35, hdrMetalness: 0.68
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_kelp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kelp_sand) matByName.mat_kelp_sand.color.set(p.sand);
        if (matByName.mat_kelp_rock) matByName.mat_kelp_rock.color.set(p.rock);
        if (matByName.mat_kelp_holdfast) matByName.mat_kelp_holdfast.color.set(p.holdfast);
        if (matByName.mat_kelp_stalk) matByName.mat_kelp_stalk.color.set(p.stalk);
        if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.frond);
        if (matByName.mat_kelp_bladder) matByName.mat_kelp_bladder.color.set(p.bladder);
        if (matByName.mat_kelp_coral) matByName.mat_kelp_coral.color.set(p.coral);
        if (matByName.mat_kelp_shell) matByName.mat_kelp_shell.color.set(p.shell);
        if (matByName.mat_kelp_bladder_glow) {
            matByName.mat_kelp_bladder_glow.color.set(g);
            setDayEmissive(matByName.mat_kelp_bladder_glow, g, 0.18);
            setNightEmissive(matByName.mat_kelp_bladder_glow, g, 1.55);
        }
    });

    // 1. Seabed Sand Plinth & Porous Reef Boulder
    const plinthGeo = makeSmoothBlob(L.rPlinth, {
        wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 8), amp: 0.055, freq: 2.1,
        scaleX: 1.06, scaleY: 0.22, scaleZ: 0.96, seed: 17
    });
    const plinthMesh = markNamedPart(makeMesh('seabed_plinth', plinthGeo, matSand));
    plinthMesh.position.set(0, L.plinthH * 0.52, 0);
    animGroup.add(plinthMesh);

    const reefRockGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.34 * S, -0.02 * S], r: 0.44 * S },
        { op: 'add', pos: [-0.28 * S, 0.28 * S, -0.16 * S], r: 0.34 * S },
        { op: 'add', pos: [0.30 * S, 0.26 * S, 0.12 * S], r: 0.32 * S },
        { op: 'add', pos: [-0.14 * S, 0.24 * S, 0.26 * S], r: 0.28 * S },
        { op: 'sub', pos: [0.22 * S, 0.46 * S, 0.28 * S], r: 0.16 * S },
        { op: 'sub', pos: [-0.36 * S, 0.42 * S, -0.04 * S], r: 0.14 * S }
    ], { resolution: lodSeg(20, 14), blend: 0.14 * S, noiseAmp: 0.022 * S, noiseFreq: 3.2, seed: 23 });
    const reefRock = markNamedPart(makeMesh('reef_anchor_rock', reefRockGeo, matRock));
    reefRock.position.set(0, 0.08 * S, 0);
    animGroup.add(reefRock);

    const pebbleConfigs = [
        { pos: [0.64 * S, 0.23 * S, -0.34 * S], r: 0.19 * S, sx: 1.25, sy: 0.68, sz: 0.95, ry: 0.5 },
        { pos: [-0.66 * S, 0.22 * S, 0.26 * S], r: 0.17 * S, sx: 1.15, sy: 0.62, sz: 1.12, ry: -0.9 },
        { pos: [0.16 * S, 0.21 * S, -0.68 * S], r: 0.16 * S, sx: 1.30, sy: 0.58, sz: 0.92, ry: 1.4 }
    ];
    for (let pi = 0; pi < pebbleConfigs.length; pi++) {
        const pc = pebbleConfigs[pi];
        const pGeo = makeSmoothBlob(pc.r, {
            wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.08, freq: 2.5,
            scaleX: pc.sx, scaleY: pc.sy, scaleZ: pc.sz, seed: 31 + pi * 7
        });
        const pebble = makeMesh(`seabed_pebble_${pi + 1}`, pGeo, matRock);
        pebble.position.set(pc.pos[0], pc.pos[1], pc.pos[2]);
        pebble.rotation.set((rand() - 0.5) * 0.08, pc.ry, (rand() - 0.5) * 0.08);
        animGroup.add(pebble);
    }

    // 2. Gnarled Holdfast Root Tendrils gripping the reef rock
    const holdfastCount = 6;
    for (let hi = 0; hi < holdfastCount; hi++) {
        const ang = (hi / holdfastCount) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.22;
        const rReach = (0.52 + (hi % 2) * 0.14) * S;
        const rootPts = [
            [Math.cos(ang) * 0.05 * S, L.rockTopY + 0.08 * S, Math.sin(ang) * 0.05 * S],
            [Math.cos(ang) * (rReach * 0.42), L.rockTopY - 0.04 * S, Math.sin(ang) * (rReach * 0.42)],
            [Math.cos(ang + 0.14) * (rReach * 0.78), 0.34 * S, Math.sin(ang + 0.14) * (rReach * 0.78)],
            [Math.cos(ang + 0.20) * rReach, 0.17 * S, Math.sin(ang + 0.20) * rReach]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.052 * S, 0.040 * S, 0.028 * S, 0.015 * S], {
            tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(6, 5), capEnds: true
        });
        const rootMesh = makeMesh(`kelp_holdfast_${hi + 1}`, rootGeo, matHoldfast);
        animGroup.add(rootMesh);
    }

    // 3. Shared Pneumatocyst Gas Bladder Geometry (closed watertight lathe)
    const rB = L.rBladder;
    const bladderGeo = makeLatheProfile([
        [0, 0],
        [rB * 0.32, rB * 0.18],
        [rB * 0.54, rB * 0.55],
        [rB * 0.94, rB * 1.18],
        [rB * 1.00, rB * 1.65],
        [rB * 0.78, rB * 2.15],
        [rB * 0.36, rB * 2.48],
        [0, rB * 2.60]
    ], lodSeg(10, 6));

    // 4. Hero & Companion Kelp Stalks with Spiraling Bladders & Ribbon Fronds
    const STALK_SPECS = [
        { base: [0.03 * S, L.rockTopY - 0.08 * S, -0.02 * S], hMul: 1.00, swayX: 0.24 * S, swayZ: 0.15 * S, rMul: 1.00, fronds: 8, phase: 0.0 },
        { base: [-0.25 * S, L.rockTopY - 0.12 * S, -0.17 * S], hMul: 0.80, swayX: -0.26 * S, swayZ: -0.16 * S, rMul: 0.82, fronds: 6, phase: 1.5 },
        { base: [0.27 * S, L.rockTopY - 0.14 * S, 0.15 * S], hMul: 0.65, swayX: 0.24 * S, swayZ: 0.20 * S, rMul: 0.74, fronds: 5, phase: 3.1 },
        { base: [-0.20 * S, L.rockTopY - 0.15 * S, 0.23 * S], hMul: 0.52, swayX: -0.20 * S, swayZ: 0.22 * S, rMul: 0.66, fronds: 4, phase: 4.6 }
    ];

    const kelpColumnNodes = [];
    let heroTopPt = [0, L.stalkH + L.rockTopY, 0];

    for (let si = 0; si < L.stalkCount; si++) {
        const sp = STALK_SPECS[si];
        const sH = L.stalkH * sp.hMul;
        const rBase = L.rStalkBase * sp.rMul;
        const rTip = L.rStalkTip * sp.rMul;

        const evalStalkPt = (t) => {
            const wave1 = Math.sin(t * Math.PI * 1.45 + sp.phase);
            const wave2 = Math.cos(t * Math.PI * 1.15 + sp.phase * 0.7) - Math.cos(sp.phase * 0.7);
            const x = sp.base[0] + sp.swayX * t * t + wave1 * 0.12 * S * t;
            const y = sp.base[1] + sH * t;
            const z = sp.base[2] + sp.swayZ * t * t + wave2 * 0.10 * S * t;
            return [x, y, z];
        };

        const stalkPts = [];
        const stalkRadii = [];
        for (let k = 0; k <= 7; k++) {
            const t = k / 7;
            stalkPts.push(evalStalkPt(t));
            const rVal = rBase * (1 - t) + rTip * t + (t < 0.15 ? 0.018 * S * (1 - t / 0.15) : 0);
            stalkRadii.push(rVal);
        }
        if (si === 0) heroTopPt = stalkPts[stalkPts.length - 1];

        const stalkGeo = makeTaperedTube(stalkPts, stalkRadii, {
            tubularSeg: lodSeg(18, 10), radialSeg: lodSeg(8, 6), capEnds: true
        });
        const stalkMesh = markNamedPart(makeMesh(`kelp_stalk_${si + 1}`, stalkGeo, matStalk));
        animGroup.add(stalkMesh);
        kelpColumnNodes.push(stalkMesh);

        // Spiral pneumatocyst bladders + wavy ribbon fronds along each stalk
        for (let fi = 0; fi < sp.fronds; fi++) {
            const u = 0.18 + (fi / Math.max(1, sp.fronds - 1)) * 0.72;
            const nodePt = evalStalkPt(u);
            const rAtU = rBase * (1 - u) + rTip * u;
            const az = si * 1.85 + fi * 2.39996;
            const dirX = Math.cos(az);
            const dirZ = Math.sin(az);
            const perpX = -dirZ;
            const perpZ = dirX;

            const isGlowingBladder = u >= 0.45 && (fi % 2 === 1);
            const bScale = (0.78 + (1 - Math.abs(u - 0.55)) * 0.42) * sp.rMul;
            const bladderMesh = makeMesh(`kelp_bladder_${si + 1}_${fi + 1}`, bladderGeo, isGlowingBladder ? matBladderGlow : matBladder);
            bladderMesh.position.set(
                nodePt[0] + dirX * (rAtU * 0.55),
                nodePt[1],
                nodePt[2] + dirZ * (rAtU * 0.55)
            );
            bladderMesh.scale.setScalar(bScale);
            bladderMesh.rotation.order = 'YXZ';
            bladderMesh.rotation.set(0.88, Math.atan2(dirX, dirZ), 0);
            animGroup.add(bladderMesh);

            // Frond blade starts embedded inside the bladder tip and ribbons outward
            const fLen = (0.68 + Math.sin(u * Math.PI) * 0.48) * sp.rMul * S;
            const fStart = [
                nodePt[0] + dirX * (rAtU * 0.55 + rB * 1.65 * bScale),
                nodePt[1] + rB * 1.15 * bScale,
                nodePt[2] + dirZ * (rAtU * 0.55 + rB * 1.65 * bScale)
            ];
            const frondPts = [];
            const frondRadii = [];
            for (let fk = 0; fk <= 4; fk++) {
                const ft = fk / 4;
                const ripple = Math.sin(ft * Math.PI * 1.8 + fi) * 0.08 * S;
                const liftY = Math.sin(ft * Math.PI * 0.85) * 0.16 * S - ft * ft * 0.10 * S;
                frondPts.push([
                    fStart[0] + dirX * (fLen * ft) + perpX * ripple,
                    fStart[1] + liftY,
                    fStart[2] + dirZ * (fLen * ft) + perpZ * ripple
                ]);
                const wProfile = (0.042 + Math.sin(ft * Math.PI * 0.92) * 0.088) * sp.rMul * S * (1 - ft * 0.35);
                frondRadii.push(Math.max(0.012 * S, wProfile));
            }
            const frondGeo = makeTaperedTube(frondPts, frondRadii, {
                tubularSeg: lodSeg(8, 6), radialSeg: lodSeg(6, 4),
                profile: 'ribbon', aspect: 0.16, normalHint: [0, 1, 0], capEnds: true
            });
            const frondMesh = makeMesh(`kelp_frond_${si + 1}_${fi + 1}`, frondGeo, matFrond);
            animGroup.add(frondMesh);
        }

        // Top crown sprouting rosette (ensures rich top-down silhouette)
        const topPt = stalkPts[stalkPts.length - 1];
        for (let ci = 0; ci < 2; ci++) {
            const cAz = si * 1.4 + ci * Math.PI + 0.6;
            const cDirX = Math.cos(cAz);
            const cDirZ = Math.sin(cAz);
            const cLen = 0.42 * sp.rMul * S;
            const crownPts = [
                [topPt[0], topPt[1] - 0.04 * S, topPt[2]],
                [topPt[0] + cDirX * cLen * 0.35, topPt[1] + 0.18 * S, topPt[2] + cDirZ * cLen * 0.35],
                [topPt[0] + cDirX * cLen * 0.78, topPt[1] + 0.24 * S, topPt[2] + cDirZ * cLen * 0.78],
                [topPt[0] + cDirX * cLen, topPt[1] + 0.14 * S, topPt[2] + cDirZ * cLen]
            ];
            const crownGeo = makeTaperedTube(crownPts, [0.026 * S, 0.068 * S, 0.056 * S, 0.014 * S], {
                tubularSeg: lodSeg(6, 5), radialSeg: lodSeg(6, 4),
                profile: 'ribbon', aspect: 0.18, normalHint: [0, 1, 0], capEnds: true
            });
            const crownMesh = makeMesh(`kelp_crown_${si + 1}_${ci + 1}`, crownGeo, matFrond);
            animGroup.add(crownMesh);
        }
    }
    bladderGeo.dispose();

    // 5. Asymmetric Reef Storytelling Accents (Coral Fan, Giant Shell & Pearl, Starfish, Barnacles)
    if (L.hasCoralAndShells) {
        const coralOrigin = [0.56 * S, 0.24 * S, 0.42 * S];
        const coralBranches = [
            { dx: 0.02, dy: 0.46, dz: 0.04, r0: 0.055, r1: 0.028 },
            { dx: 0.20, dy: 0.38, dz: 0.10, r0: 0.044, r1: 0.024 },
            { dx: -0.14, dy: 0.34, dz: 0.14, r0: 0.040, r1: 0.022 },
            { dx: 0.10, dy: 0.30, dz: -0.14, r0: 0.038, r1: 0.020 }
        ];
        for (let bi = 0; bi < coralBranches.length; bi++) {
            const cb = coralBranches[bi];
            const bPts = [
                [coralOrigin[0], coralOrigin[1] - 0.04 * S, coralOrigin[2]],
                [coralOrigin[0] + cb.dx * 0.55 * S, coralOrigin[1] + cb.dy * 0.55 * S, coralOrigin[2] + cb.dz * 0.55 * S],
                [coralOrigin[0] + cb.dx * S, coralOrigin[1] + cb.dy * S, coralOrigin[2] + cb.dz * S]
            ];
            const cGeo = makeTaperedTube(bPts, [cb.r0 * S, (cb.r0 + cb.r1) * 0.52 * S, cb.r1 * S], {
                tubularSeg: lodSeg(8, 6), radialSeg: lodSeg(7, 5), capEnds: true
            });
            const coralMesh = bi === 0
                ? markNamedPart(makeMesh('reef_coral_fan', cGeo, matCoral))
                : makeMesh(`reef_coral_branch_${bi + 1}`, cGeo, matCoral);
            animGroup.add(coralMesh);
        }

        // Giant Scallop Shell + Glossy Pearl nestled on front-left seabed
        const shellPts = [];
        for (let k = 0; k <= 10; k++) {
            const ang = -Math.PI * 0.42 + (k / 10) * Math.PI * 0.84;
            const rib = 1 + 0.06 * Math.cos(k * Math.PI * 2);
            shellPts.push([Math.sin(ang) * 0.20 * S * rib, Math.cos(ang) * 0.22 * S * rib]);
        }
        shellPts.push([0.05 * S, -0.05 * S]);
        shellPts.push([-0.05 * S, -0.05 * S]);
        const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shellPts, 0.045 * S, 0.015 * S, { axis: 'y', cornerRadius: 0.015 * S }));
        const shellBot = markNamedPart(makeMesh('seabed_clam_lower', shellGeo, matShell));
        shellBot.position.set(-0.46 * S, 0.24 * S, 0.52 * S);
        shellBot.rotation.set(0.08, 0.52, -0.05);
        animGroup.add(shellBot);

        const shellTop = makeMesh('seabed_clam_upper', shellGeo, matShell);
        shellTop.position.set(-0.49 * S, 0.30 * S, 0.48 * S);
        shellTop.rotation.set(-0.56, 0.52, -0.05);
        animGroup.add(shellTop);
        shellGeo.dispose();

        const pearlMesh = makeMesh('seabed_clam_pearl', makeSmoothBlob(0.055 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.01 }), matPearl);
        pearlMesh.position.set(-0.45 * S, 0.29 * S, 0.52 * S);
        animGroup.add(pearlMesh);

        // 5-Point Starfish resting on front-center rock slope
        const starPts = [];
        for (let k = 0; k < 10; k++) {
            const ang = (k / 10) * Math.PI * 2;
            const rStar = (k % 2 === 0 ? 0.145 : 0.058) * S;
            starPts.push([Math.cos(ang) * rStar, Math.sin(ang) * rStar]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.036 * S, 0.014 * S, { axis: 'y', cornerRadius: 0.014 * S });
        const starfish = markNamedPart(makeMesh('reef_starfish', starGeo, matCoral));
        starfish.position.set(0.06 * S, 0.39 * S, 0.41 * S);
        starfish.rotation.set(0.58, 0.22, -0.18);
        animGroup.add(starfish);

        // Back-left Barnacle Cluster (detail for back_34 view)
        const barnacleGeo = makeLatheProfile([
            [0, 0],
            [0.058 * S, 0],
            [0.048 * S, 0.042 * S],
            [0.032 * S, 0.072 * S],
            [0.018 * S, 0.065 * S],
            [0, 0.052 * S]
        ], lodSeg(8, 6));
        const barnacleSpots = [
            [-0.44 * S, 0.32 * S, -0.40 * S, 1.05, -0.45, 0.32],
            [-0.36 * S, 0.38 * S, -0.44 * S, 0.82, -0.52, 0.18],
            [-0.50 * S, 0.27 * S, -0.32 * S, 0.74, -0.32, 0.44]
        ];
        for (let bni = 0; bni < barnacleSpots.length; bni++) {
            const bs = barnacleSpots[bni];
            const bMesh = makeMesh(`reef_barnacle_${bni + 1}`, barnacleGeo, matShell);
            bMesh.position.set(bs[0], bs[1], bs[2]);
            bMesh.scale.setScalar(bs[3]);
            bMesh.rotation.set(bs[4], 0, bs[5]);
            animGroup.add(bMesh);
        }
        barnacleGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.75, L.rPlinth * 0.78], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [heroTopPt[0], heroTopPt[1] + 0.18 * S, heroTopPt[2]], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider([plinthMesh, reefRock], {
        name: 'col_kelp_seabed_base', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    addAutoCollider(kelpColumnNodes, {
        name: 'col_kelp_stalk_column', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage'
    });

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
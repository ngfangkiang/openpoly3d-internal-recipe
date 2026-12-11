// Asset: underwater_seaweed_cluster | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Style: vinyl_chibi

export const meta = {
    id: 'underwater_seaweed_cluster',
    name: 'Underwater Seaweed Cluster',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cluster', 'underwater_flora', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['seaweed', 'kelp', 'underwater', 'reef', 'flora', 'foliage', 'ocean', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_kelp', options: ['emerald_kelp', 'golden_sargassum', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frondHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.85, step: 0.15 },
        frondCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasGasBladdersAndShells: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Emerald Kelp Grove', values: { colorway: 'emerald_kelp', accentColor: '', frondHeight: 1.35, frondCount: 6, hasGasBladdersAndShells: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Reef Sprout', values: { colorway: 'emerald_kelp', accentColor: '', frondHeight: 0.95, frondCount: 4, hasGasBladdersAndShells: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Giant Sargassum Canopy', values: { colorway: 'golden_sargassum', accentColor: '', frondHeight: 1.85, frondCount: 8, hasGasBladdersAndShells: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Abyssal Kelp', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', frondHeight: 1.50, frondCount: 7, hasGasBladdersAndShells: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Swaying Golden Fronds', values: { colorway: 'golden_sargassum', accentColor: '#FF9E2C', frondHeight: 1.65, frondCount: 5, hasGasBladdersAndShells: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['coral_reef_arch', 'giant_clam_pearl', 'sea_anemone_cluster', 'sunken_amphora_vase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeLatheProfile, makeImplicitBlob, makeSmoothBlob, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_kelp', 'golden_sargassum', 'abyssal_teal'], 'emerald_kelp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frondHeight = clamp(options.frondHeight, 0.95, 1.85, 1.35);
    const frondCount = clampInt(options.frondCount, 4, 8, 6);
    const hasGasBladdersAndShells = options.hasGasBladdersAndShells !== undefined ? Boolean(options.hasGasBladdersAndShells) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, frondHeight, frondCount, hasGasBladdersAndShells, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_kelp: {
            kelpMain: '#2E8B57', kelpLight: '#56B86C', stipe: '#1F5F3D',
            sand: '#DFC58E', rock: '#69747E', shell: '#F29B82', coral: '#E86A7A', glow: '#76FFCE'
        },
        golden_sargassum: {
            kelpMain: '#8A8C2E', kelpLight: '#C6B344', stipe: '#5E5B20',
            sand: '#E4C992', rock: '#767068', shell: '#F4D4A8', coral: '#E57A54', glow: '#FFBE42'
        },
        abyssal_teal: {
            kelpMain: '#1E6E78', kelpLight: '#36A8A2', stipe: '#144954',
            sand: '#6E8594', rock: '#4B5A68', shell: '#E69BB8', coral: '#B864D8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_kelp;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        frondCount,
        hasGasBladdersAndShells,
        rPlinth: 0.58 * S,
        sandH: 0.14 * S,
        rRock: 0.30 * S,
        rockH: 0.28 * S,
        frondH: frondHeight * S,
        rStipeBase: 0.028 * S,
        rBladeMax: 0.095 * S,
        rBladder: 0.032 * S,
        rShell: 0.095 * S,
        rStar: 0.115 * S
    });

    const matKelpMain = makeMat('mat_seaweed_primary', 'primary_surface', {
        color: pal.kelpMain, roughness: 0.44, metalness: 0.04, clearcoat: 0.18,
        aoMode: 'warm', aoBottom: 0.52, aoTop: 1.04, weathering: roleProfile.weatheringPreset
    });
    const matKelpLight = makeMat('mat_seaweed_secondary', 'secondary_trim', {
        color: pal.kelpLight, roughness: 0.48, metalness: 0.03, clearcoat: 0.14,
        aoMode: 'warm', aoBottom: 0.56, aoTop: 1.06
    });
    const matStipe = makeMat('mat_seaweed_stipe', 'wood_natural', {
        color: pal.stipe, roughness: 0.66, metalness: 0.02, microKind: 'bark',
        aoMode: 'warm', aoBottom: 0.50, aoTop: 1.0
    });
    const matSand = makeMat('mat_seabed_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone',
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.02
    });
    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.02, microKind: 'stone',
        aoMode: 'cool', aoBottom: 0.54, aoTop: 1.04
    });
    const matShell = makeMat('mat_shell_accent', 'organic_skin', {
        color: pal.shell, roughness: 0.34, metalness: 0.05, clearcoat: 0.22,
        aoMode: 'warm', aoBottom: 0.64, aoTop: 1.04
    });
    const matCoral = makeMat('mat_coral_accent', 'cloth_accent', {
        color: pal.coral, roughness: 0.56, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.58, aoTop: 1.04
    });
    const matGlow = makeMat('mat_bladder_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08, clearcoat: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_kelp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seaweed_primary) matByName.mat_seaweed_primary.color.set(p.kelpMain);
        if (matByName.mat_seaweed_secondary) matByName.mat_seaweed_secondary.color.set(p.kelpLight);
        if (matByName.mat_seaweed_stipe) matByName.mat_seaweed_stipe.color.set(p.stipe);
        if (matByName.mat_seabed_sand) matByName.mat_seabed_sand.color.set(p.sand);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_shell_accent) matByName.mat_shell_accent.color.set(p.shell);
        if (matByName.mat_coral_accent) matByName.mat_coral_accent.color.set(p.coral);
        if (matByName.mat_bladder_glow) {
            matByName.mat_bladder_glow.color.set(g);
            setDayEmissive(matByName.mat_bladder_glow, g, 0.14);
            setNightEmissive(matByName.mat_bladder_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('seabed_base_group');
    animGroup.add(baseGroup);

    const sandProfile = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.sandH * 0.36],
        [L.rPlinth * 0.92, L.sandH * 0.78],
        [L.rPlinth * 0.62, L.sandH * 0.96],
        [0, L.sandH]
    ];
    const sandPlinth = markNamedPart(makeMesh('seabed_sand_plinth', makeLatheProfile(sandProfile, lodSeg(20, 12)), matSand));
    baseGroup.add(sandPlinth);

    const heroRockGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, L.sandH + 0.08 * S, -0.02 * S], r: 0.21 * S },
        { op: 'add', pos: [-0.14 * S, L.sandH + 0.05 * S, 0.07 * S], r: 0.15 * S },
        { op: 'add', pos: [0.15 * S, L.sandH + 0.06 * S, -0.06 * S], r: 0.16 * S },
        { op: 'add', pos: [0.03 * S, L.sandH + 0.16 * S, 0.02 * S], r: 0.14 * S },
        { op: 'sub', pos: [-0.08 * S, L.sandH + 0.21 * S, 0.14 * S], r: 0.075 * S },
        { op: 'sub', pos: [0.16 * S, L.sandH + 0.18 * S, 0.09 * S], r: 0.065 * S }
    ], { resolution: lodSeg(22, 16), blend: 0.06 * S, noiseAmp: 0.022 * S, noiseFreq: 4.2, creaseAO: 0.32, seed: 42 }));
    const heroRock = markNamedPart(makeMesh('reef_hero_rock', heroRockGeo, matRock));
    baseGroup.add(heroRock);

    const boulderGeo = makeSmoothBlob(0.11 * S, { wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 11 });
    for (const [bName, bx, bz, sx, sy, sz, ry] of [
        ['reef_side_boulder_l', 0.29 * S, 0.19 * S, 1.08, 0.92, 0.96, 0.4],
        ['reef_side_boulder_r', -0.28 * S, -0.20 * S, 0.95, 0.85, 1.05, -0.8],
        ['reef_pebble_back_1', 0.14 * S, -0.34 * S, 0.62, 0.56, 0.68, 1.1],
        ['reef_pebble_back_2', -0.10 * S, 0.35 * S, 0.58, 0.52, 0.62, -0.3]
    ]) {
        const b = makeMesh(bName, boulderGeo, matRock);
        b.position.set(bx, L.sandH * 0.86, bz);
        b.scale.set(sx, sy, sz);
        b.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
        baseGroup.add(b);
    }
    boulderGeo.dispose();

    const barnacleGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.030 * S, 0.024 * S], [0.020 * S, 0.042 * S], [0.012 * S, 0.032 * S], [0, 0.030 * S]
    ], lodSeg(10, 6));
    for (const [bi, bx, by, bz, sc, rx, rz] of [
        [1, -0.22 * S, L.sandH + 0.08 * S, 0.15 * S, 1.05, 0.32, 0.24],
        [2, -0.17 * S, L.sandH + 0.10 * S, 0.19 * S, 0.82, 0.45, 0.12],
        [3, 0.24 * S, L.sandH + 0.06 * S, -0.16 * S, 0.95, -0.26, -0.34]
    ]) {
        const bn = makeMesh(`reef_barnacle_${bi}`, barnacleGeo, matShell);
        bn.position.set(bx, by, bz);
        bn.scale.setScalar(sc);
        bn.rotation.set(rx, bi * 1.1, rz);
        baseGroup.add(bn);
    }
    barnacleGeo.dispose();

    for (const [ci, cx, cz, dirX, dirZ, cH] of [
        [1, 0.24 * S, 0.06 * S, 0.08 * S, 0.05 * S, 0.16 * S],
        [2, -0.23 * S, -0.05 * S, -0.07 * S, -0.05 * S, 0.13 * S]
    ]) {
        const cPts = [
            [cx, L.sandH + 0.04 * S, cz],
            [cx + dirX * 0.45, L.sandH + 0.04 * S + cH * 0.52, cz + dirZ * 0.45],
            [cx + dirX, L.sandH + 0.04 * S + cH, cz + dirZ]
        ];
        const coral = makeMesh(`reef_coral_nub_${ci}`, makeTaperedTube(cPts, [0.032 * S, 0.026 * S, 0.016 * S], lodSeg(8, 5), lodSeg(8, 6)), matCoral);
        baseGroup.add(coral);
    }

    for (let h = 0; h < 3; h++) {
        const ang = h * ((Math.PI * 2) / 3) + 0.35;
        const hx = Math.cos(ang), hz = Math.sin(ang);
        const holdPts = [
            [hx * 0.04 * S, L.sandH + 0.18 * S, hz * 0.04 * S],
            [hx * 0.14 * S, L.sandH + 0.13 * S, hz * 0.14 * S],
            [hx * 0.24 * S, L.sandH + 0.02 * S, hz * 0.24 * S]
        ];
        const hf = makeMesh(`kelp_holdfast_${h + 1}`, makeTaperedTube(holdPts, [0.024 * S, 0.019 * S, 0.012 * S], lodSeg(8, 5), lodSeg(7, 5)), matStipe);
        baseGroup.add(hf);
    }

    const canopyGroup = makeGroup('seaweed_fronds_group');
    animGroup.add(canopyGroup);

    const bladderGeo = makeSmoothBlob(L.rBladder, { wSeg: lodSeg(8, 6), hSeg: lodSeg(7, 5), amp: 0.08, scaleX: 0.88, scaleY: 1.24, scaleZ: 0.88, seed: 27 });
    const goldenAngle = 2.3999632;

    for (let i = 0; i < L.frondCount; i++) {
        const frac = L.frondCount > 1 ? i / (L.frondCount - 1) : 0;
        const isHero = i < 2;
        const ang = i * goldenAngle + 0.45;
        const ringR = (isHero ? 0.055 : 0.115 + 0.055 * frac) * S;
        const rootX = Math.cos(ang) * ringR;
        const rootZ = Math.sin(ang) * ringR - 0.015 * S;
        const rootY = L.sandH + (isHero ? 0.14 : 0.10) * S;

        const hMult = isHero ? (1.0 - i * 0.08) : (0.78 - 0.24 * frac);
        const fH = L.frondH * hMult;
        const spreadX = Math.cos(ang) * (0.14 + 0.18 * frac) * S + 0.14 * S;
        const spreadZ = Math.sin(ang) * (0.14 + 0.16 * frac) * S + 0.06 * S;
        const wavePhase = i * 1.15;
        const waveAmp = (0.065 + 0.025 * (i % 2)) * S;

        const stipePts = [];
        const bladePts = [];
        const segN = 7;
        for (let k = 0; k <= segN; k++) {
            const u = k / segN;
            const sway = Math.sin(u * Math.PI * 1.65 + wavePhase) * waveAmp * u;
            const perpX = -Math.sin(ang);
            const perpZ = Math.cos(ang);
            const px = rootX + spreadX * Math.pow(u, 1.35) + perpX * sway;
            const py = rootY + fH * u;
            const pz = rootZ + spreadZ * Math.pow(u, 1.35) + perpZ * sway;
            stipePts.push([px, py, pz]);
            if (k >= 1) bladePts.push([px, py, pz]);
        }

        const rBase = L.rStipeBase * (isHero ? 1.05 : 0.86);
        const stipeGeo = makeTaperedTube(stipePts, [rBase, rBase * 0.82, rBase * 0.56, rBase * 0.28], lodSeg(12, 8), lodSeg(6, 5));
        const stipeMesh = markNamedPart(makeMesh(`seaweed_stipe_${i + 1}`, stipeGeo, matStipe));
        canopyGroup.add(stipeMesh);

        const rBlade = L.rBladeMax * (isHero ? 1.08 : 0.86);
        const bladeMat = i % 3 === 1 ? matKelpLight : matKelpMain;
        const bladeGeo = makeTaperedTube(bladePts, [rBlade * 0.36, rBlade * 0.92, rBlade, rBlade * 0.74, rBlade * 0.18], lodSeg(15, 10), lodSeg(8, 6), {
            profile: 'ribbon',
            aspect: 0.20,
            edgePinch: 0.62,
            twistDeg: (i % 2 === 0 ? 1 : -1) * (46 + (i % 3) * 14),
            normalHint: [Math.cos(ang + 0.6), 0.15, Math.sin(ang + 0.6)]
        });
        const bladeMesh = markNamedPart(makeMesh(`seaweed_blade_${i + 1}`, bladeGeo, bladeMat));
        canopyGroup.add(bladeMesh);

        const branchPt = stipePts[2];
        const lAng = ang + (i % 2 === 0 ? 0.85 : -0.85);
        const lLen = fH * 0.34;
        const leafPts = [
            [branchPt[0], branchPt[1] - 0.015 * S, branchPt[2]],
            [branchPt[0] + Math.cos(lAng) * 0.09 * S, branchPt[1] + lLen * 0.48, branchPt[2] + Math.sin(lAng) * 0.09 * S],
            [branchPt[0] + Math.cos(lAng) * 0.19 * S, branchPt[1] + lLen * 0.94, branchPt[2] + Math.sin(lAng) * 0.19 * S]
        ];
        const leafGeo = makeTaperedTube(leafPts, [rBlade * 0.24, rBlade * 0.62, rBlade * 0.12], lodSeg(10, 6), lodSeg(6, 5), {
            profile: 'ribbon',
            aspect: 0.22,
            edgePinch: 0.58,
            twistDeg: (i % 2 === 0 ? -32 : 32),
            normalHint: [Math.cos(lAng), 0.2, Math.sin(lAng)]
        });
        const leafMesh = makeMesh(`seaweed_leaflet_${i + 1}`, leafGeo, i % 2 === 0 ? matKelpLight : matKelpMain);
        canopyGroup.add(leafMesh);

        if (L.hasGasBladdersAndShells && i < 5) {
            for (const [bi, idx, sideSgn] of [[1, 3, 1], [2, 5, -1]]) {
                const pt = stipePts[idx];
                const bAng = ang + sideSgn * 1.25;
                const bMesh = makeMesh(`kelp_gas_bladder_${i + 1}_${bi}`, bladderGeo, matGlow);
                bMesh.position.set(
                    pt[0] + Math.cos(bAng) * (rBase * 0.92),
                    pt[1],
                    pt[2] + Math.sin(bAng) * (rBase * 0.92)
                );
                bMesh.rotation.set(sideSgn * 0.24, bAng, -sideSgn * 0.28);
                bMesh.scale.setScalar(bi === 1 ? 1.0 : 0.82);
                canopyGroup.add(bMesh);
            }
        }
    }
    bladderGeo.dispose();

    if (L.hasGasBladdersAndShells) {
        const conchGroup = makeGroup('hero_conch_group');
        conchGroup.position.set(-0.29 * S, L.sandH * 0.94, 0.24 * S);
        conchGroup.rotation.set(0.18, -0.62, 0.24);
        const conchProfile = [
            [0, -0.09 * S],
            [0.022 * S, -0.072 * S],
            [0.048 * S, -0.036 * S],
            [0.072 * S, 0.008 * S],
            [0.064 * S, 0.052 * S],
            [0.038 * S, 0.088 * S],
            [0.014 * S, 0.112 * S],
            [0, 0.122 * S]
        ];
        const conchBody = markNamedPart(makeMesh('hero_conch_shell', makeLatheProfile(conchProfile, lodSeg(14, 10), [1.0, 1.0, 0.86]), matShell));
        conchBody.rotation.z = -Math.PI * 0.5;
        const conchLip = makeMesh('hero_conch_lip', makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.35, scaleY: 0.48, scaleZ: 0.92 }), matCoral);
        conchLip.position.set(0.015 * S, -0.022 * S, 0.042 * S);
        conchGroup.add(conchBody, conchLip);
        baseGroup.add(conchGroup);

        const starGroup = makeGroup('reef_starfish_group');
        starGroup.position.set(0.17 * S, L.sandH + 0.145 * S, -0.15 * S);
        starGroup.rotation.set(-0.52, 0.42, -0.38);
        const starHub = markNamedPart(makeMesh('reef_starfish_hub', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0 }), matCoral));
        starGroup.add(starHub);
        for (let a = 0; a < 5; a++) {
            const sa = a * ((Math.PI * 2) / 5);
            const armPts = [
                [0, 0, 0],
                [Math.cos(sa) * L.rStar * 0.52, -0.006 * S, Math.sin(sa) * L.rStar * 0.52],
                [Math.cos(sa) * L.rStar, -0.022 * S, Math.sin(sa) * L.rStar]
            ];
            const arm = makeMesh(`reef_starfish_arm_${a + 1}`, makeTaperedTube(armPts, [0.022 * S, 0.015 * S, 0.006 * S], lodSeg(6, 4), lodSeg(6, 5)), matCoral);
            starGroup.add(arm);
        }
        baseGroup.add(starGroup);
    }

    addSocket('tile_center', animGroup, [0, L.sandH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.sandH * 0.5, L.rPlinth * 0.85], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('canopy_fx', animGroup, [0.12 * S, L.sandH + L.rockH * 0.4 + L.frondH * 0.82, 0.05 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(baseGroup, { name: 'col_seabed_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyGroup, { name: 'col_seaweed_canopy', type: 'capsule', parentNode: animGroup, layer: 'foliage', axis: 'y' });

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
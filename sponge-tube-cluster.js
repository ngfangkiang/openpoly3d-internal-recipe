// Asset: sponge_tube_cluster | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Vinyl Chibi Reef Diorama

export const meta = {
    id: 'sponge_tube_cluster',
    name: 'Sponge Tube Cluster',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_night', 'reef_cover', 'vfx_bubble_emitter'],
    sceneTags: ['underwater', 'coral', 'sponge', 'reef', 'nature', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'reef_amber', options: ['reef_amber', 'abyssal_violet', 'emerald_kelp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        tubeCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        hasReefFlora: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Reef Amber Cluster', values: { colorway: 'reef_amber', accentColor: '', clusterHeight: 1.0, tubeCount: 7, hasReefFlora: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Reef Sprouts', values: { colorway: 'reef_amber', accentColor: '', clusterHeight: 0.75, tubeCount: 5, hasReefFlora: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Abyssal Giant Organ', values: { colorway: 'abyssal_violet', accentColor: '', clusterHeight: 1.3, tubeCount: 9, hasReefFlora: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Bloom', values: { colorway: 'abyssal_violet', accentColor: '#00E5FF', clusterHeight: 1.05, tubeCount: 7, hasReefFlora: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Kelp Chimneys', values: { colorway: 'emerald_kelp', accentColor: '#FF9E2C', clusterHeight: 1.15, tubeCount: 6, hasReefFlora: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['brain_coral_mound', 'giant_clam_shell', 'bioluminescent_jellyfish', 'sunken_anchor_reef'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['reef_amber', 'abyssal_violet', 'emerald_kelp'], 'reef_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterHeight = clamp(options.clusterHeight, 0.75, 1.3, 1.0);
    const tubeCount = clampInt(options.tubeCount, 5, 9, 7);
    const hasReefFlora = options.hasReefFlora !== undefined ? Boolean(options.hasReefFlora) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, clusterHeight, tubeCount, hasReefFlora, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        reef_amber: {
            sponge: '#E8923A', rim: '#F7C768', rock: '#6B7682', sand: '#CBB893',
            coral: '#D95B7A', kelp: '#348C6A', shell: '#E9DFCF', glow: '#3CF0FF'
        },
        abyssal_violet: {
            sponge: '#7E4BB8', rim: '#C782F2', rock: '#485264', sand: '#7B8294',
            coral: '#E04D8C', kelp: '#2A7A82', shell: '#D8D4E6', glow: '#00E5FF'
        },
        emerald_kelp: {
            sponge: '#3D9E7A', rim: '#92E0A8', rock: '#5C6968', sand: '#B8B498',
            coral: '#E87848', kelp: '#2B6E4E', shell: '#E2DDD0', glow: '#FFE055'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.reef_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        clusterHeight,
        tubeCount,
        baseRadius: 0.56 * S,
        rockH: 0.24 * S,
        heroTubeH: 0.92 * clusterHeight * S,
        rHeroTube: 0.125 * S,
        tubeEmbed: 0.05 * S
    });

    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'cool'
    });
    const matSand = makeMat('mat_seabed_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.88, metalness: 0.01, microKind: 'stone', aoMode: 'warm'
    });
    const matSponge = makeMat('mat_sponge_body', 'organic_skin', {
        color: pal.sponge, roughness: 0.56, metalness: 0.03, microKind: 'cork',
        normalScale: 0.85, aoMode: 'warm', aoBottom: 0.58, aoTop: 1.04
    });
    const matRim = makeMat('mat_sponge_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.42, metalness: 0.05, microKind: 'cork',
        aoMode: 'warm'
    });
    const matCoral = makeMat('mat_coral_accent', 'organic_skin', {
        color: pal.coral, roughness: 0.48, metalness: 0.04, microKind: 'scales', aoMode: 'warm'
    });
    const matKelp = makeMat('mat_kelp_frond', 'cloth_accent', {
        color: pal.kelp, roughness: 0.46, metalness: 0.04, microKind: 'cloth_fold', aoMode: 'cool'
    });
    const matShell = makeMat('mat_barnacle_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.34, metalness: 0.08, microKind: 'horn_bone'
    });
    const matGlow = makeMat('mat_osculum_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.reef_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_seabed_sand) matByName.mat_seabed_sand.color.set(p.sand);
        if (matByName.mat_sponge_body) matByName.mat_sponge_body.color.set(p.sponge);
        if (matByName.mat_sponge_rim) matByName.mat_sponge_rim.color.set(p.rim);
        if (matByName.mat_coral_accent) matByName.mat_coral_accent.color.set(p.coral);
        if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.kelp);
        if (matByName.mat_barnacle_shell) matByName.mat_barnacle_shell.color.set(p.shell);
        if (matByName.mat_osculum_glow) {
            matByName.mat_osculum_glow.color.set(g);
            setDayEmissive(matByName.mat_osculum_glow, g, 0.28);
            setNightEmissive(matByName.mat_osculum_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('reef_base_group');
    const tubesGroup = makeGroup('sponge_tubes_group');
    animGroup.add(baseGroup, tubesGroup);

    const seabedMound = markNamedPart(makeMesh(
        'seabed_sand_plinth',
        makeSmoothBlob(L.baseRadius * 1.06, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 7), amp: 0.08, freq: 2.2, scaleX: 1.08, scaleY: 0.20, scaleZ: 1.02, seed: 11 }),
        matSand
    ));
    seabedMound.position.set(0, 0.07 * S, 0);
    baseGroup.add(seabedMound);

    const reefRockGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, 0], r: 0.34 * S },
        { op: 'add', pos: [-0.20 * S, 0.12 * S, 0.10 * S], r: 0.24 * S },
        { op: 'add', pos: [0.22 * S, 0.11 * S, -0.08 * S], r: 0.25 * S },
        { op: 'add', pos: [0.06 * S, 0.10 * S, 0.22 * S], r: 0.20 * S },
        { op: 'add', pos: [-0.14 * S, 0.11 * S, -0.22 * S], r: 0.21 * S },
        { op: 'sub', pos: [0.16 * S, 0.22 * S, 0.18 * S], r: 0.09 * S },
        { op: 'sub', pos: [-0.24 * S, 0.19 * S, -0.14 * S], r: 0.085 * S },
        { op: 'sub', pos: [0.02 * S, 0.16 * S, -0.28 * S], r: 0.08 * S }
    ], { resolution: lodSeg(22, 16), blend: 0.10 * S, noiseAmp: 0.018 * S, noiseFreq: 4.6, seed: 37 });
    const reefRock = markNamedPart(makeMesh('porous_reef_rock', reefRockGeo, matRock));
    reefRock.position.set(0, 0.05 * S, 0);
    baseGroup.add(reefRock);

    const boulderSpecs = [
        { x: -0.39 * S, z: 0.24 * S, r: 0.12 * S, sx: 1.25, sy: 0.62, sz: 0.95, ry: 0.4 },
        { x: 0.41 * S, z: 0.18 * S, r: 0.11 * S, sx: 1.15, sy: 0.58, sz: 1.05, ry: -0.6 },
        { x: -0.34 * S, z: -0.31 * S, r: 0.13 * S, sx: 1.2, sy: 0.68, sz: 1.0, ry: 1.1 },
        { x: 0.35 * S, z: -0.28 * S, r: 0.105 * S, sx: 1.1, sy: 0.60, sz: 1.18, ry: -1.2 }
    ];
    for (let bi = 0; bi < boulderSpecs.length; bi++) {
        const b = boulderSpecs[bi];
        const bMesh = makeMesh(
            `reef_boulder_${bi + 1}`,
            makeSmoothBlob(b.r, { wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.14, freq: 2.8, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: 50 + bi * 7 }),
            matRock
        );
        bMesh.position.set(b.x, 0.08 * S, b.z);
        bMesh.rotation.y = b.ry;
        baseGroup.add(bMesh);
    }

    const tubeBlueprint = [
        { x: -0.07 * S, z: -0.04 * S, hMul: 1.00, rMul: 1.00, tiltX: -0.06, tiltZ: 0.08, seed: 101 },
        { x: 0.14 * S, z: 0.05 * S, hMul: 0.84, rMul: 0.88, tiltX: 0.12, tiltZ: -0.16, seed: 102 },
        { x: -0.19 * S, z: 0.12 * S, hMul: 0.72, rMul: 0.80, tiltX: 0.18, tiltZ: 0.19, seed: 103 },
        { x: 0.05 * S, z: -0.19 * S, hMul: 0.78, rMul: 0.84, tiltX: -0.20, tiltZ: -0.08, seed: 104 },
        { x: -0.02 * S, z: 0.21 * S, hMul: 0.56, rMul: 0.72, tiltX: 0.26, tiltZ: 0.04, seed: 105 },
        { x: 0.25 * S, z: -0.11 * S, hMul: 0.62, rMul: 0.74, tiltX: -0.10, tiltZ: -0.26, seed: 106 },
        { x: -0.24 * S, z: -0.15 * S, hMul: 0.60, rMul: 0.70, tiltX: -0.18, tiltZ: 0.25, seed: 107 },
        { x: 0.17 * S, z: 0.21 * S, hMul: 0.44, rMul: 0.60, tiltX: 0.28, tiltZ: -0.22, seed: 108 },
        { x: -0.11 * S, z: -0.26 * S, hMul: 0.48, rMul: 0.62, tiltX: -0.28, tiltZ: 0.14, seed: 109 }
    ];

    const latheSeg = lodSeg(14, 10);
    const tubeTops = [];
    const noduleGeo = makeSmoothBlob(0.024 * S, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1, seed: 211 });
    let noduleIdx = 0;

    for (let i = 0; i < L.tubeCount; i++) {
        const spec = tubeBlueprint[i];
        const tH = L.heroTubeH * spec.hMul;
        const rBase = L.rHeroTube * spec.rMul * 0.78;
        const rMid = L.rHeroTube * spec.rMul * 1.06;
        const rRimOut = L.rHeroTube * spec.rMul * 0.98;
        const rRimPeak = L.rHeroTube * spec.rMul * 0.86;
        const rRimIn = L.rHeroTube * spec.rMul * 0.64;
        const rThroat = L.rHeroTube * spec.rMul * 0.46;
        const yThroatFloor = tH * 0.44;

        const profile = [
            [0, 0],
            [rBase, 0],
            [rBase * 1.12, tH * 0.14],
            [rMid * 0.96, tH * 0.28],
            [rMid * 1.04, tH * 0.44],
            [rMid * 0.95, tH * 0.60],
            [rRimOut * 1.03, tH * 0.76],
            [rRimOut * 0.94, tH * 0.90],
            [rRimOut * 1.02, tH * 0.96],
            [rRimPeak, tH],
            [rRimIn, tH * 0.96],
            [rThroat * 1.08, tH * 0.72],
            [rThroat, yThroatFloor],
            [0, yThroatFloor]
        ];
        const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile(profile, latheSeg, [1, 1, 1], 48));
        const tubePivot = makeGroup(`sponge_tube_unit_${i + 1}`);
        const baseY = L.rockH - L.tubeEmbed;
        tubePivot.position.set(spec.x, baseY, spec.z);
        tubePivot.rotation.set(
            spec.tiltX + (rand() - 0.5) * 0.04,
            (rand() - 0.5) * 0.4,
            spec.tiltZ + (rand() - 0.5) * 0.04
        );

        const tubeMesh = makeMesh(`sponge_tube_${i + 1}`, tubeGeo, matSponge);
        if (i < 3) markNamedPart(tubeMesh);
        tubePivot.add(tubeMesh);

        const lipProfile = [
            [rRimIn * 1.01, tH * 0.955],
            [rRimPeak * 1.02, tH * 1.008],
            [rRimOut * 1.04, tH * 0.962],
            [rRimOut * 0.99, tH * 0.915],
            [rRimIn * 1.04, tH * 0.925],
            [rRimIn * 1.01, tH * 0.955]
        ];
        const lipMesh = makeMesh(`sponge_rim_lip_${i + 1}`, makeLatheProfile(lipProfile, latheSeg), matRim);
        tubePivot.add(lipMesh);

        const plugGeo = makeLatheProfile([
            [0, yThroatFloor + 0.008 * S],
            [rThroat * 0.96, yThroatFloor + 0.012 * S],
            [rThroat * 0.88, yThroatFloor + 0.045 * S],
            [0, yThroatFloor + 0.062 * S]
        ], lodSeg(10, 8));
        const glowPlug = makeMesh(`sponge_osculum_glow_${i + 1}`, plugGeo, matGlow, false);
        tubePivot.add(glowPlug);

        if (i < 4) {
            const countNod = i === 0 ? 3 : 2;
            for (let n = 0; n < countNod; n++) {
                noduleIdx++;
                const ang = (i * 1.7 + n * 2.15) % (Math.PI * 2);
                const ny = tH * (0.30 + n * 0.22);
                const rSurf = rMid * 0.96;
                const nod = makeMesh(`sponge_ostia_bud_${noduleIdx}`, noduleGeo, matRim);
                nod.position.set(Math.cos(ang) * rSurf, ny, Math.sin(ang) * rSurf);
                nod.scale.setScalar(0.85 + (n % 2) * 0.35);
                tubePivot.add(nod);
            }
        }

        tubesGroup.add(tubePivot);
        tubeTops.push({
            x: spec.x + Math.sin(spec.tiltZ) * -tH,
            y: baseY + Math.cos(spec.tiltX) * Math.cos(spec.tiltZ) * tH,
            z: spec.z + Math.sin(spec.tiltX) * tH
        });
    }
    noduleGeo.dispose();

    if (hasReefFlora) {
        const brainCoral = markNamedPart(makeMesh(
            'brain_coral_mound',
            makeSmoothBlob(0.16 * S, { wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.18, freq: 4.4, scaleX: 1.18, scaleY: 0.74, scaleZ: 1.05, seed: 301 }),
            matCoral
        ));
        brainCoral.position.set(0.31 * S, 0.16 * S, 0.21 * S);
        baseGroup.add(brainCoral);

        const polypBudGeo = makeSmoothBlob(0.032 * S, { wSeg: 7, hSeg: 6, amp: 0.12, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 309 });
        for (const [pi, px, py, pz] of [
            [1, 0.36 * S, 0.24 * S, 0.25 * S],
            [2, 0.25 * S, 0.25 * S, 0.18 * S]
        ]) {
            const pBud = makeMesh(`coral_polyp_bud_${pi}`, polypBudGeo, matRim);
            pBud.position.set(px, py, pz);
            baseGroup.add(pBud);
        }
        polypBudGeo.dispose();

        const kelpSpecs = [
            {
                pts: [[-0.27 * S, 0.12 * S, -0.22 * S], [-0.36 * S, 0.32 * S, -0.28 * S], [-0.32 * S, 0.56 * S, -0.24 * S], [-0.41 * S, 0.74 * S, -0.30 * S]],
                radii: [0.024 * S, 0.044 * S, 0.036 * S, 0.010 * S]
            },
            {
                pts: [[-0.22 * S, 0.12 * S, -0.26 * S], [-0.26 * S, 0.28 * S, -0.35 * S], [-0.19 * S, 0.46 * S, -0.34 * S], [-0.24 * S, 0.60 * S, -0.40 * S]],
                radii: [0.020 * S, 0.036 * S, 0.028 * S, 0.008 * S]
            },
            {
                pts: [[0.32 * S, 0.12 * S, -0.20 * S], [0.40 * S, 0.26 * S, -0.24 * S], [0.36 * S, 0.42 * S, -0.22 * S]],
                radii: [0.018 * S, 0.032 * S, 0.009 * S]
            }
        ];
        for (let ki = 0; ki < kelpSpecs.length; ki++) {
            const kSpec = kelpSpecs[ki];
            const kGeo = makeTaperedTube(kSpec.pts, kSpec.radii, lodSeg(12, 8), 6, { profile: 'ribbon', aspect: 2.6, normalHint: [0, 0, 1] });
            const kMesh = makeMesh(`reef_kelp_frond_${ki + 1}`, kGeo, matKelp);
            if (ki === 0) markNamedPart(kMesh);
            baseGroup.add(kMesh);
        }

        const barnacleGeo = makeLatheProfile([
            [0, 0],
            [0.044 * S, 0],
            [0.038 * S, 0.024 * S],
            [0.024 * S, 0.048 * S],
            [0.014 * S, 0.044 * S],
            [0.010 * S, 0.026 * S],
            [0, 0.026 * S]
        ], 8);
        const barnaclePts = [
            [-0.28 * S, 0.14 * S, 0.26 * S, 1.0, 0.15, 0.2],
            [-0.21 * S, 0.15 * S, 0.30 * S, 0.78, 0.22, -0.1],
            [0.14 * S, 0.15 * S, 0.32 * S, 0.90, 0.18, 0.05],
            [-0.36 * S, 0.13 * S, 0.04 * S, 0.82, -0.08, 0.24]
        ];
        for (let bi = 0; bi < barnaclePts.length; bi++) {
            const [bx, by, bz, bs, rx, rz] = barnaclePts[bi];
            const bShell = makeMesh(`reef_barnacle_${bi + 1}`, barnacleGeo, matShell);
            bShell.position.set(bx, by, bz);
            bShell.scale.setScalar(bs);
            bShell.rotation.set(rx, bi * 1.1, rz);
            baseGroup.add(bShell);
        }
        barnacleGeo.dispose();

        const bubbleGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 404 });
        const heroTop = tubeTops[0];
        const secTop = tubeTops[1] || heroTop;
        for (const [bi, bx, by, bz, bScale] of [
            [1, heroTop.x + 0.01 * S, heroTop.y + 0.09 * S, heroTop.z + 0.01 * S, 1.0],
            [2, heroTop.x - 0.03 * S, heroTop.y + 0.20 * S, heroTop.z - 0.02 * S, 0.72],
            [3, secTop.x + 0.02 * S, secTop.y + 0.11 * S, secTop.z + 0.02 * S, 0.80]
        ]) {
            const bub = makeMesh(`spore_bubble_${bi}`, bubbleGeo, matGlow, false);
            bub.position.set(bx, by, bz);
            bub.scale.setScalar(bScale);
            bub.userData.allowFloat = true;
            animGroup.add(bub);
        }
        bubbleGeo.dispose();
    }

    const heroEmitter = tubeTops[0] || { x: 0, y: L.heroTubeH, z: 0 };
    addSocket('front_entry', animGroup, [0, 0.08 * S, L.baseRadius * 0.95], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_emitter', animGroup, [heroEmitter.x, heroEmitter.y + 0.03 * S, heroEmitter.z], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(baseGroup, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tubesGroup, { name: 'col_sponge_tubes', type: 'box', parentNode: animGroup, layer: 'foliage' });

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
// Asset: tube_sponge_colony | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure (biome_rock_scatter) | Rig: static_diorama
// Sculpted porous limestone reef base + asymmetric ribbed hollow-top tube sponge cluster + sea fan, anemone & barnacles.

export const meta = {
    id: 'tube_sponge_colony',
    name: 'Tube Sponge Colony',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_reef', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['underwater', 'reef', 'coral', 'sponge', 'marine', 'ocean', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'reef_violet', options: ['reef_violet', 'sunlit_amber', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeCount: { type: 'number', group: 'structure', default: 7, min: 4, max: 10, step: 1 },
        colonyHeight: { type: 'number', group: 'proportion', default: 1.45, min: 0.95, max: 2.05, step: 0.1 },
        hasReefAccents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Reef Violet Colony',
            values: { colorway: 'reef_violet', accentColor: '', tubeCount: 7, colonyHeight: 1.45, hasReefAccents: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Amber Cluster',
            values: { colorway: 'sunlit_amber', accentColor: '', tubeCount: 4, colonyHeight: 0.95, hasReefAccents: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Organ Reef',
            values: { colorway: 'reef_violet', accentColor: '', tubeCount: 10, colonyHeight: 2.05, hasReefAccents: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Abyssal Biolume',
            values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', tubeCount: 8, colonyHeight: 1.55, hasReefAccents: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Golden Chimneys',
            values: { colorway: 'sunlit_amber', accentColor: '#FF9E2C', tubeCount: 6, colonyHeight: 1.75, hasReefAccents: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['brain_coral_mound', 'sea_anemone_cluster', 'glowing_kelp_grove', 'reef_clownfish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['reef_violet', 'sunlit_amber', 'abyssal_teal'], 'reef_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeCount = clampInt(options.tubeCount, 4, 10, 7);
    const colonyHeight = clamp(options.colonyHeight, 0.95, 2.05, 1.45);
    const hasReefAccents = options.hasReefAccents !== undefined ? Boolean(options.hasReefAccents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeCount, colonyHeight, hasReefAccents, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        reef_violet: {
            spongeA: '#9E4A8C', spongeB: '#C25FA6', rim: '#EB96C8', cavity: '#441B40',
            rock: '#6C7882', sand: '#D9C49B', coral: '#E85D4A', barnacle: '#EAE0CE', glow: '#00E5FF'
        },
        sunlit_amber: {
            spongeA: '#D97B29', spongeB: '#EDA03B', rim: '#F8CE68', cavity: '#592910',
            rock: '#727A7E', sand: '#E2CB9A', coral: '#D64555', barnacle: '#EFE6D6', glow: '#FF9E2C'
        },
        abyssal_teal: {
            spongeA: '#288A8E', spongeB: '#3EB2AC', rim: '#7DE0D6', cavity: '#123840',
            rock: '#4C5A66', sand: '#9DB0B8', coral: '#E05288', barnacle: '#D6E2E6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.reef_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tubeCount,
        hasReefAccents: hasReefAccents ? 1 : 0,
        heroH: colonyHeight * S,
        rSand: 0.86 * S,
        sandH: 0.16 * S,
        rBase: 0.68 * S,
        baseH: 0.36 * S,
        rTubeMax: 0.165 * S,
        rTubeMin: 0.088 * S,
        embedDepth: 0.075 * S
    });

    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matSand = makeMat('mat_reef_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.88, metalness: 0.01, microKind: 'stone'
    });
    const matSpongeA = makeMat('mat_sponge_primary', 'organic_skin', {
        color: pal.spongeA, roughness: 0.56, metalness: 0.02, microKind: 'cork', aoBottom: 0.55
    });
    const matSpongeB = makeMat('mat_sponge_secondary', 'organic_skin', {
        color: pal.spongeB, roughness: 0.52, metalness: 0.03, microKind: 'cork', aoBottom: 0.58
    });
    const matRim = makeMat('mat_sponge_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.44, metalness: 0.04, microKind: 'cork'
    });
    const matCoral = makeMat('mat_coral_accent', 'cloth_accent', {
        color: pal.coral, roughness: 0.46, metalness: 0.04
    });
    const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', {
        color: pal.barnacle, roughness: 0.34, metalness: 0.08, microKind: 'horn_bone'
    });
    const matGlow = makeMat('mat_biolum_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matBubble = makeMat('mat_bubble_pearl', 'glass_clear', {
        color: '#C8F4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.reef_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
        if (matByName.mat_sponge_primary) matByName.mat_sponge_primary.color.set(p.spongeA);
        if (matByName.mat_sponge_secondary) matByName.mat_sponge_secondary.color.set(p.spongeB);
        if (matByName.mat_sponge_rim) matByName.mat_sponge_rim.color.set(p.rim);
        if (matByName.mat_coral_accent) matByName.mat_coral_accent.color.set(p.coral);
        if (matByName.mat_barnacle_shell) matByName.mat_barnacle_shell.color.set(p.barnacle);
        if (matByName.mat_biolum_core) {
            matByName.mat_biolum_core.color.set(g);
            setDayEmissive(matByName.mat_biolum_core, g, 0.18);
            setNightEmissive(matByName.mat_biolum_core, g, 1.45);
        }
    });

    const baseGroup = makeGroup('reef_base_group');
    const spongeGroup = makeGroup('sponge_cluster_group');
    animGroup.add(baseGroup, spongeGroup);

    // 1. Primary Massing: Seabed cushion + Porous sea-eroded limestone reef mound
    const sandGeo = makeSmoothBlob(L.rSand, {
        wSeg: lodSeg(18, 12), hSeg: lodSeg(10, 8),
        amp: 0.045, freq: 2.4, scaleX: 1.06, scaleY: 0.19, scaleZ: 0.96, seed: 11
    });
    const sandBed = markNamedPart(makeMesh('reef_sand_bed', sandGeo, matSand));
    sandBed.position.set(0, L.sandH * 0.5, 0);
    baseGroup.add(sandBed);

    const rockGeoRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.18 * S, 0], rx: 0.62 * S, ry: 0.24 * S, rz: 0.56 * S },
        { op: 'add', pos: [0.34 * S, 0.15 * S, 0.18 * S], rx: 0.34 * S, ry: 0.20 * S, rz: 0.30 * S },
        { op: 'add', pos: [-0.36 * S, 0.16 * S, -0.14 * S], rx: 0.35 * S, ry: 0.22 * S, rz: 0.32 * S },
        { op: 'add', pos: [0.06 * S, 0.26 * S, -0.22 * S], rx: 0.32 * S, ry: 0.20 * S, rz: 0.28 * S },
        { op: 'sub', pos: [0.22 * S, 0.26 * S, 0.42 * S], r: 0.16 * S, k: 0.08 * S },
        { op: 'sub', pos: [-0.30 * S, 0.24 * S, 0.36 * S], r: 0.14 * S, k: 0.07 * S },
        { op: 'sub', pos: [-0.14 * S, 0.28 * S, -0.44 * S], r: 0.15 * S, k: 0.07 * S }
    ], { resolution: lodSeg(20, 14), blend: 0.14 * S, noiseAmp: 0.025 * S, noiseFreq: 3.2, creaseAO: 0.34, seed: 23 });
    const rockGeo = bakeConvexEdgeHighlight(rockGeoRaw, 0.08, 0.28);
    const reefMound = markNamedPart(makeMesh('reef_limestone_core', rockGeo, matRock));
    reefMound.position.set(0, L.sandH * 0.45, 0);
    baseGroup.add(reefMound);

    const ledgeSpecs = [
        { name: 'reef_rock_ledge_1', pos: [0.46 * S, L.sandH * 0.65, -0.26 * S], r: 0.20 * S, sx: 1.25, sy: 0.68, sz: 0.95, ry: 0.42, sd: 31 },
        { name: 'reef_rock_ledge_2', pos: [-0.48 * S, L.sandH * 0.62, 0.28 * S], r: 0.19 * S, sx: 1.15, sy: 0.64, sz: 1.05, ry: -0.58, sd: 47 },
        { name: 'reef_rock_ledge_3', pos: [-0.08 * S, L.sandH * 0.58, 0.52 * S], r: 0.16 * S, sx: 1.35, sy: 0.56, sz: 0.88, ry: 0.18, sd: 61 }
    ];
    for (const lg of ledgeSpecs) {
        const lgGeo = makeFaceted(makeSmoothBlob(lg.r, {
            wSeg: 9, hSeg: 7, amp: 0.11, freq: 2.5, scaleX: lg.sx, scaleY: lg.sy, scaleZ: lg.sz, seed: lg.sd
        }));
        const lgMesh = makeMesh(lg.name, bakeConvexEdgeHighlight(lgGeo, 0.09, 0.25), matRock);
        lgMesh.position.set(lg.pos[0], lg.pos[1], lg.pos[2]);
        lgMesh.rotation.set((rand() - 0.5) * 0.08, lg.ry, (rand() - 0.5) * 0.08);
        baseGroup.add(lgMesh);
    }

    const pebbleSpecs = [
        [0.54 * S, L.sandH * 0.55, 0.36 * S, 0.085 * S, 71],
        [-0.56 * S, L.sandH * 0.52, -0.34 * S, 0.078 * S, 83]
    ];
    for (const [pi, spec] of pebbleSpecs.entries()) {
        const pGeo = makeSmoothBlob(spec[3], { wSeg: 8, hSeg: 6, amp: 0.09, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: spec[4] });
        const pMesh = makeMesh(`reef_pebble_${pi + 1}`, pGeo, matRock);
        pMesh.position.set(spec[0], spec[1], spec[2]);
        baseGroup.add(pMesh);
    }

    // 2. Primary Massing: Sculpted Ribbed Hollow-Top Tube Sponges
    const buildSpongeProfile = (height, rBody, rRim, ribs) => {
        const pts = [[0, 0], [rBody * 1.18, 0.01 * S], [rBody * 1.12, height * 0.09]];
        const steps = 12;
        for (let k = 1; k <= steps; k++) {
            const u = k / steps;
            const y = height * (0.10 + u * 0.84);
            const swell = 1.0 + 0.14 * Math.sin(u * Math.PI) - 0.10 * Math.pow(u, 2.2);
            const rib = 1.0 + 0.075 * Math.sin(u * Math.PI * ribs);
            const rAt = Math.max(rRim * 0.78, rBody * swell * rib);
            pts.push([rAt, y]);
        }
        const cavityFloorY = height * 0.68;
        pts.push([rRim * 1.06, height * 0.965]);
        pts.push([rRim * 1.02, height]);
        pts.push([rRim * 0.78, height * 0.995]);
        pts.push([rRim * 0.64, height * 0.93]);
        pts.push([rRim * 0.50, cavityFloorY + 0.02 * S]);
        pts.push([0, cavityFloorY]);
        return pts;
    };

    const buildRimCollarProfile = (yTop, rRim, thick) => [
        [rRim * 0.72, yTop - thick * 0.35],
        [rRim * 0.96, yTop - thick * 0.55],
        [rRim * 1.14, yTop - thick * 0.12],
        [rRim * 1.12, yTop + thick * 0.32],
        [rRim * 0.92, yTop + thick * 0.44],
        [rRim * 0.74, yTop + thick * 0.18],
        [rRim * 0.72, yTop - thick * 0.35]
    ];

    // Curated asymmetric cluster layout: tall hero chimney off-center, flanked by tiered radiating chimneys
    const tubeCatalog = [
        { x: 0.04, z: -0.04, hFrac: 1.00, rFrac: 1.00, tiltX: 0.06, tiltZ: -0.08, ribs: 6, matIdx: 0, glow: true },
        { x: -0.22, z: 0.08, hFrac: 0.80, rFrac: 0.86, tiltX: 0.15, tiltZ: 0.18, ribs: 5, matIdx: 1, glow: true },
        { x: 0.24, z: 0.10, hFrac: 0.72, rFrac: 0.82, tiltX: 0.16, tiltZ: -0.20, ribs: 5, matIdx: 0, glow: true },
        { x: -0.06, z: -0.24, hFrac: 0.64, rFrac: 0.76, tiltX: -0.22, tiltZ: 0.09, ribs: 4, matIdx: 1, glow: true },
        { x: 0.08, z: 0.26, hFrac: 0.54, rFrac: 0.70, tiltX: 0.28, tiltZ: -0.06, ribs: 4, matIdx: 1, glow: false },
        { x: -0.32, z: -0.14, hFrac: 0.50, rFrac: 0.66, tiltX: -0.14, tiltZ: 0.30, ribs: 4, matIdx: 0, glow: false },
        { x: 0.34, z: -0.12, hFrac: 0.46, rFrac: 0.64, tiltX: -0.12, tiltZ: -0.32, ribs: 4, matIdx: 1, glow: false },
        { x: -0.24, z: 0.28, hFrac: 0.40, rFrac: 0.58, tiltX: 0.32, tiltZ: 0.24, ribs: 3, matIdx: 0, glow: false },
        { x: 0.26, z: 0.28, hFrac: 0.36, rFrac: 0.55, tiltX: 0.30, tiltZ: -0.26, ribs: 3, matIdx: 1, glow: false },
        { x: 0.16, z: -0.32, hFrac: 0.42, rFrac: 0.60, tiltX: -0.30, tiltZ: -0.18, ribs: 3, matIdx: 0, glow: false }
    ];

    const tubeSegs = lodSeg(16, 10);
    const tubeAnchors = [];
    let heroTipWorld = [0, L.baseH + L.heroH, 0];

    for (let i = 0; i < L.tubeCount; i++) {
        const cfg = tubeCatalog[i];
        const tH = Math.max(0.32 * S, L.heroH * cfg.hFrac);
        const rTube = Math.max(L.rTubeMin, L.rTubeMax * cfg.rFrac);
        const rMouth = rTube * 0.92;
        const baseY = L.baseH * 0.78 - L.embedDepth;
        const px = cfg.x * S;
        const pz = cfg.z * S;

        const tubeHolder = makeGroup(`sponge_tube_holder_${i + 1}`);
        tubeHolder.position.set(px, baseY, pz);
        tubeHolder.rotation.set(cfg.tiltX, (rand() - 0.5) * 0.5, cfg.tiltZ);
        spongeGroup.add(tubeHolder);

        const bodyGeo = makeLatheProfile(buildSpongeProfile(tH, rTube, rMouth, cfg.ribs), tubeSegs);
        const bodyMat = cfg.matIdx === 0 ? matSpongeA : matSpongeB;
        const tubeMesh = makeMesh(`sponge_tube_${i + 1}`, bodyGeo, bodyMat);
        if (i < 3) markNamedPart(tubeMesh);
        tubeHolder.add(tubeMesh);

        const rimGeo = makeLatheProfile(buildRimCollarProfile(tH, rMouth, 0.036 * S), tubeSegs);
        const rimMesh = makeMesh(`sponge_rim_${i + 1}`, rimGeo, matRim);
        tubeHolder.add(rimMesh);

        if (cfg.glow) {
            const glowGeo = makeSmoothBlob(rMouth * 0.56, {
                wSeg: 10, hSeg: 7, amp: 0.05, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 100 + i
            });
            const glowCore = makeMesh(`sponge_glow_core_${i + 1}`, glowGeo, matGlow, false);
            glowCore.position.set(0, tH * 0.74, 0);
            tubeHolder.add(glowCore);
        }

        tubeAnchors.push({ holder: tubeHolder, height: tH, rTube, px, pz, baseY, tiltX: cfg.tiltX, tiltZ: cfg.tiltZ });

        if (i === 0) {
            const tipVec = new THREE.Vector3(0, tH, 0);
            tipVec.applyEuler(tubeHolder.rotation).add(tubeHolder.position);
            heroTipWorld = [tipVec.x, tipVec.y, tipVec.z];
        }
    }

    // 3. Secondary Massing: Lateral Budding Offshoot Tubes sprouting from top 2 hero chimneys
    const budSpecs = [
        { parentIdx: 0, yFrac: 0.44, yaw: 0.55, tiltOut: 0.68, len: 0.24 * S, rBud: 0.068 * S },
        { parentIdx: 1, yFrac: 0.48, yaw: 2.35, tiltOut: 0.62, len: 0.20 * S, rBud: 0.058 * S }
    ];
    for (const [bi, bd] of budSpecs.entries()) {
        const host = tubeAnchors[bd.parentIdx];
        if (!host) continue;
        const budPivot = makeGroup(`sponge_bud_anchor_${bi + 1}`);
        const anchorR = host.rTube * 0.72;
        budPivot.position.set(Math.sin(bd.yaw) * anchorR, host.height * bd.yFrac, Math.cos(bd.yaw) * anchorR);
        budPivot.rotation.set(0, bd.yaw, 0);
        budPivot.rotateX(bd.tiltOut);
        host.holder.add(budPivot);

        const budGeo = makeLatheProfile(buildSpongeProfile(bd.len, bd.rBud, bd.rBud * 0.90, 3), lodSeg(12, 8));
        const budMesh = makeMesh(`sponge_side_bud_${bi + 1}`, budGeo, bi === 0 ? matSpongeB : matSpongeA);
        budPivot.add(budMesh);
    }

    // 4. Tertiary Reef Storytelling & Hero Asymmetry (Sea Fan, Anemone, Barnacles & Rising Bubbles)
    if (hasReefAccents) {
        // Asymmetric Sea-Fan Coral Arch on the +X / -Z back-right flank
        const fanBase = [0.44 * S, L.baseH * 0.68, -0.24 * S];
        const fanMainPts = [
            fanBase,
            [0.52 * S, L.baseH * 0.95, -0.28 * S],
            [0.62 * S, L.baseH * 1.42, -0.26 * S],
            [0.58 * S, L.baseH * 1.88, -0.20 * S]
        ];
        const fanMain = markNamedPart(makeMesh('reef_seafan_stem', makeTaperedTube(fanMainPts, [0.036 * S, 0.026 * S, 0.018 * S, 0.010 * S], 10, 6), matCoral));
        baseGroup.add(fanMain);

        const fanBranches = [
            [[0.52 * S, L.baseH * 0.98, -0.28 * S], [0.68 * S, L.baseH * 1.24, -0.36 * S], [0.76 * S, L.baseH * 1.54, -0.34 * S]],
            [[0.59 * S, L.baseH * 1.32, -0.27 * S], [0.44 * S, L.baseH * 1.62, -0.36 * S], [0.38 * S, L.baseH * 1.86, -0.34 * S]],
            [[0.61 * S, L.baseH * 1.52, -0.24 * S], [0.74 * S, L.baseH * 1.78, -0.18 * S], [0.78 * S, L.baseH * 1.98, -0.12 * S]]
        ];
        for (const [fi, bPts] of fanBranches.entries()) {
            const bMesh = makeMesh(`reef_seafan_branch_${fi + 1}`, makeTaperedTube(bPts, [0.020 * S, 0.014 * S, 0.008 * S], 8, 6), matCoral);
            baseGroup.add(bMesh);
        }

        // Plump Sea Anemone Cluster on the -X / +Z front-left shelf
        const anemX = -0.44 * S, anemY = L.baseH * 0.62, anemZ = 0.28 * S;
        const anemBase = markNamedPart(makeMesh('reef_anemone_base', makeSmoothBlob(0.115 * S, {
            wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.15, seed: 131
        }), matCoral));
        anemBase.position.set(anemX, anemY, anemZ);
        baseGroup.add(anemBase);

        const tentacleCount = 6;
        for (let ti = 0; ti < tentacleCount; ti++) {
            const ang = (ti / tentacleCount) * Math.PI * 2 + 0.25;
            const c = Math.cos(ang), sn = Math.sin(ang);
            const tLen = (0.14 + (ti % 2) * 0.035) * S;
            const tPts = [
                [anemX + c * 0.04 * S, anemY + 0.02 * S, anemZ + sn * 0.04 * S],
                [anemX + c * 0.095 * S, anemY + tLen * 0.68, anemZ + sn * 0.095 * S],
                [anemX + c * 0.135 * S, anemY + tLen, anemZ + sn * 0.135 * S]
            ];
            const tMesh = makeMesh(`reef_anemone_tentacle_${ti + 1}`, makeTaperedTube(tPts, [0.024 * S, 0.018 * S, 0.013 * S], 7, 6), matRim);
            baseGroup.add(tMesh);

            if (ti % 2 === 0) {
                const bud = makeMesh(`reef_anemone_tip_${ti + 1}`, makeSmoothBlob(0.018 * S, { wSeg: 6, hSeg: 5, amp: 0.04, seed: 150 + ti }), matGlow, false);
                bud.position.set(tPts[2][0], tPts[2][1], tPts[2][2]);
                baseGroup.add(bud);
            }
        }

        // Calcified Barnacle Cluster tucked into front & back rock ledges
        const barnacleSpecs = [
            [0.14 * S, L.baseH * 0.56, 0.46 * S, 0.056 * S, 0.072 * S, 0.16, -0.08],
            [0.24 * S, L.baseH * 0.52, 0.42 * S, 0.044 * S, 0.058 * S, 0.12, -0.18],
            [-0.18 * S, L.baseH * 0.54, -0.44 * S, 0.054 * S, 0.070 * S, -0.16, 0.12],
            [-0.08 * S, L.baseH * 0.52, -0.48 * S, 0.042 * S, 0.054 * S, -0.18, 0.05]
        ];
        for (const [bi, bs] of barnacleSpecs.entries()) {
            const rBarnacle = bs[3];
            const hBarnacle = bs[4];
            const barnGeo = makeLatheProfile([
                [0, 0],
                [rBarnacle * 1.15, 0.005 * S],
                [rBarnacle * 0.86, hBarnacle * 0.65],
                [rBarnacle * 0.68, hBarnacle],
                [rBarnacle * 0.42, hBarnacle * 0.96],
                [rBarnacle * 0.30, hBarnacle * 0.55],
                [0, hBarnacle * 0.52]
            ], 10);
            const barnMesh = makeMesh(`reef_barnacle_${bi + 1}`, barnGeo, matBarnacle);
            barnMesh.position.set(bs[0], bs[1], bs[2]);
            barnMesh.rotation.set(bs[5], bi * 1.2, bs[6]);
            baseGroup.add(barnMesh);
        }

        // Rising Translucent Water Bubbles above the tallest hero osculum
        const bubbleSpecs = [
            [0.01 * S, 0.10 * S, 0.01 * S, 0.042 * S],
            [-0.05 * S, 0.24 * S, 0.04 * S, 0.032 * S],
            [0.04 * S, 0.36 * S, -0.03 * S, 0.022 * S]
        ];
        for (const [bi, bsp] of bubbleSpecs.entries()) {
            const rBubble = bsp[3];
            const bMesh = makeMesh(`reef_bubble_${bi + 1}`, makeSmoothBlob(rBubble, { wSeg: 10, hSeg: 8, amp: 0.02, seed: 200 + bi }), matBubble, false);
            bMesh.position.set(heroTipWorld[0] + bsp[0], heroTipWorld[1] + bsp[1], heroTipWorld[2] + bsp[2]);
            bMesh.userData.allowFloat = true;
            spongeGroup.add(bMesh);
        }
    }

    // 5. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.sandH * 0.5, L.rSand + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.baseH * 0.85, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [heroTipWorld[0], heroTipWorld[1] + 0.05 * S, heroTipWorld[2]], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(baseGroup, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(spongeGroup, { name: 'col_sponge_cluster', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'foliage' });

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
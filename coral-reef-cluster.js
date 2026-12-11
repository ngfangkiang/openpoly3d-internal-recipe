// Asset: coral_reef_cluster | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Vinyl-chibi porous coral reef diorama with staghorn branches, tube corals, sea fans & night bioluminescence.

export const meta = {
    id: 'coral_reef_cluster',
    name: 'Stylized Coral Reef Cluster',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reef_diorama', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['coral', 'reef', 'underwater', 'ocean', 'nature', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunset_reef', options: ['sunset_reef', 'abyssal_biolum', 'lagoon_pastel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        reefSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        branchDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'dense'] },
        hasAnemoneAndPearls: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunset Reef Hero', values: { colorway: 'sunset_reef', accentColor: '', reefSpread: 1.0, branchDensity: 'lush', hasAnemoneAndPearls: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tidal Outcrop', values: { colorway: 'lagoon_pastel', accentColor: '', reefSpread: 0.85, branchDensity: 'sparse', hasAnemoneAndPearls: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Barrier Reef', values: { colorway: 'sunset_reef', accentColor: '', reefSpread: 1.20, branchDensity: 'dense', hasAnemoneAndPearls: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Abyssal Bioluminescence', values: { colorway: 'abyssal_biolum', accentColor: '#00E5FF', reefSpread: 1.05, branchDensity: 'lush', hasAnemoneAndPearls: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Pastel Fan Reef', values: { colorway: 'lagoon_pastel', accentColor: '#FF5CA8', reefSpread: 1.15, branchDensity: 'dense', hasAnemoneAndPearls: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bioluminescent_jellyfish', 'sunken_treasure_chest', 'tropical_clownfish', 'kelp_forest_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeImplicitBlob, makeBeveledExtrude, makeSubdividedSheet, makeCurvedPatch,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunset_reef', 'abyssal_biolum', 'lagoon_pastel'], 'sunset_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const reefSpread = clamp(options.reefSpread, 0.85, 1.20, 1.0);
    const branchDensity = pick(options.branchDensity, ['sparse', 'lush', 'dense'], 'lush');
    const hasAnemoneAndPearls = options.hasAnemoneAndPearls !== undefined ? Boolean(options.hasAnemoneAndPearls) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, reefSpread, branchDensity, hasAnemoneAndPearls, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunset_reef: {
            sand: '#E2C285', rock: '#6D7A85', staghorn: '#F26B5B', tube: '#F2A541',
            fan: '#D94B70', brain: '#48A999', kelp: '#2F8A63', shell: '#E9DCC8',
            anemone: '#B45CE6', star: '#FF7B54', glow: '#00E5FF'
        },
        abyssal_biolum: {
            sand: '#5A6D7E', rock: '#3B4856', staghorn: '#3A7BD5', tube: '#7A5AF8',
            fan: '#E0488E', brain: '#26948B', kelp: '#1D6B68', shell: '#9BB0C1',
            anemone: '#5248E6', star: '#FF4B91', glow: '#00E5FF'
        },
        lagoon_pastel: {
            sand: '#EBD3A2', rock: '#7E8D94', staghorn: '#FF8A80', tube: '#FFD166',
            fan: '#F279B2', brain: '#5EC2B7', kelp: '#4CA66B', shell: '#F4EAE0',
            anemone: '#A678F2', star: '#FF9E6D', glow: '#FF5CA8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunset_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const branchCount = branchDensity === 'sparse' ? 4 : branchDensity === 'dense' ? 8 : 6;
    const tubeCount = branchDensity === 'sparse' ? 3 : branchDensity === 'dense' ? 6 : 4;
    const fanCount = branchDensity === 'sparse' ? 1 : branchDensity === 'dense' ? 3 : 2;

    const L = strictLayout({
        S,
        spread: reefSpread,
        rPlinth: 0.96 * reefSpread * S,
        plinthH: 0.16 * S,
        rockBaseY: 0.12 * S,
        rockH: 0.68 * S,
        stagBaseY: 0.56 * S,
        stagH: 0.88 * S,
        rTrunk: 0.088 * S,
        rMarkerTop: 0.13 * S,
        branchCount,
        tubeCount,
        fanCount
    });

    const matSand = makeMat('mat_reef_sand', 'stone_mineral', { color: pal.sand, roughness: 0.89, metalness: 0.01, microKind: 'stone', weathering: roleProfile.weatheringPreset });
    const matRock = makeMat('mat_reef_rock', 'stone_mineral', { color: pal.rock, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle' });
    const matStaghorn = makeMat('mat_coral_staghorn', 'organic_skin', { color: pal.staghorn, roughness: 0.44, metalness: 0.04, microKind: 'scales' });
    const matTube = makeMat('mat_coral_tube', 'primary_surface', { color: pal.tube, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle' });
    const matFan = makeMat('mat_coral_fan', 'cloth_accent', { color: pal.fan, roughness: 0.56, metalness: 0.03, microKind: 'cloth_fold' });
    const matBrain = makeMat('mat_coral_brain', 'secondary_trim', { color: pal.brain, roughness: 0.52, metalness: 0.04, microKind: 'scales' });
    const matKelp = makeMat('mat_reef_kelp', 'cloth_accent', { color: pal.kelp, roughness: 0.62, metalness: 0.02, side: THREE.DoubleSide });
    const matShell = makeMat('mat_reef_shell', 'secondary_trim', { color: pal.shell, roughness: 0.34, metalness: 0.14 });
    const matAnemone = makeMat('mat_reef_anemone', 'organic_skin', { color: pal.anemone, roughness: 0.42, metalness: 0.05 });
    const matStar = makeMat('mat_reef_starfish', 'organic_skin', { color: pal.star, roughness: 0.46, metalness: 0.04 });
    const matPearl = makeMat('mat_reef_pearl', 'glass_clear', {
        color: '#FFF6E8', roughness: 0.10, metalness: 0.28, clearcoat: 0.85, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matPolypGlow = makeMat('mat_polyp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matPolypGlow, { pulseHz: 0.65, pulseAmpRange: [0.75, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunset_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_coral_staghorn) matByName.mat_coral_staghorn.color.set(p.staghorn);
        if (matByName.mat_coral_tube) matByName.mat_coral_tube.color.set(p.tube);
        if (matByName.mat_coral_fan) matByName.mat_coral_fan.color.set(p.fan);
        if (matByName.mat_coral_brain) matByName.mat_coral_brain.color.set(p.brain);
        if (matByName.mat_reef_kelp) matByName.mat_reef_kelp.color.set(p.kelp);
        if (matByName.mat_reef_shell) matByName.mat_reef_shell.color.set(p.shell);
        if (matByName.mat_reef_anemone) matByName.mat_reef_anemone.color.set(p.anemone);
        if (matByName.mat_reef_starfish) matByName.mat_reef_starfish.color.set(p.star);
        if (matByName.mat_reef_pearl) {
            setDayEmissive(matByName.mat_reef_pearl, g, 0.06);
            setNightEmissive(matByName.mat_reef_pearl, g, 0.55);
        }
        if (matByName.mat_polyp_glow) {
            matByName.mat_polyp_glow.color.set(g);
            setDayEmissive(matByName.mat_polyp_glow, g, 0.18);
            setNightEmissive(matByName.mat_polyp_glow, g, 1.55);
        }
    });

    // 1. Seabed Miniature Diorama Plinth (watertight lathe disc)
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.92, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.96, L.plinthH * 0.85],
        [L.rPlinth * 0.78, L.plinthH],
        [0, L.plinthH * 1.06]
    ];
    const plinthMesh = markNamedPart(makeMesh('coral_seabed_plinth', makeLatheProfile(plinthPts, 24), matSand));
    animGroup.add(plinthMesh);

    // 2. Porous Sea-Eroded Limestone Reef Arch & Mound (makeImplicitBlob)
    const reefRockGeo = makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.26 * L.spread * S, 0.18 * S, -0.06 * S], b: [0.16 * L.spread * S, 0.44 * S, 0.04 * S], r0: 0.34 * S, r1: 0.28 * S },
        { op: 'add', a: [0.14 * L.spread * S, 0.44 * S, 0.04 * S], b: [0.36 * L.spread * S, 0.18 * S, -0.10 * S], r0: 0.25 * S, r1: 0.28 * S },
        { op: 'add', pos: [-0.08 * S, 0.28 * S, -0.18 * S], r: 0.30 * S },
        { op: 'add', pos: [0.02 * S, 0.52 * S, -0.02 * S], r: 0.22 * S },
        { op: 'sub', pos: [0.08 * S, 0.22 * S, 0.12 * S], r: 0.16 * S, k: 0.08 * S },
        { op: 'sub', pos: [-0.24 * S, 0.34 * S, 0.18 * S], r: 0.12 * S, k: 0.06 * S },
        { op: 'sub', pos: [0.22 * S, 0.30 * S, -0.22 * S], r: 0.11 * S, k: 0.06 * S }
    ], { resolution: 18, blend: 0.12 * S, noiseAmp: 0.025 * S, noiseFreq: 3.4, seed: 42 }));
    const reefRockMesh = markNamedPart(makeMesh('coral_reef_rock_main', bakeConvexEdgeHighlight(reefRockGeo, 0.12), matRock));
    reefRockMesh.position.set(0, 0.02 * S, 0);
    animGroup.add(reefRockMesh);

    const canopyNodes = [reefRockMesh];

    // 3. Hero Asymmetric Branching Staghorn Coral Crown
    const stagGroup = markNamedPart(makeMesh(
        'coral_staghorn_trunk',
        makeTaperedTube([
            [-0.04 * S, L.stagBaseY - 0.10 * S, -0.02 * S],
            [-0.01 * S, L.stagBaseY + 0.18 * S, 0.01 * S],
            [0.05 * S, L.stagBaseY + 0.42 * S, -0.03 * S],
            [0.02 * S, L.stagBaseY + L.stagH * 0.82, 0.02 * S]
        ], [L.rTrunk * 1.15, L.rTrunk * 0.88, L.rTrunk * 0.62, L.rTrunk * 0.36], 10, 8),
        matStaghorn
    ));
    animGroup.add(stagGroup);
    canopyNodes.push(stagGroup);

    const branchDefs = [
        { ang: 0.25, hStart: 0.24, len: 0.48, lift: 0.38, r0: 0.062 },
        { ang: 1.55, hStart: 0.30, len: 0.44, lift: 0.42, r0: 0.058 },
        { ang: 2.85, hStart: 0.22, len: 0.50, lift: 0.35, r0: 0.064 },
        { ang: 4.35, hStart: 0.34, len: 0.42, lift: 0.40, r0: 0.055 },
        { ang: 0.90, hStart: 0.46, len: 0.36, lift: 0.34, r0: 0.048 },
        { ang: 3.65, hStart: 0.44, len: 0.38, lift: 0.32, r0: 0.050 },
        { ang: 2.20, hStart: 0.52, len: 0.32, lift: 0.30, r0: 0.044 },
        { ang: 5.25, hStart: 0.28, len: 0.40, lift: 0.28, r0: 0.052 }
    ];
    const polypBudGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08 });
    for (let i = 0; i < L.branchCount; i++) {
        const b = branchDefs[i];
        const ca = Math.cos(b.ang), sa = Math.sin(b.ang);
        const y0 = L.stagBaseY + b.hStart * S;
        const radLen = b.len * L.spread * S;
        const p0 = [ca * 0.03 * S, y0, sa * 0.03 * S];
        const p1 = [ca * radLen * 0.55, y0 + b.lift * 0.45 * S, sa * radLen * 0.55];
        const p2 = [ca * radLen, y0 + b.lift * S, sa * radLen];
        const bGeo = makeTaperedTube([p0, p1, p2], [b.r0 * S, b.r0 * 0.72 * S, b.r0 * 0.42 * S], 8, 7);
        const bMesh = makeMesh(`coral_staghorn_branch_${i + 1}`, bGeo, matStaghorn);
        animGroup.add(bMesh);
        canopyNodes.push(bMesh);

        // Secondary fork on alternating hero branches
        if (i < 4) {
            const fAng = b.ang + (i % 2 === 0 ? 0.42 : -0.42);
            const fLen = radLen * 0.58;
            const fp1 = [p1[0] + Math.cos(fAng) * fLen * 0.55, p1[1] + 0.14 * S, p1[2] + Math.sin(fAng) * fLen * 0.55];
            const fp2 = [p1[0] + Math.cos(fAng) * fLen, p1[1] + 0.28 * S, p1[2] + Math.sin(fAng) * fLen];
            const fMesh = makeMesh(`coral_staghorn_fork_${i + 1}`, makeTaperedTube([p1, fp1, fp2], [b.r0 * 0.62 * S, b.r0 * 0.48 * S, b.r0 * 0.30 * S], 6, 6), matStaghorn);
            animGroup.add(fMesh);
            canopyNodes.push(fMesh);

            const tipBud = makeMesh(`coral_polyp_bud_${i + 1}`, polypBudGeo, matPolypGlow, false);
            tipBud.position.set(fp2[0], fp2[1], fp2[2]);
            animGroup.add(tipBud);
        }
    }

    // 4. Organ-Pipe Tube Coral Cluster (Front-Left Asymmetric Focal)
    const tubeSpecs = [
        { x: 0.34, z: 0.22, h: 0.46, rBase: 0.075, rRim: 0.095, rx: 0.10, rz: -0.14 },
        { x: 0.48, z: 0.12, h: 0.36, rBase: 0.065, rRim: 0.082, rx: 0.06, rz: -0.22 },
        { x: 0.26, z: 0.34, h: 0.32, rBase: 0.058, rRim: 0.074, rx: 0.16, rz: -0.08 },
        { x: 0.44, z: 0.29, h: 0.26, rBase: 0.052, rRim: 0.068, rx: 0.14, rz: -0.18 },
        { x: 0.54, z: -0.02, h: 0.40, rBase: 0.068, rRim: 0.086, rx: -0.06, rz: -0.24 },
        { x: 0.18, z: 0.24, h: 0.28, rBase: 0.054, rRim: 0.070, rx: 0.12, rz: -0.04 }
    ];
    for (let i = 0; i < L.tubeCount; i++) {
        const ts = tubeSpecs[i];
        const th = ts.h * S;
        const rB = ts.rBase * S;
        const rM = ts.rRim * S;
        const tPts = [
            [0, 0],
            [rB, 0],
            [rB * 0.92, th * 0.45],
            [rM, th * 0.92],
            [rM * 0.96, th],
            [rM * 0.66, th],
            [rM * 0.56, th * 0.62],
            [0, th * 0.58]
        ];
        const tMesh = makeMesh(`coral_tube_${i + 1}`, makeLatheProfile(tPts, 14), matTube);
        tMesh.position.set(ts.x * L.spread * S, L.plinthH - 0.02 * S, ts.z * L.spread * S);
        tMesh.rotation.set(ts.rx, rand() * 0.6, ts.rz);
        if (i === 0) markNamedPart(tMesh);
        animGroup.add(tMesh);
        canopyNodes.push(tMesh);
    }

    // 5. Brain Coral Domes (Back-Right & Side)
    const brainGeo = makeSmoothBlob(0.22 * S, { wSeg: 12, hSeg: 10, amp: 0.11, freq: 4.5, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.12, seed: 19 });
    const brainMain = markNamedPart(makeMesh('coral_brain_dome_1', brainGeo, matBrain));
    brainMain.position.set(-0.34 * L.spread * S, L.plinthH + 0.11 * S, -0.26 * L.spread * S);
    brainMain.rotation.set(0.06, 0.4, 0.08);
    animGroup.add(brainMain);
    canopyNodes.push(brainMain);

    if (branchDensity !== 'sparse') {
        const brainSub = makeMesh('coral_brain_dome_2', makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 4.2, scaleX: 1.15, scaleY: 0.76, scaleZ: 1.08, seed: 27 }), matBrain);
        brainSub.position.set(-0.48 * L.spread * S, L.plinthH + 0.07 * S, -0.06 * L.spread * S);
        animGroup.add(brainSub);
        canopyNodes.push(brainSub);
    }

    // 6. Tiered Table / Plate Coral Shelves (Stepped Z/Y clearance >= 0.015*S)
    const plateSpecs = [
        { x: -0.34, y: 0.36, z: 0.18, rx: 0.22, rz: 0.17, rotZ: 0.14 },
        { x: -0.24, y: 0.48, z: 0.22, rx: 0.16, rz: 0.13, rotZ: 0.08 }
    ];
    for (let i = 0; i < plateSpecs.length; i++) {
        const ps = plateSpecs[i];
        const pGeo = makeSmoothBlob(ps.rx * S, { wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.0, scaleX: 1.0, scaleY: 0.22, scaleZ: ps.rz / ps.rx, seed: 71 + i });
        const pMesh = makeMesh(`coral_plate_shelf_${i + 1}`, pGeo, matStaghorn);
        pMesh.position.set(ps.x * L.spread * S, ps.y * S, ps.z * L.spread * S);
        pMesh.rotation.set(0.10, -0.35, ps.rotZ);
        animGroup.add(pMesh);
        canopyNodes.push(pMesh);
    }

    // 7. Sculpted Gorgonian Sea Fans (Back-3/4 & Side-3/4 Silhouette Polish)
    const fanPts = [
        [-0.04 * S, 0],
        [0.04 * S, 0],
        [0.14 * S, 0.14 * S],
        [0.24 * S, 0.30 * S],
        [0.21 * S, 0.48 * S],
        [0.11 * S, 0.56 * S],
        [0.00 * S, 0.52 * S],
        [-0.12 * S, 0.58 * S],
        [-0.22 * S, 0.46 * S],
        [-0.25 * S, 0.28 * S],
        [-0.14 * S, 0.12 * S]
    ];
    const fanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fanPts, 0.032 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const fanPlacements = [
        { x: 0.14, y: 0.32, z: -0.34, ry: -0.35, rx: -0.14, sc: 1.0 },
        { x: -0.44, y: 0.24, z: -0.20, ry: 0.85, rx: -0.10, sc: 0.84 },
        { x: 0.42, y: 0.22, z: -0.26, ry: -0.95, rx: -0.12, sc: 0.78 }
    ];
    for (let i = 0; i < L.fanCount; i++) {
        const fp = fanPlacements[i];
        const fanMesh = makeMesh(`coral_sea_fan_${i + 1}`, fanGeo, matFan);
        fanMesh.position.set(fp.x * L.spread * S, fp.y * S, fp.z * L.spread * S);
        fanMesh.rotation.set(fp.rx, fp.ry, (i % 2 === 0 ? 1 : -1) * 0.08);
        fanMesh.scale.setScalar(fp.sc);
        if (i === 0) markNamedPart(fanMesh);
        animGroup.add(fanMesh);
        canopyNodes.push(fanMesh);
    }
    fanGeo.dispose();

    // 8. Swaying Kelp Ribbon Fronds (Embedded in sand collar)
    const kelpCount = branchDensity === 'sparse' ? 2 : 4;
    const kelpSpecs = [
        { x: -0.56, z: 0.24, h: 0.58, w: 0.11, ry: 0.6 },
        { x: 0.56, z: -0.22, h: 0.52, w: 0.10, ry: -1.1 },
        { x: -0.18, z: -0.52, h: 0.62, w: 0.11, ry: 2.5 },
        { x: 0.22, z: -0.50, h: 0.46, w: 0.09, ry: -2.3 }
    ];
    for (let i = 0; i < kelpCount; i++) {
        const ks = kelpSpecs[i];
        const kGeo = makeSubdividedSheet(ks.w * S, ks.h * S, 0.012 * S, {
            segX: 3, segY: 6, topWidthRatio: 0.22, bottomWidthRatio: 0.95,
            curveZ: 0.11 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: true
        });
        const kMesh = makeMesh(`coral_kelp_${i + 1}`, kGeo, matKelp);
        kMesh.position.set(ks.x * L.spread * S, L.plinthH + ks.h * 0.42 * S, ks.z * L.spread * S);
        kMesh.rotation.set(0.08, ks.ry, (i % 2 === 0 ? 1 : -1) * 0.06);
        animGroup.add(kMesh);
    }

    // 9. Rounded Reef Pebbles (Clamped strictly inside plinth radius)
    const pebbleSpecs = [
        { x: -0.50, z: 0.42, r: 0.10, sx: 1.3, sy: 0.62, sz: 1.1 },
        { x: 0.58, z: 0.34, r: 0.085, sx: 1.2, sy: 0.58, sz: 1.0 },
        { x: 0.04, z: -0.56, r: 0.095, sx: 1.35, sy: 0.60, sz: 1.05 }
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const peb = pebbleSpecs[i];
        const pebGeo = makeFaceted(makeSmoothBlob(peb.r * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: peb.sx, scaleY: peb.sy, scaleZ: peb.sz, seed: 91 + i }));
        const pebMesh = makeMesh(`coral_pebble_${i + 1}`, pebGeo, matRock);
        pebMesh.position.set(peb.x * L.spread * S, L.plinthH + peb.r * 0.30 * S, peb.z * L.spread * S);
        pebMesh.rotation.set(0.05, i * 1.1, -0.04);
        animGroup.add(pebMesh);
    }

    // 10. Sunken Reef Tide-Marker Disc + 512px Maritime Compass Decal
    const markerPts = [
        [0, 0],
        [L.rMarkerTop * 1.12, 0],
        [L.rMarkerTop * 1.06, 0.045 * S],
        [L.rMarkerTop, 0.065 * S],
        [0, 0.065 * S]
    ];
    const markerStone = markNamedPart(makeMesh('reef_marker_stone', makeLatheProfile(markerPts, 20), matRock));
    markerStone.position.set(-0.22 * L.spread * S, L.plinthH - 0.012 * S, 0.54 * L.spread * S);
    animGroup.add(markerStone);

    const compassDecalMat = makeCanvasDecal('mat_reef_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.rock, primaryColor: '#E8D5A8', accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18, clipCircle: true });
    mountSurfaceDecal('reef_marker_decal', markerStone, compassDecalMat, [L.rMarkerTop * 1.76, L.rMarkerTop * 1.76], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 11. Optional Hero Details: Giant Fluted Clam with Pearl, Bioluminescent Anemone & Sea Star
    if (hasAnemoneAndPearls) {
        // Giant Clam Shell + Iridescent Pearl (Front-Right Sand Pocket)
        const clamX = 0.24 * L.spread * S;
        const clamY = L.plinthH + 0.05 * S;
        const clamZ = 0.52 * L.spread * S;
        const shellLower = markNamedPart(makeMesh('reef_clam_lower', makeCurvedPatch(0.28 * S, 0.22 * S, 0.032 * S, 0.18, 0.16, { segX: 8, segY: 6, oval: 0.88 }), matShell));
        shellLower.position.set(clamX, clamY, clamZ);
        shellLower.rotation.set(-Math.PI * 0.44, 0.35, 0);
        const shellUpper = makeMesh('reef_clam_upper', makeCurvedPatch(0.27 * S, 0.21 * S, 0.030 * S, -0.18, -0.16, { segX: 8, segY: 6, oval: 0.88 }), matShell);
        shellUpper.position.set(clamX - 0.03 * S, clamY + 0.11 * S, clamZ - 0.06 * S);
        shellUpper.rotation.set(0.32, 0.35, 0);
        const pearlMesh = markNamedPart(makeMesh('reef_clam_pearl', makeSmoothBlob(0.058 * S, { wSeg: 12, hSeg: 10, amp: 0.01 }), matPearl));
        pearlMesh.position.set(clamX, clamY + 0.055 * S, clamZ + 0.01 * S);
        animGroup.add(shellLower, shellUpper, pearlMesh);

        // Bioluminescent Sea Anemone (Left-Front Ledge)
        const anemX = -0.42 * L.spread * S;
        const anemY = L.plinthH + 0.02 * S;
        const anemZ = 0.28 * L.spread * S;
        const anemBasePts = [
            [0, 0], [0.11 * S, 0], [0.125 * S, 0.06 * S], [0.105 * S, 0.11 * S], [0, 0.10 * S]
        ];
        const anemBase = markNamedPart(makeMesh('reef_anemone_base', makeLatheProfile(anemBasePts, 14), matAnemone));
        anemBase.position.set(anemX, anemY, anemZ);
        animGroup.add(anemBase);

        const tentacleCount = 7;
        for (let t = 0; t < tentacleCount; t++) {
            const ta = (t / tentacleCount) * Math.PI * 2 + 0.25;
            const rIn = 0.045 * S;
            const rOut = 0.135 * S;
            const p0 = [anemX + Math.cos(ta) * rIn, anemY + 0.08 * S, anemZ + Math.sin(ta) * rIn];
            const p1 = [anemX + Math.cos(ta) * (rOut * 0.72), anemY + 0.18 * S, anemZ + Math.sin(ta) * (rOut * 0.72)];
            const p2 = [anemX + Math.cos(ta) * rOut, anemY + 0.24 * S + (t % 2) * 0.03 * S, anemZ + Math.sin(ta) * rOut];
            const tentMesh = makeMesh(`reef_anemone_tentacle_${t + 1}`, makeTaperedTube([p0, p1, p2], [0.026 * S, 0.020 * S, 0.015 * S], 6, 6), matAnemone);
            animGroup.add(tentMesh);
            if (t % 2 === 0) {
                const bud = makeMesh(`reef_anemone_tip_${t + 1}`, polypBudGeo, matPolypGlow, false);
                bud.position.set(p2[0], p2[1], p2[2]);
                bud.scale.setScalar(0.68);
                animGroup.add(bud);
            }
        }

        // Chunky Vinyl Sea Star on Front Rock Shoulder
        const starPts = [];
        for (let k = 0; k < 10; k++) {
            const ang = (k / 10) * Math.PI * 2;
            const rad = (k % 2 === 0 ? 0.115 : 0.052) * S;
            starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        const starMesh = markNamedPart(makeMesh('reef_sea_star', makeBeveledExtrude(starPts, 0.028 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }), matStar));
        starMesh.position.set(-0.18 * L.spread * S, 0.36 * S, 0.21 * L.spread * S);
        starMesh.rotation.set(-0.62, -0.45, 0.22);
        animGroup.add(starMesh);
    }

    polypBudGeo.dispose();

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.02 * S, L.stagBaseY + L.stagH * 0.85, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, reefRockMesh], { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyNodes, { name: 'col_reef_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
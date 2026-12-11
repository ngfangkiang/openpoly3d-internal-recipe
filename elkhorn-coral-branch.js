// Asset: elkhorn_coral_branch | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure (static_diorama) | Stylized vinyl_chibi reef diorama
// Primary: porous limestone plinth + fused elkhorn holdfast + sweeping palmate antler fronds

export const meta = {
    id: 'elkhorn_coral_branch',
    name: 'Elkhorn Coral Branch',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reef_diorama', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['coral', 'elkhorn', 'reef', 'underwater', 'ocean', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_reef', options: ['amber_reef', 'rose_lagoon', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        branchSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        branchTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasReefLife: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Elkhorn Reef', values: { colorway: 'amber_reef', accentColor: '', branchSpread: 1.0, branchTiers: 3, hasReefLife: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Coral Sapling', values: { colorway: 'amber_reef', accentColor: '', branchSpread: 0.8, branchTiers: 2, hasReefLife: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Rose Colony', values: { colorway: 'rose_lagoon', accentColor: '', branchSpread: 1.3, branchTiers: 4, hasReefLife: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Abyssal Biolume Reef', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', branchSpread: 1.1, branchTiers: 3, hasReefLife: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Elkhorn', values: { colorway: 'rose_lagoon', accentColor: '#FF9E2C', branchSpread: 1.2, branchTiers: 4, hasReefLife: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['brain_coral_mound', 'giant_clam_shell', 'sea_anemone_cluster', 'stylized_clownfish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeImplicitBlob, makeSmoothBlob, makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_reef', 'rose_lagoon', 'abyssal_teal'], 'amber_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const branchSpread = clamp(options.branchSpread, 0.8, 1.3, 1.0);
    const branchTiers = clampInt(options.branchTiers, 2, 4, 3);
    const hasReefLife = options.hasReefLife !== undefined ? Boolean(options.hasReefLife) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, branchSpread, branchTiers, hasReefLife, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amber_reef: {
            coral: '#E58A3C', coralDark: '#B85D24', tip: '#FFF0C8',
            rock: '#7B828C', sand: '#E4C78D', sponge: '#C94B68',
            starfish: '#E05A47', kelp: '#2E8B6E', glow: '#FFBE42'
        },
        rose_lagoon: {
            coral: '#E05F76', coralDark: '#AD3B53', tip: '#FFE6EC',
            rock: '#787E8B', sand: '#E8D2A6', sponge: '#E69A3A',
            starfish: '#F2B84B', kelp: '#3B9678', glow: '#FF6B9E'
        },
        abyssal_teal: {
            coral: '#2F9E9B', coralDark: '#1E6E73', tip: '#C8FFF8',
            rock: '#4E5B6B', sand: '#9BA9B8', sponge: '#8B5CF6',
            starfish: '#F59E42', kelp: '#246B7A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 0.56 * S,
        plinthH: 0.26 * S,
        plinthD: 1.04 * S,
        holdfastY: 0.19 * S,
        trunkTopY: 0.44 * S,
        spread: 0.62 * branchSpread * S,
        canopyH: (0.76 + (branchTiers - 2) * 0.16) * S,
        coralTopY: (0.24 + 0.76 + (branchTiers - 2) * 0.16) * S,
        branchTiers,
        hasReefLife: hasReefLife ? 1 : 0
    });

    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: Math.max(0.88, roleProfile.roughnessLadder.primary), metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoMode: 'cool'
    });
    const matSand = makeMat('mat_reef_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.88, metalness: 0.0, microKind: 'stone', aoMode: 'warm'
    });
    const matCoral = makeMat('mat_coral_body', 'organic_skin', {
        color: pal.coral, roughness: 0.52, metalness: 0.04,
        microKind: 'cork', aoMode: 'warm', aoBottom: 0.68, aoTop: 1.06
    });
    const matCoralBase = makeMat('mat_coral_holdfast', 'secondary_trim', {
        color: pal.coralDark, roughness: 0.62, metalness: 0.03,
        microKind: 'cork', aoMode: 'warm', aoBottom: 0.62
    });
    const matTipGlow = makeMat('mat_coral_tip_glow', 'emissive_core', {
        color: pal.tip, roughness: 0.34, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSponge = makeMat('mat_sponge_accent', 'cloth_accent', {
        color: pal.sponge, roughness: 0.66, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matStarfish = makeMat('mat_starfish_body', 'organic_skin', {
        color: pal.starfish, roughness: 0.48, metalness: 0.04, microKind: 'cork'
    });
    const matKelp = makeMat('mat_kelp_frond', 'primary_surface', {
        color: pal.kelp, roughness: 0.42, metalness: 0.05, microKind: 'rubber'
    });
    const matPearl = makeMat('mat_reef_pearl', 'glass_clear', {
        color: '#FFF6E8', roughness: 0.12, metalness: 0.14, hdrClearcoat: 0.9,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
        if (matByName.mat_coral_body) matByName.mat_coral_body.color.set(p.coral);
        if (matByName.mat_coral_holdfast) matByName.mat_coral_holdfast.color.set(p.coralDark);
        if (matByName.mat_sponge_accent) matByName.mat_sponge_accent.color.set(p.sponge);
        if (matByName.mat_starfish_body) matByName.mat_starfish_body.color.set(p.starfish);
        if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.kelp);
        if (matByName.mat_coral_tip_glow) {
            matByName.mat_coral_tip_glow.color.set(p.tip);
            setDayEmissive(matByName.mat_coral_tip_glow, g, 0.08);
            setNightEmissive(matByName.mat_coral_tip_glow, g, 1.35);
        }
        if (matByName.mat_reef_pearl) {
            setDayEmissive(matByName.mat_reef_pearl, g, 0.05);
            setNightEmissive(matByName.mat_reef_pearl, g, 0.85);
        }
    });

    const plinthGroup = makeGroup('reef_plinth_group');
    const coralGroup = makeGroup('elkhorn_canopy_group');
    animGroup.add(plinthGroup, coralGroup);

    const rockGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.13 * S, 0], rx: 0.50 * S, ry: 0.15 * S, rz: 0.46 * S },
        { op: 'add', pos: [0.24 * S, 0.11 * S, 0.14 * S], rx: 0.28 * S, ry: 0.12 * S, rz: 0.26 * S },
        { op: 'add', pos: [-0.26 * S, 0.14 * S, -0.08 * S], rx: 0.30 * S, ry: 0.15 * S, rz: 0.28 * S },
        { op: 'add', pos: [-0.08 * S, 0.10 * S, 0.26 * S], rx: 0.25 * S, ry: 0.10 * S, rz: 0.22 * S },
        { op: 'add', pos: [0.16 * S, 0.12 * S, -0.22 * S], rx: 0.25 * S, ry: 0.13 * S, rz: 0.23 * S },
        { op: 'sub', pos: [0.30 * S, 0.08 * S, 0.26 * S], r: 0.10 * S },
        { op: 'sub', pos: [-0.30 * S, 0.10 * S, -0.22 * S], r: 0.11 * S },
        { op: 'sub', pos: [0.02 * S, 0.07 * S, -0.34 * S], r: 0.09 * S }
    ], { resolution: 22, blend: 0.09 * S, noiseAmp: 0.022 * S, noiseFreq: 4.5, creaseAO: 0.32, seed: 101 });
    rockGeo.computeBoundingBox();
    const rockLiftY = rockGeo.boundingBox ? Math.max(0, -rockGeo.boundingBox.min.y) : 0;
    const reefPlinth = markNamedPart(makeMesh('reef_limestone_plinth', rockGeo, matRock));
    reefPlinth.position.set(0, rockLiftY, 0);
    plinthGroup.add(reefPlinth);

    const sandBed = markNamedPart(makeMesh('reef_sand_pocket', makeSmoothBlob(0.32 * S, {
        wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.35, scaleY: 0.26, scaleZ: 1.15, seed: 17
    }), matSand));
    sandBed.position.set(0.08 * S, 0.085 * S, 0.22 * S);
    plinthGroup.add(sandBed);

    const pebbleCoords = [
        [0.34 * S, 0.065 * S, 0.04 * S, 0.095 * S, 1.2, 0.65, 0.9],
        [-0.35 * S, 0.075 * S, 0.12 * S, 0.085 * S, 1.0, 0.72, 1.15],
        [-0.12 * S, 0.068 * S, -0.34 * S, 0.09 * S, 1.25, 0.62, 0.85],
        [0.24 * S, 0.072 * S, -0.26 * S, 0.078 * S, 0.95, 0.78, 1.1]
    ];
    for (const [idx, [px, py, pz, pr, sx, sy, sz]] of pebbleCoords.entries()) {
        const pebble = makeMesh(`reef_pebble_${idx + 1}`, makeSmoothBlob(pr, {
            wSeg: 8, hSeg: 6, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + idx * 7
        }), idx % 2 === 0 ? matRock : matSand);
        pebble.position.set(px, py, pz);
        pebble.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        plinthGroup.add(pebble);
    }

    const holdfastGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.holdfastY, 0], rx: 0.22 * S, ry: 0.11 * S, rz: 0.20 * S },
        { op: 'add', a: [0, L.holdfastY, 0], b: [0.05 * S, L.trunkTopY, 0.03 * S], r0: 0.135 * S, r1: 0.095 * S },
        { op: 'add', a: [-0.02 * S, L.holdfastY + 0.03 * S, -0.02 * S], b: [-0.09 * S, L.trunkTopY - 0.04 * S, -0.05 * S], r0: 0.115 * S, r1: 0.082 * S },
        { op: 'add', a: [0.02 * S, L.holdfastY + 0.02 * S, 0.03 * S], b: [0.11 * S, L.trunkTopY - 0.07 * S, 0.06 * S], r0: 0.10 * S, r1: 0.072 * S }
    ], { resolution: 20, blend: 0.065 * S, noiseAmp: 0.014 * S, noiseFreq: 6.0, creaseAO: 0.28, seed: 203 });
    const coralHoldfast = markNamedPart(makeMesh('elkhorn_holdfast_trunk', holdfastGeo, matCoralBase));
    coralGroup.add(coralHoldfast);

    const frondConfigs = [
        { tier: 1, azDeg: 28, len: 0.62, rise: 0.34, startY: 0.30, width: 0.095, forks: 2 },
        { tier: 1, azDeg: 148, len: 0.58, rise: 0.32, startY: 0.31, width: 0.090, forks: 2 },
        { tier: 1, azDeg: 262, len: 0.60, rise: 0.30, startY: 0.29, width: 0.092, forks: 2 },
        { tier: 2, azDeg: 84, len: 0.68, rise: 0.52, startY: 0.36, width: 0.105, forks: 2 },
        { tier: 2, azDeg: 206, len: 0.66, rise: 0.50, startY: 0.37, width: 0.100, forks: 2 },
        { tier: 2, azDeg: 326, len: 0.64, rise: 0.48, startY: 0.35, width: 0.098, forks: 2 },
        { tier: 3, azDeg: 52, len: 0.60, rise: 0.72, startY: 0.40, width: 0.096, forks: 2 },
        { tier: 3, azDeg: 232, len: 0.56, rise: 0.68, startY: 0.41, width: 0.092, forks: 2 },
        { tier: 4, azDeg: 118, len: 0.74, rise: 0.60, startY: 0.34, width: 0.098, forks: 2 },
        { tier: 4, azDeg: 294, len: 0.72, rise: 0.58, startY: 0.35, width: 0.096, forks: 2 }
    ];

    const tipBlobGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.22, scaleY: 0.68, scaleZ: 1.05, seed: 55 });
    const budGeo = makeSmoothBlob(0.024 * S, { wSeg: 6, hSeg: 5, amp: 0.14, scaleX: 1.1, scaleY: 1.2, scaleZ: 1.1, seed: 77 });
    let frondIndex = 0;

    for (const fc of frondConfigs) {
        if (fc.tier > L.branchTiers) continue;
        frondIndex++;
        const az = (fc.azDeg + (rand() - 0.5) * 10) * Math.PI / 180;
        const dx = Math.sin(az);
        const dz = Math.cos(az);
        const reach = fc.len * branchSpread * S;
        const rise = fc.rise * S;
        const y0 = fc.startY * S;

        const p0 = [dx * 0.03 * S, y0, dz * 0.03 * S];
        const p1 = [dx * reach * 0.34, y0 + rise * 0.42, dz * reach * 0.34];
        const p2 = [dx * reach * 0.72, y0 + rise * 0.78, dz * reach * 0.72];
        const p3 = [dx * reach, y0 + rise, dz * reach];

        const wBase = fc.width * S;
        const frondGeo = makeTaperedTube([p0, p1, p2, p3], [
            wBase * 0.74, wBase * 1.02, wBase * 1.18, wBase * 0.66
        ], 10, 10, { profile: 'ribbon', aspect: 0.38, normalHint: [0, 1, 0], capEnds: true });
        const frondMesh = markNamedPart(makeMesh(`elkhorn_frond_${frondIndex}`, frondGeo, matCoral));
        coralGroup.add(frondMesh);

        const mainTip = makeMesh(`elkhorn_tip_main_${frondIndex}`, tipBlobGeo, matTipGlow);
        mainTip.position.set(
            p3[0] - dx * 0.018 * S,
            p3[1] - 0.012 * S,
            p3[2] - dz * 0.018 * S
        );
        mainTip.rotation.y = az;
        coralGroup.add(mainTip);

        const bud = makeMesh(`elkhorn_polyp_bud_${frondIndex}`, budGeo, matTipGlow);
        bud.position.set(p2[0], p2[1] + wBase * 0.30, p2[2]);
        coralGroup.add(bud);

        for (let fi = 0; fi < fc.forks; fi++) {
            const sideSign = fi === 0 ? 1 : -1;
            const forkAz = az + sideSign * (0.44 + rand() * 0.14);
            const fdx = Math.sin(forkAz);
            const fdz = Math.cos(forkAz);
            const tStart = fi === 0 ? p1 : p2;
            const forkLen = (0.24 + rand() * 0.06) * branchSpread * S;
            const forkRise = (0.16 + rand() * 0.06) * S;

            const fp0 = [tStart[0] - fdx * 0.02 * S, tStart[1] - 0.01 * S, tStart[2] - fdz * 0.02 * S];
            const fp1 = [tStart[0] + fdx * forkLen * 0.52, tStart[1] + forkRise * 0.58, tStart[2] + fdz * forkLen * 0.52];
            const fp2 = [tStart[0] + fdx * forkLen, tStart[1] + forkRise, tStart[2] + fdz * forkLen];

            const tineGeo = makeTaperedTube([fp0, fp1, fp2], [
                wBase * 0.58, wBase * 0.66, wBase * 0.42
            ], 7, 8, { profile: 'ribbon', aspect: 0.44, normalHint: [0, 1, 0], capEnds: true });
            const tineMesh = makeMesh(`elkhorn_tine_${frondIndex}_${fi + 1}`, tineGeo, matCoral);
            coralGroup.add(tineMesh);

            const forkTip = makeMesh(`elkhorn_tip_tine_${frondIndex}_${fi + 1}`, tipBlobGeo, matTipGlow);
            forkTip.position.set(fp2[0] - fdx * 0.014 * S, fp2[1] - 0.010 * S, fp2[2] - fdz * 0.014 * S);
            forkTip.scale.setScalar(0.76);
            forkTip.rotation.y = forkAz;
            coralGroup.add(forkTip);
        }
    }
    tipBlobGeo.dispose();
    budGeo.dispose();

    if (hasReefLife) {
        const spongeSpecs = [
            { x: -0.25 * S, y: 0.17 * S, z: 0.17 * S, h: 0.24 * S, rBase: 0.048 * S, rTop: 0.064 * S, tiltX: 0.16, tiltZ: 0.14 },
            { x: -0.18 * S, y: 0.18 * S, z: 0.23 * S, h: 0.17 * S, rBase: 0.040 * S, rTop: 0.052 * S, tiltX: 0.22, tiltZ: -0.08 },
            { x: -0.31 * S, y: 0.16 * S, z: 0.11 * S, h: 0.15 * S, rBase: 0.038 * S, rTop: 0.048 * S, tiltX: -0.10, tiltZ: 0.24 }
        ];
        for (const [si, sp] of spongeSpecs.entries()) {
            const spongeGeo = makeLatheProfile([
                [0, 0],
                [sp.rBase, 0],
                [sp.rBase * 1.08, sp.h * 0.42],
                [sp.rTop, sp.h * 0.88],
                [sp.rTop * 0.92, sp.h],
                [sp.rTop * 0.60, sp.h],
                [sp.rTop * 0.48, sp.h * 0.72],
                [0, sp.h * 0.68]
            ], 12);
            const spongeMesh = markNamedPart(makeMesh(`reef_tube_sponge_${si + 1}`, spongeGeo, matSponge));
            spongeMesh.position.set(sp.x, sp.y, sp.z);
            spongeMesh.rotation.set(sp.tiltX, si * 1.1, sp.tiltZ);
            plinthGroup.add(spongeMesh);
        }

        const starPts = [];
        const rStarOut = 0.115 * S;
        const rStarIn = 0.046 * S;
        for (let k = 0; k < 10; k++) {
            const ang = (k / 10) * Math.PI * 2;
            const rCur = k % 2 === 0 ? rStarOut : rStarIn;
            starPts.push([Math.cos(ang) * rCur, Math.sin(ang) * rCur]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.026 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 });
        const starfish = markNamedPart(makeMesh('reef_starfish', starGeo, matStarfish));
        starfish.position.set(0.27 * S, 0.175 * S, 0.18 * S);
        starfish.rotation.set(0.24, 0.55, -0.28);
        plinthGroup.add(starfish);

        const pearlOrb = markNamedPart(makeMesh('reef_anemone_pearl', makeSmoothBlob(0.048 * S, {
            wSeg: 12, hSeg: 10, amp: 0.02, seed: 91
        }), matPearl));
        pearlOrb.position.set(0.21 * S, 0.21 * S, -0.19 * S);
        plinthGroup.add(pearlOrb);

        for (let ti = 0; ti < 6; ti++) {
            const ang = (ti / 6) * Math.PI * 2 + 0.3;
            const tx = Math.cos(ang);
            const tz = Math.sin(ang);
            const tentGeo = makeTaperedTube([
                [0.21 * S + tx * 0.04 * S, 0.16 * S, -0.19 * S + tz * 0.04 * S],
                [0.21 * S + tx * 0.085 * S, 0.24 * S, -0.19 * S + tz * 0.085 * S],
                [0.21 * S + tx * 0.105 * S, 0.31 * S, -0.19 * S + tz * 0.105 * S]
            ], [0.022 * S, 0.018 * S, 0.012 * S], 6, 7, { capEnds: true });
            plinthGroup.add(makeMesh(`reef_anemone_tentacle_${ti + 1}`, tentGeo, matSponge));
        }

        const kelpSpecs = [
            { x: -0.22 * S, z: -0.21 * S, h: 0.44 * S, swayX: -0.10 * S, swayZ: -0.06 * S },
            { x: -0.14 * S, z: -0.26 * S, h: 0.34 * S, swayX: -0.04 * S, swayZ: -0.11 * S }
        ];
        for (const [ki, ks] of kelpSpecs.entries()) {
            const kelpGeo = makeTaperedTube([
                [ks.x, 0.15 * S, ks.z],
                [ks.x + ks.swayX * 0.45, 0.15 * S + ks.h * 0.38, ks.z + ks.swayZ * 0.45],
                [ks.x - ks.swayX * 0.25, 0.15 * S + ks.h * 0.72, ks.z + ks.swayZ * 0.85],
                [ks.x + ks.swayX, 0.15 * S + ks.h, ks.z + ks.swayZ]
            ], [0.026 * S, 0.048 * S, 0.042 * S, 0.014 * S], 9, 8, {
                profile: 'ribbon', aspect: 0.22, normalHint: [0, 0, 1], capEnds: true
            });
            plinthGroup.add(makeMesh(`reef_kelp_frond_${ki + 1}`, kelpGeo, matKelp));
        }
    }

    addSocket('tile_center', animGroup, [0, L.coralTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.42, L.plinthD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(plinthGroup, { name: 'col_reef_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(coralGroup, { name: 'col_elkhorn_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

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
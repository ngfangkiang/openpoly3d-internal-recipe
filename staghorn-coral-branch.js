// Asset: staghorn_coral_branch | Pack: underwater | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'staghorn_coral_branch',
    name: 'Staghorn Coral Branch',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_reef', 'bioluminescent_night', 'ground_scatter'],
    sceneTags: ['coral', 'staghorn', 'reef', 'underwater', 'ocean', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunset_reef', options: ['sunset_reef', 'amethyst_abyss', 'golden_atoll'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        branchHeight: { type: 'number', group: 'proportion', default: 0.95, min: 0.65, max: 1.25, step: 0.05 },
        branchDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        hasReefCompanions: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunset Staghorn Reef', values: { colorway: 'sunset_reef', accentColor: '', branchHeight: 0.95, branchDensity: 'lush', hasReefCompanions: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Golden Sprout', values: { colorway: 'golden_atoll', accentColor: '', branchHeight: 0.65, branchDensity: 'sparse', hasReefCompanions: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Antler Colony', values: { colorway: 'sunset_reef', accentColor: '', branchHeight: 1.25, branchDensity: 'overgrown', hasReefCompanions: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Abyss', values: { colorway: 'amethyst_abyss', accentColor: '#00E5FF', branchHeight: 1.05, branchDensity: 'lush', hasReefCompanions: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amethyst Bare Thicket', values: { colorway: 'amethyst_abyss', accentColor: '#FF3B6B', branchHeight: 0.8, branchDensity: 'overgrown', hasReefCompanions: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['brain_coral_dome', 'giant_clam_pearl', 'sea_anemone_cluster', 'sunken_amphora_ruin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeTaperedTube, makeSmoothBlob, makeLatheProfile, makeRoundedBox,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunset_reef', 'amethyst_abyss', 'golden_atoll'], 'sunset_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const branchHeight = clamp(options.branchHeight, 0.65, 1.25, 0.95);
    const branchDensity = pick(options.branchDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const hasReefCompanions = options.hasReefCompanions !== undefined ? Boolean(options.hasReefCompanions) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, branchHeight, branchDensity, hasReefCompanions, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunset_reef: {
            coral: '#EE6B5B', coralSub: '#F5957E', rock: '#6E7782', sand: '#DEC28E',
            anemone: '#E25388', kelp: '#2D8A68', shell: '#F7E7CE', glow: '#FFF0C2'
        },
        amethyst_abyss: {
            coral: '#9A58C7', coralSub: '#C184E6', rock: '#555E70', sand: '#9FAAB8',
            anemone: '#47A8D6', kelp: '#297A73', shell: '#DCE8F5', glow: '#00E5FF'
        },
        golden_atoll: {
            coral: '#E59B38', coralSub: '#F2C166', rock: '#7A7E78', sand: '#E6CC96',
            anemone: '#E0624C', kelp: '#4A9652', shell: '#FFF4DE', glow: '#FFE37A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunset_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const densityTier = branchDensity === 'sparse' ? 1 : (branchDensity === 'overgrown' ? 3 : 2);
    const L = strictLayout({
        S,
        densityTier,
        sandW: 1.06 * S,
        sandH: 0.08 * S,
        sandD: 0.96 * S,
        rockBaseY: 0.16 * S,
        rockW: 0.86 * S,
        rockH: 0.28 * S,
        rockD: 0.78 * S,
        trunkBaseY: 0.20 * S,
        coralH: branchHeight * S,
        rTrunkBase: 0.088 * S,
        rLimbBase: 0.056 * S,
        rSubBase: 0.036 * S,
        rTipCap: 0.024 * S
    });

    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSand = makeMat('mat_seabed_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone'
    });
    const matCoral = makeMat('mat_coral_main', 'organic_skin', {
        color: pal.coral, roughness: 0.60, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.62, aoTop: 1.06
    });
    const matCoralSub = makeMat('mat_coral_secondary', 'secondary_trim', {
        color: pal.coralSub, roughness: 0.48, metalness: 0.03,
        microKind: 'scales', aoMode: 'warm'
    });
    const matAnemone = makeMat('mat_anemone_body', 'cloth_accent', {
        color: pal.anemone, roughness: 0.42, metalness: 0.03
    });
    const matKelp = makeMat('mat_kelp_frond', 'cloth_accent', {
        color: pal.kelp, roughness: 0.36, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matShell = makeMat('mat_shell_nacre', 'primary_surface', {
        color: pal.shell, roughness: 0.16, metalness: 0.12
    });
    const matGlow = makeMat('mat_polyp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.42 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.42, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunset_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_seabed_sand) matByName.mat_seabed_sand.color.set(p.sand);
        if (matByName.mat_coral_main) matByName.mat_coral_main.color.set(p.coral);
        if (matByName.mat_coral_secondary) matByName.mat_coral_secondary.color.set(p.coralSub);
        if (matByName.mat_anemone_body) matByName.mat_anemone_body.color.set(p.anemone);
        if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.kelp);
        if (matByName.mat_shell_nacre) matByName.mat_shell_nacre.color.set(p.shell);
        if (matByName.mat_polyp_glow) {
            matByName.mat_polyp_glow.color.set(g);
            setDayEmissive(matByName.mat_polyp_glow, g, 0.18);
            setNightEmissive(matByName.mat_polyp_glow, g, 1.42);
        }
    });

    const baseGroup = [];
    const canopyGroup = [];

    // 1. Seabed Sand Cushion & Porous Sea-Eroded Limestone Reef Base
    const sandPlinth = markNamedPart(makeMesh(
        'seabed_sand_plinth',
        makeRoundedBox(L.sandW, L.sandH, L.sandD, 0.036 * S, 2, 2.5, 0.90),
        matSand
    ));
    sandPlinth.position.set(0, L.sandH * 0.5, 0);
    animGroup.add(sandPlinth);
    baseGroup.push(sandPlinth);

    const rockGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.16 * S, 0], rx: 0.36 * S, ry: 0.15 * S, rz: 0.33 * S },
        { op: 'add', pos: [-0.22 * S, 0.14 * S, 0.12 * S], rx: 0.22 * S, ry: 0.12 * S, rz: 0.20 * S },
        { op: 'add', pos: [0.24 * S, 0.15 * S, -0.10 * S], rx: 0.23 * S, ry: 0.13 * S, rz: 0.21 * S },
        { op: 'add', pos: [0.06 * S, 0.20 * S, -0.18 * S], rx: 0.20 * S, ry: 0.14 * S, rz: 0.18 * S },
        { op: 'add', pos: [-0.14 * S, 0.12 * S, -0.20 * S], rx: 0.18 * S, ry: 0.10 * S, rz: 0.17 * S },
        { op: 'sub', pos: [0.16 * S, 0.21 * S, 0.18 * S], r: 0.10 * S },
        { op: 'sub', pos: [-0.28 * S, 0.20 * S, -0.04 * S], r: 0.09 * S },
        { op: 'sub', pos: [0.02 * S, 0.17 * S, -0.34 * S], r: 0.095 * S }
    ], { resolution: 20, blend: 0.08 * S, noiseAmp: 0.024 * S, noiseFreq: 4.5, creaseAO: 0.32 });
    const reefRock = markNamedPart(makeMesh('reef_limestone_base', rockGeo, matRock));
    animGroup.add(reefRock);
    baseGroup.push(reefRock);

    const holdfastGeo = makeSmoothBlob(0.145 * S, { wSeg: 12, hSeg: 10, amp: 0.14, scaleX: 1.38, scaleY: 0.72, scaleZ: 1.28 });
    const holdfast = markNamedPart(makeMesh('coral_holdfast_crust', holdfastGeo, matCoralSub));
    holdfast.position.set(0, L.trunkBaseY + 0.05 * S, 0);
    animGroup.add(holdfast);
    baseGroup.push(holdfast);

    const pebbleGeo = makeSmoothBlob(0.068 * S, { wSeg: 9, hSeg: 7, amp: 0.10, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05 });
    for (const [pi, px, pz, pScale, pRot] of [
        [1, -0.36 * S, 0.28 * S, 1.05, 0.4],
        [2, 0.34 * S, 0.26 * S, 0.88, -0.7],
        [3, -0.32 * S, -0.28 * S, 0.92, 1.1],
        [4, 0.38 * S, -0.22 * S, 0.78, -0.3]
    ]) {
        const peb = makeMesh(`seabed_pebble_${pi}`, pebbleGeo, matRock);
        peb.position.set(px, L.sandH + 0.015 * S, pz);
        peb.scale.setScalar(pScale);
        peb.rotation.set((rand() - 0.5) * 0.12, pRot, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
        baseGroup.push(peb);
    }
    pebbleGeo.dispose();

    // 2. Primary Staghorn Antler Branches, Bifurcating Tines & Glowing Axial Tips
    const tipGeo = makeSmoothBlob(L.rTipCap, { wSeg: 9, hSeg: 7, amp: 0.08, scaleX: 0.95, scaleY: 1.32, scaleZ: 0.95 });
    const polypCupGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0.002 * S], [0.021 * S, 0.014 * S],
        [0.015 * S, 0.025 * S], [0.008 * S, 0.027 * S], [0, 0.022 * S]
    ], 8);

    const addCoralTip = (name, pos, dirVec, rScale = 1.0) => {
        const tip = makeMesh(name, tipGeo, matGlow);
        tip.position.set(pos[0], pos[1], pos[2]);
        tip.scale.setScalar(rScale);
        const q = new THREE.Quaternion().setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            new THREE.Vector3(dirVec[0], dirVec[1], dirVec[2]).normalize()
        );
        tip.quaternion.copy(q);
        animGroup.add(tip);
        canopyGroup.push(tip);
    };

    const primarySpecs = [
        {
            name: 'coral_antler_center',
            pts: [[0, L.trunkBaseY, 0], [0.03 * S, L.trunkBaseY + L.coralH * 0.36, 0.02 * S], [-0.04 * S, L.trunkBaseY + L.coralH * 0.72, -0.03 * S], [0.02 * S, L.trunkBaseY + L.coralH * 1.00, 0.02 * S]],
            radii: [L.rTrunkBase, L.rLimbBase * 1.08, L.rLimbBase * 0.76, L.rTipCap * 0.92],
            forks: [
                { from: [0.02 * S, L.trunkBaseY + L.coralH * 0.42, 0.01 * S], mid: [0.16 * S, L.trunkBaseY + L.coralH * 0.66, 0.12 * S], end: [0.22 * S, L.trunkBaseY + L.coralH * 0.92, 0.16 * S], minTier: 1 },
                { from: [-0.02 * S, L.trunkBaseY + L.coralH * 0.62, -0.02 * S], mid: [-0.15 * S, L.trunkBaseY + L.coralH * 0.80, 0.08 * S], end: [-0.20 * S, L.trunkBaseY + L.coralH * 0.98, 0.14 * S], minTier: 2 }
            ]
        },
        {
            name: 'coral_antler_front_l',
            pts: [[-0.04 * S, L.trunkBaseY + 0.02 * S, 0.03 * S], [-0.18 * S, L.trunkBaseY + L.coralH * 0.32, 0.16 * S], [-0.30 * S, L.trunkBaseY + L.coralH * 0.62, 0.22 * S], [-0.33 * S, L.trunkBaseY + L.coralH * 0.86, 0.20 * S]],
            radii: [L.rLimbBase * 1.15, L.rLimbBase * 0.92, L.rSubBase * 1.02, L.rTipCap * 0.88],
            forks: [
                { from: [-0.20 * S, L.trunkBaseY + L.coralH * 0.36, 0.17 * S], mid: [-0.12 * S, L.trunkBaseY + L.coralH * 0.56, 0.28 * S], end: [-0.08 * S, L.trunkBaseY + L.coralH * 0.76, 0.32 * S], minTier: 1 },
                { from: [-0.28 * S, L.trunkBaseY + L.coralH * 0.56, 0.21 * S], mid: [-0.40 * S, L.trunkBaseY + L.coralH * 0.68, 0.12 * S], end: [-0.45 * S, L.trunkBaseY + L.coralH * 0.82, 0.06 * S], minTier: 2 }
            ]
        },
        {
            name: 'coral_antler_front_r',
            pts: [[0.05 * S, L.trunkBaseY + 0.02 * S, 0.02 * S], [0.20 * S, L.trunkBaseY + L.coralH * 0.30, 0.14 * S], [0.33 * S, L.trunkBaseY + L.coralH * 0.58, 0.18 * S], [0.38 * S, L.trunkBaseY + L.coralH * 0.80, 0.14 * S]],
            radii: [L.rLimbBase * 1.10, L.rLimbBase * 0.88, L.rSubBase * 0.98, L.rTipCap * 0.86],
            forks: [
                { from: [0.22 * S, L.trunkBaseY + L.coralH * 0.34, 0.15 * S], mid: [0.34 * S, L.trunkBaseY + L.coralH * 0.48, 0.26 * S], end: [0.38 * S, L.trunkBaseY + L.coralH * 0.68, 0.30 * S], minTier: 1 },
                { from: [0.31 * S, L.trunkBaseY + L.coralH * 0.54, 0.17 * S], mid: [0.24 * S, L.trunkBaseY + L.coralH * 0.72, 0.06 * S], end: [0.22 * S, L.trunkBaseY + L.coralH * 0.88, 0.01 * S], minTier: 3 }
            ]
        },
        {
            name: 'coral_antler_back_l',
            pts: [[-0.03 * S, L.trunkBaseY + 0.03 * S, -0.05 * S], [-0.16 * S, L.trunkBaseY + L.coralH * 0.34, -0.18 * S], [-0.26 * S, L.trunkBaseY + L.coralH * 0.64, -0.25 * S], [-0.24 * S, L.trunkBaseY + L.coralH * 0.88, -0.28 * S]],
            radii: [L.rLimbBase * 1.05, L.rLimbBase * 0.85, L.rSubBase * 0.95, L.rTipCap * 0.85],
            forks: [
                { from: [-0.17 * S, L.trunkBaseY + L.coralH * 0.38, -0.19 * S], mid: [-0.30 * S, L.trunkBaseY + L.coralH * 0.56, -0.14 * S], end: [-0.36 * S, L.trunkBaseY + L.coralH * 0.74, -0.08 * S], minTier: 2 },
                { from: [-0.25 * S, L.trunkBaseY + L.coralH * 0.60, -0.24 * S], mid: [-0.14 * S, L.trunkBaseY + L.coralH * 0.78, -0.32 * S], end: [-0.08 * S, L.trunkBaseY + L.coralH * 0.92, -0.34 * S], minTier: 3 }
            ]
        },
        {
            name: 'coral_antler_back_r',
            pts: [[0.04 * S, L.trunkBaseY + 0.03 * S, -0.04 * S], [0.18 * S, L.trunkBaseY + L.coralH * 0.32, -0.16 * S], [0.28 * S, L.trunkBaseY + L.coralH * 0.60, -0.22 * S], [0.32 * S, L.trunkBaseY + L.coralH * 0.84, -0.20 * S]],
            radii: [L.rLimbBase * 1.06, L.rLimbBase * 0.86, L.rSubBase * 0.96, L.rTipCap * 0.84],
            forks: [
                { from: [0.19 * S, L.trunkBaseY + L.coralH * 0.36, -0.16 * S], mid: [0.08 * S, L.trunkBaseY + L.coralH * 0.56, -0.28 * S], end: [0.04 * S, L.trunkBaseY + L.coralH * 0.76, -0.32 * S], minTier: 1 },
                { from: [0.26 * S, L.trunkBaseY + L.coralH * 0.56, -0.21 * S], mid: [0.40 * S, L.trunkBaseY + L.coralH * 0.68, -0.14 * S], end: [0.44 * S, L.trunkBaseY + L.coralH * 0.82, -0.08 * S], minTier: 3 }
            ]
        }
    ];

    let maxCoralTopY = L.trunkBaseY + L.coralH;
    primarySpecs.forEach((spec, idx) => {
        const limbMesh = markNamedPart(makeMesh(
            spec.name,
            makeTaperedTube(spec.pts, spec.radii, 12, 10, { capEnds: true }),
            idx % 2 === 0 ? matCoral : matCoralSub
        ));
        animGroup.add(limbMesh);
        canopyGroup.push(limbMesh);

        const lastPt = spec.pts[spec.pts.length - 1];
        const prevPt = spec.pts[spec.pts.length - 2];
        if (lastPt[1] > maxCoralTopY) maxCoralTopY = lastPt[1];
        addCoralTip(`${spec.name}_tip`, lastPt, [lastPt[0] - prevPt[0], lastPt[1] - prevPt[1], lastPt[2] - prevPt[2]], 1.0);

        // Radial corallite polyp cups along mid-limb
        const cupPt = spec.pts[1];
        const cup = makeMesh(`${spec.name}_corallite`, polypCupGeo, matCoralSub);
        cup.position.set(cupPt[0] + (idx % 2 === 0 ? 0.032 : -0.032) * S, cupPt[1] + 0.02 * S, cupPt[2] + 0.02 * S);
        cup.rotation.set(0.45 * (idx % 2 === 0 ? 1 : -1), idx * 1.1, 0.35);
        animGroup.add(cup);
        canopyGroup.push(cup);

        spec.forks.forEach((fk, fi) => {
            if (L.densityTier < fk.minTier) return;
            const forkMesh = makeMesh(
                `${spec.name}_tine_${fi + 1}`,
                makeTaperedTube([fk.from, fk.mid, fk.end], [L.rSubBase * 1.05, L.rSubBase * 0.82, L.rTipCap * 0.82], 9, 8, { capEnds: true }),
                fi % 2 === 0 ? matCoralSub : matCoral
            );
            animGroup.add(forkMesh);
            canopyGroup.push(forkMesh);
            addCoralTip(`${spec.name}_tine_${fi + 1}_tip`, fk.end, [fk.end[0] - fk.mid[0], fk.end[1] - fk.mid[1], fk.end[2] - fk.mid[2]], 0.88);
        });
    });

    // Extra overgrown low spur antlers for grand silhouette
    if (L.densityTier >= 3) {
        const extraSpurs = [
            [[0.12 * S, L.trunkBaseY + 0.04 * S, 0.10 * S], [0.28 * S, L.trunkBaseY + L.coralH * 0.24, 0.26 * S], [0.34 * S, L.trunkBaseY + L.coralH * 0.44, 0.32 * S]],
            [[-0.12 * S, L.trunkBaseY + 0.04 * S, -0.10 * S], [-0.28 * S, L.trunkBaseY + L.coralH * 0.26, -0.26 * S], [-0.36 * S, L.trunkBaseY + L.coralH * 0.46, -0.30 * S]]
        ];
        extraSpurs.forEach((pts, si) => {
            const spur = makeMesh(`coral_overgrown_spur_${si + 1}`, makeTaperedTube(pts, [L.rSubBase * 1.1, L.rSubBase * 0.85, L.rTipCap * 0.82], 8, 8, { capEnds: true }), matCoral);
            animGroup.add(spur);
            canopyGroup.push(spur);
            addCoralTip(`coral_overgrown_spur_${si + 1}_tip`, pts[2], [pts[2][0] - pts[1][0], pts[2][1] - pts[1][1], pts[2][2] - pts[1][2]], 0.85);
        });
    }

    tipGeo.dispose();
    polypCupGeo.dispose();

    // 3. Hero Asymmetric Reef Companions (Sea Anemone, Conch Shell, Kelp Fronds, Barnacles & Tide Pearl)
    if (hasReefCompanions) {
        // Front-left chunky vinyl sea anemone
        const anemX = -0.25 * S, anemY = 0.21 * S, anemZ = 0.14 * S;
        const anemBaseGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0.005 * S], [0.076 * S, 0.032 * S],
            [0.064 * S, 0.056 * S], [0.046 * S, 0.064 * S], [0, 0.058 * S]
        ], 12);
        const anemBase = markNamedPart(makeMesh('reef_anemone_base', anemBaseGeo, matAnemone));
        anemBase.position.set(anemX, anemY, anemZ);
        animGroup.add(anemBase);
        baseGroup.push(anemBase);

        const anemTipGeo = makeSmoothBlob(0.015 * S, { wSeg: 7, hSeg: 6, amp: 0.06 });
        for (let t = 0; t < 6; t++) {
            const ang = (t / 6) * Math.PI * 2 + 0.25;
            const rOut = 0.058 * S;
            const tPts = [
                [anemX + Math.cos(ang) * 0.026 * S, anemY + 0.046 * S, anemZ + Math.sin(ang) * 0.026 * S],
                [anemX + Math.cos(ang) * rOut * 0.72, anemY + 0.105 * S, anemZ + Math.sin(ang) * rOut * 0.72],
                [anemX + Math.cos(ang) * rOut, anemY + 0.145 * S + (t % 2) * 0.015 * S, anemZ + Math.sin(ang) * rOut]
            ];
            const tent = makeMesh(`anemone_tentacle_${t + 1}`, makeTaperedTube(tPts, [0.014 * S, 0.011 * S, 0.008 * S], 6, 6, { capEnds: true }), matAnemone);
            const tBud = makeMesh(`anemone_tip_${t + 1}`, anemTipGeo, matGlow);
            tBud.position.set(tPts[2][0], tPts[2][1], tPts[2][2]);
            animGroup.add(tent, tBud);
            baseGroup.push(tent);
        }
        anemTipGeo.dispose();

        // Back-right spiral sea conch shell (adds back-3/4 and top-down focal storytelling)
        const conchGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0.022 * S], [0.066 * S, 0.064 * S],
            [0.052 * S, 0.112 * S], [0.032 * S, 0.150 * S], [0.014 * S, 0.178 * S], [0, 0.194 * S]
        ], 12);
        const conch = markNamedPart(makeMesh('reef_conch_shell', conchGeo, matShell));
        conch.position.set(0.26 * S, 0.24 * S, -0.13 * S);
        conch.rotation.set(0.92, -0.65, -0.58);
        animGroup.add(conch);
        baseGroup.push(conch);

        // Clustered barnacles on rear-left limestone shoulder
        const barnacleGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0.002 * S], [0.028 * S, 0.022 * S],
            [0.016 * S, 0.036 * S], [0.010 * S, 0.032 * S], [0, 0.026 * S]
        ], 8);
        for (const [bi, bx, by, bz, bSc] of [
            [1, -0.14 * S, 0.18 * S, -0.22 * S, 1.0],
            [2, -0.19 * S, 0.16 * S, -0.17 * S, 0.82],
            [3, 0.18 * S, 0.22 * S, -0.22 * S, 0.90]
        ]) {
            const barn = makeMesh(`reef_barnacle_${bi}`, barnacleGeo, matShell);
            barn.position.set(bx, by, bz);
            barn.scale.setScalar(bSc);
            barn.rotation.set((rand() - 0.5) * 0.28, rand() * Math.PI, (rand() - 0.5) * 0.28);
            animGroup.add(barn);
            baseGroup.push(barn);
        }
        barnacleGeo.dispose();

        // Front-right ribbon sea kelp tuft + glossy tide-pool pearl
        const kelpSpecs = [
            [[0.22 * S, 0.16 * S, 0.12 * S], [0.27 * S, 0.30 * S, 0.18 * S], [0.24 * S, 0.44 * S, 0.22 * S]],
            [[0.25 * S, 0.15 * S, 0.09 * S], [0.34 * S, 0.26 * S, 0.12 * S], [0.38 * S, 0.38 * S, 0.10 * S]],
            [[0.19 * S, 0.16 * S, 0.15 * S], [0.18 * S, 0.28 * S, 0.25 * S], [0.14 * S, 0.38 * S, 0.28 * S]]
        ];
        kelpSpecs.forEach((kPts, ki) => {
            const frond = makeMesh(
                `reef_kelp_frond_${ki + 1}`,
                makeTaperedTube(kPts, [0.022 * S, 0.030 * S, 0.008 * S], 8, 6, { profile: 'ribbon', aspect: 0.28, capEnds: true }),
                matKelp
            );
            animGroup.add(frond);
            baseGroup.push(frond);
        });

        const pearl = markNamedPart(makeMesh('reef_tide_pearl', makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matShell));
        pearl.position.set(0.15 * S, 0.19 * S, 0.17 * S);
        animGroup.add(pearl);
        baseGroup.push(pearl);
    }

    addSocket('front_entry', animGroup, [0, L.sandH, L.sandD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, maxCoralTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyGroup, { name: 'col_coral_branches', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
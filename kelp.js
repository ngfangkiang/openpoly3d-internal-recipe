// Asset: kelp | Pack: underwater | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi giant kelp cluster anchored on an eroded reef rock plinth with holdfasts, bladders, ruffled blades & optional coral/bioluminescent accents.
export const meta = {
    id: 'kelp',
    name: 'Giant Kelp Cluster',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_flora', 'reef_cluster', 'bioluminescent_night'],
    sceneTags: ['kelp', 'seaweed', 'underwater', 'reef', 'ocean', 'flora', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_reef', options: ['emerald_reef', 'amber_forest', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        kelpHeight: { type: 'number', group: 'proportion', default: 2.6, min: 1.8, max: 3.6, step: 0.3 },
        stalkCount: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasReefDetails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Reef Kelp', values: { colorway: 'emerald_reef', accentColor: '', kelpHeight: 2.6, stalkCount: 5, hasReefDetails: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout Patch', values: { colorway: 'emerald_reef', accentColor: '', kelpHeight: 1.8, stalkCount: 3, hasReefDetails: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Towering Kelp Forest', values: { colorway: 'amber_forest', accentColor: '', kelpHeight: 3.6, stalkCount: 7, hasReefDetails: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Abyssal Bioluminescent', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', kelpHeight: 2.9, stalkCount: 5, hasReefDetails: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dense Amber Thicket', values: { colorway: 'amber_forest', accentColor: '#FF9E2C', kelpHeight: 2.3, stalkCount: 6, hasReefDetails: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['coral_reef_arch', 'sea_anemone_cluster', 'giant_clam_shell', 'sunken_anchor_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_reef', 'amber_forest', 'abyssal_teal'], 'emerald_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const kelpHeight = clamp(options.kelpHeight, 1.8, 3.6, 2.6);
    const stalkCount = clampInt(options.stalkCount, 3, 7, 5);
    const hasReefDetails = options.hasReefDetails !== undefined ? Boolean(options.hasReefDetails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, kelpHeight, stalkCount, hasReefDetails, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_reef: {
            stalk: '#2B6E47', blade: '#3F965A', tip: '#76C468', bladder: '#9ED466',
            holdfast: '#4B5B3A', stone: '#687482', coral: '#E36B5B', shell: '#EEDCC4', glow: '#38F2D2'
        },
        amber_forest: {
            stalk: '#6E5A28', blade: '#9A7D32', tip: '#C9A84C', bladder: '#E2BE5B',
            holdfast: '#594524', stone: '#767168', coral: '#D95A6A', shell: '#F2E2C9', glow: '#FFAE38'
        },
        abyssal_teal: {
            stalk: '#1B4E5C', blade: '#267280', tip: '#4AA8B5', bladder: '#68D0D8',
            holdfast: '#2A3F4A', stone: '#4D596B', coral: '#C45BA8', shell: '#D9E4EC', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        kelpH: kelpHeight * S,
        stalkCount,
        hasReefDetails: hasReefDetails ? 1 : 0,
        rBase: 0.68 * S,
        baseH: 0.36 * S,
        rStalk: 0.036 * S,
        rBladder: 0.038 * S,
        rCoral: 0.068 * S,
        rSpore: 0.032 * S,
        currentDriftX: 0.24 * S,
        currentDriftZ: 0.14 * S
    });

    const matStone = makeMat('mat_kelp_reef_stone', 'stone_mineral', {
        color: pal.stone, roughness: roleProfile.roughnessLadder.primary || 0.88, metalness: 0.02,
        microKind: 'stone', aoBottom: 0.56, aoTop: 1.0
    });
    const matHoldfast = makeMat('mat_kelp_holdfast', 'wood_natural', {
        color: pal.holdfast, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matStalk = makeMat('mat_kelp_stalk', 'primary_surface', {
        color: pal.stalk, roughness: 0.44, metalness: 0.04, aoBottom: 0.62, aoTop: 1.02
    });
    const matBlade = makeMat('mat_kelp_blade', 'primary_surface', {
        color: pal.blade, roughness: 0.36, metalness: 0.05, aoBottom: 0.68, aoTop: 1.04
    });
    const matTip = makeMat('mat_kelp_tip', 'secondary_trim', {
        color: pal.tip, roughness: 0.32, metalness: 0.06, aoBottom: 0.72, aoTop: 1.06
    });
    const matBladder = makeMat('mat_kelp_bladder', 'organic_skin', {
        color: pal.bladder, roughness: 0.22, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matCoral = makeMat('mat_kelp_coral', 'cloth_accent', {
        color: pal.coral, roughness: 0.62, metalness: 0.02
    });
    const matShell = makeMat('mat_kelp_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.26, metalness: 0.14
    });
    const matGlow = makeMat('mat_kelp_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.82, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kelp_reef_stone) matByName.mat_kelp_reef_stone.color.set(p.stone);
        if (matByName.mat_kelp_holdfast) matByName.mat_kelp_holdfast.color.set(p.holdfast);
        if (matByName.mat_kelp_stalk) matByName.mat_kelp_stalk.color.set(p.stalk);
        if (matByName.mat_kelp_blade) matByName.mat_kelp_blade.color.set(p.blade);
        if (matByName.mat_kelp_tip) matByName.mat_kelp_tip.color.set(p.tip);
        if (matByName.mat_kelp_bladder) matByName.mat_kelp_bladder.color.set(p.bladder);
        if (matByName.mat_kelp_coral) matByName.mat_kelp_coral.color.set(p.coral);
        if (matByName.mat_kelp_shell) matByName.mat_kelp_shell.color.set(p.shell);
        if (matByName.mat_kelp_spore_glow) {
            matByName.mat_kelp_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_kelp_spore_glow, g, 0.24);
            setNightEmissive(matByName.mat_kelp_spore_glow, g, 1.55);
        }
    });

    const baseGroup = new THREE.Group();
    baseGroup.name = 'kelp_base_group';
    animGroup.add(baseGroup);

    const reefGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.16 * S, 0], rx: L.rBase * 1.04, ry: 0.20 * S, rz: L.rBase * 0.96 },
        { op: 'add', pos: [-L.rBase * 0.32, 0.27 * S, -L.rBase * 0.22], rx: L.rBase * 0.56, ry: 0.25 * S, rz: L.rBase * 0.52 },
        { op: 'add', pos: [L.rBase * 0.34, 0.20 * S, L.rBase * 0.22], rx: L.rBase * 0.48, ry: 0.18 * S, rz: L.rBase * 0.46 },
        { op: 'add', pos: [-L.rBase * 0.38, 0.17 * S, L.rBase * 0.30], rx: L.rBase * 0.36, ry: 0.15 * S, rz: L.rBase * 0.34 },
        { op: 'sub', pos: [L.rBase * 0.14, 0.36 * S, L.rBase * 0.46], r: 0.20 * S },
        { op: 'sub', pos: [-L.rBase * 0.08, 0.38 * S, -L.rBase * 0.52], r: 0.18 * S }
    ], { resolution: lodSeg(20, 14), blend: 0.14 * S, noiseAmp: 0.022 * S, noiseFreq: 3.4, creaseAO: 0.26, seed: 17 });
    const reefBase = markNamedPart(makeMesh('kelp_reef_base', reefGeo, matStone));
    reefBase.position.set(0, 0.06 * S, 0);
    baseGroup.add(reefBase);

    const boulderSpec = [
        { name: 'kelp_boulder_1', pos: [-L.rBase * 0.54, 0.14 * S, 0.16 * S], r: 0.22 * S, sx: 1.25, sy: 0.78, sz: 1.05, ry: 0.42 },
        { name: 'kelp_boulder_2', pos: [L.rBase * 0.52, 0.12 * S, -0.24 * S], r: 0.19 * S, sx: 1.18, sy: 0.72, sz: 0.94, ry: -0.65 }
    ];
    for (const b of boulderSpec) {
        const bGeo = makeSmoothBlob(b.r, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.11, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: 31 });
        const bMesh = makeMesh(b.name, bGeo, matStone);
        bMesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
        bMesh.rotation.y = b.ry;
        baseGroup.add(bMesh);
    }

    const pebbleGeo = makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 53 });
    for (const [pi, px, py, pz, ps, pry] of [
        [1, 0.42 * S, 0.12 * S, 0.34 * S, 1.1, 0.3],
        [2, -0.26 * S, 0.13 * S, 0.46 * S, 0.92, 1.2],
        [3, 0.08 * S, 0.14 * S, -0.44 * S, 1.0, 2.1]
    ]) {
        const peb = makeMesh(`kelp_pebble_${pi}`, pebbleGeo, matStone);
        peb.position.set(px, py, pz);
        peb.scale.setScalar(ps);
        peb.rotation.y = pry;
        baseGroup.add(peb);
    }
    pebbleGeo.dispose();

    const shellGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0.015 * S], [0.078 * S, 0.052 * S],
        [0.068 * S, 0.098 * S], [0.036 * S, 0.142 * S], [0.012 * S, 0.175 * S], [0, 0.185 * S]
    ], lodSeg(10, 6), [1.15, 1.0, 0.85]);
    const shellMesh = markNamedPart(makeMesh('kelp_conch_shell', shellGeo, matShell));
    shellMesh.position.set(0.36 * S, 0.24 * S, 0.26 * S);
    shellMesh.rotation.set(0.72, -0.58, -0.45);
    baseGroup.add(shellMesh);

    const bladderGeo = makeLatheProfile([
        [0, 0], [L.rBladder * 0.48, 0.014 * S], [L.rBladder * 0.96, 0.042 * S],
        [L.rBladder * 0.88, 0.074 * S], [L.rBladder * 0.46, 0.098 * S], [0, 0.110 * S]
    ], lodSeg(9, 6));

    const stalkLayouts = [
        { x: -0.04 * S, z: -0.05 * S, hMul: 1.00, leanX: 1.05, leanZ: 0.70, phase: 0.0, blades: 5 },
        { x: 0.18 * S, z: 0.10 * S, hMul: 0.86, leanX: 1.25, leanZ: 0.95, phase: 1.3, blades: 4 },
        { x: -0.22 * S, z: 0.14 * S, hMul: 0.78, leanX: 0.75, leanZ: 1.15, phase: 2.5, blades: 4 },
        { x: 0.16 * S, z: -0.22 * S, hMul: 0.92, leanX: 1.15, leanZ: 0.40, phase: 3.7, blades: 4 },
        { x: -0.26 * S, z: -0.18 * S, hMul: 0.70, leanX: 0.65, leanZ: 0.55, phase: 4.8, blades: 3 },
        { x: 0.02 * S, z: 0.26 * S, hMul: 0.62, leanX: 0.95, leanZ: 1.35, phase: 5.5, blades: 3 },
        { x: 0.30 * S, z: -0.02 * S, hMul: 0.74, leanX: 1.35, leanZ: 0.80, phase: 0.8, blades: 3 }
    ];

    const frondGroup = new THREE.Group();
    frondGroup.name = 'kelp_fronds_group';
    animGroup.add(frondGroup);

    const holdfastCount = Math.min(stalkCount + 2, 7);
    for (let hi = 0; hi < holdfastCount; hi++) {
        const ang = (hi / holdfastCount) * Math.PI * 2 + 0.35;
        const rIn = 0.06 * S;
        const rMid = L.rBase * (0.48 + (hi % 2) * 0.12);
        const rOut = L.rBase * (0.76 + (hi % 3) * 0.06);
        const hfPts = [
            [Math.cos(ang) * rIn, 0.34 * S, Math.sin(ang) * rIn],
            [Math.cos(ang + 0.14) * rMid, 0.28 * S, Math.sin(ang + 0.14) * rMid],
            [Math.cos(ang - 0.08) * rOut, 0.12 * S, Math.sin(ang - 0.08) * rOut]
        ];
        const hfGeo = makeTaperedTube(hfPts, [0.044 * S, 0.032 * S, 0.016 * S], lodSeg(8, 6), lodSeg(6, 5), { capEnds: true });
        const hfMesh = makeMesh(`kelp_holdfast_${hi + 1}`, hfGeo, matHoldfast);
        baseGroup.add(hfMesh);
    }

    const sporeAnchors = [];
    for (let si = 0; si < stalkCount; si++) {
        const cfg = stalkLayouts[si];
        const hStalk = L.kelpH * cfg.hMul;
        const baseY = 0.22 * S;
        const stalkPts = [];
        const segSteps = 6;
        for (let k = 0; k <= segSteps; k++) {
            const t = k / segSteps;
            const swayX = L.currentDriftX * cfg.leanX * Math.pow(t, 1.45) + Math.sin(t * Math.PI * 2.1 + cfg.phase) * 0.09 * S * t;
            const swayZ = L.currentDriftZ * cfg.leanZ * Math.pow(t, 1.45) + Math.cos(t * Math.PI * 1.8 + cfg.phase) * 0.08 * S * t;
            stalkPts.push([cfg.x + swayX, baseY + t * hStalk, cfg.z + swayZ]);
        }

        const evalStalk = (u) => {
            const f = u * segSteps;
            const i0 = Math.min(segSteps - 1, Math.floor(f));
            const a = f - i0;
            const p0 = stalkPts[i0], p1 = stalkPts[i0 + 1];
            return [p0[0] + (p1[0] - p0[0]) * a, p0[1] + (p1[1] - p0[1]) * a, p0[2] + (p1[2] - p0[2]) * a];
        };

        const rBot = L.rStalk * (si === 0 ? 1.18 : 0.96);
        const stalkGeo = makeTaperedTube(
            stalkPts,
            [rBot * 1.35, rBot, rBot * 0.84, rBot * 0.68, rBot * 0.48, rBot * 0.28],
            lodSeg(14, 8), lodSeg(7, 5), { capEnds: true }
        );
        const stalkMesh = makeMesh(`kelp_stalk_${si + 1}`, stalkGeo, matStalk);
        if (si < 3) markNamedPart(stalkMesh);
        frondGroup.add(stalkMesh);

        for (let bi = 0; bi < cfg.blades; bi++) {
            const u = 0.24 + (bi / Math.max(1, cfg.blades - 1)) * 0.68;
            const anchor = evalStalk(u);
            const az = cfg.phase + bi * 2.18 + si * 0.65;
            const dx = Math.cos(az) * 0.65 + 0.55;
            const dz = Math.sin(az) * 0.65 + 0.30;
            const dLen = Math.hypot(dx, dz) || 1;
            const nx = dx / dLen, nz = dz / dLen;

            const bladder = makeMesh(`kelp_bladder_${si + 1}_${bi + 1}`, bladderGeo, matBladder);
            bladder.position.set(anchor[0] + nx * 0.012 * S, anchor[1], anchor[2] + nz * 0.012 * S);
            const bladDir = new THREE.Vector3(nx * 0.72, 0.68, nz * 0.72).normalize();
            bladder.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), bladDir);
            const bScale = 1.05 - u * 0.32;
            bladder.scale.setScalar(bScale);
            frondGroup.add(bladder);

            const bTipX = anchor[0] + bladDir.x * 0.088 * S * bScale;
            const bTipY = anchor[1] + bladDir.y * 0.088 * S * bScale;
            const bTipZ = anchor[2] + bladDir.z * 0.088 * S * bScale;

            const bladeLen = (0.48 - u * 0.16) * S * (si === 0 ? 1.12 : 0.96);
            const perpX = -nz, perpZ = nx;
            const bladePts = [
                [bTipX - nx * 0.014 * S, bTipY - 0.008 * S, bTipZ - nz * 0.014 * S],
                [bTipX + nx * bladeLen * 0.28 + perpX * 0.03 * S, bTipY + bladeLen * 0.18, bTipZ + nz * bladeLen * 0.28 + perpZ * 0.03 * S],
                [bTipX + nx * bladeLen * 0.60 - perpX * 0.035 * S, bTipY + bladeLen * 0.12, bTipZ + nz * bladeLen * 0.60 - perpZ * 0.035 * S],
                [bTipX + nx * bladeLen * 0.86 + perpX * 0.025 * S, bTipY - bladeLen * 0.04, bTipZ + nz * bladeLen * 0.86 + perpZ * 0.025 * S],
                [bTipX + nx * bladeLen * 1.04, bTipY - bladeLen * 0.18, bTipZ + nz * bladeLen * 1.04]
            ];
            const wBlade = (0.082 - u * 0.022) * S;
            const bladeGeo = makeTaperedTube(
                bladePts,
                [wBlade * 0.24, wBlade * 0.92, wBlade * 1.06, wBlade * 0.70, wBlade * 0.16],
                lodSeg(7, 5), lodSeg(6, 4),
                { profile: 'ribbon', aspect: 0.22, capEnds: true, normalHint: [0, 1, 0] }
            );
            const isUpper = u > 0.72;
            const bladeMesh = makeMesh(`kelp_blade_${si + 1}_${bi + 1}`, bladeGeo, isUpper ? matTip : matBlade);
            frondGroup.add(bladeMesh);

            if (bi === cfg.blades - 1 && si < 3) {
                sporeAnchors.push([bTipX + nx * 0.01 * S, bTipY + 0.01 * S, bTipZ + nz * 0.01 * S]);
            }
        }

        const crownPt = stalkPts[segSteps];
        const crownBladePts = [
            [crownPt[0], crownPt[1] - 0.02 * S, crownPt[2]],
            [crownPt[0] + 0.07 * S, crownPt[1] + 0.10 * S, crownPt[2] + 0.05 * S],
            [crownPt[0] + 0.17 * S, crownPt[1] + 0.14 * S, crownPt[2] + 0.11 * S],
            [crownPt[0] + 0.25 * S, crownPt[1] + 0.06 * S, crownPt[2] + 0.14 * S]
        ];
        const crownGeo = makeTaperedTube(
            crownBladePts,
            [0.016 * S, 0.052 * S, 0.044 * S, 0.010 * S],
            lodSeg(6, 4), lodSeg(6, 4),
            { profile: 'ribbon', aspect: 0.24, capEnds: true, normalHint: [0, 1, 0] }
        );
        frondGroup.add(makeMesh(`kelp_crown_frond_${si + 1}`, crownGeo, matTip));
    }
    bladderGeo.dispose();

    if (hasReefDetails) {
        const coralGroup = new THREE.Group();
        coralGroup.name = 'kelp_coral_cluster';
        coralGroup.position.set(-L.rBase * 0.42, 0.24 * S, L.rBase * 0.22);
        baseGroup.add(coralGroup);

        const coralTubes = [
            { pos: [0, 0, 0], h: 0.34 * S, r: L.rCoral, rx: 0.14, rz: 0.18 },
            { pos: [0.11 * S, -0.02 * S, 0.06 * S], h: 0.25 * S, r: L.rCoral * 0.80, rx: 0.26, rz: -0.22 },
            { pos: [-0.09 * S, -0.03 * S, -0.07 * S], h: 0.22 * S, r: L.rCoral * 0.74, rx: -0.20, rz: 0.28 }
        ];
        for (const [ci, ct] of coralTubes.entries()) {
            const cGeo = makeLatheProfile([
                [0, -0.03 * S], [ct.r * 0.82, 0], [ct.r * 0.70, ct.h * 0.52],
                [ct.r * 1.06, ct.h * 0.88], [ct.r * 0.94, ct.h], [ct.r * 0.58, ct.h * 0.94],
                [ct.r * 0.50, ct.h * 0.78], [0, ct.h * 0.76]
            ], lodSeg(10, 6));
            const cMesh = makeMesh(`kelp_tube_coral_${ci + 1}`, cGeo, matCoral);
            if (ci === 0) markNamedPart(cMesh);
            cMesh.position.set(ct.pos[0], ct.pos[1], ct.pos[2]);
            cMesh.rotation.set(ct.rx, 0, ct.rz);
            coralGroup.add(cMesh);
        }

        const sporeGeo = makeSmoothBlob(L.rSpore, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 71 });
        const coralPearl = markNamedPart(makeMesh('kelp_coral_pearl', sporeGeo, matGlow, false));
        coralPearl.position.set(0.05 * S, 0.28 * S, 0.04 * S);
        coralGroup.add(coralPearl);

        for (const [gi, gp] of sporeAnchors.entries()) {
            const sp = makeMesh(`kelp_spore_bulb_${gi + 1}`, sporeGeo, matGlow, false);
            sp.position.set(gp[0], gp[1], gp[2]);
            sp.scale.setScalar(0.86);
            frondGroup.add(sp);
        }
        sporeGeo.dispose();

        const tideStone = markNamedPart(makeMesh(
            'kelp_tide_marker_stone',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.11 * S, 0.30 * S, 0.03 * S, 2, 2.5)),
            matStone
        ));
        tideStone.position.set(0.14 * S, 0.27 * S, 0.34 * S);
        tideStone.rotation.set(0.26, -0.22, 0.06);
        baseGroup.add(tideStone);

        const compassMat = makeCanvasDecal('mat_kelp_tide_compass', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
                bgColor: pal.stone, primaryColor: pal.shell, accentColor: glowHex
            });
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.52, metalness: 0.12 });
        mountSurfaceDecal('kelp_tide_compass_decal', tideStone, compassMat, [0.21 * S, 0.21 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: tideStone
        });
    }

    addSocket('front_entry', animGroup, [0, 0.06 * S, L.rBase * 0.96], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.currentDriftX * 0.85, L.kelpH + 0.18 * S, L.currentDriftZ * 0.65], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(baseGroup, { name: 'col_kelp_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(frondGroup, { name: 'col_kelp_fronds', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: tube_worm_colony | Pack: underwater | OpenPoly3D V1.0 Recipe
// Deep-sea hydrothermal vent Riftia tube worm colony on porous basalt mound with bioluminescent gill plumes.

export const meta = {
    id: 'tube_worm_colony',
    name: 'Tube Worm Colony',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_reef', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['underwater', 'deep_sea', 'hydrothermal_vent', 'tube_worm', 'reef', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_riftia', options: ['crimson_riftia', 'abyssal_cyan', 'magma_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.05 },
        hasVentChimney: { type: 'boolean', group: 'structure', default: true },
        hasMineralShells: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Riftia Vent',
            values: { colorway: 'crimson_riftia', accentColor: '', tubeHeight: 1.15, hasVentChimney: true, hasMineralShells: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Vent Sprout',
            values: { colorway: 'crimson_riftia', accentColor: '', tubeHeight: 0.85, hasVentChimney: false, hasMineralShells: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Giant Magma Colony',
            values: { colorway: 'magma_amber', accentColor: '', tubeHeight: 1.45, hasVentChimney: true, hasMineralShells: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Abyssal Biolume',
            values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', tubeHeight: 1.2, hasVentChimney: true, hasMineralShells: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Reef Cluster',
            values: { colorway: 'abyssal_cyan', accentColor: '#FF5A7A', tubeHeight: 1.3, hasVentChimney: false, hasMineralShells: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['hydrothermal_black_smoker', 'giant_clam_reef', 'abyssal_angler_fish', 'bioluminescent_coral_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeImplicitBlob, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_riftia', 'abyssal_cyan', 'magma_amber'], 'crimson_riftia');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeHeight = clamp(options.tubeHeight, 0.85, 1.45, 1.15);
    const hasVentChimney = options.hasVentChimney !== undefined ? Boolean(options.hasVentChimney) : true;
    const hasMineralShells = options.hasMineralShells !== undefined ? Boolean(options.hasMineralShells) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeHeight, hasVentChimney, hasMineralShells, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_riftia: {
            basalt: '#3A414C', crust: '#6B5A49', tube: '#EAE2D2', collar: '#C7BA9F',
            plume: '#D6384B', glow: '#FF6B7A', shell: '#E2DDD2', crystal: '#D4A24C'
        },
        abyssal_cyan: {
            basalt: '#2F3946', crust: '#4C5E6B', tube: '#DFEAEB', collar: '#A8BFC4',
            plume: '#1FA6B8', glow: '#00E5FF', shell: '#D6E4E8', crystal: '#56C8D8'
        },
        magma_amber: {
            basalt: '#3B363A', crust: '#78543B', tube: '#EFE0C8', collar: '#C4A57B',
            plume: '#E86A28', glow: '#FF9E2C', shell: '#E6D6BE', crystal: '#E0A83E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_riftia;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rMound: 0.78 * S,
        moundH: 0.42 * S,
        tubeH: tubeHeight * S,
        chimneyH: (0.72 + tubeHeight * 0.24) * S,
        chimneyX: -0.34 * S,
        chimneyZ: -0.22 * S,
        topY: (0.34 + tubeHeight) * S
    });

    const matBasalt = makeMat('mat_vent_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.04, microKind: 'stone',
        aoBottom: 0.44, aoTop: 1.02, weathering: roleProfile.weatheringPreset
    });
    const matCrust = makeMat('mat_vent_crust', 'secondary_trim', {
        color: pal.crust, roughness: 0.84, metalness: 0.06, microKind: 'stone',
        aoBottom: 0.50, aoTop: 1.02
    });
    const matTube = makeMat('mat_worm_tube', 'primary_surface', {
        color: pal.tube, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone',
        aoBottom: 0.62, aoTop: 1.04
    });
    const matCollar = makeMat('mat_worm_collar', 'secondary_trim', {
        color: pal.collar, roughness: 0.64, metalness: 0.03, microKind: 'horn_bone',
        aoBottom: 0.60, aoTop: 1.02
    });
    const matPlume = makeMat('mat_worm_plume', 'organic_skin', {
        color: pal.plume, roughness: 0.42, metalness: 0.04,
        aoBottom: 0.56, aoTop: 1.06
    });
    const matShell = makeMat('mat_vent_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.48, metalness: 0.05, microKind: 'horn_bone'
    });
    const matCrystal = makeMat('mat_vent_crystal', 'metal_hardware', {
        color: pal.crystal, roughness: 0.20, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_vent_biolume', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_riftia;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_basalt) matByName.mat_vent_basalt.color.set(p.basalt);
        if (matByName.mat_vent_crust) matByName.mat_vent_crust.color.set(p.crust);
        if (matByName.mat_worm_tube) matByName.mat_worm_tube.color.set(p.tube);
        if (matByName.mat_worm_collar) matByName.mat_worm_collar.color.set(p.collar);
        if (matByName.mat_worm_plume) matByName.mat_worm_plume.color.set(p.plume);
        if (matByName.mat_vent_shell) matByName.mat_vent_shell.color.set(p.shell);
        if (matByName.mat_vent_crystal) matByName.mat_vent_crystal.color.set(p.crystal);
        if (matByName.mat_vent_biolume) {
            matByName.mat_vent_biolume.color.set(g);
            setDayEmissive(matByName.mat_vent_biolume, g, 0.20);
            setNightEmissive(matByName.mat_vent_biolume, g, 1.55);
        }
    });

    // Primary porous hydrothermal basalt mound
    const moundGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.16 * S, 0], rx: L.rMound, ry: 0.28 * S, rz: L.rMound * 0.92 },
        { op: 'add', pos: [-0.28 * S, 0.22 * S, -0.18 * S], rx: 0.42 * S, ry: 0.26 * S, rz: 0.38 * S },
        { op: 'add', pos: [0.30 * S, 0.18 * S, 0.16 * S], rx: 0.38 * S, ry: 0.22 * S, rz: 0.36 * S },
        { op: 'add', pos: [0.06 * S, 0.26 * S, -0.04 * S], rx: 0.44 * S, ry: 0.24 * S, rz: 0.40 * S },
        { op: 'add', pos: [-0.18 * S, 0.14 * S, 0.34 * S], rx: 0.34 * S, ry: 0.18 * S, rz: 0.30 * S },
        { op: 'sub', pos: [0.14 * S, 0.36 * S, 0.32 * S], r: 0.16 * S }
    ], { resolution: lodSeg(18, 12), blend: 0.14 * S, noiseAmp: 0.022 * S, noiseFreq: 3.4, creaseAO: 0.35, seed: 41 }));
    const moundMesh = markNamedPart(makeMesh('vent_basalt_mound', moundGeo, matBasalt));
    animGroup.add(moundMesh);

    const crustLedge = makeMesh('vent_mineral_shelf', makeSmoothBlob(0.46 * S, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.10, scaleX: 1.32, scaleY: 0.36, scaleZ: 1.18, seed: 19
    }), matCrust);
    crustLedge.position.set(0.08 * S, 0.26 * S, 0.06 * S);
    animGroup.add(crustLedge);

    // Embedded thermal fissure glow tucked into carved pocket
    const fissureGlow = markNamedPart(makeMesh('vent_fissure_core', makeSmoothBlob(0.11 * S, {
        wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.45, scaleZ: 0.95, seed: 77
    }), matGlow, false));
    fissureGlow.position.set(0.14 * S, 0.26 * S, 0.30 * S);
    animGroup.add(fissureGlow);

    // Three grounded basalt perimeter boulders
    const boulderSpecs = [
        { name: 'vent_boulder_f', x: -0.44 * S, y: 0.12 * S, z: 0.40 * S, r: 0.22 * S, sx: 1.25, sy: 0.68, sz: 0.95, ry: 0.4 },
        { name: 'vent_boulder_r', x: 0.54 * S, y: 0.11 * S, z: -0.14 * S, r: 0.24 * S, sx: 1.15, sy: 0.72, sz: 1.10, ry: 1.2 },
        { name: 'vent_boulder_b', x: 0.12 * S, y: 0.13 * S, z: -0.56 * S, r: 0.23 * S, sx: 1.30, sy: 0.70, sz: 0.92, ry: 2.3 }
    ];
    for (const b of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, {
            wSeg: 7, hSeg: 5, amp: 0.14, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: Math.round(b.ry * 100)
        })));
        const bMesh = makeMesh(b.name, bGeo, matBasalt);
        bMesh.position.set(b.x, b.y, b.z);
        bMesh.rotation.set((rand() - 0.5) * 0.08, b.ry, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
    }

    // Microbial sulfur mat decal on mineral shelf
    const microbialMat = makeCanvasDecal('mat_microbial_mat', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        const grad = ctx2d.createRadialGradient(cx, cy, w * 0.05, cx, cy, w * 0.46);
        grad.addColorStop(0, 'rgba(244, 214, 146, 0.85)');
        grad.addColorStop(0.52, 'rgba(186, 142, 82, 0.55)');
        grad.addColorStop(0.84, 'rgba(105, 86, 62, 0.22)');
        grad.addColorStop(1, 'rgba(80, 68, 54, 0)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = 'rgba(255, 240, 198, 0.52)';
        ctx2d.lineWidth = w * 0.018;
        for (let r = 0.16; r <= 0.36; r += 0.1) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * r, 0.2, Math.PI * 1.72);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02, clipCircle: true });
    mountSurfaceDecal('vent_microbial_mat', crustLedge, microbialMat, [0.46 * S, 0.46 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Shared watertight geometries for worm collars, mid-rings, and feathered branchial plumes
    const collarGeo = makeLatheProfile([
        [0, -0.028 * S], [0.048 * S, -0.028 * S], [0.056 * S, -0.008 * S],
        [0.072 * S, 0.014 * S], [0.068 * S, 0.024 * S], [0.044 * S, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(12, 8));
    const ringGeo = makeLatheProfile([
        [0, -0.018 * S], [0.046 * S, -0.018 * S], [0.058 * S, 0],
        [0.046 * S, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(10, 8));
    const plumeGeo = makeLatheProfile([
        [0, -0.015 * S], [0.036 * S, -0.005 * S], [0.066 * S, 0.032 * S],
        [0.054 * S, 0.062 * S], [0.072 * S, 0.098 * S], [0.052 * S, 0.132 * S],
        [0.058 * S, 0.164 * S], [0.034 * S, 0.194 * S], [0.012 * S, 0.214 * S], [0, 0.220 * S]
    ], lodSeg(12, 8));
    const tipGlowGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, seed: 5 });

    // 9 organic S-curved Riftia tube worms fanning around the colony
    const wormSpecs = [
        { x: 0.02, z: 0.02, hFrac: 1.00, leanX: 0.08, leanZ: 0.10, rScale: 1.15, hero: true },
        { x: 0.16, z: -0.06, hFrac: 0.90, leanX: 0.24, leanZ: -0.10, rScale: 1.05, hero: true },
        { x: -0.10, z: 0.14, hFrac: 0.84, leanX: -0.22, leanZ: 0.20, rScale: 1.02, hero: true },
        { x: 0.20, z: 0.16, hFrac: 0.72, leanX: 0.30, leanZ: 0.24, rScale: 0.94, hero: true },
        { x: -0.04, z: -0.18, hFrac: 0.78, leanX: 0.04, leanZ: -0.26, rScale: 0.96, hero: true },
        { x: -0.24, z: 0.04, hFrac: 0.62, leanX: -0.34, leanZ: 0.08, rScale: 0.86, hero: false },
        { x: 0.32, z: 0.02, hFrac: 0.58, leanX: 0.40, leanZ: 0.04, rScale: 0.84, hero: false },
        { x: 0.04, z: 0.28, hFrac: 0.54, leanX: 0.06, leanZ: 0.36, rScale: 0.82, hero: false },
        { x: 0.18, z: -0.24, hFrac: 0.64, leanX: 0.24, leanZ: -0.32, rScale: 0.86, hero: false }
    ];

    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    const wormNodes = [];

    for (let i = 0; i < wormSpecs.length; i++) {
        const w = wormSpecs[i];
        const bx = w.x * S, bz = w.z * S, by = 0.20 * S;
        const wh = L.tubeH * w.hFrac;
        const p0 = [bx, by, bz];
        const p1 = [bx + w.leanX * 0.28 * S, by + wh * 0.34, bz + w.leanZ * 0.28 * S];
        const p2 = [bx + w.leanX * 0.84 * S, by + wh * 0.70, bz + w.leanZ * 0.84 * S];
        const p3 = [bx + w.leanX * 0.72 * S, by + wh, bz + w.leanZ * 0.72 * S];

        const rBase = 0.056 * S * w.rScale;
        const rMid = 0.048 * S * w.rScale;
        const rTop = 0.052 * S * w.rScale;
        const stalkGeo = makeTaperedTube([p0, p1, p2, p3], [rBase, rMid, rMid * 0.96, rTop], lodSeg(14, 8), lodSeg(10, 6), { capEnds: true });
        const stalkMesh = makeMesh(`tube_worm_stalk_${i + 1}`, stalkGeo, matTube);
        if (i === 0) markNamedPart(stalkMesh);
        animGroup.add(stalkMesh);
        wormNodes.push(stalkMesh);

        // Mid chitinous growth ring
        dirVec.set(p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]).normalize();
        quat.setFromUnitVectors(upVec, dirVec);
        const midRing = makeMesh(`tube_worm_ring_${i + 1}`, ringGeo, matCollar);
        midRing.position.set((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5, (p1[2] + p2[2]) * 0.5);
        midRing.quaternion.copy(quat);
        midRing.scale.setScalar(w.rScale);
        animGroup.add(midRing);

        // Top flared chitin collar & feathery gill plume oriented to tip tangent
        dirVec.set(p3[0] - p2[0], p3[1] - p2[1], p3[2] - p2[2]).normalize();
        quat.setFromUnitVectors(upVec, dirVec);

        const collar = makeMesh(`tube_worm_collar_${i + 1}`, collarGeo, matCollar);
        collar.position.set(p3[0], p3[1], p3[2]);
        collar.quaternion.copy(quat);
        collar.scale.setScalar(w.rScale);
        animGroup.add(collar);

        const plume = makeMesh(`tube_worm_plume_${i + 1}`, plumeGeo, matPlume);
        plume.position.set(p3[0], p3[1], p3[2]);
        plume.quaternion.copy(quat);
        plume.scale.set(w.rScale, w.rScale * (0.94 + (i % 3) * 0.08), w.rScale);
        if (i === 0) markNamedPart(plume);
        animGroup.add(plume);
        wormNodes.push(plume);

        // Localized bioluminescent tip crown on hero plumes (<= 10% emissive budget)
        if (w.hero) {
            const tipOffset = 0.205 * S * w.rScale * (0.94 + (i % 3) * 0.08);
            const tipGlow = makeMesh(`tube_worm_biolume_${i + 1}`, tipGlowGeo, matGlow, false);
            tipGlow.position.set(
                p3[0] + dirVec.x * tipOffset,
                p3[1] + dirVec.y * tipOffset,
                p3[2] + dirVec.z * tipOffset
            );
            tipGlow.quaternion.copy(quat);
            tipGlow.scale.setScalar(w.rScale);
            animGroup.add(tipGlow);
        }
    }
    collarGeo.dispose();
    ringGeo.dispose();
    plumeGeo.dispose();
    tipGlowGeo.dispose();

    // Asymmetric hydrothermal sulfide vent chimney
    let chimneyNode = null;
    if (hasVentChimney) {
        const chH = L.chimneyH;
        const chimneyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, chH * 0.24], [0.18 * S, chH * 0.52],
            [0.15 * S, chH * 0.80], [0.13 * S, chH * 0.96], [0.095 * S, chH],
            [0.068 * S, chH * 0.90], [0, chH * 0.90]
        ], lodSeg(10, 8))));
        chimneyNode = markNamedPart(makeMesh('vent_sulfide_chimney', chimneyGeo, matBasalt));
        chimneyNode.position.set(L.chimneyX, 0.18 * S, L.chimneyZ);
        chimneyNode.rotation.set(0.05, 0.35, 0.06);
        animGroup.add(chimneyNode);

        // Stepped hydrothermal mineral flanges on chimney flank
        for (const [fi, fy, fr] of [[1, chH * 0.38, 0.19 * S], [2, chH * 0.68, 0.15 * S]]) {
            const flange = makeMesh(`vent_chimney_flange_${fi}`, makeSmoothBlob(fr, {
                wSeg: 10, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.24, scaleZ: 1.15, seed: 30 + fi
            }), matCrust);
            flange.position.set(L.chimneyX - 0.04 * S * fi, 0.18 * S + fy, L.chimneyZ - 0.02 * S);
            animGroup.add(flange);
        }

        const flueGlow = makeMesh('vent_chimney_flue_glow', makeSmoothBlob(0.064 * S, {
            wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 91
        }), matGlow, false);
        flueGlow.position.set(L.chimneyX - 0.03 * S, 0.18 * S + chH * 0.92, L.chimneyZ + 0.02 * S);
        animGroup.add(flueGlow);
    }

    // Hydrothermal vent limpet shells & faceted pyrite sulfide crystals
    if (hasMineralShells) {
        const limpetGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.062 * S, 0.018 * S],
            [0.042 * S, 0.040 * S], [0.018 * S, 0.054 * S], [0, 0.058 * S]
        ], 10);
        const limpetCoords = [
            [0.42 * S, 0.20 * S, 0.26 * S, 0.18, 0.4, -0.22],
            [0.32 * S, 0.25 * S, 0.34 * S, 0.24, 1.1, -0.14],
            [-0.28 * S, 0.23 * S, 0.36 * S, 0.22, 2.2, 0.18],
            [-0.46 * S, 0.22 * S, 0.04 * S, 0.08, 0.9, 0.30],
            [0.24 * S, 0.24 * S, -0.34 * S, -0.22, 1.8, -0.16]
        ];
        for (let li = 0; li < limpetCoords.length; li++) {
            const [lx, ly, lz, rx, ry, rz] = limpetCoords[li];
            const limpet = makeMesh(`vent_limpet_${li + 1}`, limpetGeo, matShell);
            limpet.position.set(lx, ly, lz);
            limpet.rotation.set(rx, ry, rz);
            limpet.scale.setScalar(0.82 + (li % 3) * 0.16);
            animGroup.add(limpet);
        }
        limpetGeo.dispose();

        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.048 * S, 0.06 * S],
            [0.036 * S, 0.15 * S], [0, 0.21 * S]
        ], 6)));
        const crystalCoords = [
            [0.44 * S, 0.18 * S, -0.28 * S, -0.24, 0.3, -0.32, 1.05],
            [0.50 * S, 0.16 * S, -0.18 * S, -0.14, 1.2, -0.44, 0.78],
            [-0.42 * S, 0.20 * S, 0.24 * S, 0.26, 2.1, 0.34, 0.92],
            [-0.14 * S, 0.22 * S, -0.46 * S, -0.36, 0.8, 0.14, 0.86]
        ];
        for (let ci = 0; ci < crystalCoords.length; ci++) {
            const [cx, cy, cz, rx, ry, rz, cs] = crystalCoords[ci];
            const crystal = makeMesh(`vent_sulfide_crystal_${ci + 1}`, crystalGeo, matCrystal);
            crystal.position.set(cx, cy, cz);
            crystal.rotation.set(rx, ry, rz);
            crystal.scale.setScalar(cs);
            animGroup.add(crystal);
        }
        crystalGeo.dispose();
    }

    // Standard sockets & analytical colliders
    addSocket('front_entry', animGroup, [0, 0.02 * S, L.rMound + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.08 * S, L.topY, 0.10 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    if (hasVentChimney) {
        addSocket('vfx_exhaust', animGroup, [L.chimneyX - 0.04 * S, 0.18 * S + L.chimneyH + 0.02 * S, L.chimneyZ + 0.02 * S], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });
    }

    addAutoCollider([moundMesh, crustLedge], { name: 'col_vent_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wormNodes, { name: 'col_worm_cluster', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    if (chimneyNode) {
        addAutoCollider(chimneyNode, { name: 'col_vent_chimney', type: 'capsule', parentNode: animGroup, layer: 'terrain' });
    }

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
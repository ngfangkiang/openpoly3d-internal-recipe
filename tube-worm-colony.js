// Asset: tube_worm_colony | Pack: underwater | OpenPoly3D V1.0 Recipe
// Deep-sea hydrothermal vent Riftia tube worm colony diorama with basalt reef mound,
// chitinous ringed stalks, crimson/bioluminescent gill plumes, and asymmetric sulfide chimney.

export const meta = {
    id: 'tube_worm_colony',
    name: 'Tube Worm Colony',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_night', 'biome_scatter', 'equippable_sockets'],
    sceneTags: ['underwater', 'hydrothermal_vent', 'tube_worm', 'coral_reef', 'deep_sea', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_crimson', options: ['abyssal_crimson', 'biolum_cyan', 'sulfur_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        colonyHeight: { type: 'number', group: 'proportion', default: 1.1, min: 0.8, max: 1.45, step: 0.05 },
        colonyDensity: { type: 'select', group: 'structure', default: 'balanced', options: ['sparse', 'balanced', 'lush'] },
        hasVentChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Crimson Colony', values: { colorway: 'abyssal_crimson', accentColor: '', colonyHeight: 1.1, colonyDensity: 'balanced', hasVentChimney: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Vent Cluster', values: { colorway: 'abyssal_crimson', accentColor: '', colonyHeight: 0.8, colonyDensity: 'sparse', hasVentChimney: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Giant Smoker Reef', values: { colorway: 'sulfur_amber', accentColor: '', colonyHeight: 1.45, colonyDensity: 'lush', hasVentChimney: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Abyss', values: { colorway: 'biolum_cyan', accentColor: '#00E5FF', colonyHeight: 1.2, colonyDensity: 'balanced', hasVentChimney: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Plume Bouquet', values: { colorway: 'sulfur_amber', accentColor: '#FF9E2C', colonyHeight: 1.3, colonyDensity: 'lush', hasVentChimney: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['abyssal_anglerfish', 'hydrothermal_black_smoker', 'bioluminescent_brain_coral', 'deep_sea_submersible'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_crimson', 'biolum_cyan', 'sulfur_amber'], 'abyssal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const colonyHeight = clamp(options.colonyHeight, 0.8, 1.45, 1.1);
    const colonyDensity = pick(options.colonyDensity, ['sparse', 'balanced', 'lush'], 'balanced');
    const hasVentChimney = options.hasVentChimney !== undefined ? Boolean(options.hasVentChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, colonyHeight, colonyDensity, hasVentChimney, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_crimson: {
            basalt: '#3D434F', crust: '#7D7462', tube: '#EFE6D5', collar: '#C7B69B',
            plume: '#D93848', plumeTip: '#FF6B5B', pyrite: '#CFA049', clam: '#E8E3D6',
            anemone: '#E87A5D', glow: '#FF6B35'
        },
        biolum_cyan: {
            basalt: '#323C4C', crust: '#5D6E7A', tube: '#E6ECEF', collar: '#A8BBC7',
            plume: '#1F9BB5', plumeTip: '#64E8FF', pyrite: '#7FA8C9', clam: '#DCE6EC',
            anemone: '#49B6D6', glow: '#00E5FF'
        },
        sulfur_amber: {
            basalt: '#43413E', crust: '#998354', tube: '#F2E7CF', collar: '#C9AD79',
            plume: '#E0682B', plumeTip: '#FFB74D', pyrite: '#D9A73E', clam: '#EBE2CE',
            anemone: '#D95B43', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const wormCount = colonyDensity === 'sparse' ? 6 : (colonyDensity === 'lush' ? 12 : 9);

    const L = strictLayout({
        S,
        rPlinth: 0.72 * S,
        plinthH: 0.14 * S,
        moundTopY: 0.34 * S,
        wormMaxH: colonyHeight * S,
        chimX: 0.30 * S,
        chimZ: -0.24 * S,
        chimH: (0.72 + colonyHeight * 0.34) * S,
        rChimBase: 0.23 * S,
        rChimTop: 0.105 * S,
        poolX: -0.34 * S,
        poolZ: 0.28 * S,
        rPool: 0.17 * S
    });

    const matBasalt = makeMat('mat_vent_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03, microKind: 'stone'
    });
    const matCrust = makeMat('mat_vent_crust', 'stone_mineral', {
        color: pal.crust, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matTube = makeMat('mat_worm_tube', 'organic_skin', {
        color: pal.tube, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone'
    });
    const matCollar = makeMat('mat_worm_collar', 'secondary_trim', {
        color: pal.collar, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone'
    });
    const matPlume = makeMat('mat_worm_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.40, metalness: 0.05, microKind: 'scales'
    });
    const matPlumeTip = makeMat('mat_worm_plume_tip', 'cloth_accent', {
        color: pal.plumeTip, roughness: 0.34, metalness: 0.06
    });
    const matPyrite = makeMat('mat_pyrite_crystal', 'metal_hardware', {
        color: pal.pyrite, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matClam = makeMat('mat_clam_shell', 'primary_surface', {
        color: pal.clam, roughness: 0.36, metalness: 0.08
    });
    const matAnemone = makeMat('mat_vent_anemone', 'organic_skin', {
        color: pal.anemone, roughness: 0.44, metalness: 0.04
    });
    const matBubble = makeMat('mat_vent_bubble', 'glass_clear', {
        color: '#9CE5F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_vent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    const poolDecalMat = makeCanvasDecal('mat_mineral_pool_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.08, cx, cy, rMax);
        grad.addColorStop(0.0, glowHex);
        grad.addColorStop(0.38, pal.crust);
        grad.addColorStop(0.75, '#4A5D68');
        grad.addColorStop(1.0, pal.basalt);
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);
        for (let i = 0; i < 4; i++) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rMax * (0.24 + i * 0.18), 0, Math.PI * 2);
            ctx2d.strokeStyle = i < 2 ? 'rgba(255, 240, 200, 0.45)' : 'rgba(40, 48, 56, 0.55)';
            ctx2d.lineWidth = w * 0.022;
            ctx2d.stroke();
        }
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_basalt) matByName.mat_vent_basalt.color.set(p.basalt);
        if (matByName.mat_vent_crust) matByName.mat_vent_crust.color.set(p.crust);
        if (matByName.mat_worm_tube) matByName.mat_worm_tube.color.set(p.tube);
        if (matByName.mat_worm_collar) matByName.mat_worm_collar.color.set(p.collar);
        if (matByName.mat_worm_plume) matByName.mat_worm_plume.color.set(p.plume);
        if (matByName.mat_worm_plume_tip) matByName.mat_worm_plume_tip.color.set(p.plumeTip);
        if (matByName.mat_pyrite_crystal) matByName.mat_pyrite_crystal.color.set(p.pyrite);
        if (matByName.mat_clam_shell) matByName.mat_clam_shell.color.set(p.clam);
        if (matByName.mat_vent_anemone) matByName.mat_vent_anemone.color.set(p.anemone);
        if (matByName.mat_vent_glow) {
            matByName.mat_vent_glow.color.set(g);
            setDayEmissive(matByName.mat_vent_glow, g, 0.28);
            setNightEmissive(matByName.mat_vent_glow, g, 1.55);
        }
        if (matByName.mat_mineral_pool_decal) {
            setDayEmissive(matByName.mat_mineral_pool_decal, g, 0.16);
            setNightEmissive(matByName.mat_mineral_pool_decal, g, 0.85);
        }
    });

    // 1. Primary Basalt Diorama Plinth & Porous Hydrothermal Reef Mound
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.94, L.plinthH * 0.78],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('vent_basalt_plinth', makeLatheProfile(plinthProfile, 18), matBasalt));
    animGroup.add(plinthMesh);

    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.20 * S, 0], r: 0.42 * S },
        { op: 'add', pos: [-0.22 * S, 0.18 * S, -0.14 * S], r: 0.28 * S },
        { op: 'add', pos: [0.24 * S, 0.17 * S, 0.16 * S], r: 0.26 * S },
        { op: 'add', pos: [0.22 * S, 0.22 * S, -0.20 * S], r: 0.27 * S },
        { op: 'add', pos: [-0.14 * S, 0.16 * S, 0.24 * S], r: 0.23 * S },
        { op: 'sub', pos: [-0.34 * S, 0.28 * S, 0.28 * S], r: 0.16 * S },
        { op: 'sub', pos: [0.06 * S, 0.14 * S, 0.44 * S], r: 0.14 * S },
        { op: 'sub', pos: [-0.38 * S, 0.22 * S, -0.26 * S], r: 0.13 * S }
    ], { resolution: 20, blend: 0.12 * S, noiseAmp: 0.025 * S, noiseFreq: 5.5, creaseAO: 0.26 });
    moundGeo.computeBoundingBox();
    const moundMinY = moundGeo.boundingBox ? moundGeo.boundingBox.min.y : 0;
    const moundMesh = markNamedPart(makeMesh('vent_basalt_mound', moundGeo, matBasalt));
    moundMesh.position.set(0, Math.max(0.02 * S, L.plinthH * 0.35 - moundMinY), 0);
    animGroup.add(moundMesh);

    const crustLedgeSpecs = [
        { name: 'vent_crust_ledge_f', pos: [0.08 * S, L.plinthH + 0.03 * S, 0.38 * S], r: 0.16 * S, sx: 1.35, sy: 0.58, sz: 1.05, rotY: 0.3 },
        { name: 'vent_crust_ledge_bl', pos: [-0.36 * S, L.plinthH + 0.05 * S, -0.26 * S], r: 0.18 * S, sx: 1.2, sy: 0.72, sz: 1.15, rotY: -0.6 },
        { name: 'vent_crust_ledge_br', pos: [0.36 * S, L.plinthH + 0.04 * S, 0.24 * S], r: 0.15 * S, sx: 1.15, sy: 0.62, sz: 1.25, rotY: 0.9 }
    ];
    for (const cl of crustLedgeSpecs) {
        const g = makeSmoothBlob(cl.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: cl.sx, scaleY: cl.sy, scaleZ: cl.sz });
        const m = makeMesh(cl.name, g, matCrust);
        m.position.set(cl.pos[0], cl.pos[1], cl.pos[2]);
        m.rotation.set((rand() - 0.5) * 0.08, cl.rotY, (rand() - 0.5) * 0.08);
        animGroup.add(m);
    }

    // Thermal mineral pool basin on front-left terrace (clean flat top for circular mineral decal)
    const poolBasinProfile = [
        [0, 0],
        [L.rPool * 1.12, 0],
        [L.rPool * 1.08, 0.055 * S],
        [L.rPool * 0.96, 0.085 * S],
        [0, 0.085 * S]
    ];
    const poolBasin = markNamedPart(makeMesh('vent_mineral_pool_basin', makeLatheProfile(poolBasinProfile, 14), matCrust));
    poolBasin.position.set(L.poolX, L.plinthH - 0.015 * S, L.poolZ);
    animGroup.add(poolBasin);
    mountSurfaceDecal('vent_mineral_pool_surface', poolBasin, poolDecalMat, [L.rPool * 1.62, L.rPool * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Hero Tube Worm Bouquet (Curved Chitin Stalks + Growth Collars + Branchial Gill Plumes)
    const wormGroup = markNamedPart(new THREE.Group());
    wormGroup.name = 'tube_worm_cluster';
    animGroup.add(wormGroup);

    const collarProfile = [
        [0, -0.022 * S],
        [0.032 * S, -0.022 * S],
        [0.056 * S, -0.006 * S],
        [0.062 * S, 0.006 * S],
        [0.044 * S, 0.022 * S],
        [0, 0.022 * S]
    ];
    const collarGeoTemplate = makeLatheProfile(collarProfile, 8);

    const plumeProfile = [
        [0, -0.02 * S],
        [0.036 * S, 0.0],
        [0.068 * S, 0.045 * S],
        [0.052 * S, 0.072 * S],
        [0.074 * S, 0.115 * S],
        [0.054 * S, 0.145 * S],
        [0.062 * S, 0.185 * S],
        [0.032 * S, 0.228 * S],
        [0, 0.245 * S]
    ];
    const plumeGeoTemplate = makeLatheProfile(plumeProfile, 9);

    const wormSpecs = [
        { x: -0.02, z: 0.02, hFrac: 1.00, rScale: 1.12, leanX: -0.10, leanZ: 0.14, twist: 0.05 },
        { x: -0.14, z: -0.06, hFrac: 0.88, rScale: 1.02, leanX: -0.22, leanZ: -0.08, twist: -0.06 },
        { x: 0.12, z: 0.09, hFrac: 0.82, rScale: 0.98, leanX: 0.18, leanZ: 0.16, twist: 0.05 },
        { x: -0.08, z: 0.16, hFrac: 0.72, rScale: 0.92, leanX: -0.12, leanZ: 0.25, twist: -0.04 },
        { x: 0.06, z: -0.15, hFrac: 0.78, rScale: 0.94, leanX: 0.08, leanZ: -0.22, twist: 0.04 },
        { x: -0.22, z: 0.06, hFrac: 0.62, rScale: 0.84, leanX: -0.28, leanZ: 0.10, twist: 0.06 },
        { x: 0.20, z: -0.02, hFrac: 0.68, rScale: 0.88, leanX: 0.26, leanZ: -0.02, twist: -0.05 },
        { x: -0.04, z: -0.24, hFrac: 0.66, rScale: 0.85, leanX: -0.08, leanZ: -0.28, twist: 0.05 },
        { x: 0.15, z: 0.20, hFrac: 0.56, rScale: 0.80, leanX: 0.20, leanZ: 0.26, twist: -0.04 },
        { x: -0.24, z: -0.16, hFrac: 0.54, rScale: 0.78, leanX: -0.30, leanZ: -0.20, twist: 0.04 },
        { x: 0.02, z: 0.25, hFrac: 0.48, rScale: 0.74, leanX: 0.04, leanZ: 0.30, twist: -0.03 },
        { x: -0.16, z: 0.22, hFrac: 0.45, rScale: 0.72, leanX: -0.22, leanZ: 0.26, twist: 0.03 }
    ];

    const upVec = new THREE.Vector3(0, 1, 0);
    const tmpDir = new THREE.Vector3();
    const tmpQuat = new THREE.Quaternion();
    let highestWormY = L.moundTopY + 0.5 * S;

    for (let i = 0; i < wormCount; i++) {
        const ws = wormSpecs[i];
        const baseX = ws.x * S;
        const baseZ = ws.z * S;
        const baseY = L.plinthH + 0.08 * S;
        const h = L.wormMaxH * ws.hFrac;
        const rBase = 0.044 * S * ws.rScale;
        const rMid = 0.036 * S * ws.rScale;
        const rTop = 0.048 * S * ws.rScale;

        const p0 = [baseX, baseY, baseZ];
        const p1 = [baseX + (ws.leanX * 0.28 + ws.twist) * S, baseY + h * 0.34, baseZ + (ws.leanZ * 0.28 - ws.twist) * S];
        const p2 = [baseX + (ws.leanX * 0.76 - ws.twist * 0.6) * S, baseY + h * 0.70, baseZ + (ws.leanZ * 0.76 + ws.twist * 0.6) * S];
        const p3 = [baseX + ws.leanX * S, baseY + h, baseZ + ws.leanZ * S];

        const stalkGeo = makeTaperedTube([p0, p1, p2, p3], [rBase * 1.15, rMid, rMid * 1.06, rTop], 10, 8, { capEnds: true });
        const stalk = makeMesh(`tube_worm_stalk_${i + 1}`, stalkGeo, matTube);
        wormGroup.add(stalk);

        // Chitin growth collars along upper and middle stalk
        const collarAnchors = [
            { a: p1, b: p2, frac: 0.55, sc: ws.rScale * 0.92 },
            { a: p2, b: p3, frac: 0.92, sc: ws.rScale * 1.06 }
        ];
        for (let ci = 0; ci < collarAnchors.length; ci++) {
            const ca = collarAnchors[ci];
            const cx = ca.a[0] + (ca.b[0] - ca.a[0]) * ca.frac;
            const cy = ca.a[1] + (ca.b[1] - ca.a[1]) * ca.frac;
            const cz = ca.a[2] + (ca.b[2] - ca.a[2]) * ca.frac;
            tmpDir.set(ca.b[0] - ca.a[0], ca.b[1] - ca.a[1], ca.b[2] - ca.a[2]).normalize();
            tmpQuat.setFromUnitVectors(upVec, tmpDir);
            const collar = makeMesh(`tube_worm_collar_${i + 1}_${ci + 1}`, collarGeoTemplate, matCollar);
            collar.position.set(cx, cy, cz);
            collar.quaternion.copy(tmpQuat);
            collar.scale.setScalar(ca.sc);
            wormGroup.add(collar);
        }

        // Branchial crimson/bioluminescent gill plume emerging from tube aperture
        tmpDir.set(p3[0] - p2[0], p3[1] - p2[1], p3[2] - p2[2]).normalize();
        tmpQuat.setFromUnitVectors(upVec, tmpDir);
        const plumeScale = ws.rScale * (0.92 + (i % 3) * 0.08);
        const plume = makeMesh(`tube_worm_plume_${i + 1}`, plumeGeoTemplate, matPlume);
        plume.position.set(p3[0] - tmpDir.x * 0.015 * S, p3[1] - tmpDir.y * 0.015 * S, p3[2] - tmpDir.z * 0.015 * S);
        plume.quaternion.copy(tmpQuat);
        plume.scale.setScalar(plumeScale);
        wormGroup.add(plume);

        // Glowing bioluminescent plume crown bulb (localized <= 10% emissive accent)
        const crownOffset = 0.215 * S * plumeScale;
        const crownX = p3[0] + tmpDir.x * crownOffset;
        const crownY = p3[1] + tmpDir.y * crownOffset;
        const crownZ = p3[2] + tmpDir.z * crownOffset;
        const crownGeo = makeSmoothBlob(0.030 * S * plumeScale, { wSeg: 7, hSeg: 6, amp: 0.10, scaleY: 1.35 });
        const crownMat = i % 2 === 0 ? matGlow : matPlumeTip;
        const crown = makeMesh(`tube_worm_crown_${i + 1}`, crownGeo, crownMat, false);
        crown.position.set(crownX, crownY, crownZ);
        crown.quaternion.copy(tmpQuat);
        wormGroup.add(crown);

        if (crownY + 0.05 * S > highestWormY) highestWormY = crownY + 0.05 * S;
    }
    collarGeoTemplate.dispose();
    plumeGeoTemplate.dispose();

    // 3. Secondary Vent Fauna: Stylized Bivalve Clams & Plump Sea Anemones
    const clamShellGeo = makeSmoothBlob(0.075 * S, { wSeg: 9, hSeg: 7, amp: 0.08, scaleX: 1.35, scaleY: 0.65, scaleZ: 0.92 });
    const clamPlacements = [
        { pos: [-0.08 * S, L.plinthH + 0.05 * S, 0.44 * S], rotY: 0.35, sc: 1.05 },
        { pos: [0.06 * S, L.plinthH + 0.04 * S, 0.48 * S], rotY: -0.45, sc: 0.85 },
        { pos: [-0.40 * S, L.plinthH + 0.06 * S, -0.06 * S], rotY: 1.35, sc: 0.95 },
        { pos: [0.28 * S, L.plinthH + 0.05 * S, 0.34 * S], rotY: -0.90, sc: 0.90 }
    ];
    for (let ci = 0; ci < clamPlacements.length; ci++) {
        const cp = clamPlacements[ci];
        const clam = makeMesh(`vent_clam_${ci + 1}`, clamShellGeo, matClam);
        clam.position.set(cp.pos[0], cp.pos[1], cp.pos[2]);
        clam.rotation.set(0.18, cp.rotY, (rand() - 0.5) * 0.14);
        clam.scale.setScalar(cp.sc);
        animGroup.add(clam);
    }
    clamShellGeo.dispose();

    const anemBaseProfile = [
        [0, 0],
        [0.062 * S, 0],
        [0.050 * S, 0.048 * S],
        [0.068 * S, 0.082 * S],
        [0.045 * S, 0.095 * S],
        [0, 0.092 * S]
    ];
    const anemBaseGeo = makeLatheProfile(anemBaseProfile, 10);
    const anemCrownGeo = makeSmoothBlob(0.056 * S, { wSeg: 9, hSeg: 7, amp: 0.22, freq: 5.0, scaleY: 0.65 });
    const anemPositions = [
        { pos: [-0.42 * S, L.plinthH + 0.02 * S, -0.26 * S], sc: 1.05 },
        { pos: [0.42 * S, L.plinthH + 0.01 * S, 0.14 * S], sc: 0.88 }
    ];
    for (let ai = 0; ai < anemPositions.length; ai++) {
        const ap = anemPositions[ai];
        const ab = makeMesh(`vent_anemone_base_${ai + 1}`, anemBaseGeo, matAnemone);
        ab.position.set(ap.pos[0], ap.pos[1], ap.pos[2]);
        ab.scale.setScalar(ap.sc);
        const ac = makeMesh(`vent_anemone_crown_${ai + 1}`, anemCrownGeo, matPlumeTip);
        ac.position.set(ap.pos[0], ap.pos[1] + 0.095 * S * ap.sc, ap.pos[2]);
        ac.scale.setScalar(ap.sc);
        animGroup.add(ab, ac);
    }
    anemBaseGeo.dispose();
    anemCrownGeo.dispose();

    // 4. Hero Asymmetric Hydrothermal Sulfide Chimney, Pyrite Crystals & Thermal Bubbles
    const chimGroup = markNamedPart(new THREE.Group());
    chimGroup.name = 'hydrothermal_chimney_assembly';
    let chimTopY = L.moundTopY + 0.3 * S;

    if (hasVentChimney) {
        animGroup.add(chimGroup);
        const chimBaseY = L.plinthH + 0.02 * S;
        chimTopY = chimBaseY + L.chimH;
        const chimProfile = [
            [0, 0],
            [L.rChimBase, 0],
            [L.rChimBase * 0.92, L.chimH * 0.20],
            [L.rChimBase * 0.78, L.chimH * 0.42],
            [L.rChimBase * 0.86, L.chimH * 0.50],
            [L.rChimBase * 0.66, L.chimH * 0.74],
            [L.rChimTop * 1.18, L.chimH * 0.92],
            [L.rChimTop, L.chimH],
            [L.rChimTop * 0.62, L.chimH],
            [L.rChimTop * 0.46, L.chimH - 0.14 * S],
            [0, L.chimH - 0.14 * S]
        ];
        const chimney = markNamedPart(makeMesh('vent_sulfide_chimney', makeLatheProfile(chimProfile, 14), matBasalt));
        chimney.position.set(L.chimX, chimBaseY, L.chimZ);
        chimGroup.add(chimney);

        // Mineral sulfide crust collar around mid-chimney
        const chimRingProfile = [
            [0, -0.03 * S],
            [L.rChimBase * 0.88, -0.03 * S],
            [L.rChimBase * 0.96, 0.0],
            [L.rChimBase * 0.84, 0.035 * S],
            [0, 0.035 * S]
        ];
        const chimRing = makeMesh('vent_chimney_mineral_ring', makeLatheProfile(chimRingProfile, 12), matCrust);
        chimRing.position.set(L.chimX, chimBaseY + L.chimH * 0.48, L.chimZ);
        chimRing.rotation.set(0.06, 0, -0.08);
        chimGroup.add(chimRing);

        // Glowing hydrothermal magma-mineral throat core seated inside recessed caldera
        const throatCore = makeMesh('vent_caldera_glow_core', makeSmoothBlob(L.rChimTop * 0.58, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.65 }), matGlow, false);
        throatCore.position.set(L.chimX, chimTopY - 0.095 * S, L.chimZ);
        chimGroup.add(throatCore);

        // Faceted pyrite mineral crystal spires around chimney base (adds metallic specular contrast)
        const crystalProfile = [
            [0, 0],
            [0.048 * S, 0],
            [0.056 * S, 0.04 * S],
            [0.044 * S, 0.16 * S],
            [0, 0.22 * S]
        ];
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile, 6)));
        const crystalPlacements = [
            { pos: [L.chimX + 0.18 * S, chimBaseY + 0.03 * S, L.chimZ + 0.08 * S], rot: [0.22, 0.4, -0.32], sc: 1.15 },
            { pos: [L.chimX + 0.14 * S, chimBaseY + 0.05 * S, L.chimZ - 0.14 * S], rot: [-0.28, 1.2, -0.24], sc: 0.92 },
            { pos: [L.chimX - 0.06 * S, chimBaseY + 0.06 * S, L.chimZ - 0.21 * S], rot: [-0.34, 0.2, 0.14], sc: 0.85 },
            { pos: [-0.28 * S, L.plinthH + 0.06 * S, -0.34 * S], rot: [-0.20, -0.5, 0.28], sc: 0.95 }
        ];
        for (let ki = 0; ki < crystalPlacements.length; ki++) {
            const kp = crystalPlacements[ki];
            const cMesh = makeMesh(`vent_pyrite_crystal_${ki + 1}`, crystalGeo, matPyrite);
            cMesh.position.set(kp.pos[0], kp.pos[1], kp.pos[2]);
            cMesh.rotation.set(kp.rot[0], kp.rot[1], kp.rot[2]);
            cMesh.scale.setScalar(kp.sc);
            chimGroup.add(cMesh);
        }
        crystalGeo.dispose();

        // Rising glossy hydrothermal gas bubbles above caldera (VFX allowFloat)
        const bubbleSpecs = [
            { pos: [L.chimX - 0.02 * S, chimTopY + 0.07 * S, L.chimZ + 0.01 * S], r: 0.044 * S },
            { pos: [L.chimX + 0.04 * S, chimTopY + 0.17 * S, L.chimZ - 0.02 * S], r: 0.032 * S },
            { pos: [L.chimX - 0.01 * S, chimTopY + 0.26 * S, L.chimZ + 0.03 * S], r: 0.024 * S }
        ];
        for (let bi = 0; bi < bubbleSpecs.length; bi++) {
            const bs = bubbleSpecs[bi];
            const bMesh = makeMesh(`vent_thermal_bubble_${bi + 1}`, makeSmoothBlob(bs.r, { wSeg: 9, hSeg: 7, amp: 0.05 }), matBubble, false);
            bMesh.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
            bMesh.userData.allowFloat = true;
            chimGroup.add(bMesh);
        }
    }

    // 5. Sockets & Analytical Colliders
    const topAnchorY = Math.max(highestWormY, chimTopY) + 0.06 * S;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    if (hasVentChimney) {
        addSocket('vfx_exhaust', animGroup, [L.chimX, chimTopY + 0.02 * S, L.chimZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    }

    addAutoCollider([plinthMesh, moundMesh, poolBasin], { name: 'col_vent_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wormGroup, { name: 'col_tube_worm_cluster', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    if (hasVentChimney) {
        addAutoCollider(chimGroup, { name: 'col_vent_chimney', type: 'capsule', parentNode: animGroup, layer: 'terrain' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
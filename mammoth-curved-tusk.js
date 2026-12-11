// Asset: mammoth_curved_tusk | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Blueprint: Sculpted helical-curved mammoth ivory tusk & fractured companion stub anchored in frosted permafrost basalt with tribal bands & glacial crystals.
// Rig: static_diorama (bottom-center, bottom-only alignment, terrain + prop auto-colliders).

export const meta = {
    id: 'mammoth_curved_tusk',
    name: 'Mammoth Curved Tusk',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'frost_crystals', 'night_glow', 'equippable_sockets'],
    sceneTags: ['mammoth', 'tusk', 'ivory', 'fossil', 'arctic', 'tundra', 'prehistoric', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_ivory', options: ['ancient_ivory', 'glacial_amber', 'obsidian_permafrost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tuskCurve: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasTribalBandsAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ancient Ivory Tusk',
            values: { colorway: 'ancient_ivory', accentColor: '', tuskCurve: 1.0, hasTribalBandsAndCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Tundra Fossil',
            values: { colorway: 'ancient_ivory', accentColor: '', tuskCurve: 0.80, hasTribalBandsAndCrystals: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Colossal Amber Tusk',
            values: { colorway: 'glacial_amber', accentColor: '', tuskCurve: 1.25, hasTribalBandsAndCrystals: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Runic Frost Relic',
            values: { colorway: 'obsidian_permafrost', accentColor: '#00E5FF', tuskCurve: 1.05, hasTribalBandsAndCrystals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Sweeping Ivory',
            values: { colorway: 'glacial_amber', accentColor: '#FF9E2C', tuskCurve: 1.20, hasTribalBandsAndCrystals: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['frozen_mammoth_ribcage', 'arctic_ice_monolith', 'nordic_bone_totem', 'tundra_frost_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_ivory', 'glacial_amber', 'obsidian_permafrost'], 'ancient_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tuskCurve = clamp(options.tuskCurve, 0.75, 1.30, 1.0);
    const hasTribalBandsAndCrystals = options.hasTribalBandsAndCrystals !== undefined ? Boolean(options.hasTribalBandsAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, tuskCurve, hasTribalBandsAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ancient_ivory: {
            ivory: '#EFE4CC', ivoryRoot: '#CBB694', stone: '#687382',
            snow: '#EEF5FB', metal: '#C89B4B', leather: '#5A3A22',
            lichen: '#5F7F63', ice: '#8FD3F4', glow: '#00E5FF'
        },
        glacial_amber: {
            ivory: '#E8CFA2', ivoryRoot: '#B8915E', stone: '#606B7A',
            snow: '#EBF2F8', metal: '#B87C3E', leather: '#4D301C',
            lichen: '#6B8258', ice: '#A2DDF7', glow: '#FF9E2C'
        },
        obsidian_permafrost: {
            ivory: '#E2E7EE', ivoryRoot: '#9FAAB8', stone: '#454D5A',
            snow: '#DCE9F5', metal: '#8E9EAD', leather: '#3B3238',
            lichen: '#4C736B', ice: '#72C8F2', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ancient_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tuskCurve,
        hasTribalBandsAndCrystals,
        rTuskBase: 0.165 * S,
        rTuskTip: 0.013 * S,
        rStubBase: 0.118 * S,
        rStubTip: 0.072 * S,
        baseRx: 0.74 * S,
        baseRy: 0.22 * S,
        baseRz: 0.64 * S,
        moundY: 0.17 * S
    });

    const matIvory = makeMat('mat_tusk_ivory', 'primary_surface', {
        color: pal.ivory, roughness: 0.44, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.68, aoTop: 1.0,
        weathering: roleProfile.weatheringPreset
    });
    const matIvoryRoot = makeMat('mat_tusk_root', 'secondary_trim', {
        color: pal.ivoryRoot, roughness: 0.58, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.62, aoTop: 0.98
    });
    const matStone = makeMat('mat_tundra_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', aoMode: 'cool', aoBottom: 0.58, aoTop: 0.98
    });
    const matSnow = makeMat('mat_tundra_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.86, metalness: 0.02,
        aoMode: 'cool', aoBottom: 0.78, aoTop: 1.0
    });
    const matMetal = makeMat('mat_tribal_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_tribal_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm'
    });
    const matLichen = makeMat('mat_tundra_lichen', 'primary_surface', {
        color: pal.lichen, roughness: 0.84, metalness: 0.02,
        aoMode: 'cool', aoBottom: 0.62, aoTop: 0.96
    });
    const matIce = makeMat('mat_frost_crystal', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.14, hdrClearcoat: 0.85,
        transparent: true, opacity: 0.80, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_frost_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    const matRuneDecal = makeCanvasDecal('mat_tundra_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 18;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        // Outer diamond rune frame
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.08);
        ctx2d.lineTo(w * 0.88, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.92);
        ctx2d.lineTo(w * 0.12, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        // Inner twin curved tusk glyph
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.64);
        ctx2d.quadraticCurveTo(w * 0.24, h * 0.38, w * 0.46, h * 0.26);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.66, h * 0.64);
        ctx2d.quadraticCurveTo(w * 0.76, h * 0.38, w * 0.54, h * 0.26);
        ctx2d.stroke();
        // Central permafrost star dot
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.58, 22, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.32, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tusk_ivory) matByName.mat_tusk_ivory.color.set(p.ivory);
        if (matByName.mat_tusk_root) matByName.mat_tusk_root.color.set(p.ivoryRoot);
        if (matByName.mat_tundra_stone) matByName.mat_tundra_stone.color.set(p.stone);
        if (matByName.mat_tundra_snow) matByName.mat_tundra_snow.color.set(p.snow);
        if (matByName.mat_tribal_metal) matByName.mat_tribal_metal.color.set(p.metal);
        if (matByName.mat_tribal_leather) matByName.mat_tribal_leather.color.set(p.leather);
        if (matByName.mat_tundra_lichen) matByName.mat_tundra_lichen.color.set(p.lichen);
        if (matByName.mat_frost_crystal) matByName.mat_frost_crystal.color.set(p.ice);
        if (matByName.mat_frost_core_glow) {
            matByName.mat_frost_core_glow.color.set(g);
            setDayEmissive(matByName.mat_frost_core_glow, g, 0.18);
            setNightEmissive(matByName.mat_frost_core_glow, g, 1.45);
        }
        if (matByName.mat_tundra_rune_decal) {
            setDayEmissive(matByName.mat_tundra_rune_decal, g, 0.12);
            setNightEmissive(matByName.mat_tundra_rune_decal, g, 1.25);
        }
    });

    // ---- 1. Permafrost Basalt Mound & Snowdrifts ----
    const baseRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, L.moundY, -0.04 * S], rx: L.baseRx, ry: L.baseRy, rz: L.baseRz },
        { op: 'add', pos: [-0.36 * S, L.moundY + 0.06 * S, -0.22 * S], rx: 0.44 * S, ry: 0.27 * S, rz: 0.42 * S },
        { op: 'add', pos: [0.34 * S, L.moundY + 0.02 * S, -0.08 * S], rx: 0.36 * S, ry: 0.21 * S, rz: 0.35 * S },
        { op: 'add', pos: [0.02 * S, L.moundY - 0.04 * S, 0.34 * S], rx: 0.50 * S, ry: 0.16 * S, rz: 0.34 * S }
    ], { resolution: 22, blend: 0.16, noiseAmp: 0.024, noiseFreq: 3.2, seed: 41 })));
    const baseRock = markNamedPart(makeMesh('tundra_permafrost_base', baseRockGeo, matStone));
    animGroup.add(baseRock);

    const snowConfigs = [
        [1, -0.18 * S, 0.33 * S, -0.28 * S, 0.30 * S, 1.35, 0.46, 1.15, 0.10],
        [2, 0.18 * S, 0.31 * S, -0.22 * S, 0.26 * S, 1.25, 0.44, 1.10, -0.14],
        [3, -0.04 * S, 0.25 * S, 0.32 * S, 0.28 * S, 1.45, 0.36, 1.05, 0.06]
    ];
    for (const [si, sx, sy, sz, rSnow, scX, scY, scZ, ry] of snowConfigs) {
        const sGeo = makeSmoothBlob(rSnow, { wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.08, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: 100 + si * 7 });
        const sMesh = makeMesh(`tundra_snow_drift_${si}`, sGeo, matSnow);
        sMesh.position.set(sx, sy, sz);
        sMesh.rotation.set((rand() - 0.5) * 0.06, ry, (rand() - 0.5) * 0.06);
        animGroup.add(sMesh);
    }

    // ---- 2. Hero Mammoth Curved Tusk (Helical S-Curve) ----
    const C = L.tuskCurve;
    const tuskCtrlPts = [
        new THREE.Vector3(-0.38 * S, 0.12 * S, -0.26 * S),
        new THREE.Vector3(-0.31 * S, 0.28 * S, 0.04 * S),
        new THREE.Vector3(-0.20 * S, 0.38 * S, 0.38 * S * C),
        new THREE.Vector3(-0.02 * S, 0.58 * S * C, 0.66 * S * C),
        new THREE.Vector3(0.16 * S, 0.92 * S * C, 0.66 * S * C),
        new THREE.Vector3(0.20 * S, 1.28 * S * C, 0.42 * S * C),
        new THREE.Vector3(0.08 * S, 1.48 * S * C, 0.16 * S * C)
    ];
    const tuskCurve3 = new THREE.CatmullRomCurve3(tuskCtrlPts, false, 'centripetal', 0.5);
    const evalTuskRadius = (u) => {
        const t = Math.max(0, Math.min(1, u));
        return L.rTuskBase * Math.pow(1 - t * 0.91, 0.88) + L.rTuskTip * t;
    };

    const sampleCount = 16;
    const tuskPts = [];
    const tuskRadii = [];
    for (let i = 0; i <= sampleCount; i++) {
        const u = i / sampleCount;
        const p = tuskCurve3.getPoint(u);
        tuskPts.push([p.x, p.y, p.z]);
        tuskRadii.push(evalTuskRadius(u));
    }

    const primaryTuskGeo = makeTaperedTube(tuskPts, tuskRadii, lodSeg(30, 18), lodSeg(14, 10), {
        profile: 'round', capEnds: true
    });
    const primaryTusk = markNamedPart(makeMesh('mammoth_tusk_primary', primaryTuskGeo, matIvory));
    animGroup.add(primaryTusk);

    // Sculpted bone root socket collar where tusk emerges from permafrost
    const upY = new THREE.Vector3(0, 1, 0);
    const rootU = 0.11;
    const rootPos = tuskCurve3.getPoint(rootU);
    const rootTan = tuskCurve3.getTangent(rootU).normalize();
    const rRootCollar = evalTuskRadius(rootU);
    const collarGeo = makeLatheProfile([
        [0, -0.09 * S],
        [rRootCollar + 0.045 * S, -0.09 * S],
        [rRootCollar + 0.036 * S, -0.02 * S],
        [rRootCollar + 0.022 * S, 0.05 * S],
        [rRootCollar + 0.010 * S, 0.09 * S],
        [0, 0.09 * S]
    ], lodSeg(14, 10), null, 38);
    const rootCollar = markNamedPart(makeMesh('tusk_root_socket_collar', collarGeo, matIvoryRoot));
    rootCollar.position.copy(rootPos);
    rootCollar.quaternion.setFromUnitVectors(upY, rootTan);
    animGroup.add(rootCollar);

    // Natural ivory growth rings along the curved tusk
    const ringUs = [0.19, 0.34, 0.52, 0.72];
    for (const [ri, ru] of ringUs.entries()) {
        const rp = tuskCurve3.getPoint(ru);
        const rt = tuskCurve3.getTangent(ru).normalize();
        const rHere = evalTuskRadius(ru);
        const rOut = rHere + 0.0085 * S;
        const hRing = 0.018 * S;
        const ringGeo = makeLatheProfile([
            [0, -hRing], [rHere * 0.94, -hRing], [rOut, -hRing * 0.35],
            [rOut, hRing * 0.35], [rHere * 0.94, hRing], [0, hRing]
        ], lodSeg(12, 8));
        const ringMesh = makeMesh(`tusk_growth_ring_${ri + 1}`, ringGeo, matIvoryRoot);
        ringMesh.position.copy(rp);
        ringMesh.quaternion.setFromUnitVectors(upY, rt);
        animGroup.add(ringMesh);
    }

    // ---- 3. Asymmetric Fractured Companion Tusk Stub ----
    const stubCtrlPts = [
        new THREE.Vector3(0.34 * S, 0.10 * S, -0.12 * S),
        new THREE.Vector3(0.42 * S, 0.26 * S, 0.06 * S),
        new THREE.Vector3(0.48 * S, 0.40 * S, 0.24 * S)
    ];
    const stubCurve3 = new THREE.CatmullRomCurve3(stubCtrlPts);
    const stubPts = [];
    const stubRadii = [];
    for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        const p = stubCurve3.getPoint(u);
        stubPts.push([p.x, p.y, p.z]);
        stubRadii.push(L.rStubBase * (1 - u) + L.rStubTip * u);
    }
    const stubMesh = markNamedPart(makeMesh('mammoth_tusk_stub', makeTaperedTube(stubPts, stubRadii, lodSeg(12, 8), lodSeg(12, 8), { profile: 'round', capEnds: true }), matIvory));
    animGroup.add(stubMesh);

    const stubEndPos = stubCurve3.getPoint(1);
    const stubEndTan = stubCurve3.getTangent(1).normalize();
    const fracGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.025 * S], [L.rStubTip * 1.02, -0.02 * S],
        [L.rStubTip * 0.86, 0.022 * S], [L.rStubTip * 0.45, 0.055 * S], [0, 0.068 * S]
    ], 7)));
    const stubCap = makeMesh('mammoth_stub_fracture_cap', fracGeo, matIvoryRoot);
    stubCap.position.copy(stubEndPos);
    stubCap.quaternion.setFromUnitVectors(upY, stubEndTan);
    animGroup.add(stubCap);

    // ---- 4. Chiseled Basalt Boulders, Lichen & Carved Runestone (4-View Detail) ----
    const boulderSpecs = [
        [1, -0.58 * S, 0.16 * S, -0.34 * S, 0.22 * S, 1.15, 0.92, 1.05],
        [2, 0.52 * S, 0.14 * S, -0.30 * S, 0.20 * S, 1.20, 0.84, 0.96],
        [3, -0.46 * S, 0.13 * S, 0.26 * S, 0.18 * S, 1.10, 0.78, 1.12],
        [4, 0.06 * S, 0.17 * S, -0.52 * S, 0.24 * S, 1.32, 0.88, 0.95]
    ];
    for (const [bi, bx, by, bz, rRock, sx, sy, sz] of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
            wSeg: 8, hSeg: 6, amp: 0.15, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 200 + bi * 13
        })));
        const bMesh = makeMesh(`tundra_rock_cluster_${bi}`, bGeo, matStone);
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.18, bi * 1.1, (rand() - 0.5) * 0.18);
        animGroup.add(bMesh);
    }

    const runestone = markNamedPart(makeMesh('tundra_runestone_slab', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, 0.12 * S, 0.032 * S, 2, 2.4, 0.88)), matStone));
    runestone.position.set(0.38 * S, 0.30 * S, 0.28 * S);
    runestone.rotation.set(-0.10, 0.44, 0.04);
    animGroup.add(runestone);
    mountSurfaceDecal('tundra_rune_decal', runestone, matRuneDecal, [0.22 * S, 0.28 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    const lichenSpots = [
        [1, -0.26 * S, 0.34 * S, -0.42 * S, 0.11 * S],
        [2, 0.28 * S, 0.27 * S, -0.34 * S, 0.10 * S],
        [3, -0.32 * S, 0.24 * S, 0.18 * S, 0.095 * S]
    ];
    for (const [li, lx, ly, lz, rLich] of lichenSpots) {
        const lGeo = makeSmoothBlob(rLich, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.42, scaleZ: 1.1, seed: 310 + li * 9 });
        const lMesh = makeMesh(`tundra_lichen_${li}`, lGeo, matLichen);
        lMesh.position.set(lx, ly, lz);
        animGroup.add(lMesh);
    }

    const pebbleSpots = [
        [1, -0.14 * S, 0.19 * S, 0.52 * S, 0.055 * S],
        [2, 0.16 * S, 0.18 * S, 0.48 * S, 0.048 * S],
        [3, 0.50 * S, 0.16 * S, 0.08 * S, 0.052 * S]
    ];
    for (const [pi, px, py, pz, rPeb] of pebbleSpots) {
        const pGeo = makeFaceted(makeSmoothBlob(rPeb, { wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.0, seed: 420 + pi * 5 }));
        const pMesh = makeMesh(`tundra_pebble_${pi}`, pGeo, pi === 2 ? matIvoryRoot : matStone);
        pMesh.position.set(px, py, pz);
        animGroup.add(pMesh);
    }

    // ---- 5. Optional Tribal Metal Bands, Leather Wraps, Talisman & Glacial Crystals ----
    if (L.hasTribalBandsAndCrystals) {
        const bandUs = [0.24, 0.46, 0.66];
        const rivetGeo = makeSmoothBlob(0.014 * S, { wSeg: 7, hSeg: 5, amp: 0.02 });
        let talismanAnchor = null;

        for (const [bi, bu] of bandUs.entries()) {
            const bp = tuskCurve3.getPoint(bu);
            const bt = tuskCurve3.getTangent(bu).normalize();
            const rHere = evalTuskRadius(bu);
            const rBand = rHere + 0.015 * S;
            const halfH = (bi === 1 ? 0.044 : 0.032) * S;

            const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, -halfH], [rHere * 0.92, -halfH], [rBand, -halfH * 0.72],
                [rBand + 0.005 * S, 0], [rBand, halfH * 0.72], [rHere * 0.92, halfH], [0, halfH]
            ], lodSeg(14, 10), null, 35));
            const bandMesh = markNamedPart(makeMesh(`tusk_tribal_band_${bi + 1}`, bandGeo, matMetal));
            bandMesh.position.copy(bp);
            bandMesh.quaternion.setFromUnitVectors(upY, bt);
            animGroup.add(bandMesh);

            // 4 chunky vinyl-scale rivets around each band
            const qBand = new THREE.Quaternion().setFromUnitVectors(upY, bt);
            for (let k = 0; k < 4; k++) {
                const ang = (k / 4) * Math.PI * 2 + bi * 0.4;
                const localDir = new THREE.Vector3(Math.cos(ang), 0, Math.sin(ang)).applyQuaternion(qBand);
                const rMesh = makeMesh(`tusk_band_${bi + 1}_rivet_${k + 1}`, rivetGeo, matMetal);
                rMesh.position.copy(bp).addScaledVector(localDir, rBand + 0.003 * S);
                animGroup.add(rMesh);
            }

            if (bi === 1) {
                talismanAnchor = new THREE.Vector3(bp.x, bp.y - rBand, bp.z);
            }
        }
        rivetGeo.dispose();

        // Leather wrap collars flanking the middle tribal band
        for (const [wi, wu] of [0.39, 0.53].entries()) {
            const wp = tuskCurve3.getPoint(wu);
            const wt = tuskCurve3.getTangent(wu).normalize();
            const rHere = evalTuskRadius(wu);
            const rWrap = rHere + 0.012 * S;
            const hWrap = 0.026 * S;
            const wrapGeo = makeLatheProfile([
                [0, -hWrap], [rHere * 0.92, -hWrap], [rWrap, -hWrap * 0.55],
                [rWrap, hWrap * 0.55], [rHere * 0.92, hWrap], [0, hWrap]
            ], lodSeg(12, 8));
            const wrapMesh = makeMesh(`tusk_leather_wrap_${wi + 1}`, wrapGeo, matLeather);
            wrapMesh.position.copy(wp);
            wrapMesh.quaternion.setFromUnitVectors(upY, wt);
            animGroup.add(wrapMesh);
        }

        // Hanging talisman pendant bridged physically to band 2
        if (talismanAnchor) {
            const pendY = talismanAnchor.y - 0.14 * S;
            makeStrutBetween('tusk_talisman_cord',
                [talismanAnchor.x, talismanAnchor.y + 0.015 * S, talismanAnchor.z],
                [talismanAnchor.x, pendY + 0.03 * S, talismanAnchor.z],
                0.010 * S, matLeather, { parent: animGroup, embed: 0.01 * S });
            const pendGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.055 * S], [0.028 * S, -0.015 * S], [0.034 * S, 0.022 * S], [0.014 * S, 0.048 * S], [0, 0.052 * S]
            ], 6)));
            const pendMesh = markNamedPart(makeMesh('tusk_talisman_pendant', pendGeo, matMetal));
            pendMesh.position.set(talismanAnchor.x, pendY, talismanAnchor.z);
            animGroup.add(pendMesh);
        }

        // Glacial frost crystal cluster + localized emissive cores (<= 10% accent ratio)
        const crystalSpecs = [
            [1, -0.46 * S, 0.30 * S, -0.06 * S, 0.075 * S, 0.34 * S, 0.24, 0.15, 0.28, true],
            [2, -0.52 * S, 0.26 * S, 0.06 * S, 0.056 * S, 0.24 * S, 0.32, 0.65, 0.36, false],
            [3, 0.22 * S, 0.26 * S, -0.18 * S, 0.068 * S, 0.30 * S, -0.22, -0.45, -0.24, true],
            [4, 0.30 * S, 0.24 * S, -0.26 * S, 0.048 * S, 0.20 * S, -0.34, 0.40, -0.30, false],
            [5, -0.10 * S, 0.25 * S, -0.38 * S, 0.054 * S, 0.23 * S, -0.26, 0.20, 0.14, false]
        ];
        for (const [ci, cx, cy, cz, rCrys, hCrys, rx, ry, rz, hasCore] of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.06 * S], [rCrys * 0.92, -0.04 * S], [rCrys, hCrys * 0.55],
                [rCrys * 0.62, hCrys * 0.84], [0, hCrys]
            ], 6)));
            const cMesh = markNamedPart(makeMesh(`frost_crystal_${ci}`, cGeo, matIce));
            cMesh.position.set(cx, cy, cz);
            cMesh.rotation.set(rx, ry, rz);
            animGroup.add(cMesh);

            if (hasCore) {
                const coreGeo = makeFaceted(makeLatheProfile([
                    [0, 0], [rCrys * 0.42, hCrys * 0.42], [0, hCrys * 0.72]
                ], 6));
                const coreMesh = makeMesh(`frost_crystal_core_${ci}`, coreGeo, matGlow, false);
                coreMesh.position.set(cx, cy, cz);
                coreMesh.rotation.set(rx, ry, rz);
                animGroup.add(coreMesh);
            }
        }
    }

    // ---- 6. Sockets & Analytical Colliders ----
    const tipPos = tuskCurve3.getPoint(1);
    addSocket('front_entry', animGroup, [0, 0.04 * S, 0.68 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tusk_tip_fx', animGroup, [tipPos.x, tipPos.y, tipPos.z], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addSocket('top_stack', animGroup, [-0.30 * S, 0.44 * S, -0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseRock, { name: 'col_tusk_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(primaryTusk, { name: 'col_tusk_arch', type: 'box', parentNode: animGroup, layer: 'prop' });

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
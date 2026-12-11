// Asset: snow_mound | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi arctic snow drift mound with frosted boulders, optional trail marker lantern, ice crystals, and snowball pile.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'snow_mound',
    name: 'Snow Mound',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'cover_prop', 'night_glow'],
    sceneTags: ['snow', 'mound', 'drift', 'arctic', 'winter', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_fresh', options: ['alpine_fresh', 'aurora_glacier', 'sunset_drift'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        moundHeight: { type: 'number', group: 'proportion', default: 0.80, min: 0.50, max: 1.10, step: 0.15 },
        hasMarkerAndProps: { type: 'boolean', group: 'structure', default: true },
        hasSnowballPile: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.10 }
    },
    presets: {
        default_hero: { label: 'Alpine Trail Drift', values: { colorway: 'alpine_fresh', accentColor: '', moundHeight: 0.80, hasMarkerAndProps: true, hasSnowballPile: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Bare Snowbank', values: { colorway: 'alpine_fresh', accentColor: '', moundHeight: 0.50, hasMarkerAndProps: false, hasSnowballPile: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Glacier Drift', values: { colorway: 'aurora_glacier', accentColor: '', moundHeight: 1.10, hasMarkerAndProps: true, hasSnowballPile: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Aurora Lantern Mound', values: { colorway: 'aurora_glacier', accentColor: '#00E5FF', moundHeight: 0.95, hasMarkerAndProps: true, hasSnowballPile: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunset Snowball Fort', values: { colorway: 'sunset_drift', accentColor: '#FF9E2C', moundHeight: 0.65, hasMarkerAndProps: false, hasSnowballPile: true, nightMode: false, scale: 1.10 } }
    },
    relatedAssets: ['frozen_pine_tree', 'arctic_ice_crystal_cluster', 'snow_covered_boulder', 'winter_campfire_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_fresh', 'aurora_glacier', 'sunset_drift'], 'alpine_fresh');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const moundHeight = clamp(options.moundHeight, 0.50, 1.10, 0.80);
    const hasMarkerAndProps = options.hasMarkerAndProps !== undefined ? Boolean(options.hasMarkerAndProps) : true;
    const hasSnowballPile = options.hasSnowballPile !== undefined ? Boolean(options.hasSnowballPile) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, moundHeight, hasMarkerAndProps, hasSnowballPile, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_fresh: {
            snow: '#EEF5FB', snowShadow: '#CFE3F5', rock: '#697586',
            wood: '#7A5132', pine: '#2E6F40', ice: '#8FD3F4',
            brass: '#D4A24C', glow: '#FF9E2C', signBg: '#5C3B22'
        },
        aurora_glacier: {
            snow: '#E6F4FD', snowShadow: '#B9DAF2', rock: '#55657A',
            wood: '#5E4638', pine: '#245F4C', ice: '#7EE2FA',
            brass: '#B8C4D0', glow: '#00E5FF', signBg: '#3D322B'
        },
        sunset_drift: {
            snow: '#FBF2EE', snowShadow: '#DFCEE0', rock: '#756C7A',
            wood: '#885834', pine: '#3A6B46', ice: '#A6D2F2',
            brass: '#DDA64B', glow: '#FF9E2C', signBg: '#663E22'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_fresh;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        moundH: moundHeight * S,
        plinthRx: 1.26 * S,
        plinthRz: 1.08 * S,
        plinthH: 0.14 * S,
        crestX: -0.08 * S,
        crestZ: -0.05 * S,
        rSnowball: 0.105 * S,
        rLantern: 0.068 * S,
        postX: 0.44 * S,
        postZ: -0.10 * S,
        postH: (moundHeight * 0.72 + 0.78) * S
    });

    const matSnow = makeMat('mat_snow_main', 'primary_surface', {
        color: pal.snow, roughness: 0.86, metalness: 0.02,
        aoMode: 'cool', aoBottom: 0.74, aoTop: 1.04,
        microKind: 'stone', normalScale: 0.20, weathering: roleProfile.weatheringPreset
    });
    const matSnowShadow = makeMat('mat_snow_shadow', 'secondary_trim', {
        color: pal.snowShadow, roughness: 0.80, metalness: 0.03,
        aoMode: 'cool', aoBottom: 0.68, aoTop: 1.0
    });
    const matRock = makeMat('mat_tundra_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_frost_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microKind: 'bark', weathering: 'subtle'
    });
    const matPine = makeMat('mat_frost_pine', 'cloth_accent', {
        color: pal.pine, roughness: 0.78, metalness: 0.02,
        aoBottom: 0.64, aoTop: 1.02
    });
    const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIce = makeMat('mat_glacial_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false,
        side: THREE.FrontSide, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matGlow = makeMat('mat_snow_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_fresh;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snow_main) matByName.mat_snow_main.color.set(p.snow);
        if (matByName.mat_snow_shadow) matByName.mat_snow_shadow.color.set(p.snowShadow);
        if (matByName.mat_tundra_rock) matByName.mat_tundra_rock.color.set(p.rock);
        if (matByName.mat_frost_wood) matByName.mat_frost_wood.color.set(p.wood);
        if (matByName.mat_frost_pine) matByName.mat_frost_pine.color.set(p.pine);
        if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
        if (matByName.mat_glacial_ice) matByName.mat_glacial_ice.color.set(p.ice);
        if (matByName.mat_snow_glow) {
            matByName.mat_snow_glow.color.set(g);
            setDayEmissive(matByName.mat_snow_glow, g, 0.22);
            setNightEmissive(matByName.mat_snow_glow, g, 1.45);
        }
    });

    // 1. Primary Diorama Packed-Snow Skirt Plinth (flat bottom at y = 0)
    const plinthProfile = [
        [0, 0],
        [0.92, 0],
        [1.00, L.plinthH * 0.26],
        [0.98, L.plinthH * 0.62],
        [0.86, L.plinthH * 0.94],
        [0, L.plinthH]
    ];
    const plinthGeo = makeLatheProfile(plinthProfile, lodSeg(22, 14), [L.plinthRx, 1, L.plinthRz], 48);
    const plinthMesh = markNamedPart(makeMesh('snow_plinth_base', plinthGeo, matSnowShadow));
    plinthMesh.position.set(0, 0, 0);
    animGroup.add(plinthMesh);

    // 2. Primary Sculpted Wind-Swept Snow Mound Core (Implicit Metaball Drift)
    const coreH = L.moundH;
    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [L.crestX, L.plinthH + coreH * 0.34, L.crestZ], rx: 0.78 * S, ry: coreH * 0.56, rz: 0.66 * S },
        { op: 'add', pos: [0.36 * S, L.plinthH + coreH * 0.24, 0.14 * S], rx: 0.56 * S, ry: coreH * 0.40, rz: 0.48 * S },
        { op: 'add', pos: [-0.46 * S, L.plinthH + coreH * 0.22, 0.18 * S], rx: 0.48 * S, ry: coreH * 0.34, rz: 0.44 * S },
        { op: 'add', pos: [0.10 * S, L.plinthH + coreH * 0.26, -0.34 * S], rx: 0.58 * S, ry: coreH * 0.38, rz: 0.46 * S }
    ], { resolution: lodSeg(22, 14), blend: 0.24 * S, noiseAmp: 0.022 * S, noiseFreq: 2.6, creaseAO: 0.20, seed: 41 });
    const moundCore = markNamedPart(makeMesh('snow_mound_core', moundGeo, matSnow));
    moundCore.position.set(0, -0.02 * S, 0);
    animGroup.add(moundCore);

    // 3. Secondary Layered Snow Drifts & Wind-Carved Cornice Ridges (4-view depth)
    const driftSpecs = [
        ['snow_drift_front_r', [0.46 * S, L.plinthH + coreH * 0.14, 0.46 * S], 0.34 * S, [1.35, 0.56, 1.05], [0.06, -0.38, -0.08], 11],
        ['snow_drift_back_l', [-0.42 * S, L.plinthH + coreH * 0.18, -0.44 * S], 0.36 * S, [1.28, 0.64, 1.08], [-0.08, 0.52, 0.06], 17],
        ['snow_drift_lip_l', [-0.66 * S, L.plinthH + coreH * 0.10, 0.08 * S], 0.30 * S, [1.18, 0.52, 1.24], [0.04, 0.24, 0.10], 23],
        ['snow_crest_puff', [L.crestX - 0.04 * S, L.plinthH + coreH * 0.72, L.crestZ + 0.04 * S], 0.32 * S, [1.26, 0.52, 1.04], [0.05, 0.18, -0.05], 29]
    ];
    for (const [dName, dPos, dRad, dScale, dRot, dSeed] of driftSpecs) {
        const dGeo = makeSmoothBlob(dRad, { wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.10, freq: 2.2, scaleX: dScale[0], scaleY: dScale[1], scaleZ: dScale[2], seed: dSeed });
        const dMesh = makeMesh(dName, dGeo, matSnow);
        dMesh.position.set(dPos[0], dPos[1], dPos[2]);
        dMesh.rotation.set(dRot[0], dRot[1], dRot[2]);
        animGroup.add(dMesh);
    }

    // 4. Protruding Chiseled Tundra Boulders + Plump Vinyl Snow Caps (base grounded >= 0.02 * S)
    const boulderSpecs = [
        { id: 1, pos: [0.78 * S, L.plinthH + 0.11 * S, 0.24 * S], rad: 0.22 * S, sx: 1.24, sy: 0.88, sz: 1.04, ry: 0.42, hasCap: true, seed: 101 },
        { id: 2, pos: [-0.72 * S, L.plinthH + 0.13 * S, -0.34 * S], rad: 0.25 * S, sx: 1.18, sy: 0.96, sz: 1.12, ry: -0.68, hasCap: true, seed: 109 },
        { id: 3, pos: [0.22 * S, L.plinthH + 0.10 * S, -0.72 * S], rad: 0.21 * S, sx: 1.32, sy: 0.84, sz: 0.96, ry: 1.12, hasCap: true, seed: 117 },
        { id: 4, pos: [-0.08 * S, L.plinthH + 0.07 * S, 0.78 * S], rad: 0.15 * S, sx: 1.35, sy: 0.72, sz: 1.02, ry: 0.24, hasCap: false, seed: 127 }
    ];
    for (const b of boulderSpecs) {
        const rawRock = makeSmoothBlob(b.rad, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.5, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: b.seed });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock), 0.16, 0.28);
        const rockMesh = markNamedPart(makeMesh(`tundra_boulder_${b.id}`, rockGeo, matRock));
        rockMesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
        rockMesh.rotation.set((rand() - 0.5) * 0.10, b.ry, (rand() - 0.5) * 0.10);
        animGroup.add(rockMesh);

        if (b.hasCap) {
            const capGeo = makeSmoothBlob(b.rad * 0.76, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: b.sx * 1.06, scaleY: 0.42, scaleZ: b.sz * 1.04, seed: b.seed + 5 });
            const capMesh = makeMesh(`boulder_snow_cap_${b.id}`, capGeo, matSnow);
            capMesh.position.set(b.pos[0], b.pos[1] + b.rad * b.sy * 0.68, b.pos[2]);
            capMesh.rotation.y = b.ry;
            animGroup.add(capMesh);
        }
    }

    // 5. Small Grounded Frost Pebbles & Miniature Alpine Shrubs (always present for 60-30-10 balance)
    const pebbleSpecs = [
        [1, [0.58 * S, L.plinthH + 0.03 * S, 0.62 * S], 0.085 * S, 201],
        [2, [-0.54 * S, L.plinthH + 0.03 * S, 0.66 * S], 0.075 * S, 207],
        [3, [0.68 * S, L.plinthH + 0.04 * S, -0.48 * S], 0.090 * S, 213]
    ];
    for (const [pi, pPos, pRad, pSeed] of pebbleSpecs) {
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(pRad, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: pSeed })), 0.14);
        const pMesh = makeMesh(`frost_pebble_${pi}`, pGeo, matRock);
        pMesh.position.set(pPos[0], pPos[1], pPos[2]);
        pMesh.rotation.y = pi * 1.1;
        animGroup.add(pMesh);
    }

    const shrubProfile = [
        [0, 0],
        [0.09 * S, 0.01 * S],
        [0.11 * S, 0.08 * S],
        [0.06 * S, 0.12 * S],
        [0.08 * S, 0.19 * S],
        [0.03 * S, 0.26 * S],
        [0, 0.30 * S]
    ];
    const shrubGeo = makeLatheProfile(shrubProfile, 9, null, 35);
    const shrubSpecs = [
        [1, [-0.52 * S, L.plinthH + coreH * 0.22, -0.52 * S], 1.15, 0.10, -0.08],
        [2, [0.66 * S, L.plinthH + coreH * 0.16, -0.26 * S], 0.92, -0.06, 0.12],
        [3, [-0.82 * S, L.plinthH + 0.05 * S, 0.24 * S], 0.84, 0.08, 0.06]
    ];
    for (const [si, sPos, sSc, rx, rz] of shrubSpecs) {
        const sMesh = makeMesh(`frost_pine_tuft_${si}`, shrubGeo, matPine);
        sMesh.position.set(sPos[0], sPos[1], sPos[2]);
        sMesh.scale.set(sSc, sSc, sSc);
        sMesh.rotation.set(rx, si * 1.3, rz);
        animGroup.add(sMesh);
    }
    shrubGeo.dispose();

    // 6. Optional Structure Layer 1: Asymmetric Arctic Trail Marker Post, Hanging Lantern & Glacial Ice Crystals
    if (hasMarkerAndProps) {
        const postBaseY = L.plinthH + coreH * 0.18;
        const postTopY = postBaseY + L.postH;

        const postMesh = markNamedPart(makeMesh('marker_post_shaft', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.postH, 0.11 * S, 0.022 * S, 2, 2.5, 0.92)), matWood));
        postMesh.position.set(L.postX, postBaseY + L.postH * 0.5, L.postZ);
        postMesh.rotation.set(0.03, -0.18, -0.045);
        animGroup.add(postMesh);

        const postSnowCap = makeMesh('marker_post_snow_cap', makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.15, scaleY: 0.56, scaleZ: 1.12, seed: 303 }), matSnow);
        postSnowCap.position.set(L.postX + 0.02 * S, postTopY + 0.015 * S, L.postZ + 0.01 * S);
        animGroup.add(postSnowCap);

        const collarMesh = makeMesh('marker_brass_collar', makeRoundedBox(0.132 * S, 0.065 * S, 0.132 * S, 0.015 * S, 1, 2.6), matBrass);
        collarMesh.position.set(L.postX + 0.012 * S, postTopY - 0.16 * S, L.postZ + 0.008 * S);
        collarMesh.rotation.set(0.03, -0.18, -0.045);
        animGroup.add(collarMesh);

        // Pointed directional trail sign plank + 512px Arctic compass decal
        const signW = 0.54 * S, signH = 0.17 * S, signD = 0.042 * S;
        const signPts = [
            [-signW * 0.44, -signH * 0.5],
            [signW * 0.34, -signH * 0.5],
            [signW * 0.54, 0],
            [signW * 0.34, signH * 0.5],
            [-signW * 0.44, signH * 0.5]
        ];
        const signGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(signPts, signD, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
        const signMesh = markNamedPart(makeMesh('marker_sign_plank', signGeo, matWood));
        signMesh.position.set(L.postX + 0.06 * S, postTopY - 0.34 * S, L.postZ + 0.072 * S);
        signMesh.rotation.set(0.02, -0.22, -0.05);
        animGroup.add(signMesh);

        const signSnowGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 6, amp: 0.06, scaleX: 4.4, scaleY: 0.48, scaleZ: 0.85, seed: 311 });
        const signSnow = makeMesh('marker_sign_snow', signSnowGeo, matSnow);
        signSnow.position.set(L.postX + 0.04 * S, postTopY - 0.25 * S, L.postZ + 0.072 * S);
        signSnow.rotation.set(0.02, -0.22, -0.05);
        animGroup.add(signSnow);

        const trailDecalMat = makeCanvasDecal('mat_trail_sign_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = pal.signBg;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E8C678';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            // Snowflake compass emblem on left
            const cx = 110, cy = h * 0.5, rad = 52;
            ctx2d.strokeStyle = '#9CE4FF';
            ctx2d.lineWidth = 8;
            for (let k = 0; k < 6; k++) {
                const a = (k * Math.PI) / 3;
                ctx2d.beginPath();
                ctx2d.moveTo(cx, cy);
                ctx2d.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('NORTH', 186, h * 0.36, w - 220);
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('PEAK 2KM', 186, h * 0.68, w - 220);
        }, { width: 512, height: 256, roughness: 0.52, metalness: 0.08 });
        mountSurfaceDecal('marker_sign_decal', signMesh, trailDecalMat, [signW * 0.72, signH * 0.76], {
            face: '+z', offsetUV: [-0.02 * S, 0], surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Forged iron arm + hanging winter trail lantern
        const armStart = [L.postX + 0.01 * S, postTopY - 0.16 * S, L.postZ + 0.01 * S];
        const armTip = [L.postX - 0.24 * S, postTopY - 0.14 * S, L.postZ + 0.14 * S];
        makeStrutBetween('lantern_bracket_arm', armStart, armTip, 0.018 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const lanternTopY = armTip[1] - 0.09 * S;
        makeStrutBetween('lantern_chain', armTip, [armTip[0], lanternTopY, armTip[2]], 0.010 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lanCapGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.18, 0.01 * S], [L.rLantern * 0.85, 0.045 * S], [0.018 * S, 0.075 * S], [0, 0.082 * S]], 12);
        const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(armTip[0], lanternTopY - 0.068 * S, armTip[2]);
        animGroup.add(lanCap);

        const lanCoreH = 0.14 * S;
        const lanCoreGeo = makeLatheProfile([[0, 0], [L.rLantern * 0.84, 0.01 * S], [L.rLantern * 0.92, lanCoreH * 0.5], [L.rLantern * 0.82, lanCoreH - 0.01 * S], [0, lanCoreH]], 12);
        const lanCore = markNamedPart(makeMesh('lantern_glow_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(armTip[0], lanternTopY - 0.068 * S - lanCoreH + 0.01 * S, armTip[2]);
        animGroup.add(lanCore);

        const lanBaseGeo = makeLatheProfile([[0, 0], [L.rLantern * 0.72, 0.008 * S], [L.rLantern * 1.04, 0.036 * S], [0, 0.042 * S]], 12);
        const lanBase = makeMesh('lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(armTip[0], lanternTopY - 0.068 * S - lanCoreH - 0.026 * S, armTip[2]);
        animGroup.add(lanBase);

        // Glacial Ice Crystal Cluster on back-left ridge
        const crystalSpecs = [
            { id: 1, pos: [-0.46 * S, L.plinthH + coreH * 0.28, -0.26 * S], h: 0.44 * S, r: 0.088 * S, rot: [-0.18, 0.35, 0.22] },
            { id: 2, pos: [-0.58 * S, L.plinthH + coreH * 0.20, -0.18 * S], h: 0.30 * S, r: 0.066 * S, rot: [0.12, 1.15, 0.42] },
            { id: 3, pos: [-0.36 * S, L.plinthH + coreH * 0.24, -0.36 * S], h: 0.26 * S, r: 0.058 * S, rot: [-0.32, -0.45, 0.14] }
        ];
        for (const c of crystalSpecs) {
            const cProf = [[0, 0], [c.r * 0.86, 0.02 * S], [c.r, c.h * 0.66], [c.r * 0.38, c.h * 0.90], [0, c.h]];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cProf, 6, null, 15)), 0.18);
            const cMesh = markNamedPart(makeMesh(`ice_crystal_${c.id}`, cGeo, matIce, false));
            cMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
            cMesh.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
            animGroup.add(cMesh);
        }
        const iceHeartGeo = makeLatheProfile([[0, 0], [0.032 * S, 0.06 * S], [0.022 * S, 0.20 * S], [0, 0.25 * S]], 6);
        const iceHeart = makeMesh('ice_crystal_core', iceHeartGeo, matGlow, false);
        iceHeart.position.set(-0.46 * S, L.plinthH + coreH * 0.30, -0.26 * S);
        iceHeart.rotation.set(-0.18, 0.35, 0.22);
        animGroup.add(iceHeart);
    }

    // 7. Optional Structure Layer 2: Stacked Snowball Pyramid + Leaning Wooden Snow Shovel
    if (hasSnowballPile) {
        const pileX = -0.42 * S, pileZ = 0.46 * S;
        const pileY = L.plinthH + 0.06 * S;
        const rB = L.rSnowball;
        const sbGeo = makeSmoothBlob(rB, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.8, seed: 401 });
        const sbOffsets = [
            [0, rB * 0.78, -rB * 0.95],
            [-rB * 0.92, rB * 0.78, rB * 0.62],
            [rB * 0.92, rB * 0.78, rB * 0.62],
            [0, rB * 2.18, 0.08 * rB]
        ];
        sbOffsets.forEach((off, idx) => {
            const sb = makeMesh(`snowball_${idx + 1}`, sbGeo, matSnow);
            sb.position.set(pileX + off[0], pileY + off[1], pileZ + off[2]);
            sb.rotation.set(idx * 0.5, idx * 0.9, idx * 0.3);
            animGroup.add(sb);
        });
        sbGeo.dispose();

        // Chunky wooden snow shovel stuck into front-right slope
        const shX = 0.42 * S, shZ = 0.42 * S;
        const bladeBaseY = L.plinthH + coreH * 0.14;
        const bladeMesh = markNamedPart(makeMesh('shovel_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.036 * S, 0.012 * S, 2, 2.5, 0.92)), matBrass));
        bladeMesh.position.set(shX, bladeBaseY + 0.08 * S, shZ);
        bladeMesh.rotation.set(-0.34, -0.42, 0.12);
        animGroup.add(bladeMesh);

        const shaftBot = [shX, bladeBaseY + 0.16 * S, shZ - 0.03 * S];
        const shaftTop = [shX + 0.12 * S, bladeBaseY + 0.72 * S, shZ - 0.20 * S];
        makeStrutBetween('shovel_shaft', shaftBot, shaftTop, 0.022 * S, matWood, { parent: animGroup, embed: 0.03 * S });

        const gripMesh = makeMesh('shovel_handle_grip', makeRoundedBox(0.13 * S, 0.042 * S, 0.038 * S, 0.014 * S, 2, 2.5), matWood);
        gripMesh.position.set(shaftTop[0], shaftTop[1] + 0.01 * S, shaftTop[2]);
        gripMesh.rotation.set(-0.34, -0.42, 0.12);
        animGroup.add(gripMesh);

        const scoopSnow = makeMesh('shovel_snow_scoop', makeSmoothBlob(0.082 * S, { wSeg: 9, hSeg: 6, amp: 0.09, scaleX: 1.15, scaleY: 0.56, scaleZ: 0.78, seed: 419 }), matSnow);
        scoopSnow.position.set(shX - 0.02 * S, bladeBaseY + 0.10 * S, shZ + 0.045 * S);
        animGroup.add(scoopSnow);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [L.crestX, L.plinthH + L.moundH * 0.88, L.crestZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthRz * 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_snow_mound_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: hanging_stalactite | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi cavern stalactite cluster with porous ceiling canopy, flowstone drapery, calcite collars, faceted crystal pocket, and glossy drip tip.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'hanging_stalactite',
    name: 'Hanging Stalactite',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ceiling', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ceiling_rock_formation', 'cave_hazard_decor', 'night_crystal_glow'],
    sceneTags: ['stalactite', 'cave', 'cavern', 'rock', 'mineral', 'nature', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_amber', options: ['limestone_amber', 'basalt_cyan', 'glacial_ice'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.0, max: 2.0, step: 0.15 },
        clusterCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasCrystalsAndMoss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Limestone Cavern',
            values: { colorway: 'limestone_amber', accentColor: '', spireLength: 1.45, clusterCount: 4, hasCrystalsAndMoss: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Drip Spike',
            values: { colorway: 'limestone_amber', accentColor: '', spireLength: 1.0, clusterCount: 2, hasCrystalsAndMoss: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Grand Basalt Cluster',
            values: { colorway: 'basalt_cyan', accentColor: '', spireLength: 2.0, clusterCount: 6, hasCrystalsAndMoss: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Grotto',
            values: { colorway: 'basalt_cyan', accentColor: '#00E5FF', spireLength: 1.6, clusterCount: 5, hasCrystalsAndMoss: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Glacial Icicle Fang',
            values: { colorway: 'glacial_ice', accentColor: '#7CE8FF', spireLength: 1.3, clusterCount: 3, hasCrystalsAndMoss: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['cavern_stalagmite_cluster', 'glowing_cave_crystal_vein', 'mossy_cavern_archway', 'underground_mineral_pool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_amber', 'basalt_cyan', 'glacial_ice'], 'limestone_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireLength = clamp(options.spireLength, 1.0, 2.0, 1.45);
    const clusterCount = clampInt(options.clusterCount, 2, 6, 4);
    const hasCrystalsAndMoss = options.hasCrystalsAndMoss !== undefined ? Boolean(options.hasCrystalsAndMoss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spireLength, clusterCount, hasCrystalsAndMoss, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        limestone_amber: {
            rock: '#7B7E86',
            travertine: '#B99A73',
            wetTip: '#5C626C',
            moss: '#4E8C4A',
            water: '#9EE4FA',
            crystal: '#FF9E2C'
        },
        basalt_cyan: {
            rock: '#4C5361',
            travertine: '#6E788A',
            wetTip: '#373E4B',
            moss: '#357A6B',
            water: '#88E5FF',
            crystal: '#00E5FF'
        },
        glacial_ice: {
            rock: '#7A93AB',
            travertine: '#B5D3E8',
            wetTip: '#5E88AD',
            moss: '#5CA69A',
            water: '#D6F6FF',
            crystal: '#7CE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_amber;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const canopyH = 0.44 * S;
    const totalH = (spireLength + 0.42) * S;
    const canopyCenterY = totalH - canopyH * 0.52;
    const spireTopY = canopyCenterY + 0.05 * S;
    const spireTipY = 0.085 * S;

    const L = strictLayout({
        S,
        totalH,
        canopyW: 1.26 * S,
        canopyH,
        canopyD: 1.14 * S,
        canopyCenterY,
        spireTopY,
        spireTipY,
        spireH: spireTopY - spireTipY,
        rMainBase: 0.25 * S,
        rMainMid: 0.145 * S,
        rMainTip: 0.032 * S,
        clusterCount,
        hasCrystalsAndMoss
    });

    const matRock = makeMat('mat_stalactite_limestone', 'stone_mineral', {
        color: pal.rock,
        roughness: Math.max(0.86, roleProfile.roughnessLadder.primary || 0.90),
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm'
    });
    const matTravertine = makeMat('mat_stalactite_travertine', 'secondary_trim', {
        color: pal.travertine,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matWetTip = makeMat('mat_stalactite_wet_tip', 'stone_mineral', {
        color: pal.wetTip,
        roughness: 0.34,
        metalness: 0.06,
        microKind: 'stone'
    });
    const matMoss = makeMat('mat_stalactite_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matCrystal = makeMat('mat_stalactite_crystal', 'emissive_core', {
        color: crystalHex,
        roughness: 0.14,
        metalness: 0.18,
        hdrMetalness: 0.35,
        emissive: crystalHex,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: crystalHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: crystalHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matWater = makeMat('mat_stalactite_water', 'glass_clear', {
        color: pal.water,
        roughness: 0.08,
        metalness: 0.10,
        transparent: true,
        opacity: 0.82,
        depthWrite: false
    });

    registerMaterialEffect(matCrystal, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_amber;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_stalactite_limestone) matByName.mat_stalactite_limestone.color.set(p.rock);
        if (matByName.mat_stalactite_travertine) matByName.mat_stalactite_travertine.color.set(p.travertine);
        if (matByName.mat_stalactite_wet_tip) matByName.mat_stalactite_wet_tip.color.set(p.wetTip);
        if (matByName.mat_stalactite_moss) matByName.mat_stalactite_moss.color.set(p.moss);
        if (matByName.mat_stalactite_water) matByName.mat_stalactite_water.color.set(p.water);
        if (matByName.mat_stalactite_crystal) {
            matByName.mat_stalactite_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_stalactite_crystal, cHex, 0.18);
            setNightEmissive(matByName.mat_stalactite_crystal, cHex, 1.35);
        }
    });

    const canopyGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.02 * S, 0], rx: 0.56 * S, ry: 0.22 * S, rz: 0.50 * S },
        { op: 'add', pos: [-0.30 * S, -0.02 * S, 0.14 * S], rx: 0.34 * S, ry: 0.18 * S, rz: 0.30 * S },
        { op: 'add', pos: [0.32 * S, 0.0 * S, -0.10 * S], rx: 0.34 * S, ry: 0.19 * S, rz: 0.32 * S },
        { op: 'add', pos: [0.06 * S, -0.04 * S, -0.26 * S], rx: 0.30 * S, ry: 0.16 * S, rz: 0.28 * S },
        { op: 'sub', pos: [-0.14 * S, -0.16 * S, 0.24 * S], r: 0.12 * S }
    ], { resolution: 22, blend: 0.12 * S, noiseAmp: 0.028 * S, noiseFreq: 3.4, creaseAO: 0.35, seed: 101 }));
    const canopyMesh = markNamedPart(makeMesh('stalactite_ceiling_canopy', canopyGeo, matRock));
    canopyMesh.position.set(0, L.canopyCenterY, 0);
    animGroup.add(canopyMesh);

    const ridgeSpecs = [
        { pos: [-0.22 * S, L.canopyCenterY + L.canopyH * 0.34, -0.08 * S], r: 0.20 * S, sx: 1.35, sy: 0.62, sz: 1.15, ry: 0.4 },
        { pos: [0.24 * S, L.canopyCenterY + L.canopyH * 0.32, 0.12 * S], r: 0.18 * S, sx: 1.25, sy: 0.58, sz: 1.05, ry: -0.6 },
        { pos: [0.02 * S, L.canopyCenterY + L.canopyH * 0.36, -0.22 * S], r: 0.16 * S, sx: 1.30, sy: 0.55, sz: 0.95, ry: 1.1 }
    ];
    for (let i = 0; i < ridgeSpecs.length; i++) {
        const rs = ridgeSpecs[i];
        const rGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rs.r, {
            wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: rs.sx, scaleY: rs.sy, scaleZ: rs.sz, seed: 210 + i
        }));
        const rMesh = makeMesh(`ceiling_ridge_rock_${i + 1}`, rGeo, i === 1 ? matTravertine : matRock);
        rMesh.position.set(rs.pos[0], rs.pos[1], rs.pos[2]);
        rMesh.rotation.y = rs.ry;
        animGroup.add(rMesh);
    }

    const mainPairs = [
        [0, 0],
        [L.rMainTip * 0.85, 0.025 * S],
        [L.rMainTip * 1.45, L.spireH * 0.10],
        [L.rMainMid * 0.64, L.spireH * 0.26],
        [L.rMainMid * 0.92, L.spireH * 0.42],
        [L.rMainMid * 0.84, L.spireH * 0.52],
        [L.rMainMid * 1.16, L.spireH * 0.66],
        [L.rMainBase * 0.78, L.spireH * 0.80],
        [L.rMainBase * 1.02, L.spireH * 0.93],
        [L.rMainBase * 1.18, L.spireH],
        [0, L.spireH]
    ];
    const mainSpireGeo = bakeConvexEdgeHighlight(makeLatheProfile(mainPairs, 14, [1.0, 1.0, 0.94], 38));
    const mainSpire = markNamedPart(makeMesh('stalactite_main_spire', mainSpireGeo, matRock));
    mainSpire.position.set(0, L.spireTipY, 0);
    mainSpire.rotation.set(0.025, 0.15, -0.02);
    animGroup.add(mainSpire);

    const wetCapH = L.spireH * 0.24;
    const wetCapGeo = makeLatheProfile([
        [0, 0],
        [L.rMainTip * 1.06, 0.026 * S],
        [L.rMainTip * 1.62, wetCapH * 0.44],
        [L.rMainMid * 0.66, wetCapH * 0.88],
        [0, wetCapH]
    ], 12, [1.0, 1.0, 0.95], 40);
    const wetCapMesh = makeMesh('stalactite_wet_tip_coat', wetCapGeo, matWetTip);
    wetCapMesh.position.set(0, L.spireTipY - 0.004 * S, 0);
    wetCapMesh.rotation.copy(mainSpire.rotation);
    animGroup.add(wetCapMesh);

    const dropGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0.022 * S],
        [0.024 * S, 0.048 * S],
        [0.014 * S, 0.082 * S],
        [0, 0.112 * S]
    ], 12, null, 45);
    const waterDrop = markNamedPart(makeMesh('stalactite_water_drop', dropGeo, matWater, false));
    waterDrop.position.set(0.006 * S, 0, -0.006 * S);
    animGroup.add(waterDrop);

    const collarConfigs = [
        { name: 'calcite_collar_upper', yFrac: 0.78, rIn: L.rMainBase * 0.68, rOut: L.rMainBase * 0.96, h: 0.11 * S },
        { name: 'calcite_collar_mid', yFrac: 0.50, rIn: L.rMainMid * 0.78, rOut: L.rMainMid * 1.12, h: 0.095 * S }
    ];
    for (const cc of collarConfigs) {
        const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [cc.rIn, 0.01 * S],
            [cc.rOut, cc.h * 0.46],
            [cc.rOut * 0.94, cc.h * 0.78],
            [cc.rIn * 0.92, cc.h],
            [0, cc.h]
        ], 12, [1.04, 1.0, 0.96], 38));
        const cMesh = makeMesh(cc.name, cGeo, matTravertine);
        cMesh.position.set(0, L.spireTipY + L.spireH * cc.yFrac, 0);
        cMesh.rotation.set(0.04, rand() * Math.PI, -0.03);
        animGroup.add(cMesh);
    }

    const subOrbitAngles = [0.42, 1.62, 2.74, 3.86, 4.92, 5.78];
    const subLenFactors = [0.68, 0.54, 0.62, 0.46, 0.56, 0.42];
    const subRadFactors = [0.58, 0.48, 0.54, 0.42, 0.46, 0.38];
    let firstSubInfo = null;

    for (let i = 0; i < L.clusterCount; i++) {
        const ang = subOrbitAngles[i % subOrbitAngles.length] + (rand() - 0.5) * 0.14;
        const distX = (0.31 + (i % 2) * 0.07) * S;
        const distZ = (0.28 + ((i + 1) % 2) * 0.06) * S;
        const sx = Math.cos(ang) * distX;
        const sz = Math.sin(ang) * distZ;
        const subH = L.spireH * subLenFactors[i % subLenFactors.length];
        const rSubBase = L.rMainBase * subRadFactors[i % subRadFactors.length];
        const rSubTip = 0.022 * S;
        const topY = L.canopyCenterY + 0.02 * S;
        const botY = topY - subH;

        const subGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [rSubTip, 0.02 * S],
            [rSubBase * 0.46, subH * 0.34],
            [rSubBase * 0.72, subH * 0.62],
            [rSubBase * 0.92, subH * 0.88],
            [rSubBase * 1.12, subH],
            [0, subH]
        ], 10, [1.0, 1.0, 0.92], 36));

        const subMesh = markNamedPart(makeMesh(`stalactite_sub_spire_${i + 1}`, subGeo, i % 3 === 1 ? matTravertine : matRock));
        subMesh.position.set(sx, botY, sz);
        subMesh.rotation.set((rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.08);
        animGroup.add(subMesh);

        if (i === 0) {
            firstSubInfo = { sx, sz, botY, subH, rSubBase };
        }
    }

    if (firstSubInfo) {
        const scH = 0.075 * S;
        const scGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [firstSubInfo.rSubBase * 0.62, 0.008 * S],
            [firstSubInfo.rSubBase * 0.96, scH * 0.48],
            [firstSubInfo.rSubBase * 0.72, scH],
            [0, scH]
        ], 10, null, 38));
        const scMesh = makeMesh('calcite_collar_side', scGeo, matTravertine);
        scMesh.position.set(firstSubInfo.sx, firstSubInfo.botY + firstSubInfo.subH * 0.64, firstSubInfo.sz);
        animGroup.add(scMesh);
    }

    const drapeAngles = [-0.55, 1.48, 3.45];
    for (let d = 0; d < drapeAngles.length; d++) {
        const da = drapeAngles[d];
        const ca = Math.cos(da);
        const sa = Math.sin(da);
        const rStart = L.rMainBase * 1.24;
        const rMid = L.rMainMid * 1.05;
        const rEnd = L.rMainMid * 0.72;
        const dPts = [
            [ca * rStart, L.canopyCenterY + 0.03 * S, sa * rStart],
            [ca * (rStart * 0.86), L.spireTopY - L.spireH * 0.22, sa * (rStart * 0.86)],
            [ca * rMid, L.spireTopY - L.spireH * 0.42, sa * rMid],
            [ca * rEnd, L.spireTopY - L.spireH * 0.58, sa * rEnd]
        ];
        const dGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            dPts,
            [0.068 * S, 0.056 * S, 0.042 * S, 0.018 * S],
            10,
            7,
            { profile: 'd_trim', aspect: 0.62, normalHint: [ca, 0, sa] }
        ));
        const dMesh = makeMesh(`stalactite_drapery_${d + 1}`, dGeo, d === 1 ? matRock : matTravertine);
        animGroup.add(dMesh);
    }

    const ledgeSlab = markNamedPart(makeMesh(
        'stalactite_ledge_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.16 * S, 0.035 * S, 2, 2.45)),
        matTravertine
    ));
    ledgeSlab.position.set(0.06 * S, L.canopyCenterY - 0.01 * S, L.canopyD * 0.38);
    ledgeSlab.rotation.set(0.08, 0.12, -0.05);
    animGroup.add(ledgeSlab);

    const strataDecalMat = makeCanvasDecal('mat_stalactite_strata_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#5E5346';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
        ctx2d.fill();

        const rings = [
            { r: 0.39, color: '#9E8565', lw: 10 },
            { r: 0.29, color: '#D7C09E', lw: 8 },
            { r: 0.19, color: '#7D6A54', lw: 7 },
            { r: 0.10, color: '#E8D6BA', lw: 6 }
        ];
        for (const rg of rings) {
            ctx2d.strokeStyle = rg.color;
            ctx2d.lineWidth = rg.lw;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * rg.r, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#4B4136';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.045, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.72, metalness: 0.04 });

    mountSurfaceDecal('stalactite_strata_decal', ledgeSlab, strataDecalMat, [0.15 * S, 0.15 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const noduleSpecs = [
        [-0.36 * S, L.canopyCenterY - 0.12 * S, -0.14 * S, 0.068 * S],
        [0.38 * S, L.canopyCenterY - 0.11 * S, 0.06 * S, 0.062 * S],
        [0.14 * S, L.canopyCenterY - 0.14 * S, -0.32 * S, 0.058 * S]
    ];
    for (let n = 0; n < noduleSpecs.length; n++) {
        const [nx, ny, nz, rNod] = noduleSpecs[n];
        const nodGeo = makeSmoothBlob(rNod, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 330 + n });
        const nodMesh = makeMesh(`mineral_nodule_${n + 1}`, nodGeo, n === 1 ? matRock : matTravertine);
        nodMesh.position.set(nx, ny, nz);
        animGroup.add(nodMesh);
    }

    if (L.hasCrystalsAndMoss) {
        const crystalPocket = [-0.27 * S, L.canopyCenterY - 0.09 * S, 0.22 * S];
        const crystalDefs = [
            { len: 0.30 * S, rCrys: 0.052 * S, off: [0, 0, 0], rot: [2.25, 0.35, 0.58] },
            { len: 0.23 * S, rCrys: 0.042 * S, off: [-0.05 * S, 0.02 * S, -0.03 * S], rot: [2.05, 0.85, 0.82] },
            { len: 0.21 * S, rCrys: 0.038 * S, off: [0.05 * S, -0.02 * S, 0.04 * S], rot: [2.42, -0.25, 0.42] },
            { len: 0.16 * S, rCrys: 0.032 * S, off: [-0.02 * S, 0.04 * S, 0.05 * S], rot: [1.85, 0.15, 0.36] },
            { len: 0.15 * S, rCrys: 0.028 * S, off: [0.03 * S, 0.03 * S, -0.05 * S], rot: [2.52, 0.65, 0.28] }
        ];
        for (let c = 0; c < crystalDefs.length; c++) {
            const cd = crystalDefs[c];
            const rawPrism = makeLatheProfile([
                [0, 0],
                [cd.rCrys * 0.88, 0.015 * S],
                [cd.rCrys, cd.len * 0.68],
                [cd.rCrys * 0.18, cd.len * 0.96],
                [0, cd.len]
            ], 6, null, 25);
            const facetedPrism = bakeConvexEdgeHighlight(makeFaceted(rawPrism), 0.14);
            const cMesh = markNamedPart(makeMesh(`crystal_shard_${c + 1}`, facetedPrism, matCrystal));
            cMesh.position.set(
                crystalPocket[0] + cd.off[0],
                crystalPocket[1] + cd.off[1],
                crystalPocket[2] + cd.off[2]
            );
            cMesh.rotation.set(cd.rot[0], cd.rot[1], cd.rot[2]);
            animGroup.add(cMesh);
        }

        const mossDefs = [
            { pos: [0.30 * S, L.canopyCenterY + 0.07 * S, 0.18 * S], rM: 0.13 * S, sx: 1.32, sy: 0.68, sz: 1.15 },
            { pos: [0.40 * S, L.canopyCenterY - 0.02 * S, 0.05 * S], rM: 0.10 * S, sx: 1.18, sy: 0.72, sz: 1.05 },
            { pos: [0.22 * S, L.canopyCenterY + 0.09 * S, -0.22 * S], rM: 0.11 * S, sx: 1.25, sy: 0.62, sz: 1.12 }
        ];
        for (let m = 0; m < mossDefs.length; m++) {
            const md = mossDefs[m];
            const mGeo = makeSmoothBlob(md.rM, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.1, scaleX: md.sx, scaleY: md.sy, scaleZ: md.sz, seed: 420 + m });
            const mMesh = markNamedPart(makeMesh(`cave_moss_pad_${m + 1}`, mGeo, matMoss));
            mMesh.position.set(md.pos[0], md.pos[1], md.pos[2]);
            animGroup.add(mMesh);
        }
    }

    addSocket('roof_mount', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    addAutoCollider(canopyMesh, { name: 'col_stalactite_canopy', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mainSpire, { name: 'col_stalactite_spire', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'terrain' });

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
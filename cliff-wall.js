// Asset: cliff_wall | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'cliff_wall',
    name: 'Cliff Wall',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_boundary', 'climbable_ledge', 'night_crystals', 'snap_extensible'],
    sceneTags: ['cliff', 'rock', 'wall', 'nature', 'terrain', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_granite', options: ['alpine_granite', 'canyon_sandstone', 'mossy_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 4.0, min: 3.0, max: 5.2, step: 0.2 },
        wallWidth: { type: 'number', group: 'proportion', default: 4.6, min: 3.6, max: 5.6, step: 0.2 },
        hasOverhangAndFoliage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Granite Cliff', values: { colorway: 'alpine_granite', accentColor: '', wallHeight: 4.0, wallWidth: 4.6, hasOverhangAndFoliage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Crag Outcrop', values: { colorway: 'alpine_granite', accentColor: '', wallHeight: 3.0, wallWidth: 3.6, hasOverhangAndFoliage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Canyon Bluff', values: { colorway: 'canyon_sandstone', accentColor: '', wallHeight: 5.2, wallWidth: 5.6, hasOverhangAndFoliage: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Glowstone Basalt Wall', values: { colorway: 'mossy_basalt', accentColor: '#00E5FF', wallHeight: 4.2, wallWidth: 4.8, hasOverhangAndFoliage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sheer Red Mesa', values: { colorway: 'canyon_sandstone', accentColor: '#FF9E2C', wallHeight: 4.6, wallWidth: 4.2, hasOverhangAndFoliage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_boulder_cluster', 'alpine_pine_tree', 'wooden_trail_signpost', 'stone_cliff_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_granite', 'canyon_sandstone', 'mossy_basalt'], 'alpine_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 3.0, 5.2, 4.0);
    const wallWidth = clamp(options.wallWidth, 3.6, 5.6, 4.6);
    const hasOverhangAndFoliage = options.hasOverhangAndFoliage !== undefined ? Boolean(options.hasOverhangAndFoliage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wallHeight, wallWidth, hasOverhangAndFoliage, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_granite: {
            stone: '#7E8794', strata: '#59616E', soil: '#7A634C',
            grass: '#56A846', foliage: '#3B8C5A', wood: '#7D5432',
            crystal: '#00E5FF', runeBg: '#626B78', runeInk: '#E8DFCA'
        },
        canyon_sandstone: {
            stone: '#C67B4E', strata: '#945332', soil: '#A86B43',
            grass: '#889E44', foliage: '#5D7A3B', wood: '#6E4726',
            crystal: '#FF9E2C', runeBg: '#8A4E2F', runeInk: '#FFF2D6'
        },
        mossy_basalt: {
            stone: '#525964', strata: '#393F48', soil: '#4E4B42',
            grass: '#46964B', foliage: '#2E6F40', wood: '#5A3A22',
            crystal: '#00E5FF', runeBg: '#3D444E', runeInk: '#CBEAD6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_granite;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        plinthW: (wallWidth + 0.52) * S,
        plinthH: 0.30 * S,
        plinthD: 2.75 * S,
        wallW: wallWidth * S,
        wallH: wallHeight * S,
        wallD: 2.20 * S,
        turfH: 0.36 * S,
        overhangD: 0.92 * S,
        rPiton: 0.065 * S,
        rRope: 0.026 * S,
        rCrystal: 0.11 * S,
        rVine: 0.038 * S
    });

    const matStone = makeMat('mat_cliff_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStrata = makeMat('mat_cliff_strata', 'secondary_trim', {
        color: pal.strata, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_cliff_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone'
    });
    const matGrass = makeMat('mat_cliff_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.78, metalness: 0.02
    });
    const matFoliage = makeMat('mat_cliff_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.72, metalness: 0.02
    });
    const matWood = makeMat('mat_cliff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matIron = makeMat('mat_cliff_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_cliff_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.12,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.18,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matTrailDecal = makeCanvasDecal('mat_cliff_trail_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.runeBg;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.runeInk;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.runeInk;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.68);
        ctx2d.lineTo(w * 0.45, h * 0.32);
        ctx2d.lineTo(w * 0.56, h * 0.52);
        ctx2d.lineTo(w * 0.66, h * 0.38);
        ctx2d.lineTo(w * 0.78, h * 0.68);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PEAK', w * 0.5, h * 0.82, w * 0.56);
    }, { width: 512, height: 512, roughness: 0.55, metalness: 0.05, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_granite;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_cliff_stone) matByName.mat_cliff_stone.color.set(p.stone);
        if (matByName.mat_cliff_strata) matByName.mat_cliff_strata.color.set(p.strata);
        if (matByName.mat_cliff_soil) matByName.mat_cliff_soil.color.set(p.soil);
        if (matByName.mat_cliff_grass) matByName.mat_cliff_grass.color.set(p.grass);
        if (matByName.mat_cliff_foliage) matByName.mat_cliff_foliage.color.set(p.foliage);
        if (matByName.mat_cliff_wood) matByName.mat_cliff_wood.color.set(p.wood);
        if (matByName.mat_cliff_crystal) {
            matByName.mat_cliff_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_cliff_crystal, cHex, 0.18);
            setNightEmissive(matByName.mat_cliff_crystal, cHex, 1.55);
        }
    });

    const basePlinth = markNamedPart(makeMesh(
        'cliff_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4, 0.93)),
        matSoil
    ));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const baseTopY = L.plinthH - 0.04 * S;

    const corePrims = [
        { op: 'add', a: [-L.wallW * 0.28, baseTopY + 0.35 * S, -0.05 * S], b: [-L.wallW * 0.24, L.wallH * 0.90, -0.02 * S], r: [0.88 * S, 0.72 * S], k: 0.28 },
        { op: 'add', a: [0.02 * S, baseTopY + 0.40 * S, -0.10 * S], b: [0.06 * S, L.wallH * 0.94, -0.04 * S], r: [0.96 * S, 0.80 * S], k: 0.30 },
        { op: 'add', a: [L.wallW * 0.29, baseTopY + 0.34 * S, -0.04 * S], b: [L.wallW * 0.25, L.wallH * 0.86, 0.02 * S], r: [0.86 * S, 0.68 * S], k: 0.28 },
        { op: 'sub', pos: [-L.wallW * 0.12, baseTopY + L.wallH * 0.34, L.wallD * 0.42], r: 0.52 * S, k: 0.18 },
        { op: 'sub', pos: [L.wallW * 0.18, baseTopY + L.wallH * 0.60, L.wallD * 0.44], r: 0.46 * S, k: 0.18 }
    ];
    const coreGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeImplicitBlob(corePrims, { resolution: 24, blend: 0.26, noiseAmp: 0.045, noiseFreq: 1.7, seed: 42 })),
        0.14, 0.36
    );
    const coreMass = markNamedPart(makeMesh('cliff_core_mass', coreGeo, matStone));
    animGroup.add(coreMass);

    const colSpecs = [
        { id: 'l_outer', x: -L.wallW * 0.37, w: L.wallW * 0.28, h: L.wallH * 0.82, d: L.wallD * 0.78, z: 0.10 * S, mat: matStone, rz: 0.025 },
        { id: 'l_inner', x: -L.wallW * 0.14, w: L.wallW * 0.30, h: L.wallH * 0.96, d: L.wallD * 0.88, z: -0.06 * S, mat: matStrata, rz: -0.018 },
        { id: 'center', x: 0.08 * S, w: L.wallW * 0.32, h: L.wallH * 0.98, d: L.wallD * 0.84, z: 0.06 * S, mat: matStone, rz: 0.014 },
        { id: 'r_inner', x: L.wallW * 0.26, w: L.wallW * 0.27, h: L.wallH * 0.90, d: L.wallD * 0.76, z: -0.08 * S, mat: matStrata, rz: -0.022 },
        { id: 'r_outer', x: L.wallW * 0.40, w: L.wallW * 0.24, h: L.wallH * 0.74, d: L.wallD * 0.70, z: 0.14 * S, mat: matStone, rz: -0.032 }
    ];
    for (const c of colSpecs) {
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(c.w, c.h, c.d, 0.14 * S, 2, 2.35, 0.88), 0.12, 0.35);
        const colMesh = markNamedPart(makeMesh(`cliff_column_${c.id}`, colGeo, c.mat));
        colMesh.position.set(c.x, baseTopY + c.h * 0.5, c.z);
        colMesh.rotation.z = c.rz;
        colMesh.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(colMesh);
    }

    const strataSpecs = [
        { id: 'low', x: -0.18 * S, y: baseTopY + L.wallH * 0.26, z: L.wallD * 0.32, w: L.wallW * 0.72, h: 0.34 * S, d: 0.78 * S, rz: 0.028 },
        { id: 'mid', x: 0.22 * S, y: baseTopY + L.wallH * 0.54, z: L.wallD * 0.28, w: L.wallW * 0.66, h: 0.32 * S, d: 0.72 * S, rz: -0.032 },
        { id: 'high', x: -0.10 * S, y: baseTopY + L.wallH * 0.79, z: L.wallD * 0.24, w: L.wallW * 0.78, h: 0.30 * S, d: 0.68 * S, rz: 0.018 }
    ];
    for (const st of strataSpecs) {
        const stGeo = bakeConvexEdgeHighlight(makeRoundedBox(st.w, st.h, st.d, 0.08 * S, 2, 2.4, 0.94), 0.14, 0.34);
        const stMesh = markNamedPart(makeMesh(`cliff_strata_ledge_${st.id}`, stGeo, matStrata));
        stMesh.position.set(st.x, st.y, st.z);
        stMesh.rotation.z = st.rz;
        animGroup.add(stMesh);
    }

    const rearSpecs = [
        { id: 'back_l', x: -L.wallW * 0.28, y: baseTopY + L.wallH * 0.38, z: -L.wallD * 0.34, w: L.wallW * 0.36, h: L.wallH * 0.76, d: 0.74 * S, rz: 0.03 },
        { id: 'back_c', x: 0.05 * S, y: baseTopY + L.wallH * 0.44, z: -L.wallD * 0.40, w: L.wallW * 0.34, h: L.wallH * 0.88, d: 0.68 * S, rz: -0.02 },
        { id: 'back_r', x: L.wallW * 0.31, y: baseTopY + L.wallH * 0.32, z: -L.wallD * 0.32, w: L.wallW * 0.32, h: L.wallH * 0.64, d: 0.72 * S, rz: -0.035 }
    ];
    for (const rb of rearSpecs) {
        const rbGeo = bakeConvexEdgeHighlight(makeRoundedBox(rb.w, rb.h, rb.d, 0.12 * S, 2, 2.38, 0.86), 0.12, 0.36);
        const rbMesh = makeMesh(`cliff_rear_buttress_${rb.id}`, rbGeo, matStone);
        rbMesh.position.set(rb.x, rb.y, rb.z);
        rbMesh.rotation.z = rb.rz;
        animGroup.add(rbMesh);
    }

    const crownY = baseTopY + L.wallH * 0.94;
    const turfCapMain = markNamedPart(makeMesh(
        'cliff_turf_cap_main',
        makeRoundedBox(L.wallW * 0.76, L.turfH, L.wallD * 0.92, 0.14 * S, 2, 2.5, 0.96),
        matGrass
    ));
    turfCapMain.position.set(-0.04 * S, crownY + L.turfH * 0.35, 0.02 * S);
    animGroup.add(turfCapMain);

    const turfCapLeft = makeMesh(
        'cliff_turf_cap_l',
        makeSmoothBlob(0.58 * S, { wSeg: 12, hSeg: 8, amp: 0.09, scaleX: 1.55, scaleY: 0.38, scaleZ: 1.25, seed: 11 }),
        matGrass
    );
    turfCapLeft.position.set(-L.wallW * 0.34, baseTopY + L.wallH * 0.82 + 0.06 * S, 0.08 * S);
    animGroup.add(turfCapLeft);

    const turfCapRight = makeMesh(
        'cliff_turf_cap_r',
        makeSmoothBlob(0.54 * S, { wSeg: 12, hSeg: 8, amp: 0.10, scaleX: 1.42, scaleY: 0.36, scaleZ: 1.18, seed: 23 }),
        matGrass
    );
    turfCapRight.position.set(L.wallW * 0.36, baseTopY + L.wallH * 0.75 + 0.05 * S, 0.10 * S);
    animGroup.add(turfCapRight);

    const trailBoulder = markNamedPart(makeMesh(
        'cliff_trail_boulder',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.72 * S, 0.58 * S, 0.12 * S, 2, 2.35, 0.88), 0.12, 0.36),
        matStone
    ));
    trailBoulder.position.set(L.wallW * 0.32, L.plinthH + 0.32 * S, L.wallD * 0.44);
    trailBoulder.rotation.y = -0.22;
    animGroup.add(trailBoulder);
    mountSurfaceDecal('cliff_trail_marker_decal', trailBoulder, matTrailDecal, [0.44 * S, 0.44 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    const talusSpecs = [
        { id: 'front_l1', x: -L.wallW * 0.36, y: L.plinthH + 0.24 * S, z: L.wallD * 0.45, r: 0.36 * S, sx: 1.25, sy: 0.78, sz: 1.05, sd: 5 },
        { id: 'front_l2', x: -L.wallW * 0.18, y: L.plinthH + 0.18 * S, z: L.wallD * 0.48, r: 0.28 * S, sx: 1.32, sy: 0.72, sz: 0.95, sd: 9 },
        { id: 'front_r1', x: L.wallW * 0.14, y: L.plinthH + 0.20 * S, z: L.wallD * 0.46, r: 0.30 * S, sx: 1.18, sy: 0.75, sz: 1.10, sd: 14 },
        { id: 'back_l1', x: -L.wallW * 0.34, y: L.plinthH + 0.22 * S, z: -L.wallD * 0.44, r: 0.34 * S, sx: 1.22, sy: 0.74, sz: 1.08, sd: 19 },
        { id: 'back_r1', x: L.wallW * 0.26, y: L.plinthH + 0.25 * S, z: -L.wallD * 0.45, r: 0.38 * S, sx: 1.30, sy: 0.80, sz: 1.02, sd: 27 }
    ];
    for (const tb of talusSpecs) {
        const bGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(tb.r, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: tb.sx, scaleY: tb.sy, scaleZ: tb.sz, seed: tb.sd })),
            0.12, 0.38
        );
        const bMesh = makeMesh(`cliff_talus_boulder_${tb.id}`, bGeo, matStrata);
        bMesh.position.set(tb.x, tb.y, tb.z);
        animGroup.add(bMesh);
    }

    const pitonRingGeo = makeLatheProfile([
        [0, 0], [L.rPiton * 0.55, 0], [L.rPiton * 0.55, 0.16 * S], [L.rPiton * 0.95, 0.20 * S],
        [L.rPiton * 0.95, 0.26 * S], [0, 0.26 * S]
    ], 10);
    const pitonA = [-L.wallW * 0.22, baseTopY + L.wallH * 0.60, L.wallD * 0.40];
    const pitonB = [L.wallW * 0.08, baseTopY + L.wallH * 0.46, L.wallD * 0.42];
    for (const [pi, pt] of [[1, pitonA], [2, pitonB]]) {
        const piton = markNamedPart(makeMesh(`cliff_piton_${pi}`, pitonRingGeo, matIron));
        piton.position.set(pt[0], pt[1], pt[2] - 0.08 * S);
        piton.rotation.x = Math.PI * 0.5;
        animGroup.add(piton);
    }
    pitonRingGeo.dispose();

    const ropePts = [
        [pitonA[0], pitonA[1], pitonA[2] + 0.12 * S],
        [(pitonA[0] + pitonB[0]) * 0.5, (pitonA[1] + pitonB[1]) * 0.5 - 0.24 * S, Math.max(pitonA[2], pitonB[2]) + 0.18 * S],
        [pitonB[0], pitonB[1], pitonB[2] + 0.12 * S],
        [pitonB[0] + 0.14 * S, pitonB[1] - 0.58 * S, pitonB[2] + 0.10 * S]
    ];
    const climbRope = markNamedPart(makeMesh(
        'cliff_climbing_rope',
        makeTaperedTube(ropePts, L.rRope, 18, 8, { profile: 'round' }),
        matWood
    ));
    animGroup.add(climbRope);

    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, 0], [L.rCrystal, 0.04 * S], [L.rCrystal * 0.85, 0.34 * S], [0, 0.52 * S]
    ], 6));
    const crystalPlacements = [
        { id: 'alcove_1', pos: [-L.wallW * 0.14, baseTopY + L.wallH * 0.30, L.wallD * 0.38], rot: [0.35, 0.2, -0.25], sc: 1.0 },
        { id: 'alcove_2', pos: [-L.wallW * 0.08, baseTopY + L.wallH * 0.28, L.wallD * 0.40], rot: [0.48, -0.3, 0.32], sc: 0.72 },
        { id: 'alcove_3', pos: [-L.wallW * 0.18, baseTopY + L.wallH * 0.33, L.wallD * 0.36], rot: [0.22, 0.5, -0.44], sc: 0.64 },
        { id: 'crevice_1', pos: [L.wallW * 0.16, baseTopY + L.wallH * 0.57, L.wallD * 0.38], rot: [0.40, -0.2, 0.28], sc: 0.86 },
        { id: 'crevice_2', pos: [L.wallW * 0.22, baseTopY + L.wallH * 0.55, L.wallD * 0.37], rot: [0.52, 0.4, -0.30], sc: 0.62 }
    ];
    for (const cr of crystalPlacements) {
        const cm = makeMesh(`cliff_crystal_${cr.id}`, crystalGeo, matCrystal);
        cm.position.set(cr.pos[0], cr.pos[1], cr.pos[2]);
        cm.rotation.set(cr.rot[0], cr.rot[1], cr.rot[2]);
        cm.scale.setScalar(cr.sc);
        animGroup.add(cm);
    }
    crystalGeo.dispose();

    if (hasOverhangAndFoliage) {
        const overhangX = -L.wallW * 0.22;
        const overhangY = baseTopY + L.wallH * 0.86;
        const overhangLedge = markNamedPart(makeMesh(
            'cliff_overhang_ledge',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.42, 0.52 * S, L.overhangD, 0.12 * S, 2, 2.35, 0.90), 0.14, 0.35),
            matStone
        ));
        overhangLedge.position.set(overhangX, overhangY, L.wallD * 0.38);
        overhangLedge.rotation.z = 0.05;
        animGroup.add(overhangLedge);

        const overhangTurf = makeMesh(
            'cliff_overhang_turf',
            makeSmoothBlob(0.56 * S, { wSeg: 12, hSeg: 8, amp: 0.10, scaleX: 1.55, scaleY: 0.36, scaleZ: 0.95, seed: 33 }),
            matGrass
        );
        overhangTurf.position.set(overhangX, overhangY + 0.26 * S, L.wallD * 0.40);
        animGroup.add(overhangTurf);

        const rootPts = [
            [overhangX - 0.34 * S, overhangY + 0.24 * S, L.wallD * 0.24],
            [overhangX - 0.44 * S, overhangY - 0.18 * S, L.wallD * 0.44],
            [overhangX - 0.38 * S, overhangY - 0.68 * S, L.wallD * 0.42],
            [overhangX - 0.26 * S, overhangY - 1.10 * S, L.wallD * 0.30]
        ];
        const cliffRoot = markNamedPart(makeMesh(
            'cliff_gnarled_root',
            makeTaperedTube(rootPts, [0.11 * S, 0.08 * S, 0.055 * S, 0.028 * S], 16, 8, { profile: 'round' }),
            matWood
        ));
        animGroup.add(cliffRoot);

        const shrubGeo = makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.12, seed: 51 });
        const shrubCoords = [
            ['top_l1', overhangX - 0.18 * S, overhangY + 0.50 * S, L.wallD * 0.34, 1.05],
            ['top_l2', overhangX + 0.20 * S, overhangY + 0.44 * S, L.wallD * 0.24, 0.82],
            ['top_r1', L.wallW * 0.24, crownY + L.turfH * 0.72, -0.10 * S, 1.15],
            ['top_r2', L.wallW * 0.36, crownY + L.turfH * 0.56, 0.18 * S, 0.78],
            ['ledge_m', L.wallW * 0.24, baseTopY + L.wallH * 0.54 + 0.22 * S, L.wallD * 0.44, 0.68]
        ];
        for (const [sid, sx, sy, sz, ssc] of shrubCoords) {
            const sh = makeMesh(`cliff_shrub_${sid}`, shrubGeo, matFoliage);
            sh.position.set(sx, sy, sz);
            sh.scale.setScalar(ssc);
            animGroup.add(sh);
        }
        shrubGeo.dispose();

        const vineConfigs = [
            { id: '1', x: -L.wallW * 0.06, topY: crownY + 0.10 * S, len: 1.45 * S, z: L.wallD * 0.46 },
            { id: '2', x: L.wallW * 0.16, topY: crownY + 0.06 * S, len: 1.15 * S, z: L.wallD * 0.44 },
            { id: '3', x: overhangX + 0.28 * S, topY: overhangY + 0.14 * S, len: 1.25 * S, z: L.wallD * 0.62 }
        ];
        const leafPuffGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.9, seed: 64 });
        for (const vc of vineConfigs) {
            const vPts = [
                [vc.x, vc.topY, vc.z - 0.10 * S],
                [vc.x + 0.08 * S, vc.topY - vc.len * 0.38, vc.z + 0.05 * S],
                [vc.x - 0.06 * S, vc.topY - vc.len * 0.74, vc.z + 0.02 * S],
                [vc.x + 0.03 * S, vc.topY - vc.len, vc.z - 0.02 * S]
            ];
            const vineMesh = makeMesh(`cliff_vine_${vc.id}`, makeTaperedTube(vPts, [L.rVine, L.rVine * 0.85, L.rVine * 0.65, L.rVine * 0.4], 12, 6), matFoliage);
            animGroup.add(vineMesh);
            for (const frac of [0.35, 0.72]) {
                const lf = makeMesh(`cliff_vine_leaf_${vc.id}_${Math.round(frac * 10)}`, leafPuffGeo, matGrass);
                lf.position.set(vc.x + (frac > 0.5 ? -0.05 * S : 0.06 * S), vc.topY - vc.len * frac, vc.z + 0.05 * S);
                animGroup.add(lf);
            }
        }
        leafPuffGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, crownY + L.turfH * 0.85, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [L.wallW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-L.wallW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider([coreMass, turfCapMain], { name: 'col_cliff_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(basePlinth, { name: 'col_cliff_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
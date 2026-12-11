// Asset: flagged_stone_pathway | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m grid-locked modular flagstone pathway tile with sculpted polygonal slabs,
// dressed curb edging, moss/grass verges, recessed iron drain grate, and asymmetric stone lantern & waymarker.

export const meta = {
    id: 'flagged_stone_pathway',
    name: 'Flagged Stone Pathway',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_terrain', 'walkable_path', 'night_lantern'],
    sceneTags: ['pathway', 'flagstone', 'stone', 'modular', 'terrain', 'garden', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cottage_moss', options: ['cottage_moss', 'sandstone_courtyard', 'moonlit_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathWidth: { type: 'number', group: 'proportion', default: 1.16, min: 0.92, max: 1.36, step: 0.11 },
        slabHeight: { type: 'number', group: 'proportion', default: 0.065, min: 0.045, max: 0.085, step: 0.01 },
        hasLanternAndWaymarker: { type: 'boolean', group: 'structure', default: true },
        hasCurbEdging: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cottage Moss Path',
            values: { colorway: 'cottage_moss', accentColor: '', pathWidth: 1.16, slabHeight: 0.065, hasLanternAndWaymarker: true, hasCurbEdging: true, nightMode: false }
        },
        compact_min: {
            label: 'Narrow Open Trail',
            values: { colorway: 'cottage_moss', accentColor: '', pathWidth: 0.92, slabHeight: 0.045, hasLanternAndWaymarker: false, hasCurbEdging: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sandstone Promenade',
            values: { colorway: 'sandstone_courtyard', accentColor: '', pathWidth: 1.36, slabHeight: 0.085, hasLanternAndWaymarker: true, hasCurbEdging: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Lantern Path',
            values: { colorway: 'moonlit_slate', accentColor: '#00E5FF', pathWidth: 1.16, slabHeight: 0.075, hasLanternAndWaymarker: true, hasCurbEdging: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Curbed Courtyard Walk',
            values: { colorway: 'sandstone_courtyard', accentColor: '#FF9E2C', pathWidth: 1.27, slabHeight: 0.055, hasLanternAndWaymarker: false, hasCurbEdging: true, nightMode: false }
        }
    },
    relatedAssets: ['mossy_stone_footbridge', 'cobblestone_garden_wall', 'stone_garden_lantern', 'wooden_milepost_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeFlaredRoof, makeSmoothBlob, makeGroundFoliageClump,
        makeFoliageAlphaTexture, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cottage_moss', 'sandstone_courtyard', 'moonlit_slate'], 'cottage_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathWidth = clamp(options.pathWidth, 0.92, 1.36, 1.16);
    const slabHeight = clamp(options.slabHeight, 0.045, 0.085, 0.065);
    const hasLanternAndWaymarker = options.hasLanternAndWaymarker !== undefined ? Boolean(options.hasLanternAndWaymarker) : true;
    const hasCurbEdging = options.hasCurbEdging !== undefined ? Boolean(options.hasCurbEdging) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pathWidth, slabHeight, hasLanternAndWaymarker, hasCurbEdging, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cottage_moss: {
            stone: '#8B929B',
            stoneAlt: '#757D87',
            curb: '#69717C',
            soil: '#644D3A',
            gravel: '#7F7363',
            turf: '#56A846',
            moss: '#3F8E3C',
            iron: '#383E48',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        sandstone_courtyard: {
            stone: '#C9AE84',
            stoneAlt: '#B5966A',
            curb: '#9E8159',
            soil: '#7B593E',
            gravel: '#A68E6E',
            turf: '#6E8F47',
            moss: '#557A39',
            iron: '#453F3A',
            brass: '#D8A852',
            glow: '#FFB347'
        },
        moonlit_slate: {
            stone: '#646F80',
            stoneAlt: '#515B6B',
            curb: '#434C5B',
            soil: '#423E45',
            gravel: '#575A64',
            turf: '#2E6F40',
            moss: '#285D3B',
            iron: '#596373',
            brass: '#B8C4D0',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cottage_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tileW = 2.0;
    const tileD = 2.0;
    const baseH = 0.14;
    const gravelH = 0.036;
    const gravelTopY = baseH + 0.016;
    const turfH = 0.044;
    const turfTopY = baseH + 0.024;
    const pathHalfW = pathWidth * 0.5;
    const vergeInnerX = pathHalfW + 0.012;
    const vergeOuterX = 0.96;
    const vergeW = Math.max(0.18, vergeOuterX - vergeInnerX);
    const lanternX = Math.min(0.82, pathHalfW + (hasCurbEdging ? 0.16 : 0.12));
    const markerX = -Math.min(0.81, pathHalfW + (hasCurbEdging ? 0.15 : 0.11));

    const L = strictLayout({
        tileW,
        tileD,
        baseH,
        gravelH,
        gravelTopY,
        turfH,
        turfTopY,
        pathW: pathWidth,
        pathHalfW,
        slabH: slabHeight,
        vergeInnerX,
        vergeOuterX,
        vergeW,
        curbW: 0.105,
        curbH: slabHeight + 0.032,
        lanternX,
        lanternZ: -0.34,
        markerX,
        markerZ: 0.42,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matSoil = makeMat('mat_path_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.0, weathering: 'subtle' });
    const matGravel = makeMat('mat_path_gravel', 'stone_mineral', { color: pal.gravel, roughness: 0.90, metalness: 0.01 });
    const matStone = makeMat('mat_path_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
    const matStoneAlt = makeMat('mat_path_stone_alt', 'stone_mineral', { color: pal.stoneAlt, roughness: 0.88, metalness: 0.02 });
    const matCurb = makeMat('mat_path_curb', 'stone_mineral', { color: pal.curb, roughness: 0.84, metalness: 0.03 });
    const matTurf = makeMat('mat_path_turf', 'primary_surface', { color: pal.turf, roughness: 0.84, metalness: 0.02 });
    const matMoss = makeMat('mat_path_moss', 'primary_surface', { color: pal.moss, roughness: 0.82, metalness: 0.02 });
    const matIron = makeMat('mat_path_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_path_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matLanternGlow = makeMat('mat_path_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const grassAlphaTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256,
        baseColor: pal.moss,
        tipColor: pal.turf
    });
    const matGrassTuft = makeMat('mat_path_grass_tuft', 'primary_surface', {
        color: '#FFFFFF',
        map: grassAlphaTex,
        alphaTest: 0.35,
        roughness: 0.80,
        metalness: 0.0,
        side: THREE.DoubleSide,
        aoBottom: 0.50
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cottage_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_path_soil) matByName.mat_path_soil.color.set(p.soil);
        if (matByName.mat_path_gravel) matByName.mat_path_gravel.color.set(p.gravel);
        if (matByName.mat_path_stone) matByName.mat_path_stone.color.set(p.stone);
        if (matByName.mat_path_stone_alt) matByName.mat_path_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_path_curb) matByName.mat_path_curb.color.set(p.curb);
        if (matByName.mat_path_turf) matByName.mat_path_turf.color.set(p.turf);
        if (matByName.mat_path_moss) matByName.mat_path_moss.color.set(p.moss);
        if (matByName.mat_path_iron) matByName.mat_path_iron.color.set(p.iron);
        if (matByName.mat_path_brass) matByName.mat_path_brass.color.set(p.brass);
        if (matByName.mat_path_lantern_glow) {
            matByName.mat_path_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_path_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_path_lantern_glow, g, 1.55);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'pathway_earth_plinth',
        makeRoundedBox(L.tileW, L.baseH, L.tileD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matSoil
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const gravelBed = markNamedPart(makeMesh(
        'pathway_gravel_bed',
        makeRoundedBox(L.pathW + 0.02, L.gravelH, 1.96, 0.012, 1, L.smoothness),
        matGravel
    ));
    gravelBed.position.set(0, L.gravelTopY - L.gravelH * 0.5, 0);
    animGroup.add(gravelBed);

    const vergeGeo = makeRoundedBox(L.vergeW, L.turfH, 1.94, 0.016, 2, L.smoothness);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const verge = markNamedPart(makeMesh(`pathway_turf_verge_${tag}`, vergeGeo, matTurf));
        verge.position.set(sgn * (L.vergeInnerX + L.vergeW * 0.5), L.turfTopY - L.turfH * 0.5, 0);
        animGroup.add(verge);
    }
    vergeGeo.dispose();

    const makeFlagstonePoly = (rx, rz, skewA, skewB) => [
        [-rx * 0.94, -rz * (0.76 + skewA)],
        [rx * 0.14, -rz * 0.98],
        [rx * 0.96, -rz * (0.68 - skewB)],
        [rx * 0.92, rz * (0.72 + skewA)],
        [-rx * 0.18, rz * 0.96],
        [-rx * 0.96, rz * (0.66 - skewB)]
    ];

    const wScale = L.pathW / 1.16;
    const slabDefs = [
        { x: -0.24 * wScale, z: -0.74, rx: 0.25 * wScale, rz: 0.19, hMul: 1.04, alt: false, skA: 0.06, skB: -0.04 },
        { x: 0.26 * wScale, z: -0.72, rx: 0.23 * wScale, rz: 0.20, hMul: 0.95, alt: true, skA: -0.05, skB: 0.05 },
        { x: -0.30 * wScale, z: -0.34, rx: 0.20 * wScale, rz: 0.18, hMul: 0.96, alt: true, skA: 0.04, skB: 0.06 },
        { x: 0.14 * wScale, z: -0.32, rx: 0.28 * wScale, rz: 0.21, hMul: 1.08, alt: false, skA: -0.06, skB: -0.03 },
        { x: -0.18 * wScale, z: 0.04, rx: 0.29 * wScale, rz: 0.20, hMul: 1.10, alt: false, skA: 0.05, skB: 0.04 },
        { x: 0.30 * wScale, z: 0.05, rx: 0.20 * wScale, rz: 0.18, hMul: 0.92, alt: true, skA: -0.04, skB: 0.06 },
        { x: -0.28 * wScale, z: 0.42, rx: 0.23 * wScale, rz: 0.19, hMul: 1.02, alt: true, skA: 0.06, skB: -0.05 },
        { x: 0.16 * wScale, z: 0.38, rx: 0.22 * wScale, rz: 0.17, hMul: 0.98, alt: false, skA: -0.03, skB: 0.04 },
        { x: -0.20 * wScale, z: 0.76, rx: 0.26 * wScale, rz: 0.17, hMul: 1.00, alt: false, skA: 0.04, skB: -0.06 },
        { x: 0.26 * wScale, z: 0.76, rx: 0.21 * wScale, rz: 0.16, hMul: 0.94, alt: true, skA: -0.05, skB: 0.05 },
        { x: 0.02 * wScale, z: -0.53, rx: 0.13 * wScale, rz: 0.11, hMul: 0.88, alt: true, skA: 0.03, skB: -0.02 }
    ];

    for (let i = 0; i < slabDefs.length; i++) {
        const sd = slabDefs[i];
        const sh = L.slabH * sd.hMul;
        const pts = makeFlagstonePoly(sd.rx, sd.rz, sd.skA, sd.skB);
        const geo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, sh, 0.012, {
            axis: 'y',
            cornerRadius: Math.min(0.042, sd.rx * 0.22),
            cornerSegments: 2,
            bevelSegments: 2
        }));
        const mesh = makeMesh(`flagstone_${i + 1}`, geo, sd.alt ? matStoneAlt : matStone);
        if (i < 4) markNamedPart(mesh);
        mesh.position.set(sd.x, L.gravelTopY - 0.018 + sh * 0.5, sd.z);
        mesh.rotation.set((rand() - 0.5) * 0.045, (rand() - 0.5) * 0.09, (rand() - 0.5) * 0.045);
        animGroup.add(mesh);
        geo.dispose();
    }

    if (hasCurbEdging) {
        const curbZCenters = [-0.74, -0.37, 0.0, 0.37, 0.74];
        const curbX = L.pathHalfW + L.curbW * 0.42;
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            for (let ci = 0; ci < curbZCenters.length; ci++) {
                const cz = curbZCenters[ci];
                const lenZ = 0.31 + ((ci % 2 === 0) ? 0.02 : -0.015);
                const ch = L.curbH * (0.94 + (ci % 3) * 0.04);
                const cGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, ch, lenZ, 0.016, 1, L.smoothness));
                const curb = makeMesh(`curb_${sideTag}_${ci + 1}`, cGeo, matCurb);
                if (ci === 0) markNamedPart(curb);
                curb.position.set(sgn * curbX, L.turfTopY - 0.020 + ch * 0.5, cz);
                curb.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.04);
                animGroup.add(curb);
                cGeo.dispose();
            }
        }
    }

    const mossCoords = [
        [-L.pathHalfW - 0.06, -0.55, 0.11, 0.05],
        [L.pathHalfW + 0.07, 0.20, 0.12, 0.055],
        [-L.pathHalfW - 0.09, 0.16, 0.10, 0.048],
        [L.pathHalfW + 0.08, 0.68, 0.13, 0.052],
        [-0.03, -0.14, 0.075, 0.036],
        [0.08, 0.56, 0.07, 0.034]
    ];
    for (let mi = 0; mi < mossCoords.length; mi++) {
        const [mx, mz, mr, mh] = mossCoords[mi];
        const clampedX = Math.max(-0.88, Math.min(0.88, mx));
        const mGeo = makeSmoothBlob(mr, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: mh / mr, scaleZ: 1.05, seed: 40 + mi * 7 });
        const moss = makeMesh(`moss_cushion_${mi + 1}`, mGeo, matMoss);
        const hostY = Math.abs(clampedX) > L.pathHalfW ? L.turfTopY : L.gravelTopY;
        moss.position.set(clampedX, hostY + mh * 0.25, mz);
        animGroup.add(moss);
        mGeo.dispose();
    }

    const pebbleSpots = [
        [0.02, -0.84, 0.036], [-0.04, -0.22, 0.032], [0.06, 0.21, 0.038], [-0.02, 0.60, 0.034],
        [L.pathHalfW + 0.14, -0.78, 0.042], [-L.pathHalfW - 0.13, -0.12, 0.040],
        [L.pathHalfW + 0.15, 0.44, 0.038], [-L.pathHalfW - 0.12, 0.78, 0.044]
    ];
    for (let pi = 0; pi < pebbleSpots.length; pi++) {
        const [px, pz, pr] = pebbleSpots[pi];
        const clampedX = Math.max(-0.89, Math.min(0.89, px));
        const pGeo = makeSmoothBlob(pr, { wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.2, scaleY: 0.65, scaleZ: 0.95, seed: 100 + pi * 11 });
        const pebble = makeMesh(`pathway_pebble_${pi + 1}`, pGeo, pi % 2 === 0 ? matStoneAlt : matCurb);
        const hostY = Math.abs(clampedX) > L.pathHalfW ? L.turfTopY : L.gravelTopY;
        pebble.position.set(clampedX, hostY + pr * 0.22, pz);
        pebble.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pebble);
        pGeo.dispose();
    }

    const tuftCoords = [
        [Math.min(0.86, L.vergeInnerX + L.vergeW * 0.65), -0.72],
        [Math.min(0.86, L.vergeInnerX + L.vergeW * 0.58), 0.78],
        [-Math.min(0.86, L.vergeInnerX + L.vergeW * 0.62), -0.64],
        [-Math.min(0.86, L.vergeInnerX + L.vergeW * 0.56), 0.04]
    ];
    for (let ti = 0; ti < tuftCoords.length; ti++) {
        const tuft = makeGroundFoliageClump(`grass_tuft_${ti + 1}`, matGrassTuft, {
            blades: 5,
            width: 0.15,
            height: 0.16 + (ti % 2) * 0.03,
            tiltDeg: 24,
            shadow: false
        });
        tuft.position.set(tuftCoords[ti][0], L.turfTopY - 0.010, tuftCoords[ti][1]);
        tuft.rotation.y = ti * 1.1;
        animGroup.add(tuft);
    }

    if (hasLanternAndWaymarker) {
        const lanternGroup = markNamedPart(makeGroup('garden_lantern_group'));
        lanternGroup.position.set(L.lanternX, L.turfTopY - 0.016, L.lanternZ);
        animGroup.add(lanternGroup);

        const lPlinth = makeMesh('lantern_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.08, 0.20, 0.016, 1, L.smoothness)), matCurb);
        lPlinth.position.set(0, 0.04, 0);
        lanternGroup.add(lPlinth);

        const lShaft = makeMesh('lantern_shaft', makeRoundedBox(0.11, 0.24, 0.11, 0.016, 1, L.smoothness, 0.88), matStone);
        lShaft.position.set(0, 0.19, 0);
        lanternGroup.add(lShaft);

        const lPlatform = makeMesh('lantern_platform', bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.045, 0.19, 0.012, 1, L.smoothness)), matCurb);
        lPlatform.position.set(0, 0.32, 0);
        lanternGroup.add(lPlatform);

        const postGeo = makeRoundedBox(0.024, 0.15, 0.024, 0.005, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matIron);
                post.position.set(sx * 0.062, 0.41, sz * 0.062);
                lanternGroup.add(post);
            }
        }
        postGeo.dispose();

        const lCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.082, 0.115, 0.082, 0.018, 2, 2.2), matLanternGlow, false));
        lCore.position.set(0, 0.41, 0);
        lanternGroup.add(lCore);

        const lRoof = markNamedPart(makeMesh('lantern_pagoda_roof', makeFlaredRoof(0.25, 0.11, 0.25, 0.032, 0.022, { ridgeAxis: 'x' }), matCurb));
        lRoof.position.set(0, 0.48, 0);
        lanternGroup.add(lRoof);

        const lFinial = makeMesh('lantern_brass_finial', makeSmoothBlob(0.028, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0 }), matBrass);
        lFinial.position.set(0, 0.615, 0);
        lanternGroup.add(lFinial);

        const markerBase = makeMesh('waymarker_plinth', makeRoundedBox(0.21, 0.055, 0.15, 0.014, 1, L.smoothness), matCurb);
        markerBase.position.set(L.markerX, L.turfTopY - 0.012 + 0.027, L.markerZ);
        animGroup.add(markerBase);

        const markerStone = markNamedPart(makeMesh('waymarker_milestone', bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.34, 0.11, 0.024, 2, L.smoothness, 0.86)), matStone));
        markerStone.position.set(L.markerX, L.turfTopY + 0.035 + 0.17, L.markerZ);
        animGroup.add(markerStone);

        const motifDecalMat = makeCanvasDecal('mat_waymarker_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
                bgColor: pal.curb,
                primaryColor: pal.brass,
                accentColor: glowHex
            });
        }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });
        mountSurfaceDecal('waymarker_rune_decal', markerStone, motifDecalMat, [0.11, 0.14], {
            face: '+z',
            offsetUV: [0, 0.02],
            surfaceOffset: 0.005,
            conformToSurface: 'auto',
            parent: animGroup
        });

        const drainX = Math.max(-L.pathHalfW + 0.14, L.pathHalfW - 0.15);
        const drainZ = 0.58;
        const drainFrame = markNamedPart(makeMesh('pathway_drain_grate', makeRecessedPanel(0.22, 0.042, 0.18, 0.028, 0.024, 0.006, { upAxis: '+y' }), matIron));
        drainFrame.position.set(drainX, L.gravelTopY - 0.012 + 0.021, drainZ);
        animGroup.add(drainFrame);

        const barGeo = makeRoundedBox(0.16, 0.014, 0.016, 0.003, 1, 2.5);
        for (const [bi, dz] of [[-0.042, -0.042], [0, 0], [0.042, 0.042]].entries()) {
            const bar = makeMesh(`drain_bar_${bi + 1}`, barGeo, matIron);
            bar.position.set(drainX, L.gravelTopY + 0.004, drainZ + dz[0]);
            animGroup.add(bar);
        }
        barGeo.dispose();

        addAutoCollider(lanternGroup, { name: 'col_pathway_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    addSocket('entry_port', animGroup, [0, L.gravelTopY, -1.0], [0, Math.PI, 0], { accepts: ['modular_terrain'] });
    addSocket('exit_port', animGroup, [0, L.gravelTopY, 1.0], [0, 0, 0], { accepts: ['modular_terrain'] });
    addSocket('tile_center', animGroup, [0, L.gravelTopY + L.slabH * 0.7, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(baseSlab, { name: 'col_pathway_ground', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
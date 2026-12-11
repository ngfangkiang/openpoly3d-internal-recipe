// Asset: stepping_stone_path | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama
// Vinyl Chibi meandering flagstone garden path with moss cushions, edging logs, and optional stone lantern.

export const meta = {
    id: 'stepping_stone_path',
    name: 'Stepping Stone Path',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkable_path', 'ground_scatter', 'night_lantern'],
    sceneTags: ['stepping_stone', 'path', 'garden', 'scatter', 'nature', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_meadow', options: ['mossy_meadow', 'zen_sandstone', 'autumn_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathLength: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.3 },
        stoneCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasLanternAndFlowers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mossy Meadow Path',
            values: { colorway: 'mossy_meadow', accentColor: '', pathLength: 2.2, stoneCount: 5, hasLanternAndFlowers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Short Bare Stepping Stones',
            values: { colorway: 'mossy_meadow', accentColor: '', pathLength: 1.6, stoneCount: 4, hasLanternAndFlowers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Zen Garden Walk',
            values: { colorway: 'zen_sandstone', accentColor: '', pathLength: 2.8, stoneCount: 7, hasLanternAndFlowers: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Autumn Path',
            values: { colorway: 'autumn_slate', accentColor: '#FF9E2C', pathLength: 2.2, stoneCount: 6, hasLanternAndFlowers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Sandstone Trail',
            values: { colorway: 'zen_sandstone', accentColor: '#56A846', pathLength: 2.5, stoneCount: 5, hasLanternAndFlowers: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mossy_garden_lantern', 'wooden_garden_bench', 'koi_pond_diorama', 'bamboo_garden_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_meadow', 'zen_sandstone', 'autumn_slate'], 'mossy_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathLength = clamp(options.pathLength, 1.6, 2.8, 2.2);
    const stoneCount = clampInt(options.stoneCount, 4, 7, 5);
    const hasLanternAndFlowers = options.hasLanternAndFlowers !== undefined ? Boolean(options.hasLanternAndFlowers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pathLength, stoneCount, hasLanternAndFlowers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_meadow: {
            soil: '#6E5239', gravel: '#A69E8E', stone: '#868F9A', stoneAlt: '#6D7682',
            moss: '#56A846', mossTip: '#76C958', wood: '#8B5E38', flower: '#FF7A8A',
            brass: '#D4A24C', glow: '#FF9E2C'
        },
        zen_sandstone: {
            soil: '#8A6F52', gravel: '#D8C7A8', stone: '#B9A78C', stoneAlt: '#9C8B72',
            moss: '#4D964B', mossTip: '#6DB864', wood: '#734B2B', flower: '#F5E6C8',
            brass: '#CFA049', glow: '#FFB84D'
        },
        autumn_slate: {
            soil: '#5C4332', gravel: '#8D8176', stone: '#68717D', stoneAlt: '#505863',
            moss: '#7D8E3E', mossTip: '#B88A3B', wood: '#694226', flower: '#E86A38',
            brass: '#D49A42', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedW: 1.46 * S,
        bedD: pathLength * S,
        earthH: 0.08 * S,
        gravelH: 0.036 * S,
        topSurfaceY: 0.102 * S,
        stoneH: 0.068 * S,
        stoneEmbed: 0.022 * S,
        curveAmp: 0.16 * S,
        lanternX: 0.44 * S,
        lanternZ: -pathLength * 0.20 * S,
        lanternBaseW: 0.30 * S,
        lanternPostH: 0.28 * S,
        lanternBoxH: 0.20 * S,
        lanternRoofW: 0.38 * S
    });

    const matSoil = makeMat('mat_path_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, aoBottom: 0.62, aoTop: 1.0
    });
    const matGravel = makeMat('mat_path_gravel', 'stone_mineral', {
        color: pal.gravel, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matStone = makeMat('mat_stepping_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneAlt = makeMat('mat_stone_accent', 'secondary_trim', {
        color: pal.stoneAlt, roughness: 0.78, metalness: 0.04, microKind: 'stone'
    });
    const matRiverPebble = makeMat('mat_river_pebble', 'secondary_trim', {
        color: pal.stoneAlt, roughness: 0.38, metalness: 0.06
    });
    const matMoss = makeMat('mat_moss_cushion', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02, aoBottom: 0.58, aoTop: 1.05
    });
    const matWood = makeMat('mat_edging_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matFlower = makeMat('mat_flower_petal', 'cloth_accent', {
        color: pal.flower, roughness: 0.44, metalness: 0.04
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#E6F5FF', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, seed: 41, baseColor: pal.moss, tipColor: pal.mossTip
    });
    const matGrassTuft = makeMat('mat_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.80, metalness: 0.02, aoBottom: 0.48, aoTop: 1.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_path_soil) matByName.mat_path_soil.color.set(p.soil);
        if (matByName.mat_path_gravel) matByName.mat_path_gravel.color.set(p.gravel);
        if (matByName.mat_stepping_stone) matByName.mat_stepping_stone.color.set(p.stone);
        if (matByName.mat_stone_accent) matByName.mat_stone_accent.color.set(p.stoneAlt);
        if (matByName.mat_river_pebble) matByName.mat_river_pebble.color.set(p.stoneAlt);
        if (matByName.mat_moss_cushion) matByName.mat_moss_cushion.color.set(p.moss);
        if (matByName.mat_edging_wood) matByName.mat_edging_wood.color.set(p.wood);
        if (matByName.mat_flower_petal) matByName.mat_flower_petal.color.set(p.flower);
        if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.22);
            setNightEmissive(matByName.mat_lantern_core, g, 1.50);
        }
    });

    const bedGroup = makeGroup('path_bed_group');
    animGroup.add(bedGroup);

    const earthBase = markNamedPart(makeMesh(
        'path_earth_base',
        makeRoundedBox(L.bedW, L.earthH, L.bedD, 0.055 * S, 2, 2.35, 0.95),
        matSoil
    ));
    earthBase.position.set(0, L.earthH * 0.5, 0);
    bedGroup.add(earthBase);

    const gravelBed = markNamedPart(makeMesh(
        'path_gravel_bed',
        makeRoundedBox(L.bedW - 0.14 * S, L.gravelH, L.bedD - 0.14 * S, 0.025 * S, 2, 2.35),
        matGravel
    ));
    gravelBed.position.set(0, L.earthH + L.gravelH * 0.5 - 0.014 * S, 0);
    bedGroup.add(gravelBed);

    const stoneCenters = [];
    const usableSpanZ = L.bedD - 0.48 * S;
    const midIdx = Math.floor(stoneCount * 0.5);
    let heroStoneMesh = null;
    let heroStoneDiam = 0.36 * S;

    for (let i = 0; i < stoneCount; i++) {
        const u = stoneCount > 1 ? i / (stoneCount - 1) : 0.5;
        const sz = -usableSpanZ * 0.5 + u * usableSpanZ;
        const sx = Math.sin((u - 0.5) * Math.PI * 1.45) * L.curveAmp + (rand() - 0.5) * 0.04 * S;
        const isHero = i === midIdx;
        const rBaseX = (isHero ? 0.26 : (0.18 + (i % 2) * 0.035 + rand() * 0.025)) * S;
        const rBaseZ = (isHero ? 0.22 : (0.15 + ((i + 1) % 2) * 0.03 + rand() * 0.02)) * S;
        const pts = [];
        const sides = 8;
        for (let k = 0; k < sides; k++) {
            const ang = (k / sides) * Math.PI * 2;
            const wobble = 0.86 + 0.24 * Math.sin(k * 2.1 + i * 1.7) * 0.5 + rand() * 0.08;
            pts.push([Math.cos(ang) * rBaseX * wobble, Math.sin(ang) * rBaseZ * wobble]);
        }
        const stoneH = L.stoneH * (isHero ? 1.12 : (0.90 + rand() * 0.18));
        const stoneGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(pts, stoneH, 0.018 * S, { axis: 'y', cornerRadius: 0.045 * S, bevelSegments: 2 })
        );
        const stoneMat = (i % 3 === 1) ? matStoneAlt : matStone;
        const stoneMesh = markNamedPart(makeMesh(`stepping_stone_${i + 1}`, stoneGeo, stoneMat));
        stoneMesh.position.set(sx, L.topSurfaceY - L.stoneEmbed + stoneH * 0.5, sz);
        stoneMesh.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.45, (rand() - 0.5) * 0.04);
        animGroup.add(stoneMesh);
        stoneCenters.push({ x: sx, z: sz, r: Math.max(rBaseX, rBaseZ) });
        if (isHero) {
            heroStoneMesh = stoneMesh;
            heroStoneDiam = Math.min(rBaseX, rBaseZ) * 1.65;
        }
    }

    if (heroStoneMesh) {
        const medallionMat = makeCanvasDecal('mat_stone_medallion', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = 'rgba(54, 62, 70, 0.58)';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = 'rgba(86, 168, 70, 0.65)';
            ctx2d.lineWidth = 7;
            for (let p = 0; p < 6; p++) {
                const a = (p / 6) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.ellipse(cx + Math.cos(a) * r * 0.46, cy + Math.sin(a) * r * 0.46, r * 0.24, r * 0.11, a, 0, Math.PI * 2);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = 'rgba(212, 162, 76, 0.55)';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 256, height: 256, roughness: 0.72, metalness: 0.05, clipCircle: true, transparent: true });
        mountSurfaceDecal('hero_stone_carving', heroStoneMesh, medallionMat, [heroStoneDiam * 0.78, heroStoneDiam * 0.78], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    const logSpecs = [
        { name: 'garden_edging_log_l', x: -L.bedW * 0.42, z: L.bedD * 0.16, len: L.bedD * 0.36, yaw: 0.08 },
        { name: 'garden_edging_log_r', x: L.bedW * 0.42, z: -L.bedD * 0.18, len: L.bedD * 0.34, yaw: -0.09 }
    ];
    for (const lg of logSpecs) {
        const logGeo = makeTaperedTube(
            [[0, 0, -lg.len * 0.5], [0.015 * S, 0.006 * S, 0], [0, 0, lg.len * 0.5]],
            [0.044 * S, 0.050 * S, 0.042 * S],
            10, 8, { capEnds: true }
        );
        const logMesh = markNamedPart(makeMesh(lg.name, logGeo, matWood));
        logMesh.position.set(lg.x, L.topSurfaceY + 0.022 * S, lg.z);
        logMesh.rotation.y = lg.yaw;
        animGroup.add(logMesh);
    }

    const boulderGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.08 * S, 0], r: 0.13 * S },
        { op: 'add', pos: [0.09 * S, 0.05 * S, 0.04 * S], r: 0.09 * S },
        { op: 'add', pos: [-0.07 * S, 0.06 * S, -0.05 * S], r: 0.085 * S }
    ], { resolution: 14, blend: 0.05 * S, noiseAmp: 0.012 * S, seed: 19 });
    const boulder = markNamedPart(makeMesh('path_flank_boulder', boulderGeo, matStoneAlt));
    boulder.position.set(-L.bedW * 0.34, L.topSurfaceY - 0.022 * S, -L.bedD * 0.28);
    boulder.rotation.y = 0.55;
    animGroup.add(boulder);

    const pebbleSpots = [
        [-0.42, -0.38, 0.052], [0.40, 0.36, 0.056], [-0.36, 0.32, 0.048],
        [0.44, 0.08, 0.046], [-0.46, -0.04, 0.050], [0.32, -0.40, 0.044]
    ];
    for (let pi = 0; pi < pebbleSpots.length; pi++) {
        const [pxFrac, pzFrac, rPebble] = pebbleSpots[pi];
        const px = pxFrac * L.bedW;
        const pz = pzFrac * L.bedD;
        const pebGeo = makeSmoothBlob(rPebble * S, {
            wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.05, seed: 100 + pi * 13
        });
        const pebMesh = makeMesh(`path_river_pebble_${pi + 1}`, pebGeo, (pi % 2 === 0) ? matRiverPebble : matStone);
        pebMesh.position.set(px, L.topSurfaceY + rPebble * S * 0.22, pz);
        pebMesh.rotation.y = rand() * Math.PI;
        animGroup.add(pebMesh);
    }

    const mossSpots = [
        [-0.30, -0.20, 0.095], [0.32, 0.22, 0.090], [-0.34, 0.20, 0.082], [0.30, -0.34, 0.088]
    ];
    for (let mi = 0; mi < mossSpots.length; mi++) {
        const [mxFrac, mzFrac, rMoss] = mossSpots[mi];
        const mGeo = makeSmoothBlob(rMoss * S, {
            wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.35, scaleY: 0.46, scaleZ: 1.15, seed: 220 + mi * 17
        });
        const mossMesh = makeMesh(`moss_cushion_${mi + 1}`, mGeo, matMoss);
        mossMesh.position.set(mxFrac * L.bedW, L.topSurfaceY + rMoss * S * 0.14, mzFrac * L.bedD);
        mossMesh.rotation.y = rand() * Math.PI;
        animGroup.add(mossMesh);
    }

    const tuftCoords = [
        [-0.41, -0.32], [-0.38, 0.34], [0.39, 0.30], [0.37, -0.34]
    ];
    for (let ti = 0; ti < tuftCoords.length; ti++) {
        const [txFrac, tzFrac] = tuftCoords[ti];
        const clump = makeGroundFoliageClump(`grass_tuft_${ti + 1}`, matGrassTuft, {
            blades: 5, width: 0.14 * S, height: 0.15 * S, tiltDeg: 18
        });
        clump.position.set(txFrac * L.bedW, L.topSurfaceY - 0.015 * S, tzFrac * L.bedD);
        clump.rotation.y = ti * 1.3;
        animGroup.add(clump);
    }

    let lanternGroup = null;
    if (hasLanternAndFlowers) {
        lanternGroup = makeGroup('garden_stone_lantern');
        lanternGroup.position.set(L.lanternX, L.topSurfaceY - 0.016 * S, L.lanternZ);
        animGroup.add(lanternGroup);

        const baseH = 0.08 * S;
        const baseMesh = markNamedPart(makeMesh(
            'lantern_pedestal_base',
            bakeConvexEdgeHighlight(makeRoundedBox(L.lanternBaseW, baseH, L.lanternBaseW, 0.022 * S, 2, 2.4)),
            matStoneAlt
        ));
        baseMesh.position.set(0, baseH * 0.5, 0);
        lanternGroup.add(baseMesh);

        const postGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.082 * S, 0.04 * S], [0.062 * S, L.lanternPostH * 0.55],
            [0.078 * S, L.lanternPostH - 0.03 * S], [0.105 * S, L.lanternPostH], [0, L.lanternPostH]
        ], 12);
        const postMesh = markNamedPart(makeMesh('lantern_pillar_post', postGeo, matStone));
        postMesh.position.set(0, baseH - 0.012 * S, 0);
        lanternGroup.add(postMesh);

        const trayY = baseH + L.lanternPostH - 0.018 * S;
        const trayH = 0.055 * S;
        const trayMesh = makeMesh(
            'lantern_firebox_tray',
            bakeConvexEdgeHighlight(makeRoundedBox(L.lanternBaseW * 0.86, trayH, L.lanternBaseW * 0.86, 0.016 * S, 2, 2.4)),
            matStoneAlt
        );
        trayMesh.position.set(0, trayY + trayH * 0.5, 0);
        lanternGroup.add(trayMesh);

        const boxBotY = trayY + trayH - 0.008 * S;
        const coreMesh = markNamedPart(makeMesh(
            'lantern_glow_core',
            makeRoundedBox(0.11 * S, L.lanternBoxH * 0.68, 0.11 * S, 0.025 * S, 2, 2.4),
            matGlow, false
        ));
        coreMesh.position.set(0, boxBotY + L.lanternBoxH * 0.48, 0);
        lanternGroup.add(coreMesh);

        const glassMesh = makeMesh(
            'lantern_glass_housing',
            makeRoundedBox(0.165 * S, L.lanternBoxH * 0.88, 0.165 * S, 0.015 * S, 1, 2.5),
            matGlass, false
        );
        glassMesh.position.set(0, boxBotY + L.lanternBoxH * 0.48, 0);
        lanternGroup.add(glassMesh);

        const mullionGeo = makeRoundedBox(0.026 * S, L.lanternBoxH + 0.02 * S, 0.026 * S, 0.005 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const mul = makeMesh(`lantern_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matBrass);
                mul.position.set(sx * 0.088 * S, boxBotY + L.lanternBoxH * 0.5, sz * 0.088 * S);
                lanternGroup.add(mul);
            }
        }
        mullionGeo.dispose();

        const roofY = boxBotY + L.lanternBoxH - 0.01 * S;
        const roofGeo = makeLatheProfile([
            [0, 0], [L.lanternRoofW * 0.52, 0.015 * S], [L.lanternRoofW * 0.48, 0.055 * S],
            [L.lanternRoofW * 0.24, 0.125 * S], [0.065 * S, 0.165 * S], [0, 0.17 * S]
        ], 8);
        const roofMesh = markNamedPart(makeMesh('lantern_pagoda_cap', roofGeo, matStoneAlt));
        roofMesh.position.set(0, roofY, 0);
        roofMesh.rotation.y = Math.PI / 8;
        lanternGroup.add(roofMesh);

        const rFinial = 0.036 * S;
        const finialGeo = makeLatheProfile([
            [0, 0], [rFinial * 1.15, 0.01 * S], [rFinial * 0.85, 0.032 * S],
            [rFinial, 0.056 * S], [0.008 * S, 0.095 * S], [0, 0.10 * S]
        ], 10);
        const finialMesh = makeMesh('lantern_brass_finial', finialGeo, matBrass);
        finialMesh.position.set(0, roofY + 0.155 * S, 0);
        lanternGroup.add(finialMesh);

        const flowerSpots = [
            [-0.36, 0.25, 0.11], [-0.42, 0.18, 0.09], [0.35, 0.26, 0.10]
        ];
        const petalGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.2, scaleY: 0.55, scaleZ: 1.2 });
        const centerGeo = makeSmoothBlob(0.016 * S, { wSeg: 6, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.8, scaleZ: 1.0 });
        for (let fi = 0; fi < flowerSpots.length; fi++) {
            const [fxFrac, fzFrac, fH] = flowerSpots[fi];
            const fx = fxFrac * L.bedW;
            const fz = fzFrac * L.bedD;
            const stemH = fH * S;
            const stemGeo = makeTaperedTube(
                [[0, -0.015 * S, 0], [0.012 * S, stemH * 0.55, 0.008 * S], [0.018 * S, stemH, 0.010 * S]],
                [0.009 * S, 0.007 * S, 0.006 * S], 6, 6, { capEnds: true }
            );
            const stemMesh = makeMesh(`garden_flower_stem_${fi + 1}`, stemGeo, matMoss);
            stemMesh.position.set(fx, L.topSurfaceY, fz);
            const bloomMesh = makeMesh(`garden_flower_bloom_${fi + 1}`, petalGeo, matFlower);
            bloomMesh.position.set(fx + 0.018 * S, L.topSurfaceY + stemH, fz + 0.010 * S);
            bloomMesh.rotation.set(0.18, fi * 1.1, -0.15);
            const centerMesh = makeMesh(`garden_flower_stamen_${fi + 1}`, centerGeo, matBrass);
            centerMesh.position.set(fx + 0.018 * S, L.topSurfaceY + stemH + 0.014 * S, fz + 0.010 * S);
            animGroup.add(stemMesh, bloomMesh, centerMesh);
        }
        petalGeo.dispose();
        centerGeo.dispose();
    }

    addSocket('entry_port', animGroup, [0, L.topSurfaceY, -L.bedD * 0.5], [0, Math.PI, 0], { accepts: ['prop_small'] });
    addSocket('exit_port', animGroup, [0, L.topSurfaceY, L.bedD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, L.topSurfaceY + L.stoneH * 0.85, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(bedGroup, { name: 'col_path_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (lanternGroup) {
        addAutoCollider(lanternGroup, { name: 'col_garden_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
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
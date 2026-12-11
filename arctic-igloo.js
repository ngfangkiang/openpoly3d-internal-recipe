// Asset: arctic_igloo | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Miniature Arctic Igloo Diorama with Spiral Snow Blocks, Recessed Driftwood Tunnel & Camp Props
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'arctic_igloo',
    name: 'Arctic Igloo',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'igloo', 'arctic', 'tundra', 'snow', 'ice', 'shelter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_frost', options: ['glacial_frost', 'aurora_ice', 'polar_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRadius: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        hasCampGear: { type: 'boolean', group: 'structure', default: true },
        hasIceWindow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacial Frost Igloo',
            values: { colorway: 'glacial_frost', accentColor: '', domeRadius: 2.1, hasCampGear: true, hasIceWindow: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Shelter',
            values: { colorway: 'polar_slate', accentColor: '', domeRadius: 1.7, hasCampGear: false, hasIceWindow: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Aurora Lodge',
            values: { colorway: 'aurora_ice', accentColor: '', domeRadius: 2.5, hasCampGear: true, hasIceWindow: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Hearth-Lit Polar Night',
            values: { colorway: 'aurora_ice', accentColor: '#FF9E2C', domeRadius: 2.3, hasCampGear: true, hasIceWindow: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Ice-Window Dome',
            values: { colorway: 'polar_slate', accentColor: '#00E5FF', domeRadius: 1.9, hasCampGear: false, hasIceWindow: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arctic_sled_dog_sled', 'arctic_ice_fishing_hut', 'arctic_snowy_pine_tree', 'arctic_campfire_tripod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_frost', 'aurora_ice', 'polar_slate'], 'glacial_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRadius = clamp(options.domeRadius, 1.7, 2.5, 2.1);
    const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
    const hasIceWindow = options.hasIceWindow !== undefined ? Boolean(options.hasIceWindow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRadius, hasCampGear, hasIceWindow, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacial_frost: {
            snow: '#EEF5FB', drift: '#DFEDF7', ice: '#A9D8F2', iceGlass: '#8FD3F4',
            stone: '#5E6B7A', wood: '#8B5E3A', fur: '#6B4930', iron: '#38404A',
            fish: '#6FA3C7', glow: '#FF9E2C', motifBg: '#6B472A', motifAccent: '#8FD3F4'
        },
        aurora_ice: {
            snow: '#E9F4FA', drift: '#D6EBF5', ice: '#88D4E8', iceGlass: '#72E2F2',
            stone: '#4F5D73', wood: '#7D5434', fur: '#5C4332', iron: '#323A46',
            fish: '#5EA8B8', glow: '#FFB03B', motifBg: '#4E3828', motifAccent: '#00E5FF'
        },
        polar_slate: {
            snow: '#E6EEF5', drift: '#D4E0EC', ice: '#9AC0DC', iceGlass: '#88C4E8',
            stone: '#525A66', wood: '#6E4A2E', fur: '#573F2D', iron: '#353B44',
            fish: '#7A96B0', glow: '#FF922B', motifBg: '#4A3628', motifAccent: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_frost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDome = domeRadius * S;
    const domeH = rDome * 1.06;
    const rPlinth = rDome + 1.18 * S;
    const stoneH = 0.20 * S;
    const snowCapH = 0.16 * S;
    const plinthTopY = stoneH + snowCapH - 0.02 * S;
    const tunnelW = Math.min(1.38 * S, rDome * 0.68);
    const tunnelH = Math.min(1.42 * S, domeH * 0.66);
    const tunnelD = 1.28 * S;
    const tunnelCenterZ = rDome * 0.84 + tunnelD * 0.34;
    const tunnelFrontZ = tunnelCenterZ + tunnelD * 0.5;

    const L = strictLayout({
        S, rDome, domeH, rPlinth, stoneH, snowCapH, plinthTopY,
        tunnelW, tunnelH, tunnelD, tunnelCenterZ, tunnelFrontZ,
        rVent: 0.34 * S,
        hasCampGear, hasIceWindow
    });

    const matSnow = makeMat('mat_igloo_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.88, metalness: 0.02, aoMode: 'cool', weathering: roleProfile.weatheringPreset
    });
    const matDrift = makeMat('mat_igloo_drift', 'primary_surface', {
        color: pal.drift, roughness: 0.90, metalness: 0.02, aoMode: 'cool'
    });
    const matIce = makeMat('mat_igloo_ice', 'secondary_trim', {
        color: pal.ice, roughness: 0.24, metalness: 0.08, aoMode: 'cool', surfaceFinish: 'glossy'
    });
    const matStone = makeMat('mat_igloo_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03
    });
    const matWood = makeMat('mat_igloo_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matFur = makeMat('mat_igloo_fur', 'cloth_accent', {
        color: pal.fur, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_igloo_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFish = makeMat('mat_igloo_fish', 'organic_skin', {
        color: pal.fish, roughness: 0.36, metalness: 0.14
    });
    const matIceGlass = makeMat('mat_igloo_glass', 'glass_clear', {
        color: pal.iceGlass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_igloo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_igloo_snow) matByName.mat_igloo_snow.color.set(p.snow);
        if (matByName.mat_igloo_drift) matByName.mat_igloo_drift.color.set(p.drift);
        if (matByName.mat_igloo_ice) matByName.mat_igloo_ice.color.set(p.ice);
        if (matByName.mat_igloo_stone) matByName.mat_igloo_stone.color.set(p.stone);
        if (matByName.mat_igloo_wood) matByName.mat_igloo_wood.color.set(p.wood);
        if (matByName.mat_igloo_fur) matByName.mat_igloo_fur.color.set(p.fur);
        if (matByName.mat_igloo_glass) matByName.mat_igloo_glass.color.set(p.iceGlass);
        if (matByName.mat_igloo_fish) matByName.mat_igloo_fish.color.set(p.fish);
        if (matByName.mat_igloo_glow) {
            matByName.mat_igloo_glow.color.set(g);
            setDayEmissive(matByName.mat_igloo_glow, g, 0.24);
            setNightEmissive(matByName.mat_igloo_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Diorama Plinth (Stone Base + Snow Pack Cap)
    const plinthStoneGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.98, 0],
        [L.rPlinth * 1.03, L.stoneH * 0.35],
        [L.rPlinth * 0.99, L.stoneH],
        [0, L.stoneH]
    ], lodSeg(24, 14), [1.04, 1.0, 1.08]);
    const plinthStone = markNamedPart(makeMesh('igloo_plinth_rock', plinthStoneGeo, matStone));
    animGroup.add(plinthStone);

    const plinthSnowGeo = makeLatheProfile([
        [0, L.stoneH - 0.02 * S],
        [L.rPlinth * 0.95, L.stoneH - 0.02 * S],
        [L.rPlinth * 0.97, L.stoneH + L.snowCapH * 0.52],
        [L.rPlinth * 0.90, L.stoneH + L.snowCapH],
        [0, L.stoneH + L.snowCapH]
    ], lodSeg(24, 14), [1.04, 1.0, 1.08]);
    const plinthSnow = markNamedPart(makeMesh('igloo_plinth_snow', plinthSnowGeo, matDrift));
    animGroup.add(plinthSnow);

    // 2. Primary Hero Dome Core (Watertight Catenary-Style Vinyl Chibi Dome)
    const evalDomeRadiusAtY = (fracY) => {
        const t = Math.max(0, Math.min(1, fracY));
        return L.rDome * Math.pow(Math.max(0, 1 - Math.pow(t, 1.85)), 0.56);
    };

    const domePts = [[0, -0.04 * S]];
    const domeSteps = 12;
    for (let i = 0; i <= domeSteps; i++) {
        const f = i / domeSteps;
        const r = i === domeSteps ? 0 : evalDomeRadiusAtY(f) * 0.955;
        const y = f * L.domeH;
        domePts.push([r, y]);
    }
    const domeCoreGeo = makeLatheProfile(domePts, lodSeg(28, 16));
    const domeCore = markNamedPart(makeMesh('igloo_dome_core', domeCoreGeo, matSnow));
    domeCore.position.set(0, L.plinthTopY, 0);
    animGroup.add(domeCore);

    // 3. Staggered Chunky Spiral Snow & Glacial Ice Block Courses
    const courses = [
        { fracY: 0.10, count: 14, h: 0.34 * S, d: 0.26 * S, phase: 0.10 },
        { fracY: 0.28, count: 13, h: 0.33 * S, d: 0.25 * S, phase: 0.34 },
        { fracY: 0.46, count: 11, h: 0.31 * S, d: 0.24 * S, phase: 0.18 },
        { fracY: 0.64, count: 9, h: 0.29 * S, d: 0.22 * S, phase: 0.42 },
        { fracY: 0.80, count: 6, h: 0.25 * S, d: 0.20 * S, phase: 0.26 }
    ];
    let blockIdx = 0;
    for (let ci = 0; ci < courses.length; ci++) {
        const c = courses[ci];
        const rCourse = evalDomeRadiusAtY(c.fracY);
        const yCourse = L.plinthTopY + c.fracY * L.domeH;
        const rNext = evalDomeRadiusAtY(Math.min(0.98, c.fracY + 0.08));
        const rPrev = evalDomeRadiusAtY(Math.max(0.0, c.fracY - 0.08));
        const slopeTilt = Math.atan2(rPrev - rNext, 0.16 * L.domeH);
        const arcW = (2 * Math.PI * rCourse / c.count) * 0.90;

        for (let bi = 0; bi < c.count; bi++) {
            const ang = ((bi + c.phase) / c.count) * Math.PI * 2;
            const sinA = Math.sin(ang);
            const cosA = Math.cos(ang);
            // Skip blocks inside front tunnel opening
            if (cosA > 0.72 && Math.abs(sinA * rCourse) < L.tunnelW * 0.56 && (c.fracY * L.domeH) < L.tunnelH * 0.94) {
                continue;
            }
            // Skip blocks directly inside side ice window cutouts when active
            if (L.hasIceWindow && ci === 1 && (Math.abs(sinA) > 0.92 && Math.abs(cosA) < 0.32)) {
                continue;
            }
            blockIdx++;
            const isIceBlock = ((ci + bi) % 4 === 0) || (ci === 3 && bi % 3 === 1);
            const blockMat = isIceBlock ? matIce : ((ci + bi) % 2 === 0 ? matSnow : matDrift);
            const bW = arcW * (0.94 + rand() * 0.10);
            const bH = c.h * (0.94 + rand() * 0.08);
            const bD = c.d * (0.94 + rand() * 0.12);
            const bGeo = makeRoundedBox(bW, bH, bD, 0.048 * S, 1, 2.45);
            const bMesh = makeMesh(`igloo_block_${blockIdx}`, bGeo, blockMat);
            const rPos = rCourse - bD * 0.12 + (isIceBlock ? 0.014 * S : 0);
            bMesh.position.set(sinA * rPos, yCourse + (rand() - 0.5) * 0.018 * S, cosA * rPos);
            bMesh.rotation.set(0, ang, 0);
            bMesh.rotateX(-slopeTilt + (rand() - 0.5) * 0.04);
            bMesh.rotateZ((rand() - 0.5) * 0.045);
            animGroup.add(bMesh);
        }
    }

    // 4. Crown Keystone Cap & Smoke-Vent Ring (Top-Down Focal Detail)
    const ventBaseY = L.plinthTopY + L.domeH - 0.04 * S;
    const crownCapGeo = makeLatheProfile([
        [0, 0],
        [L.rVent * 1.55, 0],
        [L.rVent * 1.48, 0.12 * S],
        [L.rVent * 1.12, 0.18 * S],
        [0, 0.18 * S]
    ], lodSeg(18, 12));
    const crownCap = markNamedPart(makeMesh('igloo_keystone_cap', crownCapGeo, matSnow));
    crownCap.position.set(0, ventBaseY - 0.06 * S, 0);
    animGroup.add(crownCap);

    const ventRingGeo = makeLatheProfile([
        [0, 0],
        [L.rVent * 0.96, 0],
        [L.rVent * 0.92, 0.14 * S],
        [L.rVent * 0.68, 0.16 * S],
        [0, 0.14 * S]
    ], lodSeg(16, 10));
    const ventRing = markNamedPart(makeMesh('igloo_vent_ring', ventRingGeo, matIce));
    ventRing.position.set(0, ventBaseY + 0.06 * S, 0);
    animGroup.add(ventRing);

    const ventCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rVent * 0.56, 0],
        [L.rVent * 0.54, 0.06 * S],
        [0, 0.06 * S]
    ], lodSeg(14, 10));
    const ventCore = makeMesh('igloo_vent_glow', ventCoreGeo, matGlow, false);
    ventCore.position.set(0, ventBaseY + 0.14 * S, 0);
    animGroup.add(ventCore);

    // 5. Protruding Vaulted Entry Tunnel (+Z Front) + Ribbed Snow Arches
    const archHalfW = L.tunnelW * 0.5;
    const archPts = [[-archHalfW, -0.02 * S]];
    const archSegs = 12;
    for (let i = 0; i <= archSegs; i++) {
        const theta = Math.PI - (i / archSegs) * Math.PI;
        const ax = Math.cos(theta) * archHalfW;
        const ay = L.tunnelH * 0.44 + Math.sin(theta) * (L.tunnelH * 0.56);
        archPts.push([ax, ay]);
    }
    archPts.push([archHalfW, -0.02 * S]);

    const tunnelShellGeo = makeBeveledExtrude(archPts, L.tunnelD, 0.05 * S, { axis: 'z', cornerRadius: 0.04 * S });
    const tunnelShell = markNamedPart(makeMesh('igloo_entry_tunnel', tunnelShellGeo, matSnow));
    tunnelShell.position.set(0, L.plinthTopY, L.tunnelCenterZ);
    animGroup.add(tunnelShell);

    // 3 Chunky Tunnel Arch Ribs
    const ribPts = [[-(archHalfW + 0.07 * S), -0.02 * S]];
    for (let i = 0; i <= archSegs; i++) {
        const theta = Math.PI - (i / archSegs) * Math.PI;
        const ax = Math.cos(theta) * (archHalfW + 0.07 * S);
        const ay = L.tunnelH * 0.44 + Math.sin(theta) * (L.tunnelH * 0.56 + 0.07 * S);
        ribPts.push([ax, ay]);
    }
    ribPts.push([archHalfW + 0.07 * S, -0.02 * S]);
    const ribGeo = makeBeveledExtrude(ribPts, 0.22 * S, 0.036 * S, { axis: 'z', cornerRadius: 0.03 * S });
    for (const [ri, zOff] of [[1, -0.34 * S], [2, 0.04 * S], [3, 0.42 * S]]) {
        const rib = makeMesh(`igloo_tunnel_rib_${ri}`, ribGeo, ri === 2 ? matIce : matDrift);
        rib.position.set(0, L.plinthTopY, L.tunnelCenterZ + zOff);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Recessed Vestibule Doorway + Warm Interior Hearth Glow + Fur Curtain Valance
    const doorW = L.tunnelW * 0.74;
    const doorH = L.tunnelH * 0.74;
    const doorRecess = markNamedPart(makeMesh(
        'igloo_door_frame',
        makeRecessedPanel(doorW, doorH, 0.28 * S, 0.09 * S, 0.20 * S, 0.02 * S),
        matWood
    ));
    doorRecess.position.set(0, L.plinthTopY + doorH * 0.5, L.tunnelFrontZ + 0.02 * S);
    animGroup.add(doorRecess);

    const doorGlowGeo = makeRoundedBox(doorW - 0.20 * S, doorH - 0.20 * S, 0.04 * S, 0.015 * S, 1, 2.5);
    const doorGlow = makeMesh('igloo_hearth_glow', doorGlowGeo, matGlow, false);
    doorGlow.position.set(0, L.plinthTopY + doorH * 0.5, L.tunnelFrontZ - 0.02 * S);
    animGroup.add(doorGlow);

    const furCurtainGeo = makeSubdividedSheet(doorW - 0.16 * S, doorH * 0.36, 0.036 * S, {
        segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.94,
        curveZ: 0.05 * S, pleatAmp: 0.022 * S, pleatCount: 4, centered: false
    });
    const furCurtain = markNamedPart(makeMesh('igloo_fur_curtain', furCurtainGeo, matFur));
    furCurtain.position.set(0, L.plinthTopY + doorH - 0.08 * S, L.tunnelFrontZ + 0.10 * S);
    animGroup.add(furCurtain);

    const lintelBeam = markNamedPart(makeMesh(
        'igloo_door_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.28 * S, 0.16 * S, 0.22 * S, 0.03 * S, 2, 2.45)),
        matWood
    ));
    lintelBeam.position.set(0, L.plinthTopY + doorH + 0.05 * S, L.tunnelFrontZ + 0.07 * S);
    animGroup.add(lintelBeam);

    // 512px Civilization Motif Plaque on Lintel
    const totemMat = makeCanvasDecal('mat_igloo_totem_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.motifBg, primaryColor: '#EEF5FB', accentColor: pal.motifAccent
        });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16, clipCircle: true });
    const totemMedallion = makeMesh(
        'igloo_lintel_medallion',
        makeLatheProfile([[0, -0.025 * S], [0.15 * S, -0.025 * S], [0.16 * S, 0], [0.15 * S, 0.025 * S], [0, 0.025 * S]], lodSeg(16, 10)),
        matWood
    );
    totemMedallion.position.set(0, L.plinthTopY + doorH + 0.07 * S, L.tunnelFrontZ + 0.18 * S);
    totemMedallion.rotation.x = Math.PI * 0.5;
    animGroup.add(totemMedallion);
    mountSurfaceDecal('igloo_lintel_crest', totemMedallion, totemMat, [0.26 * S, 0.26 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Entry Snow Step Slab (clamped cleanly inside plinth)
    const entryStep = makeMesh('igloo_entry_step', makeRoundedBox(doorW + 0.34 * S, 0.10 * S, 0.44 * S, 0.03 * S, 1, 2.45), matIce);
    entryStep.position.set(0, L.plinthTopY + 0.03 * S, Math.min(L.rPlinth * 0.86, L.tunnelFrontZ + 0.28 * S));
    animGroup.add(entryStep);

    // 6. Protruding Glazed Ice-Block Bay Windows (Left, Right & Rear-3/4 Porthole)
    if (L.hasIceWindow) {
        const winConfigs = [
            { tag: 'l', ang: Math.PI * 0.5, fracY: 0.34, w: 0.66 * S, h: 0.58 * S },
            { tag: 'r', ang: -Math.PI * 0.5, fracY: 0.34, w: 0.66 * S, h: 0.58 * S },
            { tag: 'back', ang: Math.PI * 0.92, fracY: 0.42, w: 0.56 * S, h: 0.52 * S }
        ];
        for (const wc of winConfigs) {
            const rWin = evalDomeRadiusAtY(wc.fracY);
            const yWin = L.plinthTopY + wc.fracY * L.domeH;
            const sinA = Math.sin(wc.ang);
            const cosA = Math.cos(wc.ang);
            const rPrev = evalDomeRadiusAtY(Math.max(0, wc.fracY - 0.08));
            const rNext = evalDomeRadiusAtY(Math.min(0.98, wc.fracY + 0.08));
            const tiltX = -Math.atan2(rPrev - rNext, 0.16 * L.domeH);

            const wf = markNamedPart(makeMesh(
                `igloo_win_frame_${wc.tag}`,
                makeRecessedPanel(wc.w, wc.h, 0.28 * S, 0.09 * S, 0.14 * S, 0.025 * S),
                matIce
            ));
            wf.position.set(sinA * (rWin + 0.02 * S), yWin, cosA * (rWin + 0.02 * S));
            wf.rotation.set(0, wc.ang, 0);
            wf.rotateX(tiltX);
            animGroup.add(wf);

            const wGlow = makeMesh(
                `igloo_win_glow_${wc.tag}`,
                makeRoundedBox(wc.w - 0.20 * S, wc.h - 0.20 * S, 0.04 * S, 0.01 * S, 1, 2.5),
                matGlow, false
            );
            wGlow.position.set(sinA * (rWin + 0.05 * S), yWin, cosA * (rWin + 0.05 * S));
            wGlow.rotation.set(0, wc.ang, 0);
            wGlow.rotateX(tiltX);
            animGroup.add(wGlow);

            const wPane = makeMesh(
                `igloo_win_pane_${wc.tag}`,
                makeRoundedBox(wc.w - 0.18 * S, wc.h - 0.18 * S, 0.04 * S, 0.012 * S, 1, 2.5),
                matIceGlass, false
            );
            wPane.position.set(sinA * (rWin + 0.11 * S), yWin, cosA * (rWin + 0.11 * S));
            wPane.rotation.set(0, wc.ang, 0);
            wPane.rotateX(tiltX);
            animGroup.add(wPane);
        }
    }

    // 7. Soft Sculpted Snowdrifts Nestling the Dome Base (All 4 Views)
    const driftSpecs = [
        { tag: 'fl', x: L.rDome * 0.72, z: L.rDome * 0.68, r: 0.44 * S, sx: 1.35, sy: 0.62, sz: 1.10 },
        { tag: 'fr', x: -L.rDome * 0.76, z: L.rDome * 0.62, r: 0.38 * S, sx: 1.20, sy: 0.56, sz: 1.05 },
        { tag: 'bl', x: L.rDome * 0.80, z: -L.rDome * 0.62, r: 0.50 * S, sx: 1.40, sy: 0.68, sz: 1.15 },
        { tag: 'br', x: -L.rDome * 0.78, z: -L.rDome * 0.68, r: 0.46 * S, sx: 1.25, sy: 0.64, sz: 1.20 }
    ];
    for (const ds of driftSpecs) {
        const dGeo = makeSmoothBlob(ds.r, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: ds.sx, scaleY: ds.sy, scaleZ: ds.sz, seed: Math.floor(rand() * 1000) });
        const dMesh = makeMesh(`igloo_snowdrift_${ds.tag}`, dGeo, matDrift);
        dMesh.position.set(ds.x, L.plinthTopY + ds.r * ds.sy * 0.34, ds.z);
        animGroup.add(dMesh);
    }

    // 8. Hero Asymmetric Camp Gear & Storytelling Props (Strictly Clamped Inside Plinth)
    if (L.hasCampGear) {
        // 8A. Crown Driftwood & Hide Wind-Baffle Hood
        const hoodArch = makeMesh('igloo_vent_hood', makeRoundedBox(0.56 * S, 0.14 * S, 0.44 * S, 0.04 * S, 2, 2.4), matFur);
        hoodArch.position.set(-0.04 * S, ventBaseY + 0.30 * S, -0.04 * S);
        hoodArch.rotation.set(0.18, 0.35, -0.08);
        animGroup.add(hoodArch);
        for (const sx of [-0.18 * S]) {
            makeStrutBetween(
                `igloo_hood_post_${sx > 0 ? 'l' : 'r'}`,
                [sx, ventBaseY + 0.08 * S, -0.08 * S],
                [sx - 0.02 * S, ventBaseY + 0.28 * S, -0.06 * S],
                0.028 * S, matWood, { parent: animGroup, embed: 0.02 * S }
            );
        }

        // 8B. Front-Left (+X, +Z) Hanging Arctic Lantern Post
        const lpX = Math.min(L.rPlinth * 0.70, L.tunnelW * 0.62 + 0.54 * S);
        const lpZ = Math.min(L.rPlinth * 0.62, L.tunnelFrontZ - 0.14 * S);
        const lpTopY = L.plinthTopY + 1.56 * S;
        const lanternPost = markNamedPart(makeMesh(
            'igloo_lantern_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 1.62 * S, 0.14 * S, 0.03 * S, 1, 2.5, 0.86)),
            matWood
        ));
        lanternPost.position.set(lpX, L.plinthTopY + 0.78 * S, lpZ);
        animGroup.add(lanternPost);

        const armEndX = lpX - 0.36 * S;
        const armEndZ = lpZ + 0.14 * S;
        makeStrutBetween('lantern_arm', [lpX, lpTopY - 0.10 * S, lpZ], [armEndX, lpTopY - 0.04 * S, armEndZ], 0.032 * S, matWood, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_brace', [lpX, lpTopY - 0.42 * S, lpZ], [lpX - 0.20 * S, lpTopY - 0.07 * S, lpZ + 0.08 * S], 0.024 * S, matWood, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain', [armEndX, lpTopY - 0.04 * S, armEndZ], [armEndX, lpTopY - 0.26 * S, armEndZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanternY = lpTopY - 0.38 * S;
        const lanternCap = makeMesh('igloo_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.09 * S, 0.09 * S], [0, 0.12 * S]], lodSeg(12, 8)), matIron);
        lanternCap.position.set(armEndX, lanternY + 0.08 * S, armEndZ);
        const lanternBase = makeMesh('igloo_lantern_base', makeLatheProfile([[0, 0], [0.10 * S, 0], [0.11 * S, 0.06 * S], [0, 0.06 * S]], lodSeg(12, 8)), matIron);
        lanternBase.position.set(armEndX, lanternY - 0.14 * S, armEndZ);
        const lanternCore = markNamedPart(makeMesh('igloo_lantern_glow', makeLatheProfile([[0, 0], [0.075 * S, 0.01 * S], [0.082 * S, 0.08 * S], [0.065 * S, 0.16 * S], [0, 0.16 * S]], lodSeg(12, 8)), matGlow, false));
        lanternCore.position.set(armEndX, lanternY - 0.08 * S, armEndZ);
        animGroup.add(lanternCap, lanternBase, lanternCore);

        // 8C. Front-Right (-X, +Z) Supply Crate & Driftwood Fish Drying Rack
        const rackX = -(L.rDome + 0.48 * S);
        const rackZ = 0.35 * S;
        const clampedRackX = Math.max(-(L.rPlinth * 0.72), rackX);
        const rackTopY = L.plinthTopY + 1.08 * S;
        const rackHalfSpan = 0.42 * S;
        for (const sz of [-1, 1]) {
            const pz = rackZ + sz * rackHalfSpan;
            makeStrutBetween(`fish_rack_post_a_${sz > 0 ? 'f' : 'b'}`, [clampedRackX - 0.16 * S, L.plinthTopY - 0.02 * S, pz], [clampedRackX, rackTopY + 0.08 * S, pz], 0.038 * S, matWood, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`fish_rack_post_b_${sz > 0 ? 'f' : 'b'}`, [clampedRackX + 0.16 * S, L.plinthTopY - 0.02 * S, pz], [clampedRackX, rackTopY + 0.08 * S, pz], 0.038 * S, matWood, { parent: animGroup, embed: 0.02 * S });
        }
        makeStrutBetween('fish_rack_bar', [clampedRackX, rackTopY, rackZ - rackHalfSpan - 0.12 * S], [clampedRackX, rackTopY, rackZ + rackHalfSpan + 0.12 * S], 0.036 * S, matWood, { parent: animGroup, embed: 0.02 * S });

        const fishBodyGeo = makeLatheProfile([
            [0, 0], [0.045 * S, 0.05 * S], [0.065 * S, 0.16 * S], [0.040 * S, 0.28 * S], [0.016 * S, 0.34 * S], [0.058 * S, 0.42 * S], [0, 0.39 * S]
        ], lodSeg(10, 8), [0.58, 1.0, 1.0]);
        for (const [fi, fz] of [[1, -0.18 * S], [2, 0.02 * S], [3, 0.22 * S]]) {
            makeStrutBetween(`fish_cord_${fi}`, [clampedRackX, rackTopY, rackZ + fz], [clampedRackX, rackTopY - 0.14 * S, rackZ + fz], 0.009 * S, matFur, { parent: animGroup, embed: 0.01 * S });
            const fish = makeMesh(`igloo_dried_fish_${fi}`, fishBodyGeo, matFish);
            fish.position.set(clampedRackX, rackTopY - 0.54 * S, rackZ + fz);
            fish.rotation.y = (fi - 2) * 0.25;
            animGroup.add(fish);
        }
        fishBodyGeo.dispose();

        // Supply Crate next to Entry Right
        const crateX = -Math.min(L.rPlinth * 0.64, L.tunnelW * 0.58 + 0.46 * S);
        const crateZ = Math.min(L.rPlinth * 0.58, L.tunnelFrontZ - 0.12 * S);
        const crate = markNamedPart(makeMesh('igloo_supply_crate', makeRoundedBox(0.54 * S, 0.44 * S, 0.48 * S, 0.03 * S, 1, 2.45), matWood));
        crate.position.set(crateX, L.plinthTopY + 0.20 * S, crateZ);
        crate.rotation.y = 0.24;
        animGroup.add(crate);

        const crateBand = makeMesh('igloo_crate_band', makeRoundedBox(0.56 * S, 0.08 * S, 0.50 * S, 0.015 * S, 1, 2.5), matIron);
        crateBand.position.set(crateX, L.plinthTopY + 0.22 * S, crateZ);
        crateBand.rotation.y = 0.24;
        animGroup.add(crateBand);

        // 8D. Rear-Left (+X, -Z) Freshly Cut Spare Ice Blocks (Back-3/4 Detail)
        const spareBaseX = Math.min(L.rPlinth * 0.66, L.rDome * 0.78 + 0.34 * S);
        const spareBaseZ = -Math.min(L.rPlinth * 0.56, L.rDome * 0.64);
        const spareGeo = makeRoundedBox(0.46 * S, 0.24 * S, 0.30 * S, 0.035 * S, 1, 2.45);
        for (const [si, dx, dy, dz, ry] of [
            [1, 0, 0.11 * S, 0, 0.22],
            [2, -0.34 * S, 0.11 * S, -0.22 * S, -0.18],
            [3, -0.14 * S, 0.34 * S, -0.10 * S, 0.48]
        ]) {
            const sb = makeMesh(`igloo_spare_block_${si}`, spareGeo, si === 3 ? matSnow : matIce);
            sb.position.set(spareBaseX + dx, L.plinthTopY + dy, spareBaseZ + dz);
            sb.rotation.y = ry;
            animGroup.add(sb);
        }
        spareGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.tunnelFrontZ + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, ventBaseY + 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.plinthTopY + doorH + 0.08 * S, L.tunnelFrontZ + 0.18 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinthStone, plinthSnow], { name: 'col_igloo_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(domeCore, { name: 'col_igloo_dome', type: 'sphere', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([tunnelShell, doorRecess], { name: 'col_igloo_tunnel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
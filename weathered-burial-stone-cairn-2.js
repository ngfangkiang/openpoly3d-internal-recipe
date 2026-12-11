// Asset: weathered_burial_stone_cairn | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Stacked weathered Nordic burial cairn with stepped turf mound, chiseled boulders,
// optional standing runestone slab, iron memorial lantern, bronze offering bowl & moss clusters.

export const meta = {
    id: 'weathered_burial_stone_cairn',
    name: 'Weathered Burial Stone Cairn',
    pack: 'viking_nordic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environmental_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['cairn', 'burial', 'stone', 'nordic', 'viking', 'ruin', 'monument', 'moss', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'highland_granite', options: ['highland_granite', 'fjord_basalt', 'lichen_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cairnHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.15, step: 0.15 },
        stoneTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasRunestoneAndOfferings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Highland Burial Cairn',
            values: { colorway: 'highland_granite', accentColor: '', cairnHeight: 1.65, stoneTiers: 4, hasRunestoneAndOfferings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Trailside Waymarker',
            values: { colorway: 'highland_granite', accentColor: '', cairnHeight: 1.25, stoneTiers: 3, hasRunestoneAndOfferings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Jarl Barrow Monument',
            values: { colorway: 'fjord_basalt', accentColor: '', cairnHeight: 2.15, stoneTiers: 5, hasRunestoneAndOfferings: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Rune-Lit Vigil Cairn',
            values: { colorway: 'fjord_basalt', accentColor: '#38D9FF', cairnHeight: 1.80, stoneTiers: 5, hasRunestoneAndOfferings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Lichen Stacked Spire',
            values: { colorway: 'lichen_sandstone', accentColor: '#FF9E2C', cairnHeight: 1.95, stoneTiers: 5, hasRunestoneAndOfferings: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['nordic_runestone_obelisk', 'weathered_timber_watch_pyre', 'mossy_barrow_entrance_arch', 'iron_fjord_brazier_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['highland_granite', 'fjord_basalt', 'lichen_sandstone'], 'highland_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cairnHeight = clamp(options.cairnHeight, 1.25, 2.15, 1.65);
    const stoneTiers = clampInt(options.stoneTiers, 3, 5, 4);
    const hasRunestoneAndOfferings = options.hasRunestoneAndOfferings !== undefined ? Boolean(options.hasRunestoneAndOfferings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, cairnHeight, stoneTiers, hasRunestoneAndOfferings, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        highland_granite: {
            stone: '#7B828A', stoneDark: '#565D66', stoneLight: '#979EA6',
            earth: '#5B4B3C', moss: '#4C7A42', grassTip: '#76A654',
            timber: '#6A4C34', bronze: '#B58442', iron: '#383F48', glow: '#FF9E2C'
        },
        fjord_basalt: {
            stone: '#58606B', stoneDark: '#3D444E', stoneLight: '#77808C',
            earth: '#46413C', moss: '#3E6E52', grassTip: '#649874',
            timber: '#533E2E', bronze: '#C4924A', iron: '#2E343D', glow: '#38D9FF'
        },
        lichen_sandstone: {
            stone: '#9A8B74', stoneDark: '#746652', stoneLight: '#B7A992',
            earth: '#6A5640', moss: '#688644', grassTip: '#94AE5C',
            timber: '#765336', bronze: '#C28A3E', iron: '#43454A', glow: '#FFAD3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.highland_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rMound: 1.24 * S,
        moundH: 0.24 * S,
        rInnerSoil: 0.94 * S,
        innerSoilH: 0.08 * S,
        stackBaseY: 0.27 * S,
        stackSpanH: (cairnHeight - 0.34) * S,
        rStackBase: 0.64 * S,
        rStackTop: 0.22 * S,
        stoneTiers,
        hasRunestoneAndOfferings,
        runeW: 0.50 * S,
        runeH: Math.min(1.18, cairnHeight * 0.64) * S,
        runeD: 0.16 * S,
        postH: Math.min(1.06, cairnHeight * 0.56) * S
    });

    const matStone = makeMat('mat_cairn_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_cairn_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03, weathering: 'subtle'
    });
    const matStoneLight = makeMat('mat_cairn_stone_light', 'stone_mineral', {
        color: pal.stoneLight, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
    });
    const matEarth = makeMat('mat_cairn_earth', 'primary_surface', {
        color: pal.earth, roughness: 0.92, metalness: 0.0, aoBottom: 0.58
    });
    const matMoss = makeMat('mat_cairn_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.85, metalness: 0.02, aoBottom: 0.62
    });
    const matTimber = makeMat('mat_cairn_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matBronze = makeMat('mat_cairn_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86
    });
    const matIron = makeMat('mat_cairn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_cairn_lantern_glass', 'glass_clear', {
        color: '#DCEEF6', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_cairn_ember_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 41, baseColor: pal.moss, tipColor: pal.grassTip
    });
    const matGrassClump = makeMat('mat_cairn_grass', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.84, metalness: 0.0, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.highland_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cairn_stone) matByName.mat_cairn_stone.color.set(p.stone);
        if (matByName.mat_cairn_stone_dark) matByName.mat_cairn_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_cairn_stone_light) matByName.mat_cairn_stone_light.color.set(p.stoneLight);
        if (matByName.mat_cairn_earth) matByName.mat_cairn_earth.color.set(p.earth);
        if (matByName.mat_cairn_moss) matByName.mat_cairn_moss.color.set(p.moss);
        if (matByName.mat_cairn_timber) matByName.mat_cairn_timber.color.set(p.timber);
        if (matByName.mat_cairn_bronze) matByName.mat_cairn_bronze.color.set(p.bronze);
        if (matByName.mat_cairn_iron) matByName.mat_cairn_iron.color.set(p.iron);
        if (matByName.mat_cairn_ember_glow) {
            matByName.mat_cairn_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_cairn_ember_glow, g, 0.20);
            setNightEmissive(matByName.mat_cairn_ember_glow, g, 1.55);
        }
        if (matByName.mat_cairn_rune_front) {
            setDayEmissive(matByName.mat_cairn_rune_front, g, 0.08);
            setNightEmissive(matByName.mat_cairn_rune_front, g, 1.35);
        }
    });

    // 1. Stepped Burial Mound Plinth & Perimeter Stone Curb (All bottoms >= 0)
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound, L.moundH * 0.28],
        [L.rMound * 0.94, L.moundH * 0.72],
        [L.rMound * 0.80, L.moundH],
        [0, L.moundH * 1.06]
    ], 24, [1.04, 1.0, 0.98]);
    const moundMesh = markNamedPart(makeMesh('cairn_burial_mound', moundGeo, matEarth));
    moundMesh.position.set(0, 0, 0);
    animGroup.add(moundMesh);

    const soilCapGeo = makeLatheProfile([
        [0, L.moundH * 0.70],
        [L.rInnerSoil, L.moundH * 0.74],
        [L.rInnerSoil * 0.94, L.moundH + L.innerSoilH * 0.72],
        [L.rInnerSoil * 0.76, L.moundH + L.innerSoilH],
        [0, L.moundH + L.innerSoilH * 1.05]
    ], 20, [1.02, 1.0, 0.96]);
    const soilCap = makeMesh('cairn_inner_gravel_pad', soilCapGeo, matStoneDark);
    soilCap.position.set(0, 0, 0);
    animGroup.add(soilCap);

    // Ring of 9 weathered curb stones anchoring the burial mound perimeter
    const curbCount = 9;
    for (let i = 0; i < curbCount; i++) {
        const ang = (i / curbCount) * Math.PI * 2 + 0.18 + (rand() - 0.5) * 0.12;
        const rCurb = L.rMound * (0.86 + (rand() - 0.5) * 0.06);
        const rRock = (0.17 + rand() * 0.05) * S;
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.1,
            scaleX: 1.28, scaleY: 0.72, scaleZ: 0.96, seed: 100 + i * 7
        })), 0.14, 0.42);
        const matPick = i % 3 === 0 ? matStoneDark : (i % 3 === 1 ? matStone : matStoneLight);
        const curbMesh = makeMesh(`cairn_curb_stone_${i + 1}`, rockGeo, matPick);
        curbMesh.position.set(Math.cos(ang) * rCurb, rRock * 0.54 + 0.03 * S, Math.sin(ang) * rCurb);
        curbMesh.rotation.set((rand() - 0.5) * 0.16, -ang + Math.PI * 0.5 + (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.14);
        animGroup.add(curbMesh);
    }

    // 2. Primary Stacked Burial Cairn Core (Foundation Cluster + Stacked Tiers + Balancing Capstone)
    const stackGroup = new THREE.Group();
    stackGroup.name = 'cairn_stack_cluster';
    animGroup.add(stackGroup);

    // 4 interlocking foundation boulders seated on the inner gravel pad
    const baseBoulders = [
        { ang: 0.35, rOff: 0.28, rad: 0.34, sx: 1.25, sy: 0.68, sz: 1.05, mat: matStone },
        { ang: 1.92, rOff: 0.26, rad: 0.32, sx: 1.18, sy: 0.66, sz: 1.12, mat: matStoneDark },
        { ang: 3.48, rOff: 0.30, rad: 0.35, sx: 1.30, sy: 0.64, sz: 1.02, mat: matStone },
        { ang: 5.02, rOff: 0.27, rad: 0.31, sx: 1.16, sy: 0.70, sz: 1.08, mat: matStoneLight }
    ];
    for (let bi = 0; bi < baseBoulders.length; bi++) {
        const b = baseBoulders[bi];
        const bRad = b.rad * S;
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bRad, {
            wSeg: 10, hSeg: 7, amp: 0.15, freq: 1.9,
            scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: 210 + bi * 13
        })), 0.15, 0.40);
        const bMesh = makeMesh(`cairn_base_boulder_${bi + 1}`, bGeo, b.mat);
        bMesh.position.set(
            Math.cos(b.ang) * b.rOff * S,
            L.stackBaseY + bRad * b.sy * 0.62,
            Math.sin(b.ang) * b.rOff * S - 0.06 * S
        );
        bMesh.rotation.set((rand() - 0.5) * 0.10, b.ang + (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.10);
        stackGroup.add(bMesh);
    }

    // Stacked flat cairn tiers (3 to 5 tiers driven by stoneTiers knob)
    const tierStepH = (L.stackSpanH * 0.74) / L.stoneTiers;
    let curY = L.stackBaseY + 0.28 * S;
    let prevX = -0.02 * S;
    let prevZ = -0.06 * S;

    for (let t = 0; t < L.stoneTiers; t++) {
        const frac = L.stoneTiers > 1 ? t / (L.stoneTiers - 1) : 0;
        const rTier = L.rStackBase * (1 - frac * 0.60);
        const slabH = tierStepH * (1.16 - frac * 0.14);
        const scaleY = clamp(slabH / (rTier * 1.45), 0.34, 0.56, 0.44);
        const driftX = prevX + (t % 2 === 0 ? 1 : -1) * (0.022 * (1 - frac * 0.5)) * S;
        const driftZ = prevZ + (rand() - 0.5) * 0.03 * S;

        const slabGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rTier, {
            wSeg: 11, hSeg: 7, amp: 0.13, freq: 2.0,
            scaleX: 1.12 + (t % 2) * 0.08, scaleY, scaleZ: 0.96 + ((t + 1) % 2) * 0.08,
            seed: 330 + t * 19
        })), 0.16, 0.40);
        const tierMat = t % 3 === 0 ? matStone : (t % 3 === 1 ? matStoneLight : matStoneDark);
        const slabMesh = markNamedPart(makeMesh(`cairn_tier_slab_${t + 1}`, slabGeo, tierMat));
        const halfSlabH = rTier * scaleY * 0.88;
        slabMesh.position.set(driftX, curY + halfSlabH - 0.03 * S, driftZ);
        slabMesh.rotation.set((rand() - 0.5) * 0.07, rand() * Math.PI * 2, (rand() - 0.5) * 0.07);
        stackGroup.add(slabMesh);

        // Add 1-2 wedged balancing shim stones on lower/mid tiers for rich silhouette & rear detail
        if (t < L.stoneTiers - 1) {
            const shimAng = t * 2.15 + 1.1;
            const rShim = (0.11 + (1 - frac) * 0.04) * S;
            const shimGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rShim, {
                wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.25, scaleY: 0.52, scaleZ: 0.92, seed: 440 + t * 11
            })), 0.12, 0.44);
            const shimMesh = makeMesh(`cairn_shim_stone_${t + 1}`, shimGeo, t % 2 === 0 ? matStoneDark : matStoneLight);
            shimMesh.position.set(
                driftX + Math.cos(shimAng) * (rTier * 0.72),
                curY + halfSlabH * 0.58,
                driftZ + Math.sin(shimAng) * (rTier * 0.68)
            );
            shimMesh.rotation.set(0.08, shimAng, -0.06);
            stackGroup.add(shimMesh);
        }

        curY += halfSlabH * 1.62;
        prevX = driftX;
        prevZ = driftZ;
    }

    // Balancing crowning capstone
    const rCap = L.rStackTop * 1.05;
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rCap, {
        wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.2,
        scaleX: 0.88, scaleY: 1.12, scaleZ: 0.82, seed: 555
    })), 0.18, 0.38);
    const capstone = markNamedPart(makeMesh('cairn_capstone', capGeo, matStoneLight));
    capstone.position.set(prevX + 0.015 * S, curY + rCap * 0.84 - 0.03 * S, prevZ);
    capstone.rotation.set(0.05, 0.42, -0.07);
    stackGroup.add(capstone);
    const topCapstoneY = curY + rCap * 1.88;

    // Secondary asymmetric leaning side-slab & rear tumbled stones (always present for 4-view polish)
    const sideLeanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.22 * S, 0], [0.24 * S, 0], [0.20 * S, 0.38 * S], [0.06 * S, 0.56 * S], [-0.16 * S, 0.46 * S]
    ], 0.12 * S, 0.028 * S, { axis: 'z', cornerRadius: 0.04 * S, bevelSegments: 2 }), 0.16, 0.40);
    const sideLean = makeMesh('cairn_flank_slab', sideLeanGeo, matStoneDark);
    sideLean.position.set(-0.56 * S, L.moundH * 0.72, -0.34 * S);
    sideLean.rotation.set(0.14, 0.68, -0.22);
    animGroup.add(sideLean);

    const rearClusterOffsets = [
        { x: 0.36 * S, z: -0.62 * S, r: 0.18 * S, sy: 0.72, mat: matStone },
        { x: -0.28 * S, z: -0.72 * S, r: 0.15 * S, sy: 0.66, mat: matStoneLight },
        { x: 0.06 * S, z: -0.78 * S, r: 0.13 * S, sy: 0.58, mat: matStoneDark }
    ];
    for (let ri = 0; ri < rearClusterOffsets.length; ri++) {
        const rc = rearClusterOffsets[ri];
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rc.r, {
            wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.22, scaleY: rc.sy, scaleZ: 1.05, seed: 610 + ri * 17
        })), 0.14, 0.42);
        const rMesh = makeMesh(`cairn_rear_boulder_${ri + 1}`, rGeo, rc.mat);
        rMesh.position.set(rc.x, L.moundH * 0.74 + rc.r * rc.sy * 0.58, rc.z);
        rMesh.rotation.set(0.06, ri * 1.2, -0.05);
        animGroup.add(rMesh);
    }

    // 3. Optional Standing Runestone Monolith, Iron Memorial Lantern & Bronze Offering Bowl
    if (L.hasRunestoneAndOfferings) {
        // Upright weathered burial runestone slab (front-right asymmetric focal anchor)
        const runePts = [
            [-L.runeW * 0.48, 0],
            [L.runeW * 0.46, 0],
            [L.runeW * 0.44, L.runeH * 0.64],
            [L.runeW * 0.24, L.runeH * 0.92],
            [-L.runeW * 0.06, L.runeH],
            [-L.runeW * 0.36, L.runeH * 0.86],
            [-L.runeW * 0.50, L.runeH * 0.52]
        ];
        const runeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(runePts, L.runeD, 0.026 * S, {
            axis: 'z', cornerRadius: 0.045 * S, bevelSegments: 2
        }), 0.18, 0.38);
        const runeSlab = markNamedPart(makeMesh('cairn_standing_runestone', runeGeo, matStoneLight));
        runeSlab.position.set(0.48 * S, L.moundH * 0.72, 0.42 * S);
        runeSlab.rotation.set(0.05, -0.32, -0.07);
        animGroup.add(runeSlab);

        // 512px Carved Nordic Rune Decal on front (+Z) face of the standing runestone
        const runeFrontMat = makeCanvasDecal('mat_cairn_rune_front', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            // Outer weathered knotwork arch frame
            ctx2d.strokeStyle = pal.stoneDark;
            ctx2d.lineWidth = 18;
            ctx2d.lineCap = 'round';
            ctx2d.lineJoin = 'round';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.16, h * 0.88);
            ctx2d.lineTo(w * 0.16, h * 0.28);
            ctx2d.quadraticCurveTo(w * 0.50, h * 0.04, w * 0.84, h * 0.28);
            ctx2d.lineTo(w * 0.84, h * 0.88);
            ctx2d.stroke();

            // Inner carved rune band
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            // Central vertical stave
            ctx2d.moveTo(w * 0.50, h * 0.18);
            ctx2d.lineTo(w * 0.50, h * 0.82);
            // Upper diamond / Othala-inspired memorial glyph
            ctx2d.moveTo(w * 0.50, h * 0.22);
            ctx2d.lineTo(w * 0.68, h * 0.38);
            ctx2d.lineTo(w * 0.50, h * 0.54);
            ctx2d.lineTo(w * 0.32, h * 0.38);
            ctx2d.closePath();
            // Lower crossed spears / Algiz branches
            ctx2d.moveTo(w * 0.30, h * 0.62);
            ctx2d.lineTo(w * 0.50, h * 0.74);
            ctx2d.lineTo(w * 0.70, h * 0.62);
            ctx2d.moveTo(w * 0.34, h * 0.78);
            ctx2d.lineTo(w * 0.66, h * 0.78);
            ctx2d.stroke();

            // Corner chiseled dots
            ctx2d.fillStyle = glowHex;
            for (const [dx, dy] of [[0.28, 0.28], [0.72, 0.28], [0.28, 0.84], [0.72, 0.84]]) {
                ctx2d.beginPath();
                ctx2d.arc(w * dx, h * dy, 9, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }, {
            width: 512, height: 512, roughness: 0.78, metalness: 0.06,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
            nightUseAccent: true
        });
        mountSurfaceDecal('cairn_runestone_glyph_front', runeSlab, runeFrontMat, [L.runeW * 0.68, L.runeH * 0.68], {
            face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: runeSlab
        });

        // Subtle carved spiral motif on back (-Z) face of runestone for back_34 view
        const runeBackMat = makeCanvasDecal('mat_cairn_rune_back', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.stoneDark;
            ctx2d.lineWidth = 14;
            ctx2d.lineCap = 'round';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.50, h * 0.44, w * 0.24, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.50, h * 0.20);
            ctx2d.lineTo(w * 0.50, h * 0.78);
            ctx2d.moveTo(w * 0.34, h * 0.60);
            ctx2d.lineTo(w * 0.66, h * 0.60);
            ctx2d.stroke();
        }, { width: 256, height: 256, roughness: 0.86, metalness: 0.02 });
        mountSurfaceDecal('cairn_runestone_glyph_back', runeSlab, runeBackMat, [L.runeW * 0.56, L.runeH * 0.54], {
            face: '-z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: runeSlab
        });

        // Crooked timber lantern post + forged iron hook & glowing vigil lantern (front-left asymmetric anchor)
        const postX = -0.58 * S;
        const postZ = 0.46 * S;
        const postBaseY = L.moundH * 0.72;
        const postPts = [
            [postX, postBaseY, postZ],
            [postX - 0.03 * S, postBaseY + L.postH * 0.38, postZ + 0.02 * S],
            [postX + 0.01 * S, postBaseY + L.postH * 0.76, postZ + 0.05 * S],
            [postX + 0.04 * S, postBaseY + L.postH, postZ + 0.08 * S]
        ];
        const postGeo = makeTaperedTube(postPts, [0.052 * S, 0.044 * S, 0.036 * S, 0.030 * S], 10, 8, { capEnds: true });
        const postMesh = markNamedPart(makeMesh('cairn_lantern_post', postGeo, matTimber));
        animGroup.add(postMesh);

        // Forged iron arm curving out from top of timber post
        const hookTipX = postX + 0.24 * S;
        const hookTipY = postBaseY + L.postH - 0.03 * S;
        const hookTipZ = postZ + 0.16 * S;
        const hookGeo = makeTaperedTube([
            [postX + 0.02 * S, postBaseY + L.postH * 0.88, postZ + 0.06 * S],
            [postX + 0.13 * S, postBaseY + L.postH + 0.04 * S, postZ + 0.12 * S],
            [hookTipX, hookTipY, hookTipZ]
        ], [0.018 * S, 0.015 * S, 0.013 * S], 8, 6, { capEnds: true });
        animGroup.add(makeMesh('cairn_lantern_hook', hookGeo, matIron));

        // Iron binding band on post
        const bandGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.048 * S, 0.05 * S], [0, 0.05 * S]
        ], 10);
        const bandMesh = makeMesh('cairn_post_iron_band', bandGeo, matIron);
        bandMesh.position.set(postX + 0.02 * S, postBaseY + L.postH * 0.85, postZ + 0.06 * S);
        animGroup.add(bandMesh);

        // Suspension chain & iron vigil lantern
        const lanternTopY = hookTipY - 0.10 * S;
        makeStrutBetween('cairn_lantern_chain', [hookTipX, hookTipY, hookTipZ], [hookTipX, lanternTopY, hookTipZ], 0.009 * S, matIron, { parent: animGroup, embed: 0.012 * S });

        const rLantern = 0.088 * S;
        const lanternH = 0.18 * S;
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [rLantern * 1.15, 0], [rLantern * 0.92, 0.032 * S], [rLantern * 0.36, 0.068 * S], [0, 0.082 * S]
        ], 8);
        const lanternCap = markNamedPart(makeMesh('cairn_vigil_lantern', lanternCapGeo, matIron));
        lanternCap.position.set(hookTipX, lanternTopY - 0.06 * S, hookTipZ);
        animGroup.add(lanternCap);

        const lanternBaseGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.78, 0], [rLantern * 1.06, 0.028 * S], [rLantern * 0.96, 0.042 * S], [0, 0.042 * S]
        ], 8);
        const lanternBase = makeMesh('cairn_lantern_base', lanternBaseGeo, matIron);
        lanternBase.position.set(hookTipX, lanternTopY - 0.06 * S - lanternH, hookTipZ);
        animGroup.add(lanternBase);

        const lanternGlassGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.72, 0], [rLantern * 0.82, lanternH * 0.5], [rLantern * 0.74, lanternH * 0.88], [0, lanternH * 0.88]
        ], 8);
        const lanternGlass = makeMesh('cairn_lantern_glass', lanternGlassGeo, matGlass, false);
        lanternGlass.position.set(hookTipX, lanternTopY - 0.06 * S - lanternH + 0.022 * S, hookTipZ);
        animGroup.add(lanternGlass);

        const emberCoreGeo = makeSmoothBlob(rLantern * 0.40, { wSeg: 8, hSeg: 6, amp: 0.10, scaleY: 1.25, seed: 707 });
        const emberCore = makeMesh('cairn_lantern_ember', emberCoreGeo, matGlow, false);
        emberCore.position.set(hookTipX, lanternTopY - 0.06 * S - lanternH * 0.52, hookTipZ);
        animGroup.add(emberCore);

        for (let ci = 0; ci < 4; ci++) {
            const ca = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = hookTipX + Math.cos(ca) * rLantern * 0.88;
            const cz = hookTipZ + Math.sin(ca) * rLantern * 0.88;
            makeStrutBetween(`cairn_lantern_bar_${ci + 1}`, [cx, lanternTopY - 0.06 * S - lanternH + 0.02 * S, cz], [cx, lanternTopY - 0.05 * S, cz], 0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        }

        // Front altar flagstone + hammered bronze offering bowl with offering stones
        const altarSlab = makeMesh('cairn_altar_flagstone', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.11 * S, 0.42 * S, 0.03 * S, 2, 2.45)), matStone);
        altarSlab.position.set(-0.02 * S, L.moundH + 0.03 * S, 0.68 * S);
        altarSlab.rotation.y = 0.08;
        animGroup.add(altarSlab);

        const rBowl = 0.145 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [rBowl * 0.56, 0], [rBowl * 0.92, 0.045 * S], [rBowl, 0.105 * S],
            [rBowl * 0.84, 0.105 * S], [rBowl * 0.72, 0.048 * S], [0, 0.036 * S]
        ], 16);
        const offeringBowl = markNamedPart(makeMesh('cairn_offering_bowl', bowlGeo, matBronze));
        offeringBowl.position.set(-0.02 * S, L.moundH + 0.075 * S, 0.68 * S);
        animGroup.add(offeringBowl);

        // Offering pebbles & small rune ember inside the bronze bowl
        const offeringStonePositions = [
            [-0.045 * S, 0.062 * S, 0.02 * S, 0.038 * S, matStoneLight],
            [0.042 * S, 0.060 * S, -0.02 * S, 0.035 * S, matStoneDark],
            [0.005 * S, 0.074 * S, 0.005 * S, 0.032 * S, matGlow]
        ];
        for (let oi = 0; oi < offeringStonePositions.length; oi++) {
            const [ox, oy, oz, orad, omat] = offeringStonePositions[oi];
            const oGeo = makeSmoothBlob(orad, { wSeg: 7, hSeg: 5, amp: 0.12, scaleY: 0.76, seed: 800 + oi * 11 });
            const oMesh = makeMesh(`cairn_offering_stone_${oi + 1}`, oGeo, omat, oi < 2);
            oMesh.position.set(-0.02 * S + ox, L.moundH + 0.075 * S + oy, 0.68 * S + oz);
            animGroup.add(oMesh);
        }

        // Weathered memorial wooden shield leaning at the rear-left for back_34 storytelling
        const rShield = 0.28 * S;
        const shieldGeo = makeLatheProfile([
            [0, 0], [rShield, 0], [rShield, 0.036 * S], [rShield * 0.88, 0.044 * S], [0, 0.044 * S]
        ], 16);
        const shieldMesh = markNamedPart(makeMesh('cairn_memorial_shield', shieldGeo, matTimber));
        shieldMesh.position.set(-0.34 * S, L.moundH + 0.25 * S, -0.50 * S);
        shieldMesh.rotation.set(1.26, -0.52, 0.18);
        animGroup.add(shieldMesh);

        const shieldBossGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.088 * S, 0.024 * S], [0.055 * S, 0.058 * S], [0, 0.066 * S]
        ], 12);
        const shieldBoss = makeMesh('cairn_shield_boss', shieldBossGeo, matIron);
        shieldBoss.position.set(0, 0.038 * S, 0);
        shieldMesh.add(shieldBoss);
    }

    // 4. Vinyl-Chibi Moss Cushions & Grounded Highland Grass Clumps (All 4 views)
    const mossSpecs = [
        { x: 0.34 * S, y: L.stackBaseY + 0.36 * S, z: 0.18 * S, r: 0.15 * S, sx: 1.32, sy: 0.38, sz: 1.05 },
        { x: -0.32 * S, y: L.stackBaseY + 0.54 * S, z: 0.12 * S, r: 0.13 * S, sx: 1.24, sy: 0.36, sz: 1.12 },
        { x: 0.12 * S, y: L.stackBaseY + 0.40 * S, z: -0.34 * S, r: 0.16 * S, sx: 1.28, sy: 0.40, sz: 1.15 },
        { x: -0.46 * S, y: L.moundH + 0.04 * S, z: 0.16 * S, r: 0.18 * S, sx: 1.38, sy: 0.34, sz: 1.10 },
        { x: 0.56 * S, y: L.moundH + 0.03 * S, z: -0.22 * S, r: 0.17 * S, sx: 1.30, sy: 0.34, sz: 1.16 },
        { x: -0.04 * S, y: Math.max(L.stackBaseY + 0.72 * S, curY - 0.16 * S), z: -0.14 * S, r: 0.11 * S, sx: 1.20, sy: 0.36, sz: 1.04 }
    ];
    for (let mi = 0; mi < mossSpecs.length; mi++) {
        const ms = mossSpecs[mi];
        const mGeo = makeSmoothBlob(ms.r, {
            wSeg: 9, hSeg: 6, amp: 0.14, freq: 2.3,
            scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 910 + mi * 13
        });
        const mMesh = makeMesh(`cairn_moss_cushion_${mi + 1}`, mGeo, matMoss);
        mMesh.position.set(ms.x, ms.y, ms.z);
        mMesh.rotation.set((rand() - 0.5) * 0.18, mi * 1.1, (rand() - 0.5) * 0.18);
        animGroup.add(mMesh);
    }

    const grassPositions = [
        [0.86 * S, L.moundH * 0.42, 0.52 * S, 0.36 * S, 0.24 * S],
        [-0.84 * S, L.moundH * 0.42, 0.42 * S, 0.34 * S, 0.22 * S],
        [0.72 * S, L.moundH * 0.42, -0.68 * S, 0.38 * S, 0.25 * S],
        [-0.70 * S, L.moundH * 0.42, -0.66 * S, 0.35 * S, 0.23 * S]
    ];
    for (let gi = 0; gi < grassPositions.length; gi++) {
        const [gx, gy, gz, gw, gh] = grassPositions[gi];
        const clump = makeGroundFoliageClump(`cairn_grass_clump_${gi + 1}`, matGrassClump, {
            blades: 5, width: gw, height: gh, tiltDeg: 18, shadow: false
        });
        clump.position.set(gx, gy, gz);
        clump.rotation.y = gi * 1.45;
        animGroup.add(clump);
    }

    // 5. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [-0.02 * S, L.moundH + 0.08 * S, 0.88 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [prevX, topCapstoneY, prevZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(moundMesh, { name: 'col_cairn_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(stackGroup, { name: 'col_cairn_stack', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
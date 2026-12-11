// Asset: hex_river_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z Hex Strategy River Tile (1.732m locked grid, dual-strata skirt, recessed channel, optional arched bridge)
export const meta = {
    id: 'hex_river_tile',
    name: 'Hex River Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'coastal_water_road'],
    sceneTags: ['hex', 'tile', 'strategy', 'river', 'water', 'bridge', 'coastal', 'biome'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_brook', options: ['meadow_brook', 'autumn_gorge', 'glacial_fjord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        riverWidth: { type: 'number', group: 'proportion', default: 0.50, min: 0.42, max: 0.62, step: 0.05 },
        hasBridge: { type: 'boolean', group: 'structure', default: true },
        foliageCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Meadow Crossing',
            values: { colorway: 'meadow_brook', accentColor: '', elevationLevel: 2, riverWidth: 0.50, hasBridge: true, foliageCount: 4, nightMode: false }
        },
        compact_min: {
            label: 'Shallow Lowland Ford',
            values: { colorway: 'meadow_brook', accentColor: '', elevationLevel: 1, riverWidth: 0.42, hasBridge: false, foliageCount: 2, nightMode: false }
        },
        grand_max: {
            label: 'Grand Canyon Bridge',
            values: { colorway: 'autumn_gorge', accentColor: '', elevationLevel: 4, riverWidth: 0.62, hasBridge: true, foliageCount: 6, nightMode: false }
        },
        night_or_state: {
            label: 'Lanternlit Fjord',
            values: { colorway: 'glacial_fjord', accentColor: '#00E5FF', elevationLevel: 3, riverWidth: 0.52, hasBridge: true, foliageCount: 5, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wild Rapids Gorge',
            values: { colorway: 'autumn_gorge', accentColor: '#FF9E2C', elevationLevel: 3, riverWidth: 0.57, hasBridge: false, foliageCount: 4, nightMode: false }
        }
    },
    relatedAssets: ['hex_meadow_plains_tile', 'hex_coastal_harbor_tile', 'hex_stone_watchtower_tile', 'hex_pine_forest_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSmoothBlob,
        makeStrutBetween, makeGroundFoliageClump, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_brook', 'autumn_gorge', 'glacial_fjord'], 'meadow_brook');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const riverWidth = clamp(options.riverWidth, 0.42, 0.62, 0.50);
    const hasBridge = options.hasBridge !== undefined ? Boolean(options.hasBridge) : true;
    const foliageCount = clampInt(options.foliageCount, 2, 6, 4);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, riverWidth, hasBridge, foliageCount, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        meadow_brook: {
            bedrock: '#4A515B', riverbed: '#3E4A4D', bank: '#56A846', rock: '#7A828E',
            water: '#2F9FD6', foam: '#DFF6FF', wood: '#9C6B3F', woodDark: '#6E4726',
            foliage: '#2E6F40', reed: '#4B8E42', hardware: '#D4A24C', glow: '#FF9E2C'
        },
        autumn_gorge: {
            bedrock: '#423938', riverbed: '#3B3432', bank: '#B8763A', rock: '#6D6462',
            water: '#2D85A8', foam: '#E5F2F8', wood: '#8C5A34', woodDark: '#5D391F',
            foliage: '#C9563B', reed: '#A67C37', hardware: '#C89B4B', glow: '#FF9E2C'
        },
        glacial_fjord: {
            bedrock: '#475566', riverbed: '#334556', bank: '#E6F0F8', rock: '#76889B',
            water: '#38B6E8', foam: '#F4FBFF', wood: '#7D6857', woodDark: '#52443A',
            foliage: '#346662', reed: '#567B7A', hardware: '#B8C4D0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_brook;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rHex = 1.0;
    const rCap = 0.992;
    const apothemCap = rCap * 0.8660254;
    const skirtDepth = 0.34;
    const tierH = 0.11;
    const rHalfW = riverWidth * 0.5;
    const bankTopY = 0.024;
    const waterY = -0.008;
    const bridgeBaseY = bankTopY + (elevationLevel > 1 ? tierH * 0.55 : 0.0);
    const bridgeCrownY = bridgeBaseY + 0.082;
    const fordTopY = 0.022;
    const topY = hasBridge ? bridgeCrownY : fordTopY;

    const L = strictLayout({
        rHex,
        rCap,
        apothemCap,
        skirtDepth,
        tierH,
        rHalfW,
        bankTopY,
        waterY,
        bridgeBaseY,
        bridgeCrownY,
        fordTopY,
        topY,
        bridgeW: 0.34,
        bridgeHalfZ: rHalfW + 0.13,
        elevationLevel,
        foliageCount
    });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRiverbed = makeMat('mat_hex_riverbed', 'stone_mineral', {
        color: pal.riverbed, roughness: 0.80, metalness: 0.04, microKind: 'stone'
    });
    const matBank = makeMat('mat_hex_bank', 'primary_surface', {
        color: pal.bank, roughness: 0.86, metalness: 0.02
    });
    const matRock = makeMat('mat_hex_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matWater = registerMaterialEffect(
        makeMat('mat_hex_water', 'glass_clear', {
            color: pal.water, roughness: 0.12, metalness: 0.14,
            clearcoat: 0.65, clearcoatRoughness: 0.10,
            transparent: true, opacity: 0.86, depthWrite: false, side: THREE.FrontSide
        }),
        { scrollUV: [0.16, 0.0] }
    );
    const matFoam = makeMat('mat_hex_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.36, metalness: 0.04
    });
    const matWood = makeMat('mat_hex_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_hex_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matFoliage = makeMat('mat_hex_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matReed = makeMat('mat_hex_reed', 'primary_surface', {
        color: pal.reed, roughness: 0.80, metalness: 0.02
    });
    const matHardware = makeMat('mat_hex_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_hex_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHexFn, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_brook;
        const g = rHexFn(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_riverbed) matByName.mat_hex_riverbed.color.set(p.riverbed);
        if (matByName.mat_hex_bank) matByName.mat_hex_bank.color.set(p.bank);
        if (matByName.mat_hex_rock) matByName.mat_hex_rock.color.set(p.rock);
        if (matByName.mat_hex_water) matByName.mat_hex_water.color.set(p.water);
        if (matByName.mat_hex_foam) matByName.mat_hex_foam.color.set(p.foam);
        if (matByName.mat_hex_wood) matByName.mat_hex_wood.color.set(p.wood);
        if (matByName.mat_hex_wood_dark) matByName.mat_hex_wood_dark.color.set(p.woodDark);
        if (matByName.mat_hex_foliage) matByName.mat_hex_foliage.color.set(p.foliage);
        if (matByName.mat_hex_reed) matByName.mat_hex_reed.color.set(p.reed);
        if (matByName.mat_hex_hardware) matByName.mat_hex_hardware.color.set(p.hardware);
        if (matByName.mat_hex_lantern_core) {
            matByName.mat_hex_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_hex_lantern_core, g, 0.36);
            setNightEmissive(matByName.mat_hex_lantern_core, g, 1.55);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const evalRiverHalfW = (x) => L.rHalfW + 0.022 * Math.cos((x / L.apothemCap) * Math.PI * 1.5);

    const makeBankPts = (rad, sideSign, channelInset = 0) => {
        const a = rad * 0.8660254;
        const cornerV = rad * 0.5;
        const xs = [-a, -a * 0.5, 0, a * 0.5, a];
        const edgePts = xs.map((x) => {
            const w = Math.min(cornerV - 0.04, evalRiverHalfW(x) + channelInset);
            return [x, sideSign * w];
        });
        if (sideSign > 0) {
            return [...edgePts, [a, cornerV], [0, rad], [-a, cornerV]];
        }
        return [[-a, -cornerV], [0, -rad], [a, -cornerV], ...edgePts.reverse()];
    };

    // 1. Dual-Strata Hex Bedrock Skirt (-0.40m to -0.06m) & Recessed Riverbed
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.rHex), L.skirtDepth, 0.014, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -0.40 + L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const bedGeo = makeBeveledExtrude(makeHexPts(L.rHex * 0.986), 0.044, 0.008, { axis: 'y', bevelSegments: 1 });
    const bedMesh = markNamedPart(makeMesh('hex_riverbed_floor', bedGeo, matRiverbed));
    bedMesh.position.set(0, -0.048, 0);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    // 2. Sculpted North & South Riverbank Biome Caps (carving true concave channel)
    const bankThick = L.bankTopY + 0.062;
    for (const [tag, sgn] of [['north', 1], ['south', -1]]) {
        const bGeo = makeBeveledExtrude(makeBankPts(L.rCap, sgn, 0), bankThick, 0.012, { axis: 'y', bevelSegments: 1 });
        const bMesh = markNamedPart(makeMesh(`hex_bank_${tag}`, bGeo, matBank));
        bMesh.position.set(0, L.bankTopY - bankThick * 0.5, 0);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    // 3. Recessed Water Channel Surface & Rapids Foam Streaks
    const waterPts = [
        [-L.apothemCap + 0.004, -evalRiverHalfW(-L.apothemCap) - 0.02],
        [0, -evalRiverHalfW(0) - 0.02],
        [L.apothemCap - 0.004, -evalRiverHalfW(L.apothemCap) - 0.02],
        [L.apothemCap - 0.004, evalRiverHalfW(L.apothemCap) + 0.02],
        [0, evalRiverHalfW(0) + 0.02],
        [-L.apothemCap + 0.004, evalRiverHalfW(-L.apothemCap) + 0.02]
    ];
    const waterGeo = makeBeveledExtrude(waterPts, 0.012, 0.002, { axis: 'y', bevelSegments: 1 });
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const foamGeo = makeRoundedBox(0.24, 0.006, 0.032, 0.003, { segments: 1, smoothness: 2.2 });
    const foamCoords = [
        [-0.50, -0.06, 0.08],
        [-0.18, 0.09, -0.06],
        [0.22, -0.08, 0.05],
        [0.52, 0.06, -0.09]
    ];
    for (let i = 0; i < foamCoords.length; i++) {
        const [fx, fz, fyaw] = foamCoords[i];
        const fm = makeMesh(`water_foam_ripple_${i + 1}`, foamGeo, matFoam, false);
        fm.position.set(fx, L.waterY + 0.006, fz);
        fm.rotation.y = fyaw;
        animGroup.add(fm);
    }
    foamGeo.dispose();

    // 4. Stepped River Gorge Terraces for elevationLevel >= 2
    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = L.rCap * (0.84 - (lv - 1) * 0.10);
        const insetCh = 0.07 + (lv - 1) * 0.055;
        const cornerV = rTier * 0.5;
        if (evalRiverHalfW(0) + insetCh >= cornerV - 0.03) break;
        const tY = L.bankTopY + (lv - 0.5) * L.tierH;
        for (const [tag, sgn] of [['n', 1], ['s', -1]]) {
            const tPts = makeBankPts(rTier, sgn, insetCh);
            const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tPts, L.tierH + 0.018, 0.012, { axis: 'y', bevelSegments: 1 }));
            const tMesh = markNamedPart(makeMesh(`hex_terrace_${tag}_${lv}`, tGeo, lv === L.elevationLevel - 1 ? matBank : matRock));
            tMesh.position.set(0, tY, 0);
            animGroup.add(tMesh);
            tGeo.dispose();
        }
    }

    const evalTerrainY = (x, z) => {
        const absZ = Math.abs(z);
        const rEdge = evalRiverHalfW(x);
        if (absZ < rEdge) return L.waterY;
        let y = L.bankTopY;
        for (let lv = 1; lv < L.elevationLevel; lv++) {
            const rTier = L.rCap * (0.84 - (lv - 1) * 0.10);
            const insetCh = 0.07 + (lv - 1) * 0.055;
            const ap = rTier * 0.8660254;
            const insideHex = Math.abs(x) <= ap - 0.05 && (Math.abs(x) * 0.5 + absZ * 0.8660254) <= ap - 0.05;
            if (insideHex && absZ >= rEdge + insetCh + 0.03) {
                y = L.bankTopY + lv * L.tierH;
            }
        }
        return y;
    };

    // 5. Hero Crossing: Arched Timber-Stone Bridge OR Stepping-Stone Ford
    if (hasBridge) {
        const abutH = L.bridgeBaseY + 0.045;
        const abutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.06, abutH, 0.14, 0.016, { segments: 2, smoothness: 2.3 }));
        for (const [tag, sgn] of [['n', 1], ['s', -1]]) {
            const ab = markNamedPart(makeMesh(`bridge_abutment_${tag}`, abutGeo, matRock));
            ab.position.set(0, -0.045 + abutH * 0.5, sgn * (L.bridgeHalfZ - 0.03));
            animGroup.add(ab);
        }
        abutGeo.dispose();

        const spanLen = L.bridgeHalfZ * 2;
        const beamGeo = makeRoundedBox(0.048, 0.046, spanLen, 0.010, { segments: 2, smoothness: 2.2 });
        for (const [tag, sx] of [['l', 1], ['r', -1]]) {
            const bm = makeMesh(`bridge_beam_${tag}`, beamGeo, matWoodDark);
            bm.position.set(sx * (L.bridgeW * 0.40), L.bridgeBaseY + 0.025, 0);
            animGroup.add(bm);
        }
        beamGeo.dispose();

        const plankCount = 7;
        const plankW = L.bridgeW + 0.02;
        const plankD = (spanLen - 0.06) / plankCount - 0.012;
        const plankGeo = makeRoundedBox(plankW, 0.024, plankD, 0.005, { segments: 1, smoothness: 2.2 });
        for (let i = 0; i < plankCount; i++) {
            const u = (i / (plankCount - 1)) * 2 - 1;
            const pz = u * (L.bridgeHalfZ - 0.06);
            const archLift = (1 - u * u) * 0.044;
            const pl = makeMesh(`bridge_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
            pl.position.set(0, L.bridgeBaseY + 0.038 + archLift, pz);
            pl.rotation.x = u * 0.14;
            animGroup.add(pl);
        }
        plankGeo.dispose();

        const postGeo = makeRoundedBox(0.036, 0.15, 0.036, 0.008, { segments: 1, smoothness: 2.2 });
        const capGeo = makeRoundedBox(0.048, 0.018, 0.048, 0.005, { segments: 1, smoothness: 2.2 });
        const postZList = [-L.bridgeHalfZ + 0.06, 0, L.bridgeHalfZ - 0.06];
        for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
            const px = sx * (L.bridgeW * 0.5 + 0.004);
            const railPts = [];
            for (let pi = 0; pi < postZList.length; pi++) {
                const pz = postZList[pi];
                const u = pz / (L.bridgeHalfZ - 0.06);
                const baseY = L.bridgeBaseY + 0.03 + (1 - u * u) * 0.044;
                const post = makeMesh(`bridge_post_${sideTag}_${pi + 1}`, postGeo, matWoodDark);
                post.position.set(px, baseY + 0.065, pz);
                const cap = makeMesh(`bridge_post_cap_${sideTag}_${pi + 1}`, capGeo, matHardware);
                cap.position.set(px, baseY + 0.145, pz);
                animGroup.add(post, cap);
                railPts.push([px, baseY + 0.125, pz]);
            }
            makeStrutBetween(`bridge_rail_${sideTag}_1`, railPts[0], railPts[1], 0.015, matWood, { embed: 0.014, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`bridge_rail_${sideTag}_2`, railPts[1], railPts[2], 0.015, matWood, { embed: 0.014, radialSeg: 6, parent: animGroup });
        }
        postGeo.dispose();
        capGeo.dispose();

        // Asymmetric Bridge Lantern Post (Focal Hero Accent)
        const lanX = L.bridgeW * 0.5 + 0.02;
        const lanZ = L.bridgeHalfZ - 0.06;
        const lanBaseY = L.bridgeBaseY + 0.03;
        const lanPoleGeo = makeRoundedBox(0.028, 0.28, 0.028, 0.006, { segments: 1, smoothness: 2.2 });
        const lanPole = markNamedPart(makeMesh('bridge_lantern_post', lanPoleGeo, matWoodDark));
        lanPole.position.set(lanX, lanBaseY + 0.14, lanZ);
        const lanCapGeo = makeFaceted(new THREE.ConeGeometry(0.048, 0.042, 6));
        const lanCap = makeMesh('bridge_lantern_cap', lanCapGeo, matHardware);
        lanCap.position.set(lanX, lanBaseY + 0.30, lanZ);
        const lanCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.030, 0));
        const lanCore = markNamedPart(makeMesh('bridge_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanX, lanBaseY + 0.255, lanZ);
        animGroup.add(lanPole, lanCap, lanCore);
        lanPoleGeo.dispose();
        lanCapGeo.dispose();
        lanCoreGeo.dispose();
    } else {
        const fordGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.095, 0.115, 0.065, 7)));
        const fordPositions = [
            [-0.08, -L.rHalfW * 0.56, 0.92, 0.95],
            [0.0, 0.0, 1.12, 1.05],
            [0.09, L.rHalfW * 0.56, 0.88, 0.92]
        ];
        for (let i = 0; i < fordPositions.length; i++) {
            const [fx, fz, sx, sz] = fordPositions[i];
            const st = makeMesh(`river_ford_stone_${i + 1}`, fordGeo, matRock);
            st.position.set(fx, L.fordTopY - 0.032, fz);
            st.scale.set(sx, 1.0, sz);
            st.rotation.y = i * 0.8 + 0.3;
            animGroup.add(st);
        }
        fordGeo.dispose();

        // Asymmetric Mooring Beacon Post on North Bank (keeps metal + night accent active)
        const postX = 0.26;
        const postZ = L.rHalfW + 0.12;
        const postBaseY = evalTerrainY(postX, postZ);
        const mPoleGeo = makeRoundedBox(0.042, 0.20, 0.042, 0.008, { segments: 1, smoothness: 2.2 });
        const mPole = markNamedPart(makeMesh('river_mooring_post', mPoleGeo, matWoodDark));
        mPole.position.set(postX, postBaseY + 0.08, postZ);
        const mRingGeo = new THREE.TorusGeometry(0.026, 0.007, 6, 12);
        const mRing = makeMesh('river_mooring_ring', mRingGeo, matHardware);
        mRing.position.set(postX, postBaseY + 0.12, postZ - 0.025);
        const mGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.028, 0));
        const mGem = markNamedPart(makeMesh('river_beacon_gem', mGemGeo, matGlow, false));
        mGem.position.set(postX, postBaseY + 0.195, postZ);
        animGroup.add(mPole, mRing, mGem);
        mPoleGeo.dispose();
        mRingGeo.dispose();
        mGemGeo.dispose();
    }

    // 6. Shoreline Boulders & Cobbles (strictly within apothem <= 0.72)
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.082, 0)));
    const rockSlots = [
        [-0.56, L.rHalfW + 0.05, 1.15, 0.68, 0.95],
        [-0.44, -(L.rHalfW + 0.04), 0.95, 0.62, 1.05],
        [0.48, -(L.rHalfW + 0.05), 1.22, 0.72, 0.88],
        [0.54, L.rHalfW + 0.04, 0.86, 0.58, 0.94]
    ];
    for (let i = 0; i < rockSlots.length; i++) {
        const [rx, rz, sx, sy, sz] = rockSlots[i];
        const ry = evalTerrainY(rx, rz);
        const rMesh = makeMesh(`shore_boulder_${i + 1}`, rockGeo, i % 2 === 0 ? matRock : matBedrock);
        rMesh.position.set(rx, ry + 0.015, rz);
        rMesh.scale.set(sx, sy, sz);
        rMesh.rotation.set((rand() - 0.5) * 0.25, i * 1.1 + 0.4, (rand() - 0.5) * 0.25);
        animGroup.add(rMesh);
    }
    rockGeo.dispose();

    // 7. Riverside Milestone (Secondary Asymmetric Storytelling Prop)
    const msX = -0.34;
    const msZ = -(L.rHalfW + 0.16);
    const msY = evalTerrainY(msX, msZ);
    const msGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.14, 0.048, 0.012, { segments: 1, smoothness: 2.2 }));
    const msMesh = markNamedPart(makeMesh('river_bank_milestone', msGeo, matRock));
    msMesh.position.set(msX, msY + 0.055, msZ);
    msMesh.rotation.set(0.04, 0.28, -0.05);
    animGroup.add(msMesh);
    msGeo.dispose();

    // 8. Miniature Diorama Trees & Reed Clumps (strictly clamped within apothem <= 0.70)
    const canopyGeo = makeSmoothBlob(0.115, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.0, scaleY: 1.28, scaleZ: 1.0, seed: 14 });
    const trunkGeo = new THREE.CylinderGeometry(0.018, 0.028, 0.11, 6);
    const treeSlots = [
        [-0.42, 0.46, 1.05],
        [0.40, -0.45, 0.96],
        [0.36, 0.48, 0.88],
        [-0.36, -0.48, 0.92],
        [-0.12, 0.62, 0.84],
        [0.14, -0.60, 0.90]
    ];
    for (let i = 0; i < L.foliageCount; i++) {
        const [tx, tz, tScale] = treeSlots[i];
        const baseY = evalTerrainY(tx, tz);
        const trk = makeMesh(`river_tree_trunk_${i + 1}`, trunkGeo, matWoodDark);
        trk.position.set(tx, baseY + 0.038 * tScale, tz);
        trk.scale.setScalar(tScale);
        const can = makeMesh(`river_tree_canopy_${i + 1}`, canopyGeo, matFoliage);
        can.position.set(tx, baseY + 0.155 * tScale, tz);
        can.scale.setScalar(tScale);
        can.rotation.y = i * 1.05 + (rand() - 0.5) * 0.3;
        animGroup.add(trk, can);
    }
    canopyGeo.dispose();
    trunkGeo.dispose();

    const reedSlots = [
        [-0.58, -(L.rHalfW + 0.02)],
        [-0.24, L.rHalfW + 0.03],
        [0.26, -(L.rHalfW + 0.03)],
        [0.56, L.rHalfW + 0.02]
    ];
    for (let i = 0; i < reedSlots.length; i++) {
        const [gx, gz] = reedSlots[i];
        const gy = evalTerrainY(gx, gz);
        const clump = makeGroundFoliageClump(`river_reed_clump_${i + 1}`, matReed, {
            blades: 5, width: 0.028, height: 0.095, tiltDeg: 18, shadow: true
        });
        clump.position.set(gx, gy - 0.012, gz);
        clump.rotation.y = i * 0.9 + 0.2;
        animGroup.add(clump);
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('entry_port', animGroup, [-L.apothemCap, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('exit_port', animGroup, [L.apothemCap, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_hex_river_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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
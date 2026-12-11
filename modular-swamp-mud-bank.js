// Asset: modular_swamp_mud_bank | Pack: water_river | OpenPoly3D V1.0 Recipe
// Seamless 2.000m modular swamp mud embankment with murky caustics water channel, gnarled cypress roots, reeds & timber retaining wall.

export const meta = {
    id: 'modular_swamp_mud_bank',
    name: 'Modular Swamp Mud Bank',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    uvLayout: 'tiling',
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'water_channel_bank', 'tiling_terrain'],
    sceneTags: ['swamp', 'marsh', 'mud', 'bank', 'water', 'river', 'modular', 'terrain', 'nature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'peat_bog', options: ['peat_bog', 'emerald_fen', 'twilight_mire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bankHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.26, max: 0.62, step: 0.04 },
        reedDensity: { type: 'select', group: 'structure', default: 'full', options: ['sparse', 'full', 'overgrown'] },
        hasTimberRetaining: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Peat Bog Bank', values: { colorway: 'peat_bog', accentColor: '', bankHeight: 0.42, reedDensity: 'full', hasTimberRetaining: true, nightMode: false } },
        compact_min: { label: 'Low Bare Mudbank', values: { colorway: 'peat_bog', accentColor: '', bankHeight: 0.26, reedDensity: 'sparse', hasTimberRetaining: false, nightMode: false } },
        grand_max: { label: 'High Overgrown Fen', values: { colorway: 'emerald_fen', accentColor: '', bankHeight: 0.62, reedDensity: 'overgrown', hasTimberRetaining: true, nightMode: false } },
        night_or_state: { label: 'Glowing Mire Night', values: { colorway: 'twilight_mire', accentColor: '#38F2A6', bankHeight: 0.46, reedDensity: 'full', hasTimberRetaining: true, nightMode: true } },
        alt_silhouette: { label: 'Wild Natural Marsh', values: { colorway: 'emerald_fen', accentColor: '#FF9E2C', bankHeight: 0.34, reedDensity: 'overgrown', hasTimberRetaining: false, nightMode: false } }
    },
    relatedAssets: ['modular_swamp_water_straight', 'modular_swamp_wooden_dock', 'swamp_cypress_tree', 'marsh_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeGroundFoliageClump,
        makeVfxAlphaGradient, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['peat_bog', 'emerald_fen', 'twilight_mire'], 'peat_bog');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bankHeight = clamp(options.bankHeight, 0.26, 0.62, 0.42);
    const reedDensity = pick(options.reedDensity, ['sparse', 'full', 'overgrown'], 'full');
    const hasTimberRetaining = options.hasTimberRetaining !== undefined ? Boolean(options.hasTimberRetaining) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bankHeight, reedDensity, hasTimberRetaining, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        peat_bog: {
            mud: '#4E3B2B', moss: '#4C7A3B', stone: '#68706A', timber: '#6B4A2E',
            reed: '#5D8A42', cattail: '#52321E', iron: '#3A414A', water: '#2E6658',
            shroom: '#4CE8B0', fernBase: '#3A6B32', fernTip: '#76AD48'
        },
        emerald_fen: {
            mud: '#584431', moss: '#4E8F43', stone: '#6F7A72', timber: '#7C5836',
            reed: '#689C48', cattail: '#5D3922', iron: '#3E4650', water: '#2B786A',
            shroom: '#72F59A', fernBase: '#3E7A38', fernTip: '#89BF52'
        },
        twilight_mire: {
            mud: '#3B3238', moss: '#3B6350', stone: '#575E68', timber: '#4D3A34',
            reed: '#456E56', cattail: '#422B2A', iron: '#2F3540', water: '#214A54',
            shroom: '#38F2A6', fernBase: '#2C5442', fernTip: '#548C70'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.peat_bog;
    const glowHex = resolveHex(accentColor, pal.shroom);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        bankH: bankHeight,
        waterDepth: 0.24,
        bedDepth: 0.40,
        bankEdgeZ: -0.14,
        waterStartZ: 0.08,
        waterEndZ: 1.0,
        waterSpanZ: 0.92,
        waterCenterZ: 0.54,
        turfThick: 0.055,
        inboardMaxX: 0.92,
        smoothness: roleProfile.smoothness || 2.35
    });

    const aoRange = [-L.bedDepth, L.bankH + 0.14];
    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', { size: 256, wrap: 'repeat', seed: 42 });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 19, baseColor: pal.fernBase, tipColor: pal.fernTip });

    const matMud = makeMat('mat_mud_bank', 'stone_mineral', {
        color: pal.mud, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matMoss = makeMat('mat_moss_turf', 'organic_skin', {
        color: pal.moss, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cloth', aoYRange: aoRange
    });
    const matStone = makeMat('mat_wet_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.62, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matTimber = makeMat('mat_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'bark'
    });
    const matReed = makeMat('mat_reed_stalk', 'organic_skin', {
        color: pal.reed, roughness: 0.56, metalness: 0.02
    });
    const matCattail = makeMat('mat_cattail_head', 'cloth_accent', {
        color: pal.cattail, roughness: 0.90, metalness: 0.0
    });
    const matIron = makeMat('mat_iron_ring', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_swamp_water', 'glass_clear', {
        color: pal.water, map: causticsTex, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide,
        renderOrder: 2
    });
    registerMaterialEffect(matWater, { scrollUV: [0.08, 0.02] });

    const matFern = makeMat('mat_fern_card', 'organic_skin', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, roughness: 0.72, metalness: 0.02,
        side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_glow_shroom', 'emissive_core', {
        color: glowHex, roughness: 0.34, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.peat_bog;
        const g = rHex(applied.accentColor, p.shroom);
        if (matByName.mat_mud_bank) matByName.mat_mud_bank.color.set(p.mud);
        if (matByName.mat_moss_turf) matByName.mat_moss_turf.color.set(p.moss);
        if (matByName.mat_wet_stone) matByName.mat_wet_stone.color.set(p.stone);
        if (matByName.mat_timber) matByName.mat_timber.color.set(p.timber);
        if (matByName.mat_reed_stalk) matByName.mat_reed_stalk.color.set(p.reed);
        if (matByName.mat_cattail_head) matByName.mat_cattail_head.color.set(p.cattail);
        if (matByName.mat_swamp_water) matByName.mat_swamp_water.color.set(p.water);
        if (matByName.mat_glow_shroom) {
            matByName.mat_glow_shroom.color.set(g);
            setDayEmissive(matByName.mat_glow_shroom, g, 0.18);
            setNightEmissive(matByName.mat_glow_shroom, g, 1.45);
        }
    });

    // 1. Primary 2.000m Seamless Mud Bank & Submerged Riverbed (flat X = +/-1.000m mating faces)
    const bankProfile2D = [
        [-1.0, -L.bedDepth],
        [1.0, -L.bedDepth],
        [1.0, -L.waterDepth],
        [0.64, -L.waterDepth],
        [0.36, -0.14],
        [0.14, 0.02],
        [-0.04, L.bankH * 0.54],
        [-0.18, L.bankH * 0.94],
        [-0.56, L.bankH + 0.025],
        [-1.0, L.bankH]
    ];
    const bankGeo = makeBeveledExtrude(bankProfile2D, L.tileW, 0, { axis: 'x', cornerRadius: 0.04, cornerSegments: 3 });
    const mudBankBody = markNamedPart(makeMesh('mud_bank_body', bankGeo, matMud));
    animGroup.add(mudBankBody);
    bankGeo.dispose();

    // 2. Seamless 2.000m Mossy Turf Cap stepped cleanly proud of mud crest
    const turfProfile2D = [
        [-1.0, L.bankH - 0.015],
        [-0.22, L.bankH * 0.90],
        [-0.16, L.bankH * 0.95 + L.turfThick * 0.7],
        [-0.56, L.bankH + 0.025 + L.turfThick],
        [-1.0, L.bankH + L.turfThick]
    ];
    const turfGeo = makeBeveledExtrude(turfProfile2D, L.tileW, 0, { axis: 'x', cornerRadius: 0.022, cornerSegments: 2 });
    const mossTurfCap = markNamedPart(makeMesh('moss_turf_cap', turfGeo, matMoss));
    animGroup.add(mossTurfCap);
    turfGeo.dispose();

    // 3. Organic Mud Erosion Ledge (inboard of +/-1.0m to break tiling repetition)
    const mudLedge = markNamedPart(makeMesh(
        'mud_shelf_lip',
        makeSmoothBlob(0.18, { wSeg: 14, hSeg: 10, amp: 0.12, freq: 2.2, scaleX: 3.6, scaleY: 0.55, scaleZ: 1.15, seed: 11 }),
        matMud
    ));
    mudLedge.position.set(0.16, L.bankH * 0.44, 0.01);
    animGroup.add(mudLedge);

    // 4. Translucent Scrolling Swamp Water Surface locked at y = 0.000m
    const waterGeo = makeRoundedBox(L.tileW, 0.024, L.waterSpanZ, 0.004, { segments: 1, smoothness: 2.2, flatAxes: ['x'] });
    const waterSurface = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterSurface.position.set(0, -0.012, L.waterCenterZ);
    animGroup.add(waterSurface);
    waterGeo.dispose();

    // 5. Submerged Riverbed Pebbles & Bank Boulders (inboard of |x| <= 0.90)
    const bedPebbles = [
        [-0.68, -0.22, 0.52, 0.11, 1.35, 0.52, 1.05],
        [-0.24, -0.21, 0.76, 0.09, 1.25, 0.48, 1.15],
        [0.14, -0.22, 0.44, 0.12, 1.40, 0.50, 0.92],
        [0.48, -0.22, 0.80, 0.10, 1.15, 0.55, 1.30],
        [0.74, -0.21, 0.58, 0.085, 1.30, 0.48, 1.00],
        [-0.44, -0.15, 0.34, 0.095, 1.22, 0.58, 1.10]
    ];
    for (let i = 0; i < bedPebbles.length; i++) {
        const [px, py, pz, rPebble, sx, sy, sz] = bedPebbles[i];
        const pebbleGeo = makeFaceted(makeSmoothBlob(rPebble, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.1, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + i }));
        const pebble = makeMesh(`bed_pebble_${i + 1}`, pebbleGeo, matStone);
        pebble.position.set(px, py, pz);
        pebble.rotation.y = (rand() - 0.5) * Math.PI;
        animGroup.add(pebble);
        pebbleGeo.dispose();
    }

    const bankBoulders = [
        [-0.66, L.bankH + 0.02, -0.74, 0.16, 1.25, 0.78, 1.12],
        [0.64, L.bankH * 0.72, -0.12, 0.14, 1.18, 0.74, 1.08],
        [0.24, L.bankH + 0.01, -0.82, 0.13, 1.35, 0.66, 0.96]
    ];
    for (let i = 0; i < bankBoulders.length; i++) {
        const [bx, by, bz, rRock, sx, sy, sz] = bankBoulders[i];
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, { wSeg: 10, hSeg: 7, amp: 0.16, freq: 1.9, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 60 + i })));
        const rock = markNamedPart(makeMesh(`bank_boulder_${i + 1}`, rockGeo, matStone));
        rock.position.set(bx, by, bz);
        rock.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(rock);
        rockGeo.dispose();
    }

    // 6. Gnarled Cypress Swamp Roots (macro asymmetric focal feature across front & back 3/4)
    const rootDefs = [
        {
            pts: [[-0.64, L.bankH + 0.02, -0.64], [-0.46, L.bankH + 0.09, -0.34], [-0.28, L.bankH * 0.62, -0.06], [-0.18, 0.04, 0.16], [-0.12, -0.12, 0.28]],
            radii: [0.068, 0.056, 0.044, 0.032, 0.018]
        },
        {
            pts: [[-0.58, L.bankH + 0.01, -0.62], [-0.74, L.bankH + 0.06, -0.40], [-0.78, L.bankH * 0.42, -0.04], [-0.70, -0.06, 0.20]],
            radii: [0.052, 0.042, 0.030, 0.016]
        },
        {
            pts: [[0.48, L.bankH + 0.02, -0.78], [0.58, L.bankH + 0.07, -0.48], [0.54, L.bankH * 0.58, -0.16], [0.44, -0.05, 0.12]],
            radii: [0.058, 0.046, 0.034, 0.018]
        }
    ];
    for (let i = 0; i < rootDefs.length; i++) {
        const rGeo = makeTaperedTube(rootDefs[i].pts, rootDefs[i].radii, 14, 8, { capEnds: true });
        const rootMesh = markNamedPart(makeMesh(`swamp_root_${i + 1}`, rGeo, matTimber));
        animGroup.add(rootMesh);
        rGeo.dispose();
    }

    // 7. Optional Timber Retaining Stakes, Wattle Cross-Beam & Iron Mooring Ring
    if (hasTimberRetaining) {
        const stakeXs = [-0.80, -0.40, 0.0, 0.40, 0.80];
        const stakeZ = -0.10;
        const stakeTopY = L.bankH + 0.14;
        const stakeBotY = -0.18;
        const stakeH = stakeTopY - stakeBotY;
        const rStake = 0.046;
        const stakeProfile = [
            [0, 0], [rStake, 0], [rStake * 0.96, stakeH * 0.84],
            [rStake * 0.82, stakeH * 0.94], [rStake * 0.35, stakeH], [0, stakeH]
        ];
        const stakeGeo = makeLatheProfile(stakeProfile, 8);
        for (let i = 0; i < stakeXs.length; i++) {
            const stake = markNamedPart(makeMesh(`timber_stake_${i + 1}`, stakeGeo, matTimber));
            stake.position.set(stakeXs[i], stakeBotY, stakeZ);
            stake.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI, (rand() - 0.5) * 0.05);
            animGroup.add(stake);
        }
        stakeGeo.dispose();

        const railGeo = makeRoundedBox(1.74, 0.085, 0.068, 0.016, 1, L.smoothness);
        const railMesh = markNamedPart(makeMesh('timber_wattle_rail', railGeo, matTimber));
        railMesh.position.set(0, L.bankH * 0.62, stakeZ + 0.042);
        animGroup.add(railMesh);
        railGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.11, 0.098, 0.008, 1, 2.5));
        const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.024, 6);
        for (const [bi, bx] of [[-0.40, -0.40], [0.40, 0.40]].entries()) {
            const br = makeMesh(`iron_bracket_${bi + 1}`, bracketGeo, matIron);
            br.position.set(bx[0], L.bankH * 0.62, stakeZ + 0.036);
            animGroup.add(br);
            for (const sy of [-0.032, 0.032]) {
                const bolt = makeMesh(`iron_bolt_${bi + 1}_${sy > 0 ? 't' : 'b'}`, boltGeo, matIron);
                bolt.rotation.x = Math.PI * 0.5;
                bolt.position.set(bx[0], L.bankH * 0.62 + sy, stakeZ + 0.088);
                animGroup.add(bolt);
            }
        }
        bracketGeo.dispose();
        boltGeo.dispose();

        const rRing = 0.058;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.013, 6, 12);
        const mooringRing = markNamedPart(makeMesh('iron_mooring_ring', ringGeo, matIron));
        mooringRing.position.set(0.0, L.bankH * 0.56, stakeZ + 0.096);
        mooringRing.rotation.x = 0.28;
        animGroup.add(mooringRing);
        ringGeo.dispose();
    }

    // 8. Floating Lily Pads seated on Water Surface
    const padPts = [];
    const padSegs = 12;
    const rPadBase = 0.14;
    for (let s = 0; s <= padSegs; s++) {
        const ang = 0.28 + (s / padSegs) * (Math.PI * 2 - 0.56);
        padPts.push([Math.cos(ang) * rPadBase, Math.sin(ang) * rPadBase]);
    }
    padPts.push([0, 0]);
    const lilyPadGeo = makeBeveledExtrude(padPts, 0.012, 0.003, { axis: 'y', cornerRadius: 0.006 });
    const lilyDefs = [
        [-0.48, 0.004, 0.66, 1.05, 0.6],
        [0.52, 0.004, 0.56, 0.88, -1.2]
    ];
    if (reedDensity !== 'sparse') {
        lilyDefs.push([0.16, 0.004, 0.78, 0.76, 2.1]);
    }
    for (let i = 0; i < lilyDefs.length; i++) {
        const [lx, ly, lz, sc, ry] = lilyDefs[i];
        const pad = makeMesh(`lily_pad_${i + 1}`, lilyPadGeo, matReed);
        pad.position.set(lx, ly, lz);
        pad.scale.set(sc, 1, sc);
        pad.rotation.y = ry;
        animGroup.add(pad);
    }
    lilyPadGeo.dispose();

    // 9. Bioluminescent Marsh Mushrooms (localized nightMode emissive accents <= 10%)
    const shroomDefs = [
        [-0.38, L.bankH + 0.02, -0.46, 0.085, 0.056],
        [-0.29, L.bankH + 0.01, -0.39, 0.062, 0.042]
    ];
    if (reedDensity === 'overgrown') {
        shroomDefs.push([0.42, L.bankH + 0.01, -0.58, 0.072, 0.048]);
    }
    for (let i = 0; i < shroomDefs.length; i++) {
        const [mx, my, mz, shH, rCap] = shroomDefs[i];
        const stemGeo = makeLatheProfile([[0, -0.02], [rCap * 0.24, -0.02], [rCap * 0.18, shH * 0.6], [rCap * 0.22, shH], [0, shH]], 7);
        const capGeo = makeLatheProfile([
            [0, 0], [rCap * 0.85, 0.004], [rCap, rCap * 0.22],
            [rCap * 0.72, rCap * 0.56], [rCap * 0.30, rCap * 0.76], [0, rCap * 0.82]
        ], 10);
        const stem = makeMesh(`shroom_stem_${i + 1}`, stemGeo, matTimber);
        stem.position.set(mx, my, mz);
        const cap = markNamedPart(makeMesh(`shroom_cap_${i + 1}`, capGeo, matGlow));
        cap.position.set(mx, my + shH - 0.008, mz);
        cap.rotation.set((rand() - 0.5) * 0.16, 0, (rand() - 0.5) * 0.16);
        animGroup.add(stem, cap);
        stemGeo.dispose();
        capGeo.dispose();
    }

    // 10. Cattail Reeds & Alpha-Tested Marsh Ferns (driven by reedDensity)
    const reedSpecs = [
        [-0.78, L.bankH - 0.04, -0.30, 0.68, true],
        [0.72, L.bankH - 0.06, -0.22, 0.62, true]
    ];
    if (reedDensity === 'full' || reedDensity === 'overgrown') {
        reedSpecs.push(
            [-0.68, L.bankH - 0.02, -0.38, 0.56, true],
            [-0.56, L.bankH * 0.55, -0.04, 0.52, false],
            [0.62, L.bankH - 0.02, -0.32, 0.74, true],
            [0.80, L.bankH * 0.45, 0.02, 0.48, false]
        );
    }
    if (reedDensity === 'overgrown') {
        reedSpecs.push(
            [-0.12, L.bankH - 0.02, -0.68, 0.64, true],
            [0.30, L.bankH - 0.04, -0.26, 0.58, true],
            [-0.84, L.bankH * 0.42, 0.04, 0.46, false]
        );
    }

    const rHead = 0.022;
    const headGeo = makeLatheProfile([
        [0, 0], [rHead * 0.6, 0.015], [rHead, 0.045],
        [rHead, 0.145], [rHead * 0.55, 0.175], [0, 0.185]
    ], 8);
    for (let i = 0; i < reedSpecs.length; i++) {
        const [rx, ry, rz, rh, hasHead] = reedSpecs[i];
        const leanX = (rand() - 0.5) * 0.10;
        const leanZ = 0.04 + rand() * 0.06;
        const stalkGeo = makeTaperedTube(
            [[rx, ry - 0.05, rz], [rx + leanX * 0.5, ry + rh * 0.5, rz + leanZ * 0.5], [rx + leanX, ry + rh, rz + leanZ]],
            [0.012, 0.009, 0.005], 8, 6, { capEnds: true }
        );
        const stalk = makeMesh(`reed_stalk_${i + 1}`, stalkGeo, matReed);
        animGroup.add(stalk);
        stalkGeo.dispose();

        if (hasHead) {
            const head = makeMesh(`cattail_head_${i + 1}`, headGeo, matCattail);
            head.position.set(rx + leanX * 0.85, ry + rh * 0.68, rz + leanZ * 0.85);
            head.rotation.set(leanZ * 0.9, 0, -leanX * 0.9);
            animGroup.add(head);
        }
    }
    headGeo.dispose();

    const fernSpots = [
        [-0.50, L.bankH + 0.02, -0.78, 0.34, 0.28],
        [0.44, L.bankH + 0.02, -0.44, 0.32, 0.26]
    ];
    if (reedDensity === 'full' || reedDensity === 'overgrown') {
        fernSpots.push(
            [-0.14, L.bankH + 0.02, -0.84, 0.36, 0.30],
            [0.74, L.bankH + 0.01, -0.68, 0.30, 0.24]
        );
    }
    if (reedDensity === 'overgrown') {
        fernSpots.push(
            [-0.78, L.bankH + 0.02, -0.58, 0.38, 0.32],
            [0.12, L.bankH + 0.02, -0.52, 0.32, 0.26]
        );
    }
    for (let i = 0; i < fernSpots.length; i++) {
        const [fx, fy, fz, fw, fh] = fernSpots[i];
        const fern = makeGroundFoliageClump(`marsh_fern_${i + 1}`, matFern, {
            blades: 5, width: fw, height: fh, tiltDeg: 32, shadow: true
        });
        fern.position.set(fx, fy - 0.02, fz);
        fern.rotation.y = rand() * Math.PI * 2;
        animGroup.add(fern);
    }

    // 11. Modular 2.000m Snap Sockets & Analytical Terrain Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, L.bankH + L.turfThick, -0.56], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_bank_terrain', type: 'box', parentNode: animGroup,
        center: [0, (L.bankH - L.bedDepth) * 0.5, -0.52],
        halfExtents: [1.0, (L.bankH + L.bedDepth) * 0.5, 0.48],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_riverbed', type: 'box', parentNode: animGroup,
        center: [0, -(L.waterDepth + L.bedDepth) * 0.5, 0.48],
        halfExtents: [1.0, (L.bedDepth - L.waterDepth) * 0.5, 0.52],
        layer: 'terrain'
    });
    if (hasTimberRetaining) {
        addCollider({
            name: 'col_retaining_wall', type: 'box', parentNode: animGroup,
            center: [0, (L.bankH + 0.14 - 0.18) * 0.5, -0.10],
            halfExtents: [0.88, (L.bankH + 0.32) * 0.5, 0.09],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
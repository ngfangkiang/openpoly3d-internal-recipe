// Asset: hex_swamp_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z Hex Swamp Tile (1.732m grid-locked) with murky bog basin, stepped peat hummocks,
// gnarled swamp cypress trees, floating lily pads, cattails, bioluminescent mushrooms, and boardwalk lantern.

export const meta = {
    id: 'hex_swamp_tile',
    name: 'Hex Swamp Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'swamp_marsh', 'hazard_terrain'],
    sceneTags: ['hex', 'tile', 'strategy', 'swamp', 'marsh', 'bog', 'wetland', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'murky_bog', options: ['murky_bog', 'toxic_mire', 'autumn_fen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        cypressCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBoardwalkAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Murky Cypress Bog',
            values: { colorway: 'murky_bog', accentColor: '', elevationLevel: 2, cypressCount: 2, hasBoardwalkAndLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Flooded Marsh',
            values: { colorway: 'murky_bog', accentColor: '', elevationLevel: 1, cypressCount: 1, hasBoardwalkAndLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'High Autumn Fen',
            values: { colorway: 'autumn_fen', accentColor: '', elevationLevel: 4, cypressCount: 3, hasBoardwalkAndLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Bioluminescent Mire',
            values: { colorway: 'toxic_mire', accentColor: '#76FF03', elevationLevel: 2, cypressCount: 3, hasBoardwalkAndLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wild Toxic Hummock',
            values: { colorway: 'toxic_mire', accentColor: '#00E5FF', elevationLevel: 3, cypressCount: 2, hasBoardwalkAndLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['hex_forest_tile', 'hex_river_crossing_tile', 'hex_ruined_watchtower_tile', 'hex_fungal_hollow_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['murky_bog', 'toxic_mire', 'autumn_fen'], 'murky_bog');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const cypressCount = clampInt(options.cypressCount, 1, 3, 2);
    const hasBoardwalkAndLantern = options.hasBoardwalkAndLantern !== undefined ? Boolean(options.hasBoardwalkAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, cypressCount, hasBoardwalkAndLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        murky_bog: {
            bedrock: '#3B4046', mud: '#554A3C', moss: '#47723C', foliage: '#355E3B',
            bark: '#5A4331', plank: '#8C623D', iron: '#3A414A', water: '#2A574E',
            lily: '#5AA348', cattail: '#6E4226', blossom: '#F59BB1', glow: '#FF9E2C'
        },
        toxic_mire: {
            bedrock: '#2E323B', mud: '#433D48', moss: '#4A6E35', foliage: '#2C4E3E',
            bark: '#463A38', plank: '#6E5644', iron: '#343B44', water: '#2F6E52',
            lily: '#6CB849', cattail: '#573B2C', blossom: '#C77DFF', glow: '#76FF03'
        },
        autumn_fen: {
            bedrock: '#463F3B', mud: '#66503D', moss: '#7E8238', foliage: '#9E582C',
            bark: '#63462F', plank: '#9C6B3F', iron: '#443E3A', water: '#325A56',
            lily: '#6E9A44', cattail: '#7A4828', blossom: '#FFD166', glow: '#FFB74D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.murky_bog;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseIslandTopY = 0.038;
    const tierH = 0.115;
    const topY = baseIslandTopY + (elevationLevel - 1) * tierH;
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        waterDepth: 0.028,
        waterTopY: 0.010,
        baseIslandTopY,
        tierH,
        topY,
        elevationLevel,
        cypressCount
    });

    const matBedrock = makeMat('mat_swamp_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMud = makeMat('mat_swamp_mud', 'primary_surface', {
        color: pal.mud, roughness: 0.87, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_swamp_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matFoliage = makeMat('mat_swamp_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matBark = makeMat('mat_swamp_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.03, microKind: 'bark'
    });
    const matPlank = makeMat('mat_swamp_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_swamp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matWater = makeMat('mat_swamp_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.16, clearcoat: 0.65, clearcoatRoughness: 0.10
    });
    const matLily = makeMat('mat_swamp_lily', 'primary_surface', {
        color: pal.lily, roughness: 0.52, metalness: 0.02
    });
    const matCattail = makeMat('mat_swamp_cattail', 'secondary_trim', {
        color: pal.cattail, roughness: 0.88, metalness: 0.01
    });
    const matBlossom = makeMat('mat_swamp_blossom', 'secondary_trim', {
        color: pal.blossom, roughness: 0.44, metalness: 0.02
    });
    const matGlow = makeMat('mat_swamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.murky_bog;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_swamp_bedrock) matByName.mat_swamp_bedrock.color.set(p.bedrock);
        if (matByName.mat_swamp_mud) matByName.mat_swamp_mud.color.set(p.mud);
        if (matByName.mat_swamp_moss) matByName.mat_swamp_moss.color.set(p.moss);
        if (matByName.mat_swamp_foliage) matByName.mat_swamp_foliage.color.set(p.foliage);
        if (matByName.mat_swamp_bark) matByName.mat_swamp_bark.color.set(p.bark);
        if (matByName.mat_swamp_plank) matByName.mat_swamp_plank.color.set(p.plank);
        if (matByName.mat_swamp_iron) matByName.mat_swamp_iron.color.set(p.iron);
        if (matByName.mat_swamp_water) matByName.mat_swamp_water.color.set(p.water);
        if (matByName.mat_swamp_lily) matByName.mat_swamp_lily.color.set(p.lily);
        if (matByName.mat_swamp_cattail) matByName.mat_swamp_cattail.color.set(p.cattail);
        if (matByName.mat_swamp_blossom) matByName.mat_swamp_blossom.color.set(p.blossom);
        if (matByName.mat_swamp_glow) {
            matByName.mat_swamp_glow.color.set(g);
            setDayEmissive(matByName.mat_swamp_glow, g, 0.35);
            setNightEmissive(matByName.mat_swamp_glow, g, 1.55);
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

    const makeOrganicPoly = (rBase, count, wobble, phase, notchFrontRight) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const ang = (i / count) * Math.PI * 2;
            let r = rBase * (1 + Math.sin(ang * 3 + phase) * wobble + Math.cos(ang * 2 - phase) * wobble * 0.6);
            if (notchFrontRight && ang > 0.15 && ang < 1.35) {
                r *= 0.72;
            }
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    const getTerraceTopY = (x, z) => {
        const dist = Math.hypot(x, z);
        for (let lv = L.elevationLevel - 1; lv >= 1; lv--) {
            const rTier = 0.50 - (lv - 1) * 0.105;
            if (dist <= rTier * 0.88) return L.baseIslandTopY + lv * L.tierH;
        }
        return L.baseIslandTopY;
    };

    // 1. Primary Hex Bedrock Skirt (1.732m flat-to-flat, y in [-0.40, 0.00]) & Bog Water Basin
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.014, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const waterGeo = makeBeveledExtrude(makeHexPts(L.R * 0.968), L.waterDepth, 0.005, { axis: 'y', bevelSegments: 1 });
    const waterMesh = markNamedPart(makeMesh('hex_bog_water', waterGeo, matWater));
    waterMesh.position.set(0, L.waterTopY - L.waterDepth * 0.5, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    // 2. Base Peat Island & Stepped Moss Terraces
    const baseIslandH = 0.052;
    const islandGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeOrganicPoly(0.60, 14, 0.09, 0.5, true), baseIslandH, 0.014, { axis: 'y', bevelSegments: 2 })
    );
    const islandMesh = markNamedPart(makeMesh('hex_peat_island', islandGeo, matMud));
    islandMesh.position.set(-0.04, L.baseIslandTopY - baseIslandH * 0.5, -0.02);
    animGroup.add(islandMesh);
    islandGeo.dispose();

    const mossCapH = 0.020;
    const mossCapGeo = makeBeveledExtrude(makeOrganicPoly(0.51, 12, 0.08, 0.9, true), mossCapH, 0.008, { axis: 'y', bevelSegments: 1 });
    const mossCapMesh = markNamedPart(makeMesh('hex_moss_carpet', mossCapGeo, matMoss));
    mossCapMesh.position.set(-0.05, L.baseIslandTopY + 0.004 - mossCapH * 0.5, -0.03);
    animGroup.add(mossCapMesh);
    mossCapGeo.dispose();

    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = 0.50 - (lv - 1) * 0.105;
        const hSlab = L.tierH + 0.022;
        const tGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeOrganicPoly(rTier, 10, 0.07, lv * 1.1, false), hSlab, 0.014, { axis: 'y', bevelSegments: 2 })
        );
        const tMesh = markNamedPart(makeMesh(`hex_peat_terrace_${lv}`, tGeo, lv === L.elevationLevel - 1 ? matMoss : matMud));
        tMesh.position.set(0, L.baseIslandTopY + lv * L.tierH - hSlab * 0.5, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // 3. Gnarled Swamp Cypress Trees (Buttress Roots + Curved Trunk + Layered Moss Canopies + Hanging Vines)
    const cypressConfigs = [
        { x: -0.40, z: -0.22, h: 0.44, leanX: 0.05, leanZ: 0.04, rCanopy: 0.165, rotY: 0.3 },
        { x: 0.36, z: -0.30, h: 0.36, leanX: -0.04, leanZ: 0.03, rCanopy: 0.145, rotY: 2.1 },
        { x: -0.34, z: 0.32, h: 0.32, leanX: 0.03, leanZ: -0.04, rCanopy: 0.135, rotY: 4.2 }
    ];
    for (let i = 0; i < L.cypressCount; i++) {
        const cfg = cypressConfigs[i];
        const baseY = getTerraceTopY(cfg.x, cfg.z) - 0.016;
        const trunkPts = [
            [cfg.x, baseY, cfg.z],
            [cfg.x + cfg.leanX * 0.35, baseY + cfg.h * 0.38, cfg.z + cfg.leanZ * 0.35],
            [cfg.x + cfg.leanX * 0.85, baseY + cfg.h * 0.74, cfg.z + cfg.leanZ * 0.80],
            [cfg.x + cfg.leanX, baseY + cfg.h, cfg.z + cfg.leanZ]
        ];
        const trunkGeo = makeTaperedTube(trunkPts, [0.056, 0.036, 0.026, 0.018], 10, 8, { capEnds: true });
        const trunkMesh = markNamedPart(makeMesh(`swamp_cypress_trunk_${i + 1}`, trunkGeo, matBark));
        animGroup.add(trunkMesh);
        trunkGeo.dispose();

        for (let rIdx = 0; rIdx < 3; rIdx++) {
            const rAng = cfg.rotY + (rIdx / 3) * Math.PI * 2;
            const rDist = 0.095;
            const rootPts = [
                [cfg.x + Math.cos(rAng) * 0.025, baseY + 0.075, cfg.z + Math.sin(rAng) * 0.025],
                [cfg.x + Math.cos(rAng) * 0.068, baseY + 0.032, cfg.z + Math.sin(rAng) * 0.068],
                [cfg.x + Math.cos(rAng) * rDist, baseY - 0.018, cfg.z + Math.sin(rAng) * rDist]
            ];
            const rootGeo = makeTaperedTube(rootPts, [0.022, 0.016, 0.008], 6, 6, { capEnds: true });
            const rootMesh = makeMesh(`swamp_cypress_root_${i + 1}_${rIdx + 1}`, rootGeo, matBark);
            animGroup.add(rootMesh);
            rootGeo.dispose();
        }

        const topX = cfg.x + cfg.leanX;
        const topZ = cfg.z + cfg.leanZ;
        const mainPuffGeo = makeSmoothBlob(cfg.rCanopy, { wSeg: 10, hSeg: 7, amp: 0.11, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.05, seed: 11 + i * 7 });
        const mainPuff = markNamedPart(makeMesh(`swamp_cypress_canopy_${i + 1}`, mainPuffGeo, matFoliage));
        mainPuff.position.set(topX, baseY + cfg.h + 0.025, topZ);
        animGroup.add(mainPuff);
        mainPuffGeo.dispose();

        const crownPuffGeo = makeSmoothBlob(cfg.rCanopy * 0.66, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.08, scaleY: 0.72, scaleZ: 1.0, seed: 29 + i * 5 });
        const crownPuff = makeMesh(`swamp_cypress_crown_${i + 1}`, crownPuffGeo, matMoss);
        crownPuff.position.set(topX - cfg.leanX * 0.35, baseY + cfg.h + 0.095, topZ - cfg.leanZ * 0.25);
        animGroup.add(crownPuff);
        crownPuffGeo.dispose();

        for (let vIdx = 0; vIdx < 2; vIdx++) {
            const vAng = cfg.rotY + vIdx * 2.4 + 0.6;
            const vx = topX + Math.cos(vAng) * cfg.rCanopy * 0.78;
            const vz = topZ + Math.sin(vAng) * cfg.rCanopy * 0.78;
            const vinePts = [
                [vx, baseY + cfg.h + 0.01, vz],
                [vx + Math.cos(vAng) * 0.015, baseY + cfg.h - 0.08, vz + Math.sin(vAng) * 0.015],
                [vx + Math.cos(vAng) * 0.008, baseY + cfg.h - 0.16, vz + Math.sin(vAng) * 0.008]
            ];
            const vineGeo = makeTaperedTube(vinePts, [0.012, 0.009, 0.004], 6, 5, { capEnds: true });
            const vineMesh = makeMesh(`swamp_moss_vine_${i + 1}_${vIdx + 1}`, vineGeo, matMoss);
            animGroup.add(vineMesh);
            vineGeo.dispose();
        }
    }

    // 4. Optional Timber Boardwalk & Glowing Swamp Lantern
    if (hasBoardwalkAndLantern) {
        const bwY = L.waterTopY + 0.034;
        const pilGeo = makeLatheProfile([[0, -0.04], [0.020, -0.04], [0.018, 0.048], [0.015, 0.054], [0, 0.056]], 7);
        const pilCoords = [
            [0.24, 0.16], [0.44, 0.14],
            [0.28, 0.42], [0.48, 0.40]
        ];
        for (let p = 0; p < pilCoords.length; p++) {
            const pil = makeMesh(`swamp_boardwalk_piling_${p + 1}`, pilGeo, matBark);
            pil.position.set(pilCoords[p][0], L.waterTopY, pilCoords[p][1]);
            animGroup.add(pil);
        }
        pilGeo.dispose();

        makeStrutBetween('swamp_boardwalk_stringer_l', [0.24, bwY - 0.014, 0.15], [0.28, bwY - 0.014, 0.43], 0.012, matBark, { embed: 0.01, parent: animGroup });
        makeStrutBetween('swamp_boardwalk_stringer_r', [0.44, bwY - 0.014, 0.13], [0.48, bwY - 0.014, 0.41], 0.012, matBark, { embed: 0.01, parent: animGroup });

        const plankGeo = makeRoundedBox(0.24, 0.018, 0.052, 0.005, { segments: 2, smoothness: 2.2 });
        for (let k = 0; k < 5; k++) {
            const t = k / 4;
            const px = 0.34 + t * 0.04;
            const pz = 0.15 + t * 0.26;
            const plank = markNamedPart(makeMesh(`swamp_boardwalk_plank_${k + 1}`, plankGeo, matPlank));
            plank.position.set(px, bwY, pz);
            plank.rotation.set((rand() - 0.5) * 0.04, -0.14 + (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.04);
            animGroup.add(plank);
        }
        plankGeo.dispose();

        // Crooked Wooden Lantern Post & Wrought-Iron Swamp Lantern
        const lx = 0.21;
        const lz = 0.22;
        const lBaseY = getTerraceTopY(lx, lz) - 0.015;
        const postPts = [
            [lx, lBaseY, lz],
            [lx - 0.01, lBaseY + 0.16, lz + 0.01],
            [lx + 0.01, lBaseY + 0.30, lz + 0.03],
            [lx + 0.08, lBaseY + 0.32, lz + 0.04]
        ];
        const postGeo = makeTaperedTube(postPts, [0.022, 0.017, 0.014, 0.010], 8, 7, { capEnds: true });
        const postMesh = markNamedPart(makeMesh('swamp_lantern_post', postGeo, matPlank));
        animGroup.add(postMesh);
        postGeo.dispose();

        const hangX = lx + 0.075;
        const hangY = lBaseY + 0.255;
        const hangZ = lz + 0.038;
        makeStrutBetween('swamp_lantern_chain', [hangX, lBaseY + 0.32, hangZ], [hangX, hangY + 0.032, hangZ], 0.005, matIron, { embed: 0.008, parent: animGroup });

        const capGeo = makeLatheProfile([[0, 0], [0.034, 0], [0.026, 0.018], [0.010, 0.032], [0, 0.036]], 8);
        const capMesh = markNamedPart(makeMesh('swamp_lantern_cap', capGeo, matIron));
        capMesh.position.set(hangX, hangY + 0.018, hangZ);
        animGroup.add(capMesh);
        capGeo.dispose();

        const coreGeo = makeLatheProfile([[0, -0.024], [0.022, -0.022], [0.026, 0.0], [0.022, 0.020], [0, 0.022]], 8);
        const coreMesh = markNamedPart(makeMesh('swamp_lantern_core', coreGeo, matGlow, false));
        coreMesh.position.set(hangX, hangY, hangZ);
        animGroup.add(coreMesh);
        coreGeo.dispose();

        const baseLatheGeo = makeLatheProfile([[0, -0.012], [0.028, -0.010], [0.030, 0.004], [0, 0.006]], 8);
        const baseMesh = makeMesh('swamp_lantern_base', baseLatheGeo, matIron);
        baseMesh.position.set(hangX, hangY - 0.022, hangZ);
        animGroup.add(baseMesh);
        baseLatheGeo.dispose();
    }

    // 5. Floating Lily Pads, Bog Blossoms & Swamp Gas Bubbles
    const makeLilyPts = (rPad) => {
        const pts = [[0, 0]];
        const segs = 11;
        for (let i = 0; i <= segs; i++) {
            const ang = 0.35 + (i / segs) * (Math.PI * 2 - 0.70);
            pts.push([Math.cos(ang) * rPad, Math.sin(ang) * rPad]);
        }
        return pts;
    };
    const lilyPlacements = [
        [0.54, 0.04, 0.082, 0.5, true],
        [0.44, 0.50, 0.072, 2.2, false],
        [-0.08, 0.56, 0.085, 3.8, true],
        [-0.56, 0.06, 0.074, 1.4, false],
        [0.12, -0.56, 0.078, 4.9, false],
        [-0.14, -0.54, 0.064, 0.9, false]
    ];
    const blossomGeo = makeSmoothBlob(0.026, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.1 });
    for (let i = 0; i < lilyPlacements.length; i++) {
        const [lx, lz, rPad, rotY, hasFlower] = lilyPlacements[i];
        const padGeo = makeBeveledExtrude(makeLilyPts(rPad), 0.009, 0.002, { axis: 'y', bevelSegments: 1 });
        const padMesh = makeMesh(`swamp_lily_pad_${i + 1}`, padGeo, matLily);
        padMesh.position.set(lx, L.waterTopY + 0.003, lz);
        padMesh.rotation.y = rotY;
        animGroup.add(padMesh);
        padGeo.dispose();

        if (hasFlower) {
            const flw = makeMesh(`swamp_lotus_blossom_${i + 1}`, blossomGeo, matBlossom);
            flw.position.set(lx, L.waterTopY + 0.018, lz);
            animGroup.add(flw);
        }
    }
    blossomGeo.dispose();

    const bubbleGeo = makeSmoothBlob(0.024, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.75, scaleZ: 1.0 });
    for (const [bi, bx, bz, bScale] of [[1, 0.58, -0.14, 1.0], [2, 0.08, 0.48, 0.78], [3, -0.48, -0.02, 0.85]]) {
        const bub = makeMesh(`swamp_gas_bubble_${bi}`, bubbleGeo, matGlow, false);
        bub.position.set(bx, L.waterTopY + 0.004, bz);
        bub.scale.setScalar(bScale);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // 6. Cattail Reed Clusters, Mossy Boulders, Hollow Log & Bioluminescent Mushrooms
    const cattailHeadGeo = makeLatheProfile([[0, 0], [0.009, 0.004], [0.011, 0.032], [0.009, 0.056], [0, 0.062]], 7);
    const cattailClusters = [[-0.48, 0.14], [0.46, -0.12], [0.02, 0.46]];
    for (let c = 0; c < cattailClusters.length; c++) {
        const [cx, cz] = cattailClusters[c];
        const cBaseY = L.waterTopY - 0.012;
        for (let r = 0; r < 2; r++) {
            const ox = cx + (r === 0 ? -0.025 : 0.028);
            const oz = cz + (r === 0 ? 0.02 : -0.022);
            const rH = 0.18 + r * 0.05;
            const leanX = (r === 0 ? -0.02 : 0.025);
            const stalkPts = [[ox, cBaseY, oz], [ox + leanX * 0.5, cBaseY + rH * 0.55, oz], [ox + leanX, cBaseY + rH, oz + 0.01]];
            const stalkGeo = makeTaperedTube(stalkPts, [0.007, 0.005, 0.004], 6, 5, { capEnds: true });
            const stalk = makeMesh(`swamp_cattail_stalk_${c + 1}_${r + 1}`, stalkGeo, matLily);
            animGroup.add(stalk);
            stalkGeo.dispose();

            const head = makeMesh(`swamp_cattail_head_${c + 1}_${r + 1}`, cattailHeadGeo, matCattail);
            head.position.set(ox + leanX * 0.85, cBaseY + rH - 0.055, oz + 0.008);
            head.rotation.z = -leanX * 4.5;
            animGroup.add(head);
        }
    }
    cattailHeadGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.088, 0)));
    const rockSpecs = [
        [-0.24, -0.44, 1.15, 0.65, 0.95],
        [0.44, -0.02, 0.95, 0.58, 0.85],
        [-0.44, 0.06, 0.88, 0.55, 0.90],
        [0.16, -0.38, 1.05, 0.62, 0.88]
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const [rx, rz, sx, sy, sz] = rockSpecs[i];
        const rY = getTerraceTopY(rx, rz);
        const rMesh = makeMesh(`swamp_mossy_boulder_${i + 1}`, rockGeo, i % 2 === 0 ? matBedrock : matMud);
        rMesh.position.set(rx, rY + 0.015, rz);
        rMesh.scale.set(sx, sy, sz);
        rMesh.rotation.set(0.15, i * 1.3, -0.1);
        animGroup.add(rMesh);
    }
    rockGeo.dispose();

    // Fallen Mossy Log on Back-Side Bank (Back-3/4 & Top-Down Detail)
    const logY = getTerraceTopY(-0.08, -0.34);
    const logPts = [
        [-0.20, logY + 0.018, -0.36],
        [-0.06, logY + 0.024, -0.33],
        [0.08, logY + 0.016, -0.35]
    ];
    const logGeo = makeTaperedTube(logPts, [0.042, 0.038, 0.032], 8, 8, { capEnds: true });
    const logMesh = markNamedPart(makeMesh('swamp_fallen_log', logGeo, matBark));
    animGroup.add(logMesh);
    logGeo.dispose();

    // Bioluminescent Swamp Mushrooms
    const mushStemGeo = makeLatheProfile([[0, -0.010], [0.011, -0.008], [0.008, 0.036], [0, 0.038]], 7);
    const mushCapGeo = makeLatheProfile([[0, 0.0], [0.030, 0.002], [0.028, 0.014], [0.016, 0.024], [0, 0.028]], 9);
    const mushSpots = [
        [-0.24, -0.12, 1.05],
        [-0.18, -0.18, 0.78],
        [0.14, -0.16, 0.92],
        [-0.16, 0.22, 0.85]
    ];
    for (let m = 0; m < mushSpots.length; m++) {
        const [mx, mz, ms] = mushSpots[m];
        const mBaseY = getTerraceTopY(mx, mz);
        const stem = makeMesh(`swamp_mushroom_stem_${m + 1}`, mushStemGeo, matCattail);
        stem.position.set(mx, mBaseY, mz);
        stem.scale.setScalar(ms);
        const cap = makeMesh(`swamp_mushroom_cap_${m + 1}`, mushCapGeo, matGlow, false);
        cap.position.set(mx, mBaseY + 0.034 * ms, mz);
        cap.scale.setScalar(ms);
        cap.rotation.set((rand() - 0.5) * 0.22, m * 1.4, (rand() - 0.5) * 0.22);
        animGroup.add(stem, cap);
    }
    mushStemGeo.dispose();
    mushCapGeo.dispose();

    // 7. Standard Hex Socket & Analytical Collider
    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_swamp_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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
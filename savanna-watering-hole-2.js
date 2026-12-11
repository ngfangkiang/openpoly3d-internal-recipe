// Asset: savanna_watering_hole | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
// Diorama: Stepped savanna earth basin, sunken reflective pool, umbrella acacia, kopje boulders, reeds & optional safari trail lantern.

export const meta = {
    id: 'savanna_watering_hole',
    name: 'Savanna Watering Hole',
    pack: 'savanna_outback',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'water_source', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['savanna', 'watering_hole', 'oasis', 'acacia', 'nature', 'diorama', 'vinyl_chibi'],
    region: ['africa', 'outback'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_savanna', options: ['golden_savanna', 'red_outback', 'twilight_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pondWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        acaciaCanopyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCampLanternAndSkull: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Savanna Oasis',
            values: { colorway: 'golden_savanna', accentColor: '', pondWidth: 4.8, acaciaCanopyTiers: 2, hasCampLanternAndSkull: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dry Outback Pool',
            values: { colorway: 'red_outback', accentColor: '', pondWidth: 4.0, acaciaCanopyTiers: 1, hasCampLanternAndSkull: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Umbrella Sanctuary',
            values: { colorway: 'golden_savanna', accentColor: '', pondWidth: 5.6, acaciaCanopyTiers: 3, hasCampLanternAndSkull: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Watering Hole',
            values: { colorway: 'twilight_oasis', accentColor: '#FF9E2C', pondWidth: 4.8, acaciaCanopyTiers: 3, hasCampLanternAndSkull: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Redstone Basin',
            values: { colorway: 'red_outback', accentColor: '#00E5FF', pondWidth: 5.2, acaciaCanopyTiers: 1, hasCampLanternAndSkull: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['savanna_acacia_tree', 'savanna_termite_mound', 'savanna_safari_camp_tent', 'savanna_lion_cub'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_savanna', 'red_outback', 'twilight_oasis'], 'golden_savanna');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pondWidth = clamp(options.pondWidth, 4.0, 5.6, 4.8);
    const acaciaCanopyTiers = clampInt(options.acaciaCanopyTiers, 1, 3, 2);
    const hasCampLanternAndSkull = options.hasCampLanternAndSkull !== undefined ? Boolean(options.hasCampLanternAndSkull) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pondWidth, acaciaCanopyTiers, hasCampLanternAndSkull, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_savanna: {
            bedrock: '#8C6244', soil: '#D9AE6C', mud: '#7D5538', boulder: '#9E7B5A',
            bark: '#6A472C', canopy: '#5B8F3D', canopyHi: '#74A64A', grass: '#C79B42',
            water: '#3EA3B8', waterDeep: '#267891', terracotta: '#B85A3A', glow: '#FF9E2C'
        },
        red_outback: {
            bedrock: '#7A3E2B', soil: '#C96A42', mud: '#6E3C2B', boulder: '#9C5038',
            bark: '#5C3B28', canopy: '#68823E', canopyHi: '#859C4E', grass: '#CFA052',
            water: '#3699A8', waterDeep: '#226C7D', terracotta: '#A6462E', glow: '#FF8A3D'
        },
        twilight_oasis: {
            bedrock: '#5B4B59', soil: '#B58A63', mud: '#5E463B', boulder: '#786775',
            bark: '#543A2B', canopy: '#3F784C', canopyHi: '#56945E', grass: '#A8894B',
            water: '#2F88A8', waterDeep: '#1C5B7A', terracotta: '#9E5440', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_savanna;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pondD = pondWidth * 0.88;
    const L = strictLayout({
        S,
        pondW: pondWidth * S,
        pondD: pondD * S,
        baseH: 0.24 * S,
        bankH: 0.28 * S,
        bankTopY: 0.50 * S,
        waterY: 0.36 * S,
        mudY: 0.28 * S,
        poolCx: 0.08 * pondWidth * S,
        poolCz: 0.07 * pondD * S,
        poolRx: 0.29 * pondWidth * S,
        poolRz: 0.27 * pondD * S,
        treeX: -0.31 * pondWidth * S,
        treeZ: -0.22 * pondD * S,
        trunkH: (2.25 + (acaciaCanopyTiers - 1) * 0.28) * S,
        rTrunk: 0.22 * S,
        kopjeX: 0.26 * pondWidth * S,
        kopjeZ: -0.27 * pondD * S,
        postX: 0.36 * pondWidth * S,
        postZ: 0.14 * pondD * S,
        postH: 1.55 * S,
        canopyTopY: (0.50 + 2.25 + (acaciaCanopyTiers - 1) * 0.28 + 0.55) * S
    });

    const matBedrock = makeMat('mat_savanna_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_savanna_soil', 'primary_surface', {
        color: pal.soil, roughness: 0.86, metalness: 0.02, aoMode: 'warm'
    });
    const matMud = makeMat('mat_savanna_mud', 'secondary_trim', {
        color: pal.mud, roughness: 0.48, metalness: 0.04, aoMode: 'warm'
    });
    const matBoulder = makeMat('mat_savanna_boulder', 'stone_mineral', {
        color: pal.boulder, roughness: 0.88, metalness: 0.02
    });
    const matBark = makeMat('mat_acacia_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.82, metalness: 0.02, microKind: 'bark'
    });
    const matCanopy = makeMat('mat_acacia_canopy', 'primary_surface', {
        color: pal.canopy, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matCanopyHi = makeMat('mat_acacia_canopy_hi', 'secondary_trim', {
        color: pal.canopyHi, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
    });
    const matReed = makeMat('mat_savanna_reed', 'primary_surface', {
        color: pal.grass, roughness: 0.80, metalness: 0.02
    });
    const matWater = makeMat('mat_watering_hole_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        emissive: pal.waterDeep, emissiveIntensity: nightMode ? 0.26 : 0.06,
        dayEmissive: pal.waterDeep, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.waterDeep, nightEmissiveIntensity: 0.26
    });
    const matTerracotta = makeMat('mat_savanna_terracotta', 'stone_mineral', {
        color: pal.terracotta, roughness: 0.62, metalness: 0.04
    });
    const matTimber = makeMat('mat_safari_timber', 'wood_natural', {
        color: '#7A502E', roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_safari_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBone = makeMat('mat_weathered_bone', 'organic_skin', {
        color: '#EFE7D6', roughness: 0.56, metalness: 0.02, microKind: 'horn_bone'
    });
    const matLotus = makeMat('mat_lotus_petal', 'cloth_accent', {
        color: '#FFF0E6', roughness: 0.44, metalness: 0.02
    });
    const matGlow = makeMat('mat_savanna_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 17, baseColor: '#7A6832', tipColor: pal.grass
    });
    const matGrassClump = makeMat('mat_savanna_grass_clump', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.82, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_savanna;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_savanna_bedrock) matByName.mat_savanna_bedrock.color.set(p.bedrock);
        if (matByName.mat_savanna_soil) matByName.mat_savanna_soil.color.set(p.soil);
        if (matByName.mat_savanna_mud) matByName.mat_savanna_mud.color.set(p.mud);
        if (matByName.mat_savanna_boulder) matByName.mat_savanna_boulder.color.set(p.boulder);
        if (matByName.mat_acacia_bark) matByName.mat_acacia_bark.color.set(p.bark);
        if (matByName.mat_acacia_canopy) matByName.mat_acacia_canopy.color.set(p.canopy);
        if (matByName.mat_acacia_canopy_hi) matByName.mat_acacia_canopy_hi.color.set(p.canopyHi);
        if (matByName.mat_savanna_reed) matByName.mat_savanna_reed.color.set(p.grass);
        if (matByName.mat_savanna_terracotta) matByName.mat_savanna_terracotta.color.set(p.terracotta);
        if (matByName.mat_watering_hole_water) {
            matByName.mat_watering_hole_water.color.set(p.water);
            setDayEmissive(matByName.mat_watering_hole_water, p.waterDeep, 0.06);
            setNightEmissive(matByName.mat_watering_hole_water, p.waterDeep, 0.26);
        }
        if (matByName.mat_savanna_lantern_glow) {
            matByName.mat_savanna_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_savanna_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_savanna_lantern_glow, g, 1.55);
        }
    });

    const makeOrganicLoop = (rx, rz, cx, cz, segs, wobble, cw = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (cw ? -1 : 1);
            const rMod = 1 + wobble * (Math.sin(a * 2 + 0.6) * 0.6 + Math.cos(a * 3 - 0.4) * 0.4);
            pts.push([cx + Math.cos(a) * rx * rMod, cz + Math.sin(a) * rz * rMod]);
        }
        return pts;
    };

    // 1. Primary Diorama Terrain Plinth & Recessed Water Basin
    const bedrockPts = makeOrganicLoop(L.pondW * 0.56, L.pondD * 0.56, 0, 0, 22, 0.045, false);
    const bedrockGeo = makeBeveledExtrude(bedrockPts, L.baseH, 0.04 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.08 * S });
    const bedrockMesh = markNamedPart(makeMesh('savanna_bedrock_plinth', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(bedrockMesh);

    const bankOuterPts = makeOrganicLoop(L.pondW * 0.52, L.pondD * 0.52, 0, 0, 22, 0.045, false);
    const poolHolePts = makeOrganicLoop(L.poolRx, L.poolRz, L.poolCx, L.poolCz, 20, 0.065, true);
    const bankGeo = makeBeveledExtrude(bankOuterPts, L.bankH, 0.05 * S, {
        axis: 'y', bevelSegments: 2, cornerRadius: 0.06 * S, holes: [poolHolePts]
    });
    const bankMesh = markNamedPart(makeMesh('savanna_earth_bank', bankGeo, matSoil));
    bankMesh.position.set(0, L.baseH - 0.02 * S + L.bankH * 0.5, 0);
    animGroup.add(bankMesh);

    const mudPts = makeOrganicLoop(L.poolRx * 1.07, L.poolRz * 1.07, L.poolCx, L.poolCz, 20, 0.06, false);
    const mudGeo = makeBeveledExtrude(mudPts, 0.07 * S, 0.02 * S, { axis: 'y', bevelSegments: 1 });
    const mudMesh = makeMesh('watering_hole_mud_bed', mudGeo, matMud);
    mudMesh.position.set(0, L.mudY, 0);
    animGroup.add(mudMesh);

    const waterPts = makeOrganicLoop(L.poolRx * 1.05, L.poolRz * 1.05, L.poolCx, L.poolCz, 20, 0.06, false);
    const waterGeo = makeBeveledExtrude(waterPts, 0.04 * S, 0.01 * S, { axis: 'y', bevelSegments: 1 });
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY, 0);
    animGroup.add(waterMesh);

    // 512px Water Ripple & Caustic Surface Decal
    const rippleDecalMat = makeCanvasDecal('mat_water_ripples', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        for (const [rx, ry, r0, alpha] of [
            [cx - 34, cy - 22, 68, 0.34],
            [cx + 58, cy + 36, 52, 0.30],
            [cx - 12, cy + 54, 42, 0.26]
        ]) {
            for (let k = 0; k < 3; k++) {
                ctx2d.beginPath();
                ctx2d.arc(rx, ry, r0 + k * 24, 0, Math.PI * 2);
                ctx2d.strokeStyle = `rgba(232, 252, 255, ${Math.max(0.08, alpha - k * 0.1)})`;
                ctx2d.lineWidth = 4 - k;
                ctx2d.stroke();
            }
        }
        ctx2d.fillStyle = 'rgba(255, 255, 255, 0.24)';
        for (let i = 0; i < 18; i++) {
            const ang = i * 2.399;
            const dist = 30 + (i * 9.5) % 155;
            ctx2d.beginPath();
            ctx2d.ellipse(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, 12, 5, ang, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.12, metalness: 0.10 });
    const rippleDiam = Math.min(L.poolRx, L.poolRz) * 1.62;
    mountSurfaceDecal('water_ripple_decal', waterMesh, rippleDecalMat, [rippleDiam, rippleDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Hero Umbrella Acacia Tree (Back-Left Anchor)
    const acaciaTree = makeBranchingTree('acacia_trunk', matBark, {
        trunkHeight: L.trunkH, baseRadius: L.rTrunk, rootFlare: 1.65,
        branchCount: 4, subBranches: 2, lean: 0.18, seed: 42
    });
    acaciaTree.group.position.set(L.treeX, L.bankTopY - 0.07 * S, L.treeZ);
    markNamedPart(acaciaTree.trunkMesh);
    animGroup.add(acaciaTree.group);

    // Flared Vinyl Root Buttresses & Hanging Weaver Nest
    for (let i = 0; i < 4; i++) {
        const a = i * (Math.PI * 0.5) + 0.35;
        const rRoot = L.rTrunk * 0.42;
        const rootGeo = makeTaperedTube([
            [0, 0.28 * S, 0],
            [Math.cos(a) * 0.24 * S, 0.10 * S, Math.sin(a) * 0.24 * S],
            [Math.cos(a) * 0.44 * S, -0.04 * S, Math.sin(a) * 0.44 * S]
        ], [rRoot * 1.1, rRoot * 0.75, rRoot * 0.32], 8, 7);
        const rootMesh = makeMesh(`acacia_root_${i + 1}`, rootGeo, matBark);
        rootMesh.position.set(L.treeX, L.bankTopY - 0.02 * S, L.treeZ);
        animGroup.add(rootMesh);
    }

    // Layered Cloud-Puff Umbrella Acacia Canopies
    const canopyCenterWorld = [
        L.treeX + acaciaTree.canopyCenter[0],
        L.bankTopY - 0.07 * S + acaciaTree.canopyCenter[1],
        L.treeZ + acaciaTree.canopyCenter[2]
    ];
    const mainCanopyGeo = makeSmoothBlob(0.76 * S, {
        wSeg: 12, hSeg: 8, amp: 0.11, scaleX: 1.62, scaleY: 0.38, scaleZ: 1.48, seed: 11
    });
    const mainCanopy = markNamedPart(makeMesh('acacia_canopy_crown', mainCanopyGeo, matCanopy));
    mainCanopy.position.set(canopyCenterWorld[0], canopyCenterWorld[1] + 0.12 * S, canopyCenterWorld[2]);
    animGroup.add(mainCanopy);

    const tipCount = Math.min(acaciaTree.branchTips.length, 2 + acaciaCanopyTiers * 2);
    for (let i = 0; i < tipCount; i++) {
        const tip = acaciaTree.branchTips[i];
        const rPad = (0.46 + (i % 2) * 0.10) * S;
        const padGeo = makeSmoothBlob(rPad, {
            wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.55, scaleY: 0.36, scaleZ: 1.42, seed: 21 + i * 7
        });
        const padMat = i % 2 === 0 ? matCanopyHi : matCanopy;
        const pad = makeMesh(`acacia_canopy_pad_${i + 1}`, padGeo, padMat);
        pad.position.set(
            L.treeX + tip.pos[0],
            L.bankTopY - 0.07 * S + tip.pos[1] + 0.08 * S,
            L.treeZ + tip.pos[2]
        );
        pad.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(pad);
    }

    if (acaciaCanopyTiers >= 2) {
        const upperPadGeo = makeSmoothBlob(0.58 * S, {
            wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.48, scaleY: 0.34, scaleZ: 1.38, seed: 55
        });
        const upperPad = makeMesh('acacia_canopy_tier_upper', upperPadGeo, matCanopyHi);
        upperPad.position.set(canopyCenterWorld[0] + 0.14 * S, canopyCenterWorld[1] + 0.40 * S, canopyCenterWorld[2] - 0.08 * S);
        animGroup.add(upperPad);
    }
    if (acaciaCanopyTiers >= 3) {
        const apexPadGeo = makeSmoothBlob(0.44 * S, {
            wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.40, scaleY: 0.32, scaleZ: 1.32, seed: 73
        });
        const apexPad = makeMesh('acacia_canopy_tier_apex', apexPadGeo, matCanopy);
        apexPad.position.set(canopyCenterWorld[0] - 0.10 * S, canopyCenterWorld[1] + 0.62 * S, canopyCenterWorld[2] + 0.06 * S);
        animGroup.add(apexPad);
    }

    // Hanging Weaver Bird Nest under Canopy
    const nestAnchor = [canopyCenterWorld[0] + 0.58 * S, canopyCenterWorld[1] - 0.02 * S, canopyCenterWorld[2] + 0.34 * S];
    makeStrutBetween('weaver_nest_twig', nestAnchor, [nestAnchor[0], nestAnchor[1] - 0.24 * S, nestAnchor[2]], 0.016 * S, matBark, { parent: animGroup, embed: 0.02 * S });
    const nestGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0.03 * S], [0.11 * S, 0.12 * S], [0.09 * S, 0.22 * S], [0.04 * S, 0.28 * S], [0, 0.30 * S]
    ], 12);
    const weaverNest = makeMesh('acacia_weaver_nest', nestGeo, matReed);
    weaverNest.position.set(nestAnchor[0], nestAnchor[1] - 0.44 * S, nestAnchor[2]);
    animGroup.add(weaverNest);

    // 3. Kopje Boulder Outcrop & Back-3/4 Termite Mound
    const kopjeGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.30 * S, 0], r: 0.52 * S, rx: 1.25, ry: 0.85, rz: 1.05 },
        { op: 'add', pos: [0.32 * S, 0.20 * S, 0.18 * S], r: 0.36 * S, rx: 1.1, ry: 0.78, rz: 1.1 },
        { op: 'add', pos: [-0.28 * S, 0.42 * S, -0.10 * S], r: 0.34 * S, rx: 0.95, ry: 1.15, rz: 0.95 },
        { op: 'sub', pos: [0.06 * S, 0.18 * S, 0.42 * S], r: 0.24 * S }
    ], { resolution: 14, blend: 0.18 * S, noiseAmp: 0.035 * S, seed: 31 }));
    const kopjeRock = markNamedPart(makeMesh('kopje_boulder_outcrop', kopjeGeo, matBoulder));
    kopjeRock.position.set(L.kopjeX, L.bankTopY - 0.06 * S, L.kopjeZ);
    animGroup.add(kopjeRock);

    // Sculpted Stepping Stones & Shore Pebbles
    const stoneSpecs = [
        [1, L.poolCx - L.poolRx * 0.55, L.waterY - 0.01 * S, L.poolCz + L.poolRz * 0.78, 0.24 * S, 0.10 * S, 0.20 * S],
        [2, L.poolCx + L.poolRx * 0.62, L.waterY - 0.01 * S, L.poolCz + L.poolRz * 0.68, 0.22 * S, 0.09 * S, 0.18 * S],
        [3, L.poolCx + L.poolRx * 0.86, L.bankTopY - 0.03 * S, L.poolCz - L.poolRz * 0.32, 0.26 * S, 0.16 * S, 0.22 * S],
        [4, L.treeX + 0.48 * S, L.bankTopY - 0.03 * S, L.treeZ + 0.52 * S, 0.20 * S, 0.14 * S, 0.18 * S]
    ];
    for (const [idx, sx, sy, sz, rx, ry, rz] of stoneSpecs) {
        const sGeo = makeSmoothBlob(1.0, { wSeg: 9, hSeg: 6, amp: 0.10, scaleX: rx, scaleY: ry, scaleZ: rz, seed: 80 + idx * 5 });
        const sMesh = makeMesh(`shore_stone_${idx}`, sGeo, matBoulder);
        sMesh.position.set(sx, sy, sz);
        sMesh.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(sMesh);
    }

    // Back-3/4 Termite Mound Spire
    const moundGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.26 * S, 0.18 * S], [0.20 * S, 0.44 * S],
        [0.14 * S, 0.72 * S], [0.09 * S, 0.94 * S], [0.04 * S, 1.04 * S], [0, 1.06 * S]
    ], 12, [1.0, 1.0, 0.88]);
    const termiteMound = markNamedPart(makeMesh('savanna_termite_mound', moundGeo, matTerracotta));
    termiteMound.position.set(-0.04 * L.pondW, L.bankTopY - 0.05 * S, -0.37 * L.pondD);
    animGroup.add(termiteMound);

    const moundVentGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.10 * S, 0.26 * S], [0.06 * S, 0.52 * S], [0, 0.56 * S]
    ], 10);
    const termiteVent = makeMesh('savanna_termite_vent', moundVentGeo, matTerracotta);
    termiteVent.position.set(-0.04 * L.pondW + 0.18 * S, L.bankTopY - 0.05 * S, -0.37 * L.pondD + 0.08 * S);
    termiteVent.rotation.z = -0.10;
    animGroup.add(termiteVent);

    // 4. Water Lilies, Lotus Blossoms, Shoreline Reeds & Savanna Grass
    const lilyPadGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.20 * S, 0.015 * S], [0.18 * S, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const lilySpots = [
        [L.poolCx - 0.34 * S, L.poolCz - 0.18 * S, 1.05, true],
        [L.poolCx + 0.28 * S, L.poolCz + 0.20 * S, 0.88, true],
        [L.poolCx - 0.06 * S, L.poolCz + 0.34 * S, 0.76, false]
    ];
    for (let i = 0; i < lilySpots.length; i++) {
        const [lx, lz, lScale, hasFlower] = lilySpots[i];
        const pad = makeMesh(`water_lily_pad_${i + 1}`, lilyPadGeo, matCanopyHi);
        pad.position.set(lx, L.waterY + 0.018 * S, lz);
        pad.scale.set(lScale, 1, lScale * 0.92);
        pad.rotation.y = i * 1.3;
        animGroup.add(pad);
        if (hasFlower) {
            const lotusGeo = makeLatheProfile([
                [0, 0], [0.06 * S, 0.02 * S], [0.09 * S, 0.06 * S], [0.05 * S, 0.10 * S], [0, 0.08 * S]
            ], 8);
            const lotus = makeMesh(`water_lotus_${i + 1}`, lotusGeo, matLotus);
            lotus.position.set(lx, L.waterY + 0.036 * S, lz);
            animGroup.add(lotus);
        }
    }
    lilyPadGeo.dispose();

    // Sculpted Shoreline Cattail Reeds
    const reedClusters = [
        [L.poolCx - L.poolRx * 0.92, L.poolCz + L.poolRz * 0.36],
        [L.poolCx + L.poolRx * 0.88, L.poolCz - L.poolRz * 0.44],
        [L.poolCx - L.poolRx * 0.22, L.poolCz - L.poolRz * 0.95]
    ];
    const rReed = 0.024 * S;
    const cattailHeadGeo = makeLatheProfile([
        [0, 0], [rReed * 1.45, 0.02 * S], [rReed * 1.6, 0.10 * S], [rReed * 1.45, 0.18 * S], [0, 0.20 * S]
    ], 8);
    for (let c = 0; c < reedClusters.length; c++) {
        const [cx, cz] = reedClusters[c];
        for (let j = 0; j < 3; j++) {
            const ang = j * 2.1 + c * 0.8;
            const ox = Math.cos(ang) * 0.10 * S;
            const oz = Math.sin(ang) * 0.10 * S;
            const hReed = (0.58 + (j % 2) * 0.18) * S;
            const leanX = Math.cos(ang) * 0.09 * S;
            const leanZ = Math.sin(ang) * 0.09 * S;
            const stalkGeo = makeTaperedTube([
                [0, -0.05 * S, 0],
                [leanX * 0.5, hReed * 0.55, leanZ * 0.5],
                [leanX, hReed, leanZ]
            ], [rReed * 0.72, rReed * 0.56, rReed * 0.35], 6, 6);
            const stalk = makeMesh(`shore_reed_${c + 1}_${j + 1}`, stalkGeo, matReed);
            stalk.position.set(cx + ox, L.bankTopY - 0.04 * S, cz + oz);
            animGroup.add(stalk);
            if (j < 2) {
                const head = makeMesh(`cattail_head_${c + 1}_${j + 1}`, cattailHeadGeo, matBark);
                head.position.set(cx + ox + leanX * 0.86, L.bankTopY - 0.04 * S + hReed * 0.78, cz + oz + leanZ * 0.86);
                animGroup.add(head);
            }
        }
    }
    cattailHeadGeo.dispose();

    // Grounded Savanna Grass Tufts
    const grassClumpSpots = [
        [-0.36 * L.pondW, 0.16 * L.pondD],
        [-0.18 * L.pondW, 0.36 * L.pondD],
        [0.32 * L.pondW, 0.32 * L.pondD],
        [0.38 * L.pondW, -0.10 * L.pondD],
        [-0.24 * L.pondW, -0.34 * L.pondD]
    ];
    for (let i = 0; i < grassClumpSpots.length; i++) {
        const [gx, gz] = grassClumpSpots[i];
        const clump = makeGroundFoliageClump(`savanna_grass_clump_${i + 1}`, matGrassClump, {
            blades: 6, width: 0.44 * S, height: 0.34 * S, tiltDeg: 28
        });
        clump.position.set(gx, L.bankTopY - 0.04 * S, gz);
        clump.rotation.y = i * 1.15;
        animGroup.add(clump);
    }

    // 5. Optional Hero Asymmetric Trail Lantern Post, Driftwood & Terracotta Jug
    if (hasCampLanternAndSkull) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.postH, 0.14 * S, 0.025 * S, 2, 2.5));
        const trailPost = markNamedPart(makeMesh('safari_trail_post', postGeo, matTimber));
        trailPost.position.set(L.postX, L.bankTopY - 0.06 * S + L.postH * 0.5, L.postZ);
        trailPost.rotation.z = -0.04;
        animGroup.add(trailPost);

        const armEnd = [L.postX - 0.44 * S, L.bankTopY + L.postH - 0.18 * S, L.postZ];
        makeStrutBetween('lantern_cross_arm', [L.postX + 0.08 * S, L.bankTopY + L.postH - 0.18 * S, L.postZ], armEnd, 0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_arm_brace', [L.postX, L.bankTopY + L.postH - 0.44 * S, L.postZ], [L.postX - 0.24 * S, L.bankTopY + L.postH - 0.18 * S, L.postZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanCenterY = armEnd[1] - 0.26 * S;
        makeStrutBetween('lantern_chain_l', [armEnd[0] - 0.05 * S, armEnd[1], armEnd[2]], [armEnd[0] - 0.05 * S, lanCenterY + 0.12 * S, armEnd[2]], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween('lantern_chain_r', [armEnd[0] + 0.05 * S, armEnd[1], armEnd[2]], [armEnd[0] + 0.05 * S, lanCenterY + 0.12 * S, armEnd[2]], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.10 * S, 0.06 * S], [0.04 * S, 0.10 * S], [0, 0.11 * S]
        ], 10);
        const lanCap = makeMesh('safari_lantern_cap', lanCapGeo, matIron);
        lanCap.position.set(armEnd[0], lanCenterY + 0.08 * S, armEnd[2]);
        const lanBase = makeMesh('safari_lantern_base', makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.015 * S, 1, 2.5), matIron);
        lanBase.position.set(armEnd[0], lanCenterY - 0.12 * S, armEnd[2]);
        const lanCore = markNamedPart(makeMesh('safari_lantern_core', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 2, 2.4), matGlow, false));
        lanCore.position.set(armEnd[0], lanCenterY - 0.01 * S, armEnd[2]);
        animGroup.add(lanCap, lanBase, lanCore);

        // Carved Trail Plaque with 512px Civilization Motif
        const plaqueMesh = makeMesh('safari_trail_plaque', makeRoundedBox(0.42 * S, 0.24 * S, 0.06 * S, 0.018 * S, 2, 2.5), matTimber);
        plaqueMesh.position.set(L.postX, L.bankTopY + L.postH * 0.56, L.postZ + 0.09 * S);
        animGroup.add(plaqueMesh);

        const motifMat = makeCanvasDecal('mat_savanna_trail_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: '#6E4726', primaryColor: '#F2C96B', accentColor: pal.terracotta
            });
        }, { width: 512, height: 256, roughness: 0.44, metalness: 0.12 });
        mountSurfaceDecal('safari_plaque_decal', plaqueMesh, motifMat, [0.34 * S, 0.18 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Terracotta Water Jug beside Post
        const rJug = 0.16 * S;
        const jugGeo = makeLatheProfile([
            [0, 0], [rJug * 0.62, 0], [rJug, 0.14 * S], [rJug * 0.92, 0.28 * S],
            [rJug * 0.44, 0.38 * S], [rJug * 0.56, 0.44 * S], [rJug * 0.40, 0.45 * S], [0, 0.40 * S]
        ], 14);
        const jugMesh = markNamedPart(makeMesh('savanna_water_jug', jugGeo, matTerracotta));
        jugMesh.position.set(L.postX - 0.24 * S, L.bankTopY - 0.04 * S, L.postZ + 0.22 * S);
        jugMesh.rotation.z = 0.06;
        animGroup.add(jugMesh);

        // Weathered Driftwood Log & Sun-Bleached Horns on Front-Left Bank
        const driftGeo = makeTaperedTube([
            [-0.42 * S, 0.04 * S, 0.06 * S],
            [-0.10 * S, 0.07 * S, -0.02 * S],
            [0.34 * S, 0.03 * S, 0.08 * S]
        ], [0.09 * S, 0.08 * S, 0.05 * S], 10, 8);
        const driftLog = makeMesh('shore_driftwood_log', driftGeo, matBark);
        driftLog.position.set(-0.22 * L.pondW, L.bankTopY - 0.04 * S, 0.26 * L.pondD);
        driftLog.rotation.y = 0.42;
        animGroup.add(driftLog);

        const hornGeo = makeTaperedTube([
            [0, 0, 0], [0.12 * S, 0.04 * S, 0.06 * S], [0.22 * S, 0.14 * S, 0.04 * S]
        ], [0.036 * S, 0.024 * S, 0.008 * S], 8, 6);
        for (const sgn of [-1, 1]) {
            const horn = makeMesh(`bleached_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone);
            horn.position.set(-0.22 * L.pondW + 0.14 * S, L.bankTopY - 0.02 * S, 0.26 * L.pondD + 0.12 * S);
            horn.rotation.y = sgn > 0 ? 0.2 : Math.PI - 0.2;
            animGroup.add(horn);
        }
        hornGeo.dispose();

        // Subtle Firefly Orbs over Reeds (Night Accents)
        const orbGeo = makeSmoothBlob(0.032 * S, { wSeg: 6, hSeg: 5, amp: 0.05 });
        for (const [fi, fx, fy, fz] of [
            [1, L.poolCx - L.poolRx * 0.85, L.bankTopY + 0.56 * S, L.poolCz + L.poolRz * 0.34],
            [2, L.poolCx + L.poolRx * 0.78, L.bankTopY + 0.68 * S, L.poolCz - L.poolRz * 0.36]
        ]) {
            const firefly = makeMesh(`savanna_firefly_${fi}`, orbGeo, matGlow, false);
            firefly.position.set(fx, fy, fz);
            firefly.userData.allowFloat = true;
            animGroup.add(firefly);
        }
        orbGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.poolCx, L.bankTopY, L.pondD * 0.46], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('tile_center', animGroup, [L.poolCx, L.waterY + 0.03 * S, L.poolCz], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [canopyCenterWorld[0], canopyCenterWorld[1] + 0.45 * S, canopyCenterWorld[2]], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([bedrockMesh, bankMesh], { name: 'col_watering_hole_ground', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_acacia_trunk', type: 'capsule', parentNode: animGroup,
        center: [L.treeX, L.bankTopY + L.trunkH * 0.48, L.treeZ],
        radius: L.rTrunk * 1.15, height: L.trunkH, axis: 'y', layer: 'foliage'
    });
    addAutoCollider(kopjeRock, { name: 'col_kopje_boulder', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: crystal_golem | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi bipedal basalt-and-crystal guardian with recessed chest core_pivot,
// asymmetric rune strap, dorsal monolith + rune seal, faceted crystal spires, and 6-channel facial morphs.

export const meta = {
    id: 'crystal_golem',
    name: 'Crystal Golem',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'golem', 'crystal', 'monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_geode', options: ['amethyst_geode', 'sapphire_glacier', 'emerald_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.36, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        crystalSpireStyle: { type: 'select', group: 'structure', default: 'crown_cluster', options: ['crown_cluster', 'halo_shards', 'minimal_geode'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amethyst Geode',
            values: { colorway: 'amethyst_geode', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, crystalSpireStyle: 'crown_cluster', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Lean Quartz',
            values: { colorway: 'sapphire_glacier', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, crystalSpireStyle: 'minimal_geode', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Colossus Monolith',
            values: { colorway: 'emerald_basalt', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, crystalSpireStyle: 'halo_shards', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Runic Resonance',
            values: { colorway: 'amethyst_geode', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 2, crystalSpireStyle: 'halo_shards', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Glacier Sentinel',
            values: { colorway: 'sapphire_glacier', accentColor: '#FF9E2C', buildWidth: 1.12, pauldronsTier: 3, crystalSpireStyle: 'crown_cluster', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crystal_great_hammer', 'runic_geode_shield', 'arcane_crystal_spire', 'cavern_mana_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeFaceted, makeCurvedPatch,
        makeBeveledExtrude, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        evalVinylHeadPoint, snapToSurface, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_geode', 'sapphire_glacier', 'emerald_basalt'], 'amethyst_geode');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.36, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const crystalSpireStyle = pick(options.crystalSpireStyle, ['crown_cluster', 'halo_shards', 'minimal_geode'], 'crown_cluster');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, crystalSpireStyle, nightMode, scale: S });

    const PALETTES = {
        amethyst_geode: {
            stone: '#6B7280', trim: '#3D424F', metal: '#D4A24C',
            crystal: '#9D4EDD', core: '#C77DFF', moss: '#4E5D4E'
        },
        sapphire_glacier: {
            stone: '#7E90A6', trim: '#3A4A5E', metal: '#B8C4D0',
            crystal: '#2F80ED', core: '#00E5FF', moss: '#4A6B78'
        },
        emerald_basalt: {
            stone: '#525964', trim: '#2E343D', metal: '#C99746',
            crystal: '#2E9F65', core: '#4BFF9E', moss: '#3B6E4C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.amethyst_geode;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.27 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.215 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.052 * S
    });

    const matStone = makeMat('mat_golem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matTrim = makeMat('mat_golem_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'stone'
    });
    const matMetal = makeMat('mat_golem_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30
    });
    const matMoss = makeMat('mat_golem_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_golem_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.22,
        clearcoat: 0.45, clearcoatRoughness: 0.12, hdrClearcoat: 0.85,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.32 : 0.06,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.06,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });
    const matCore = makeMat('mat_golem_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.32,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneSeal = makeCanvasDecal('mat_golem_rune_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A34';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.62, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOut * 0.46);
        ctx.lineTo(cx + rOut * 0.30, cy);
        ctx.lineTo(cx, cy + rOut * 0.46);
        ctx.lineTo(cx - rOut * 0.30, cy);
        ctx.closePath();
        ctx.fill();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rOut * 0.75, cy + Math.sin(a) * rOut * 0.75, w * 0.028, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.25, metalness: 0.20,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_geode;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_golem_stone) matByName.mat_golem_stone.color.set(p.stone);
        if (matByName.mat_golem_trim) matByName.mat_golem_trim.color.set(p.trim);
        if (matByName.mat_golem_metal) matByName.mat_golem_metal.color.set(p.metal);
        if (matByName.mat_golem_moss) matByName.mat_golem_moss.color.set(p.moss);
        if (matByName.mat_golem_crystal) {
            matByName.mat_golem_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_golem_crystal, g, 0.06);
            setNightEmissive(matByName.mat_golem_crystal, g, 0.32);
        }
        if (matByName.mat_golem_core) {
            matByName.mat_golem_core.color.set(g);
            setDayEmissive(matByName.mat_golem_core, g, 0.32);
            setNightEmissive(matByName.mat_golem_core, g, 1.45);
        }
        if (matByName.mat_golem_rune_seal) {
            setDayEmissive(matByName.mat_golem_rune_seal, g, 0.22);
            setNightEmissive(matByName.mat_golem_rune_seal, g, 1.15);
        }
    });

    function makeCrystalSpireGeo(rBase, height, sides = 6) {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase * 0.78, height * 0.08],
            [rBase, height * 0.60],
            [rBase * 0.62, height * 0.84],
            [0, height]
        ], sides);
        const faceted = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(faceted, 0.16);
    }

    function makeOctagonGemGeo(rRadius, height) {
        const raw = makeLatheProfile([
            [0, -height * 0.5],
            [rRadius, 0],
            [0, height * 0.5]
        ], 6);
        const faceted = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(faceted, 0.18);
    }

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.082 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.23 * S);
    const pelvisGeo = bakeConvexEdgeHighlight(makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.036 * S, 2, 2.3, 1.0), 0.08);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matTrim));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const loinPts = [[-0.075 * S, 0.05 * S], [0.075 * S, 0.05 * S], [0.052 * S, -0.095 * S], [0, -0.125 * S], [-0.052 * S, -0.095 * S]];
    const loinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(loinPts, 0.026 * S, 0.008 * S, { bevelSegments: 2 }), 0.10);
    const loinFront = makeMesh('pelvis_loin_front', loinGeo, matStone);
    loinFront.position.set(0, -0.01 * S, pelvisD * 0.5 + 0.006 * S);
    trunk.hipsPivot.add(loinFront);
    const loinBack = makeMesh('pelvis_loin_back', loinGeo, matStone);
    loinBack.position.set(0, -0.01 * S, -(pelvisD * 0.5 + 0.006 * S));
    trunk.hipsPivot.add(loinBack);
    loinGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('golem_torso', torsoSpec.makeTorsoGeo(), matStone));
    trunk.torsoPivot.add(torsoMesh);

    const chestShellGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.022 * S }),
        0.10
    );
    const chestShell = markNamedPart(makeMesh('golem_chest_plate', chestShellGeo, matTrim));
    chestShell.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestShell);
    chestShellGeo.dispose();

    const bellyBandGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.22, L.torsoH * 0.42, { isTrimBand: true, thickness: 0.012 * S });
    trunk.torsoPivot.add(makeMesh('golem_belly_slab', bellyBandGeo, matStone));
    bellyBandGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('golem_waist_belt', beltGeo, matMetal)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.028 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckleFront = makeMesh('golem_belt_buckle', buckleGeo, matMetal);
    buckleFront.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFront);
    buckleGeo.dispose();

    const buckleGemGeo = makeOctagonGemGeo(0.020 * S, 0.036 * S);
    const buckleGem = makeMesh('golem_belt_gem', buckleGemGeo, matCore, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const backClaspPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, Math.PI, 0.004 * S);
    const backClaspGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const backClasp = makeMesh('golem_belt_clasp_back', backClaspGeo, matMetal);
    backClasp.position.set(backClaspPos[0], backClaspPos[1], backClaspPos[2]);
    trunk.torsoPivot.add(backClasp);
    backClaspGeo.dispose();

    // Recessed Chest Core Pivot (Energy Core Hardware Contract)
    const chestFrontPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const bezelPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 6;
        bezelPts.push([Math.cos(a) * 0.078 * S, Math.sin(a) * 0.088 * S]);
    }
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelPts, 0.028 * S, 0.008 * S, { bevelSegments: 2 }), 0.12);
    const chestBezel = markNamedPart(makeMesh('golem_chest_bezel', bezelGeo, matMetal));
    chestBezel.position.set(0, trunk.toUpperTorsoY(chestFrontPos[1]), chestFrontPos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(chestBezel);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(chestFrontPos[1]), chestFrontPos[2] + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreGeo = makeOctagonGemGeo(0.048 * S, 0.105 * S);
    const coreMesh = markNamedPart(makeMesh('golem_chest_core', coreGeo, matCore, false));
    corePivot.add(coreMesh);
    coreGeo.dispose();

    // Hero Asymmetry 1: Diagonal Rune-Bound Moss & Bronze Strap
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.78, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.18, 0.008 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('golem_asymmetric_strap', strapGeo, matMoss)));
    strapGeo.dispose();

    // Hero Asymmetry 2: Left Hip Geode Relic Cluster
    const hipRelicPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.52, 0.006 * S);
    const hipRelicGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.062 * S, 0.014 * S, 2, 2.2), 0.10);
    const hipRelic = makeMesh('golem_hip_relic', hipRelicGeo, matTrim);
    hipRelic.position.set(hipRelicPos[0], hipRelicPos[1], hipRelicPos[2]);
    trunk.torsoPivot.add(hipRelic);
    hipRelicGeo.dispose();

    const hipShardGeo = makeCrystalSpireGeo(0.016 * S, 0.068 * S, 5);
    const hipShard = makeMesh('golem_hip_relic_crystal', hipShardGeo, matCrystal);
    hipShard.position.set(hipRelicPos[0] + 0.012 * S, hipRelicPos[1] + 0.018 * S, hipRelicPos[2] + 0.008 * S);
    hipShard.rotation.set(0.25, 0.2, -0.55);
    trunk.torsoPivot.add(hipShard);
    hipShardGeo.dispose();

    // Back-3/4 Focal Anchor: Dorsal Monolith, Rune Seal Decal & Erupting Crystal Spires
    const backMidPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, -0.006 * S);
    const backMonolithGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S * buildWidth, 0.24 * S, 0.088 * S, 0.022 * S, 2, 2.2, 0.86), 0.10);
    const backMonolith = markNamedPart(makeMesh('golem_back_monolith', backMonolithGeo, matTrim));
    backMonolith.position.set(0, trunk.toUpperTorsoY(backMidPos[1]), backMidPos[2] - 0.026 * S);
    trunk.upperTorsoHost.add(backMonolith);
    backMonolithGeo.dispose();

    mountSurfaceDecal('golem_back_rune_seal', backMonolith, matRuneSeal, [0.125 * S, 0.125 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const backSpires = crystalSpireStyle === 'minimal_geode'
        ? [
            { x: -0.055, y: 0.085, z: -0.02, r: 0.028, h: 0.14, rx: -0.45, rz: 0.32 },
            { x: 0.058, y: 0.075, z: -0.02, r: 0.024, h: 0.115, rx: -0.40, rz: -0.36 }
        ]
        : [
            { x: 0.012, y: 0.095, z: -0.018, r: 0.036, h: 0.215, rx: -0.34, rz: -0.10 },
            { x: -0.072, y: 0.078, z: -0.022, r: 0.030, h: 0.175, rx: -0.48, rz: 0.44 },
            { x: 0.078, y: 0.062, z: -0.022, r: 0.026, h: 0.145, rx: -0.44, rz: -0.48 }
        ];
    backSpires.forEach((sp, idx) => {
        const spGeo = makeCrystalSpireGeo(sp.r * S, sp.h * S, 6);
        const spMesh = makeMesh(`golem_back_crystal_${idx + 1}`, spGeo, idx === 0 ? matCrystal : matCrystal);
        spMesh.position.set(sp.x * S, trunk.toUpperTorsoY(backMidPos[1] + sp.y * S), backMidPos[2] + sp.z * S);
        spMesh.rotation.set(sp.rx + (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.3, sp.rz);
        trunk.upperTorsoHost.add(spMesh);
        spGeo.dispose();
    });

    // Neck Bridge & Rune Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.11 * S, 10), matTrim);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.064 * S, 0],
        [0.088 * S, 0.008 * S],
        [0.082 * S, 0.036 * S],
        [0.064 * S, 0.042 * S]
    ], 12);
    const collarMesh = makeMesh('neck_rune_collar', bakeConvexEdgeHighlight(collarGeo, 0.10), matMetal);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Eyes, Facial Morphs & Sculpted Stone Brow/Jaw
    const headMesh = markNamedPart(makeMesh('golem_head', makeVinylHead(L.headH, 20), matStone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'slit', highlightStyle: 'star',
            showLash: false, showEyelid: true, eyelidColor: pal.stone, skinMat: matStone
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 23, 20, -0.006 * S);
        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.034 * S, 0.044 * S, 0.010 * S, 2, 2.2), 0.10);
        const browMesh = makeMesh(`brow_ridge_${sideTag}`, browGeo, matTrim);
        browMesh.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        browMesh.rotation.set(0.14, sgn * 0.34, -sgn * 0.18);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();

        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 36, -15, -0.004 * S);
        const cheekGemGeo = makeOctagonGemGeo(0.014 * S, 0.026 * S);
        const cheekGem = makeMesh(`cheek_rune_${sideTag}`, cheekGemGeo, matCore, false);
        cheekGem.position.set(cheekPt[0], cheekPt[1] + L.headH * 0.46, cheekPt[2]);
        cheekGem.rotation.set(0, sgn * 0.55, sgn * 0.2);
        trunk.headPivot.add(cheekGem);
        cheekGemGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matStone, nose: matStone, lip: matTrim
    }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line'
    });

    const chinPt = evalVinylHeadPoint(L.headH, 0, -48, -0.006 * S);
    const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.056 * S, 0.012 * S, 2, 2.2), 0.10);
    const chinPlate = makeMesh('golem_chin_guard', chinGeo, matTrim);
    chinPlate.position.set(chinPt[0], chinPt[1] + L.headH * 0.46, chinPt[2]);
    trunk.headPivot.add(chinPlate);
    chinGeo.dispose();

    // Head Crystal Crown (Strictly above elevationDeg >= 50° or back/sides so face stays 100% clear)
    const headSpireDefs = crystalSpireStyle === 'minimal_geode'
        ? [
            { az: 18, el: 68, r: 0.028, h: 0.105, rx: -0.18, rz: -0.22 },
            { az: -32, el: 64, r: 0.024, h: 0.088, rx: -0.14, rz: 0.34 },
            { az: 165, el: 58, r: 0.030, h: 0.110, rx: -0.58, rz: -0.10 }
        ]
        : [
            { az: 14, el: 72, r: 0.036, h: 0.175, rx: -0.16, rz: -0.18 },
            { az: -28, el: 66, r: 0.030, h: 0.145, rx: -0.12, rz: 0.36 },
            { az: 64, el: 56, r: 0.026, h: 0.128, rx: -0.10, rz: -0.58 },
            { az: -68, el: 54, r: 0.024, h: 0.118, rx: -0.12, rz: 0.62 },
            { az: 174, el: 56, r: 0.034, h: 0.155, rx: -0.64, rz: 0.08 }
        ];
    headSpireDefs.forEach((sp, idx) => {
        const pt = evalVinylHeadPoint(L.headH, sp.az, sp.el, -0.018 * S);
        const spGeo = makeCrystalSpireGeo(sp.r * S, sp.h * S, 6);
        const spMesh = makeMesh(`head_crystal_${idx + 1}`, spGeo, idx === 0 ? matCrystal : matCrystal);
        spMesh.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2]);
        spMesh.rotation.set(sp.rx, (idx * 0.7) % Math.PI, sp.rz);
        trunk.headPivot.add(spMesh);
        spGeo.dispose();
    });

    // Optional Floating Arcane Crystal Halo Shards
    if (crystalSpireStyle === 'halo_shards') {
        const haloPivot = mountPivotAtLocal('halo_pivot', trunk.headPivot, [0, L.headH * 0.96, -0.02 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        });
        const rHalo = 0.255 * S;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2 + Math.PI / 4;
            const shardGeo = makeOctagonGemGeo(0.022 * S, 0.095 * S);
            const shardMesh = makeMesh(`halo_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matCore : matCrystal, false);
            shardMesh.position.set(Math.cos(ang) * rHalo, Math.sin(i * 1.6) * 0.022 * S, Math.sin(ang) * rHalo);
            shardMesh.rotation.set(0.22, -ang, 0.18);
            shardMesh.userData.allowFloat = true;
            haloPivot.add(shardMesh);
            shardGeo.dispose();
        }
    }

    // Arms, Gauntlets, Crystal Ridges, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matStone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.070 * S, rJoint: 0.060 * S, rEnd: 0.054 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.42, yEndFrac: 0.68, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`bicep_band_${side}`, bicepBandGeo, matMetal));
        bicepBandGeo.dispose();

        const gauntletGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.92, clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, gauntletGeo, matTrim)));
        gauntletGeo.dispose();

        const armSpireGeo = makeCrystalSpireGeo(0.022 * S, 0.105 * S, 5);
        const armSpire = makeMesh(`gauntlet_crystal_${side}`, armSpireGeo, matCrystal);
        armSpire.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.48, -0.012 * S);
        armSpire.rotation.set(-0.35, 0, -sgn * 0.92);
        arm.lowerAttachFrame.add(armSpire);
        armSpireGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matStone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });

        const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.2), 0.12);
        const knuckleGuard = makeMesh(`knuckle_guard_${side}`, knuckleGeo, matMetal);
        knuckleGuard.position.set(mitten.gripLocalPos[0] + sgn * 0.022 * S, mitten.gripLocalPos[1] + 0.008 * S, mitten.gripLocalPos[2] + 0.012 * S);
        mitten.host.add(knuckleGuard);
        knuckleGeo.dispose();

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.028 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.145 * S), { oval: 0.68 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matTrim));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.72, 0.022 * S, 0.115 * S, 0.006 * S, 2, 2.2);
            const pRim = makeMesh(`pauldron_trim_${side}`, pRimGeo, matMetal);
            pRim.position.set(sgn * (pW * 0.32), 0.038 * S, 0);
            pRim.rotation.set(0, 0, -sgn * 0.36);
            pPivot.add(pRim);
            pRimGeo.dispose();

            const pSpireGeo = makeCrystalSpireGeo(0.028 * S, (pauldronsTier === 3 ? 0.165 : 0.12) * S, 6);
            const pSpire = makeMesh(`pauldron_crystal_${side}`, pSpireGeo, matCrystal);
            pSpire.position.set(sgn * (pW * 0.42), 0.032 * S, -0.012 * S);
            pSpire.rotation.set(-0.22, 0, -sgn * 0.52);
            pPivot.add(pSpire);
            pSpireGeo.dispose();

            if (pauldronsTier === 3) {
                const pSubGeo = makeCrystalSpireGeo(0.020 * S, 0.105 * S, 5);
                const pSub = makeMesh(`pauldron_crystal_sub_${side}`, pSubGeo, matCrystal);
                pSub.position.set(sgn * (pW * 0.24), 0.044 * S, 0.028 * S);
                pSub.rotation.set(0.24, 0.3 * sgn, -sgn * 0.28);
                pPivot.add(pSub);
                pSubGeo.dispose();
            }
        }
    }

    // Sturdy Legs, Stone Thigh Armor, Knee Guards & Heavy Greave Boots
    const legLimitScale = Math.min(0.75, roleProfile.limitsScale || 0.75);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matStone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.080 * S, rJoint: 0.068 * S, rEnd: 0.060 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-Math.round(40 * legLimitScale), Math.round(32 * legLimitScale)], y: [-18, 18], z: [-18, 18] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.26, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_guard_${side}`, thighCuffGeo, matTrim));
        thighCuffGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, 0.046 * S, 0.014 * S, 2, 2.2), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.012 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matTrim, sole: matStone, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard & Autonomous Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.16 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.56 + 0.04 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_golem_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}
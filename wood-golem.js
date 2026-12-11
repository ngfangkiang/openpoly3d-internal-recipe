// Asset: wood_golem | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Ancient Wood Golem — vinyl_chibi biped_humanoid with carved bark armor, rune core & sprouting timber

export const meta = {
    id: 'wood_golem',
    name: 'Ancient Wood Golem',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'golem', 'monster', 'wood', 'forest', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_oak', options: ['ancient_oak', 'mossy_birch', 'charred_ironwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.18, min: 1.0, max: 1.32, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'branch_antlers', options: ['branch_antlers', 'moss_crown', 'bark_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ancient Oak', values: { colorway: 'ancient_oak', accentColor: '', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'branch_antlers', nightMode: false, scale: 1.05 } },
        compact_min: { label: 'Birch Sapling', values: { colorway: 'mossy_birch', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'moss_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Titan', values: { colorway: 'ancient_oak', accentColor: '#FF9E2C', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'branch_antlers', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Charred Sentinel', values: { colorway: 'charred_ironwood', accentColor: '#00E5FF', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'bark_crest', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Moss Guardian', values: { colorway: 'mossy_birch', accentColor: '#56E39F', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'moss_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ancient_oak_greatclub', 'mossy_bark_shield', 'forest_rune_shrine', 'glowing_amber_core_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeHairCap,
        makeHelmetShell, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_oak', 'mossy_birch', 'charred_ironwood'], 'ancient_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.0, 1.32, 1.18);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['branch_antlers', 'moss_crown', 'bark_crest'], 'branch_antlers');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.05);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ancient_oak: { bark: '#7A5230', heartwood: '#B8895A', moss: '#4A8E42', vine: '#4A311D', iron: '#4B535E', mushroom: '#E8CFA6', rune: '#56E39F' },
        mossy_birch: { bark: '#C7BDA9', heartwood: '#DECBA8', moss: '#3F8F54', vine: '#5B4634', iron: '#6A737F', mushroom: '#F2C679', rune: '#3FB950' },
        charred_ironwood: { bark: '#3B3430', heartwood: '#6A5648', moss: '#386352', vine: '#26211F', iron: '#7C8694', mushroom: '#D99B66', rune: '#FF9E2C' }
    };

    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ancient_oak;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.21 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.105 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.048 * S,
        rNeck: 0.062 * S,
        rEye: 0.064 * 0.42 * S,
        rCore: 0.056 * S
    });

    const matBark = makeMat('mat_golem_bark', 'wood_natural', { color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark', aoBottom: 0.66 });
    const matHeartwood = makeMat('mat_golem_heartwood', 'organic_skin', { color: pal.heartwood, roughness: 0.66, metalness: 0.02, microKind: 'wood', aoBottom: 0.74 });
    const matMoss = makeMat('mat_golem_moss', 'cloth_accent', { color: pal.moss, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold', aoBottom: 0.68 });
    const matVine = makeMat('mat_golem_vine', 'secondary_trim', { color: pal.vine, roughness: 0.74, metalness: 0.03, microKind: 'bark', aoBottom: 0.64 });
    const matIron = makeMat('mat_golem_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matMushroom = makeMat('mat_golem_mushroom', 'primary_surface', { color: pal.mushroom, roughness: 0.48, metalness: 0.02 });
    const matRune = makeMat('mat_golem_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.30,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalChestRune = makeCanvasDecal('decal_chest_rune', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.42;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#241A13';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.55);
        ctx.lineTo(cx, cy + rad * 0.55);
        ctx.moveTo(cx - rad * 0.36, cy - rad * 0.18);
        ctx.lineTo(cx, cy - rad * 0.48);
        ctx.lineTo(cx + rad * 0.36, cy - rad * 0.18);
        ctx.moveTo(cx - rad * 0.30, cy + rad * 0.20);
        ctx.lineTo(cx, cy - rad * 0.08);
        ctx.lineTo(cx + rad * 0.30, cy + rad * 0.20);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const decalBrowRune = makeCanvasDecal('decal_brow_rune', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.38;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.07;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.82);
        ctx.lineTo(cx + rad * 0.62, cy);
        ctx.lineTo(cx, cy + rad * 0.82);
        ctx.lineTo(cx - rad * 0.62, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.20, metalness: 0.05,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.30 : 0.30,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.30,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_oak;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_golem_bark) matByName.mat_golem_bark.color.set(p.bark);
        if (matByName.mat_golem_heartwood) matByName.mat_golem_heartwood.color.set(p.heartwood);
        if (matByName.mat_golem_moss) matByName.mat_golem_moss.color.set(p.moss);
        if (matByName.mat_golem_vine) matByName.mat_golem_vine.color.set(p.vine);
        if (matByName.mat_golem_iron) matByName.mat_golem_iron.color.set(p.iron);
        if (matByName.mat_golem_mushroom) matByName.mat_golem_mushroom.color.set(p.mushroom);
        if (matByName.mat_golem_rune) {
            matByName.mat_golem_rune.color.set(r);
            setDayEmissive(matByName.mat_golem_rune, r, 0.30);
            setNightEmissive(matByName.mat_golem_rune, r, 1.45);
        }
        if (matByName.decal_chest_rune) {
            setDayEmissive(matByName.decal_chest_rune, r, 0.28);
            setNightEmissive(matByName.decal_chest_rune, r, 1.25);
        }
        if (matByName.decal_brow_rune) {
            setDayEmissive(matByName.decal_brow_rune, r, 0.30);
            setNightEmissive(matByName.decal_brow_rune, r, 1.30);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis & Rooted Waist ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.84 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.076 * S * 1.35);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matVine));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    // Front & rear hanging bark loin-plates
    for (const [idx, zSgn] of [1, -1].entries()) {
        const flapGeo = makeRoundedBox(0.14 * S * buildWidth, 0.14 * S, 0.032 * S, 0.010 * S, 2, 2.3, 0.82);
        const flap = makeMesh(idx === 0 ? 'waist_bark_flap_front' : 'waist_bark_flap_rear', flapGeo, matBark);
        flap.position.set(0, -0.025 * S, zSgn * (pelvisD * 0.48 + 0.008 * S));
        flap.rotation.x = zSgn * -0.08;
        trunk.hipsPivot.add(flap);
        flapGeo.dispose();
    }

    // ---- Sculpted Torso, Bark Armor & Vine Belt ----
    const torsoMesh = markNamedPart(makeMesh('golem_torso_core', torsoSpec.makeTorsoGeo(), matHeartwood));
    trunk.torsoPivot.add(torsoMesh);

    const barkShellGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, {
        clearance: 0.015 * S, thickness: 0.020 * S, openFrontDeg: 40, hemFlare: 0.022 * S, lapelFlare: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('golem_bark_shell', barkShellGeo, matBark)));
    barkShellGeo.dispose();

    const chestArmorGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.018 * S, openFrontDeg: 48
    });
    const chestArmor = markNamedPart(makeMesh('golem_chest_armor', chestArmorGeo, matBark));
    chestArmor.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestArmor);
    chestArmorGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('golem_vine_belt', beltGeo, matVine)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    const buckle = makeMesh('golem_belt_buckle', buckleGeo, matIron);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    // ---- Chest Energy Core (core_pivot) ----
    const coreSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), coreSurf[2] - 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] },
        idleMotion: { spinRpm: 8, spinAxis: 'z' }
    });
    const bezelGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rCore * 1.24, -0.016 * S], [L.rCore * 1.32, 0.0],
        [L.rCore * 1.18, 0.018 * S], [L.rCore * 0.88, 0.018 * S], [0, 0.004 * S]
    ], 16);
    const coreBezel = makeMesh('chest_core_bezel', bezelGeo, matIron);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    bezelGeo.dispose();

    const coreCrystalRaw = makeFaceted(makeLatheProfile([
        [0, -0.010 * S], [L.rCore * 0.86, 0.006 * S], [L.rCore * 0.68, 0.026 * S], [0, 0.032 * S]
    ], 8));
    const coreCrystalGeo = bakeConvexEdgeHighlight(coreCrystalRaw, 0.16);
    const coreCrystal = markNamedPart(makeMesh('chest_rune_crystal', coreCrystalGeo, matRune));
    coreCrystal.rotation.x = Math.PI * 0.5;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const corePlateGeo = makeLatheProfile([[0, -0.006 * S], [L.rCore * 0.78, -0.006 * S], [L.rCore * 0.78, 0.008 * S], [0, 0.008 * S]], 16);
    const corePlate = makeMesh('chest_rune_disc', corePlateGeo, matVine);
    corePlate.rotation.x = Math.PI * 0.5;
    corePlate.position.set(0, 0, 0.028 * S);
    corePivot.add(corePlate);
    corePlateGeo.dispose();
    mountSurfaceDecal('chest_rune_sigil', corePlate, decalChestRune, [L.rCore * 1.36, L.rCore * 1.36], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: corePlate
    });

    // ---- Hero Asymmetry #1: Diagonal Root Bandolier + Left Hip Acorn Totem ----
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.44, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.032 * S, strapWidth: 0.044 * S, strapThick: 0.016 * S, inBackMountSpace: false }
    );
    const bandolier = markNamedPart(makeMesh('vine_bandolier', bandolierGeo, matVine));
    trunk.torsoPivot.add(bandolier);
    bandolierGeo.dispose();

    // Hanging wooden acorn totem pouch on left hip
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.024 * S);
    const acornBodyGeo = makeLatheProfile([
        [0, -0.056 * S], [0.028 * S, -0.042 * S], [0.044 * S, -0.008 * S], [0.042 * S, 0.022 * S], [0, 0.026 * S]
    ], 12);
    const acornPouch = markNamedPart(makeMesh('hip_acorn_totem', acornBodyGeo, matHeartwood));
    acornPouch.position.set(pouchPos[0], pouchPos[1] - 0.03 * S, pouchPos[2]);
    acornPouch.rotation.z = 0.14;
    trunk.hipsPivot.add(acornPouch);
    acornBodyGeo.dispose();

    const acornCapGeo = makeLatheProfile([
        [0, 0.014 * S], [0.048 * S, 0.016 * S], [0.044 * S, 0.040 * S], [0.012 * S, 0.052 * S], [0, 0.054 * S]
    ], 12);
    const acornCap = makeMesh('hip_acorn_cap', acornCapGeo, matBark);
    acornPouch.add(acornCap);
    acornCapGeo.dispose();

    // ---- Back-3/4 Focal Anchor: Timber Backplate, Iron Straps, Sprout & Shelf Mushrooms ----
    const backSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.004 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S * buildWidth, 0.26 * S, 0.030 * S, -1.8, -0.8, { oval: 0.65 }), 0.10);
    const backPlate = markNamedPart(makeMesh('golem_back_timber', backPlateGeo, matBark));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), backSurf[2] - 0.010 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    for (const [idx, xSgn] of [-1, 1].entries()) {
        const strapGeo = makeRoundedBox(0.032 * S, 0.25 * S, 0.022 * S, 0.006 * S, 2, 2.5);
        const strap = makeMesh(`back_iron_strap_${idx === 0 ? 'r' : 'l'}`, strapGeo, matIron);
        strap.position.set(xSgn * 0.068 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 0.62), backSurf[2] - 0.024 * S);
        trunk.upperTorsoHost.add(strap);
        strapGeo.dispose();
    }

    const backCoreGeo = makeFaceted(makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.12, seed: 19 }));
    const backCore = makeMesh('back_rune_knot', backCoreGeo, matRune);
    backCore.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), backSurf[2] - 0.026 * S);
    trunk.upperTorsoHost.add(backCore);
    backCoreGeo.dispose();

    // Asymmetric back sprout branch + moss tuft + shelf mushroom on left upper back
    const backSproutGeo = makeTaperedTube([
        [0.08 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 0.78), backSurf[2] + 0.010 * S],
        [0.12 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 0.90), backSurf[2] - 0.045 * S],
        [0.16 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 1.04), backSurf[2] - 0.075 * S]
    ], [0.022 * S, 0.016 * S, 0.008 * S], 10, 8);
    trunk.upperTorsoHost.add(makeMesh('back_sprout_branch', backSproutGeo, matVine));
    backSproutGeo.dispose();

    const backMossGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.0, seed: 7 });
    const backMoss = makeMesh('back_moss_tuft', backMossGeo, matMoss);
    backMoss.position.set(0.15 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 1.02), backSurf[2] - 0.070 * S);
    trunk.upperTorsoHost.add(backMoss);
    backMossGeo.dispose();

    const shelfGeo = makeLatheProfile([[0, 0], [0.046 * S, 0.005 * S], [0.040 * S, 0.020 * S], [0, 0.024 * S]], 12, [1.1, 1.0, 0.85]);
    const backShelf = makeMesh('back_shelf_mushroom', shelfGeo, matMushroom);
    backShelf.position.set(-0.085 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 0.74), backSurf[2] - 0.022 * S);
    backShelf.rotation.set(-0.22, 0.25, 0.18);
    trunk.upperTorsoHost.add(backShelf);
    shelfGeo.dispose();

    // ---- Neck Bridge, Collar & Carved Head ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.92, L.rNeck * 1.08, 0.12 * S, 12), matHeartwood);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [L.rNeck * 1.05, 0], [L.rNeck * 1.62, 0.012 * S], [L.rNeck * 1.56, 0.044 * S], [L.rNeck * 1.10, 0.048 * S]
    ], 14);
    const neckCollar = makeMesh('neck_moss_collar', collarGeo, matMoss);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.020 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('golem_head', makeVinylHead(L.headH, 20), matHeartwood));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Sculpted bark cheek & brow plates framing the vinyl face
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 72, -6, 0.002 * S);
        const cheekGeo = makeRoundedBox(0.054 * S, 0.14 * S, 0.13 * S, 0.016 * S, 2, 2.3, 0.88);
        const cheekPlate = makeMesh(`head_bark_cheek_${side}`, cheekGeo, matBark);
        cheekPlate.position.set(cheekPt[0], L.headH * 0.46 + cheekPt[1], cheekPt[2]);
        cheekPlate.rotation.set(0.06, sgn * 0.24, -sgn * 0.14);
        trunk.headPivot.add(cheekPlate);
        cheekGeo.dispose();
    }

    const browGeo = makeRoundedBox(L.headRx * 1.55, 0.048 * S, 0.064 * S, 0.014 * S, 2, 2.25);
    const browPt = evalVinylHeadPoint(L.headH, 0, 24, -0.006 * S);
    const browRidge = makeMesh('head_bark_brow', browGeo, matBark);
    browRidge.position.set(0, L.headH * 0.46 + browPt[1], browPt[2]);
    browRidge.rotation.x = 0.16;
    trunk.headPivot.add(browRidge);
    browGeo.dispose();

    // Glowing rune eyes + 6-channel facial morphs
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: runeHex, scleraColor: '#221C18',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false,
            showEyelid: true, eyelidColor: pal.bark, skinMat: matBark
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -L.rEye * 0.22
        });
    }

    mountSurfaceDecal('head_brow_rune', headMesh, decalBrowRune, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.095 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.headPivot
    });

    buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matHeartwood, nose: matBark, lip: matVine },
        { headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line' }
    );

    // ---- Headgear Variants (Structure Knob) ----
    if (headgearStyle === 'branch_antlers') {
        const crownCapGeo = makeHairCap(L.headH, { crownExpand: 1.07, sideExpand: 1.05, backExpand: 1.08, frontCutRatio: 0.30, backCutRatio: -0.35 });
        const crownCap = markNamedPart(makeMesh('golem_moss_scalp', crownCapGeo, matMoss));
        crownCap.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crownCap);
        crownCapGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const asym = side === 'l' ? 1.12 : 0.92;
            const rootPt = evalVinylHeadPoint(L.headH, sgn * 48, 56, -0.018 * S);
            const yBase = L.headH * 0.46 + rootPt[1];
            const mainGeo = makeTaperedTube([
                [rootPt[0], yBase, rootPt[2]],
                [rootPt[0] + sgn * 0.065 * S * asym, yBase + 0.085 * S * asym, rootPt[2] - 0.015 * S],
                [rootPt[0] + sgn * 0.105 * S * asym, yBase + 0.175 * S * asym, rootPt[2] + 0.010 * S]
            ], [0.026 * S, 0.018 * S, 0.009 * S], 10, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`antler_main_${side}`, mainGeo, matBark)));
            mainGeo.dispose();

            const forkGeo = makeTaperedTube([
                [rootPt[0] + sgn * 0.058 * S * asym, yBase + 0.072 * S * asym, rootPt[2] - 0.012 * S],
                [rootPt[0] + sgn * 0.125 * S * asym, yBase + 0.115 * S * asym, rootPt[2] - 0.045 * S]
            ], [0.016 * S, 0.007 * S], 8, 7);
            trunk.headPivot.add(makeMesh(`antler_fork_${side}`, forkGeo, matVine));
            forkGeo.dispose();

            const leafGeo = makeSmoothBlob(0.044 * S * asym, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.0, seed: side === 'l' ? 11 : 23 });
            const leafClump = makeMesh(`antler_leaf_${side}`, leafGeo, matMoss);
            leafClump.position.set(rootPt[0] + sgn * 0.100 * S * asym, yBase + 0.170 * S * asym, rootPt[2] + 0.008 * S);
            trunk.headPivot.add(leafClump);
            leafGeo.dispose();
        }
    } else if (headgearStyle === 'moss_crown') {
        const mossCapGeo = makeHairCap(L.headH, { crownExpand: 1.12, sideExpand: 1.09, backExpand: 1.12, frontCutRatio: 0.26, backCutRatio: -0.40 });
        const mossCap = markNamedPart(makeMesh('golem_moss_dome', mossCapGeo, matMoss));
        mossCap.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mossCap);
        mossCapGeo.dispose();

        const sproutPt = evalVinylHeadPoint(L.headH, 16, 82, -0.012 * S);
        const sproutGeo = makeTaperedTube([
            [sproutPt[0], L.headH * 0.46 + sproutPt[1], sproutPt[2]],
            [sproutPt[0] + 0.025 * S, L.headH * 0.46 + sproutPt[1] + 0.075 * S, sproutPt[2] - 0.010 * S],
            [sproutPt[0] + 0.068 * S, L.headH * 0.46 + sproutPt[1] + 0.095 * S, sproutPt[2] + 0.012 * S]
        ], [0.015 * S, 0.010 * S, 0.005 * S], 10, 7);
        trunk.headPivot.add(makeMesh('crown_sprout_stem', sproutGeo, matVine));
        sproutGeo.dispose();

        const mushPlacements = [
            { az: 52, el: 58, r: 0.044 * S },
            { az: -44, el: 64, r: 0.036 * S },
            { az: 145, el: 52, r: 0.040 * S }
        ];
        for (const [mIdx, mp] of mushPlacements.entries()) {
            const pt = evalVinylHeadPoint(L.headH, mp.az, mp.el, 0.012 * S);
            const capGeo = makeLatheProfile([[0, 0], [mp.r, 0.006 * S], [mp.r * 0.85, mp.r * 0.55], [0, mp.r * 0.65]], 12);
            const cap = makeMesh(`crown_mushroom_${mIdx}`, capGeo, matMushroom);
            cap.position.set(pt[0], L.headH * 0.46 + pt[1], pt[2]);
            cap.rotation.set((rand() - 0.5) * 0.25, 0, (mp.az > 0 ? -0.35 : 0.35));
            trunk.headPivot.add(cap);
            capGeo.dispose();
        }
    } else {
        const helmGeo = makeHelmetShell(L.headH, {
            style: 'open_face', expand: 1.07, crownExpand: 1.10, backExpand: 1.10,
            wallThick: 0.020 * S, faceOpenHalfWDeg: 60, faceTopElevDeg: 26, browPeak: 0.022 * S
        });
        const barkHelm = markNamedPart(makeMesh('golem_bark_helm', helmGeo, matBark));
        barkHelm.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(barkHelm);
        helmGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const elev = 48 + i * 24;
            const pt = evalVinylHeadPoint(L.headH, i === 2 ? 180 : 0, i === 2 ? 68 : elev, 0.020 * S);
            const finGeo = makeRoundedBox(0.030 * S, 0.068 * S, 0.082 * S, 0.008 * S, 2, 2.3, 0.72);
            const fin = makeMesh(`bark_crest_fin_${i}`, finGeo, matVine);
            fin.position.set(pt[0], L.headH * 0.46 + pt[1], pt[2]);
            fin.rotation.x = i === 2 ? -0.45 : 0.30 - i * 0.28;
            trunk.headPivot.add(fin);
            finGeo.dispose();
        }
    }

    // ---- Arms, Bark Gauntlets, Pauldrons & Mitten Hands ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matHeartwood, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.050 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.78,
            clearance: 0.013 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_bark_vambrace_${side}`, upperCuffGeo, matBark));
        upperCuffGeo.dispose();

        const gauntletGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88,
            clearance: 0.015 * S, flareTop: 0.016 * S, flareBot: 0.010 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, gauntletGeo, matBark)));
        gauntletGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.36, yEndFrac: 0.56,
            clearance: 0.022 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_iron_band_${side}`, bandGeo, matIron));
        bandGeo.dispose();

        const studGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const wristStud = makeMesh(`gauntlet_rune_stud_${side}`, studGeo, matRune);
        wristStud.position.set(sgn * 0.068 * S, -L.lowerArmLen * 0.46, 0);
        arm.lowerAttachFrame.add(wristStud);
        studGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matHeartwood, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S),
                0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.14 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.15 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.028 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBark));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.84, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.4);
            const trimMesh = makeMesh(`pauldron_iron_rim_${side}`, trimGeo, matIron);
            trimMesh.position.set(sgn * (pW * 0.38), 0.032 * S, 0);
            trimMesh.rotation.z = -sgn * 0.40;
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const topGeo = makeCurvedPatch(pW * 0.78, pH * 0.76, 0.022 * S, 2.4 / Math.max(0.05, pW), 1.2 / Math.max(0.05, pH), { oval: 0.74 });
                const topMesh = makeMesh(`pauldron_moss_cap_${side}`, topGeo, matMoss);
                topMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
                topMesh.position.set(sgn * (pW * 0.28), 0.052 * S, 0);
                pPivot.add(topMesh);
                topGeo.dispose();

                if (side === 'l') {
                    const twigGeo = makeTaperedTube([
                        [0.03 * S, 0.040 * S, 0],
                        [0.08 * S, 0.115 * S, -0.02 * S],
                        [0.12 * S, 0.165 * S, 0.01 * S]
                    ], [0.020 * S, 0.013 * S, 0.006 * S], 8, 7);
                    pPivot.add(makeMesh('pauldron_l_sprout', twigGeo, matVine));
                    twigGeo.dispose();
                } else {
                    const shroomGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.005 * S], [0.032 * S, 0.018 * S], [0, 0.022 * S]], 10);
                    const shroom = makeMesh('pauldron_r_mushroom', shroomGeo, matMushroom);
                    shroom.position.set(-0.055 * S, 0.062 * S, 0.012 * S);
                    shroom.rotation.z = 0.28;
                    pPivot.add(shroom);
                    shroomGeo.dispose();
                }
            }
        }
    }

    // ---- Legs, Knee Bark Plates & Heavy Timber Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matVine, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.076 * S, rJoint: 0.064 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const heavyUpperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-34, 34], y: [-18, 18], z: [-18, 18] } };
        registerJoint(leg.upperBone, heavyUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.10 * S, 0.024 * S, 2.2, 1.4, { oval: 0.72 }), 0.10);
        const kneeGuard = makeMesh(`knee_bark_guard_${side}`, kneeGeo, matBark);
        kneeGuard.position.set(0, -0.015 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const shinCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.36, yEndFrac: 0.80,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_bark_greave_${side}`, shinCuffGeo, matBark));
        shinCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matBark, sole: matVine, hardware: matIron }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // ---- Mandatory & Role-Specific Sockets ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    // ---- Analytical Physics Colliders ----
    addAutoCollider(animGroup, { name: 'col_golem_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(headMesh, { name: 'col_golem_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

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
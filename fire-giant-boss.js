// Asset: fire_giant_boss | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: #1 humanoid_character | Rig: biped_humanoid | Role: orc_monster

export const meta = {
    id: 'fire_giant_boss',
    name: 'Fire Giant Boss',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_enemy', 'equippable_sockets', 'facial_morphs', 'articulated_jaw'],
    sceneTags: ['character', 'boss', 'giant', 'fire', 'demon', 'orc', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magma_lord', options: ['magma_lord', 'obsidian_titan', 'ashen_warlord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.36, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'crowned_horns', options: ['crowned_horns', 'war_helm', 'bare_mohawk'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Lord', values: { colorway: 'magma_lord', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'crowned_horns', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cinder Brute', values: { colorway: 'ashen_warlord', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'bare_mohawk', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Volcanic Juggernaut', values: { colorway: 'obsidian_titan', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'war_helm', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Inferno Awakening', values: { colorway: 'obsidian_titan', accentColor: '#FF5A1F', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'crowned_horns', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ironclad Warlord', values: { colorway: 'magma_lord', accentColor: '#FFB732', buildWidth: 1.15, pauldronsTier: 2, headgearStyle: 'war_helm', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_great_cleaver', 'obsidian_boss_shield', 'molten_brazier_pillar', 'lava_fissure_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead,
        evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magma_lord', 'obsidian_titan', 'ashen_warlord'], 'magma_lord');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 3);
    const headgearStyle = pick(options.headgearStyle, ['crowned_horns', 'war_helm', 'bare_mohawk'], 'crowned_horns');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        magma_lord: { skin: '#4A3836', iron: '#3A414A', stone: '#525964', leather: '#4D3222', cloth: '#9E2B2B', brass: '#D4A24C', horn: '#D9C8A9', hair: '#B83A1B', magma: '#FF6A1A' },
        obsidian_titan: { skin: '#333640', iron: '#2A2F38', stone: '#404552', leather: '#3B2820', cloth: '#6E2438', brass: '#C48F45', horn: '#C9BFA8', hair: '#D94B18', magma: '#FF451A' },
        ashen_warlord: { skin: '#665A56', iron: '#484E57', stone: '#686E78', leather: '#5A3A22', cloth: '#B5482A', brass: '#E0B254', horn: '#E2D6BE', hair: '#2D2726', magma: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.magma_lord;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        S, buildWidth, pauldronsTier,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.45 * S, torsoW: 0.36 * S * buildWidth, torsoD: 0.27 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.19 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.215 * S * buildWidth,
        upperArmLen: 0.23 * S, lowerArmLen: 0.22 * S,
        hipSpreadX: 0.105 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.048 * S
    });

    const matSkin = makeMat('mat_giant_skin', 'organic_skin', { color: pal.skin, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle', aoBottom: 0.68 });
    const matIron = makeMat('mat_giant_iron', 'primary_surface', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matStone = makeMat('mat_giant_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matLeather = makeMat('mat_giant_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_giant_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_giant_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.30 });
    const matHorn = makeMat('mat_giant_horn', 'secondary_trim', { color: pal.horn, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone' });
    const matHair = makeMat('mat_giant_hair', 'cloth_accent', { color: pal.hair, roughness: 0.54, metalness: 0.04, aoBottom: 0.72 });
    const matMagma = makeMat('mat_giant_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.14, metalness: 0.08,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.35,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('mat_giant_furnace_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.12);
        ctx.lineTo(w * 0.84, h * 0.48);
        ctx.lineTo(w * 0.5, h * 0.88);
        ctx.lineTo(w * 0.16, h * 0.48);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = magmaHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.26);
        ctx.lineTo(w * 0.66, h * 0.52);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.34, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF0C2';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.34);
        ctx.lineTo(w * 0.5, h * 0.68);
        ctx.moveTo(w * 0.38, h * 0.52);
        ctx.lineTo(w * 0.62, h * 0.52);
        ctx.stroke();
    }, { size: 256, roughness: 0.32, metalness: 0.35, emissive: magmaHex, emissiveIntensity: nightMode ? 0.95 : 0.2, dayEmissive: magmaHex, dayEmissiveIntensity: 0.2, nightEmissive: magmaHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magma_lord;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_giant_skin) matByName.mat_giant_skin.color.set(p.skin);
        if (matByName.mat_giant_iron) matByName.mat_giant_iron.color.set(p.iron);
        if (matByName.mat_giant_stone) matByName.mat_giant_stone.color.set(p.stone);
        if (matByName.mat_giant_leather) matByName.mat_giant_leather.color.set(p.leather);
        if (matByName.mat_giant_cloth) matByName.mat_giant_cloth.color.set(p.cloth);
        if (matByName.mat_giant_brass) matByName.mat_giant_brass.color.set(p.brass);
        if (matByName.mat_giant_horn) matByName.mat_giant_horn.color.set(p.horn);
        if (matByName.mat_giant_hair) matByName.mat_giant_hair.color.set(p.hair);
        if (matByName.mat_giant_magma) {
            matByName.mat_giant_magma.color.set(mHex);
            setDayEmissive(matByName.mat_giant_magma, mHex, 0.35);
            setNightEmissive(matByName.mat_giant_magma, mHex, 1.55);
        }
        if (matByName.mat_giant_furnace_crest) {
            setDayEmissive(matByName.mat_giant_furnace_crest, mHex, 0.20);
            setNightEmissive(matByName.mat_giant_furnace_crest, mHex, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.14, hipFlare: 0.10 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.080 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.24 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.16 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('giant_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.022 * S });
    const cuirassMesh = markNamedPart(makeMesh('giant_cuirass', cuirassGeo, matIron));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const ribBandGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.25, L.torsoH * 0.39, { isTrimBand: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('giant_rib_band', ribBandGeo, matBrass)));
    ribBandGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('giant_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    // Chest Magma Furnace Core & Bezel
    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, 0, 0.008 * S);
    const coreBezelGeo = makeLatheProfile([
        [0, -0.014 * S], [0.068 * S, -0.014 * S], [0.074 * S, 0.004 * S],
        [0.056 * S, 0.018 * S], [0.042 * S, 0.016 * S], [0, 0.004 * S]
    ], 16);
    const coreBezel = markNamedPart(makeMesh('chest_core_bezel', coreBezelGeo, matBrass));
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]);
    trunk.upperTorsoHost.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2] + 0.012 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const rCore = 0.042 * S;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)), 0.16);
    const coreCrystal = markNamedPart(makeMesh('chest_magma_core', coreGeo, matMagma, false));
    coreCrystal.scale.set(1.0, 1.18, 0.58);
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    const rBolt = 0.010 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const bolt = makeMesh(`core_bolt_${i}`, new THREE.CylinderGeometry(rBolt, rBolt * 1.1, 0.016 * S, 6), matIron, false);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(corePos[0] + Math.cos(ang) * 0.058 * S, trunk.toUpperTorsoY(corePos[1]) + Math.sin(ang) * 0.058 * S, corePos[2] + 0.010 * S);
        trunk.upperTorsoHost.add(bolt);
    }

    // Hero Asymmetry #1: Diagonal War Bandolier & Left-Hip Ember Flask Pouch
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.92, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.18, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.018 * S, strapWidth: 0.046 * S, strapThick: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('war_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const hipPouchGeo = makeRoundedBox(0.088 * S, 0.115 * S, 0.076 * S, 0.018 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_war_pouch_l', hipPouchGeo, matLeather));
    hipPouch.position.set(pelvisW * 0.5 + 0.018 * S, 0.04 * S, 0.02 * S);
    hipPouch.rotation.z = -0.14;
    trunk.hipsPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.032 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.4), matBrass, false);
    pouchClasp.position.set(pelvisW * 0.5 + 0.054 * S, 0.045 * S, 0.02 * S);
    trunk.hipsPivot.add(pouchClasp);

    // Horned Belt Buckle & Armored Loincloth / Hip Tassets
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.005 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.088 * S, 0.028 * S, 0.012 * S, 2, 2.5), 0.12);
    const buckleFrame = markNamedPart(makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass));
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.046 * S, 0.042 * S, 0.018 * S, 0.008 * S, 2, 2.5), matMagma, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);

    const frontTassetGeo = makeCurvedPatch(0.17 * S, 0.24 * S, 0.020 * S, 1.8 / (0.17 * S), 0.5 / (0.24 * S), { oval: 0.35 });
    const frontTasset = markNamedPart(makeMesh('front_war_tasset', frontTassetGeo, matCloth));
    frontTasset.position.set(0, -0.075 * S, pelvisD * 0.5 + 0.016 * S);
    frontTasset.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTasset);
    frontTassetGeo.dispose();

    const frontTrim = makeMesh('front_tasset_plate', makeRoundedBox(0.11 * S, 0.055 * S, 0.018 * S, 0.008 * S, 2, 2.4), matIron);
    frontTrim.position.set(0, -0.135 * S, pelvisD * 0.5 + 0.032 * S);
    frontTrim.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTrim);

    const rearTassetGeo = makeCurvedPatch(0.20 * S, 0.25 * S, 0.020 * S, -1.6 / (0.20 * S), -0.4 / (0.25 * S), { oval: 0.35 });
    const rearTasset = markNamedPart(makeMesh('rear_war_tasset', rearTassetGeo, matCloth));
    rearTasset.position.set(0, -0.080 * S, -(pelvisD * 0.5 + 0.016 * S));
    rearTasset.rotation.x = 0.12;
    trunk.hipsPivot.add(rearTasset);
    rearTassetGeo.dispose();

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const hipPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.14 * S, 0.17 * S, 0.020 * S, 2.2 / (0.14 * S), 0.8 / (0.17 * S), { oval: 0.55 }), 0.10);
        const hipPlate = makeMesh(`hip_tasset_${sideTag}`, hipPlateGeo, matIron);
        hipPlate.rotation.y = sgn * Math.PI * 0.5;
        hipPlate.rotation.z = -sgn * 0.16;
        hipPlate.position.set(sgn * (pelvisW * 0.5 + 0.012 * S), -0.035 * S, -0.01 * S);
        trunk.hipsPivot.add(hipPlate);
        hipPlateGeo.dispose();
    }

    // Dedicated Back-View Focal Anchor: Dorsal Magma Furnace Pack
    const backAnchorZ = -L.torsoD * 0.48;
    const furnaceY = trunk.toUpperTorsoY(L.torsoH * 0.60);
    const furnaceBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, 0.15 * S, 0.026 * S, 2, 2.35, 0.92), 0.12);
    const furnaceBox = markNamedPart(makeMesh('back_magma_furnace', furnaceBoxGeo, matIron));
    furnaceBox.position.set(0, furnaceY, backAnchorZ - 0.045 * S);
    trunk.upperTorsoHost.add(furnaceBox);
    furnaceBoxGeo.dispose();

    const ventPanelGeo = makeRecessedPanel(0.18 * S, 0.15 * S, 0.036 * S, 0.024 * S, 0.020 * S, 0.008 * S, { face: '-z' });
    const ventPanel = makeMesh('furnace_vent_frame', ventPanelGeo, matBrass);
    ventPanel.position.set(0, furnaceY - 0.01 * S, backAnchorZ - 0.124 * S);
    trunk.upperTorsoHost.add(ventPanel);
    ventPanelGeo.dispose();

    const ventCore = makeMesh('furnace_ember_core', makeRoundedBox(0.125 * S, 0.098 * S, 0.016 * S, 0.006 * S, 2, 2.4), matMagma, false);
    ventCore.position.set(0, furnaceY - 0.01 * S, backAnchorZ - 0.122 * S);
    trunk.upperTorsoHost.add(ventCore);

    mountSurfaceDecal('furnace_rune_decal', furnaceBox, decalCrestMat, [0.11 * S, 0.11 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.055 * S], parent: trunk.upperTorsoHost
    });

    const rStack = 0.036 * S;
    const stackGeo = makeLatheProfile([
        [0, 0], [rStack * 1.15, 0], [rStack * 0.92, 0.08 * S],
        [rStack * 1.24, 0.16 * S], [rStack * 0.85, 0.175 * S], [0, 0.14 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const stack = markNamedPart(makeMesh(`furnace_stack_${sideTag}`, stackGeo, matStone));
        stack.position.set(sgn * 0.088 * S, furnaceY + 0.105 * S, backAnchorZ - 0.045 * S);
        stack.rotation.z = -sgn * 0.22;
        stack.rotation.x = -0.14;
        trunk.upperTorsoHost.add(stack);

        const emberCap = makeMesh(`stack_ember_${sideTag}`, new THREE.CylinderGeometry(rStack * 0.72, rStack * 0.56, 0.022 * S, 10), matMagma, false);
        emberCap.position.set(0, 0.162 * S, 0);
        stack.add(emberCap);
    }
    stackGeo.dispose();

    // Neck Bridge & Spiked Gorget Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.062 * S, 0.070 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.128 * S, 0.022 * S],
        [0.105 * S, 0.048 * S], [0.072 * S, 0.044 * S], [0, 0.015 * S]
    ], 16);
    const gorget = markNamedPart(makeMesh('neck_gorget', gorgetGeo, matIron));
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    // Head, Eyes, Feral Jaw & Facial Morphs
    const headMesh = markNamedPart(makeMesh('giant_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: magmaHex, scleraColor: '#231A18', pupilShape: 'slit',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.008 * S);
        const browGeo = makeRoundedBox(0.078 * S, 0.024 * S, 0.030 * S, 0.008 * S, 2, 2.3);
        const brow = makeMesh(`brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matStone);
        brow.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        brow.rotation.set(0.10, sgn * 0.34, -sgn * 0.26);
        trunk.headPivot.add(brow);
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, teeth: matHorn, nose: matSkin, lip: matSkin
    }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'tusked_jaw', accentColor: magmaHex
    });

    // Fiery Chin Beard mounted on articulated jawPivot
    const jawHost = faceRes?.jawPivot ?? trunk.headPivot;
    const beardGeo = makeBeveledExtrude([
        [-0.068 * S, 0.02 * S], [0.068 * S, 0.02 * S],
        [0.052 * S, -0.055 * S], [0, -0.105 * S], [-0.052 * S, -0.055 * S]
    ], 0.036 * S, 0.010 * S, { cornerRadius: 0.012 * S });
    const beardMesh = markNamedPart(makeMesh('giant_flame_beard', beardGeo, matHair));
    beardMesh.position.set(0, faceRes?.jawPivot ? -0.042 * S : 0.055 * S, faceRes?.jawPivot ? 0.095 * S : 0.165 * S);
    beardMesh.rotation.x = -0.18;
    jawHost.add(beardMesh);
    beardGeo.dispose();

    const beardClasp = makeMesh('beard_bronze_ring', new THREE.CylinderGeometry(0.022 * S, 0.020 * S, 0.024 * S, 8), matBrass, false);
    beardClasp.position.set(0, -0.072 * S, 0.004 * S);
    beardMesh.add(beardClasp);

    // Headgear Styles (Structure Knob: crowned_horns | war_helm | bare_mohawk)
    const addSideHorn = (sgn, lenScale, chippedRight) => {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const basePt = evalVinylHeadPoint(L.headH, sgn * 54, 44, -0.016 * S);
        const hLen = (chippedRight && sgn < 0 ? 0.68 : 1.0) * lenScale;
        const pts = [
            [basePt[0], L.headH * 0.46 + basePt[1], basePt[2]],
            [basePt[0] + sgn * 0.085 * S * hLen, L.headH * 0.46 + basePt[1] + 0.055 * S * hLen, basePt[2] + 0.025 * S * hLen],
            [basePt[0] + sgn * 0.135 * S * hLen, L.headH * 0.46 + basePt[1] + 0.155 * S * hLen, basePt[2] + 0.075 * S * hLen],
            [basePt[0] + sgn * 0.115 * S * hLen, L.headH * 0.46 + basePt[1] + 0.245 * S * hLen, basePt[2] + 0.115 * S * hLen]
        ];
        const radii = [0.036 * S, 0.028 * S, 0.017 * S, chippedRight && sgn < 0 ? 0.013 * S : 0.005 * S];
        const hornGeo = makeTaperedTube(pts, radii, 14, 10, { capEnds: true });
        trunk.headPivot.add(markNamedPart(makeMesh(`giant_horn_${sideTag}`, hornGeo, matHorn)));
        hornGeo.dispose();

        const band = makeMesh(`horn_ring_${sideTag}`, new THREE.CylinderGeometry(0.032 * S, 0.034 * S, 0.026 * S, 10), matBrass, false);
        band.position.set(pts[1][0], pts[1][1], pts[1][2]);
        band.rotation.z = -sgn * 0.62;
        trunk.headPivot.add(band);
    };

    if (headgearStyle === 'crowned_horns') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const crownBandGeo = makeLatheProfile([
            [0.195 * S, 0], [0.224 * S, 0], [0.232 * S, 0.044 * S],
            [0.205 * S, 0.048 * S], [0.195 * S, 0.010 * S], [0.195 * S, 0]
        ], 20);
        const crownBand = markNamedPart(makeMesh('iron_crown_band', crownBandGeo, matIron));
        crownBand.position.set(0, L.headH * 0.72, 0);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const rSpike = 0.018 * S;
        const spikeGeo = makeLatheProfile([[0, 0], [rSpike, 0], [rSpike * 0.6, 0.055 * S], [0, 0.095 * S]], 6);
        for (let i = 0; i < 5; i++) {
            const ang = (i - 2) * 0.42;
            const spike = makeMesh(`crown_spike_${i}`, spikeGeo, i === 2 ? matBrass : matIron);
            spike.position.set(Math.sin(ang) * 0.215 * S, L.headH * 0.78, Math.cos(ang) * 0.205 * S);
            spike.rotation.x = 0.14;
            spike.scale.set(1, i === 2 ? 1.35 : 0.95, 1);
            trunk.headPivot.add(spike);
        }
        spikeGeo.dispose();

        const crownGem = makeMesh('crown_ember_gem', makeRoundedBox(0.036 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.4), matMagma, false);
        crownGem.position.set(0, L.headH * 0.76, 0.228 * S);
        trunk.headPivot.add(crownGem);

        addSideHorn(1, 1.0, true);
        addSideHorn(-1, 1.0, true);
    } else if (headgearStyle === 'war_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', faceOpenHalfWDeg: 52, faceTopElevDeg: 22, faceBotElevDeg: -26,
            chinGuard: false, crownRidge: 0.024 * S, browOverhang: 0.020 * S, wallThick: 0.020 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('volcanic_war_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('war_helm_visor', visorGeo, matMagma, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        addSideHorn(1, 0.88, false);
        addSideHorn(-1, 0.88, false);
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        addSideHorn(1, 0.65, true);
        addSideHorn(-1, 0.65, true);
    }

    // Arms, Bracers, Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepWrap = makeMesh(`bicep_wrap_${side}`, makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.66, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        }), matLeather);
        arm.upperAttachFrame.add(bicepWrap);

        const bracer = markNamedPart(makeMesh(`gauntlet_${side}`, makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        }), matIron));
        arm.lowerAttachFrame.add(bracer);

        const rSpk = 0.015 * S;
        const elbowSpike = makeMesh(`bracer_spike_${side}`, new THREE.ConeGeometry(rSpk, 0.055 * S, 6), matBrass);
        elbowSpike.position.set(sgn * 0.064 * S, -L.lowerArmLen * 0.36, -0.02 * S);
        elbowSpike.rotation.z = -sgn * Math.PI * 0.45;
        arm.lowerAttachFrame.add(elbowSpike);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeCurvedPatch(0.115 * S, 0.110 * S, 0.018 * S, 2.5 / (0.115 * S), 1.4 / (0.110 * S), { oval: 0.75 });
            const cap = makeMesh(`shoulder_guard_${side}`, capGeo, matLeather);
            cap.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.35);
            cap.position.set(sgn * 0.025 * S, -0.025 * S, 0);
            arm.upperAttachFrame.add(cap);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.040 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.145 * S * (0.86 + pauldronsTier * 0.10);
            const pH = 0.165 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.6 / pW, 1.3 / pH, { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.35), 0.028 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeRoundedBox(pW * 0.92, 0.020 * S, pH * 0.86, 0.008 * S, 2, 2.4);
            const rim = makeMesh(`pauldron_rim_${side}`, rimGeo, matBrass, false);
            rim.position.set(sgn * (pW * 0.42), -0.006 * S, 0);
            rim.rotation.z = -sgn * 0.40;
            pPivot.add(rim);
            rimGeo.dispose();

            if (pauldronsTier >= 3) {
                const tier2Geo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.78, pH * 0.78, 0.022 * S, 2.4 / (pW * 0.78), 1.3 / (pH * 0.78), { oval: 0.65 }), 0.12);
                const tier2 = makeMesh(`pauldron_crest_${side}`, tier2Geo, matStone);
                tier2.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.32);
                tier2.position.set(sgn * (pW * 0.28), 0.056 * S, 0);
                pPivot.add(tier2);
                tier2Geo.dispose();

                const pHornGeo = makeTaperedTube([
                    [sgn * (pW * 0.32), 0.048 * S, 0],
                    [sgn * (pW * 0.62), 0.115 * S, 0.015 * S],
                    [sgn * (pW * 0.76), 0.185 * S, 0.032 * S]
                ], [0.024 * S, 0.016 * S, 0.005 * S], 10, 8, { capEnds: true });
                pPivot.add(makeMesh(`pauldron_horn_${side}`, pHornGeo, matHorn));
                pHornGeo.dispose();

                const ventGlow = makeMesh(`pauldron_ember_${side}`, makeRoundedBox(0.052 * S, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.4), matMagma, false);
                ventGlow.position.set(sgn * (pW * 0.36), 0.046 * S, 0.056 * S);
                ventGlow.rotation.z = -sgn * 0.38;
                pPivot.add(ventGlow);
            }
        }
    }

    // Legs, Knee Guards & Heavy Volcanic Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.078 * S, rJoint: 0.064 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-34, 34], y: [-24, 24], z: [-22, 22] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.095 * S, 0.095 * S, 0.020 * S, 2.8 / (0.095 * S), 1.8 / (0.095 * S), { oval: 0.65 }), 0.12);
        const knee = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        knee.position.set(0, -0.022 * S, 0.068 * S);
        leg.lowerAttachFrame.add(knee);
        kneeGeo.dispose();

        const kneeBoss = makeMesh(`knee_rivet_${side}`, new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.016 * S, 6), matBrass, false);
        kneeBoss.rotation.x = Math.PI * 0.5;
        kneeBoss.position.set(0, -0.022 * S, 0.080 * S);
        leg.lowerAttachFrame.add(kneeBoss);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matIron, sole: matStone, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard & Role-Specific Sockets + Analytical Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.58], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', jawHost, [0, faceRes?.jawPivot ? -0.008 * S : 0.085 * S, faceRes?.jawPivot ? 0.115 * S : 0.195 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.03 * S, 0.02 * S, -0.05 * S], [0, Math.PI * 0.5, 0.35], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_giant_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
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
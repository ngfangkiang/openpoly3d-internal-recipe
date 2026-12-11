// Asset: fire_giant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Volcanic vinyl-chibi Fire Giant boss with furnace chest core, asymmetric basalt horns, and tiered forged pauldrons.
// Rig: biped_humanoid (lite_11 / standard_15) + jaw_pivot + core_pivot + pauldron_l/r_pivot + skinned back tabard.

export const meta = {
    id: 'fire_giant',
    name: 'Fire Giant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'boss_enemy'],
    sceneTags: ['character', 'giant', 'fire', 'volcanic', 'boss', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magma_forge', options: ['magma_forge', 'obsidian_ash', 'solar_inferno'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_crown', options: ['horned_crown', 'forge_helm', 'bare_flame'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Forge', values: { colorway: 'magma_forge', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'horned_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ashen Brute', values: { colorway: 'obsidian_ash', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'bare_flame', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Titan Warlord', values: { colorway: 'magma_forge', accentColor: '#FF5722', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'forge_helm', nightMode: false, scale: 1.3 } },
        night_or_state: { label: 'Cinder Night', values: { colorway: 'obsidian_ash', accentColor: '#FF6D00', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'horned_crown', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Solar Champion', values: { colorway: 'solar_inferno', accentColor: '#FFD600', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'forge_helm', nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['volcanic_greatsword', 'magma_warhammer', 'obsidian_forge_anvil', 'volcanic_citadel_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeRecessedPanel, bakeConvexEdgeHighlight, makeVinylHead,
        evalVinylHeadPoint, makeHelmetShell, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magma_forge', 'obsidian_ash', 'solar_inferno'], 'magma_forge');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_crown', 'forge_helm', 'bare_flame'], 'horned_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        magma_forge: {
            skin: '#5B3A35', iron: '#3A414A', brass: '#D4A24C', leather: '#4D3225',
            cloth: '#9E2A2B', basalt: '#2E3238', hair: '#C84B24', ember: '#FF6D00'
        },
        obsidian_ash: {
            skin: '#433F45', iron: '#2C313A', brass: '#B68D52', leather: '#3B2D28',
            cloth: '#632830', basalt: '#23262C', hair: '#B83B28', ember: '#FF9E2C'
        },
        solar_inferno: {
            skin: '#7A4232', iron: '#483D38', brass: '#E8B84B', leather: '#5E3822',
            cloth: '#C93B4B', basalt: '#352D2C', hair: '#E66824', ember: '#FFD600'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.magma_forge;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.255 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        rNeck: 0.062 * S,
        rCore: 0.044 * S,
        rEye: 0.062 * 0.42 * S
    });

    const matSkin = makeMat('mat_fg_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matIron = makeMat('mat_fg_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.15
    });
    const matBrass = makeMat('mat_fg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.32
    });
    const matLeather = makeMat('mat_fg_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_fg_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matBasalt = makeMat('mat_fg_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.03, microKind: 'horn_bone'
    });
    const matFlameHair = makeMat('mat_fg_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.44, metalness: 0.04, aoBottom: 0.72,
        emissive: emberHex, emissiveIntensity: nightMode ? 0.28 : 0.08,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.08,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });
    const matEmber = makeMat('mat_fg_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.55,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_fg_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#2B2422';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = emberHex;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - w * 0.26);
        ctx2d.lineTo(cx, cy + w * 0.26);
        ctx2d.moveTo(cx - w * 0.18, cy - w * 0.06);
        ctx2d.lineTo(cx, cy - w * 0.24);
        ctx2d.lineTo(cx + w * 0.18, cy - w * 0.06);
        ctx2d.moveTo(cx - w * 0.15, cy + w * 0.12);
        ctx2d.lineTo(cx + w * 0.15, cy + w * 0.12);
        ctx2d.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.20,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magma_forge;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_fg_skin) matByName.mat_fg_skin.color.set(p.skin);
        if (matByName.mat_fg_iron) matByName.mat_fg_iron.color.set(p.iron);
        if (matByName.mat_fg_brass) matByName.mat_fg_brass.color.set(p.brass);
        if (matByName.mat_fg_leather) matByName.mat_fg_leather.color.set(p.leather);
        if (matByName.mat_fg_cloth) matByName.mat_fg_cloth.color.set(p.cloth);
        if (matByName.mat_fg_basalt) matByName.mat_fg_basalt.color.set(p.basalt);
        if (matByName.mat_fg_hair) {
            matByName.mat_fg_hair.color.set(p.hair);
            setDayEmissive(matByName.mat_fg_hair, eHex, 0.08);
            setNightEmissive(matByName.mat_fg_hair, eHex, 0.28);
        }
        if (matByName.mat_fg_ember) {
            matByName.mat_fg_ember.color.set(eHex);
            setDayEmissive(matByName.mat_fg_ember, eHex, 0.55);
            setNightEmissive(matByName.mat_fg_ember, eHex, 1.55);
        }
        if (matByName.mat_fg_rune_decal) {
            setDayEmissive(matByName.mat_fg_rune_decal, eHex, 0.22);
            setNightEmissive(matByName.mat_fg_rune_decal, eHex, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.14
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.078 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matLeather));
    pelvisWrap.position.set(0, 0.025 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('giant_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
            isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S
        }),
        0.10
    );
    const cuirassMesh = markNamedPart(makeMesh('giant_chest_cuirass', cuirassGeo, matIron));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('giant_warbelt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.078 * S, 0.028 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckleFrame = makeMesh('warbelt_buckle', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.008 * S, 2, 2.6);
    const buckleGem = makeMesh('warbelt_ember_stud', buckleGemGeo, matEmber, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Chest furnace grate + core_pivot (energy_core)
    const chestCenterY = L.torsoH * 0.70;
    const chestFront = torsoSpec.evalOuterSurfaceAt(chestCenterY, 0, 0.004 * S);
    const furnaceBezelGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(0.14 * S, 0.13 * S, 0.036 * S, 0.020 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }),
        0.12
    );
    const furnaceBezel = markNamedPart(makeMesh('chest_furnace_grate', furnaceBezelGeo, matBrass));
    furnaceBezel.position.set(0, trunk.toUpperTorsoY(chestCenterY), chestFront[2] + 0.006 * S);
    trunk.upperTorsoHost.add(furnaceBezel);
    furnaceBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(chestCenterY), chestFront[2] + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.1 }
    });
    const coreCrystalGeo = makeRoundedBox(L.rCore * 1.45, L.rCore * 1.45, L.rCore * 0.72, L.rCore * 0.35, 2, 2.4);
    const coreCrystal = markNamedPart(makeMesh('furnace_magma_core', coreCrystalGeo, matEmber, false));
    coreCrystal.rotation.z = Math.PI * 0.25;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    for (const bx of [-0.028 * S, 0.028 * S]) {
        const barGeo = makeRoundedBox(0.010 * S, 0.105 * S, 0.012 * S, 0.003 * S, 2, 2.2);
        const barMesh = makeMesh(`furnace_bar_${bx > 0 ? 'l' : 'r'}`, barGeo, matIron);
        barMesh.position.set(bx, trunk.toUpperTorsoY(chestCenterY), chestFront[2] + 0.024 * S);
        trunk.upperTorsoHost.add(barMesh);
        barGeo.dispose();
    }

    // Hero Asymmetry: Diagonal forge strap + left-chest rune medallion + right-hip ember pouch
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.85, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.10, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    const bandolierMesh = markNamedPart(makeMesh('forge_bandolier_strap', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const medalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.54, 0.010 * S);
    const medalGeo = makeLatheProfile([
        [0, -0.008 * S], [0.036 * S, -0.008 * S], [0.040 * S, 0], [0.036 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const medalMesh = makeMesh('chest_rune_medallion', medalGeo, matBrass);
    medalMesh.position.set(medalPos[0], trunk.toUpperTorsoY(medalPos[1]), medalPos[2]);
    medalMesh.rotation.set(Math.PI * 0.5, 0, -0.45);
    trunk.upperTorsoHost.add(medalMesh);
    medalGeo.dispose();
    mountSurfaceDecal('chest_rune_emblem', medalMesh, runeDecalMat, [0.064 * S, 0.064 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.35, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.062 * S, 0.086 * S, 0.082 * S, 0.016 * S, 2, 2.4);
    const pouchMesh = makeMesh('hip_ember_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    // Side armored hip tassets + front loincloth + skinned rear battle tabard
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(
            makeCurvedPatch(0.125 * S, 0.16 * S, 0.018 * S, 3.2, 0.8, { oval: 0.45 }),
            0.10
        );
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matIron);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.008 * S), -0.02 * S, 0.01 * S);
        tasset.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.14);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const frontLoinGeo = makeSubdividedSheet(0.14 * S, 0.24 * S, 0.014 * S, {
        segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.032 * S, wrapCurvX: 0.8, centered: false
    });
    const frontLoin = markNamedPart(makeMesh('front_battle_tabard', frontLoinGeo, matCloth));
    frontLoin.position.set(0, 0.055 * S, pelvisD * 0.5 + 0.010 * S);
    trunk.hipsPivot.add(frontLoin);
    frontLoinGeo.dispose();

    const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.055 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 38], y: [-18, 18], z: [-18, 18] }
    });
    const backTabardGeo = makeSubdividedSheet(0.20 * S, 0.34 * S, 0.014 * S, {
        segX: 5, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.24, curveZ: -0.055 * S, wrapCurvX: 1.1, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const backTabardRig = bindAutoSkinByAxis('back_battle_tabard', backTabardGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tabard', axis: 'y', invert: true, parent: tabardPivot, ignoreGroundAlign: true
    });
    backTabardRig.mesh.receiveShadow = false;
    backTabardGeo.dispose();

    // Dedicated back-view focal anchor: Twin Volcanic Forge Exhaust Mantle
    const backUpperY = trunk.toUpperTorsoY(L.torsoH * 0.74);
    const backZ = -(L.torsoD * 0.5 + 0.016 * S);
    const mantleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.068 * S, 0.018 * S, 2, 2.3), 0.10);
    const mantleMesh = markNamedPart(makeMesh('back_forge_mantle', mantleGeo, matIron));
    mantleMesh.position.set(0, backUpperY, backZ - 0.020 * S);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stackGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.032 * S, 0.11 * S], [0.042 * S, 0.14 * S], [0.026 * S, 0.145 * S], [0, 0.12 * S]
        ], 12);
        const stack = makeMesh(`forge_chimney_${side}`, stackGeo, matBasalt);
        stack.position.set(sgn * 0.088 * S, backUpperY + 0.045 * S, backZ - 0.032 * S);
        stack.rotation.set(-0.28, 0, -sgn * 0.24);
        trunk.upperTorsoHost.add(stack);
        stackGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.046 * S, 0.024 * S], [0.040 * S, 0.028 * S], [0, 0.028 * S]
        ], 12);
        const collar = makeMesh(`forge_chimney_collar_${side}`, collarGeo, matBrass);
        collar.position.set(sgn * 0.098 * S, backUpperY + 0.095 * S, backZ - 0.048 * S);
        collar.rotation.set(-0.28, 0, -sgn * 0.24);
        trunk.upperTorsoHost.add(collar);
        collarGeo.dispose();

        const ventGlowGeo = makeRoundedBox(0.034 * S, 0.016 * S, 0.034 * S, 0.006 * S, 2, 2.4);
        const ventGlow = makeMesh(`forge_chimney_ember_${side}`, ventGlowGeo, matEmber, false);
        ventGlow.position.set(sgn * 0.112 * S, backUpperY + 0.155 * S, backZ - 0.068 * S);
        ventGlow.rotation.set(-0.28, 0, -sgn * 0.24);
        trunk.upperTorsoHost.add(ventGlow);
        ventGlowGeo.dispose();
    }

    // Neck bridge + forged iron gorget collar
    const neckGeo = new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.08, 0.12 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.112 * S, 0], [0.120 * S, 0.022 * S], [0.098 * S, 0.044 * S], [0.068 * S, 0.044 * S], [0, 0.038 * S]
    ], 16);
    const gorgetMesh = makeMesh('iron_gorget_collar', gorgetGeo, matIron);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    // Head, glowing volcanic eyes, beard, tusks & morphs
    const headMesh = markNamedPart(makeMesh('giant_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye,
            irisColor: emberHex,
            scleraColor: '#241816',
            pupilShape: 'slit',
            highlightStyle: 'single',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -L.rEye * 0.22
        });

        const browGeo = makeRoundedBox(0.072 * S, 0.024 * S, 0.028 * S, 0.008 * S, 2, 2.3);
        const browPos = evalVinylHeadPoint(L.headH, sgn * 22, 12, 0.006 * S);
        const browMesh = makeMesh(`brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matFlameHair);
        browMesh.position.set(browPos[0], L.headH * 0.46 + browPos[1], browPos[2]);
        browMesh.rotation.set(0, sgn * 0.26, -sgn * 0.24);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    // Fiery sculpted chin beard + twin braided side locks
    const chinPt = evalVinylHeadPoint(L.headH, 0, -52, 0.008 * S);
    const beardGeo = makeRoundedBox(0.165 * S, 0.145 * S, 0.092 * S, 0.032 * S, 2, 2.2, 0.72);
    const beardMesh = markNamedPart(makeMesh('giant_flame_beard', beardGeo, matFlameHair));
    beardMesh.position.set(0, L.headH * 0.46 + chinPt[1] - 0.048 * S, chinPt[2] + 0.020 * S);
    beardMesh.rotation.x = -0.18;
    trunk.headPivot.add(beardMesh);
    beardGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bStart = evalVinylHeadPoint(L.headH, sgn * 36, -42, 0.008 * S);
        const braidPts = [
            [bStart[0], L.headH * 0.46 + bStart[1], bStart[2]],
            [bStart[0] + sgn * 0.015 * S, L.headH * 0.46 + bStart[1] - 0.07 * S, bStart[2] + 0.022 * S],
            [bStart[0] + sgn * 0.010 * S, L.headH * 0.46 + bStart[1] - 0.14 * S, bStart[2] + 0.012 * S]
        ];
        const braidGeo = makeTaperedTube(braidPts, [0.026 * S, 0.022 * S, 0.010 * S], 8, 8, { capEnds: true });
        trunk.headPivot.add(makeMesh(`beard_braid_${side}`, braidGeo, matFlameHair));
        braidGeo.dispose();

        const claspGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.028 * S, 0.022 * S], [0, 0.022 * S]
        ], 10);
        const clasp = makeMesh(`beard_clasp_${side}`, claspGeo, matBrass);
        clasp.position.set(braidPts[1][0], braidPts[1][1] - 0.010 * S, braidPts[1][2]);
        trunk.headPivot.add(clasp);
        claspGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin, nose: matSkin, teeth: matBasalt },
        {
            headH: L.headH,
            noseStyle: 'broad_veteran',
            mouthStyle: 'tusked_jaw',
            extraFeatureMeshes: [{ mesh: beardMesh, partRole: 'beard' }]
        }
    );

    // Headgear variants (horned_crown | forge_helm | bare_flame)
    if (headgearStyle === 'horned_crown') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matFlameHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const crownGeo = makeLatheProfile([
            [0, 0], [L.headRx * 1.04, 0], [L.headRx * 1.08, 0.055 * S], [L.headRx * 1.02, 0.068 * S], [0, 0.062 * S]
        ], 20, [1.0, 1.0, 0.94]);
        const crownMesh = markNamedPart(makeMesh('iron_war_crown', crownGeo, matIron));
        crownMesh.position.set(0, L.headH * 0.46 + L.headH * 0.17, 0);
        trunk.headPivot.add(crownMesh);
        crownGeo.dispose();

        // Asymmetric basalt horns (left full sweeping horn, right battle-chipped horn with brass band)
        const hornBaseL = evalVinylHeadPoint(L.headH, 58, 34, -0.008 * S);
        const hornPtsL = [
            [hornBaseL[0], L.headH * 0.46 + hornBaseL[1], hornBaseL[2]],
            [hornBaseL[0] + 0.075 * S, L.headH * 0.46 + hornBaseL[1] + 0.055 * S, hornBaseL[2] + 0.015 * S],
            [hornBaseL[0] + 0.115 * S, L.headH * 0.46 + hornBaseL[1] + 0.145 * S, hornBaseL[2] + 0.045 * S],
            [hornBaseL[0] + 0.082 * S, L.headH * 0.46 + hornBaseL[1] + 0.225 * S, hornBaseL[2] + 0.070 * S]
        ];
        const hornGeoL = makeTaperedTube(hornPtsL, [0.036 * S, 0.028 * S, 0.018 * S, 0.006 * S], 12, 8, { capEnds: true });
        trunk.headPivot.add(markNamedPart(makeMesh('basalt_horn_l', hornGeoL, matBasalt)));
        hornGeoL.dispose();

        const hornBaseR = evalVinylHeadPoint(L.headH, -58, 34, -0.008 * S);
        const hornPtsR = [
            [hornBaseR[0], L.headH * 0.46 + hornBaseR[1], hornBaseR[2]],
            [hornBaseR[0] - 0.072 * S, L.headH * 0.46 + hornBaseR[1] + 0.052 * S, hornBaseR[2] + 0.014 * S],
            [hornBaseR[0] - 0.105 * S, L.headH * 0.46 + hornBaseR[1] + 0.125 * S, hornBaseR[2] + 0.036 * S]
        ];
        const hornGeoR = makeTaperedTube(hornPtsR, [0.036 * S, 0.028 * S, 0.019 * S], 10, 8, { capEnds: true });
        trunk.headPivot.add(markNamedPart(makeMesh('basalt_horn_r_chipped', hornGeoR, matBasalt)));
        hornGeoR.dispose();

        const hornRingGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.036 * S, 0.024 * S], [0, 0.024 * S]
        ], 10);
        const hornRing = makeMesh('horn_brass_band_r', hornRingGeo, matBrass);
        hornRing.position.set(hornPtsR[1][0], hornPtsR[1][1], hornPtsR[1][2]);
        hornRing.rotation.z = 0.72;
        trunk.headPivot.add(hornRing);
        hornRingGeo.dispose();
    } else if (headgearStyle === 'forge_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matFlameHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.10, faceOpenHalfWDeg: 56,
            chinGuard: false, crownRidge: 0.022 * S, browPeak: 0.024 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('forge_combat_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 72, 26, 0.018 * S);
            const hPts = [
                [hBase[0], L.headH * 0.46 + hBase[1], hBase[2]],
                [hBase[0] + sgn * 0.075 * S, L.headH * 0.46 + hBase[1] + 0.048 * S, hBase[2] + 0.020 * S],
                [hBase[0] + sgn * 0.095 * S, L.headH * 0.46 + hBase[1] + 0.145 * S, hBase[2] + 0.048 * S]
            ];
            const hGeo = makeTaperedTube(hPts, [0.030 * S, 0.022 * S, 0.006 * S], 10, 8, { capEnds: true });
            trunk.headPivot.add(makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hGeo, matBrass));
            hGeo.dispose();
        }
    } else {
        const hairFlame = buildStylizedHairstyle(L.headH, 'spiky_hero', matFlameHair, { hasAhoge: true });
        hairFlame.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairFlame.group);
    }

    // Arms, heavy vambraces, mitten hands & tiered pauldrons
    const limitScale = Math.min(roleProfile.limitsScale || 0.85, 0.85);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S }),
            0.10
        );
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, cuffGeo, matIron)));
        cuffGeo.dispose();

        const rimGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.072 * S, 0.022 * S], [0, 0.022 * S]
        ], 12);
        const rimMesh = makeMesh(`vambrace_trim_${side}`, rimGeo, matBrass);
        rimMesh.position.set(0, -L.lowerArmLen * 0.25, 0);
        arm.lowerAttachFrame.add(rimMesh);
        rimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeCurvedPatch(0.11 * S, 0.11 * S, 0.018 * S, 3.0, 1.4, { oval: 0.72 });
            const cap = makeMesh(`shoulder_guard_${side}`, capGeo, matLeather);
            cap.position.set(sgn * (L.shoulderHalfW - 0.004 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0);
            cap.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.35);
            trunk.upperTorsoHost.add(cap);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.040 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = (0.145 + (pauldronsTier - 2) * 0.030) * S;
            const pH = (0.155 + (pauldronsTier - 2) * 0.025) * S;
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.3 / Math.max(0.05, pH), { oval: 0.68 }),
                0.14
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.78, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.3);
            const trimBar = makeMesh(`pauldron_brass_trim_${side}`, trimGeo, matBrass);
            trimBar.position.set(sgn * (pW * 0.44), 0.032 * S, 0);
            trimBar.rotation.z = -sgn * 0.38;
            pPivot.add(trimBar);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                for (const sz of [-0.036 * S, 0.036 * S]) {
                    const spikePts = [
                        [sgn * (pW * 0.38), 0.038 * S, sz],
                        [sgn * (pW * 0.64), 0.098 * S, sz * 1.15],
                        [sgn * (pW * 0.72), 0.155 * S, sz * 1.25]
                    ];
                    const spikeGeo = makeTaperedTube(spikePts, [0.020 * S, 0.013 * S, 0.004 * S], 8, 6, { capEnds: true });
                    pPivot.add(makeMesh(`pauldron_spike_${side}_${sz > 0 ? 'f' : 'b'}`, spikeGeo, matBasalt));
                    spikeGeo.dispose();
                }
            }
        }
    }

    // Legs, armored knee plates & heavy forged warboots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.078 * S, rJoint: 0.064 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [Math.round(-45 * limitScale), Math.round(45 * limitScale)], y: [-25, 25], z: [-25, 25] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.092 * S, 0.018 * S, 3.8, 2.2, { oval: 0.72 }), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeMesh.position.set(0, -0.012 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side,
            footPivot ?? leg.lowerAttachFrame,
            { leather: matIron, sole: matBasalt, hardware: matBrass },
            { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true }
        );
    }

    // Standard + role-specific sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.25, 0, 0.18], {
        accepts: ['weapon_melee']
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, faceRes?.jawPivot ? -0.01 * S : L.headH * 0.30, L.headRz * 0.92], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    // Analytical physics colliders
    addAutoCollider(animGroup, { name: 'col_fire_giant_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_fire_giant_head', type: 'sphere', parentNode: trunk.headPivot,
        center: [0, L.headH * 0.46, 0], radius: L.headRx * 1.12, layer: 'character'
    });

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
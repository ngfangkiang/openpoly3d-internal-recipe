// Asset: dwarf_warrior | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Dwarven Vanguard with conformal plate armor, braided beard rig, and modular horned helm.
// Rig: biped_humanoid (lite_11 / standard_15) + articulated pauldron hinges & skinned beard braids.

export const meta = {
    id: 'dwarf_warrior',
    name: 'Dwarf Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'warrior', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironforge_bronze', options: ['ironforge_bronze', 'crimson_thane', 'frostbeard_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.12, max: 1.36, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_helm', options: ['horned_helm', 'iron_brow', 'bare_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironforge Vanguard',
            values: { colorway: 'ironforge_bronze', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tunnel Scout',
            values: { colorway: 'ironforge_bronze', accentColor: '', buildWidth: 1.12, pauldronsTier: 1, headgearStyle: 'bare_crown', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson Thane',
            values: { colorway: 'crimson_thane', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Runeforge Berserker',
            values: { colorway: 'frostbeard_steel', accentColor: '#00E5FF', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'iron_brow', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Frostbeard Veteran',
            values: { colorway: 'frostbeard_steel', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'bare_crown', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['dwarven_runic_battleaxe', 'ironforge_tower_shield', 'dwarven_mining_lantern', 'mountain_hall_anvil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironforge_bronze', 'crimson_thane', 'frostbeard_steel'], 'ironforge_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.12, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_helm', 'iron_brow', 'bare_crown'], 'horned_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ironforge_bronze: {
            tunic: '#2F557F', leather: '#5A3A22', steel: '#7A8694', brass: '#D4A24C',
            skin: '#F0BC9C', beard: '#A84E24', horn: '#E8DCC4', rune: '#FF9E2C'
        },
        crimson_thane: {
            tunic: '#8C2D38', leather: '#472B1C', steel: '#4D5560', brass: '#E2B24E',
            skin: '#EBB493', beard: '#3B261D', horn: '#E4D8C0', rune: '#FF4E3B'
        },
        frostbeard_steel: {
            tunic: '#2D4E5E', leather: '#3C3530', steel: '#A8B5C4', brass: '#C8A464',
            skin: '#E6B9A0', beard: '#C7CFD9', horn: '#DCE4EC', rune: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ironforge_bronze;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.225 * S,
        headRz: 0.208 * S,
        torsoH: 0.44 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.27 * S,
        hipY: 0.61 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.21 * S,
        lowerArmLen: 0.20 * S,
        hipSpreadX: 0.105 * S * buildWidth,
        upperLegLen: 0.28 * S,
        lowerLegLen: 0.28 * S,
        soleH: 0.048 * S
    });

    const matSkin = makeMat('mat_dwarf_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02 });
    const matTunic = makeMat('mat_dwarf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_dwarf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_dwarf_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25, microKind: 'metal'
    });
    const matBrass = makeMat('mat_dwarf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matBeard = makeMat('mat_dwarf_beard', 'secondary_trim', { color: pal.beard, roughness: 0.56, metalness: 0.03, aoBottom: 0.70 });
    const matHorn = makeMat('mat_dwarf_horn', 'stone_mineral', { color: pal.horn, roughness: 0.48, metalness: 0.04, microKind: 'horn_bone' });
    const matRune = makeMat('mat_dwarf_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const decalChestRune = makeCanvasDecal('decal_chest_rune', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B313B';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.26);
        ctx.lineTo(cx, cy + h * 0.26);
        ctx.moveTo(cx - w * 0.18, cy - h * 0.06);
        ctx.lineTo(cx, cy - h * 0.22);
        ctx.lineTo(cx + w * 0.18, cy - h * 0.06);
        ctx.moveTo(cx - w * 0.16, cy + h * 0.10);
        ctx.lineTo(cx + w * 0.16, cy + h * 0.10);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const decalBrowScar = makeCanvasDecal('decal_brow_scar', (ctx, w, h) => {
        ctx.strokeStyle = '#9E5442';
        ctx.lineWidth = w * 0.09;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.16);
        ctx.quadraticCurveTo(w * 0.54, h * 0.48, w * 0.72, h * 0.84);
        ctx.stroke();
        ctx.strokeStyle = '#C97B68';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * 0.38);
        ctx.lineTo(w * 0.62, h * 0.32);
        ctx.moveTo(w * 0.42, h * 0.60);
        ctx.lineTo(w * 0.68, h * 0.54);
        ctx.stroke();
    }, { size: 128, roughness: 0.55, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironforge_bronze;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_dwarf_tunic) matByName.mat_dwarf_tunic.color.set(p.tunic);
        if (matByName.mat_dwarf_leather) matByName.mat_dwarf_leather.color.set(p.leather);
        if (matByName.mat_dwarf_steel) matByName.mat_dwarf_steel.color.set(p.steel);
        if (matByName.mat_dwarf_brass) matByName.mat_dwarf_brass.color.set(p.brass);
        if (matByName.mat_dwarf_skin) matByName.mat_dwarf_skin.color.set(p.skin);
        if (matByName.mat_dwarf_beard) matByName.mat_dwarf_beard.color.set(p.beard);
        if (matByName.mat_dwarf_horn) matByName.mat_dwarf_horn.color.set(p.horn);
        if (matByName.mat_dwarf_rune) {
            matByName.mat_dwarf_rune.color.set(r);
            setDayEmissive(matByName.mat_dwarf_rune, r, 0.28);
            setNightEmissive(matByName.mat_dwarf_rune, r, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.05,
        hipFlare: 0.08
    });

    // Pelvis & armored fauld tassets
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.076 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matLeather));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const fauldFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.14 * S, 0.024 * S, 0.008 * S, 2, 2.4, 0.86), 0.12);
    const fauldFront = makeMesh('fauld_front', fauldFrontGeo, matSteel);
    fauldFront.position.set(0, -0.025 * S, pelvisD * 0.5 + 0.012 * S);
    trunk.hipsPivot.add(fauldFront);
    fauldFrontGeo.dispose();

    const fauldBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.13 * S, 0.024 * S, 0.008 * S, 2, 2.4, 0.88), 0.12);
    const fauldBack = makeMesh('fauld_back', fauldBackGeo, matSteel);
    fauldBack.position.set(0, -0.022 * S, -(pelvisD * 0.5 + 0.012 * S));
    trunk.hipsPivot.add(fauldBack);
    fauldBackGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.13 * S, 0.13 * S, 0.020 * S, 2.2 / (0.13 * S), 0.8 / (0.13 * S), { oval: 0.45 }), 0.12);
        const tasset = makeMesh(`fauld_tasset_${side}`, tassetGeo, matSteel);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.008 * S), -0.018 * S, 0);
        tasset.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.12);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    // Core torso, tunic, cuirass, lamellar trim & heavy belt
    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.95, {
            isArmorPlate: true, clearance: 0.009 * S, thickness: 0.022 * S
        }), 0.12
    );
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const trimBandGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.34, L.torsoH * 0.43, {
        isTrimBand: true, thickness: 0.012 * S
    });
    const trimBandMesh = markNamedPart(makeMesh('char_lamellar_trim', trimBandGeo, matBrass));
    trimBandMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(trimBandMesh);
    trimBandGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.15 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    // Heavy anvil-style brass belt buckle & glowing rune core
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, 0.028 * S, 0.010 * S, 2, 2.4), 0.14);
    const buckleFrame = markNamedPart(makeMesh('char_belt_buckle', buckleFrameGeo, matBrass));
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.2);
    const buckleGem = makeMesh('char_belt_rune', buckleGemGeo, matRune, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    for (const sgn of [-1, 1]) {
        const studPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, sgn * 0.58, 0.004 * S);
        const studGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.014 * S, 8);
        const stud = makeMesh(`belt_stud_${sgn > 0 ? 'l' : 'r'}`, studGeo, matBrass, false);
        stud.position.set(studPos[0], studPos[1], studPos[2]);
        stud.rotation.set(Math.PI * 0.5, 0, -sgn * 0.58);
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    // Center chest runic medallion + circular decal
    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.005 * S);
    const medGeo = new THREE.CylinderGeometry(0.052 * S, 0.056 * S, 0.022 * S, 16);
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('chest_medallion', medGeo, matBrass));
    medMesh.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('chest_rune_decal', medMesh, decalChestRune, [0.088 * S, 0.088 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    // Hero Asymmetry: diagonal cross-chest leather bandolier + left belt pouch + right whetstone flask
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.62, L.torsoH * 0.92, 0.02 * S],
        [-L.torsoW * 0.44, 0.11 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.050 * S, strapThick: 0.014 * S, inBackMountSpace: false }
    );
    const bandolier = markNamedPart(makeMesh('hero_bandolier_strap', bandolierGeo, matLeather));
    bandolier.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(bandolier);
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.42, 0.032 * S);
    const claspGeo = makeRoundedBox(0.046 * S, 0.034 * S, 0.020 * S, 0.006 * S, 2, 2.4);
    const clasp = makeMesh('bandolier_clasp', claspGeo, matBrass);
    clasp.position.set(claspPos[0], trunk.toUpperTorsoY(claspPos[1]), claspPos[2]);
    clasp.rotation.set(0, 0.42, -0.58);
    trunk.upperTorsoHost.add(clasp);
    claspGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.46, 0.028 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.092 * S, 0.074 * S, 0.018 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchBuckleGeo = makeRoundedBox(0.018 * S, 0.026 * S, 0.024 * S, 0.004 * S, 2, 2.4);
    const pouchBuckle = makeMesh('hip_pouch_clasp_l', pouchBuckleGeo, matBrass, false);
    pouchBuckle.position.set(pouchPos[0] + 0.034 * S, pouchPos[1] + 0.008 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchBuckle);
    pouchBuckleGeo.dispose();

    const flaskPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.48, 0.024 * S);
    const flaskGeo = new THREE.CylinderGeometry(0.028 * S, 0.032 * S, 0.095 * S, 10);
    const flaskMesh = makeMesh('hip_flask_r', flaskGeo, matSteel);
    flaskMesh.position.set(flaskPos[0], flaskPos[1], flaskPos[2]);
    flaskMesh.rotation.z = -0.18;
    trunk.torsoPivot.add(flaskMesh);
    flaskGeo.dispose();

    // Back-View Focal Anchor: Runic Dwarven Spine Guard & Twin Forge Vents
    const backCenterPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, 0.018 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.042 * S, 0.014 * S, 2, 2.35, 1.12), 0.14);
    const backPlate = markNamedPart(makeMesh('back_spine_plate', backPlateGeo, matSteel));
    backPlate.position.set(0, trunk.toUpperTorsoY(backCenterPos[1]), backCenterPos[2] - 0.010 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const backTrimGeo = makeRoundedBox(0.13 * S, 0.17 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const backTrim = makeMesh('back_spine_trim', backTrimGeo, matBrass);
    backTrim.position.set(0, trunk.toUpperTorsoY(backCenterPos[1]), backCenterPos[2] - 0.028 * S);
    trunk.upperTorsoHost.add(backTrim);
    backTrimGeo.dispose();

    const backRuneGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.018 * S, 0.008 * S, 2, 2.2);
    const backRune = makeMesh('back_rune_core', backRuneGeo, matRune, false);
    backRune.position.set(0, trunk.toUpperTorsoY(backCenterPos[1] + 0.02 * S), backCenterPos[2] - 0.036 * S);
    backRune.rotation.z = Math.PI * 0.25;
    trunk.upperTorsoHost.add(backRune);
    backRuneGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ventGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.065 * S, 10);
        const vent = makeMesh(`back_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matBrass);
        vent.position.set(sgn * 0.072 * S, trunk.toUpperTorsoY(backCenterPos[1] + 0.08 * S), backCenterPos[2] - 0.018 * S);
        vent.rotation.set(-0.32, 0, -sgn * 0.22);
        trunk.upperTorsoHost.add(vent);
        ventGeo.dispose();
    }

    // Neck column + sculpted iron gorget collar
    const neckGeo = new THREE.CylinderGeometry(0.062 * S, 0.070 * S, 0.12 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        gorgetPts.push([Math.sin(a) * 0.105 * S, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), Math.cos(a) * 0.095 * S]);
    }
    const gorgetGeo = makeTaperedTube(gorgetPts, 0.024 * S, 20, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
    trunk.upperTorsoHost.add(makeMesh('neck_gorget', gorgetGeo, matBrass));
    gorgetGeo.dispose();

    // Head, Eyes, Brows, Cheek Scar, Beard, Skinned Braids & Facial Morphs
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: runeHex,
            pupilShape: 'round',
            highlightStyle: 'single',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -3,
            normalOffset: -rEye * 0.22
        });

        // Thick furrowed dwarven eyebrows
        const b0 = evalVinylHeadPoint(L.headH, sgn * 10, 10, 0.012 * S);
        const b1 = evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.014 * S);
        const b2 = evalVinylHeadPoint(L.headH, sgn * 34, 11, 0.010 * S);
        const browGeo = makeTaperedTube(
            [
                [b0[0], b0[1] + L.headH * 0.46, b0[2]],
                [b1[0], b1[1] + L.headH * 0.46, b1[2]],
                [b2[0], b2[1] + L.headH * 0.46, b2[2]]
            ],
            [0.016 * S, 0.020 * S, 0.012 * S],
            8, 6, { profile: 'round' }
        );
        trunk.headPivot.add(makeMesh(`dwarf_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matBeard));
        browGeo.dispose();
    }

    // Veteran cheek scar decal (unobstructed below right eye & above beard line)
    mountSurfaceDecal('dwarf_cheek_scar', headMesh, decalBrowScar, [0.058 * S, 0.058 * S], {
        face: '+z', offsetUV: [-0.088 * S, -0.012 * S], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Main sculpted dwarven beard (synced with facial morphs as partRole: 'beard')
    const beardGeo = makeSmoothBlob(0.145 * S, { wSeg: 14, hSeg: 12, amp: 0.06, freq: 3.2, scaleX: 1.18, scaleY: 1.38, scaleZ: 0.78, seed: 41 });
    const beardMain = markNamedPart(makeMesh('dwarf_beard_main', beardGeo, matBeard));
    beardMain.position.set(0, L.headH * 0.06, L.headRz * 0.68);
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    // Swept dual mustache
    for (const sgn of [-1, 1]) {
        const m0 = evalVinylHeadPoint(L.headH, sgn * 4, -22, 0.016 * S);
        const m1 = evalVinylHeadPoint(L.headH, sgn * 26, -24, 0.028 * S);
        const m2 = evalVinylHeadPoint(L.headH, sgn * 46, -32, 0.032 * S);
        const m3 = evalVinylHeadPoint(L.headH, sgn * 56, -44, 0.024 * S);
        const mGeo = makeTaperedTube(
            [
                [m0[0], m0[1] + L.headH * 0.46, m0[2]],
                [m1[0], m1[1] + L.headH * 0.46, m1[2]],
                [m2[0], m2[1] + L.headH * 0.46, m2[2]],
                [m3[0], m3[1] + L.headH * 0.46, m3[2]]
            ],
            [0.024 * S, 0.032 * S, 0.026 * S, 0.012 * S],
            12, 8, { profile: 'round' }
        );
        trunk.headPivot.add(makeMesh(`dwarf_mustache_${sgn > 0 ? 'l' : 'r'}`, mGeo, matBeard));
        mGeo.dispose();
    }

    // Twin skinned beard braids with brass beard-rings (braid_l/r_pivot -> braid_l/r_1..2_bone)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const braidPivot = makeBonePivot(`braid_${side}_pivot`, trunk.headPivot, [sgn * 0.078 * S, L.headH * 0.04, L.headRz * 0.78], {
            role: 'hair_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-25, 25] }
        });
        const braidPts = [
            [0, 0.02 * S, 0],
            [sgn * 0.018 * S, -0.07 * S, 0.028 * S],
            [sgn * 0.026 * S, -0.16 * S, 0.036 * S],
            [sgn * 0.018 * S, -0.24 * S, 0.026 * S]
        ];
        const braidRig = makeSkinnedTube(`dwarf_braid_${side}`, braidPts, [0.032 * S, 0.030 * S, 0.026 * S, 0.012 * S], matBeard, {
            boneCount: 2, bonePrefix: `braid_${side}`, parent: braidPivot, pinRoot: true, tubularSeg: 12, radialSeg: 8
        });
        for (const b of braidRig.bones) {
            registerJoint(b, { role: 'hair_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 30], z: [-20, 20] } });
        }
        const ringGeo = new THREE.CylinderGeometry(0.030 * S, 0.030 * S, 0.034 * S, 10);
        const ringMesh = makeMesh(`braid_clasp_${side}`, ringGeo, matBrass);
        ringMesh.position.set(braidRig.tipLocalPos[0], braidRig.tipLocalPos[1] + 0.035 * S, braidRig.tipLocalPos[2]);
        braidRig.tipBone.add(ringMesh);
        ringGeo.dispose();
    }

    // 3D Nose, Mouth & 6-Channel Morphs
    buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin },
        {
            headH: L.headH,
            noseStyle: roleProfile.noseStyle,
            mouthStyle: roleProfile.mouthStyle,
            extraFeatureMeshes: [{ mesh: beardMain, partRole: 'beard' }]
        }
    );

    // Base Hair (underHelmet flattens scalp cleanly when wearing helm)
    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matBeard, {
        underHelmet: headgearStyle !== 'bare_crown',
        hasAhoge: false
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Headgear Variants ('horned_helm' | 'iron_brow' | 'bare_crown')
    if (headgearStyle === 'horned_helm') {
        const helmCfg = {
            style: 'open_face',
            expand: 1.12,
            crownExpand: 1.15,
            sideExpand: 1.12,
            backExpand: 1.14,
            wallThick: 0.022 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 22,
            browPeak: 0.024 * S,
            crownRidge: 0.026 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('dwarf_horned_helm', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Brass brow band & nasal guard
        const nasalPt = evalVinylHeadPoint(L.headH, 0, 16, 0.040 * S);
        const nasalGeo = makeRoundedBox(0.030 * S, 0.095 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const nasalMesh = makeMesh('helm_nasal_guard', nasalGeo, matBrass);
        nasalMesh.position.set(0, nasalPt[1] + L.headH * 0.46 - 0.015 * S, nasalPt[2]);
        trunk.headPivot.add(nasalMesh);
        nasalGeo.dispose();

        // Twin curved horns with brass sockets + asymmetric gold ring on left horn
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hBase = evalVinylHeadPoint(L.headH, sgn * 84, 34, 0.020 * S);
            const yOff = L.headH * 0.46;
            const hornPts = [
                [hBase[0] - sgn * 0.015 * S, hBase[1] + yOff, hBase[2]],
                [hBase[0] + sgn * 0.075 * S, hBase[1] + yOff + 0.025 * S, hBase[2] + 0.018 * S],
                [hBase[0] + sgn * 0.135 * S, hBase[1] + yOff + 0.095 * S, hBase[2] + 0.042 * S],
                [hBase[0] + sgn * 0.118 * S, hBase[1] + yOff + 0.175 * S, hBase[2] + 0.056 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.036 * S, 0.030 * S, 0.020 * S, 0.006 * S], 14, 10, { profile: 'round' });
            trunk.headPivot.add(markNamedPart(makeMesh(`helm_horn_${side}`, hornGeo, matHorn)));
            hornGeo.dispose();

            const collarGeo = new THREE.CylinderGeometry(0.042 * S, 0.045 * S, 0.034 * S, 10);
            const collar = makeMesh(`helm_horn_collar_${side}`, collarGeo, matBrass);
            collar.position.set(hBase[0] + sgn * 0.016 * S, hBase[1] + yOff + 0.006 * S, hBase[2] + 0.004 * S);
            collar.rotation.z = -sgn * 1.25;
            trunk.headPivot.add(collar);
            collarGeo.dispose();

            if (side === 'l') {
                const bandGeo = new THREE.CylinderGeometry(0.029 * S, 0.031 * S, 0.022 * S, 10);
                const band = makeMesh('helm_horn_ring_l', bandGeo, matBrass);
                band.position.set(hornPts[1][0] + sgn * 0.018 * S, hornPts[1][1] + 0.020 * S, hornPts[1][2] + 0.008 * S);
                band.rotation.z = -sgn * 0.85;
                trunk.headPivot.add(band);
                bandGeo.dispose();
            }
        }
    } else if (headgearStyle === 'iron_brow') {
        const helmCfg = {
            style: 'dome_helm',
            expand: 1.11,
            crownExpand: 1.14,
            wallThick: 0.020 * S,
            faceOpenHalfWDeg: 60,
            faceTopElevDeg: 24,
            browPeak: 0.020 * S,
            crownRidge: 0.036 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('dwarf_iron_brow_helm', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [];
        for (let i = 0; i <= 5; i++) {
            const el = 32 + i * 24;
            const az = el > 90 ? 180 : 0;
            const elev = el > 90 ? 180 - el : el;
            const p = evalVinylHeadPoint(L.headH, az, elev, 0.044 * S);
            crestPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const crestGeo = makeTaperedTube(crestPts, [0.014 * S, 0.022 * S, 0.024 * S, 0.022 * S, 0.018 * S, 0.012 * S], 12, 6, {
            profile: 'd_trim', widthHint: [1, 0, 0]
        });
        trunk.headPivot.add(makeMesh('helm_brow_crest', crestGeo, matBrass));
        crestGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 28, 0.048 * S);
        const browGemGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.2);
        const browGem = makeMesh('helm_brow_rune', browGemGeo, matRune, false);
        browGem.position.set(0, browGemPt[1] + L.headH * 0.46, browGemPt[2]);
        browGem.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else {
        // 'bare_crown': Forged iron-and-brass dwarven battle circlet
        const circPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const p = evalVinylHeadPoint(L.headH, az, 30, 0.022 * S);
            circPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.016 * S, 20, 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('dwarf_battle_circlet', circGeo, matBrass)));
        circGeo.dispose();

        const gemPt = evalVinylHeadPoint(L.headH, 0, 30, 0.032 * S);
        const gemGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.2);
        const gemMesh = makeMesh('circlet_rune_gem', gemGeo, matRune, false);
        gemMesh.position.set(0, gemPt[1] + L.headH * 0.46, gemPt[2]);
        gemMesh.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(gemMesh);
        gemGeo.dispose();
    }

    // Arms, Armored Vambraces, Pauldrons & Mitten Gauntlets
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.068 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.15, yEndFrac: 0.85,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_sleeve_${side}`, sleeveGeo, matLeather));
        sleeveGeo.dispose();

        const bracerGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.88,
                clearance: 0.016 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
            }), 0.12
        );
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matSteel)));
        bracerGeo.dispose();

        const bracerTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.26,
            clearance: 0.024 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, bracerTrimGeo, matBrass));
        bracerTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S * 1.08
        });

        const knuckleGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.040 * S, 0.006 * S, 2, 2.4);
        const knuckle = makeMesh(`gauntlet_knuckle_${side}`, knuckleGeo, matBrass);
        knuckle.position.set(mitten.gripLocalPos[0] + sgn * 0.012 * S, mitten.gripLocalPos[1] + 0.016 * S, mitten.gripLocalPos[2] + 0.008 * S);
        mitten.host.add(knuckle);
        knuckleGeo.dispose();

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeCurvedPatch(0.11 * S, 0.11 * S, 0.018 * S, 2.6 / (0.11 * S), 1.4 / (0.11 * S), { oval: 0.72 });
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matLeather);
            capMesh.position.set(sgn * 0.018 * S, 0.018 * S, 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.35);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0],
                {
                    role: 'pauldron_hinge',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.12);
            const pH = 0.15 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / pW, 1.4 / pH, { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.88, 0.020 * S, 0.032 * S, 0.006 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_rim_${side}`, pRimGeo, matBrass);
            pRim.position.set(sgn * (pW * 0.46), -0.022 * S, 0);
            pRim.rotation.z = -sgn * 0.44;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const lameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.84, pH * 0.78, 0.022 * S, 2.8 / pW, 1.5 / pH, { oval: 0.65 }), 0.14);
                const lameMesh = makeMesh(`pauldron_tier2_${side}`, lameGeo, matSteel);
                lameMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.56);
                lameMesh.position.set(sgn * (pW * 0.50), -0.044 * S, 0);
                pPivot.add(lameMesh);
                lameGeo.dispose();

                const bossGeo = new THREE.ConeGeometry(0.024 * S, 0.056 * S, 8);
                const bossMesh = makeMesh(`pauldron_boss_${side}`, bossGeo, matBrass);
                bossMesh.position.set(sgn * (pW * 0.38), 0.068 * S, 0);
                bossMesh.rotation.z = -sgn * 0.44;
                pPivot.add(bossMesh);
                bossGeo.dispose();

                const pRuneGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.2);
                const pRune = makeMesh(`pauldron_rune_${side}`, pRuneGeo, matRune, false);
                pRune.position.set(sgn * (pW * 0.36), 0.036 * S, pH * 0.36);
                pRune.rotation.z = Math.PI * 0.25;
                pPivot.add(pRune);
                pRuneGeo.dispose();
            }
        }
    }

    // Sturdy Legs, Knee Guards, Greaves & Armored Dwarven Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.076 * S,
            rJoint: 0.064 * S,
            rEnd: 0.056 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const heavyUpperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-26, 26], y: [-18, 18], z: side === 'l' ? [-10, 24] : [-24, 10] }
        };
        const heavyLowerSpec = {
            ...leg.jointSpecs.lower,
            limitsDeg: { x: [0, 112] }
        };
        registerJoint(leg.upperBone, heavyUpperSpec);
        registerJoint(leg.lowerBone, heavyLowerSpec);

        const greaveGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.72,
                clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
            }), 0.12
        );
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_${side}`, greaveGeo, matSteel)));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, 0.044 * S, 0.018 * S, 2, 2.35), 0.14);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matBrass);
        kneeMesh.position.set(0, -0.018 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matSteel,
            hardware: matBrass
        }, {
            leg,
            soleH: L.soleH,
            scale: S * 1.06,
            hasToeCap: true,
            hasBuckle: true
        });
    }

    // Standard Universal & Role-Specific Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.5 + 0.065 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.032 * S, 0.02 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.032 * S, pouchPos[1], pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_dwarf_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
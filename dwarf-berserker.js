// Asset: dwarf_berserker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: dwarf_veteran | Archetype: humanoid_character | Rig: biped_humanoid (vinyl_chibi)
// Features: Horned helm / mohawk / brow band, morphed beard + skinned braids, bandolier, runic back buckler

export const meta = {
    id: 'dwarf_berserker',
    name: 'Dwarf Berserker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'berserker', 'warrior', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironclad_crimson', options: ['ironclad_crimson', 'frost_thane', 'ember_slayer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.36, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_helm', options: ['horned_helm', 'mohawk_crest', 'open_brow_band'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironclad Berserker', values: { colorway: 'ironclad_crimson', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tunnel Brawler', values: { colorway: 'ironclad_crimson', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'open_brow_band', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warlord Thane', values: { colorway: 'frost_thane', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Runeslayer', values: { colorway: 'ember_slayer', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'mohawk_crest', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crested Slayer', values: { colorway: 'frost_thane', accentColor: '#00E5FF', buildWidth: 1.2, pauldronsTier: 1, headgearStyle: 'mohawk_crest', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dwarven_runic_battleaxe', 'iron_round_buckler', 'dwarven_forge_anvil', 'mountain_clan_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeSubdividedSheet, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, bakeConvexEdgeHighlight,
        makeBonePivot, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironclad_crimson', 'frost_thane', 'ember_slayer'], 'ironclad_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_helm', 'mohawk_crest', 'open_brow_band'], 'horned_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ironclad_crimson: {
            tunic: '#8F2D35', leather: '#5A3A22', fur: '#5C4A3D', iron: '#4A525E',
            brass: '#D4A24C', skin: '#F0BC9C', hair: '#B84A24', horn: '#E4D2B4', wood: '#6E4726', rune: '#FF9E2C'
        },
        frost_thane: {
            tunic: '#2C5282', leather: '#3F342C', fur: '#B8C4CE', iron: '#738294',
            brass: '#D8B464', skin: '#EBC0A8', hair: '#8894A2', horn: '#DCE6EE', wood: '#574638', rune: '#00E5FF'
        },
        ember_slayer: {
            tunic: '#3A3236', leather: '#472B20', fur: '#3D322E', iron: '#3A414A',
            brass: '#D48A3C', skin: '#EAA988', hair: '#C8431F', horn: '#D8C2A2', wood: '#58341E', rune: '#FF5E1A'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ironclad_crimson;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.225 * S, headRz: 0.208 * S,
        torsoH: 0.46 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S * (0.94 + buildWidth * 0.06),
        hipY: 0.628 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.19 * S, neckLocalY: 0.47 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        rArmTop: 0.068 * S, rArmJoint: 0.058 * S, rArmEnd: 0.050 * S,
        hipSpreadX: 0.104 * S * buildWidth,
        upperLegLen: 0.29 * S, lowerLegLen: 0.29 * S, soleH: 0.048 * S,
        rLegTop: 0.076 * S, rLegJoint: 0.064 * S, rLegEnd: 0.056 * S,
        rEye: 0.062 * 0.42 * S,
        pauldronsTier
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_char_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matFur = makeMat('mat_char_fur', 'cloth_accent', { color: pal.fur, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_char_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.22 });
    const matBrass = makeMat('mat_char_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.03, aoBottom: 0.72 });
    const matHorn = makeMat('mat_char_horn', 'secondary_trim', { color: pal.horn, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matWood = makeMat('mat_char_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matSole = makeMat('mat_char_sole', 'stone_mineral', { color: '#2B2E34', roughness: 0.88, metalness: 0.04 });
    const matRune = makeMat('mat_char_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalBucklerMat = makeCanvasDecal('decal_dwarven_buckler', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#3B281B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#9BA6B4';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * h * 0.16);
            ctx.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * h * 0.39);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.14);
        ctx.lineTo(cx + w * 0.10, cy);
        ctx.lineTo(cx, cy + h * 0.14);
        ctx.lineTo(cx - w * 0.10, cy);
        ctx.closePath();
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.24 });

    const decalScarMat = makeCanvasDecal('decal_brow_scar', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#B56958';
        ctx.lineWidth = w * 0.10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.32, h * 0.16);
        ctx.lineTo(w * 0.64, h * 0.84);
        ctx.stroke();
        ctx.strokeStyle = '#D68A78';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(w * 0.38, h * 0.36);
        ctx.lineTo(w * 0.54, h * 0.30);
        ctx.moveTo(w * 0.44, h * 0.56);
        ctx.lineTo(w * 0.60, h * 0.50);
        ctx.stroke();
    }, { size: 128, roughness: 0.52, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironclad_crimson;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.tunic);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_fur) matByName.mat_char_fur.color.set(p.fur);
        if (matByName.mat_char_iron) matByName.mat_char_iron.color.set(p.iron);
        if (matByName.mat_char_brass) matByName.mat_char_brass.color.set(p.brass);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_horn) matByName.mat_char_horn.color.set(p.horn);
        if (matByName.mat_char_wood) matByName.mat_char_wood.color.set(p.wood);
        if (matByName.mat_char_rune) {
            matByName.mat_char_rune.color.set(r);
            setDayEmissive(matByName.mat_char_rune, r, 0.25);
            setNightEmissive(matByName.mat_char_rune, r, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + L.rLegTop * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTunic));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_berserker_vest', vestGeo, matLeather)));
    vestGeo.dispose();

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const chestPlate = markNamedPart(makeMesh('char_chest_plate', chestPlateGeo, matIron));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.155 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_champion_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.003 * S);
    const buckleMesh = makeMesh('char_belt_buckle', makeRoundedBox(0.095 * S, 0.082 * S, 0.024 * S, 0.012 * S, 2, 2.5), matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    const buckleCore = makeMesh('char_belt_rune_core', makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4), matRune, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    buckleCore.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleCore);

    for (const [idx, ang] of [-0.52, 0.52, -2.55, 2.55].entries()) {
        const sp = torsoSpec.evalOuterSurfaceAt(0.102 * S, ang, 0.002 * S);
        const stud = makeMesh(`belt_stud_${idx}`, makeRoundedBox(0.026 * S, 0.026 * S, 0.018 * S, 0.006 * S, 1, 2.4), matBrass, false);
        stud.position.set(sp[0], sp[1], sp[2]);
        stud.rotation.y = ang;
        trunk.torsoPivot.add(stud);
    }

    const frontTasset = makeMesh('front_tasset', makeRoundedBox(0.145 * S, 0.16 * S, 0.028 * S, 0.010 * S, 2, 2.4, 0.84), matTunic);
    frontTasset.position.set(0, -0.045 * S, pelvisD * 0.5 + 0.012 * S);
    frontTasset.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTasset);

    const frontTassetTrim = makeMesh('front_tasset_trim', makeRoundedBox(0.118 * S, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.4), matBrass, false);
    frontTassetTrim.position.set(0, -0.102 * S, pelvisD * 0.5 + 0.026 * S);
    frontTassetTrim.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTassetTrim);

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.95, 0.01 * S],
        [-L.torsoW * 0.44, 0.10 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const claspFPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.14, 0.018 * S);
    const claspFront = makeMesh('bandolier_clasp_front', makeRoundedBox(0.046 * S, 0.046 * S, 0.020 * S, 0.008 * S, 2, 2.4), matBrass, false);
    claspFront.position.set(claspFPos[0], claspFPos[1], claspFPos[2]);
    claspFront.rotation.set(0, 0.14, -0.55);
    trunk.torsoPivot.add(claspFront);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.35, 0.012 * S);
    const hipPouch = makeMesh('hip_pouch_r', makeRoundedBox(0.072 * S, 0.095 * S, 0.056 * S, 0.016 * S, 2, 2.3), matLeather);
    hipPouch.position.set(pouchPos[0] - 0.012 * S, pouchPos[1] - 0.02 * S, pouchPos[2]);
    hipPouch.rotation.y = -Math.PI * 0.5;
    trunk.torsoPivot.add(hipPouch);

    const hipPouchClasp = makeMesh('hip_pouch_clasp_r', makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.4), matBrass, false);
    hipPouchClasp.position.set(pouchPos[0] - 0.042 * S, pouchPos[1] - 0.015 * S, pouchPos[2]);
    trunk.torsoPivot.add(hipPouchClasp);

    const peltPivot = makeBonePivot('pelt_pivot', trunk.hipsPivot, [0, 0.03 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 38], z: [-18, 18] }
    });
    const peltGeo = makeSubdividedSheet(pelvisW * 0.86, 0.25 * S, 0.022 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.12,
        curveZ: -0.05 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const peltRig = bindAutoSkinByAxis('rear_fur_pelt', peltGeo, matFur, {
        boneCount: 2, bonePrefix: 'pelt', axis: 'y', invert: true, pinRoot: true, parent: peltPivot
    });
    peltGeo.dispose();
    if (peltRig && peltRig.bones) {
        for (const b of peltRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-10, 30], z: [-14, 14] } });
        }
    }

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.62, 0.016 * S);
    const bucklerZ = -(backSlice.rz + 0.022 * S);
    const bucklerR = 0.135 * S;
    const bucklerGeo = makeLatheProfile([
        [0, -0.014 * S], [bucklerR * 0.94, -0.014 * S], [bucklerR, -0.006 * S],
        [bucklerR, 0.012 * S], [bucklerR * 0.88, 0.018 * S], [0, 0.018 * S]
    ], 20);
    bucklerGeo.rotateX(-Math.PI * 0.5);
    const backBuckler = markNamedPart(makeMesh('back_rune_buckler', bucklerGeo, matWood));
    backBuckler.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), bucklerZ);
    trunk.upperTorsoHost.add(backBuckler);
    bucklerGeo.dispose();

    const bucklerRimGeo = makeTaperedTube(
        Array.from({ length: 17 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return [Math.cos(a) * bucklerR, Math.sin(a) * bucklerR, -0.002 * S];
        }),
        0.014 * S, 20, 8, { closed: true }
    );
    const bucklerRim = makeMesh('back_buckler_rim', bucklerRimGeo, matIron);
    bucklerRim.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), bucklerZ);
    trunk.upperTorsoHost.add(bucklerRim);
    bucklerRimGeo.dispose();

    mountSurfaceDecal('decal_back_buckler', backBuckler, decalBucklerMat, [bucklerR * 1.62, bucklerR * 1.62], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const bucklerBossGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.038 * S, 0.020 * S], [0.018 * S, 0.030 * S], [0, 0.032 * S]], 14);
    bucklerBossGeo.rotateX(-Math.PI * 0.5);
    const bucklerBoss = makeMesh('back_buckler_boss', bucklerBossGeo, matBrass);
    bucklerBoss.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), bucklerZ - 0.014 * S);
    trunk.upperTorsoHost.add(bucklerBoss);
    bucklerBossGeo.dispose();

    const collarPts = Array.from({ length: 17 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return [Math.cos(a) * 0.115 * S * buildWidth * 0.9, trunk.toUpperTorsoY(L.torsoH - 0.012 * S) + Math.sin(a) * 0.008 * S, Math.sin(a) * 0.098 * S];
    });
    const furCollarGeo = makeTaperedTube(collarPts, 0.034 * S, 20, 8, { closed: true });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('char_fur_collar', furCollarGeo, matFur)));
    furCollarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.062 * S, 0.068 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: runeHex, showLash: false, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const browPts = [
            evalVinylHeadPoint(L.headH, sgn * 10, 8, 0.012 * S),
            evalVinylHeadPoint(L.headH, sgn * 22, 14, 0.014 * S),
            evalVinylHeadPoint(L.headH, sgn * 34, 15, 0.010 * S)
        ].map(p => [p[0], p[1] + L.headH * 0.46, p[2]]);
        const browGeo = makeTaperedTube(browPts, [0.016 * S, 0.014 * S, 0.009 * S], 10, 8);
        trunk.headPivot.add(makeMesh(`brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair));
        browGeo.dispose();
    }

    mountSurfaceDecal('decal_face_scar', headMesh, decalScarMat, [0.048 * S, 0.062 * S], {
        face: '+z', offsetUV: [-0.062 * S, 0.048 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.headPivot
    });

    const beardGeo = makeLatheProfile([
        [0, -0.175 * S], [0.055 * S, -0.155 * S], [0.118 * S, -0.095 * S],
        [0.148 * S, -0.025 * S], [0.140 * S, 0.022 * S], [0.088 * S, 0.040 * S], [0, 0.040 * S]
    ], 18, [1.06, 1.0, 0.72]);
    const beardMain = markNamedPart(makeMesh('char_beard_main', beardGeo, matHair));
    beardMain.position.set(0, L.headH * 0.14, L.headRz * 0.56);
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mPts = [
            [sgn * 0.014 * S, L.headH * 0.25, L.headRz * 0.94],
            [sgn * 0.072 * S, L.headH * 0.23, L.headRz * 0.88],
            [sgn * 0.122 * S, L.headH * 0.17, L.headRz * 0.72],
            [sgn * 0.132 * S, L.headH * 0.10, L.headRz * 0.58]
        ];
        const mGeo = makeTaperedTube(mPts, [0.024 * S, 0.028 * S, 0.022 * S, 0.012 * S], 12, 8);
        trunk.headPivot.add(makeMesh(`char_mustache_${tag}`, mGeo, matHair));
        mGeo.dispose();

        const braidPivot = makeBonePivot(`braid_${tag}_pivot`, trunk.headPivot, [sgn * 0.064 * S, L.headH * 0.03, L.headRz * 0.68], {
            role: 'hair_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 35], z: [-25, 25] }
        });
        const braidPts = [
            [0, 0.015 * S, 0],
            [sgn * 0.010 * S, -0.075 * S, 0.012 * S],
            [sgn * 0.004 * S, -0.165 * S, 0.018 * S],
            [sgn * -0.004 * S, -0.225 * S, 0.014 * S]
        ];
        const braidRig = makeSkinnedTube(`beard_braid_${tag}`, braidPts, [0.028 * S, 0.025 * S, 0.021 * S, 0.010 * S], matHair, {
            boneCount: 2, bonePrefix: `braid_${tag}`, parent: braidPivot, pinRoot: true
        });
        if (braidRig && braidRig.bones) {
            for (const b of braidRig.bones) {
                registerJoint(b, { role: 'hair_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 28], z: [-20, 20] } });
            }
            const ringGeo = new THREE.CylinderGeometry(0.027 * S, 0.027 * S, 0.024 * S, 10);
            const ring = makeMesh(`braid_clasp_${tag}`, ringGeo, matBrass, false);
            ring.position.set(0, -0.035 * S, 0.004 * S);
            braidRig.tipBone.add(ring);
            ringGeo.dispose();
        }
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle,
        extraFeatureMeshes: [{ mesh: beardMain, partRole: 'beard' }]
    });

    if (headgearStyle === 'horned_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.075, crownExpand: 1.09, wallThick: 0.020 * S,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 24, faceBotElevDeg: -38, chinGuard: false,
            crownRidge: 0.018 * S, browPeak: 0.014 * S, browOverhang: 0.016 * S, napeDropDeg: 28
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('char_horned_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const nasalPt = evalVinylHeadPoint(L.headH, 0, 14, 0.030 * S);
        const nasalGuard = makeMesh('helm_nasal_guard', makeRoundedBox(0.030 * S, 0.088 * S, 0.020 * S, 0.006 * S, 2, 2.5, 0.76), matBrass);
        nasalGuard.position.set(nasalPt[0], nasalPt[1] + L.headH * 0.46 - 0.016 * S, nasalPt[2]);
        trunk.headPivot.add(nasalGuard);

        const browRunePt = evalVinylHeadPoint(L.headH, 0, 32, 0.032 * S);
        const browRune = makeMesh('helm_brow_rune', makeRoundedBox(0.032 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.4), matRune, false);
        browRune.position.set(browRunePt[0], browRunePt[1] + L.headH * 0.46, browRunePt[2]);
        browRune.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(browRune);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const isChipped = sgn < 0;
            const hBase = evalVinylHeadPoint(L.headH, sgn * 74, 34, 0.008 * S);
            const yOff = L.headH * 0.46;
            const hornPts = isChipped
                ? [
                    [hBase[0], hBase[1] + yOff, hBase[2]],
                    [hBase[0] + sgn * 0.075 * S, hBase[1] + yOff + 0.030 * S, hBase[2] + 0.022 * S],
                    [hBase[0] + sgn * 0.118 * S, hBase[1] + yOff + 0.088 * S, hBase[2] + 0.045 * S]
                ]
                : [
                    [hBase[0], hBase[1] + yOff, hBase[2]],
                    [hBase[0] + sgn * 0.085 * S, hBase[1] + yOff + 0.028 * S, hBase[2] + 0.025 * S],
                    [hBase[0] + sgn * 0.138 * S, hBase[1] + yOff + 0.105 * S, hBase[2] + 0.056 * S],
                    [hBase[0] + sgn * 0.125 * S, hBase[1] + yOff + 0.185 * S, hBase[2] + 0.082 * S]
                ];
            const hornRadii = isChipped
                ? [0.032 * S, 0.024 * S, 0.016 * S]
                : [0.032 * S, 0.024 * S, 0.016 * S, 0.005 * S];
            const hornGeo = makeTaperedTube(hornPts, hornRadii, 14, 10);
            trunk.headPivot.add(markNamedPart(makeMesh(`helm_horn_${tag}`, hornGeo, matHorn)));
            hornGeo.dispose();

            const collarGeo = new THREE.CylinderGeometry(0.038 * S, 0.040 * S, 0.026 * S, 10);
            const hCollar = makeMesh(`helm_horn_collar_${tag}`, collarGeo, matBrass, false);
            hCollar.position.set(hBase[0] + sgn * 0.012 * S, hBase[1] + yOff + 0.004 * S, hBase[2] + 0.004 * S);
            hCollar.rotation.z = -sgn * 1.25;
            trunk.headPivot.add(hCollar);
            collarGeo.dispose();
        }
    } else if (headgearStyle === 'mohawk_crest') {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        mohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mohawk.group);

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 26, 0.010 * S);
        const warRune = makeMesh('slayer_brow_rune', makeRoundedBox(0.034 * S, 0.034 * S, 0.016 * S, 0.006 * S, 1, 2.4), matRune, false);
        warRune.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2]);
        warRune.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(warRune);

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 88, -4, 0.010 * S);
            const cuffGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.026 * S, 8);
            const earCuff = makeMesh(`ear_cuff_${sgn > 0 ? 'l' : 'r'}`, cuffGeo, matBrass, false);
            earCuff.position.set(earPt[0], earPt[1] + L.headH * 0.46, earPt[2]);
            earCuff.rotation.z = Math.PI * 0.5;
            trunk.headPivot.add(earCuff);
            cuffGeo.dispose();
        }
    } else {
        const shortHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: false });
        shortHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(shortHair.group);

        const bandPts = Array.from({ length: 19 }, (_, i) => {
            const az = -180 + (i / 18) * 360;
            const p = evalVinylHeadPoint(L.headH, az, 26, 0.016 * S);
            return [p[0], p[1] + L.headH * 0.46, p[2]];
        });
        const bandGeo = makeTaperedTube(bandPts, 0.018 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.45 });
        trunk.headPivot.add(markNamedPart(makeMesh('char_brow_band', bandGeo, matIron)));
        bandGeo.dispose();

        const bandGemPt = evalVinylHeadPoint(L.headH, 0, 26, 0.024 * S);
        const bandGem = makeMesh('brow_band_rune', makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.4), matRune, false);
        bandGem.position.set(bandGemPt[0], bandGemPt[1] + L.headH * 0.46, bandGemPt[2]);
        bandGem.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(bandGem);

        for (const sgn of [-1, 1]) {
            const sPt = evalVinylHeadPoint(L.headH, sgn * 56, 26, 0.022 * S);
            const bStud = makeMesh(`brow_band_stud_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.4), matBrass, false);
            bStud.position.set(sPt[0], sPt[1] + L.headH * 0.46, sPt[2]);
            bStud.rotation.y = (sgn * 56 * Math.PI) / 180;
            trunk.headPivot.add(bStud);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: L.rArmTop, rJoint: L.rArmJoint, rEnd: L.rArmEnd,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.48, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_ring_${side}`, armBandGeo, matBrass));
        armBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        const bracerStud = makeMesh(`bracer_stud_${side}`, makeRoundedBox(0.022 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.4), matBrass, false);
        bracerStud.position.set(sgn * (L.rArmJoint + 0.016 * S), -L.lowerArmLen * 0.45, 0);
        arm.lowerAttachFrame.add(bracerStud);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.06
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.14 * S * (0.88 + pauldronsTier * 0.11);
            const pH = 0.15 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.76, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.4);
            const pTrim = makeMesh(`pauldron_trim_${side}`, trimGeo, matBrass, false);
            pTrim.position.set(sgn * (pW * 0.36), 0.044 * S, 0);
            pTrim.rotation.z = -sgn * 0.36;
            pPivot.add(pTrim);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.014 * S, 0.048 * S], [0, 0.086 * S]], 8);
                const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBrass);
                spike.position.set(sgn * (pW * 0.44), 0.048 * S, 0);
                spike.rotation.z = -sgn * 0.48;
                pPivot.add(spike);
                spikeGeo.dispose();
            }
        }
    }

    const legLimitsScale = pauldronsTier >= 3 ? 0.80 : 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTunic, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: L.rLegTop, rJoint: L.rLegJoint, rEnd: L.rLegEnd,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper };
        if (upperSpec.limitsDeg && upperSpec.limitsDeg.x) {
            upperSpec.limitsDeg = {
                ...upperSpec.limitsDeg,
                x: [Math.round(upperSpec.limitsDeg.x[0] * legLimitsScale), Math.round(upperSpec.limitsDeg.x[1] * legLimitsScale)]
            };
        }
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.092 * S, 0.086 * S, 0.020 * S, 3.2 / Math.max(0.04, 0.092 * S), 1.8 / Math.max(0.04, 0.086 * S), { oval: 0.76 }), 0.10);
        const kneePad = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneePad.position.set(0, -0.015 * S, L.rLegJoint + 0.014 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matIron, brass: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), bucklerZ - 0.028 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0, Math.PI * 0.5, 0.25], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.48, 0.03 * S, 0.07 * S], [0, 0.35, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
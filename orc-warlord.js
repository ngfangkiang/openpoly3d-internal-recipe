// Asset: orc_warlord | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Orc Warlord with tusked jaw, asymmetric war bandolier, tiered spiked pauldrons & back trophy rack
// Rig: biped_humanoid (lite_11 / standard_15) + jaw_pivot, ear_l/r_pivot, pauldron_l/r_pivot, tasset_1..2_bone

export const meta = {
    id: 'orc_warlord',
    name: 'Orc Warlord',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'orc', 'warlord', 'monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironjaw_green', options: ['ironjaw_green', 'bloodfang_crimson', 'ashclaw_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.20, min: 1.04, max: 1.32, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mohawk', options: ['mohawk', 'horned_helm', 'topknot'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironjaw Warchief',
            values: { colorway: 'ironjaw_green', accentColor: '', buildWidth: 1.20, pauldronsTier: 2, headgearStyle: 'mohawk', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Clan Raider',
            values: { colorway: 'ironjaw_green', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'topknot', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dread Juggernaut',
            values: { colorway: 'bloodfang_crimson', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Fel-Rune Warlord',
            values: { colorway: 'ashclaw_obsidian', accentColor: '#FF5A1F', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'mohawk', nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Horned Chieftain',
            values: { colorway: 'bloodfang_crimson', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orc_cleaver_greataxe', 'spiked_war_buckler', 'tribal_war_banner', 'iron_brazier_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironjaw_green', 'bloodfang_crimson', 'ashclaw_obsidian'], 'ironjaw_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.32, 1.20);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mohawk', 'horned_helm', 'topknot'], 'mohawk');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ironjaw_green: {
            skin: '#5C8244', cloth: '#9E2F2B', leather: '#5A3A22', iron: '#3F4650',
            brass: '#D4A24C', bone: '#EAE0C8', hair: '#262A34', rune: '#FF9E2C', eye: '#FFB32C'
        },
        bloodfang_crimson: {
            skin: '#8E4136', cloth: '#382B2A', leather: '#4B3222', iron: '#353A42',
            brass: '#D99B3D', bone: '#EDE3CC', hair: '#232024', rune: '#FF3B30', eye: '#FF5522'
        },
        ashclaw_obsidian: {
            skin: '#5B626B', cloth: '#6E2B3A', leather: '#332A26', iron: '#2C313A',
            brass: '#C69B53', bone: '#DFD8C8', hair: '#242830', rune: '#FF5A1F', eye: '#FF6B2B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ironjaw_green;
    const runeHex = resolveHex(accentColor, pal.rune);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.224 * S,
        headRz: 0.208 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        pelvisD: 0.23 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.048 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.46, metalness: 0.02, aoBottom: 0.76
    });
    const matCloth = makeMat('mat_orc_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_orc_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_orc_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_orc_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.30
    });
    const matBone = makeMat('mat_orc_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.62, metalness: 0.03, microKind: 'horn_bone'
    });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72
    });
    const matRune = makeMat('mat_orc_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matClanDecal = makeCanvasDecal('mat_orc_clan_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2420';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.78, h * 0.68);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.lineTo(w * 0.22, h * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.58);
        ctx.quadraticCurveTo(w * 0.26, h * 0.28, w * 0.40, h * 0.34);
        ctx.lineTo(w * 0.38, h * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.70, h * 0.58);
        ctx.quadraticCurveTo(w * 0.74, h * 0.28, w * 0.60, h * 0.34);
        ctx.lineTo(w * 0.62, h * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.50, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.06,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironjaw_green;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_orc_cloth) matByName.mat_orc_cloth.color.set(p.cloth);
        if (matByName.mat_orc_leather) matByName.mat_orc_leather.color.set(p.leather);
        if (matByName.mat_orc_iron) matByName.mat_orc_iron.color.set(p.iron);
        if (matByName.mat_orc_brass) matByName.mat_orc_brass.color.set(p.brass);
        if (matByName.mat_orc_bone) matByName.mat_orc_bone.color.set(p.bone);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_orc_rune) {
            matByName.mat_orc_rune.color.set(r);
            setDayEmissive(matByName.mat_orc_rune, r, 0.25);
            setNightEmissive(matByName.mat_orc_rune, r, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5,
        waistTuck: 0.84, hipFlare: 0.96
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.074 * S * 1.35);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, L.pelvisD), 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const jerkinGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.88, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 42, lapelFlare: 0.012 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_jerkin', jerkinGeo, matLeather)));
    jerkinGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.018 * S
    }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('orc_cuirass', cuirassGeo, matIron));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.082 * S, 0.026 * S, 0.012 * S, 2, 2.4), 0.14);
    const buckleFrame = makeMesh('orc_belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const beltRuneGeo = makeRoundedBox(0.042 * S, 0.038 * S, 0.018 * S, 0.008 * S, 2, 2.5);
    const beltRune = makeMesh('orc_belt_rune_gem', beltRuneGeo, matRune, false);
    beltRune.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(beltRune);
    beltRuneGeo.dispose();

    for (const [idx, ang] of [-0.52, 0.52].entries()) {
        const rivPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, ang, 0.003 * S);
        const riv = makeMesh(`orc_belt_rivet_${idx === 0 ? 'r' : 'l'}`, new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.012 * S, 8), matBrass, false);
        riv.position.set(rivPos[0], rivPos[1], rivPos[2]);
        riv.rotation.set(Math.PI * 0.5, 0, -ang);
        trunk.torsoPivot.add(riv);
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.95, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.13 * S, -1.05, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.056 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    const bandolier = markNamedPart(makeMesh('orc_bandolier', bandolierGeo, matCloth));
    bandolier.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(bandolier);
    bandolierGeo.dispose();

    const medalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.0, 0.012 * S);
    const rMedal = 0.052 * S;
    const medalGeo = makeLatheProfile([
        [0, -0.010 * S], [rMedal, -0.010 * S], [rMedal * 1.04, 0], [rMedal * 0.94, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const medalMesh = makeMesh('orc_clan_medallion', medalGeo, matBrass);
    medalMesh.rotation.x = Math.PI * 0.5;
    medalMesh.position.set(medalPos[0], trunk.toUpperTorsoY(medalPos[1]), medalPos[2]);
    trunk.upperTorsoHost.add(medalMesh);
    medalGeo.dispose();

    const decalD = rMedal * 1.68;
    mountSurfaceDecal('orc_clan_decal', medalMesh, matClanDecal, [decalD, decalD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const fangGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0.004 * S], [0.009 * S, 0.032 * S], [0.003 * S, 0.054 * S], [0, 0.060 * S]
    ], 8);
    for (const [idx, u] of [0.34, 0.58].entries()) {
        const fy = L.torsoH * (0.28 + u * 0.52);
        const fangPos = torsoSpec.evalOuterSurfaceAt(fy, (u - 0.46) * 1.35, 0.020 * S);
        const fang = makeMesh(`orc_bandolier_fang_${idx + 1}`, fangGeo, matBone);
        fang.position.set(fangPos[0], trunk.toUpperTorsoY(fangPos[1]), fangPos[2]);
        fang.rotation.set(Math.PI * 0.82, 0, (idx === 0 ? 0.35 : -0.25));
        trunk.upperTorsoHost.add(fang);
    }
    fangGeo.dispose();

    const backZ = -(L.torsoD * 0.5 + 0.032 * S);
    const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.72, 0.048 * S, 0.044 * S, 0.012 * S, 2, 2.3), 0.12);
    const rackBar = markNamedPart(makeMesh('orc_back_rack_bar', rackBarGeo, matIron));
    rackBar.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.76), backZ);
    trunk.upperTorsoHost.add(rackBar);
    rackBarGeo.dispose();

    const peltRollGeo = makeLatheProfile([
        [0, -L.torsoW * 0.34], [0.038 * S, -L.torsoW * 0.32], [0.044 * S, 0],
        [0.038 * S, L.torsoW * 0.32], [0, L.torsoW * 0.34]
    ], 12);
    const peltRoll = makeMesh('orc_back_pelt_roll', peltRollGeo, matCloth);
    peltRoll.rotation.z = Math.PI * 0.5;
    peltRoll.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), backZ - 0.012 * S);
    trunk.upperTorsoHost.add(peltRoll);
    peltRollGeo.dispose();

    const backPlateGeo = makeRoundedBox(0.11 * S, 0.12 * S, 0.036 * S, 0.016 * S, 2, 2.4, 0.85);
    const backPlate = makeMesh('orc_back_skull_plate', backPlateGeo, matBone);
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.76), backZ - 0.022 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const totemPts = [
            [sgn * L.torsoW * 0.28, trunk.toUpperTorsoY(L.torsoH * 0.74), backZ],
            [sgn * L.torsoW * 0.36, trunk.toUpperTorsoY(L.torsoH * 0.94), backZ - 0.028 * S],
            [sgn * L.torsoW * 0.42, trunk.toUpperTorsoY(L.torsoH * 1.12), backZ - 0.048 * S]
        ];
        const totemGeo = makeTaperedTube(totemPts, [0.022 * S, 0.017 * S, 0.006 * S], 8, 8);
        trunk.upperTorsoHost.add(makeMesh(`orc_back_totem_${side}`, totemGeo, matBone));
        totemGeo.dispose();
    }

    const loinGeo = makeSubdividedSheet(0.15 * S, 0.25 * S, 0.014 * S, {
        segX: 4, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.022 * S, centered: false
    });
    const loinMesh = makeMesh('orc_front_loincloth', loinGeo, matCloth);
    loinMesh.position.set(0, 0.045 * S, L.pelvisD * 0.5 + 0.014 * S);
    trunk.hipsPivot.add(loinMesh);
    loinGeo.dispose();

    const tassetPivot = makeBonePivot('tasset_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 32] }
    });
    const tassetGeo = makeSubdividedSheet(0.24 * S, 0.28 * S, 0.014 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.24, curveZ: -0.045 * S, wrapCurvX: 1.2, centered: false
    });
    const tassetRig = bindAutoSkinByAxis('orc_rear_tasset', tassetGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tasset', axis: 'y', invert: true, pinRoot: true, parent: tassetPivot
    });
    tassetGeo.dispose();
    for (const b of tassetRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 35], z: [-15, 15] } });
    }

    const pouchPos = [pelvisW * 0.5 + 0.018 * S, 0.03 * S, 0.02 * S];
    const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.075 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = makeMesh('orc_hip_pouch_l', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.074 * S, 0.036 * S, 0.080 * S, 0.010 * S, 2, 2.3);
    const flapMesh = makeMesh('orc_hip_pouch_flap', flapGeo, matCloth);
    flapMesh.position.set(pouchPos[0] + 0.004 * S, pouchPos[1] + 0.034 * S, pouchPos[2]);
    trunk.hipsPivot.add(flapMesh);
    flapGeo.dispose();

    const pBuckleGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const pBuckle = makeMesh('orc_hip_pouch_buckle', pBuckleGeo, matBrass, false);
    pBuckle.position.set(pouchPos[0] + 0.036 * S, pouchPos[1] + 0.014 * S, pouchPos[2]);
    trunk.hipsPivot.add(pBuckle);
    pBuckleGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const torcPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = -Math.PI * 0.85 + (i / 12) * Math.PI * 1.70;
        torcPts.push([Math.sin(a) * 0.082 * S, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), Math.cos(a) * 0.078 * S]);
    }
    const torcGeo = makeTaperedTube(torcPts, 0.014 * S, 12, 8);
    trunk.upperTorsoHost.add(makeMesh('orc_neck_torc', torcGeo, matIron));
    torcGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: eyeHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matSkin, teeth: matBone },
        { headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-18, 18], z: [-15, 15] }
        });
        const earPts = [
            [0, 0, 0],
            [sgn * 0.052 * S, 0.014 * S, -0.018 * S],
            [sgn * 0.098 * S, 0.036 * S, -0.042 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.024 * S, 0.018 * S, 0.005 * S], 8, 8, { profile: 'ribbon', aspect: 1.45, normalHint: [0, 1, 0] });
        earPivot.add(makeMesh(`orc_ear_${side}`, earGeo, matSkin));
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 12);
            const earCuff = makeMesh('orc_ear_cuff_l', cuffGeo, matBrass, false);
            earCuff.position.set(sgn * 0.056 * S, 0.016 * S, -0.020 * S);
            earCuff.rotation.set(0.2, 0.4, 0.3);
            earPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    if (headgearStyle === 'mohawk') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else if (headgearStyle === 'topknot') {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.07, crownExpand: 1.09, faceOpenHalfWDeg: 62,
            faceTopElevDeg: 24, browPeak: 0.016 * S, crownRidge: 0.016 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('orc_war_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const hornLAnchor = evalVinylHeadPoint(L.headH, 68, 34, 0.014 * S);
        const hornLPts = [
            [hornLAnchor[0], hornLAnchor[1] + L.headH * 0.46, hornLAnchor[2]],
            [hornLAnchor[0] + 0.085 * S, hornLAnchor[1] + L.headH * 0.46 + 0.042 * S, hornLAnchor[2] + 0.020 * S],
            [hornLAnchor[0] + 0.125 * S, hornLAnchor[1] + L.headH * 0.46 + 0.135 * S, hornLAnchor[2] + 0.068 * S]
        ];
        const hornLGeo = makeTaperedTube(hornLPts, [0.032 * S, 0.022 * S, 0.005 * S], 10, 10);
        trunk.headPivot.add(makeMesh('orc_helm_horn_l', hornLGeo, matBone));
        hornLGeo.dispose();

        const hornRAnchor = evalVinylHeadPoint(L.headH, -68, 34, 0.014 * S);
        const hornRPts = [
            [hornRAnchor[0], hornRAnchor[1] + L.headH * 0.46, hornRAnchor[2]],
            [hornRAnchor[0] - 0.072 * S, hornRAnchor[1] + L.headH * 0.46 + 0.036 * S, hornRAnchor[2] + 0.018 * S],
            [hornRAnchor[0] - 0.095 * S, hornRAnchor[1] + L.headH * 0.46 + 0.084 * S, hornRAnchor[2] + 0.038 * S]
        ];
        const hornRGeo = makeTaperedTube(hornRPts, [0.032 * S, 0.022 * S, 0.014 * S], 8, 10);
        trunk.headPivot.add(makeMesh('orc_helm_horn_r_broken', hornRGeo, matBone));
        hornRGeo.dispose();
    }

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

        const bracerGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        }), 0.12);
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matIron));
        bracerGeo.dispose();

        const rimGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.16, yEndFrac: 0.30, clearance: 0.022 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_rim_${side}`, rimGeo, matBrass));
        rimGeo.dispose();

        const bSpikeGeo = new THREE.ConeGeometry(0.013 * S, 0.036 * S, 6);
        const bSpike = makeMesh(`bracer_spike_${side}`, bSpikeGeo, matBone, false);
        bSpike.position.set(sgn * 0.066 * S, -L.lowerArmLen * 0.42, 0);
        bSpike.rotation.z = -sgn * Math.PI * 0.5;
        arm.lowerAttachFrame.add(bSpike);
        bSpikeGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.06
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pOffset = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, { rot: [0, 0, 0] });
            const tierBoost = pauldronsTier === 3 ? 1.24 : 1.0;
            const pW = 0.145 * S * tierBoost;
            const pH = 0.155 * S * tierBoost;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.5 / Math.max(0.06, pW), 1.4 / Math.max(0.06, pH), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pOffset.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.92, 0.024 * S, pH * 0.88, 0.008 * S, 2, 2.3);
            const pRim = makeMesh(`pauldron_rim_${side}`, pRimGeo, matBrass);
            pRim.rotation.set(0, 0, -sgn * 0.44);
            pRim.position.set(sgn * (pW * 0.42), -0.012 * S, 0);
            pOffset.add(pRim);
            pRimGeo.dispose();

            if (side === 'l' || pauldronsTier === 3) {
                const rSpike = 0.018 * S * tierBoost;
                const spikeGeo = makeLatheProfile([
                    [0, 0], [rSpike, 0.004 * S], [rSpike * 0.65, 0.048 * S * tierBoost], [0, 0.095 * S * tierBoost]
                ], 8);
                for (const [sIdx, zOff] of [-0.032 * S, 0.032 * S].entries()) {
                    const sp = makeMesh(`pauldron_spike_${side}_${sIdx + 1}`, spikeGeo, matBone);
                    sp.position.set(sgn * (pW * 0.38), 0.042 * S, zOff);
                    sp.rotation.set(zOff > 0 ? 0.22 : -0.22, 0, -sgn * 0.55);
                    pOffset.add(sp);
                }
                spikeGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.076 * S, rJoint: 0.062 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, 0.042 * S, 0.016 * S, 2, 2.3), 0.12);
        const kneePad = makeMesh(`kneepad_${side}`, kneeGeo, matIron);
        kneePad.position.set(0, -0.015 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S * 1.05, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), -(L.torsoD * 0.54)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : trunk.headPivot, [0, 0, 0.16 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.04 * S], [0.25, 0, 0.18], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0], pouchPos[1] + 0.02 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_orc_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
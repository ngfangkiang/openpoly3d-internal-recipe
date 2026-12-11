// Asset: demon_lord | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Abyssal Demon Lord with hybrid soft-rigging, curved horns, tusked jaw morphs,
// skinned demon tail, tiered dread-pauldrons, and toggleable articulated bat-dragon wings.

export const meta = {
    id: 'demon_lord',
    name: 'Abyssal Demon Lord',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'boss_character'],
    sceneTags: ['character', 'demon', 'boss', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'infernal_crimson', options: ['infernal_crimson', 'abyssal_obsidian', 'void_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        hasWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Infernal Overlord', values: { colorway: 'infernal_crimson', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, hasWings: true, nightMode: false, scale: 1.05 } },
        compact_min: { label: 'Lesser Fiend', values: { colorway: 'infernal_crimson', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, hasWings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Abyssal Titan', values: { colorway: 'abyssal_obsidian', accentColor: '#FF6B2B', buildWidth: 1.32, pauldronsTier: 3, hasWings: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Hellfire Awakened', values: { colorway: 'void_amethyst', accentColor: '#FF3B6B', buildWidth: 1.22, pauldronsTier: 2, hasWings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wingless Warlord', values: { colorway: 'abyssal_obsidian', accentColor: '#00E5FF', buildWidth: 1.28, pauldronsTier: 2, hasWings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hellfire_greatsword', 'abyssal_war_throne', 'volcanic_obsidian_altar', 'infernal_soul_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['infernal_crimson', 'abyssal_obsidian', 'void_amethyst'], 'infernal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 3);
    const hasWings = options.hasWings !== undefined ? Boolean(options.hasWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.05);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasWings, nightMode, scale: S });

    const PALETTES = {
        infernal_crimson: {
            skin: '#B83A3A', armor: '#2A2E38', trim: '#D4A24C', cloth: '#5E1E2B',
            leather: '#3E2822', horn: '#332D30', wingMem: '#7A242D', hair: '#26242E', glow: '#FF6A1A'
        },
        abyssal_obsidian: {
            skin: '#5C5E70', armor: '#242832', trim: '#9AA8B8', cloth: '#2D3A4F',
            leather: '#2C262B', horn: '#D8CEBE', wingMem: '#3B4054', hair: '#1F232E', glow: '#00E5FF'
        },
        void_amethyst: {
            skin: '#764B7A', armor: '#282236', trim: '#D9A754', cloth: '#3B1F4A',
            leather: '#352333', horn: '#2B2433', wingMem: '#5A2D66', hair: '#241D30', glow: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.infernal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.465 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        pelvisD: 0.215 * S
    });

    const matSkin = makeMat('mat_demon_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.03 });
    const matArmor = makeMat('mat_demon_armor', 'metal_hardware', { color: pal.armor, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.32 });
    const matTrim = makeMat('mat_demon_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.38 });
    const matCloth = makeMat('mat_demon_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_demon_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matHorn = makeMat('mat_demon_horn', 'stone_mineral', { color: pal.horn, roughness: 0.54, metalness: 0.06, microKind: 'horn_bone' });
    const matWingMem = makeMat('mat_demon_wing_mem', 'cloth_accent', { color: pal.wingMem, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', side: THREE.DoubleSide });
    const matHair = makeMat('mat_demon_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGlow = makeMat('mat_demon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_demon_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.40;
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r);
        ctx.lineTo(cx + r * 0.72, cy);
        ctx.lineTo(cx, cy + r);
        ctx.lineTo(cx - r * 0.72, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.28);
        ctx.lineTo(cx + r * 0.16, cy);
        ctx.lineTo(cx, cy + r * 0.28);
        ctx.lineTo(cx - r * 0.16, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        width: 256, height: 256, roughness: 0.38, metalness: 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.infernal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_demon_skin) matByName.mat_demon_skin.color.set(p.skin);
        if (matByName.mat_demon_armor) matByName.mat_demon_armor.color.set(p.armor);
        if (matByName.mat_demon_trim) matByName.mat_demon_trim.color.set(p.trim);
        if (matByName.mat_demon_cloth) matByName.mat_demon_cloth.color.set(p.cloth);
        if (matByName.mat_demon_leather) matByName.mat_demon_leather.color.set(p.leather);
        if (matByName.mat_demon_horn) matByName.mat_demon_horn.color.set(p.horn);
        if (matByName.mat_demon_wing_mem) matByName.mat_demon_wing_mem.color.set(p.wingMem);
        if (matByName.mat_demon_hair) matByName.mat_demon_hair.color.set(p.hair);
        if (matByName.mat_demon_glow) {
            matByName.mat_demon_glow.color.set(g);
            setDayEmissive(matByName.mat_demon_glow, g, 0.35);
            setNightEmissive(matByName.mat_demon_glow, g, 1.55);
        }
        if (matByName.mat_demon_sigil) {
            setDayEmissive(matByName.mat_demon_sigil, g, 0.18);
            setNightEmissive(matByName.mat_demon_sigil, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, L.pelvisD), 0.042 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('demon_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.90, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('demon_under_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('demon_dread_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('demon_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const chestFrontPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const bezelGeo = makeBeveledExtrude([[0, 0.052 * S], [0.044 * S, 0.016 * S], [0.032 * S, -0.048 * S], [0, -0.062 * S], [-0.032 * S, -0.048 * S], [-0.044 * S, 0.016 * S]], 0.022 * S, 0.005 * S);
    const coreBezel = makeMesh('chest_core_bezel', bezelGeo, matTrim);
    coreBezel.position.set(chestFrontPt[0], trunk.toUpperTorsoY(chestFrontPt[1]), chestFrontPt[2] - 0.004 * S);
    trunk.upperTorsoHost.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestFrontPt[0], trunk.toUpperTorsoY(chestFrontPt[1]), chestFrontPt[2] + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
    const coreGem = markNamedPart(makeMesh('soul_furnace_core', coreGemGeo, matGlow, false));
    coreGem.scale.set(0.88, 1.25, 0.65);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const bucklePt = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.072 * S, 0.056 * S, 0.026 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = makeMesh('demon_belt_buckle', buckleGeo, matTrim);
    buckleMesh.position.set(bucklePt[0], bucklePt[1], bucklePt[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.68, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const claspPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, 0.34, 0.016 * S);
    const claspGeo = makeLatheProfile([[0, -0.008 * S], [0.022 * S, -0.008 * S], [0.024 * S, 0.005 * S], [0.014 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const claspMesh = makeMesh('bandolier_clasp', claspGeo, matTrim);
    claspMesh.rotation.x = Math.PI * 0.5;
    claspMesh.position.set(claspPt[0], claspPt[1], claspPt[2]);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    const pouchPt = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.25, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.052 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = makeMesh('war_belt_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPt[0], pouchPt[1], pouchPt[2]);
    pouchMesh.rotation.y = -0.35;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const rearTabardPivot = makeBonePivot('tabard_rear_pivot', trunk.hipsPivot, [0, 0.048 * S, -(L.pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 42], z: [-18, 18] }
    });
    const rearTabardGeo = makeSubdividedSheet(0.26 * S * buildWidth, 0.38 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.18,
        curveZ: -0.045 * S, wrapCurvX: 1.35, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    bindAutoSkinByAxis('demon_rear_tabard', rearTabardGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tabard_rear', axis: 'y', invert: true, pinRoot: true, parent: rearTabardPivot
    });
    rearTabardGeo.dispose();

    const frontTabardGeo = makeSubdividedSheet(0.14 * S, 0.30 * S, 0.014 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.85, bottomWidthRatio: 0.62,
        curveZ: 0.025 * S, wrapCurvX: 0.45, centered: false
    });
    const frontTabard = markNamedPart(makeMesh('demon_front_tabard', frontTabardGeo, matCloth));
    frontTabard.position.set(0, 0.04 * S, L.pelvisD * 0.5 + 0.018 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    mountSurfaceDecal('demon_tabard_sigil', frontTabard, matSigilDecal, [0.105 * S, 0.135 * S], {
        face: '+z', surfaceOffset: 0.005, offsetUV: [0, -0.03 * S], conformToSurface: 'auto'
    });

    const neckGeo = new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0.068 * S, -0.028 * S], [0.105 * S, -0.022 * S], [0.112 * S, 0.008 * S],
        [0.094 * S, 0.028 * S], [0.068 * S, 0.024 * S], [0.068 * S, -0.028 * S]
    ], 16, [1.06, 1.0, 0.96]);
    const gorgetMesh = markNamedPart(makeMesh('demon_iron_gorget', gorgetGeo, matArmor));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('demon_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, scleraColor: '#1E1A22',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const bInner = evalVinylHeadPoint(L.headH, sgn * 10, 9, 0.004 * S);
        const bOuter = evalVinylHeadPoint(L.headH, sgn * 31, 16, 0.004 * S);
        const browGeo = makeTaperedTube([bInner, bOuter], [0.011 * S, 0.007 * S], 6, 8);
        const browMesh = makeMesh(`demon_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();

        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.012 * S);
        const earMid = [earBase[0] + sgn * 0.052 * S, earBase[1] + 0.016 * S, earBase[2] - 0.020 * S];
        const earTip = [earBase[0] + sgn * 0.095 * S, earBase[1] + 0.042 * S, earBase[2] - 0.042 * S];
        const earGeo = makeTaperedTube([earBase, earMid, earTip], [0.022 * S, 0.015 * S, 0.004 * S], 8, 8, { profile: 'blade_lock', aspect: 1.35 });
        const earMesh = makeMesh(`demon_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin);
        earMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();

        if (sgn > 0) {
            const earRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 12);
            const earRing = makeMesh('demon_ear_cuff_l', earRingGeo, matTrim);
            earRing.position.set(earMid[0], L.headH * 0.46 + earMid[1], earMid[2]);
            earRing.rotation.set(0.3, 0.6, 0);
            trunk.headPivot.add(earRing);
            earRingGeo.dispose();
        }
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, nose: matSkin, lip: matLeather, teeth: matHorn
    }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'feral_snout' ? 'feral_snout' : 'feral_snout',
        mouthStyle: 'tusked_jaw'
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const h0 = evalVinylHeadPoint(L.headH, sgn * 36, 40, -0.015 * S);
        const h1 = [h0[0] + sgn * 0.075 * S, h0[1] + 0.055 * S, h0[2] - 0.020 * S];
        const h2 = [h0[0] + sgn * 0.145 * S, h0[1] + 0.145 * S, h0[2] - 0.012 * S];
        const h3 = [h0[0] + sgn * 0.118 * S, h0[1] + 0.255 * S, h0[2] + (sgn > 0 ? 0.048 * S : 0.032 * S)];
        const hornRadii = sgn > 0
            ? [0.038 * S, 0.030 * S, 0.019 * S, 0.005 * S]
            : [0.038 * S, 0.029 * S, 0.017 * S, 0.007 * S];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube([h0, h1, h2, h3], hornRadii, 16, 10), 0.08);
        const hornMesh = markNamedPart(makeMesh(`demon_horn_${tag}`, hornGeo, matHorn));
        hornMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hornMesh);
        hornGeo.dispose();

        const bandPts = sgn > 0 ? [h1, h2] : [h1];
        for (const [bIdx, bp] of bandPts.entries()) {
            const bandR = bIdx === 0 ? 0.031 * S : 0.021 * S;
            const bandGeo = new THREE.TorusGeometry(bandR, 0.006 * S, 8, 14);
            const bandMesh = makeMesh(`horn_band_${tag}_${bIdx + 1}`, bandGeo, matTrim);
            bandMesh.position.set(bp[0], L.headH * 0.46 + bp[1], bp[2]);
            bandMesh.rotation.set(0.45, sgn * 0.55, sgn * 0.65);
            trunk.headPivot.add(bandMesh);
            bandGeo.dispose();
        }
    }

    if (pauldronsTier >= 2) {
        const crownRingPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (360 * i) / 16;
            const pt = evalVinylHeadPoint(L.headH, az, 32, 0.012 * S);
            crownRingPts.push(pt);
        }
        const crownGeo = makeTaperedTube(crownRingPts, 0.012 * S, 24, 8, { closed: true, profile: 'd_trim' });
        const crownMesh = markNamedPart(makeMesh('demon_iron_crown', crownGeo, matArmor));
        crownMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crownMesh);
        crownGeo.dispose();

        for (const [spIdx, azDeg] of [-26, 0, 26].entries()) {
            const spBase = evalVinylHeadPoint(L.headH, azDeg, 33, 0.010 * S);
            const spH = azDeg === 0 ? 0.082 * S : 0.056 * S;
            const spTip = [spBase[0] * 1.06, spBase[1] + spH, spBase[2] * 1.04];
            const spGeo = makeTaperedTube([spBase, spTip], [0.013 * S, 0.003 * S], 6, 6);
            const spMesh = makeMesh(`crown_spire_${spIdx + 1}`, spGeo, matTrim);
            spMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(spMesh);
            spGeo.dispose();
        }
        const cGemPos = evalVinylHeadPoint(L.headH, 0, 34, 0.020 * S);
        const cGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        const cGem = makeMesh('crown_rune_gem', cGemGeo, matGlow, false);
        cGem.position.set(cGemPos[0], L.headH * 0.46 + cGemPos[1], cGemPos[2]);
        trunk.headPivot.add(cGem);
        cGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`demon_bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const elbowSpikeGeo = makeTaperedTube([[sgn * 0.052 * S, -0.025 * S, -0.015 * S], [sgn * 0.095 * S, 0.012 * S, -0.045 * S]], [0.015 * S, 0.004 * S], 6, 8);
        arm.lowerAttachFrame.add(makeMesh(`bracer_spike_${side}`, elbowSpikeGeo, matTrim));
        elbowSpikeGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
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
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.12);
            const pH = 0.145 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.70 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`demon_pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pSpikeGeo = makeTaperedTube([
                [sgn * (pW * 0.45), 0.032 * S, 0],
                [sgn * (pW * 0.85), 0.105 * S, -0.012 * S]
            ], [0.020 * S, 0.004 * S], 8, 8);
            pPivot.add(makeMesh(`pauldron_horn_${side}`, pSpikeGeo, matHorn));
            pSpikeGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.76, pH * 0.72, 0.018 * S, 2.5 / Math.max(0.05, pW * 0.76), 1.3 / Math.max(0.05, pH * 0.72), { oval: 0.74 }), 0.12);
                const subMesh = makeMesh(`pauldron_tier3_cap_${side}`, subGeo, matTrim);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.32);
                subMesh.position.set(sgn * (pW * 0.24), 0.052 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();

                const pGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
                const pGem = makeMesh(`pauldron_rune_${side}`, pGemGeo, matGlow, false);
                pGem.position.set(sgn * (pW * 0.46), 0.036 * S, 0.042 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.44,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        }), 0.10);
        leg.lowerAttachFrame.add(makeMesh(`demon_greave_${side}`, greaveGeo, matArmor));
        greaveGeo.dispose();

        const kneeBossGeo = makeBeveledExtrude([[0, 0.032 * S], [0.026 * S, 0], [0, -0.028 * S], [-0.026 * S, 0]], 0.018 * S, 0.004 * S);
        const kneeBoss = makeMesh(`demon_knee_boss_${side}`, kneeBossGeo, matTrim);
        kneeBoss.position.set(0, -0.022 * S, 0.068 * S);
        leg.lowerAttachFrame.add(kneeBoss);
        kneeBossGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matArmor, hardware: matTrim
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.pelvisD * 0.44)], {
        role: 'tail_base', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.05 * S, -0.14 * S],
        [0.04 * S, -0.09 * S, -0.30 * S],
        [0.09 * S, -0.02 * S, -0.44 * S],
        [0.06 * S, 0.09 * S, -0.52 * S]
    ];
    const tailRig = makeSkinnedTube('demon_tail', tailPts, [0.036 * S, 0.028 * S, 0.020 * S, 0.014 * S, 0.009 * S], matSkin, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 10
    });
    const spadeGeo = makeBeveledExtrude([
        [0, 0.055 * S], [0.042 * S, -0.012 * S], [0.014 * S, -0.045 * S],
        [0, -0.028 * S], [-0.014 * S, -0.045 * S], [-0.042 * S, -0.012 * S]
    ], 0.014 * S, 0.003 * S);
    const tailSpade = markNamedPart(makeMesh('demon_tail_spade', spadeGeo, matHorn));
    tailSpade.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailSpade.rotation.set(-Math.PI * 0.35, 0, 0);
    tailRig.tipBone.add(tailSpade);
    spadeGeo.dispose();

    if (hasWings) {
        const wingHubBone = makeBonePivot('wing_hub_bone', trunk.upperTorsoHost, [
            0, trunk.toUpperTorsoY(L.torsoH * 0.72), -(L.torsoD * 0.48 + 0.018 * S)
        ], {
            role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-12, 12] }
        });

        const hubBridgeGeo = makeRoundedBox(0.18 * S, 0.10 * S, 0.052 * S, 0.016 * S, 2, 2.3);
        wingHubBone.add(makeMesh('wing_dorsal_hub', hubBridgeGeo, matArmor));
        hubBridgeGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const chain = makeBackMountWingChain(side, wingHubBone, {
                space: 'humanoid_back', wingType: 'bat_dragon', scale: S,
                scapulaHalfW: 0.08 * S, humerusLength: 0.24 * S, radiusLength: 0.28 * S,
                manusLength: 0.36 * S, foldAmount: 0.16
            });

            makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.024 * S, 0.019 * S], matSkin, {
                embed: 0.016 * S, radialSeg: 8, parent: chain.shoulderHost
            });
            makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.019 * S, 0.015 * S], matSkin, {
                embed: 0.014 * S, radialSeg: 8, parent: chain.elbowHost
            });

            const clawGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.022 * S, 0.068 * S, 0.028 * S]], [0.013 * S, 0.003 * S], 6, 8);
            chain.wristHost.add(makeMesh(`wing_thumb_claw_${side}`, clawGeo, matHorn));
            clawGeo.dispose();

            for (const [fIdx, spar] of chain.fingerSparsInWrist.entries()) {
                const rBase = spar.isLeadingEdge ? 0.015 * S : 0.011 * S;
                const rTip = spar.isLeadingEdge ? 0.004 * S : 0.003 * S;
                makeStrutBetween(`wing_spar_${side}_${fIdx + 1}`, spar.start, spar.end, [rBase, rTip], matHorn, {
                    embed: 0.012 * S, radialSeg: 6, parent: chain.wristHost
                });
            }

            makeSkinnedWingMembrane(`demon_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matWingMem, {
                parent: wingHubBone, segU: 12, segV: 6, scallopDepth: 0.15, camber: 0.04,
                expectedNormal: chain.wingPlaneNormal, receiveShadow: false
            });
        }
    } else {
        const mantleOffset = makeOffsetGroup(trunk.upperTorsoHost, 'dorsal_spine_mantle', [0, 0, 0], [0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.50)]);
        for (let i = 0; i < 3; i++) {
            const plateY = (0.12 - i * 0.088) * S;
            const plateW = (0.20 - i * 0.028) * S * buildWidth;
            const spinePlateGeo = makeRoundedBox(plateW, 0.064 * S, 0.036 * S, 0.010 * S, 2, 2.3);
            const spinePlate = makeMesh(`dorsal_spine_plate_${i + 1}`, spinePlateGeo, matArmor);
            spinePlate.position.set(0, plateY, -0.008 * S);
            mantleOffset.add(spinePlate);
            spinePlateGeo.dispose();

            const spineStudGeo = makeTaperedTube([[0, plateY, -0.016 * S], [0, plateY + 0.028 * S, -0.068 * S]], [0.012 * S, 0.003 * S], 6, 6);
            mantleOffset.add(makeMesh(`dorsal_spine_spike_${i + 1}`, spineStudGeo, matTrim));
            spineStudGeo.dispose();
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.54)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', faceRes && faceRes.jawPivot ? faceRes.jawPivot : trunk.headPivot, [0, 0, 0.095 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, -0.02 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_r', trunk.hipsPivot, [-(pelvisW * 0.50), 0.05 * S, 0.04 * S], [0, -Math.PI * 0.4, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_demon_lord_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
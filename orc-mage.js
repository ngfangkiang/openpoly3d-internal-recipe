// Asset: orc_mage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Orc Shaman Mage (vinyl_chibi humanoid, tusked jaw, arcane bone-totem back focal)

export const meta = {
    id: 'orc_mage',
    name: 'Orc Shaman Mage',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'spellcaster'],
    sceneTags: ['character', 'orc', 'mage', 'shaman', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fel_shaman', options: ['fel_shaman', 'frost_warlock', 'ember_mystic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.36, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mage_hood', options: ['mage_hood', 'bone_crown', 'topknot_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fel Shaman',
            values: { colorway: 'fel_shaman', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Initiate Mystic',
            values: { colorway: 'fel_shaman', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'topknot_bare', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Warlock',
            values: { colorway: 'ember_mystic', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'bone_crown', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Frost Ritual (Night)',
            values: { colorway: 'frost_warlock', accentColor: '#00E5FF', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'bone_crown', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ember Hooded Sage',
            values: { colorway: 'ember_mystic', accentColor: '#FF9E2C', buildWidth: 1.15, pauldronsTier: 3, headgearStyle: 'mage_hood', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orc_shaman_staff', 'arcane_spell_tome', 'tribal_totem_lantern', 'orc_war_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeVinylHead, makeHoodShell, bakeConvexEdgeHighlight, makeFaceted,
        evalVinylHeadPoint, makeBonePivot, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fel_shaman', 'frost_warlock', 'ember_mystic'], 'fel_shaman');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mage_hood', 'bone_crown', 'topknot_bare'], 'mage_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        fel_shaman: {
            robe: '#3B2E4A', robeTrim: '#5B3E6B', leather: '#5A3A22', skin: '#5E8A4C',
            hair: '#262A34', bone: '#EAE0CC', metal: '#D4A24C', iron: '#3A414A', wood: '#6E4726', rune: '#39FF88'
        },
        frost_warlock: {
            robe: '#2A3E5C', robeTrim: '#426089', leather: '#3F342E', skin: '#608476',
            hair: '#232833', bone: '#E4ECF2', metal: '#B8C4D0', iron: '#303844', wood: '#574336', rune: '#00E5FF'
        },
        ember_mystic: {
            robe: '#6E2B32', robeTrim: '#9B4138', leather: '#4D3122', skin: '#748446',
            hair: '#2B2322', bone: '#F0E2C8', metal: '#D8A24A', iron: '#3E3736', wood: '#693E22', rune: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.fel_shaman;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.222 * S,
        headRz: 0.206 * S,
        torsoH: 0.45 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.255 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.196 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.045 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_orc_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matRobeTrim = makeMat('mat_orc_robe_trim', 'cloth_accent', { color: pal.robeTrim, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_orc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_orc_bone', 'stone_mineral', { color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matWood = makeMat('mat_orc_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark' });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_orc_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matIron = makeMat('mat_orc_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_orc_vial_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matRune = makeMat('mat_orc_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.14,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.30,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    registerMaterialEffect(matRune, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

    const matRuneMedallion = makeCanvasDecal('mat_orc_rune_medallion', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#241D2E';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.56);
        ctx.lineTo(cx + rOuter * 0.44, cy + rOuter * 0.32);
        ctx.lineTo(cx - rOuter * 0.44, cy + rOuter * 0.32);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.25);
        ctx.lineTo(cx, cy + rOuter * 0.52);
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.arc(cx, cy - rOuter * 0.02, rOuter * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.32,
        emissive: runeHex, emissiveIntensity: nightMode ? 0.95 : 0.20,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fel_shaman;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_orc_robe) matByName.mat_orc_robe.color.set(p.robe);
        if (matByName.mat_orc_robe_trim) matByName.mat_orc_robe_trim.color.set(p.robeTrim);
        if (matByName.mat_orc_leather) matByName.mat_orc_leather.color.set(p.leather);
        if (matByName.mat_orc_bone) matByName.mat_orc_bone.color.set(p.bone);
        if (matByName.mat_orc_wood) matByName.mat_orc_wood.color.set(p.wood);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_orc_metal) matByName.mat_orc_metal.color.set(p.metal);
        if (matByName.mat_orc_iron) matByName.mat_orc_iron.color.set(p.iron);
        if (matByName.mat_orc_rune) {
            matByName.mat_orc_rune.color.set(r);
            setDayEmissive(matByName.mat_orc_rune, r, 0.30);
            setNightEmissive(matByName.mat_orc_rune, r, 1.40);
        }
        if (matByName.mat_orc_rune_medallion) {
            setDayEmissive(matByName.mat_orc_rune_medallion, r, 0.20);
            setNightEmissive(matByName.mat_orc_rune_medallion, r, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('orc_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const robeTunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.015 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('mage_robe_tunic', robeTunicGeo, matRobe)));
    robeTunicGeo.dispose();

    const chestMantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.54, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.016 * S
    });
    const chestMantle = markNamedPart(makeMesh('shaman_chest_mantle', chestMantleGeo, matRobeTrim));
    chestMantle.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestMantle);
    chestMantleGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_sash_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeLatheProfile([
        [0, -0.010 * S], [0.042 * S, -0.010 * S], [0.046 * S, 0], [0.042 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const buckleMesh = makeMesh('shaman_belt_medallion', buckleGeo, matMetal);
    buckleMesh.rotation.x = Math.PI * 0.5;
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('decal_belt_rune', buckleMesh, matRuneMedallion, [0.072 * S, 0.072 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    const tabardGeo = makeSubdividedSheet(0.14 * S, 0.34 * S, 0.014 * S, {
        segX: 5, segY: 8, topWidthRatio: 0.88, bottomWidthRatio: 1.12, curveZ: 0.035 * S, wrapCurvX: 0.5, centered: false
    });
    const frontTabard = makeMesh('mage_front_tabard', tabardGeo, matRobeTrim);
    frontTabard.position.set(0, 0.05 * S, pelvisD * 0.5 + 0.018 * S);
    trunk.hipsPivot.add(frontTabard);
    tabardGeo.dispose();

    const tabardHemGeo = makeRoundedBox(0.155 * S, 0.026 * S, 0.020 * S, 0.006 * S, 2, 2.4);
    const tabardHem = makeMesh('mage_tabard_trim', tabardHemGeo, matMetal);
    tabardHem.position.set(0, -0.285 * S, pelvisD * 0.5 + 0.052 * S);
    trunk.hipsPivot.add(tabardHem);
    tabardHemGeo.dispose();

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.06 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 38], z: [-15, 15] }
    });
    const coattailGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.44 * S, 0.016 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.86, bottomWidthRatio: 1.24, curveZ: -0.075 * S,
        wrapCurvX: 1.15, pleatAmp: 0.010 * S, pleatCount: 4, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('robe_coattail', coattailGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.28, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.042 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('arcane_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const rVial = 0.017 * S;
    for (const [idx, vFrac] of [0.68, 0.52].entries()) {
        const vAz = 0.46 - idx * 0.30;
        const vPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * vFrac, vAz, 0.022 * S);
        const vialGroup = makeOffsetGroup(trunk.torsoPivot, `potion_vial_${idx + 1}`, {
            pos: [vPos[0], vPos[1], vPos[2]], rot: [0.08, 0, -0.34]
        });
        const vBodyGeo = makeLatheProfile([
            [0, -0.028 * S], [rVial, -0.022 * S], [rVial, 0.012 * S], [rVial * 0.55, 0.026 * S], [rVial * 0.68, 0.032 * S], [0, 0.032 * S]
        ], 10);
        vialGroup.add(makeMesh(`vial_glass_${idx + 1}`, vBodyGeo, matGlass, false));
        vBodyGeo.dispose();
        const vCoreGeo = makeLatheProfile([
            [0, -0.022 * S], [rVial * 0.78, -0.016 * S], [rVial * 0.78, 0.008 * S], [0, 0.008 * S]
        ], 10);
        vialGroup.add(makeMesh(`vial_elixir_${idx + 1}`, vCoreGeo, matRune, false));
        vCoreGeo.dispose();
        const vCorkGeo = makeRoundedBox(rVial * 0.9, 0.014 * S, rVial * 0.9, 0.004 * S, 2, 2.2);
        const vCork = makeMesh(`vial_cork_${idx + 1}`, vCorkGeo, matWood, false);
        vCork.position.set(0, 0.036 * S, 0);
        vialGroup.add(vCork);
        vCorkGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.52, 0.026 * S);
    const pouchBodyGeo = makeRoundedBox(0.072 * S, 0.095 * S, 0.092 * S, 0.022 * S, 2, 2.3);
    const pouchBody = markNamedPart(makeMesh('hip_spell_pouch', pouchBodyGeo, matLeather));
    pouchBody.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchBody.rotation.z = 0.14;
    trunk.torsoPivot.add(pouchBody);
    pouchBodyGeo.dispose();
    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.032 * S, 0.006 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(pouchPos[0] - 0.032 * S, pouchPos[1] + 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarY = trunk.toUpperTorsoY(L.torsoH - 0.022 * S);
    const rNeckBead = 0.020 * S;
    for (let i = 0; i < 7; i++) {
        const ang = ((i - 3) / 3) * 1.18;
        const bx = Math.sin(ang) * 0.105 * S * buildWidth * 0.85;
        const bz = Math.cos(ang) * 0.105 * S + 0.022 * S;
        const isCenter = i === 3;
        const beadGeo = isCenter
            ? makeFaceted(makeLatheProfile([[0, -0.036 * S], [0.018 * S, -0.008 * S], [0.020 * S, 0.018 * S], [0, 0.024 * S]], 6))
            : makeRoundedBox(rNeckBead * 1.5, rNeckBead * 1.4, rNeckBead * 1.5, rNeckBead * 0.55, 2, 2.2);
        const beadMesh = makeMesh(`collar_bead_${i + 1}`, beadGeo, isCenter ? matRune : matBone, false);
        beadMesh.position.set(bx, collarY - (isCenter ? 0.022 * S : Math.cos(ang) * 0.014 * S), bz);
        trunk.upperTorsoHost.add(beadMesh);
        beadGeo.dispose();
    }

    const backY = trunk.toUpperTorsoY(L.torsoH * 0.68);
    const backZ = -(L.torsoD * 0.5 + 0.026 * S);
    const totemGroup = makeOffsetGroup(trunk.upperTorsoHost, 'back_totem_rack', { pos: [0, backY, backZ] });
    const yokeGeo = makeTaperedTube([
        [-0.17 * S, 0.06 * S, -0.01 * S], [-0.08 * S, 0.0, 0.005 * S], [0, -0.01 * S, 0.012 * S],
        [0.08 * S, 0.0, 0.005 * S], [0.17 * S, 0.06 * S, -0.01 * S]
    ], [0.014 * S, 0.022 * S, 0.026 * S, 0.022 * S, 0.014 * S], 12, 8);
    totemGroup.add(markNamedPart(makeMesh('totem_yoke', yokeGeo, matWood)));
    yokeGeo.dispose();

    for (const [idx, sgn] of [-1, 1].entries()) {
        const hornGeo = makeTaperedTube([
            [sgn * 0.14 * S, 0.04 * S, -0.006 * S],
            [sgn * 0.21 * S, 0.13 * S, -0.028 * S],
            [sgn * 0.18 * S, 0.22 * S, -0.045 * S]
        ], [0.020 * S, 0.014 * S, 0.005 * S], 10, 8);
        totemGroup.add(makeMesh(`totem_horn_${idx + 1}`, hornGeo, matBone));
        hornGeo.dispose();

        const charmGeo = makeRoundedBox(0.024 * S, 0.056 * S, 0.016 * S, 0.006 * S, 2, 2.2);
        const charm = makeMesh(`totem_charm_${idx + 1}`, charmGeo, matBone, false);
        charm.position.set(sgn * 0.13 * S, -0.05 * S, -0.016 * S);
        charm.rotation.z = sgn * 0.14;
        totemGroup.add(charm);
        charmGeo.dispose();
    }

    const corePivot = makeBonePivot('core_pivot', trunk.upperTorsoHost, [0, backY + 0.065 * S, backZ - 0.028 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
    });
    const crystalRingGeo = new THREE.TorusGeometry(0.054 * S, 0.009 * S, 8, 18);
    corePivot.add(makeMesh('totem_crystal_ring', crystalRingGeo, matMetal));
    crystalRingGeo.dispose();
    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, -0.042 * S], [0.024 * S, -0.006 * S], [0.022 * S, 0.014 * S], [0, 0.046 * S]
    ], 6));
    corePivot.add(markNamedPart(makeMesh('totem_arcane_core', crystalGeo, matRune, false)));
    crystalGeo.dispose();

    const headMesh = markNamedPart(makeMesh('orc_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, teeth: matBone
    }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle || 'feral_snout',
        mouthStyle: roleProfile.mouthStyle || 'tusked_jaw'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.010 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earPt[0], L.headH * 0.46 + earPt[1], earPt[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['z', 'y'],
            limitsDeg: { z: [-18, 18], y: [-15, 15] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.055 * S, 0.018 * S, -0.015 * S],
            [sgn * 0.105 * S, 0.044 * S, -0.036 * S]
        ], [0.030 * S, 0.020 * S, 0.005 * S], 10, 8, { profile: 'd_trim', aspect: 0.65, normalHint: [0, 0, 1] });
        earPivot.add(markNamedPart(makeMesh(`orc_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
            const earRing = makeMesh('orc_ear_ring_l', ringGeo, matMetal, false);
            earRing.position.set(0.062 * S, 0.012 * S, -0.018 * S);
            earRing.rotation.y = Math.PI * 0.38;
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    if (headgearStyle === 'mage_hood') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'topknot', matHair, { underHelmet: true, hasTail: false });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.14, crownExpand: 1.18, sideExpand: 1.14, backExpand: 1.16,
            faceOpenHalfWDeg: 56, browPeak: 0.034 * S, browOverhang: 0.028 * S,
            tailLength: 0.24 * S, tailDroop: 0.14 * S, foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('mage_deep_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const pinPt = evalVinylHeadPoint(L.headH, 0, 48, 0.068 * S);
        const pinGeo = makeFaceted(makeRoundedBox(0.036 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.2));
        const pinMesh = makeMesh('hood_brow_gem', pinGeo, matRune, false);
        pinMesh.position.set(pinPt[0], L.headH * 0.46 + pinPt[1], pinPt[2]);
        trunk.headPivot.add(pinMesh);
        pinGeo.dispose();
    } else if (headgearStyle === 'bone_crown') {
        const hairCrown = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matBone });
        hairCrown.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairCrown.group);

        const crownPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = (i / 16) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 36, 0.018 * S);
            crownPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(crownPts, 0.016 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('shaman_bone_circlet', circletGeo, matIron)));
        circletGeo.dispose();

        for (const [idx, sgn] of [-1, 1].entries()) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 42, 40, 0.014 * S);
            const by = L.headH * 0.46 + hBase[1];
            const hornGeo = makeTaperedTube([
                [hBase[0], by, hBase[2]],
                [hBase[0] + sgn * 0.065 * S, by + 0.062 * S, hBase[2] + 0.015 * S],
                [hBase[0] + sgn * 0.095 * S, by + 0.135 * S, hBase[2] - 0.012 * S]
            ], [0.022 * S, 0.015 * S, 0.005 * S], 10, 8);
            trunk.headPivot.add(makeMesh(`crown_horn_${idx + 1}`, hornGeo, matBone));
            hornGeo.dispose();
        }

        const cGemPt = evalVinylHeadPoint(L.headH, 0, 38, 0.032 * S);
        const cGemGeo = makeFaceted(makeLatheProfile([
            [0, -0.028 * S], [0.018 * S, 0], [0, 0.032 * S]
        ], 6));
        const cGem = makeMesh('crown_brow_crystal', cGemGeo, matRune, false);
        cGem.position.set(cGemPt[0], L.headH * 0.46 + cGemPt[1], cGemPt[2]);
        trunk.headPivot.add(cGem);
        cGemGeo.dispose();
    } else {
        const hairBare = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matMetal });
        hairBare.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairBare.group);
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

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.05, yEndFrac: 0.68, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`robe_sleeve_${side}`, sleeveGeo, matRobe));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.007 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`shaman_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(0.054 * S, 0.0075 * S, 8, 16);
        const bracerBand = makeMesh(`bracer_band_${side}`, bandGeo, matMetal, false);
        bracerBand.rotation.x = Math.PI * 0.5;
        bracerBand.position.set(0, -L.lowerArmLen * 0.72, 0);
        arm.lowerAttachFrame.add(bracerBand);
        bandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.88 + pauldronsTier * 0.11);
            const pH = 0.14 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / pW, 1.4 / pH, { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeRoundedBox(pW * 0.76, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4);
            const rimMesh = makeMesh(`pauldron_trim_${side}`, rimGeo, matMetal, false);
            rimMesh.position.set(sgn * (pW * 0.46), 0.012 * S, 0);
            rimMesh.rotation.z = -sgn * 0.40;
            pPivot.add(rimMesh);
            rimGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeTaperedTube([
                    [sgn * (pW * 0.36), 0.032 * S, 0],
                    [sgn * (pW * 0.62), 0.095 * S, -0.012 * S],
                    [sgn * (pW * 0.56), 0.155 * S, -0.025 * S]
                ], [0.022 * S, 0.014 * S, 0.004 * S], 10, 8);
                pPivot.add(makeMesh(`pauldron_tusk_${side}`, spikeGeo, matBone));
                spikeGeo.dispose();

                if (side === 'l') {
                    const pGemGeo = makeFaceted(makeRoundedBox(0.034 * S, 0.034 * S, 0.024 * S, 0.006 * S, 2, 2.2));
                    const pGem = makeMesh('pauldron_rune_l', pGemGeo, matRune, false);
                    pGem.position.set(pW * 0.38, 0.044 * S, 0.038 * S);
                    pGem.rotation.z = -0.35;
                    pPivot.add(pGem);
                    pGemGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matRobe, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const wrapGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.64, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, wrapGeo, matLeather));
        wrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.16 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.5 + 0.068 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.11 * S, 0.06 * S, 0.04 * S], [0, Math.PI * 0.4, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), -0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.01 * S, 0.08 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_orc_mage_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
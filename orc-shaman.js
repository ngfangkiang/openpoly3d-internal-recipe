// Asset: orc_shaman | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid (vinyl_chibi orc_monster)
// Features: Tusked jaw + 6-channel facial morphs, tribal totem drum, skull/hood headgear, skinned hide coattail

export const meta = {
    id: 'orc_shaman',
    name: 'Orc Shaman',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'orc', 'shaman', 'fantasy', 'tribal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_tribe', options: ['moss_tribe', 'ash_magma', 'frost_wolf'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.16, min: 1.0, max: 1.30, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'skull_crest', options: ['mohawk_braid', 'skull_crest', 'shaman_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Tribe Shaman', values: { colorway: 'moss_tribe', accentColor: '', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'skull_crest', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tribal Initiate', values: { colorway: 'moss_tribe', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'mohawk_braid', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ash War-Elder', values: { colorway: 'ash_magma', accentColor: '', buildWidth: 1.30, pauldronsTier: 3, headgearStyle: 'skull_crest', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Frost Spirit Seer', values: { colorway: 'frost_wolf', accentColor: '#00E5FF', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'shaman_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Magma Hooded Mystic', values: { colorway: 'ash_magma', accentColor: '#FF9E2C', buildWidth: 1.10, pauldronsTier: 3, headgearStyle: 'shaman_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['shaman_totem_staff', 'tribal_spirit_brazier', 'war_worg_mount', 'orc_totem_hut'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeSubdividedSheet, makeHoodShell, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, bindAutoSkinByAxis, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_tribe', 'ash_magma', 'frost_wolf'], 'moss_tribe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.0, 1.30, 1.16);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mohawk_braid', 'skull_crest', 'shaman_hood'], 'skull_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_tribe: {
            skin: '#5E8C4F', cloth: '#9E3B33', leather: '#4E3320', bone: '#E8DEC6',
            wood: '#6E4726', metal: '#C89A46', hair: '#282B33', gem: '#2EE6A6', iris: '#FF9E2C'
        },
        ash_magma: {
            skin: '#5C6958', cloth: '#B84A27', leather: '#382A24', bone: '#DFD3BE',
            wood: '#523421', metal: '#9C7A44', hair: '#241F1E', gem: '#FF9E2C', iris: '#FF5722'
        },
        frost_wolf: {
            skin: '#5A7C7E', cloth: '#3A4E7A', leather: '#3B3438', bone: '#EFEAE0',
            wood: '#5C4B42', metal: '#A8B5C2', hair: '#252A36', gem: '#00E5FF', iris: '#7AE7FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moss_tribe;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.225 * S,
        headRz: 0.208 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeckTop: 0.060 * S,
        rNeckBot: 0.068 * S,
        rDrum: 0.105 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCloth = makeMat('mat_shaman_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_shaman_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_shaman_bone', 'primary_surface', { color: pal.bone, roughness: 0.54, metalness: 0.04, microKind: 'horn_bone' });
    const matWood = makeMat('mat_shaman_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matMetal = makeMat('mat_shaman_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_shaman_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_shaman_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalDrumMat = makeCanvasDecal('decal_shaman_drum', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#D9C7A3';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E261E';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#3B2820';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * h * 0.28);
            ctx.lineTo(cx + Math.cos(a) * w * 0.41, cy + Math.sin(a) * h * 0.41);
            ctx.stroke();
        }
        ctx.fillStyle = '#9E3B33';
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.19);
        ctx.lineTo(cx + w * 0.14, cy);
        ctx.lineTo(cx, cy + h * 0.19);
        ctx.lineTo(cx - w * 0.14, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2EE6A6';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.065, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.02 });

    const decalTabardMat = makeCanvasDecal('decal_shaman_tabard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8DEC6';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.16);
        ctx.lineTo(w * 0.50, h * 0.34);
        ctx.lineTo(w * 0.80, h * 0.16);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.14);
        ctx.lineTo(w * 0.50, h * 0.84);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.62);
        ctx.lineTo(w * 0.50, h * 0.78);
        ctx.lineTo(w * 0.74, h * 0.62);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.48, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.80, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_tribe;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_shaman_cloth) matByName.mat_shaman_cloth.color.set(p.cloth);
        if (matByName.mat_shaman_leather) matByName.mat_shaman_leather.color.set(p.leather);
        if (matByName.mat_shaman_bone) matByName.mat_shaman_bone.color.set(p.bone);
        if (matByName.mat_shaman_wood) matByName.mat_shaman_wood.color.set(p.wood);
        if (matByName.mat_shaman_metal) matByName.mat_shaman_metal.color.set(p.metal);
        if (matByName.mat_shaman_hair) matByName.mat_shaman_hair.color.set(p.hair);
        if (matByName.mat_shaman_gem) {
            matByName.mat_shaman_gem.color.set(g);
            setDayEmissive(matByName.mat_shaman_gem, g, 0.30);
            setNightEmissive(matByName.mat_shaman_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 52, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_vest', vestGeo, matCloth)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.028 * S, 0.014 * S, 2, 2.4, 0.86), 0.10);
    const buckle = makeMesh('belt_totem_buckle', buckleGeo, matBone);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.006 * S);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const beltGemGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.2);
    const beltGem = makeMesh('belt_spirit_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1] + 0.004 * S, bucklePos[2] + 0.018 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const tabardGeo = makeRoundedBox(0.135 * S, 0.22 * S, 0.018 * S, 0.006 * S, 2, 2.3, 0.82);
    const tabardMesh = markNamedPart(makeMesh('loin_tabard_front', tabardGeo, matCloth));
    tabardMesh.position.set(0, -0.055 * S, Math.max(hipSlice.rz, 0.115 * S) + 0.014 * S);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.125 * S, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const tabardTrim = makeMesh('loin_tabard_trim', tabardTrimGeo, matMetal);
    tabardTrim.position.set(0, -0.155 * S, Math.max(hipSlice.rz, 0.115 * S) + 0.016 * S);
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    mountSurfaceDecal('decal_tabard_rune', tabardMesh, decalTabardMat, [0.10 * S, 0.14 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.hipsPivot
    });

    const robePivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(Math.max(hipSlice.rz, 0.105 * S) + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 38], y: [-18, 18], z: [-18, 18] }
    });
    const robeSheetGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.28 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.24,
        curveZ: -0.045 * S, wrapCurvX: 1.35, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
    });
    const robeRig = bindAutoSkinByAxis('shaman_coattail', robeSheetGeo, matLeather, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robePivot
    });
    robeSheetGeo.dispose();
    if (robeRig && robeRig.bones) {
        for (const b of robeRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 35], z: [-15, 15] } });
        }
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.72, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.35, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.48, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.088 * S, 0.076 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('shaman_herb_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.062 * S, 0.032 * S, 0.080 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('shaman_pouch_flap', pouchFlapGeo, matCloth);
    pouchFlap.position.set(pouchPos[0] + 0.003 * S, pouchPos[1] + 0.034 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, -0.30, 0.016 * S);
    const vialGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.022 * S], [0.012 * S, 0.044 * S], [0.015 * S, 0.056 * S], [0, 0.056 * S]], 10);
    const vialMesh = makeMesh('spirit_vial', vialGeo, matGem, false);
    vialMesh.position.set(vialPos[0], vialPos[1] - 0.028 * S, vialPos[2] + 0.008 * S);
    vialMesh.rotation.z = -0.28;
    trunk.torsoPivot.add(vialMesh);
    vialGeo.dispose();

    const collarY = trunk.toUpperTorsoY(L.torsoH * 0.88);
    const neckCordPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = -Math.PI * 0.75 + (i / 12) * Math.PI * 1.5;
        const p = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, a, 0.010 * S);
        neckCordPts.push([p[0], trunk.toUpperTorsoY(p[1]) - Math.cos(a) * 0.025 * S, p[2]]);
    }
    const cordGeo = makeTaperedTube(neckCordPts, 0.008 * S, 16, 6);
    trunk.upperTorsoHost.add(makeMesh('bone_necklace_cord', cordGeo, matLeather));
    cordGeo.dispose();

    for (const [idx, ang] of [-0.42, 0, 0.42].entries()) {
        const bp = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, ang, 0.014 * S);
        const fangLen = (idx === 1 ? 0.058 : 0.044) * S;
        const fangGeo = makeTaperedTube([
            [0, 0, 0], [0, -fangLen * 0.55, 0.008 * S], [0, -fangLen, -0.004 * S]
        ], [0.011 * S, 0.008 * S, 0.002 * S], 8, 6);
        const fang = makeMesh(`necklace_fang_${idx + 1}`, fangGeo, matBone);
        fang.position.set(bp[0], trunk.toUpperTorsoY(bp[1]) - Math.cos(ang) * 0.024 * S, bp[2] + 0.006 * S);
        fang.rotation.y = ang;
        trunk.upperTorsoHost.add(fang);
        fangGeo.dispose();
    }

    const backZ = -(L.torsoD * 0.5 + 0.026 * S);
    const backMidY = trunk.toUpperTorsoY(L.torsoH * 0.54);
    const rackGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.032 * S, 0.008 * S, 2, 2.3);
    const rackMesh = markNamedPart(makeMesh('back_totem_rack', rackGeo, matWood));
    rackMesh.position.set(0, backMidY + 0.09 * S, backZ);
    trunk.upperTorsoHost.add(rackMesh);
    rackGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const postGeo = makeTaperedTube([
            [sgn * 0.085 * S, backMidY - 0.08 * S, backZ + 0.01 * S],
            [sgn * 0.095 * S, backMidY + 0.10 * S, backZ - 0.005 * S],
            [sgn * 0.115 * S, backMidY + 0.21 * S, backZ - 0.025 * S]
        ], [0.014 * S, 0.013 * S, 0.008 * S], 10, 8);
        trunk.upperTorsoHost.add(makeMesh(`back_totem_post_${side}`, postGeo, matWood));
        postGeo.dispose();

        const tipBeadGeo = makeRoundedBox(0.028 * S, 0.034 * S, 0.028 * S, 0.008 * S, 2, 2.2);
        const tipBead = makeMesh(`back_totem_cap_${side}`, tipBeadGeo, side === 'l' ? matBone : matMetal);
        tipBead.position.set(sgn * 0.115 * S, backMidY + 0.215 * S, backZ - 0.025 * S);
        trunk.upperTorsoHost.add(tipBead);
        tipBeadGeo.dispose();
    }

    const drumGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rDrum * 0.92, -0.028 * S], [L.rDrum, -0.018 * S],
        [L.rDrum, 0.018 * S], [L.rDrum * 0.92, 0.028 * S], [0, 0.028 * S]
    ], 18);
    drumGeo.rotateX(Math.PI * 0.5);
    const drumMesh = markNamedPart(makeMesh('back_totem_drum', drumGeo, matWood));
    drumMesh.position.set(0, backMidY, backZ - 0.026 * S);
    trunk.upperTorsoHost.add(drumMesh);
    drumGeo.dispose();

    mountSurfaceDecal('decal_drum_face', drumMesh, decalDrumMat, [L.rDrum * 1.62, L.rDrum * 1.62], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, teeth: matBone
    }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0, -sgn * 0.25, sgn * 0.18] });
        const earGeo = makeTaperedTube([
            [0, 0, 0], [sgn * 0.048 * S, 0.012 * S, -0.010 * S], [sgn * 0.095 * S, 0.036 * S, -0.024 * S]
        ], [0.028 * S, 0.020 * S, 0.005 * S], 10, 8, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0] });
        earOff.add(makeMesh(`orc_ear_${side}`, earGeo, matSkin));
        earGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14);
            const ringMesh = makeMesh('ear_ring_l', ringGeo, matMetal);
            ringMesh.position.set(0.052 * S, -0.008 * S, -0.006 * S);
            ringMesh.rotation.y = Math.PI * 0.4;
            earOff.add(ringMesh);
            ringGeo.dispose();
        }
    }

    if (headgearStyle === 'mohawk_braid') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBone });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const featherAnchor = evalVinylHeadPoint(L.headH, 128, 36, 0.006 * S);
        const featherGeo = makeTaperedTube([
            [0, 0, 0], [0.032 * S, 0.055 * S, -0.025 * S], [0.055 * S, 0.115 * S, -0.055 * S]
        ], [0.008 * S, 0.018 * S, 0.003 * S], 10, 6, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        const feather = makeMesh('hair_totem_feather', featherGeo, matCloth);
        feather.position.set(featherAnchor[0], L.headH * 0.46 + featherAnchor[1], featherAnchor[2]);
        trunk.headPivot.add(feather);
        featherGeo.dispose();
    } else if (headgearStyle === 'skull_crest') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBone });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const browPt = evalVinylHeadPoint(L.headH, 0, 48, 0.008 * S);
        const skullGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S, 0.13 * S, 0.026 * S, 3.6, 2.4, { oval: 0.78 }), 0.12);
        const skullMesh = markNamedPart(makeMesh('shaman_skull_crest', skullGeo, matBone));
        skullMesh.position.set(0, L.headH * 0.46 + browPt[1], browPt[2] + 0.006 * S);
        skullMesh.rotation.x = -0.46;
        trunk.headPivot.add(skullMesh);
        skullGeo.dispose();

        const crownGemGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.2);
        const crownGem = makeMesh('skull_crest_rune', crownGemGeo, matGem, false);
        crownGem.position.set(0, L.headH * 0.46 + browPt[1] + 0.012 * S, browPt[2] + 0.022 * S);
        crownGem.rotation.x = -0.46;
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hornStart = evalVinylHeadPoint(L.headH, sgn * 36, 54, -0.006 * S);
            const hornScale = side === 'r' ? 0.78 : 1.0;
            const hornGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * 0.075 * S * hornScale, 0.045 * S * hornScale, 0.018 * S],
                [sgn * 0.125 * S * hornScale, 0.115 * S * hornScale, -0.012 * S]
            ], [0.026 * S, 0.018 * S, 0.005 * S], 12, 8);
            const hornMesh = makeMesh(`skull_horn_${side}`, hornGeo, matBone);
            hornMesh.position.set(hornStart[0], L.headH * 0.46 + hornStart[1], hornStart[2]);
            trunk.headPivot.add(hornMesh);
            hornGeo.dispose();

            if (side === 'r') {
                const bandGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.020 * S, 10);
                const band = makeMesh('horn_bronze_band_r', bandGeo, matMetal);
                band.position.set(hornStart[0] - 0.036 * S, L.headH * 0.46 + hornStart[1] + 0.020 * S, hornStart[2] + 0.008 * S);
                band.rotation.z = 0.85;
                trunk.headPivot.add(band);
                bandGeo.dispose();
            }
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const hoodGeo = makeHoodShell(L.headH, { style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.022 * S });
        const hoodMesh = markNamedPart(makeMesh('shaman_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const claspPt = evalVinylHeadPoint(L.headH, 0, 48, 0.038 * S);
        const claspGeo = makeRoundedBox(0.048 * S, 0.034 * S, 0.018 * S, 0.007 * S, 2, 2.3);
        const claspMesh = makeMesh('hood_brow_clasp', claspGeo, matMetal);
        claspMesh.position.set(0, L.headH * 0.46 + claspPt[1], claspPt[2]);
        claspMesh.rotation.x = -0.35;
        trunk.headPivot.add(claspMesh);
        claspGeo.dispose();

        const hoodGemGeo = makeRoundedBox(0.018 * S, 0.020 * S, 0.012 * S, 0.005 * S, 2, 2.2);
        const hoodGem = makeMesh('hood_brow_gem', hoodGemGeo, matGem, false);
        hoodGem.position.set(0, L.headH * 0.46 + claspPt[1], claspPt[2] + 0.010 * S);
        hoodGem.rotation.x = -0.35;
        trunk.headPivot.add(hoodGem);
        hoodGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hPt = evalVinylHeadPoint(L.headH, sgn * 42, 52, 0.016 * S);
            const hGeo = makeTaperedTube([
                [0, 0, 0], [sgn * 0.055 * S, 0.045 * S, 0.012 * S], [sgn * 0.095 * S, 0.095 * S, -0.014 * S]
            ], [0.020 * S, 0.014 * S, 0.004 * S], 10, 8);
            const hMesh = makeMesh(`hood_horn_${side}`, hGeo, matBone);
            hMesh.position.set(hPt[0], L.headH * 0.46 + hPt[1], hPt[2]);
            trunk.headPivot.add(hMesh);
            hGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const bracerBandGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.62, yEndFrac: 0.84, clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_band_${side}`, bracerBandGeo, matMetal));
        bracerBandGeo.dispose();

        if (side === 'l') {
            const armBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.35, yEndFrac: 0.62, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            arm.upperAttachFrame.add(makeMesh('upper_arm_bone_cuff_l', armBandGeo, matBone));
            armBandGeo.dispose();
        }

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
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, side === 'l' ? matBone : matLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(pW * 0.78, 0.020 * S, 0.026 * S, 0.006 * S, 2, 2.3);
            const pTrim = makeMesh(`pauldron_strap_${side}`, pTrimGeo, matMetal);
            pTrim.position.set(sgn * (pW * 0.30), 0.044 * S, 0);
            pTrim.rotation.z = -sgn * 0.36;
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                for (const [k, zOff] of [-0.028 * S, 0.028 * S].entries()) {
                    const spGeo = makeTaperedTube([
                        [0, 0, 0], [sgn * 0.036 * S, 0.048 * S, zOff * 0.5], [sgn * 0.062 * S, 0.095 * S, zOff]
                    ], [0.016 * S, 0.011 * S, 0.003 * S], 8, 6);
                    const sp = makeMesh(`pauldron_tusk_${side}_${k + 1}`, spGeo, matBone);
                    sp.position.set(sgn * (pW * 0.34), 0.036 * S, zOff);
                    pPivot.add(sp);
                    spGeo.dispose();
                }
                if (side === 'l') {
                    const totemOrbGeo = makeRoundedBox(0.034 * S, 0.046 * S, 0.034 * S, 0.010 * S, 2, 2.1);
                    const totemOrb = makeMesh('pauldron_spirit_crystal_l', totemOrbGeo, matGem, false);
                    totemOrb.position.set(pW * 0.32, 0.068 * S, 0);
                    pPivot.add(totemOrb);
                    totemOrbGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.08, yEndFrac: 0.56, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_fur_wrap_${side}`, shinWrapGeo, matCloth));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + 0.06 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, faceRes?.jawPivot ? 0 : L.headH * 0.24, L.headRz * 0.92], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.95, trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_orc_shaman_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
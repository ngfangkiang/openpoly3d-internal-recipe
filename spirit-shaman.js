// Asset: spirit_shaman | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi tribal spirit shaman with layered open-front robe, diagonal bone bandolier,
// skinned robe coattail, dorsal totem hoop with energy core, and 3 swappable headgear silhouettes.

export const meta = {
    id: 'spirit_shaman',
    name: 'Spirit Shaman',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'shaman', 'mage', 'tribal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_spirit', options: ['forest_spirit', 'ember_totem', 'twilight_oracle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.07 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['antler_crown', 'spirit_hood', 'feather_band'] },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Spirit', values: { colorway: 'forest_spirit', accentColor: '', buildWidth: 1.04, headgearStyle: 'antler_crown', pauldronsTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Mystic', values: { colorway: 'forest_spirit', accentColor: '', buildWidth: 0.90, headgearStyle: 'feather_band', pauldronsTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Totem', values: { colorway: 'ember_totem', accentColor: '', buildWidth: 1.18, headgearStyle: 'antler_crown', pauldronsTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Twilight Oracle', values: { colorway: 'twilight_oracle', accentColor: '#FF3B6B', buildWidth: 1.04, headgearStyle: 'spirit_hood', pauldronsTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ember Hood', values: { colorway: 'ember_totem', accentColor: '#FF9E2C', buildWidth: 0.97, headgearStyle: 'spirit_hood', pauldronsTier: 3, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['shaman_spirit_staff', 'tribal_totem_mask', 'ritual_campfire_altar', 'spirit_wolf_companion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube,
        makeLatheProfile, makeSubdividedSheet, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeFeatherGeo, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeBonePivot, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_spirit', 'ember_totem', 'twilight_oracle'], 'forest_spirit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const headgearStyle = pick(options.headgearStyle, ['antler_crown', 'spirit_hood', 'feather_band'], 'antler_crown');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, pauldronsTier, nightMode, scale: S });

    const PALETTES = {
        forest_spirit: {
            robe: '#2E6F5E', leather: '#5A3A22', bone: '#EAE0C8', wood: '#7C5130',
            metal: '#D4A24C', skin: '#E6B38E', hair: '#262A34', feather: '#D94E3B',
            paint: '#7CE8D8', gem: '#00E5FF'
        },
        ember_totem: {
            robe: '#9E3B33', leather: '#472E1E', bone: '#F0E6D2', wood: '#6E4224',
            metal: '#DF9A42', skin: '#D8A07A', hair: '#3B2820', feather: '#F2C94C',
            paint: '#FFBA5A', gem: '#FF9E2C'
        },
        twilight_oracle: {
            robe: '#3C315B', leather: '#282433', bone: '#E2DCE8', wood: '#574036',
            metal: '#B8C4D0', skin: '#F2C6A8', hair: '#222533', feather: '#7B61FF',
            paint: '#F48FB1', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.forest_spirit;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        pelvisD: 0.21 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rHoop: 0.155 * S,
        totemZ: -(0.12 * S + 0.068 * S)
    });

    const matSkin = makeMat('mat_shaman_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_shaman_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_shaman_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_shaman_bone', 'stone_mineral', { color: pal.bone, roughness: 0.68, metalness: 0.02, microKind: 'horn_bone' });
    const matWood = makeMat('mat_shaman_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark' });
    const matMetal = makeMat('mat_shaman_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_shaman_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matFeather = makeMat('mat_shaman_feather', 'cloth_accent', { color: pal.feather, roughness: 0.62, metalness: 0.02 });
    const matPaint = makeMat('mat_shaman_paint', 'organic_skin', { color: pal.paint, roughness: 0.42, metalness: 0.02 });
    const matGem = makeMat('mat_shaman_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_shaman_medallion_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#362318';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) / 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.12, cy + Math.sin(a) * h * 0.12);
            ctx.lineTo(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * h * 0.34);
            ctx.stroke();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.15,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_spirit;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_shaman_robe) matByName.mat_shaman_robe.color.set(p.robe);
        if (matByName.mat_shaman_leather) matByName.mat_shaman_leather.color.set(p.leather);
        if (matByName.mat_shaman_bone) matByName.mat_shaman_bone.color.set(p.bone);
        if (matByName.mat_shaman_wood) matByName.mat_shaman_wood.color.set(p.wood);
        if (matByName.mat_shaman_metal) matByName.mat_shaman_metal.color.set(p.metal);
        if (matByName.mat_shaman_skin) matByName.mat_shaman_skin.color.set(p.skin);
        if (matByName.mat_shaman_hair) matByName.mat_shaman_hair.color.set(p.hair);
        if (matByName.mat_shaman_feather) matByName.mat_shaman_feather.color.set(p.feather);
        if (matByName.mat_shaman_paint) matByName.mat_shaman_paint.color.set(p.paint);
        if (matByName.mat_shaman_gem) {
            matByName.mat_shaman_gem.color.set(g);
            setDayEmissive(matByName.mat_shaman_gem, g, 0.28);
            setNightEmissive(matByName.mat_shaman_gem, g, 1.40);
        }
        if (matByName.mat_shaman_medallion_decal) {
            setDayEmissive(matByName.mat_shaman_medallion_decal, g, 0.18);
            setNightEmissive(matByName.mat_shaman_medallion_decal, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisDepth = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisDepth, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('shaman_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_robe', robeGeo, matRobe)));
    robeGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.008 * S);
    const medallionGeo = makeLatheProfile([
        [0, -0.012 * S], [0.036 * S, -0.012 * S], [0.042 * S, 0], [0.036 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const medallionMesh = markNamedPart(makeMesh('shaman_belt_medallion', medallionGeo, matWood));
    medallionMesh.rotation.x = Math.PI * 0.5;
    medallionMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(medallionMesh);
    medallionGeo.dispose();

    mountSurfaceDecal('shaman_medallion_rune', medallionMesh, matMedallionDecal, [0.064 * S, 0.064 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.95, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.20, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const frac = 0.28 + i * 0.22;
        const charmY = L.torsoH * (0.82 - frac * 0.58);
        const charmAng = 0.72 - frac * 1.45;
        const cPos = torsoSpec.evalOuterSurfaceAt(charmY, charmAng, 0.018 * S);
        const toothGeo = makeLatheProfile([
            [0, -0.022 * S], [0.004 * S, -0.016 * S], [0.010 * S, 0.006 * S], [0.008 * S, 0.018 * S], [0, 0.020 * S]
        ], 10);
        const tooth = makeMesh(`bandolier_charm_${i + 1}`, toothGeo, i === 1 ? matGem : matBone, false);
        tooth.position.set(cPos[0], cPos[1], cPos[2]);
        tooth.rotation.set(0.22, charmAng, -0.25);
        trunk.torsoPivot.add(tooth);
        toothGeo.dispose();
    }

    const rBead = 0.013 * S;
    for (let i = -3; i <= 3; i++) {
        const ang = i * 0.34;
        const bPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84 - Math.abs(i) * 0.008 * S, ang, 0.014 * S);
        const isCenter = i === 0;
        const beadGeo = isCenter
            ? makeRoundedBox(0.032 * S, 0.038 * S, 0.018 * S, 0.008 * S, 2, 2.4)
            : new THREE.SphereGeometry(rBead, 10, 8);
        const bead = makeMesh(`bone_necklace_${i + 4}`, beadGeo, isCenter ? matGem : (Math.abs(i) % 2 === 1 ? matBone : matMetal), false);
        bead.position.set(bPos[0], trunk.toUpperTorsoY(bPos[1]), bPos[2]);
        trunk.upperTorsoHost.add(bead);
        beadGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.52, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.058 * S, 0.082 * S, 0.072 * S, 0.020 * S, 2, 2.4, 0.92);
    const pouchMesh = markNamedPart(makeMesh('medicine_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = 0.14;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.020 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('medicine_pouch_clasp', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(pouchPos[0] + 0.026 * S, pouchPos[1] + 0.014 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const rattlePos = torsoSpec.evalOuterSurfaceAt(0.07 * S, -Math.PI * 0.52, 0.018 * S);
    const rattleGeo = makeLatheProfile([
        [0, -0.052 * S], [0.009 * S, -0.048 * S], [0.010 * S, -0.006 * S],
        [0.028 * S, 0.016 * S], [0.026 * S, 0.042 * S], [0, 0.054 * S]
    ], 12);
    const rattleMesh = makeMesh('totem_rattle_r', rattleGeo, matWood);
    rattleMesh.position.set(rattlePos[0], rattlePos[1] - 0.02 * S, rattlePos[2]);
    rattleMesh.rotation.z = -0.22;
    trunk.torsoPivot.add(rattleMesh);
    rattleGeo.dispose();

    const robePivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisDepth * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 38], y: [-18, 18], z: [-16, 16] }
    });
    const robeHemGeo = makeSubdividedSheet(0.30 * S * buildWidth, 0.36 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.18,
        curveZ: -0.045 * S, wrapCurvX: 1.35, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('shaman_robe_hem', robeHemGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robePivot
    });
    for (const b of robeHemRig.bones) {
        registerJoint(b, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 36], y: [-18, 18], z: [-16, 16] }
        });
    }
    robeHemGeo.dispose();

    const totemCenterY = trunk.toUpperTorsoY(L.torsoH * 0.74);
    const totemRackAnchorGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.048 * S, 0.014 * S, 2, 2.4);
    const totemRackAnchor = markNamedPart(makeMesh('dorsal_totem_mount', totemRackAnchorGeo, matWood));
    totemRackAnchor.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.58), -(L.torsoD * 0.5 + 0.018 * S));
    trunk.upperTorsoHost.add(totemRackAnchor);
    totemRackAnchorGeo.dispose();

    const hoopPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        hoopPts.push([Math.cos(a) * L.rHoop, Math.sin(a) * L.rHoop, 0]);
    }
    const hoopGeo = makeTaperedTube(hoopPts, 0.015 * S, 24, 8, { closed: true });
    const hoopMesh = markNamedPart(makeMesh('dorsal_spirit_hoop', hoopGeo, matWood));
    hoopMesh.position.set(0, totemCenterY, L.totemZ);
    trunk.upperTorsoHost.add(hoopMesh);
    hoopGeo.dispose();

    for (const sgn of [-1, 1]) {
        const postGeo = makeTaperedTube([
            [sgn * 0.036 * S, trunk.toUpperTorsoY(L.torsoH * 0.54), -(L.torsoD * 0.5 + 0.012 * S)],
            [sgn * 0.052 * S, totemCenterY - L.rHoop * 0.78, L.totemZ]
        ], [0.013 * S, 0.011 * S], 6, 8);
        trunk.upperTorsoHost.add(makeMesh(`dorsal_totem_strut_${sgn > 0 ? 'l' : 'r'}`, postGeo, matLeather));
        postGeo.dispose();
    }

    for (let i = -1; i <= 1; i++) {
        const fAng = i * 0.34;
        const fGeo = makeFeatherGeo(0.16 * S, 0.044 * S, 0.008 * S, {
            droop: 0.018 * S, side: i < 0 ? 'r' : 'l', style: 'avian_organic'
        });
        const fMesh = makeMesh(`dorsal_feather_${i + 2}`, fGeo, i === 0 ? matBone : matFeather);
        fMesh.position.set(Math.sin(fAng) * L.rHoop * 0.94, totemCenterY + Math.cos(fAng) * L.rHoop * 0.94, L.totemZ);
        fMesh.rotation.set(-Math.PI * 0.42, 0, -fAng);
        trunk.upperTorsoHost.add(fMesh);
        fGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, totemCenterY, L.totemZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
    });
    const crystalLathe = makeLatheProfile([
        [0, -0.052 * S], [0.028 * S, -0.012 * S], [0.032 * S, 0.008 * S], [0, 0.056 * S]
    ], 6);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalLathe), 0.14);
    const crystalMesh = markNamedPart(makeMesh('spirit_core_crystal', crystalGeo, matGem));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('shaman_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const markGeo = makeRoundedBox(0.032 * S, 0.011 * S, 0.008 * S, 0.004 * S, 2, 2.4);
        const markMesh = makeMesh(`cheek_paint_${sgn > 0 ? 'l' : 'r'}`, markGeo, matPaint, false);
        snapToSurface(markMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S, rollDeg: sgn * -12
        });
        markGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, headgearStyle === 'spirit_hood' ? 'short_crop' : 'mage_waves', matHair, {
        hasAhoge: headgearStyle !== 'spirit_hood',
        underHelmet: headgearStyle === 'spirit_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'antler_crown') {
        const bandPts = [];
        for (let i = 0; i < 20; i++) {
            const az = (i / 20) * 360 - 180;
            const p = evalVinylHeadPoint(L.headH, az, 30, 0.014 * S);
            bandPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const crownBandGeo = makeTaperedTube(bandPts, 0.016 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.5 });
        trunk.headPivot.add(markNamedPart(makeMesh('antler_crown_band', crownBandGeo, matLeather)));
        crownBandGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 32, 0.022 * S);
        const browBezelGeo = makeRoundedBox(0.044 * S, 0.048 * S, 0.022 * S, 0.010 * S, 2, 2.4);
        const browBezel = makeMesh('crown_brow_bezel', browBezelGeo, matBone);
        browBezel.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2]);
        browBezel.rotation.x = -0.35;
        trunk.headPivot.add(browBezel);
        browBezelGeo.dispose();

        const browGemGeo = makeRoundedBox(0.024 * S, 0.030 * S, 0.016 * S, 0.008 * S, 2, 2.4);
        const browGem = makeMesh('crown_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2] + 0.010 * S);
        browGem.rotation.x = -0.35;
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const basePt = evalVinylHeadPoint(L.headH, sgn * 44, 42, 0.006 * S);
            const bx = basePt[0];
            const by = basePt[1] + L.headH * 0.46;
            const bz = basePt[2];
            const mainAntlerPts = [
                [bx, by, bz],
                [bx + sgn * 0.075 * S, by + 0.075 * S, bz - 0.015 * S],
                [bx + sgn * 0.145 * S, by + 0.165 * S, bz - 0.035 * S],
                [bx + sgn * 0.125 * S, by + 0.245 * S, bz - 0.010 * S]
            ];
            const antlerGeo = makeTaperedTube(mainAntlerPts, [0.022 * S, 0.018 * S, 0.013 * S, 0.006 * S], 14, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`shaman_antler_${sgn > 0 ? 'l' : 'r'}`, antlerGeo, matBone)));
            antlerGeo.dispose();

            const tinePts = [
                [bx + sgn * 0.092 * S, by + 0.095 * S, bz - 0.020 * S],
                [bx + sgn * 0.080 * S, by + 0.155 * S, bz + 0.030 * S],
                [bx + sgn * 0.068 * S, by + 0.195 * S, bz + 0.042 * S]
            ];
            const tineGeo = makeTaperedTube(tinePts, [0.014 * S, 0.010 * S, 0.005 * S], 8, 8);
            trunk.headPivot.add(makeMesh(`shaman_antler_tine_${sgn > 0 ? 'l' : 'r'}`, tineGeo, matBone));
            tineGeo.dispose();
        }

        const templePt = evalVinylHeadPoint(L.headH, 74, 28, 0.020 * S);
        for (let i = 0; i < 2; i++) {
            const fGeo = makeFeatherGeo(0.11 * S, 0.032 * S, 0.007 * S, { droop: 0.012 * S, side: 'l', style: 'avian_organic' });
            const fMesh = makeMesh(`crown_side_feather_${i + 1}`, fGeo, i === 0 ? matFeather : matBone);
            fMesh.position.set(templePt[0] + 0.008 * S, templePt[1] + L.headH * 0.46 - i * 0.016 * S, templePt[2] - i * 0.018 * S);
            fMesh.rotation.set(0.55 + i * 0.20, 0.35, -0.35);
            trunk.headPivot.add(fMesh);
            fGeo.dispose();
        }
    } else if (headgearStyle === 'spirit_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 0.032 * S, wallThick: 0.018 * S,
            browPeak: 0.028 * S, tailLength: 0.14 * S, foldAmp: 0.006 * S
        });
        const hoodMesh = markNamedPart(makeMesh('shaman_spirit_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const peakPt = evalVinylHeadPoint(L.headH, 0, 52, 0.042 * S);
        const crestGeo = makeRoundedBox(0.038 * S, 0.046 * S, 0.018 * S, 0.008 * S, 2, 2.4);
        const crestMesh = makeMesh('hood_totem_talisman', crestGeo, matBone);
        crestMesh.position.set(peakPt[0], peakPt[1] + L.headH * 0.46, peakPt[2]);
        crestMesh.rotation.x = -0.52;
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        for (const sgn of [-1, 1]) {
            const rimPt = evalVinylHeadPoint(L.headH, sgn * 56, -8, 0.034 * S);
            const charmGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
            const charm = makeMesh(`hood_bead_${sgn > 0 ? 'l' : 'r'}`, charmGeo, matGem, false);
            charm.position.set(rimPt[0], rimPt[1] + L.headH * 0.46, rimPt[2]);
            trunk.headPivot.add(charm);
            charmGeo.dispose();
        }
    } else {
        const bandPts = [];
        for (let i = 0; i < 20; i++) {
            const az = (i / 20) * 360 - 180;
            const p = evalVinylHeadPoint(L.headH, az, 32, 0.014 * S);
            bandPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const fBandGeo = makeTaperedTube(bandPts, 0.018 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.6 });
        trunk.headPivot.add(markNamedPart(makeMesh('feather_headband', fBandGeo, matLeather)));
        fBandGeo.dispose();

        const maskPt = evalVinylHeadPoint(L.headH, 0, 44, 0.024 * S);
        const maskShape = [
            [-0.038 * S, -0.028 * S], [0.038 * S, -0.028 * S],
            [0.046 * S, 0.022 * S], [0, 0.048 * S], [-0.046 * S, 0.022 * S]
        ];
        const maskGeo = makeBeveledExtrude(maskShape, 0.018 * S, 0.006 * S, { cornerRadius: 0.008 * S });
        const maskMesh = markNamedPart(makeMesh('headband_totem_crest', maskGeo, matWood));
        maskMesh.position.set(maskPt[0], maskPt[1] + L.headH * 0.46, maskPt[2]);
        maskMesh.rotation.x = -0.45;
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();

        const plumeBase = evalVinylHeadPoint(L.headH, 52, 42, 0.018 * S);
        for (let i = 0; i < 3; i++) {
            const fGeo = makeFeatherGeo((0.15 - i * 0.018) * S, 0.038 * S, 0.007 * S, { droop: 0.016 * S, side: 'l', style: 'avian_organic' });
            const fMesh = makeMesh(`headband_feather_${i + 1}`, fGeo, i === 1 ? matBone : matFeather);
            fMesh.position.set(plumeBase[0], plumeBase[1] + L.headH * 0.46, plumeBase[2] - i * 0.014 * S);
            fMesh.rotation.set(-0.95 + i * 0.24, 0.25, -0.48 - i * 0.16);
            trunk.headPivot.add(fMesh);
            fGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`shaman_bracer_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const bangleGeo = makeLatheProfile([
            [0.046 * S, -0.010 * S], [0.056 * S, -0.010 * S], [0.058 * S, 0], [0.056 * S, 0.010 * S], [0.046 * S, 0.010 * S]
        ], 14);
        const bangle = makeMesh(`wrist_bangle_${side}`, bangleGeo, matMetal, false);
        bangle.position.set(0, -L.lowerArmLen * 0.78, 0);
        arm.lowerAttachFrame.add(bangle);
        bangleGeo.dispose();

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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.75 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, pauldronsTier === 3 ? matBone : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const studGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
            const stud = makeMesh(`pauldron_stud_${side}`, studGeo, matMetal, false);
            stud.position.set(sgn * (pW * 0.42), 0.038 * S, 0.018 * S);
            pPivot.add(stud);
            studGeo.dispose();

            if (pauldronsTier >= 3) {
                const hornPts = [
                    [sgn * (pW * 0.45), 0.032 * S, 0],
                    [sgn * (pW * 0.72), 0.088 * S, -0.010 * S],
                    [sgn * (pW * 0.62), 0.145 * S, 0.008 * S]
                ];
                const hornGeo = makeTaperedTube(hornPts, [0.016 * S, 0.012 * S, 0.005 * S], 8, 8);
                pPivot.add(makeMesh(`pauldron_horn_${side}`, hornGeo, matBone));
                hornGeo.dispose();

                const pfGeo = makeFeatherGeo(0.11 * S, 0.032 * S, 0.007 * S, { droop: 0.012 * S, side, style: 'avian_organic' });
                const pfMesh = makeMesh(`pauldron_feather_${side}`, pfGeo, matFeather);
                pfMesh.position.set(sgn * (pW * 0.52), 0.012 * S, -0.034 * S);
                pfMesh.rotation.set(0.62, -sgn * 0.35, -sgn * 0.30);
                pPivot.add(pfMesh);
                pfGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.38,
            clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, shinWrapGeo, matRobe));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.05 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.torsoH * 0.96), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_shaman_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
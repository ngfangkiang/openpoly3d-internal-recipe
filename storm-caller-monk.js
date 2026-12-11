// Asset: storm_caller_monk | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Storm-Caller Monk with Floating Drum Ring — vinyl_chibi biped_humanoid with Raijin taiko halo, prayer-bead bandolier & 3 headgear silhouettes.

export const meta = {
    id: 'storm_caller_monk',
    name: 'Storm-Caller Monk with Floating Drum Ring',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'floating_drum_ring'],
    sceneTags: ['character', 'monk', 'mage', 'storm', 'raijin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tempest_indigo', options: ['tempest_indigo', 'saffron_thunder', 'jade_monsoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        drumCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        headgearStyle: { type: 'select', group: 'structure', default: 'topknot_band', options: ['topknot_band', 'straw_kasa', 'storm_circlet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tempest Ascetic', values: { colorway: 'tempest_indigo', accentColor: '', buildWidth: 1.04, drumCount: 5, headgearStyle: 'topknot_band', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Disciple', values: { colorway: 'saffron_thunder', accentColor: '', buildWidth: 0.90, drumCount: 3, headgearStyle: 'topknot_band', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Thunder Grandmaster', values: { colorway: 'saffron_thunder', accentColor: '#FF9E2C', buildWidth: 1.20, drumCount: 7, headgearStyle: 'storm_circlet', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Storm Surge', values: { colorway: 'tempest_indigo', accentColor: '#00E5FF', buildWidth: 1.04, drumCount: 7, headgearStyle: 'storm_circlet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wandering Kasa Monk', values: { colorway: 'jade_monsoon', accentColor: '#00E5FF', buildWidth: 0.96, drumCount: 5, headgearStyle: 'straw_kasa', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['thunder_jade_bo_staff', 'raijin_drum_back_halo', 'storm_shrine_lantern', 'cloud_temple_bell_pavilion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSubdividedSheet, makeLightningBoltGeo, bakeConvexEdgeHighlight, makeVinylHead,
        makeBonePivot, bindAutoSkinByAxis, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tempest_indigo', 'saffron_thunder', 'jade_monsoon'], 'tempest_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.04);
    const rawDrums = clampInt(options.drumCount, 3, 7, 5);
    const drumCount = rawDrums <= 3 ? 3 : rawDrums >= 7 ? 7 : 5;
    const headgearStyle = pick(options.headgearStyle, ['topknot_band', 'straw_kasa', 'storm_circlet'], 'topknot_band');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, drumCount, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        tempest_indigo: {
            robe: '#2D4A7A', under: '#EFE6D5', sash: '#2E3444', wood: '#8C4B2D',
            brass: '#D4A24C', skin: '#F4C6A8', hair: '#262A34', straw: '#C9A462',
            storm: '#00E5FF', ink: '#1E3254'
        },
        saffron_thunder: {
            robe: '#D4762A', under: '#F5ECDA', sash: '#5E2430', wood: '#7D3E24',
            brass: '#E2B44B', skin: '#F2C1A0', hair: '#2B2422', straw: '#D2AE6C',
            storm: '#FF9E2C', ink: '#6E261C'
        },
        jade_monsoon: {
            robe: '#2E7D6B', under: '#E6F0EC', sash: '#223835', wood: '#875032',
            brass: '#D9AE59', skin: '#F4C8AC', hair: '#252A30', straw: '#C8A96A',
            storm: '#38F2C8', ink: '#1B4B40'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.tempest_indigo;
    const stormHex = resolveHex(accentColor, pal.storm);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rRing: 0.34 * S,
        rDrum: 0.068 * S,
        drumDepth: 0.072 * S,
        haloZ: -(0.24 * S * 0.5 + 0.17 * S),
        haloY: 0.44 * S * 0.88,
        drumCount
    });

    const matSkin = makeMat('mat_monk_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_monk_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matUnder = makeMat('mat_monk_under', 'primary_surface', { color: pal.under, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_monk_sash', 'secondary_trim', { color: pal.sash, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_monk_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matStraw = makeMat('mat_monk_straw', 'wood_natural', { color: pal.straw, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matBrass = makeMat('mat_monk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_monk_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_monk_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.01 });
    const matStorm = makeMat('mat_monk_storm_core', 'emissive_core', {
        color: stormHex, roughness: 0.12, metalness: 0.12,
        emissive: stormHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: stormHex, dayEmissiveIntensity: 0.32,
        nightEmissive: stormHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matDrumDecal = makeCanvasDecal('mat_monk_drumhead_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;
        ctx.fillStyle = '#F6EDDA';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.ink;
        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r * 0.36;
            const py = cy + Math.sin(a) * r * 0.36;
            ctx.beginPath();
            ctx.arc(px, py, r * 0.19, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a + 0.55) * r * 0.42, cy + Math.sin(a + 0.55) * r * 0.42, r * 0.10, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = stormHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.78, metalness: 0.02,
        dayEmissive: stormHex, dayEmissiveIntensity: 0.05,
        nightEmissive: stormHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tempest_indigo;
        const g = rHex(applied.accentColor, p.storm);
        if (matByName.mat_monk_robe) matByName.mat_monk_robe.color.set(p.robe);
        if (matByName.mat_monk_under) matByName.mat_monk_under.color.set(p.under);
        if (matByName.mat_monk_sash) matByName.mat_monk_sash.color.set(p.sash);
        if (matByName.mat_monk_wood) matByName.mat_monk_wood.color.set(p.wood);
        if (matByName.mat_monk_brass) matByName.mat_monk_brass.color.set(p.brass);
        if (matByName.mat_monk_straw) matByName.mat_monk_straw.color.set(p.straw);
        if (matByName.mat_monk_storm_core) {
            matByName.mat_monk_storm_core.color.set(g);
            setDayEmissive(matByName.mat_monk_storm_core, g, 0.32);
            setNightEmissive(matByName.mat_monk_storm_core, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSash);
    pelvisWrap.position.set(0, 0.032 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('monk_torso_linen', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.93, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 34, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('monk_robe_outer', robeGeo, matRobe)));
    robeGeo.dispose();

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.155 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('monk_obi_belt', obiGeo, matSash)));
    obiGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.004 * S);
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.022 * S, 0.010 * S, 2, 2.5), 0.12);
    const claspMesh = makeMesh('monk_obi_clasp', claspGeo, matBrass);
    claspMesh.position.set(claspPos[0], claspPos[1], claspPos[2]);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    const claspGem = makeMesh('monk_obi_gem', new THREE.OctahedronGeometry(0.015 * S, 1), matStorm, false);
    claspGem.position.set(claspPos[0], claspPos[1], claspPos[2] + 0.012 * S);
    trunk.torsoPivot.add(claspGem);

    const obiBackPos = torsoSpec.evalOuterSurfaceAt(0.105 * S, Math.PI, 0.006 * S);
    const obiKnotGeo = makeRoundedBox(0.12 * S, 0.075 * S, 0.048 * S, 0.018 * S, 2, 2.4);
    const obiKnot = makeMesh('monk_obi_back_knot', obiKnotGeo, matSash);
    obiKnot.position.set(obiBackPos[0], obiBackPos[1], obiBackPos[2] - 0.014 * S);
    trunk.torsoPivot.add(obiKnot);
    obiKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tailPts = [
            [obiBackPos[0] + sgn * 0.022 * S, obiBackPos[1] - 0.01 * S, obiBackPos[2] - 0.018 * S],
            [obiBackPos[0] + sgn * 0.052 * S, obiBackPos[1] - 0.12 * S, obiBackPos[2] - 0.042 * S],
            [obiBackPos[0] + sgn * 0.072 * S, obiBackPos[1] - 0.23 * S, obiBackPos[2] - 0.062 * S]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.024 * S, 0.028 * S, 0.020 * S], 10, 6, { profile: 'ribbon', aspect: 0.32, normalHint: [0, 0, -1] });
        trunk.torsoPivot.add(makeMesh(`monk_obi_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matSash));
        tailGeo.dispose();
    }

    const frontTabardGeo = makeSubdividedSheet(0.16 * S, 0.26 * S, 0.014 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.78, bottomWidthRatio: 1.08, curveZ: 0.032 * S, wrapCurvX: -0.9, centered: false
    });
    const frontTabard = makeMesh('monk_front_tabard', frontTabardGeo, matRobe);
    frontTabard.position.set(0, 0.065 * S, pelvisD * 0.5 + 0.024 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.055 * S, -(pelvisD * 0.5 + 0.024 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 36], y: [-18, 18], z: [-18, 18] }
    });
    const backHemGeo = makeSubdividedSheet(0.24 * S, 0.30 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.82, bottomWidthRatio: 1.18, curveZ: -0.055 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    bindAutoSkinByAxis('monk_back_robe_hem', backHemGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    backHemGeo.dispose();

    const beadStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.28, 0.006 * S);
    const beadEnd = torsoSpec.evalOuterSurfaceAt(0.14 * S, -Math.PI * 0.34, 0.008 * S);
    const beadStrapGeo = makeTorsoConformedStrap(torsoSpec, beadStart, beadEnd, {
        mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.016 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('monk_bead_cord', beadStrapGeo, matSash)));
    beadStrapGeo.dispose();

    const rBead = 0.026 * S;
    const beadGeo = new THREE.SphereGeometry(rBead, 10, 8);
    for (let i = 0; i < 7; i++) {
        const u = (i + 0.5) / 7;
        const yB = L.torsoH * (0.86 - u * 0.72);
        const angB = (0.30 - u * 0.64) * Math.PI;
        const pB = torsoSpec.evalOuterSurfaceAt(yB, angB, rBead * 0.72);
        const isGuru = i === 3;
        const bMesh = makeMesh(`monk_prayer_bead_${i + 1}`, beadGeo, isGuru ? matBrass : matWood);
        bMesh.position.set(pB[0], pB[1], pB[2]);
        if (isGuru) bMesh.scale.setScalar(1.22);
        trunk.torsoPivot.add(bMesh);
    }
    beadGeo.dispose();

    const rGourd = 0.044 * S;
    const gourdProfile = [
        [0, 0], [rGourd * 0.65, 0.006 * S], [rGourd, 0.036 * S], [rGourd * 0.92, 0.072 * S],
        [rGourd * 0.52, 0.098 * S], [rGourd * 0.72, 0.128 * S], [rGourd * 0.42, 0.156 * S],
        [rGourd * 0.24, 0.172 * S], [0, 0.174 * S]
    ];
    const gourdGeo = makeLatheProfile(gourdProfile, 14);
    const gourdMesh = markNamedPart(makeMesh('monk_hip_gourd', gourdGeo, matWood));
    gourdMesh.position.set(-(pelvisW * 0.52 + rGourd * 0.55), -0.055 * S, 0.032 * S);
    gourdMesh.rotation.set(0.14, 0, -0.22);
    trunk.hipsPivot.add(gourdMesh);
    gourdGeo.dispose();

    const gourdBandGeo = new THREE.TorusGeometry(rGourd * 0.56, 0.008 * S, 8, 14);
    const gourdBand = makeMesh('monk_gourd_band', gourdBandGeo, matBrass);
    gourdBand.position.set(0, 0.098 * S, 0);
    gourdBand.rotation.x = Math.PI * 0.5;
    gourdMesh.add(gourdBand);
    gourdBandGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rCollar = 0.078 * S;
    const collarGeo = makeLatheProfile([
        [rCollar * 0.72, 0], [rCollar * 1.18, 0.008 * S], [rCollar * 1.12, 0.034 * S],
        [rCollar * 0.86, 0.044 * S], [rCollar * 0.72, 0.036 * S]
    ], 16);
    const collarMesh = makeMesh('monk_robe_collar', collarGeo, matUnder);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0.005 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('monk_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: stormHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushDot = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.018 * S, 8, 6), matBlush, false);
        blushDot.scale.set(1.35, 0.72, 0.35);
        snapToSurface(blushDot, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    const underKasa = headgearStyle === 'straw_kasa';
    const hairStyleName = underKasa ? 'short_crop' : 'topknot';
    const hair = buildStylizedHairstyle(L.headH, hairStyleName, matHair, {
        underHelmet: underKasa, claspMat: matBrass, hasTail: !underKasa
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'topknot_band') {
        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const p = evalVinylHeadPoint(L.headH, az, 24, 0.010 * S);
            bandPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.013 * S, 24, 8, { profile: 'strap', aspect: 0.45, closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('monk_headband', bandGeo, matSash)));
        bandGeo.dispose();

        const pFore = evalVinylHeadPoint(L.headH, 0, 26, 0.014 * S);
        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4), 0.12);
        const crestMesh = makeMesh('monk_headband_plate', crestGeo, matBrass);
        crestMesh.position.set(pFore[0], pFore[1] + L.headH * 0.46, pFore[2]);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const browGem = makeMesh('monk_headband_gem', new THREE.OctahedronGeometry(0.011 * S, 1), matStorm, false);
        browGem.position.set(pFore[0], pFore[1] + L.headH * 0.46, pFore[2] + 0.010 * S);
        trunk.headPivot.add(browGem);
    } else if (headgearStyle === 'straw_kasa') {
        const rKasa = 0.34 * S;
        const kasaProfile = [
            [0, 0.145 * S], [0.038 * S, 0.135 * S], [0.11 * S, 0.095 * S],
            [0.22 * S, 0.042 * S], [rKasa, 0.0], [rKasa * 0.96, -0.012 * S],
            [0.20 * S, 0.026 * S], [0.10 * S, 0.072 * S], [0, 0.112 * S]
        ];
        const kasaGeo = makeLatheProfile(kasaProfile, 24);
        const kasaMesh = markNamedPart(makeMesh('monk_straw_kasa', kasaGeo, matStraw));
        kasaMesh.position.set(0, L.headH * 0.80, -0.010 * S);
        kasaMesh.rotation.x = -0.08;
        trunk.headPivot.add(kasaMesh);
        kasaGeo.dispose();

        const kasaRimGeo = new THREE.TorusGeometry(rKasa * 0.985, 0.008 * S, 8, 24);
        const kasaRim = makeMesh('monk_kasa_rim', kasaRimGeo, matSash);
        kasaRim.rotation.x = Math.PI * 0.5;
        kasaRim.position.set(0, -0.004 * S, 0);
        kasaMesh.add(kasaRim);
        kasaRimGeo.dispose();

        const finialGeo = makeLatheProfile([[0, 0], [0.034 * S, 0.006 * S], [0.024 * S, 0.028 * S], [0.010 * S, 0.046 * S], [0, 0.056 * S]], 12);
        const finialMesh = makeMesh('monk_kasa_finial', finialGeo, matBrass);
        finialMesh.position.set(0, 0.132 * S, 0);
        kasaMesh.add(finialMesh);
        finialGeo.dispose();
    } else {
        const circletPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const p = evalVinylHeadPoint(L.headH, az, 28, 0.012 * S);
            circletPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.014 * S, 24, 8, { profile: 'd_trim', aspect: 0.72, closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('monk_storm_circlet', circletGeo, matBrass)));
        circletGeo.dispose();

        const spike2D = [[-0.018 * S, 0], [0.018 * S, 0], [0.024 * S, 0.036 * S], [0, 0.082 * S], [-0.024 * S, 0.036 * S]];
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spike2D, 0.012 * S, 0.003 * S), 0.14);
        for (const azDeg of [-38, 0, 38]) {
            const pSp = evalVinylHeadPoint(L.headH, azDeg, 30, 0.014 * S);
            const spMesh = makeMesh(`monk_circlet_fin_${azDeg === 0 ? 'c' : azDeg > 0 ? 'l' : 'r'}`, spikeGeo, matBrass);
            spMesh.position.set(pSp[0], pSp[1] + L.headH * 0.46, pSp[2]);
            spMesh.rotation.set(-0.18, (azDeg * Math.PI) / 180, -azDeg * 0.006);
            if (azDeg !== 0) spMesh.scale.set(0.76, 0.78, 0.85);
            trunk.headPivot.add(spMesh);
        }
        spikeGeo.dispose();

        const pGem = evalVinylHeadPoint(L.headH, 0, 30, 0.024 * S);
        const crownGem = makeMesh('monk_circlet_gem', new THREE.OctahedronGeometry(0.015 * S, 1), matStorm, false);
        crownGem.position.set(pGem[0], pGem[1] + L.headH * 0.46, pGem[2]);
        trunk.headPivot.add(crownGem);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUnder, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.08, yEndFrac: 0.86, clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.018 * S
        });
        arm.upperAttachFrame.add(makeMesh(`monk_sleeve_${side}`, sleeveGeo, matRobe));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`monk_bracer_${side}`, bracerGeo, matSash));
        bracerGeo.dispose();

        const wristRingGeo = new THREE.TorusGeometry(0.050 * S, 0.010 * S, 8, 14);
        const wristRing = makeMesh(`monk_wrist_ring_${side}`, wristRingGeo, matBrass);
        wristRing.rotation.x = Math.PI * 0.5;
        wristRing.position.set(0, -L.lowerArmLen * 0.82, 0);
        arm.lowerAttachFrame.add(wristRing);
        wristRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matRobe, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.68, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`monk_shin_wrap_${side}`, shinWrapGeo, matUnder));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matSash, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });
    }

    const haloPivot = makeBonePivot('halo_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.haloY), L.haloZ], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0.025, bobHz: 0.8 }
    });

    const hoopGeo = new THREE.TorusGeometry(L.rRing, 0.014 * S, 10, 32);
    const hoopMesh = markNamedPart(makeMesh('storm_drum_ring_hoop', hoopGeo, matBrass));
    hoopMesh.userData.allowFloat = true;
    haloPivot.add(hoopMesh);
    hoopGeo.dispose();

    const innerArcGeo = new THREE.TorusGeometry(L.rRing - 0.032 * S, 0.0055 * S, 8, 32);
    const innerArcMesh = makeMesh('storm_drum_ring_filament', innerArcGeo, matStorm, false);
    innerArcMesh.userData.allowFloat = true;
    haloPivot.add(innerArcMesh);
    innerArcGeo.dispose();

    const halfD = L.drumDepth * 0.5;
    const rCap = L.rDrum * 0.84;
    const drumProfile = [
        [0, -halfD], [rCap, -halfD], [L.rDrum * 0.96, -halfD * 0.62],
        [L.rDrum, 0], [L.rDrum * 0.96, halfD * 0.62], [rCap, halfD], [0, halfD]
    ];
    const drumBodyGeo = makeLatheProfile(drumProfile, 14);
    const drumRimGeo = new THREE.TorusGeometry(rCap * 1.03, 0.0075 * S, 8, 16);
    const clampGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.038 * S, 0.006 * S, 2, 2.2);

    const drumCenters = [];
    for (let i = 0; i < drumCount; i++) {
        const ang = Math.PI * 0.5 + (i / drumCount) * Math.PI * 2;
        const dx = Math.cos(ang) * L.rRing;
        const dy = Math.sin(ang) * L.rRing;
        drumCenters.push([dx, dy, 0]);

        const drumGroup = makeGroup(`storm_drum_${i + 1}_grp`);
        drumGroup.position.set(dx, dy, 0);
        drumGroup.rotation.x = Math.PI * 0.5;
        haloPivot.add(drumGroup);

        const drumBody = makeMesh(`storm_drum_${i + 1}_body`, drumBodyGeo, matWood);
        drumBody.userData.allowFloat = true;
        drumGroup.add(drumBody);

        for (const faceSign of [-1, 1]) {
            const rimMesh = makeMesh(`storm_drum_${i + 1}_rim_${faceSign > 0 ? 'f' : 'b'}`, drumRimGeo, matBrass);
            rimMesh.rotation.x = Math.PI * 0.5;
            rimMesh.position.set(0, faceSign * (halfD - 0.005 * S), 0);
            rimMesh.userData.allowFloat = true;
            drumGroup.add(rimMesh);

            const decal = mountSurfaceDecal(
                `storm_drum_${i + 1}_head_${faceSign > 0 ? 'f' : 'b'}`,
                drumBody, matDrumDecal, [rCap * 1.72, rCap * 1.72],
                { face: faceSign > 0 ? '+y' : '-y', shape: 'circle', surfaceOffset: 0.0035 * S, parent: drumGroup }
            );
            if (decal) decal.userData.allowFloat = true;
        }

        const clampMesh = makeMesh(`storm_drum_${i + 1}_clamp`, clampGeo, matBrass);
        clampMesh.position.set(dx * 0.91, dy * 0.91, 0);
        clampMesh.rotation.z = ang;
        clampMesh.userData.allowFloat = true;
        haloPivot.add(clampMesh);
    }
    drumBodyGeo.dispose();
    drumRimGeo.dispose();
    clampGeo.dispose();

    for (let i = 0; i < drumCount; i++) {
        const pA = drumCenters[i];
        const pB = drumCenters[(i + 1) % drumCount];
        const boltGeo = makeLightningBoltGeo(pA, pB, {
            segments: 6, jaggedness: 0.022 * S, radius: 0.0052 * S, branches: 0, seed: 41 + i * 17
        });
        const boltMesh = makeMesh(`storm_ring_arc_${i + 1}`, boltGeo, matStorm, false);
        boltMesh.userData.allowFloat = true;
        haloPivot.add(boltMesh);
        boltGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.shoulderLocalY + 0.065 * S), 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_monk_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
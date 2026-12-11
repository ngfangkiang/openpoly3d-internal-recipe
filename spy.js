// Asset: spy | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi
// Covert operative with tailored coat, cross-chest holster strap, wrist-comm dial & modular headgear.

export const meta = {
    id: 'spy',
    name: 'Covert Spy',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'spy', 'assassin', 'agent', 'stealth', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_tux', options: ['midnight_tux', 'trench_noir', 'arctic_ghost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'fedora', options: ['fedora', 'spy_shades', 'tactical_visor', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Midnight Operative', values: { colorway: 'midnight_tux', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'fedora', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Undercover Agent', values: { colorway: 'trench_noir', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armored Handler', values: { colorway: 'trench_noir', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'fedora', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Recon', values: { colorway: 'midnight_tux', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'tactical_visor', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Ghost', values: { colorway: 'arctic_ghost', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'spy_shades', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['silenced_spy_pistol', 'tactical_intel_briefcase', 'covert_grapple_hook', 'noir_street_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight, makeVinylHead,
        evalVinylHeadPoint, makeHelmetVisor, makeBonePivot, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_tux', 'trench_noir', 'arctic_ghost'], 'midnight_tux');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['fedora', 'spy_shades', 'tactical_visor', 'none'], 'fedora');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        midnight_tux: { coat: '#2B3445', shirt: '#EEF2F7', tie: '#C93B4B', leather: '#262A34', metal: '#D4A24C', skin: '#F4C6A8', hair: '#262A34', glass: '#1D2B3A', emissive: '#00E5FF' },
        trench_noir: { coat: '#8C7254', shirt: '#FFF6E5', tie: '#2B3445', leather: '#4A3525', metal: '#D4A24C', skin: '#F2C1A0', hair: '#3B2820', glass: '#262E38', emissive: '#FF9E2C' },
        arctic_ghost: { coat: '#DCE4EE', shirt: '#2B3445', tie: '#2F6FD6', leather: '#3A414A', metal: '#B8C4D0', skin: '#F4C6A8', hair: '#353B48', glass: '#1E3448', emissive: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.midnight_tux;
    const ledHex = resolveHex(accentColor, pal.emissive);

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
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_spy_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_spy_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matCoat = makeMat('mat_spy_coat', 'cloth_accent', { color: pal.coat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_spy_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matTie = makeMat('mat_spy_tie', 'cloth_accent', { color: pal.tie, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_spy_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_spy_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_spy_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_spy_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false });
    const matEmissive = makeMat('mat_spy_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.10,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matWatchDial = makeCanvasDecal('mat_spy_watch_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rDial = w * 0.46;
        ctx.fillStyle = '#121822';
        ctx.beginPath();
        ctx.arc(cx, cy, rDial, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rDial * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx.strokeStyle = i % 3 === 0 ? '#00E5FF' : '#8FA4B8';
            ctx.lineWidth = i % 3 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rDial * 0.66, cy + Math.sin(ang) * rDial * 0.66);
            ctx.lineTo(cx + Math.cos(ang) * rDial * 0.78, cy + Math.sin(ang) * rDial * 0.78);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rDial * 0.42, cy - rDial * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('007', cx, cy + rDial * 0.42, rDial * 0.9);
    }, {
        size: 256, clipCircle: true, roughness: 0.20, metalness: 0.10,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_tux;
        const g = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_spy_coat) matByName.mat_spy_coat.color.set(p.coat);
        if (matByName.mat_spy_shirt) matByName.mat_spy_shirt.color.set(p.shirt);
        if (matByName.mat_spy_tie) matByName.mat_spy_tie.color.set(p.tie);
        if (matByName.mat_spy_leather) matByName.mat_spy_leather.color.set(p.leather);
        if (matByName.mat_spy_metal) matByName.mat_spy_metal.color.set(p.metal);
        if (matByName.mat_spy_hair) matByName.mat_spy_hair.color.set(p.hair);
        if (matByName.mat_spy_glass) matByName.mat_spy_glass.color.set(p.glass);
        if (matByName.mat_spy_led) {
            matByName.mat_spy_led.color.set(g);
            setDayEmissive(matByName.mat_spy_led, g, 0.25);
            setNightEmissive(matByName.mat_spy_led, g, 1.45);
        }
        if (matByName.mat_spy_watch_dial) {
            setDayEmissive(matByName.mat_spy_watch_dial, g, 0.20);
            setNightEmissive(matByName.mat_spy_watch_dial, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCoat);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('spy_shirt_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.018 * S, openFrontDeg: 46, lapelFlare: 0.018 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('spy_trench_jacket', jacketGeo, matCoat)));
    jacketGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('spy_utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.046 * S, 0.020 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('spy_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    for (const [idx, ang] of [-0.34, 0.34].entries()) {
        const kPos = torsoSpec.evalOuterSurfaceAt(0.092 * S, ang, 0.004 * S);
        const kGeo = makeRoundedBox(0.016 * S, 0.052 * S, 0.018 * S, 0.004 * S, 2, 2.4);
        const kMesh = makeMesh(`spy_belt_keeper_${idx === 0 ? 'r' : 'l'}`, kGeo, matMetal, false);
        kMesh.position.set(kPos[0], kPos[1], kPos[2]);
        kMesh.rotation.y = ang;
        trunk.torsoPivot.add(kMesh);
        kGeo.dispose();
    }

    const tieTopPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.88, 0, 0.012 * S);
    const tieKnotGeo = makeRoundedBox(0.032 * S, 0.030 * S, 0.024 * S, 0.008 * S, 2, 2.4, 0.82);
    const tieKnot = makeMesh('spy_tie_knot', tieKnotGeo, matTie);
    tieKnot.position.set(0, trunk.toUpperTorsoY(tieTopPos[1]), tieTopPos[2]);
    trunk.upperTorsoHost.add(tieKnot);
    tieKnotGeo.dispose();

    const tieMidPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.56, 0, 0.016 * S);
    const tieBladeGeo = makeRoundedBox(0.038 * S, 0.21 * S, 0.016 * S, 0.006 * S, 2, 2.4, 0.72);
    const tieBlade = makeMesh('spy_tie_blade', tieBladeGeo, matTie);
    tieBlade.position.set(0, trunk.toUpperTorsoY(tieMidPos[1]), tieMidPos[2]);
    tieBlade.rotation.x = -0.08;
    trunk.upperTorsoHost.add(tieBlade);
    tieBladeGeo.dispose();

    const tieClipGeo = makeRoundedBox(0.044 * S, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.5);
    const tieClip = makeMesh('spy_tie_clip', tieClipGeo, matMetal, false);
    tieClip.position.set(0.004 * S, trunk.toUpperTorsoY(tieMidPos[1] + 0.022 * S), tieMidPos[2] + 0.008 * S);
    trunk.upperTorsoHost.add(tieClip);
    tieClipGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0],
        [-L.torsoW * 0.42, 0.11 * S, 0],
        { mode: 'cross_chest', clearance: 0.038 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('spy_holster_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.30, 0.010 * S);
    const claspGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.5);
    const claspMesh = makeMesh('spy_strap_clasp', claspGeo, matMetal, false);
    claspMesh.position.set(claspPos[0], claspPos[1], claspPos[2]);
    claspMesh.rotation.set(0, 0.30, -0.58);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 1.32, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.076 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const pouchBody = markNamedPart(makeMesh('spy_belt_pouch_l', pouchGeo, matLeather));
    pouchBody.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchBody);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.062 * S, 0.030 * S, 0.078 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('spy_pouch_flap_l', pouchFlapGeo, matCoat, false);
    pouchFlap.position.set(pouchPos[0] + 0.004 * S, pouchPos[1] + 0.028 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchPinGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.5);
    const pouchPin = makeMesh('spy_pouch_clasp_l', pouchPinGeo, matMetal, false);
    pouchPin.position.set(pouchPos[0] + 0.032 * S, pouchPos[1] + 0.016 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchPin);
    pouchPinGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.64, 0.008 * S);
    const packZ = -(backSlice.rz + 0.026 * S);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.64);
    const backPackGeo = makeRoundedBox(0.16 * S, 0.18 * S, 0.068 * S, 0.018 * S, 2, 2.4, 0.94);
    const backPack = markNamedPart(makeMesh('spy_comm_pack', backPackGeo, matLeather));
    backPack.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(backPack);
    backPackGeo.dispose();

    const backTrimGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const backTrim = makeMesh('spy_comm_plate', backTrimGeo, matMetal, false);
    backTrim.position.set(0, packY + 0.010 * S, packZ - 0.032 * S);
    trunk.upperTorsoHost.add(backTrim);
    backTrimGeo.dispose();

    const backLedGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.5);
    const backLed = makeMesh('spy_comm_led', backLedGeo, matEmissive, false);
    backLed.position.set(0.028 * S, packY + 0.044 * S, packZ - 0.042 * S);
    trunk.upperTorsoHost.add(backLed);
    backLedGeo.dispose();

    makeStrutBetween(
        'spy_comm_antenna',
        [-0.056 * S, packY + 0.068 * S, packZ - 0.006 * S],
        [-0.072 * S, packY + 0.21 * S, packZ - 0.028 * S],
        [0.007 * S, 0.004 * S],
        matMetal,
        { embed: 0.015 * S, radialSeg: 8, parent: trunk.upperTorsoHost }
    );

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(hipSlice.rz + 0.020 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 42], y: [-18, 18], z: [-18, 18] }
    });
    const coatTailGeo = makeSubdividedSheet(0.26 * S * buildWidth, 0.27 * S, 0.012 * S, {
        segX: 8, segY: 8, centered: false, topWidthRatio: 0.88, bottomWidthRatio: 1.18,
        wrapCurvX: 1.1, curveZ: -0.045 * S, pleatAmp: 0.008 * S, pleatCount: 3
    });
    const coatTailRig = bindAutoSkinByAxis('spy_coattail', coatTailGeo, matCoat, {
        boneCount: 3, bonePrefix: 'coattail', axis: 'y', invert: true, parent: coattailPivot
    });
    for (let i = 0; i < coatTailRig.bones.length; i++) {
        registerJoint(coatTailRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-12, 36], y: [-16, 16], z: [-16, 16] }
        });
    }
    coatTailGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rCollar = 0.072 * S;
    const collarGeo = makeLatheProfile([
        [0, 0], [rCollar * 1.04, 0], [rCollar * 1.08, 0.020 * S],
        [rCollar * 0.96, 0.048 * S], [rCollar * 0.82, 0.048 * S], [0, 0.042 * S]
    ], 16);
    const collarMesh = makeMesh('spy_shirt_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('spy_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: ledHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.042 * S, 0.022 * S, 0.010 * S, 0.008 * S, 2, 2.4);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.0015 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle !== 'fedora',
        underHelmet: headgearStyle === 'fedora'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const earPtR = evalVinylHeadPoint(L.headH, -88, -4, 0.004 * S);
    const earBodyGeo = makeRoundedBox(0.022 * S, 0.048 * S, 0.036 * S, 0.008 * S, 2, 2.4);
    const earBody = markNamedPart(makeMesh('spy_earpiece_r', earBodyGeo, matLeather, false));
    earBody.position.set(earPtR[0], L.headH * 0.46 + earPtR[1], earPtR[2]);
    trunk.headPivot.add(earBody);
    earBodyGeo.dispose();

    const earLedGeo = makeRoundedBox(0.010 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const earLed = makeMesh('spy_earpiece_led_r', earLedGeo, matEmissive, false);
    earLed.position.set(earPtR[0] - 0.010 * S, L.headH * 0.46 + earPtR[1] + 0.008 * S, earPtR[2] + 0.004 * S);
    trunk.headPivot.add(earLed);
    earLedGeo.dispose();

    const micTipPt = evalVinylHeadPoint(L.headH, -38, -22, 0.014 * S);
    makeStrutBetween(
        'spy_earpiece_mic_r',
        [earPtR[0] - 0.004 * S, L.headH * 0.46 + earPtR[1] - 0.012 * S, earPtR[2] + 0.008 * S],
        [micTipPt[0], L.headH * 0.46 + micTipPt[1], micTipPt[2]],
        [0.005 * S, 0.004 * S],
        matMetal,
        { embed: 0.008 * S, radialSeg: 8, parent: trunk.headPivot }
    );

    if (headgearStyle === 'fedora') {
        const fedoraGroup = makeGroup('spy_fedora_group');
        fedoraGroup.position.set(0, L.headH * 0.46 + L.headH * 0.34, -0.008 * S);
        fedoraGroup.rotation.set(0.07, 0.05, -0.08);
        trunk.headPivot.add(fedoraGroup);

        const brimGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.30 * S, 0.006 * S], [0.315 * S, 0.018 * S],
            [0.24 * S, 0.022 * S], [0.19 * S, 0.026 * S], [0, 0.026 * S]
        ], 24, [1.0, 1.0, 1.08]);
        fedoraGroup.add(markNamedPart(makeMesh('spy_fedora_brim', brimGeo, matCoat)));
        brimGeo.dispose();

        const crownGeo = makeRoundedBox(0.36 * S, 0.145 * S, 0.38 * S, 0.058 * S, 2, 2.4, 0.86);
        const crownMesh = makeMesh('spy_fedora_crown', crownGeo, matCoat);
        crownMesh.position.set(0, 0.082 * S, 0);
        fedoraGroup.add(crownMesh);
        crownGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.022 * S], [0.195 * S, 0.022 * S], [0.198 * S, 0.058 * S], [0, 0.058 * S]
        ], 22, [1.0, 1.0, 1.06]);
        fedoraGroup.add(makeMesh('spy_fedora_band', bandGeo, matTie));
        bandGeo.dispose();

        const pinGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.036 * S, 0.005 * S, 2, 2.5);
        const pinMesh = makeMesh('spy_fedora_pin', pinGeo, matMetal, false);
        pinMesh.position.set(0.196 * S, 0.042 * S, 0.036 * S);
        fedoraGroup.add(pinMesh);
        pinGeo.dispose();
    } else if (headgearStyle === 'spy_shades') {
        const bridgePt = evalVinylHeadPoint(L.headH, 0, -2, 0.018 * S);
        const shadesGroup = makeGroup('spy_shades_group');
        shadesGroup.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(shadesGroup);

        const bridgeGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const bridgeMesh = makeMesh('spy_shades_bridge', bridgeGeo, matMetal, false);
        bridgeMesh.position.set(bridgePt[0], bridgePt[1] + 0.006 * S, bridgePt[2]);
        shadesGroup.add(bridgeMesh);
        bridgeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const lensPt = evalVinylHeadPoint(L.headH, sgn * 22, -4, 0.020 * S);
            const lensGeo = makeRoundedBox(0.092 * S, 0.056 * S, 0.012 * S, 0.010 * S, 2, 2.4);
            const lensMesh = makeMesh(`spy_shades_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlass, false);
            lensMesh.position.set(lensPt[0], lensPt[1], lensPt[2]);
            lensMesh.rotation.y = sgn * 0.24;
            shadesGroup.add(lensMesh);
            lensGeo.dispose();

            const rimGeo = makeRoundedBox(0.098 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.4);
            const rimMesh = makeMesh(`spy_shades_rim_${sgn > 0 ? 'l' : 'r'}`, rimGeo, matMetal, false);
            rimMesh.position.set(lensPt[0], lensPt[1] + 0.028 * S, lensPt[2]);
            rimMesh.rotation.y = sgn * 0.24;
            shadesGroup.add(rimMesh);
            rimGeo.dispose();

            const templeEnd = evalVinylHeadPoint(L.headH, sgn * 86, -1, 0.010 * S);
            makeStrutBetween(
                `spy_shades_arm_${sgn > 0 ? 'l' : 'r'}`,
                [lensPt[0] + sgn * 0.044 * S, lensPt[1] + 0.016 * S, lensPt[2]],
                templeEnd,
                [0.006 * S, 0.005 * S],
                matMetal,
                { embed: 0.006 * S, radialSeg: 8, parent: shadesGroup }
            );
        }
    } else if (headgearStyle === 'tactical_visor') {
        const visorCfg = {
            visorStyle: 'combat_goggle',
            expand: 1.07,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 16,
            faceBotElevDeg: -16,
            visorThick: 0.012 * S
        };
        const visorGeo = makeHelmetVisor(L.headH, visorCfg);
        const visorMesh = markNamedPart(makeMesh('spy_tactical_visor', visorGeo, matGlass, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const visorAccentPt = evalVinylHeadPoint(L.headH, 34, 14, 0.024 * S);
        const visorLedGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.4);
        const visorLed = makeMesh('spy_visor_sensor', visorLedGeo, matEmissive, false);
        visorLed.position.set(visorAccentPt[0], L.headH * 0.46 + visorAccentPt[1], visorAccentPt[2]);
        visorLed.rotation.y = 0.42;
        trunk.headPivot.add(visorLed);
        visorLedGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.62, yEndFrac: 0.96,
            clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`spy_sleeve_cuff_${side}`, cuffGeo, matCoat));
        cuffGeo.dispose();

        const shirtCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.88, yEndFrac: 1.0,
            clearance: 0.008 * S, flareTop: 0.003 * S, flareBot: 0.003 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`spy_shirt_cuff_${side}`, shirtCuffGeo, matShirt));
        shirtCuffGeo.dispose();

        if (side === 'l') {
            const rWatch = 0.026 * S;
            const watchGeo = makeLatheProfile([
                [0, 0], [rWatch * 1.06, 0], [rWatch * 1.06, 0.014 * S], [rWatch * 0.96, 0.018 * S], [0, 0.018 * S]
            ], 16);
            const watchMesh = markNamedPart(makeMesh('spy_wrist_watch_l', watchGeo, matMetal, false));
            watchMesh.position.set(0.044 * S, -L.lowerArmLen * 0.78, 0.018 * S);
            watchMesh.rotation.set(0.32, 0, -Math.PI * 0.5);
            arm.lowerAttachFrame.add(watchMesh);
            mountSurfaceDecal('spy_watch_face_l', watchMesh, matWatchDial, [rWatch * 1.72, rWatch * 1.72], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
            watchGeo.dispose();
        } else {
            const linkGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.5);
            const linkMesh = makeMesh('spy_cufflink_r', linkGeo, matMetal, false);
            linkMesh.position.set(-0.046 * S, -L.lowerArmLen * 0.90, 0);
            arm.lowerAttachFrame.add(linkMesh);
            linkGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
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
            const pW = 0.115 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.125 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`spy_pauldron_${side}`, pGeo, pauldronsTier === 3 ? matMetal : matLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = makeRoundedBox(0.052 * S, 0.016 * S, 0.072 * S, 0.005 * S, 2, 2.4);
                const trimMesh = makeMesh(`spy_pauldron_trim_${side}`, trimGeo, matCoat, false);
                trimMesh.position.set(sgn * (pW * 0.42), 0.036 * S, 0);
                trimMesh.rotation.z = -sgn * 0.36;
                pPivot.add(trimMesh);
                trimGeo.dispose();
            }
        }
    }

    let legR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCoat, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const agileLegSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] }
        };
        registerJoint(leg.upperBone, agileLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        if (side === 'r') {
            legR = leg;
            const thighStrapGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.56,
                clearance: 0.014 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('spy_thigh_strap_r', thighStrapGeo, matLeather));
            thighStrapGeo.dispose();

            const holsterGeo = makeRoundedBox(0.042 * S, 0.115 * S, 0.068 * S, 0.012 * S, 2, 2.4, 0.84);
            const holsterMesh = markNamedPart(makeMesh('spy_thigh_holster_r', holsterGeo, matLeather));
            holsterMesh.position.set(-0.078 * S, -L.upperLegLen * 0.45, 0.006 * S);
            leg.upperAttachFrame.add(holsterMesh);
            holsterGeo.dispose();

            const hBuckleGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.5);
            const hBuckle = makeMesh('spy_thigh_buckle_r', hBuckleGeo, matMetal, false);
            hBuckle.position.set(-0.098 * S, -L.upperLegLen * 0.42, 0.006 * S);
            leg.upperAttachFrame.add(hBuckle);
            hBuckleGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52 + 0.052 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.025 * S, 0.085 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });
    if (legR) {
        addSocket('thigh_holster_r', legR.upperBone, [-0.096 * S, -L.upperLegLen * 0.45, 0.006 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_ranged', 'weapon_melee']
        });
    }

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
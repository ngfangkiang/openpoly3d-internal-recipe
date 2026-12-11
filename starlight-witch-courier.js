// Asset: starlight_witch_courier | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Vinyl-chibi Starlight Witch Courier with diagonal back broomstick holster, courier satchel, and tilted witch hat.
// Rig: biped_humanoid (lite_11 / standard_15) with skinned waist coattail and articulated hat/broom/pauldron pivots.

export const meta = {
    id: 'starlight_witch_courier',
    name: 'Starlight Witch Courier with Broomstick Holster',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'witch', 'courier', 'mage', 'fantasy', 'starlight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_starlight', options: ['midnight_starlight', 'dawn_blossom', 'twilight_plum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'pointed_hat', options: ['pointed_hat', 'courier_beret', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Starlight Express', values: { colorway: 'midnight_starlight', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'pointed_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Flyer', values: { colorway: 'dawn_blossom', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arch-Courier', values: { colorway: 'twilight_plum', accentColor: '', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'pointed_hat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Delivery', values: { colorway: 'midnight_starlight', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'pointed_hat', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sky Post Beret', values: { colorway: 'dawn_blossom', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'courier_beret', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['starlight_flying_broomstick', 'celestial_parcel_satchel', 'witch_courier_postbox', 'astral_owl_familiar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeRoundedBox, makeCurvedPatch,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_starlight', 'dawn_blossom', 'twilight_plum'], 'midnight_starlight');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['pointed_hat', 'courier_beret', 'none'], 'pointed_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        midnight_starlight: { robe: '#262F54', lining: '#45356B', leather: '#5A3A22', brass: '#D4A24C', wood: '#8C5A32', straw: '#D9B464', skin: '#F4C6A8', hair: '#2D2742', gem: '#FF9E2C' },
        dawn_blossom: { robe: '#7A385C', lining: '#B05A7A', leather: '#5C3B28', brass: '#E4B85A', wood: '#9C6B3F', straw: '#E2C285', skin: '#F5C9AC', hair: '#462D2A', gem: '#FF5E9C' },
        twilight_plum: { robe: '#3A2858', lining: '#5A4485', leather: '#442C22', brass: '#CBB26A', wood: '#6E4726', straw: '#CFA85A', skin: '#EEC0A4', hair: '#262A34', gem: '#A86BFF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.midnight_starlight;
    const gemHex = resolveHex(accentColor, pal.gem);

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
        shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        broomLen: 0.92 * S,
        satchelW: 0.14 * S,
        satchelH: 0.15 * S,
        satchelD: 0.068 * S
    });

    const matSkin = makeMat('mat_witch_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_witch_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matRobe = makeMat('mat_witch_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLining = makeMat('mat_witch_lining', 'primary_surface', { color: pal.lining, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_witch_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_witch_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matWood = makeMat('mat_broom_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matStraw = makeMat('mat_broom_straw', 'wood_natural', { color: pal.straw, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket' });
    const matHair = makeMat('mat_witch_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matParchment = makeMat('mat_courier_scroll', 'cloth_accent', { color: '#F6EBD2', roughness: 0.84, metalness: 0.01 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#BEEBFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false });
    const matStarGlow = makeMat('mat_starlight_core', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCourierSeal = makeCanvasDecal('mat_courier_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#3B204A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFD25A';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? rOuter * 0.62 : rOuter * 0.24;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.13, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_starlight;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_witch_robe) matByName.mat_witch_robe.color.set(p.robe);
        if (matByName.mat_witch_lining) matByName.mat_witch_lining.color.set(p.lining);
        if (matByName.mat_witch_leather) matByName.mat_witch_leather.color.set(p.leather);
        if (matByName.mat_witch_brass) matByName.mat_witch_brass.color.set(p.brass);
        if (matByName.mat_broom_wood) matByName.mat_broom_wood.color.set(p.wood);
        if (matByName.mat_broom_straw) matByName.mat_broom_straw.color.set(p.straw);
        if (matByName.mat_witch_hair) matByName.mat_witch_hair.color.set(p.hair);
        if (matByName.mat_starlight_core) {
            matByName.mat_starlight_core.color.set(g);
            setDayEmissive(matByName.mat_starlight_core, g, 0.30);
            setNightEmissive(matByName.mat_starlight_core, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLining));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 24, lapelFlare: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('courier_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.132 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('courier_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.094 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.018 * S, 0.009 * S, 2, 2.5), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.2);
    const buckleGem = makeMesh('belt_buckle_star', buckleGemGeo, matStarGlow, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.007 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.torsoPivot, [0, 0.055 * S, -(L.torsoD * 0.5 + 0.022 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 34], y: [-18, 18], z: [-16, 16] }
    });
    const coattailGeo = makeSubdividedSheet(L.torsoW * 0.92, 0.27 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.86, bottomWidthRatio: 1.24,
        curveZ: -0.055 * S, wrapCurvX: 1.35, pleatAmp: 0.008 * S, pleatCount: 4, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('courier_coattail', coattailGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    for (const b of coattailRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-14, 30], y: [-14, 14], z: [-14, 14] } });
    }
    coattailGeo.dispose();

    const chestStrapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.88, 0.015 * S],
        [-L.torsoW * 0.42, 0.08 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('courier_bandolier_strap', chestStrapGeo, matLeather)));
    chestStrapGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.82, 0, 0.010 * S);
    const broochRingGeo = makeLatheProfile([
        [0, -0.007 * S], [0.028 * S, -0.007 * S], [0.032 * S, 0], [0.028 * S, 0.007 * S], [0, 0.007 * S]
    ], 14);
    const broochRing = makeMesh('starlight_brooch_frame', broochRingGeo, matBrass);
    broochRing.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    broochRing.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(broochRing);
    broochRingGeo.dispose();

    const broochGem = makeMesh('starlight_brooch_gem', makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.2), matStarGlow, false);
    broochGem.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2] + 0.006 * S);
    broochGem.rotation.z = Math.PI * 0.25;
    trunk.upperTorsoHost.add(broochGem);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.118 * S, 0.018 * S], [0.088 * S, 0.048 * S], [0.068 * S, 0.056 * S], [0, 0.056 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('witch_neck_collar', collarGeo, matLining));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.028 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const satchelGroup = makeGroup('courier_satchel_assembly');
    satchelGroup.position.set(-(pelvisW * 0.5 + 0.042 * S), 0.04 * S, -0.015 * S);
    satchelGroup.rotation.set(0.08, -Math.PI * 0.5 + 0.16, -0.10);
    trunk.hipsPivot.add(satchelGroup);

    const satchelBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.satchelW, L.satchelH, L.satchelD, 0.016 * S, 2, 2.4), 0.10);
    const satchelBody = markNamedPart(makeMesh('courier_satchel_body', satchelBodyGeo, matLeather));
    satchelGroup.add(satchelBody);
    satchelBodyGeo.dispose();

    const satchelFlapGeo = makeRoundedBox(L.satchelW + 0.010 * S, L.satchelH * 0.56, L.satchelD + 0.012 * S, 0.014 * S, 2, 2.5);
    const satchelFlap = makeMesh('courier_satchel_flap', satchelFlapGeo, matRobe);
    satchelFlap.position.set(0, L.satchelH * 0.24, 0.006 * S);
    satchelGroup.add(satchelFlap);
    satchelFlapGeo.dispose();

    mountSurfaceDecal('satchel_courier_seal', satchelFlap, matCourierSeal, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: satchelGroup
    });

    const scrollGeo = makeLatheProfile([
        [0, -0.072 * S], [0.016 * S, -0.072 * S], [0.018 * S, -0.062 * S], [0.016 * S, 0.062 * S], [0.018 * S, 0.072 * S], [0, 0.072 * S]
    ], 10);
    const scrollTube = makeMesh('satchel_starlight_scroll', scrollGeo, matParchment);
    scrollTube.position.set(0, L.satchelH * 0.52, -0.004 * S);
    scrollTube.rotation.z = Math.PI * 0.5 + 0.08;
    satchelGroup.add(scrollTube);
    scrollGeo.dispose();

    const holsterBackZ = -(L.torsoD * 0.5 + 0.042 * S);
    const holsterPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.21 * S, 0.032 * S, 0.012 * S, 2, 2.4), 0.10);
    const holsterPlate = markNamedPart(makeMesh('broom_holster_backplate', holsterPlateGeo, matLeather));
    holsterPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), holsterBackZ + 0.012 * S);
    trunk.upperTorsoHost.add(holsterPlate);
    holsterPlateGeo.dispose();

    const holsterTrimGeo = makeRoundedBox(0.184 * S, 0.036 * S, 0.036 * S, 0.008 * S, 2, 2.5);
    const holsterTrim = makeMesh('broom_holster_brass_plate', holsterTrimGeo, matBrass);
    holsterTrim.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), holsterBackZ - 0.002 * S);
    trunk.upperTorsoHost.add(holsterTrim);
    holsterTrimGeo.dispose();

    const broomPivot = mountPivotAtLocal('broom_holster_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.56), holsterBackZ - 0.032 * S], {
        role: 'holster_sway', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-18, 18] }
    });
    const broomOffset = makeOffsetGroup(broomPivot, 'broom_holster_offset', { rot: [0.06, 0, -0.62], pos: [0, 0, 0] });

    for (const [idx, yRing] of [-0.11 * S, 0.11 * S].entries()) {
        const ringGeo = makeLatheProfile([
            [0, -0.018 * S], [0.036 * S, -0.018 * S], [0.040 * S, 0], [0.036 * S, 0.018 * S], [0, 0.018 * S]
        ], 14);
        const ringMesh = makeMesh(`broom_holster_clasp_${idx}`, ringGeo, matBrass);
        ringMesh.position.set(0, yRing, 0);
        broomOffset.add(ringMesh);
        ringGeo.dispose();

        makeStrutBetween(`broom_holster_bridge_${idx}`, [0, yRing, 0], [0, yRing, 0.044 * S], [0.014 * S, 0.016 * S], matLeather, {
            embed: 0.012 * S, radialSeg: 8, parent: broomOffset
        });
    }

    const broomShaftGeo = makeTaperedTube(
        [
            [0, -L.broomLen * 0.34, 0],
            [0.010 * S, -L.broomLen * 0.10, -0.008 * S],
            [-0.008 * S, L.broomLen * 0.20, 0.006 * S],
            [0.012 * S, L.broomLen * 0.50, -0.010 * S]
        ],
        [0.022 * S, 0.019 * S, 0.018 * S, 0.016 * S],
        18, 10
    );
    broomOffset.add(markNamedPart(makeMesh('starlight_broom_shaft', broomShaftGeo, matWood)));
    broomShaftGeo.dispose();

    const broomGripGeo = makeLatheProfile([
        [0, -0.08 * S], [0.023 * S, -0.08 * S], [0.025 * S, 0], [0.023 * S, 0.08 * S], [0, 0.08 * S]
    ], 12);
    const broomGrip = makeMesh('starlight_broom_grip', broomGripGeo, matLeather);
    broomGrip.position.set(0, 0.02 * S, 0);
    broomOffset.add(broomGrip);
    broomGripGeo.dispose();

    const pommelRingGeo = makeLatheProfile([
        [0, -0.022 * S], [0.026 * S, -0.022 * S], [0.036 * S, 0], [0.028 * S, 0.024 * S], [0, 0.028 * S]
    ], 14);
    const pommelRing = makeMesh('broom_star_pommel', pommelRingGeo, matBrass);
    pommelRing.position.set(0.012 * S, L.broomLen * 0.50, -0.010 * S);
    broomOffset.add(pommelRing);
    pommelRingGeo.dispose();

    const broomCorePivot = mountPivotAtLocal('core_pivot', broomOffset, [0.012 * S, L.broomLen * 0.54, -0.010 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 18, spinAxis: 'y' }
    });
    const pommelCrystalGeo = makeRoundedBox(0.036 * S, 0.048 * S, 0.036 * S, 0.010 * S, 2, 2.2);
    const pommelCrystal = makeMesh('broom_starlight_crystal', pommelCrystalGeo, matStarGlow, false);
    pommelCrystal.rotation.set(0, Math.PI * 0.25, 0);
    broomCorePivot.add(pommelCrystal);
    pommelCrystalGeo.dispose();

    const broomBinderGeo = makeLatheProfile([
        [0, -0.028 * S], [0.038 * S, -0.028 * S], [0.044 * S, 0], [0.032 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const broomBinder = makeMesh('broom_bristle_collar', broomBinderGeo, matBrass);
    broomBinder.position.set(0, -L.broomLen * 0.34, 0);
    broomOffset.add(broomBinder);
    broomBinderGeo.dispose();

    const bristleCoreGeo = makeLatheProfile([
        [0, -0.24 * S],
        [0.068 * S, -0.23 * S],
        [0.092 * S, -0.15 * S],
        [0.072 * S, -0.06 * S],
        [0.034 * S, 0.01 * S],
        [0, 0.01 * S]
    ], 14);
    const bristleCore = markNamedPart(makeMesh('broom_bristle_bundle', bristleCoreGeo, matStraw));
    bristleCore.position.set(0, -L.broomLen * 0.34, 0);
    broomOffset.add(bristleCore);
    bristleCoreGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const tuftGeo = makeTaperedTube(
            [
                [Math.cos(ang) * 0.028 * S, -L.broomLen * 0.34, Math.sin(ang) * 0.028 * S],
                [Math.cos(ang) * 0.072 * S, -L.broomLen * 0.34 - 0.12 * S, Math.sin(ang) * 0.072 * S],
                [Math.cos(ang) * 0.060 * S, -L.broomLen * 0.34 - 0.23 * S, Math.sin(ang) * 0.060 * S]
            ],
            [0.018 * S, 0.026 * S, 0.014 * S],
            8, 6
        );
        broomOffset.add(makeMesh(`broom_bristle_tuft_${i}`, tuftGeo, matStraw));
        tuftGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeLatheProfile([
            [0, -0.004 * S], [0.022 * S, -0.004 * S], [0.022 * S, 0.004 * S], [0, 0.004 * S]
        ], 10, [1.25, 0.5, 0.85]);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blushMesh.rotation.x = Math.PI * 0.5;
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.001 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'none',
        underHelmet: headgearStyle !== 'none'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'pointed_hat') {
        const hatPivot = mountPivotAtLocal('hat_pivot', trunk.headPivot, [0, L.headH * 0.86, -0.012 * S], {
            role: 'hat_tilt', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-14, 14], z: [-16, 16] }
        });
        const hatOffset = makeOffsetGroup(hatPivot, 'hat_offset', { rot: [-0.14, 0.06, -0.15], pos: [0, 0, 0] });

        const brimGeo = makeLatheProfile([
            [0, -0.012 * S],
            [0.24 * S, -0.016 * S],
            [0.37 * S, -0.036 * S],
            [0.40 * S, -0.024 * S],
            [0.38 * S, -0.006 * S],
            [0.22 * S, 0.016 * S],
            [0.15 * S, 0.036 * S],
            [0, 0.036 * S]
        ], 24);
        hatOffset.add(markNamedPart(makeMesh('witch_hat_brim', brimGeo, matRobe)));
        brimGeo.dispose();

        const hatBandGeo = makeLatheProfile([
            [0, 0.018 * S], [0.168 * S, 0.018 * S], [0.162 * S, 0.076 * S], [0, 0.076 * S]
        ], 20);
        hatOffset.add(makeMesh('witch_hat_band', hatBandGeo, matLeather));
        hatBandGeo.dispose();

        const hatBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.5), 0.14);
        const hatBuckle = makeMesh('witch_hat_buckle', hatBuckleGeo, matBrass);
        hatBuckle.position.set(0.035 * S, 0.048 * S, 0.162 * S);
        hatBuckle.rotation.y = 0.22;
        hatOffset.add(hatBuckle);
        hatBuckleGeo.dispose();

        const hatCrownGeo = makeTaperedTube(
            [
                [0, 0.04 * S, 0],
                [-0.015 * S, 0.19 * S, -0.022 * S],
                [-0.068 * S, 0.34 * S, -0.075 * S],
                [-0.145 * S, 0.43 * S, -0.135 * S],
                [-0.185 * S, 0.39 * S, -0.165 * S]
            ],
            [0.158 * S, 0.122 * S, 0.074 * S, 0.032 * S, 0.010 * S],
            20, 16
        );
        hatOffset.add(markNamedPart(makeMesh('witch_hat_crown', hatCrownGeo, matRobe)));
        hatCrownGeo.dispose();

        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.018 * S, 0.020 * S], [0, 0.026 * S]
        ], 10);
        const lanternCap = makeMesh('hat_lantern_cap', lanternCapGeo, matBrass);
        lanternCap.position.set(-0.185 * S, 0.352 * S, -0.165 * S);
        hatOffset.add(lanternCap);
        lanternCapGeo.dispose();

        makeStrutBetween('hat_lantern_chain', [-0.185 * S, 0.39 * S, -0.165 * S], [-0.185 * S, 0.365 * S, -0.165 * S], 0.005 * S, matBrass, {
            embed: 0.006 * S, radialSeg: 6, parent: hatOffset
        });

        const lanternGlass = makeMesh('hat_lantern_glass', makeRoundedBox(0.038 * S, 0.044 * S, 0.038 * S, 0.012 * S, 2, 2.3), matGlass, false);
        lanternGlass.position.set(-0.185 * S, 0.332 * S, -0.165 * S);
        hatOffset.add(lanternGlass);

        const lanternCore = makeMesh('hat_lantern_core', makeRoundedBox(0.020 * S, 0.024 * S, 0.020 * S, 0.007 * S, 2, 2.2), matStarGlow, false);
        lanternCore.position.set(-0.185 * S, 0.332 * S, -0.165 * S);
        hatOffset.add(lanternCore);
    } else if (headgearStyle === 'courier_beret') {
        const beretPivot = mountPivotAtLocal('hat_pivot', trunk.headPivot, [0, L.headH * 0.87, -0.01 * S], {
            role: 'hat_tilt', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-14, 14] }
        });
        const beretOffset = makeOffsetGroup(beretPivot, 'beret_offset', { rot: [-0.12, 0, -0.22], pos: [0, 0, 0] });

        const beretGeo = makeLatheProfile([
            [0, -0.010 * S], [0.185 * S, -0.010 * S], [0.245 * S, 0.042 * S], [0.220 * S, 0.105 * S], [0.115 * S, 0.128 * S], [0, 0.122 * S]
        ], 22);
        beretOffset.add(markNamedPart(makeMesh('courier_beret_cap', beretGeo, matRobe)));
        beretGeo.dispose();

        const beretBandGeo = makeLatheProfile([
            [0, -0.018 * S], [0.192 * S, -0.018 * S], [0.192 * S, 0.014 * S], [0, 0.014 * S]
        ], 20);
        beretOffset.add(makeMesh('courier_beret_band', beretBandGeo, matLeather));
        beretBandGeo.dispose();

        const beretPom = makeMesh('courier_beret_pom', makeRoundedBox(0.036 * S, 0.030 * S, 0.036 * S, 0.014 * S, 2, 2.4), matBrass);
        beretPom.position.set(0, 0.132 * S, 0);
        beretOffset.add(beretPom);

        const beretPin = makeMesh('courier_beret_star_pin', makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.3), matStarGlow, false);
        beretPin.position.set(0.095 * S, 0.056 * S, 0.198 * S);
        beretPin.rotation.set(-0.2, 0.42, Math.PI * 0.25);
        beretOffset.add(beretPin);
    } else {
        const pinMesh = makeMesh('star_hairpin', makeRoundedBox(0.042 * S, 0.042 * S, 0.018 * S, 0.008 * S, 2, 2.3), matBrass);
        pinMesh.rotation.z = Math.PI * 0.25;
        snapToSurface(pinMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: 58, elevationDeg: 32, normalOffset: 0.020 * S
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.52, yEndFrac: 0.96,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.018 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matLining));
        cuffGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.48, yEndFrac: 0.60,
            clearance: 0.019 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_brass_trim_${side}`, trimGeo, matBrass));
        trimGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }), 0.12);
            const pMesh = makeMesh(`courier_pauldron_${side}`, pGeo, pauldronsTier === 3 ? matBrass : matRobe);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier === 3) {
                const crestMesh = makeMesh(`pauldron_star_crest_${side}`, makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.2), matStarGlow, false);
                crestMesh.position.set(sgn * (pW * 0.42), 0.044 * S, 0);
                crestMesh.rotation.z = Math.PI * 0.25;
                pPivot.add(crestMesh);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLining, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.055 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.05 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.shoulderLocalY + 0.07 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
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
// Asset: classroom_teacher | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Classroom Teacher

export const meta = {
    id: 'classroom_teacher',
    name: 'Classroom Teacher',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'teacher', 'school', 'academy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_tweed', options: ['classic_tweed', 'navy_academy', 'science_lab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        outfitStyle: { type: 'select', group: 'structure', default: 'tweed_blazer', options: ['tweed_blazer', 'knit_vest', 'lab_coat'] },
        hasSatchel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Lecturer', values: { colorway: 'classic_tweed', accentColor: '', buildWidth: 1.0, outfitStyle: 'tweed_blazer', hasSatchel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Junior Tutor', values: { colorway: 'navy_academy', accentColor: '', buildWidth: 0.88, outfitStyle: 'knit_vest', hasSatchel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Senior Professor', values: { colorway: 'classic_tweed', accentColor: '#D4A24C', buildWidth: 1.18, outfitStyle: 'tweed_blazer', hasSatchel: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Evening Lab', values: { colorway: 'science_lab', accentColor: '#00E5FF', buildWidth: 1.0, outfitStyle: 'lab_coat', hasSatchel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Campus Mentor', values: { colorway: 'navy_academy', accentColor: '#C93B4B', buildWidth: 0.94, outfitStyle: 'knit_vest', hasSatchel: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['classroom_chalkboard', 'wooden_teacher_desk', 'vintage_desk_globe', 'stack_of_textbooks'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeVinylHead, evalVinylHeadPoint, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeBonePivot, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_tweed', 'navy_academy', 'science_lab'], 'classic_tweed');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const outfitStyle = pick(options.outfitStyle, ['tweed_blazer', 'knit_vest', 'lab_coat'], 'tweed_blazer');
    const hasSatchel = options.hasSatchel !== undefined ? Boolean(options.hasSatchel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, outfitStyle, hasSatchel, nightMode, scale: S });

    const PALETTES = {
        classic_tweed: { jacket: '#8C6A4A', shirt: '#F7F2E8', slacks: '#3D4552', leather: '#5A3A22', accent: '#C93B4B', metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', sole: '#2B2F38', led: '#FF9E2C' },
        navy_academy: { jacket: '#2E4368', shirt: '#F4F6FA', slacks: '#4A4E59', leather: '#4A3222', accent: '#D4A24C', metal: '#D4A24C', skin: '#F2C1A0', hair: '#262A34', sole: '#252932', led: '#FF9E2C' },
        science_lab: { jacket: '#E6ECF2', shirt: '#3B6E8C', slacks: '#333A45', leather: '#3A414A', accent: '#2F6FD6', metal: '#B8C4D0', skin: '#F4C6A8', hair: '#4A3428', sole: '#232830', led: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_tweed;
    const accentHex = resolveHex(accentColor, pal.accent);
    const ledHex = resolveHex(accentColor, pal.led);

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
        rEye: 0.064 * 0.42 * S,
        rLens: 0.056 * S
    });

    const matSkin = makeMat('mat_teacher_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_teacher_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matJacket = makeMat('mat_teacher_jacket', 'primary_surface', { color: pal.jacket, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_teacher_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matSlacks = makeMat('mat_teacher_slacks', 'secondary_trim', { color: pal.slacks, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_teacher_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matAccent = makeMat('mat_teacher_accent', 'cloth_accent', { color: accentHex, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_teacher_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_teacher_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_teacher_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_teacher_glass', 'glass_clear', { color: '#9BE0FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false });
    const matLed = makeMat('mat_teacher_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.10,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22, nightEmissive: ledHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matIdDecal = makeCanvasDecal('mat_teacher_id_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2E4368';
        ctx.fillRect(0, 0, w, h * 0.28);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('FACULTY', w * 0.5, h * 0.20, w * 0.86);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.10, h * 0.38, w * 0.30, h * 0.44);
        ctx.fillStyle = '#334155';
        ctx.fillRect(w * 0.46, h * 0.42, w * 0.42, h * 0.09);
        ctx.fillRect(w * 0.46, h * 0.57, w * 0.34, h * 0.08);
        ctx.fillRect(w * 0.46, h * 0.71, w * 0.38, h * 0.08);
    }, { width: 256, height: 192, transparent: false, roughness: 0.38, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_tweed;
        const aHex = rHex(applied.accentColor, p.accent);
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_teacher_jacket) matByName.mat_teacher_jacket.color.set(p.jacket);
        if (matByName.mat_teacher_shirt) matByName.mat_teacher_shirt.color.set(p.shirt);
        if (matByName.mat_teacher_slacks) matByName.mat_teacher_slacks.color.set(p.slacks);
        if (matByName.mat_teacher_leather) matByName.mat_teacher_leather.color.set(p.leather);
        if (matByName.mat_teacher_accent) matByName.mat_teacher_accent.color.set(aHex);
        if (matByName.mat_teacher_metal) matByName.mat_teacher_metal.color.set(p.metal);
        if (matByName.mat_teacher_hair) matByName.mat_teacher_hair.color.set(p.hair);
        if (matByName.mat_teacher_led) {
            matByName.mat_teacher_led.color.set(lHex);
            setDayEmissive(matByName.mat_teacher_led, lHex, 0.22);
            setNightEmissive(matByName.mat_teacher_led, lHex, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSlacks);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const openDeg = outfitStyle === 'knit_vest' ? 24 : 34;
    const hemFlare = outfitStyle === 'lab_coat' ? 0.032 * S : 0.020 * S;
    const outerGeo = makeConformedGarmentShell(torsoSpec, 0.018 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S,
        thickness: 0.016 * S,
        openFrontDeg: openDeg,
        lapelFlare: outfitStyle === 'knit_vest' ? 0.008 * S : 0.018 * S,
        hemFlare
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_outer_garment', outerGeo, matJacket)));
    outerGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.12 * S, { overOuterGarment: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.088 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.052 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    for (const [idx, sgn] of [-1, 1].entries()) {
        const loopPos = torsoSpec.evalOuterSurfaceAt(0.088 * S, Math.PI + sgn * 0.42, 0.002 * S);
        const loopGeo = makeRoundedBox(0.016 * S, 0.054 * S, 0.016 * S, 0.004 * S, 2, 2.2);
        const loopMesh = makeMesh(`belt_loop_back_${idx + 1}`, loopGeo, matJacket);
        loopMesh.position.set(loopPos[0], loopPos[1], loopPos[2]);
        trunk.torsoPivot.add(loopMesh);
        loopGeo.dispose();
    }

    const backSeamPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.48, Math.PI, 0.002 * S);
    const backVentGeo = makeRoundedBox(0.016 * S, L.torsoH * 0.56, 0.014 * S, 0.004 * S, 2, 2.2);
    const backVent = makeMesh('jacket_back_seam', backVentGeo, matLeather);
    backVent.position.set(backSeamPos[0], backSeamPos[1], backSeamPos[2]);
    trunk.torsoPivot.add(backVent);
    backVentGeo.dispose();

    if (outfitStyle === 'lab_coat') {
        const coatStrapPos = torsoSpec.evalOuterSurfaceAt(0.16 * S, Math.PI, 0.004 * S);
        const coatStrapGeo = makeRoundedBox(L.torsoW * 0.56, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.3);
        const coatStrap = makeMesh('lab_back_halfbelt', coatStrapGeo, matJacket);
        coatStrap.position.set(coatStrapPos[0], coatStrapPos[1], coatStrapPos[2]);
        trunk.torsoPivot.add(coatStrap);
        coatStrapGeo.dispose();

        const tailPivot = makeBonePivot('coat_tail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(hipSlice.rz + 0.022 * S)], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 32], z: [-14, 14] }
        });
        const tailGeo = makeSubdividedSheet(L.torsoW * 0.96, 0.28 * S, 0.014 * S, {
            segX: 10, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.12,
            curveZ: -0.04 * S, wrapCurvX: 1.1, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
        });
        const tailRig = bindAutoSkinByAxis('coat_tail', tailGeo, matJacket, {
            boneCount: 2, bonePrefix: 'coat_tail', axis: 'y', invert: true, parent: tailPivot
        });
        tailRig.mesh.receiveShadow = false;
        tailGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.072 * S, 0],
        [0.078 * S, 0.026 * S],
        [0.064 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('shirt_collar', collarGeo, matShirt));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const tieTopPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.90, 0, 0.012 * S);
    const tieKnotGeo = makeRoundedBox(0.034 * S, 0.032 * S, 0.022 * S, 0.008 * S, 2, 2.4, 0.86);
    const tieKnot = markNamedPart(makeMesh('necktie_knot', tieKnotGeo, matAccent));
    tieKnot.position.set(tieTopPos[0], trunk.toUpperTorsoY(tieTopPos[1]), tieTopPos[2]);
    trunk.upperTorsoHost.add(tieKnot);
    tieKnotGeo.dispose();

    const tiePts = [
        torsoSpec.evalSurfaceAt(L.torsoH * 0.86, 0, 0.013 * S),
        torsoSpec.evalSurfaceAt(L.torsoH * 0.62, 0, 0.016 * S),
        torsoSpec.evalSurfaceAt(L.torsoH * 0.34, 0, 0.015 * S),
        torsoSpec.evalSurfaceAt(L.torsoH * 0.22, 0, 0.012 * S)
    ];
    const tieBladeGeo = makeTaperedTube(tiePts, [0.013 * S, 0.020 * S, 0.024 * S, 0.007 * S], 10, 8, {
        profile: 'strap', aspect: 0.35, normalHint: [0, 0, 1]
    });
    const tieBlade = makeMesh('necktie_blade', tieBladeGeo, matAccent);
    trunk.torsoPivot.add(tieBlade);
    tieBladeGeo.dispose();

    const tieClipPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.56, 0, 0.022 * S);
    const tieClipGeo = makeRoundedBox(0.034 * S, 0.009 * S, 0.010 * S, 0.003 * S, 2, 2.2);
    const tieClip = makeMesh('necktie_clip', tieClipGeo, matMetal);
    tieClip.position.set(tieClipPos[0], tieClipPos[1], tieClipPos[2]);
    trunk.torsoPivot.add(tieClip);
    tieClipGeo.dispose();

    const pocketPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.52, 0.003 * S);
    const pocketGeo = makeRoundedBox(0.056 * S, 0.054 * S, 0.016 * S, 0.005 * S, 2, 2.2);
    const chestPocket = markNamedPart(makeMesh('chest_pocket', pocketGeo, matJacket));
    chestPocket.position.set(pocketPos[0], trunk.toUpperTorsoY(pocketPos[1]), pocketPos[2]);
    chestPocket.rotation.y = 0.44;
    trunk.upperTorsoHost.add(chestPocket);
    pocketGeo.dispose();

    for (const [idx, dx] of [-0.012 * S, 0.010 * S].entries()) {
        const penGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.056 * S, 8);
        const penMesh = makeMesh(`pocket_pen_${idx + 1}`, penGeo, idx === 0 ? matAccent : matMetal);
        penMesh.position.set(dx, 0.024 * S, 0.002 * S);
        penMesh.rotation.z = idx === 0 ? 0.08 : -0.06;
        chestPocket.add(penMesh);
        penGeo.dispose();
    }

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.52, -0.46, 0.008 * S);
    const badgeGeo = makeRoundedBox(0.062 * S, 0.048 * S, 0.012 * S, 0.004 * S, 2, 2.2);
    const badgeHolder = markNamedPart(makeMesh('faculty_id_badge', badgeGeo, matLeather));
    badgeHolder.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgeHolder.rotation.y = -0.38;
    trunk.upperTorsoHost.add(badgeHolder);
    badgeGeo.dispose();

    mountSurfaceDecal('faculty_id_face', badgeHolder, matIdDecal, [0.052 * S, 0.038 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: badgeHolder
    });

    const badgeLedGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const badgeLed = makeMesh('faculty_id_led', badgeLedGeo, matLed, false);
    badgeLed.position.set(0.022 * S, 0.018 * S, 0.007 * S);
    badgeHolder.add(badgeLed);
    badgeLedGeo.dispose();

    for (const [idx, yFrac] of [0.34, 0.50, 0.66].entries()) {
        const btnPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * yFrac, -0.24, 0.003 * S);
        const btnGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.008 * S, 8);
        btnGeo.rotateX(Math.PI * 0.5);
        const btn = makeMesh(`jacket_button_${idx + 1}`, btnGeo, matMetal, false);
        btn.position.set(btnPos[0], btnPos[1], btnPos[2]);
        trunk.torsoPivot.add(btn);
        btnGeo.dispose();
    }

    if (hasSatchel) {
        const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 1.32, 0.012 * S);
        const strapEnd = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.78, 0.014 * S);
        const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
            mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S, inBackMountSpace: false
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('satchel_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const bagPos = torsoSpec.evalOuterSurfaceAt(0.04 * S, -1.92, 0.048 * S);
        const satchelGeo = makeRoundedBox(0.088 * S, 0.19 * S, 0.21 * S, 0.020 * S, 2, 2.3);
        const satchelBody = markNamedPart(makeMesh('satchel_bag', satchelGeo, matLeather));
        satchelBody.position.set(bagPos[0], bagPos[1], bagPos[2]);
        satchelBody.rotation.set(0.08, -0.24, 0.14);
        trunk.torsoPivot.add(satchelBody);
        satchelGeo.dispose();

        const flapGeo = makeRoundedBox(0.094 * S, 0.095 * S, 0.216 * S, 0.018 * S, 2, 2.3);
        const satchelFlap = makeMesh('satchel_flap', flapGeo, matLeather);
        satchelFlap.position.set(-0.004 * S, 0.052 * S, 0);
        satchelBody.add(satchelFlap);
        flapGeo.dispose();

        for (const [idx, zOff] of [-0.058 * S, 0.058 * S].entries()) {
            const claspGeo = makeRoundedBox(0.018 * S, 0.028 * S, 0.020 * S, 0.004 * S, 2, 2.2);
            const clasp = makeMesh(`satchel_clasp_${idx + 1}`, claspGeo, matMetal);
            clasp.position.set(-0.046 * S, 0.004 * S, zOff);
            satchelBody.add(clasp);
            claspGeo.dispose();
        }

        const bookGeo = makeRoundedBox(0.032 * S, 0.14 * S, 0.13 * S, 0.006 * S, 2, 2.2);
        const satchelBook = makeMesh('satchel_textbook', bookGeo, matAccent);
        satchelBook.position.set(0.016 * S, 0.068 * S, -0.015 * S);
        satchelBook.rotation.z = -0.10;
        satchelBody.add(satchelBook);
        bookGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: '#3B2820', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.2, 0.72, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'vinyl_button',
        mouthStyle: roleProfile.mouthStyle === 'stoic_line' ? 'sculpted_cavity' : roleProfile.mouthStyle
    });

    const headCenterY = L.headH * 0.46;
    const eyePtL = evalVinylHeadPoint(L.headH, 22, -4, 0.024 * S);
    const eyePtR = evalVinylHeadPoint(L.headH, -22, -4, 0.024 * S);
    const bridgeMid = evalVinylHeadPoint(L.headH, 0, -2, 0.028 * S);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const pt = sgn > 0 ? eyePtL : eyePtR;
        const sideTag = sgn > 0 ? 'l' : 'r';
        const rimGeo = new THREE.TorusGeometry(L.rLens, 0.0065 * S, 10, 22);
        const rimMesh = markNamedPart(makeMesh(`glasses_rim_${sideTag}`, rimGeo, matMetal));
        rimMesh.position.set(pt[0], headCenterY + pt[1], pt[2]);
        rimMesh.rotation.y = sgn * 0.22;
        trunk.headPivot.add(rimMesh);
        rimGeo.dispose();

        const lensGeo = new THREE.CylinderGeometry(L.rLens * 0.94, L.rLens * 0.94, 0.004 * S, 18);
        lensGeo.rotateX(Math.PI * 0.5);
        const lensMesh = makeMesh(`glasses_lens_${sideTag}`, lensGeo, matGlass, false);
        rimMesh.add(lensMesh);
        lensGeo.dispose();

        const earPt = evalVinylHeadPoint(L.headH, sgn * 84, 2, 0.012 * S);
        const templePts = [
            [pt[0] + sgn * L.rLens * 0.92, headCenterY + pt[1] + 0.004 * S, pt[2] - 0.004 * S],
            [earPt[0] + sgn * 0.006 * S, headCenterY + earPt[1] + 0.004 * S, earPt[2] + 0.02 * S],
            [earPt[0] - sgn * 0.004 * S, headCenterY + earPt[1] - 0.018 * S, earPt[2] - 0.024 * S]
        ];
        const templeGeo = makeTaperedTube(templePts, [0.0045 * S, 0.0042 * S, 0.0038 * S], 8, 6);
        trunk.headPivot.add(makeMesh(`glasses_temple_${idx + 1}`, templeGeo, matMetal, false));
        templeGeo.dispose();
    }

    const bridgePts = [
        [eyePtR[0] + L.rLens * 0.88, headCenterY + eyePtR[1] + 0.004 * S, eyePtR[2]],
        [bridgeMid[0], headCenterY + bridgeMid[1] + 0.008 * S, bridgeMid[2]],
        [eyePtL[0] - L.rLens * 0.88, headCenterY + eyePtL[1] + 0.004 * S, eyePtL[2]]
    ];
    const bridgeGeo = makeTaperedTube(bridgePts, [0.0048 * S, 0.0052 * S, 0.0048 * S], 8, 6);
    trunk.headPivot.add(makeMesh('glasses_bridge', bridgeGeo, matMetal, false));
    bridgeGeo.dispose();

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: true });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    const armMat = outfitStyle === 'knit_vest' ? matShirt : matJacket;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, armMat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        if (outfitStyle === 'tweed_blazer') {
            const patchGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.58, yEndFrac: 0.96, clearance: 0.008 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            arm.upperAttachFrame.add(makeMesh(`elbow_patch_${side}`, patchGeo, matLeather));
            patchGeo.dispose();
        }

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.98, clearance: 0.010 * S, flareTop: 0.005 * S, flareBot: 0.007 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matShirt));
        cuffGeo.dispose();

        if (side === 'l') {
            const watchBandGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.80, yEndFrac: 0.92, clearance: 0.015 * S, flareTop: 0.003 * S, flareBot: 0.003 * S
            });
            arm.lowerAttachFrame.add(makeMesh('smartwatch_band', watchBandGeo, matLeather));
            watchBandGeo.dispose();

            const watchFaceGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.012 * S, 0.004 * S, 2, 2.2);
            const watchFace = makeMesh('smartwatch_dial', watchFaceGeo, matLed, false);
            watchFace.position.set(0.044 * S, -L.lowerArmLen * 0.86, 0.018 * S);
            watchFace.rotation.y = 0.72;
            arm.lowerAttachFrame.add(watchFace);
            watchFaceGeo.dispose();
        }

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
        const leg = makeSkinnedLimb(`leg_${side}`, matSlacks, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const hemGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.82, clearance: 0.010 * S, flareTop: 0.004 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`trouser_cuff_${side}`, hemGeo, matSlacks));
        hemGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
// Asset: nurse | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Clinic Nurse with hybrid skinned biped rig, facial morphs, nurse cap/ribbon, stethoscope & medical pouch.

export const meta = {
    id: 'nurse',
    name: 'Clinic Nurse',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'nurse', 'medical', 'clinic', 'hospital', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_white', options: ['classic_white', 'scrubs_teal', 'pediatric_pink'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        headgearStyle: { type: 'select', group: 'structure', default: 'nurse_cap', options: ['nurse_cap', 'hair_ribbon', 'none'] },
        hasStethoscope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ward Nurse', values: { colorway: 'classic_white', accentColor: '', buildWidth: 1.0, headgearStyle: 'nurse_cap', hasStethoscope: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Clinic Intern', values: { colorway: 'pediatric_pink', accentColor: '', buildWidth: 0.92, headgearStyle: 'hair_ribbon', hasStethoscope: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Head Matron', values: { colorway: 'classic_white', accentColor: '#2F6FD6', buildWidth: 1.12, headgearStyle: 'nurse_cap', hasStethoscope: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Shift ER', values: { colorway: 'scrubs_teal', accentColor: '#00E5FF', buildWidth: 1.0, headgearStyle: 'none', hasStethoscope: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Triage Specialist', values: { colorway: 'scrubs_teal', accentColor: '#FF3B6B', buildWidth: 1.04, headgearStyle: 'hair_ribbon', hasStethoscope: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medical_triage_cart', 'first_aid_kit_pickup', 'hospital_ward_bed', 'clinic_clipboard_tool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeCurvedPatch, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_white', 'scrubs_teal', 'pediatric_pink'], 'classic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['nurse_cap', 'hair_ribbon', 'none'], 'nurse_cap');
    const hasStethoscope = options.hasStethoscope !== undefined ? Boolean(options.hasStethoscope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasStethoscope, nightMode, scale: S });

    const PALETTES = {
        classic_white: { uniform: '#F2F6FA', trim: '#2F6FD6', pants: '#DCE6F0', leather: '#4B362A', shoe: '#EAF0F6', metal: '#C4CFD8', skin: '#F4C6A8', hair: '#3B2820', accent: '#D93B4E', iris: '#3A6EA5' },
        scrubs_teal: { uniform: '#3B8E9C', trim: '#235663', pants: '#2E7280', leather: '#3A414A', shoe: '#2E3642', metal: '#B8C4D0', skin: '#F2C1A0', hair: '#262A34', accent: '#00E5FF', iris: '#2B8C9C' },
        pediatric_pink: { uniform: '#F3C2CE', trim: '#C94E6E', pants: '#E6D8DE', leather: '#5A3D32', shoe: '#F7EEF2', metal: '#D4A24C', skin: '#F6CCB2', hair: '#5A3A28', accent: '#FF3B6B', iris: '#8E5A8A' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_white;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.188 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.065 * 0.42 * S
    });

    const matSkin = makeMat('mat_nurse_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_nurse_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matUniform = makeMat('mat_nurse_uniform', 'cloth_accent', { color: pal.uniform, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_nurse_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_nurse_pants', 'cloth_accent', { color: pal.pants, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_nurse_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matShoe = makeMat('mat_nurse_shoe', 'primary_surface', { color: pal.shoe, roughness: 0.42, metalness: 0.04 });
    const matMetal = makeMat('mat_nurse_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_nurse_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matRubber = makeMat('mat_nurse_rubber', 'secondary_trim', { color: '#2B323D', roughness: 0.76, metalness: 0.02, microKind: 'rubber' });
    const matAccent = makeMat('mat_nurse_accent', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.10,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.12,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_nurse_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, 0, w, h * 0.28);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('RN CLINIC', w * 0.5, h * 0.20, w * 0.88);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.16, h * 0.42, w * 0.22, h * 0.08);
        ctx.fillRect(w * 0.23, h * 0.35, w * 0.08, h * 0.22);
        ctx.fillStyle = '#3A414A';
        ctx.fillRect(w * 0.46, h * 0.42, w * 0.40, h * 0.06);
        ctx.fillRect(w * 0.46, h * 0.54, w * 0.32, h * 0.05);
        ctx.fillStyle = '#8E99A8';
        ctx.fillRect(w * 0.14, h * 0.74, w * 0.72, h * 0.12);
    }, { width: 256, height: 192, roughness: 0.35, metalness: 0.02, transparent: false });

    const watchDialMat = makeCanvasDecal('mat_nurse_watch_dial', (ctx, w, h) => {
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B323D';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#2B323D';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.22);
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.74, h * 0.56);
        ctx.stroke();
        ctx.fillStyle = '#D93B4E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 10, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 128, roughness: 0.18, metalness: 0.05, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_white;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_nurse_uniform) matByName.mat_nurse_uniform.color.set(p.uniform);
        if (matByName.mat_nurse_trim) matByName.mat_nurse_trim.color.set(p.trim);
        if (matByName.mat_nurse_pants) matByName.mat_nurse_pants.color.set(p.pants);
        if (matByName.mat_nurse_leather) matByName.mat_nurse_leather.color.set(p.leather);
        if (matByName.mat_nurse_shoe) matByName.mat_nurse_shoe.color.set(p.shoe);
        if (matByName.mat_nurse_metal) matByName.mat_nurse_metal.color.set(p.metal);
        if (matByName.mat_nurse_hair) matByName.mat_nurse_hair.color.set(p.hair);
        if (matByName.mat_nurse_accent) {
            matByName.mat_nurse_accent.color.set(aHex);
            setDayEmissive(matByName.mat_nurse_accent, aHex, 0.12);
            setNightEmissive(matByName.mat_nurse_accent, aHex, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matPants));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.028 * S
    });
    const tunicMesh = markNamedPart(makeMesh('nurse_tunic', tunicGeo, matUniform));
    trunk.torsoPivot.add(tunicMesh);
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.07 * S, 0.132 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('nurse_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.101 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.052 * S, 0.046 * S, 0.020 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('nurse_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const collarRingPts = [];
    const rCollar = 0.072 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        collarRingPts.push([Math.sin(a) * rCollar, Math.cos(a) > 0 ? -0.012 * S * Math.cos(a) : 0.004 * S, Math.cos(a) * rCollar]);
    }
    const collarGeo = makeTaperedTube(collarRingPts, 0.015 * S, 24, 8, { closed: true, profile: 'd_trim' });
    const collarMesh = markNamedPart(makeMesh('nurse_collar', collarGeo, matUniform));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const lapelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.054 * S, 0.016 * S, 0.006 * S, 2, 2.4, 0.78), 0.10);
        const lapel = makeMesh(`collar_lapel_${sgn > 0 ? 'l' : 'r'}`, lapelGeo, matTrim);
        const lapelPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.87, sgn * 0.36, 0.002 * S);
        lapel.position.set(lapelPt[0], trunk.toUpperTorsoY(lapelPt[1]), lapelPt[2]);
        lapel.rotation.set(0.18, sgn * 0.32, sgn * 0.42);
        trunk.upperTorsoHost.add(lapel);
        lapelGeo.dispose();
    }

    const pocketPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0.46, 0.004 * S);
    const pocketGeo = makeRoundedBox(0.064 * S, 0.068 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const pocketMesh = makeMesh('chest_pocket_l', pocketGeo, matUniform);
    pocketMesh.position.set(pocketPt[0], trunk.toUpperTorsoY(pocketPt[1]), pocketPt[2]);
    pocketMesh.rotation.set(0, 0.42, 0);
    trunk.upperTorsoHost.add(pocketMesh);
    pocketGeo.dispose();

    const pocketTrimGeo = makeRoundedBox(0.066 * S, 0.014 * S, 0.020 * S, 0.004 * S, 2, 2.4);
    const pocketTrim = makeMesh('chest_pocket_trim', pocketTrimGeo, matTrim);
    pocketTrim.position.set(0, 0.026 * S, 0.002 * S);
    pocketMesh.add(pocketTrim);
    pocketTrimGeo.dispose();

    const penGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.056 * S, 8);
    const penMesh = makeMesh('pocket_pen', penGeo, matMetal);
    penMesh.position.set(0.016 * S, 0.028 * S, 0.005 * S);
    penMesh.rotation.z = -0.14;
    pocketMesh.add(penMesh);
    penGeo.dispose();

    const badgeGeo = makeRoundedBox(0.056 * S, 0.042 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const badgePlate = markNamedPart(makeMesh('nurse_id_badge', badgeGeo, matMetal));
    badgePlate.position.set(-0.006 * S, -0.002 * S, 0.011 * S);
    pocketMesh.add(badgePlate);
    badgeGeo.dispose();
    mountSurfaceDecal('nurse_id_decal', badgePlate, badgeDecalMat, [0.048 * S, 0.034 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const pouchPt = torsoSpec.evalOuterSurfaceAt(0.092 * S, -1.28, 0.014 * S);
    const pouchGroup = makeGroup('med_pouch_r_group');
    pouchGroup.position.set(pouchPt[0], pouchPt[1], pouchPt[2]);
    pouchGroup.rotation.set(0, -1.24, -0.08);
    trunk.torsoPivot.add(pouchGroup);

    const pouchBodyGeo = makeRoundedBox(0.082 * S, 0.086 * S, 0.044 * S, 0.012 * S, 2, 2.4);
    const pouchBody = markNamedPart(makeMesh('med_pouch_r', pouchBodyGeo, matLeather));
    pouchGroup.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.086 * S, 0.036 * S, 0.048 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('med_pouch_flap', pouchFlapGeo, matUniform);
    pouchFlap.position.set(0, 0.026 * S, 0.003 * S);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pCrossV = makeMesh('pouch_cross_v', makeRoundedBox(0.010 * S, 0.026 * S, 0.008 * S, 0.002 * S, 1, 2.2), matAccent, false);
    pCrossV.position.set(0, -0.008 * S, 0.024 * S);
    pouchGroup.add(pCrossV);
    const pCrossH = makeMesh('pouch_cross_h', makeRoundedBox(0.026 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.2), matAccent, false);
    pCrossH.position.set(0, -0.008 * S, 0.024 * S);
    pouchGroup.add(pCrossH);

    const pagerPt = torsoSpec.evalOuterSurfaceAt(0.105 * S, 1.18, 0.010 * S);
    const pagerBody = makeMesh('shift_pager_l', makeRoundedBox(0.046 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.4), matRubber);
    pagerBody.position.set(pagerPt[0], pagerPt[1], pagerPt[2]);
    pagerBody.rotation.set(0, 1.18, 0);
    trunk.torsoPivot.add(pagerBody);

    const pagerLed = makeMesh('shift_pager_led', makeRoundedBox(0.028 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.2), matAccent, false);
    pagerLed.position.set(0, 0.004 * S, 0.012 * S);
    pagerBody.add(pagerLed);

    const backBowPt = torsoSpec.evalOuterSurfaceAt(0.102 * S, Math.PI, 0.010 * S);
    const backBowKnot = markNamedPart(makeMesh('back_sash_knot', makeRoundedBox(0.056 * S, 0.048 * S, 0.036 * S, 0.012 * S, 2, 2.5), matTrim));
    backBowKnot.position.set(backBowPt[0], backBowPt[1], backBowPt[2]);
    trunk.torsoPivot.add(backBowKnot);

    for (const sgn of [-1, 1]) {
        const loopGeo = makeRoundedBox(0.088 * S, 0.062 * S, 0.032 * S, 0.014 * S, 2, 2.4, 0.85);
        const loopMesh = makeMesh(`back_sash_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matTrim);
        loopMesh.position.set(sgn * 0.056 * S, 0.006 * S, -0.008 * S);
        loopMesh.rotation.set(0.12, -sgn * 0.28, -sgn * 0.22);
        backBowKnot.add(loopMesh);
        loopGeo.dispose();
    }

    const sashPivot = makeBonePivot('sash_pivot', trunk.hipsPivot, [0, 0.14 * S, -(pelvisD * 0.5 + 0.022 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 36], z: [-18, 18] }
    });
    const sashGeo = makeSubdividedSheet(0.11 * S, 0.24 * S, 0.010 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.72, bottomWidthRatio: 1.18, curveZ: -0.045 * S, wrapCurvX: 1.1, centered: false
    });
    const sashRig = bindAutoSkinByAxis('back_sash_tail', sashGeo, matTrim, {
        boneCount: 2, bonePrefix: 'sash', axis: 'y', invert: true, pinRoot: true, parent: sashPivot
    });
    sashGeo.dispose();
    sashRig.bones.forEach((b) => registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 35], z: [-15, 15] } }));

    if (hasStethoscope) {
        const stethGroup = makeGroup('stethoscope_group');
        trunk.upperTorsoHost.add(stethGroup);
        const yNeck = trunk.toUpperTorsoY(L.torsoH - 0.008 * S);
        const yChest = trunk.toUpperTorsoY(L.torsoH * 0.62);
        const chestFrontZ = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.016 * S)[2];
        const neckBackZ = -(0.072 * S + 0.014 * S);
        const tubePts = [
            [0.068 * S, yChest + 0.02 * S, chestFrontZ + 0.004 * S],
            [0.088 * S, yNeck - 0.022 * S, 0.048 * S],
            [0.074 * S, yNeck + 0.004 * S, -0.038 * S],
            [0, yNeck + 0.008 * S, neckBackZ],
            [-0.074 * S, yNeck + 0.004 * S, -0.038 * S],
            [-0.088 * S, yNeck - 0.022 * S, 0.048 * S],
            [-0.076 * S, yChest - 0.035 * S, chestFrontZ + 0.008 * S]
        ];
        const tubeGeo = makeTaperedTube(tubePts, 0.0085 * S, 28, 8, { profile: 'round' });
        stethGroup.add(markNamedPart(makeMesh('stethoscope_tube', tubeGeo, matRubber)));
        tubeGeo.dispose();

        const rBell = 0.026 * S;
        const bellGeo = makeLatheProfile([
            [0, 0], [rBell * 0.92, 0], [rBell, 0.006 * S], [rBell * 0.85, 0.014 * S], [rBell * 0.42, 0.018 * S], [0, 0.018 * S]
        ], 16);
        const bellMesh = markNamedPart(makeMesh('stethoscope_bell', bellGeo, matMetal));
        bellMesh.position.set(-0.076 * S, yChest - 0.042 * S, chestFrontZ + 0.006 * S);
        bellMesh.rotation.set(Math.PI * 0.5, 0, 0);
        stethGroup.add(bellMesh);
        bellGeo.dispose();

        const bellRim = makeMesh('stethoscope_diaphragm', makeRoundedBox(rBell * 1.15, rBell * 1.15, 0.006 * S, 0.003 * S, 1, 2.2), matAccent, false);
        bellRim.position.set(-0.076 * S, yChest - 0.042 * S, chestFrontZ + 0.018 * S);
        stethGroup.add(bellRim);

        for (const sgn of [-1, 1]) {
            const earGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.4);
            const earTip = makeMesh(`stethoscope_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matMetal);
            earTip.position.set(0.068 * S + sgn * 0.014 * S, yChest + 0.025 * S, chestFrontZ + 0.005 * S);
            stethGroup.add(earTip);
            earGeo.dispose();
        }
    }

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = L.rEye;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.038 * S, 0.020 * S, 0.010 * S, 0.008 * S, 2, 2.5);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'bob_cut', matHair, { hasAhoge: true, partXRatio: 0.28 });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const bunPt = evalVinylHeadPoint(L.headH, 180, 14, 0.042 * S);
    const bunGeo = makeRoundedBox(0.115 * S, 0.105 * S, 0.098 * S, 0.044 * S, 2, 2.5);
    const bunMesh = markNamedPart(makeMesh('hair_bun_back', bunGeo, matHair));
    bunMesh.position.set(bunPt[0], L.headH * 0.46 + bunPt[1], bunPt[2]);
    trunk.headPivot.add(bunMesh);
    bunGeo.dispose();

    const bunBandGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 16);
    const bunBand = makeMesh('hair_bun_band', bunBandGeo, matTrim);
    bunBand.position.set(bunPt[0], L.headH * 0.46 + bunPt[1], bunPt[2] + 0.032 * S);
    trunk.headPivot.add(bunBand);
    bunBandGeo.dispose();

    if (headgearStyle === 'nurse_cap') {
        const capPt = evalVinylHeadPoint(L.headH, 0, 74, 0.006 * S);
        const capGroup = makeGroup('nurse_cap_group');
        capGroup.position.set(capPt[0], L.headH * 0.46 + capPt[1], capPt[2]);
        capGroup.rotation.set(-0.18, 0, 0.04);
        trunk.headPivot.add(capGroup);

        const capCrownGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.195 * S, 0.115 * S, 0.018 * S, 3.2 / (0.195 * S), 0.6 / (0.115 * S), { oval: 0.35 }), 0.10);
        const capCrown = markNamedPart(makeMesh('nurse_cap_crown', capCrownGeo, matUniform));
        capCrown.position.set(0, 0.052 * S, 0.012 * S);
        capGroup.add(capCrown);
        capCrownGeo.dispose();

        const capCuffGeo = makeRoundedBox(0.182 * S, 0.048 * S, 0.022 * S, 0.007 * S, 2, 2.4, 1.06);
        const capCuff = makeMesh('nurse_cap_cuff', capCuffGeo, matUniform);
        capCuff.position.set(0, 0.026 * S, 0.026 * S);
        capGroup.add(capCuff);
        capCuffGeo.dispose();

        const capStripeGeo = makeRoundedBox(0.186 * S, 0.012 * S, 0.024 * S, 0.004 * S, 2, 2.4);
        const capStripe = makeMesh('nurse_cap_stripe', capStripeGeo, matTrim);
        capStripe.position.set(0, 0.048 * S, 0.026 * S);
        capGroup.add(capStripe);
        capStripeGeo.dispose();

        const capBackGeo = makeRoundedBox(0.145 * S, 0.036 * S, 0.072 * S, 0.012 * S, 2, 2.4);
        const capBack = makeMesh('nurse_cap_base', capBackGeo, matUniform);
        capBack.position.set(0, 0.016 * S, -0.024 * S);
        capGroup.add(capBack);
        capBackGeo.dispose();

        const cCrossV = makeMesh('cap_cross_v', makeRoundedBox(0.012 * S, 0.034 * S, 0.008 * S, 0.002 * S, 1, 2.2), matAccent, false);
        cCrossV.position.set(0, 0.028 * S, 0.039 * S);
        capGroup.add(cCrossV);
        const cCrossH = makeMesh('cap_cross_h', makeRoundedBox(0.034 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.2), matAccent, false);
        cCrossH.position.set(0, 0.028 * S, 0.039 * S);
        capGroup.add(cCrossH);
    } else if (headgearStyle === 'hair_ribbon') {
        const ribPt = evalVinylHeadPoint(L.headH, 38, 56, 0.014 * S);
        const ribGroup = makeGroup('hair_ribbon_group');
        ribGroup.position.set(ribPt[0], L.headH * 0.46 + ribPt[1], ribPt[2]);
        ribGroup.rotation.set(-0.22, 0.52, -0.45);
        trunk.headPivot.add(ribGroup);

        const rKnot = markNamedPart(makeMesh('hair_ribbon_knot', makeRoundedBox(0.032 * S, 0.028 * S, 0.022 * S, 0.008 * S, 2, 2.5), matAccent));
        ribGroup.add(rKnot);
        for (const sgn of [-1, 1]) {
            const wingGeo = makeRoundedBox(0.056 * S, 0.040 * S, 0.018 * S, 0.010 * S, 2, 2.4, 0.86);
            const wing = makeMesh(`hair_ribbon_loop_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matTrim);
            wing.position.set(sgn * 0.038 * S, 0.004 * S, -0.004 * S);
            wing.rotation.z = sgn * 0.18;
            ribGroup.add(wing);
            wingGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.054 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.016 * S });
        arm.upperAttachFrame.add(markNamedPart(makeMesh(`sleeve_${side}`, sleeveGeo, matUniform)));
        sleeveGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.68, yEndFrac: 0.82, clearance: 0.018 * S, flareTop: 0.008 * S, flareBot: 0.012 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_trim_${side}`, cuffTrimGeo, matTrim));
        cuffTrimGeo.dispose();

        if (side === 'l') {
            const watchBandGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.88, clearance: 0.007 * S, flareTop: 0.002 * S, flareBot: 0.002 * S });
            arm.lowerAttachFrame.add(makeMesh('nurse_watch_band', watchBandGeo, matLeather));
            watchBandGeo.dispose();

            const rDial = 0.017 * S;
            const watchCaseGeo = makeLatheProfile([
                [0, 0], [rDial, 0], [rDial, 0.010 * S], [rDial * 0.92, 0.012 * S], [0, 0.012 * S]
            ], 16);
            const watchCase = makeMesh('nurse_watch_case', watchCaseGeo, matMetal);
            watchCase.position.set(0.042 * S, -L.lowerArmLen * 0.80, 0.006 * S);
            watchCase.rotation.set(0, 0, -Math.PI * 0.5);
            arm.lowerAttachFrame.add(watchCase);
            watchCaseGeo.dispose();
            mountSurfaceDecal('nurse_watch_dial', watchCase, watchDialMat, [rDial * 1.7, rDial * 1.7], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['tool', 'weapon_melee', 'weapon_ranged'] : ['tool', 'shield', 'weapon_melee'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matShoe, sole: matLeather, hardware: matMetal }, {
            leg, soleH: L.soleH, bootH: 0.115 * S, scale: S, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['backpack', 'cape_gear', 'wings'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.08 * S, 0.03 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_nurse_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
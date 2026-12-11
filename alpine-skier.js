// Asset: alpine_skier | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'alpine_skier',
    name: 'Alpine Skier',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'skier', 'winter', 'alpine', 'sports', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_red', options: ['alpine_red', 'glacier_cobalt', 'rescue_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.04 },
        headgearStyle: { type: 'select', group: 'structure', default: 'race_helmet', options: ['race_helmet', 'knit_beanie', 'goggles_up'] },
        hasSkis: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Racer', values: { colorway: 'alpine_red', accentColor: '', buildWidth: 1.04, headgearStyle: 'race_helmet', hasSkis: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lodge Casual', values: { colorway: 'glacier_cobalt', accentColor: '', buildWidth: 0.90, headgearStyle: 'knit_beanie', hasSkis: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Downhill', values: { colorway: 'rescue_amber', accentColor: '', buildWidth: 1.18, headgearStyle: 'race_helmet', hasSkis: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Patrol', values: { colorway: 'glacier_cobalt', accentColor: '#00E5FF', buildWidth: 1.04, headgearStyle: 'goggles_up', hasSkis: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backcountry', values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', buildWidth: 0.96, headgearStyle: 'knit_beanie', hasSkis: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alpine_ski_poles', 'mountain_ski_lift_chair', 'alpine_snow_pine', 'winter_ski_lodge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, bakeConvexEdgeHighlight,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_red', 'glacier_cobalt', 'rescue_amber'], 'alpine_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const headgearStyle = pick(options.headgearStyle, ['race_helmet', 'knit_beanie', 'goggles_up'], 'race_helmet');
    const hasSkis = options.hasSkis !== undefined ? Boolean(options.hasSkis) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasSkis, nightMode, scale: S });

    const PALETTES = {
        alpine_red: { jacket: '#C93B4B', pants: '#2B3442', snow: '#EEF5FB', knit: '#2F6FD6', lens: '#22C7E8', beacon: '#FF9E2C', metal: '#B8C4D0', leather: '#4A3525', skin: '#F4C6A8', hair: '#3B2820', rubber: '#262B33', blush: '#FF8A80' },
        glacier_cobalt: { jacket: '#2F6FD6', pants: '#232B38', snow: '#EEF5FB', knit: '#C93B4B', lens: '#00E5FF', beacon: '#00E5FF', metal: '#C4D0DC', leather: '#3F3128', skin: '#F2C2A2', hair: '#262A34', rubber: '#222730', blush: '#FF8A80' },
        rescue_amber: { jacket: '#D97724', pants: '#2E333B', snow: '#F4F7FA', knit: '#2E6F40', lens: '#FFB347', beacon: '#FF3B6B', metal: '#B8C4D0', leather: '#523824', skin: '#F4C6A8', hair: '#3B2820', rubber: '#262B33', blush: '#FF8A80' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.alpine_red;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const lensHex = resolveHex(accentColor, pal.lens);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        skiLen: 1.24 * S,
        skiW: 0.112 * S,
        skiThick: 0.018 * S,
        packW: 0.24 * S,
        packH: 0.30 * S,
        packD: 0.115 * S
    });

    const matSkin = makeMat('mat_skier_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_skier_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matJacket = makeMat('mat_skier_jacket', 'cloth_accent', { color: pal.jacket, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_skier_pants', 'secondary_trim', { color: pal.pants, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matSnow = makeMat('mat_skier_snow_trim', 'primary_surface', { color: pal.snow, roughness: 0.36, metalness: 0.06 });
    const matKnit = makeMat('mat_skier_knit', 'cloth_accent', { color: pal.knit, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_skier_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_skier_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_skier_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_skier_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matLens = makeMat('mat_skier_goggle_lens', 'glass_clear', {
        color: lensHex, roughness: 0.10, metalness: 0.36, hdrClearcoat: 0.85,
        transparent: true, opacity: 0.76, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_skier_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.12,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.18, nightEmissive: beaconHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBibDecal = makeCanvasDecal('decal_race_bib', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7FAFD';
        ctx.beginPath();
        ctx.roundRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84, w * 0.09);
        ctx.fill();
        ctx.lineWidth = w * 0.025;
        ctx.strokeStyle = '#2B3442';
        ctx.stroke();

        ctx.fillStyle = pal.jacket;
        ctx.fillRect(w * 0.09, h * 0.10, w * 0.82, h * 0.18);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ALPINE CUP', w * 0.5, h * 0.19, w * 0.74);

        ctx.fillStyle = '#1E242E';
        ctx.font = `900 ${Math.round(h * 0.40)}px sans-serif`;
        ctx.fillText('07', w * 0.5, h * 0.56, w * 0.72);

        ctx.fillStyle = pal.knit;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.84);
        ctx.lineTo(w * 0.38, h * 0.73);
        ctx.lineTo(w * 0.50, h * 0.80);
        ctx.lineTo(w * 0.64, h * 0.71);
        ctx.lineTo(w * 0.78, h * 0.84);
        ctx.closePath();
        ctx.fill();
    }, { size: 512, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_red;
        const bHex = rHex(applied.accentColor, p.beacon);
        const lHex = rHex(applied.accentColor, p.lens);
        if (matByName.mat_skier_jacket) matByName.mat_skier_jacket.color.set(p.jacket);
        if (matByName.mat_skier_pants) matByName.mat_skier_pants.color.set(p.pants);
        if (matByName.mat_skier_snow_trim) matByName.mat_skier_snow_trim.color.set(p.snow);
        if (matByName.mat_skier_knit) matByName.mat_skier_knit.color.set(p.knit);
        if (matByName.mat_skier_goggle_lens) matByName.mat_skier_goggle_lens.color.set(lHex);
        if (matByName.mat_skier_beacon) {
            matByName.mat_skier_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_skier_beacon, bHex, 0.18);
            setNightEmissive(matByName.mat_skier_beacon, bHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('skier_torso', torsoSpec.makeTorsoGeo(), matPants));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, { clearance: 0.016 * S, thickness: 0.020 * S, hemFlare: 0.026 * S });
    const jacketMesh = markNamedPart(makeMesh('skier_parka', jacketGeo, matJacket));
    trunk.torsoPivot.add(jacketMesh);
    jacketGeo.dispose();

    const yokeGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.62, L.torsoH * 0.94, { isTrimBand: true, clearance: 0.006 * S, thickness: 0.010 * S });
    const yokeMesh = markNamedPart(makeMesh('skier_shoulder_yoke', yokeGeo, matSnow));
    yokeMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(yokeMesh);
    yokeGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.125 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(makeMesh('skier_waist_belt', beltGeo, matPants));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('skier_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const zipPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.003 * S);
    const zipPullGeo = makeRoundedBox(0.018 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const zipPull = makeMesh('skier_zipper_beacon', zipPullGeo, matBeacon, false);
    zipPull.position.set(zipPos[0], zipPos[1], zipPos[2]);
    trunk.torsoPivot.add(zipPull);
    zipPullGeo.dispose();

    mountSurfaceDecal('skier_race_bib_front', jacketMesh, matBibDecal, [0.16 * S, 0.16 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        offsetUV: [0, -0.02 * S],
        conformToSurface: 'auto',
        parent: trunk.torsoPivot
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.004 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest',
        clearance: 0.014 * S,
        strapWidth: 0.032 * S,
        strapThick: 0.010 * S,
        inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('skier_radio_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const radioPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.48, 0.016 * S);
    const radioGroup = makeGroup('skier_chest_radio');
    radioGroup.position.set(radioPos[0], trunk.toUpperTorsoY(radioPos[1]), radioPos[2]);
    radioGroup.rotation.set(0, 0.42, 0);
    const radioBodyGeo = makeRoundedBox(0.044 * S, 0.072 * S, 0.028 * S, 0.008 * S, 2, 2.4);
    radioGroup.add(makeMesh('radio_body', radioBodyGeo, matRubber));
    radioBodyGeo.dispose();
    const radioLedGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    const radioLed = makeMesh('radio_led', radioLedGeo, matBeacon, false);
    radioLed.position.set(0.008 * S, 0.020 * S, 0.014 * S);
    radioGroup.add(radioLed);
    radioLedGeo.dispose();
    const antennaMesh = makeMesh('radio_antenna', new THREE.CylinderGeometry(0.004 * S, 0.005 * S, 0.075 * S, 6), matRubber);
    antennaMesh.position.set(-0.012 * S, 0.064 * S, 0);
    radioGroup.add(antennaMesh);
    trunk.upperTorsoHost.add(radioGroup);

    const packGroup = markNamedPart(makeGroup('skier_alpine_pack'));
    const packCenterY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packCenterZ = -(L.torsoD * 0.5 + L.packD * 0.5 + 0.008 * S);
    packGroup.position.set(0, packCenterY, packCenterZ);
    const packMainGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.032 * S, 2, 2.4, 0.92);
    packGroup.add(makeMesh('pack_main', packMainGeo, matPants));
    packMainGeo.dispose();
    const packLidGeo = makeRoundedBox(L.packW * 0.94, 0.085 * S, L.packD * 0.96, 0.024 * S, 2, 2.4);
    const packLid = makeMesh('pack_lid', packLidGeo, matJacket);
    packLid.position.set(0, L.packH * 0.38, -0.006 * S);
    packGroup.add(packLid);
    packLidGeo.dispose();
    const packPatchGeo = makeRoundedBox(L.packW * 0.62, 0.09 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    const packPatch = makeMesh('pack_reflective_patch', packPatchGeo, matSnow);
    packPatch.position.set(0, -0.02 * S, -L.packD * 0.5 - 0.004 * S);
    packGroup.add(packPatch);
    packPatchGeo.dispose();
    const packStrobeGeo = makeRoundedBox(0.048 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const packStrobe = makeMesh('pack_strobe_led', packStrobeGeo, matBeacon, false);
    packStrobe.position.set(0, L.packH * 0.38, -L.packD * 0.5 - 0.010 * S);
    packGroup.add(packStrobe);
    packStrobeGeo.dispose();
    for (const sgn of [-1, 1]) {
        const pStrapGeo = makeRoundedBox(0.022 * S, L.packH * 0.72, 0.016 * S, 0.005 * S, 1, 2.2);
        const pStrap = makeMesh(`pack_cinch_${sgn > 0 ? 'l' : 'r'}`, pStrapGeo, matLeather);
        pStrap.position.set(sgn * L.packW * 0.28, 0.02 * S, -L.packD * 0.5 - 0.002 * S);
        packGroup.add(pStrap);
        pStrapGeo.dispose();
    }
    const probeMesh = makeMesh('pack_avalanche_probe', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.34 * S, 8), matMetal);
    probeMesh.position.set(L.packW * 0.44, 0.05 * S, -0.01 * S);
    probeMesh.rotation.set(0, 0, -0.18);
    packGroup.add(probeMesh);
    const flaskGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.030 * S, 0.095 * S], [0.018 * S, 0.118 * S], [0.018 * S, 0.132 * S], [0, 0.132 * S]], 12);
    const flaskMesh = makeMesh('pack_thermos', flaskGeo, matSnow);
    flaskMesh.position.set(-L.packW * 0.50, -L.packH * 0.34, 0);
    packGroup.add(flaskMesh);
    flaskGeo.dispose();
    trunk.upperTorsoHost.add(packGroup);

    buildHumanoidScarf(torsoSpec, trunk, matKnit, {
        scale: S,
        side: 'l',
        hasFrontDrape: true,
        frontDrapeLen: 0.15 * S,
        frontDrapeWidth: 0.072 * S,
        hasTail: false,
        tasselMat: matSnow
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('skier_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: pal.knit,
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.020 * S, { scaleX: 1.45, scaleY: 0.72, scaleZ: 0.42, wSeg: 10, hSeg: 8 });
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -15, normalOffset: -0.003 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'upturned_cute',
        mouthStyle: 'sculpted_cavity'
    });

    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'race_helmet') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm',
            expand: 1.11,
            crownExpand: 1.13,
            sideExpand: 1.10,
            backExpand: 1.11,
            wallThick: 0.016 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 24,
            faceBotElevDeg: -34,
            chinGuard: false
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('skier_race_helmet', helmGeo, matSnow));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.012 * S });
        const visorMesh = markNamedPart(makeMesh('skier_goggle_visor', visorGeo, matLens, false));
        visorMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 52, 0.036 * S),
            evalVinylHeadPoint(L.headH, 0, 78, 0.042 * S),
            evalVinylHeadPoint(L.headH, 180, 72, 0.040 * S),
            evalVinylHeadPoint(L.headH, 180, 34, 0.034 * S)
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.014 * S, 0.020 * S, 0.018 * S, 0.012 * S], 12, 8, { profile: 'd_trim', widthHint: [1, 0, 0] });
        const crestMesh = makeMesh('helmet_racing_crest', crestGeo, matJacket);
        crestMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const lampPt = evalVinylHeadPoint(L.headH, 0, 42, 0.036 * S);
        const lampHousingGeo = makeRoundedBox(0.068 * S, 0.034 * S, 0.032 * S, 0.008 * S, 2, 2.4);
        const lampHousing = makeMesh('helmet_headlamp_housing', lampHousingGeo, matRubber);
        lampHousing.position.set(lampPt[0], headCenterY + lampPt[1], lampPt[2]);
        lampHousing.rotation.set(-0.32, 0, 0);
        trunk.headPivot.add(lampHousing);
        lampHousingGeo.dispose();

        const lampLensGeo = makeRoundedBox(0.046 * S, 0.018 * S, 0.012 * S, 0.005 * S, 2, 2.4);
        const lampLens = makeMesh('helmet_headlamp_led', lampLensGeo, matBeacon, false);
        lampLens.position.set(0, 0, 0.015 * S);
        lampHousing.add(lampLens);
        lampLensGeo.dispose();

        const clipPt = evalVinylHeadPoint(L.headH, 180, 12, 0.032 * S);
        const clipGeo = makeRoundedBox(0.032 * S, 0.056 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const clipMesh = makeMesh('helmet_goggle_clip', clipGeo, matMetal);
        clipMesh.position.set(clipPt[0], headCenterY + clipPt[1], clipPt[2]);
        trunk.headPivot.add(clipMesh);
        clipGeo.dispose();
    } else if (headgearStyle === 'goggles_up') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'open_face',
            expand: 1.10,
            crownExpand: 1.12,
            sideExpand: 1.09,
            backExpand: 1.10,
            wallThick: 0.016 * S,
            faceOpenHalfWDeg: 60,
            faceTopElevDeg: 26,
            faceBotElevDeg: -36
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('skier_open_helmet', helmGeo, matJacket));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const gogglePt = evalVinylHeadPoint(L.headH, 0, 38, 0.040 * S);
        const goggleGroup = markNamedPart(makeGroup('skier_forehead_goggles'));
        goggleGroup.position.set(gogglePt[0], headCenterY + gogglePt[1], gogglePt[2]);
        goggleGroup.rotation.set(-0.46, 0, 0);
        const frameGeo = makeRoundedBox(0.185 * S, 0.072 * S, 0.044 * S, 0.018 * S, 2, 2.5);
        goggleGroup.add(makeMesh('goggle_frame', frameGeo, matRubber));
        frameGeo.dispose();
        const lensGeo = makeRoundedBox(0.162 * S, 0.054 * S, 0.022 * S, 0.012 * S, 2, 2.5);
        const lensMesh = makeMesh('goggle_lens_up', lensGeo, matLens, false);
        lensMesh.position.set(0, 0, 0.018 * S);
        goggleGroup.add(lensMesh);
        lensGeo.dispose();
        const beaconDotGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.2);
        const beaconDot = makeMesh('goggle_hud_led', beaconDotGeo, matBeacon, false);
        beaconDot.position.set(0.068 * S, 0.028 * S, 0.014 * S);
        goggleGroup.add(beaconDot);
        beaconDotGeo.dispose();
        trunk.headPivot.add(goggleGroup);
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'bob_cut', matHair, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const beanieGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm',
            expand: 1.09,
            crownExpand: 1.15,
            sideExpand: 1.08,
            backExpand: 1.10,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 64,
            faceTopElevDeg: 26,
            faceBotElevDeg: -40
        });
        const beanieMesh = markNamedPart(makeMesh('skier_knit_beanie', beanieGeo, matKnit));
        beanieMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(beanieMesh);
        beanieGeo.dispose();

        const cuffPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const el = 20 + Math.cos((az * Math.PI) / 180) * 6;
            cuffPts.push(evalVinylHeadPoint(L.headH, az, el, 0.030 * S));
        }
        const cuffGeo = makeTaperedTube(cuffPts, 0.024 * S, 24, 8, { closed: true });
        const cuffMesh = makeMesh('beanie_ribbed_cuff', cuffGeo, matSnow);
        cuffMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(cuffMesh);
        cuffGeo.dispose();

        const rPom = 0.056 * S;
        const pomPt = evalVinylHeadPoint(L.headH, 180, 82, 0.048 * S);
        const pomGeo = makeSmoothBlob(rPom, { amp: 0.14, freq: 5.2, wSeg: 14, hSeg: 12, seed: 17 });
        const pomMesh = markNamedPart(makeMesh('beanie_pom_pom', pomGeo, matSnow));
        pomMesh.position.set(pomPt[0], headCenterY + pomPt[1], pomPt[2]);
        trunk.headPivot.add(pomMesh);
        pomGeo.dispose();
    }

    const limScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matJacket, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.060 * S,
            rJoint: 0.050 * S,
            rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const stripeGeo = makeConformedLimbCuff(arm, {
            segment: 'upper',
            yStartFrac: 0.34,
            yEndFrac: 0.54,
            clearance: 0.012 * S,
            flareTop: 0.004 * S,
            flareBot: 0.004 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_stripe_${side}`, stripeGeo, matSnow));
        stripeGeo.dispose();

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.45,
            yEndFrac: 0.96,
            clearance: 0.014 * S,
            flareTop: 0.012 * S,
            flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`glove_gauntlet_${side}`, cuffGeo, matPants));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['tool', 'weapon_melee', 'weapon_ranged'] : ['tool', 'shield', 'weapon_melee'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    const skiProfile2D = [
        [-L.skiLen * 0.46, 0],
        [L.skiLen * 0.44, 0],
        [L.skiLen * 0.54, 0.036 * S],
        [L.skiLen * 0.58, 0.072 * S],
        [L.skiLen * 0.55, 0.084 * S],
        [L.skiLen * 0.49, 0.048 * S],
        [L.skiLen * 0.41, L.skiThick],
        [-L.skiLen * 0.43, L.skiThick],
        [-L.skiLen * 0.52, 0.046 * S],
        [-L.skiLen * 0.55, 0.038 * S],
        [-L.skiLen * 0.49, 0.010 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.072 * S,
            rJoint: 0.060 * S,
            rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legUpperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [Math.round(-44 * limScale), Math.round(38 * limScale)], z: side === 'l' ? [-14, 34] : [-34, 14] } };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePadGeo = makeRoundedBox(0.086 * S, 0.088 * S, 0.034 * S, 0.016 * S, 2, 2.5);
        const kneePad = makeMesh(`knee_pad_${side}`, kneePadGeo, matRubber);
        kneePad.position.set(0, -L.upperLegLen + 0.015 * S, 0.052 * S);
        leg.upperAttachFrame.add(kneePad);
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        const isFoot = Boolean(footPivot);
        buildStylizedBoot(side, bootHost, { leather: matSnow, sole: matRubber, hardware: matMetal }, {
            leg,
            soleH: L.soleH,
            scale: S,
            isFootPivot: isFoot,
            hasToeCap: true,
            hasBuckle: true
        });

        const bootBaseY = isFoot ? -L.soleH : -(L.lowerLegLen + L.soleH);
        const heelLedGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.2);
        const heelLed = makeMesh(`boot_heel_led_${side}`, heelLedGeo, matBeacon, false);
        heelLed.position.set(0, bootBaseY + L.soleH + 0.042 * S, -0.068 * S);
        bootHost.add(heelLed);
        heelLedGeo.dispose();

        if (hasSkis) {
            const skiGroup = markNamedPart(makeGroup(`alpine_ski_${side}`));
            skiGroup.position.set(0, bootBaseY - L.skiThick + 0.008 * S, 0.035 * S);

            const plankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skiProfile2D, L.skiW, 0.004 * S, { axis: 'x', bevelSegments: 2 }), 0.10);
            skiGroup.add(makeMesh(`ski_plank_${side}`, plankGeo, matSnow));
            plankGeo.dispose();

            const stripeGeo = makeRoundedBox(L.skiW * 0.68, 0.007 * S, L.skiLen * 0.72, 0.003 * S, 1, 2.2);
            const stripeMesh = makeMesh(`ski_deck_stripe_${side}`, stripeGeo, matJacket);
            stripeMesh.position.set(0, L.skiThick + 0.003 * S, 0);
            skiGroup.add(stripeMesh);
            stripeGeo.dispose();

            const toeBindGeo = makeRoundedBox(L.skiW * 0.78, 0.030 * S, 0.066 * S, 0.008 * S, 2, 2.4);
            const toeBind = makeMesh(`ski_binding_toe_${side}`, toeBindGeo, matMetal);
            toeBind.position.set(0, L.skiThick + 0.012 * S, 0.125 * S);
            skiGroup.add(toeBind);
            toeBindGeo.dispose();

            const heelBindGeo = makeRoundedBox(L.skiW * 0.74, 0.036 * S, 0.072 * S, 0.008 * S, 2, 2.4);
            const heelBind = makeMesh(`ski_binding_heel_${side}`, heelBindGeo, matRubber);
            heelBind.position.set(0, L.skiThick + 0.015 * S, -0.115 * S);
            skiGroup.add(heelBind);
            heelBindGeo.dispose();

            bootHost.add(skiGroup);
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.5 + L.packD + 0.016 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.07 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_skier_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    const totalSoleH = hasSkis ? L.soleH + L.skiThick - 0.008 * S : L.soleH;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + totalSoleH).toFixed(4)),
            hipHeight: Number((L.hipY + (hasSkis ? L.skiThick - 0.008 * S : 0)).toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}
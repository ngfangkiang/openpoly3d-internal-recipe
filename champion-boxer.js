// Asset: champion_boxer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi championship boxer with laced boxing gloves, satin trunks, title belt & sparring headgear.
// Supports lite_11 / standard_15 biped_humanoid rig, facial morphs, and blind-plug sockets.

export const meta = {
    id: 'champion_boxer',
    name: 'Champion Boxer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'boxer', 'fighter', 'sports', 'gym', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_champ', options: ['crimson_champ', 'cobalt_contender', 'gold_legend'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.94, max: 1.22, step: 0.07 },
        gearTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'headband', options: ['none', 'headband', 'sparring_helmet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Champ', values: { colorway: 'crimson_champ', accentColor: '', buildWidth: 1.08, gearTier: 2, headgearStyle: 'headband', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Featherweight', values: { colorway: 'cobalt_contender', accentColor: '', buildWidth: 0.94, gearTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavyweight Legend', values: { colorway: 'gold_legend', accentColor: '', buildWidth: 1.22, gearTier: 3, headgearStyle: 'headband', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arena Night Spar', values: { colorway: 'crimson_champ', accentColor: '#00E5FF', buildWidth: 1.08, gearTier: 3, headgearStyle: 'sparring_helmet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Sparring', values: { colorway: 'cobalt_contender', accentColor: '#FF9E2C', buildWidth: 1.01, gearTier: 2, headgearStyle: 'sparring_helmet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_punching_bag', 'championship_boxing_ring', 'gym_speed_bag_stand', 'ring_corner_stool_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_champ', 'cobalt_contender', 'gold_legend'], 'crimson_champ');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.22, 1.08);
    const gearTier = clampInt(options.gearTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['none', 'headband', 'sparring_helmet'], 'headband');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, gearTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_champ: {
            glove: '#C93B4B', trunks: '#B52B3B', trim: '#FFF6E5', leather: '#2E2623',
            boot: '#2E333B', metal: '#D4A24C', skin: '#E9B796', hair: '#262A34',
            towel: '#F5EFE2', tape: '#3B8C5A', gem: '#FF9E2C'
        },
        cobalt_contender: {
            glove: '#2F6FD6', trunks: '#244F9E', trim: '#FFF6E5', leather: '#2A2F3A',
            boot: '#2B3548', metal: '#C8D3DF', skin: '#F4C6A8', hair: '#3B2820',
            towel: '#EEF5FB', tape: '#FF8A80', gem: '#00E5FF'
        },
        gold_legend: {
            glove: '#2B303A', trunks: '#1F242D', trim: '#E5B94C', leather: '#4A311E',
            boot: '#232730', metal: '#E6B84C', skin: '#C88E68', hair: '#23262E',
            towel: '#FFF6E5', tape: '#D4A24C', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_champ;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_boxer_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matGlove = makeMat('mat_boxer_glove', 'primary_surface', { color: pal.glove, roughness: 0.30, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.28, microKind: 'leather' });
    const matTrunks = makeMat('mat_boxer_trunks', 'cloth_accent', { color: pal.trunks, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_boxer_trim', 'cloth_accent', { color: pal.trim, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matTowel = makeMat('mat_boxer_towel', 'cloth_accent', { color: pal.towel, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_boxer_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBoot = makeMat('mat_boxer_boot', 'secondary_trim', { color: pal.boot, roughness: 0.54, metalness: 0.05, microKind: 'leather' });
    const matSole = makeMat('mat_boxer_sole', 'stone_mineral', { color: '#242830', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_boxer_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_boxer_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matTape = makeMat('mat_boxer_tape', 'cloth_accent', { color: pal.tape, roughness: 0.78, metalness: 0.02 });
    const matBlush = makeMat('mat_boxer_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.01 });
    const matGem = makeMat('mat_boxer_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_boxer_patch_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1E222A';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHAMP', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.65, metalness: 0.05 });

    const matBackDecal = makeCanvasDecal('mat_boxer_back_decal', (ctx, w, h) => {
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E222A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KO', w * 0.5, h * 0.52, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.52, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_champ;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_boxer_skin) matByName.mat_boxer_skin.color.set(p.skin);
        if (matByName.mat_boxer_glove) matByName.mat_boxer_glove.color.set(p.glove);
        if (matByName.mat_boxer_trunks) matByName.mat_boxer_trunks.color.set(p.trunks);
        if (matByName.mat_boxer_trim) matByName.mat_boxer_trim.color.set(p.trim);
        if (matByName.mat_boxer_towel) matByName.mat_boxer_towel.color.set(p.towel);
        if (matByName.mat_boxer_leather) matByName.mat_boxer_leather.color.set(p.leather);
        if (matByName.mat_boxer_boot) matByName.mat_boxer_boot.color.set(p.boot);
        if (matByName.mat_boxer_metal) matByName.mat_boxer_metal.color.set(p.metal);
        if (matByName.mat_boxer_hair) matByName.mat_boxer_hair.color.set(p.hair);
        if (matByName.mat_boxer_tape) matByName.mat_boxer_tape.color.set(p.tape);
        if (matByName.mat_boxer_gem) {
            matByName.mat_boxer_gem.color.set(g);
            setDayEmissive(matByName.mat_boxer_gem, g, 0.22);
            setNightEmissive(matByName.mat_boxer_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.14
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.35);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.215 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.155 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('boxing_trunks_pelvis', pelvisGeo, matTrunks));
    pelvisWrap.position.set(0, 0.032 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('boxer_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    // Satin trunks waistband
    const waistGeo = makeConformedGarmentShell(torsoSpec, 0.0, 0.105 * S, { clearance: 0.012 * S, thickness: 0.015 * S, hemFlare: 0.006 * S });
    const waistMesh = markNamedPart(makeMesh('trunks_waistband', waistGeo, matTrim));
    trunk.torsoPivot.add(waistMesh);
    waistGeo.dispose();

    // Front satin waist patch plate & decal (visible in tier 1; championship belt sits above/around it in tier 2-3)
    const waistFront = torsoSpec.evalOuterSurfaceAt(0.055 * S, 0, 0.004 * S);
    const patchGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const patchPlate = makeMesh('trunks_front_patch', patchGeo, matTrunks);
    patchPlate.position.set(waistFront[0], waistFront[1], waistFront[2]);
    trunk.torsoPivot.add(patchPlate);
    patchGeo.dispose();
    mountSurfaceDecal('decal_waist_champ', patchPlate, matPatchDecal, [0.095 * S, 0.044 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Back waistband woven patch (back-view detail)
    const waistBack = torsoSpec.evalOuterSurfaceAt(0.055 * S, Math.PI, 0.004 * S);
    const backBadgeGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.014 * S, 16);
    backBadgeGeo.rotateX(Math.PI * 0.5);
    const backBadge = makeMesh('trunks_back_emblem', backBadgeGeo, matLeather);
    backBadge.position.set(waistBack[0], waistBack[1], waistBack[2]);
    trunk.torsoPivot.add(backBadge);
    backBadgeGeo.dispose();
    mountSurfaceDecal('decal_back_ko', backBadge, matBackDecal, [0.062 * S, 0.062 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Tier 3 sleeveless ring singlet vest
    if (gearTier >= 3) {
        const vestGeo = makeConformedGarmentShell(torsoSpec, 0.11 * S, L.torsoH * 0.94, {
            clearance: 0.013 * S, thickness: 0.014 * S, openFrontDeg: 28, lapelFlare: 0.010 * S, hemFlare: 0.012 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('ring_entrance_vest', vestGeo, matTrunks)));
        vestGeo.dispose();

        const trimBandGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.54, L.torsoH * 0.62, {
            isTrimBand: true, clearance: 0.010 * S, thickness: 0.010 * S
        });
        trunk.torsoPivot.add(makeMesh('vest_chest_stripe', trimBandGeo, matMetal));
        trimBandGeo.dispose();
    }

    // Macro asymmetric kinesio athletic strap across right shoulder & upper back
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, -Math.PI * 0.34, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.32, Math.PI * 0.36, 0.006 * S);
    const kinesioGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.026 * S, strapThick: 0.006 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_kinesio_strap', kinesioGeo, matTape)));
    kinesioGeo.dispose();

    // Championship belt (gearTier >= 2)
    if (gearTier >= 2) {
        const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.155 * S, { overOuterGarment: true, thickness: 0.018 * S });
        trunk.torsoPivot.add(markNamedPart(makeMesh('championship_belt', beltGeo, matLeather)));
        beltGeo.dispose();

        const centerPlatePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.005 * S);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.105 * S, 0.024 * S, 0.012 * S, 2, 2.3), 0.14);
        const centerPlate = markNamedPart(makeMesh('belt_center_plate', plateGeo, matMetal));
        centerPlate.position.set(centerPlatePos[0], centerPlatePos[1], centerPlatePos[2]);
        trunk.torsoPivot.add(centerPlate);
        plateGeo.dispose();

        const gemGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.016 * S, 0.010 * S, 2, 2.4);
        const beltGem = makeMesh('belt_center_gem', gemGeo, matGem, false);
        beltGem.position.set(0, 0, 0.011 * S);
        beltGem.rotation.z = Math.PI * 0.25;
        centerPlate.add(beltGem);
        gemGeo.dispose();

        const rMedallion = 0.026 * S;
        for (const sgn of [-1, 1]) {
            const sideAng = sgn * 0.72;
            const sidePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, sideAng, 0.004 * S);
            const medGeo = new THREE.CylinderGeometry(rMedallion, rMedallion, 0.014 * S, 12);
            medGeo.rotateX(Math.PI * 0.5);
            const med = makeMesh(`belt_side_plate_${sgn > 0 ? 'l' : 'r'}`, medGeo, matMetal);
            med.position.set(sidePos[0], sidePos[1], sidePos[2]);
            med.rotation.y = sideAng;
            trunk.torsoPivot.add(med);
            medGeo.dispose();
        }

        const rearClaspPos = torsoSpec.evalOuterSurfaceAt(0.105 * S, Math.PI, 0.004 * S);
        const claspGeo = makeRoundedBox(0.064 * S, 0.056 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const rearClasp = makeMesh('belt_rear_clasp', claspGeo, matMetal);
        rearClasp.position.set(rearClaspPos[0], rearClaspPos[1], rearClaspPos[2]);
        trunk.torsoPivot.add(rearClasp);
        claspGeo.dispose();
    }

    // Neck & Head
    const neckGeo = new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('boxer_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: colorway === 'cobalt_contender' ? '#2F6FD6' : '#8C3B2B',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.010 * S, 0.008 * S, 2, 2.5);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    // Asymmetric athletic cheek bandage on right cheek
    const bandGeo = makeRoundedBox(0.054 * S, 0.018 * S, 0.008 * S, 0.004 * S, 2, 2.2);
    const cheekBand = makeMesh('asymmetric_cheek_bandage', bandGeo, matTowel, false);
    snapToSurface(cheekBand, headMesh, { parent: trunk.headPivot, azimuthDeg: -28, elevationDeg: -10, normalOffset: 0.002 * S, rollDeg: 18 });
    bandGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'chiseled_bridge' : 'chiseled_bridge',
        mouthStyle: 'stoic_line'
    });

    // Hair & Headgear
    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, {
        hasAhoge: headgearStyle !== 'sparring_helmet',
        underHelmet: headgearStyle === 'sparring_helmet'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'headband') {
        const bandPts = [];
        for (let i = 0; i <= 24; i++) {
            const az = -180 + (i / 24) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 30, 0.009 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const hbGeo = makeTaperedTube(bandPts, 0.020 * S, 28, 8, { profile: 'strap', aspect: 0.48, closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('boxer_headband', hbGeo, matGlove)));
        hbGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, 180, 28, 0.014 * S);
        const knotGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.028 * S, 0.012 * S, 2, 2.4);
        const knotMesh = makeMesh('headband_knot', knotGeo, matGlove);
        knotMesh.position.set(knotPt[0], knotPt[1] + L.headH * 0.46, knotPt[2]);
        trunk.headPivot.add(knotMesh);
        knotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tailPts = [
                [knotPt[0] + sgn * 0.010 * S, knotPt[1] + L.headH * 0.46, knotPt[2]],
                [knotPt[0] + sgn * 0.042 * S, knotPt[1] + L.headH * 0.46 - 0.06 * S, knotPt[2] - 0.045 * S],
                [knotPt[0] + sgn * 0.068 * S, knotPt[1] + L.headH * 0.46 - 0.13 * S, knotPt[2] - 0.075 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.015 * S, 0.018 * S, 0.010 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
            trunk.headPivot.add(makeMesh(`headband_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matGlove));
            tailGeo.dispose();
        }
    } else if (headgearStyle === 'sparring_helmet') {
        const helmCfg = {
            style: 'open_face',
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 30,
            faceBotElevDeg: -36,
            chinGuard: true,
            expand: 0.024 * S,
            wallThick: 0.022 * S,
            browOverhang: 0.014 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('sparring_headgear', helmGeo, matGlove));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 36, 0.042 * S);
        const browPadGeo = makeRoundedBox(0.14 * S, 0.042 * S, 0.032 * S, 0.014 * S, 2, 2.3);
        const browPad = makeMesh('headgear_brow_pad', browPadGeo, matTrim);
        browPad.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        trunk.headPivot.add(browPad);
        browPadGeo.dispose();

        const rearPt = evalVinylHeadPoint(L.headH, 180, 12, 0.040 * S);
        const strapGeo = makeRoundedBox(0.088 * S, 0.078 * S, 0.024 * S, 0.008 * S, 2, 2.3);
        const rearStrap = makeMesh('headgear_rear_strap', strapGeo, matLeather);
        rearStrap.position.set(rearPt[0], rearPt[1] + L.headH * 0.46, rearPt[2]);
        trunk.headPivot.add(rearStrap);
        strapGeo.dispose();
    }

    // Arms & Sculpted 16oz Boxing Gloves
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -16,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // White athletic wrist wrap peeking above glove cuff
        const wrapGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.34, yEndFrac: 0.56, clearance: 0.010 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_wrap_${side}`, wrapGeo, matTowel));
        wrapGeo.dispose();

        // Laced leather boxing glove wrist cuff
        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.52, yEndFrac: 0.96, clearance: 0.018 * S, flareTop: 0.012 * S, flareBot: 0.014 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`glove_cuff_${side}`, cuffGeo, matGlove)));
        cuffGeo.dispose();

        // Wrist cuff trim collar
        const collarGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.50, yEndFrac: 0.62, clearance: 0.021 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`glove_collar_${side}`, collarGeo, matTrim));
        collarGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matGlove, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });

        // Oversized padded 16oz boxing glove dome mounted around mitten host
        const rGlove = 0.072 * S;
        const gloveGeo = makeRoundedBox(rGlove * 1.95, rGlove * 2.15, rGlove * 1.90, rGlove * 0.72, 3, 2.2);
        const gloveDome = markNamedPart(makeMesh(`boxing_glove_${side}`, gloveGeo, matGlove));
        gloveDome.position.set(mitten.gripLocalPos[0], mitten.gripLocalPos[1] - 0.018 * S, mitten.gripLocalPos[2] + 0.006 * S);
        mitten.host.add(gloveDome);
        gloveGeo.dispose();

        const thumbPadGeo = makeRoundedBox(0.052 * S, 0.078 * S, 0.054 * S, 0.022 * S, 2, 2.3);
        const thumbPad = makeMesh(`glove_thumb_pad_${side}`, thumbPadGeo, matGlove);
        thumbPad.position.set(mitten.gripLocalPos[0] - sgn * 0.048 * S, mitten.gripLocalPos[1] - 0.008 * S, mitten.gripLocalPos[2] + 0.042 * S);
        thumbPad.rotation.set(0.28, 0, sgn * 0.22);
        mitten.host.add(thumbPad);
        thumbPadGeo.dispose();

        // Glowing arena ring accent stud on glove back
        const studGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const gloveStud = makeMesh(`glove_badge_${side}`, studGeo, matGem, false);
        gloveStud.position.set(mitten.gripLocalPos[0] + sgn * 0.062 * S, mitten.gripLocalPos[1] + 0.015 * S, mitten.gripLocalPos[2]);
        mitten.host.add(gloveStud);
        studGeo.dispose();

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    // Legs, Flared Boxing Trunks & High-Top Boxing Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        // Satin boxing shorts leg cuff
        const shortGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.72, clearance: 0.020 * S, flareTop: 0.010 * S, flareBot: 0.024 * S
        });
        leg.upperAttachFrame.add(markNamedPart(makeMesh(`trunks_leg_${side}`, shortGeo, matTrunks)));
        shortGeo.dispose();

        // Satin hem trim band on shorts
        const hemGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.64, yEndFrac: 0.74, clearance: 0.024 * S, flareTop: 0.020 * S, flareBot: 0.026 * S
        });
        leg.upperAttachFrame.add(makeMesh(`trunks_hem_${side}`, hemGeo, matTrim));
        hemGeo.dispose();

        // White athletic sock top peeking above high-top boot
        const sockGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.36, clearance: 0.010 * S, flareTop: 0.005 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`athletic_sock_${side}`, sockGeo, matTowel));
        sockGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matBoot, sole: matSole, hardware: matMetal, trim: matTrim
        }, { leg, soleH: L.soleH, bootH: 0.20 * S, hasToeCap: true, hasBuckle: true, scale: S });
    }

    // Asymmetric draped ring towel over left shoulder (gearTier >= 2)
    if (gearTier >= 2) {
        buildHumanoidScarf(torsoSpec, trunk, matTowel, {
            scale: S, side: 'l', frontDrapeLen: 0.24 * S, tailLen: 0.30 * S, tasselMat: matTrim
        });
    }

    // Sockets & Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: gearTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.08 * S, 0.05 * S, 0.03 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_boxer_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
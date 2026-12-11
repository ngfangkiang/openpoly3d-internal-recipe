// Asset: tropical_surfer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Surfer

export const meta = {
    id: 'tropical_surfer',
    name: 'Tropical Surfer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'surfer', 'beach', 'tropical', 'sport', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ocean_teal', options: ['ocean_teal', 'sunset_coral', 'midnight_reef'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'sunglasses', options: ['sunglasses', 'visor_cap', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ocean Surfer', values: { colorway: 'ocean_teal', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'sunglasses', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Grom Surfer', values: { colorway: 'ocean_teal', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Wave Rider', values: { colorway: 'sunset_coral', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'visor_cap', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Reef', values: { colorway: 'midnight_reef', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'sunglasses', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunset Cruiser', values: { colorway: 'sunset_coral', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'visor_cap', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_surfboard', 'beach_lifeguard_tower', 'coastal_palm_tree', 'surf_shack_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal, inferHumanoidRoleProfile,
        buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ocean_teal', 'sunset_coral', 'midnight_reef'], 'ocean_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['sunglasses', 'visor_cap', 'none'], 'sunglasses');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ocean_teal: {
            rashguard: '#1F96A8', shorts: '#F26A4B', trim: '#243447', hardware: '#E0B453',
            skin: '#E8B38E', hair: '#C89B54', rubber: '#2C323B', lens: '#38C6E8', glow: '#00E5FF', blush: '#F48A7E'
        },
        sunset_coral: {
            rashguard: '#E85D4A', shorts: '#2A6F97', trim: '#2E2B3B', hardware: '#E5B85C',
            skin: '#E6AE86', hair: '#4A3123', rubber: '#332F38', lens: '#FF9E44', glow: '#FF9E2C', blush: '#F27D72'
        },
        midnight_reef: {
            rashguard: '#24344D', shorts: '#1C5E72', trim: '#19212E', hardware: '#9FB2C4',
            skin: '#DBA682', hair: '#2B313E', rubber: '#1F242D', lens: '#00D2E6', glow: '#00E5FF', blush: '#E57A72'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ocean_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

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
        rNeck: 0.056 * S,
        rEye: 0.065 * 0.42 * S,
        rWatch: 0.026 * S
    });

    const matSkin = makeMat('mat_surf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRashguard = makeMat('mat_surf_rashguard', 'cloth_accent', { color: pal.rashguard, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matShorts = makeMat('mat_surf_shorts', 'primary_surface', { color: pal.shorts, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_surf_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'rubber' });
    const matRubber = makeMat('mat_surf_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.76, metalness: 0.03, microKind: 'rubber' });
    const matHardware = makeMat('mat_surf_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_surf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_surf_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0 });
    const matIvory = makeMat('mat_surf_ivory', 'secondary_trim', { color: '#FFF6E5', roughness: 0.38, metalness: 0.02 });
    const matLens = makeMat('mat_surf_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_surf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const chestWaveDecalMat = makeCanvasDecal('decal_surf_chest_wave', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.shorts;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.62);
        ctx.quadraticCurveTo(w * 0.36, h * 0.34, w * 0.58, h * 0.58);
        ctx.quadraticCurveTo(w * 0.74, h * 0.44, w * 0.88, h * 0.62);
        ctx.lineTo(w * 0.88, h * 0.76);
        ctx.quadraticCurveTo(w * 0.50, h * 0.64, w * 0.14, h * 0.76);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.65, metalness: 0.02 });

    const backCrestDecalMat = makeCanvasDecal('decal_surf_back_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.56);
        ctx.bezierCurveTo(w * 0.34, h * 0.24, w * 0.66, h * 0.24, w * 0.78, h * 0.56);
        ctx.bezierCurveTo(w * 0.64, h * 0.44, w * 0.44, h * 0.44, w * 0.22, h * 0.56);
        ctx.fill();
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFF6E5';
        ctx.fillText('WAVE', w * 0.5, h * 0.74, w * 0.62);
    }, { size: 256, roughness: 0.65, metalness: 0.02 });

    const watchDialDecalMat = makeCanvasDecal('decal_surf_watch_dial', (ctx, w, h) => {
        ctx.fillStyle = '#14202E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.22);
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.72, h * 0.52);
        ctx.stroke();
    }, {
        size: 128, clipCircle: true, roughness: 0.16, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ocean_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_surf_rashguard) matByName.mat_surf_rashguard.color.set(p.rashguard);
        if (matByName.mat_surf_shorts) matByName.mat_surf_shorts.color.set(p.shorts);
        if (matByName.mat_surf_trim) matByName.mat_surf_trim.color.set(p.trim);
        if (matByName.mat_surf_hardware) matByName.mat_surf_hardware.color.set(p.hardware);
        if (matByName.mat_surf_lens) matByName.mat_surf_lens.color.set(p.lens);
        if (matByName.mat_surf_glow) {
            matByName.mat_surf_glow.color.set(g);
            setDayEmissive(matByName.mat_surf_glow, g, 0.20);
            setNightEmissive(matByName.mat_surf_glow, g, 1.35);
        }
        if (matByName.decal_surf_watch_dial) {
            setDayEmissive(matByName.decal_surf_watch_dial, g, 0.18);
            setNightEmissive(matByName.decal_surf_watch_dial, g, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matShorts));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const sgn of [-1, 1]) {
        const stripeGeo = makeRoundedBox(0.016 * S, 0.11 * S, 0.052 * S, 0.005 * S, 2, 2.4);
        const stripe = makeMesh(`boardshort_stripe_${sgn > 0 ? 'l' : 'r'}`, stripeGeo, matIvory);
        stripe.position.set(sgn * (pelvisW * 0.5 - 0.002 * S), 0.025 * S, 0);
        trunk.hipsPivot.add(stripe);
        stripeGeo.dispose();
    }

    const pouchGeo = makeRoundedBox(0.034 * S, 0.078 * S, 0.068 * S, 0.010 * S, 2, 2.4);
    const waxPouch = markNamedPart(makeMesh('thigh_wax_pouch_r', pouchGeo, matTrim));
    waxPouch.position.set(-(pelvisW * 0.5 + 0.010 * S), 0.012 * S, 0.015 * S);
    trunk.hipsPivot.add(waxPouch);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.038 * S, 0.024 * S, 0.072 * S, 0.007 * S, 2, 2.4);
    const waxFlap = makeMesh('thigh_wax_flap_r', flapGeo, matShorts);
    waxFlap.position.set(-(pelvisW * 0.5 + 0.012 * S), 0.044 * S, 0.015 * S);
    trunk.hipsPivot.add(waxFlap);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const waxClasp = makeMesh('thigh_wax_clasp_r', claspGeo, matHardware, false);
    waxClasp.position.set(-(pelvisW * 0.5 + 0.026 * S), 0.034 * S, 0.015 * S);
    trunk.hipsPivot.add(waxClasp);
    claspGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const rashguardGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.95, {
        clearance: 0.013 * S, thickness: 0.014 * S, hemFlare: 0.014 * S
    });
    const rashguardMesh = markNamedPart(makeMesh('char_rashguard', rashguardGeo, matRashguard));
    trunk.torsoPivot.add(rashguardMesh);
    rashguardGeo.dispose();

    if (pauldronsTier >= 2) {
        const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.92, {
            isArmorPlate: true, clearance: 0.009 * S, thickness: 0.018 * S
        });
        const vestMesh = markNamedPart(makeMesh('char_impact_vest', vestGeo, matTrim));
        vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(vestMesh);
        vestGeo.dispose();

        const zipGeo = makeRoundedBox(0.018 * S, L.torsoH * 0.42, 0.016 * S, 0.005 * S, 2, 2.4);
        const zipPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.67, 0, 0.002 * S);
        const zipMesh = makeMesh('vest_zipper', zipGeo, matHardware, false);
        zipMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.67), zipPos[2]);
        trunk.upperTorsoHost.add(zipMesh);
        zipGeo.dispose();
    }

    const waistGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.115 * S, {
        overOuterGarment: true, thickness: 0.015 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_waistband', waistGeo, matTrim)));
    waistGeo.dispose();

    const knotPos = torsoSpec.evalOuterSurfaceAt(0.078 * S, 0, 0.003 * S);
    const knotGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.018 * S, 0.007 * S, 2, 2.4);
    const knotMesh = makeMesh('waist_knot', knotGeo, matIvory, false);
    knotMesh.position.set(knotPos[0], knotPos[1], knotPos[2]);
    trunk.torsoPivot.add(knotMesh);
    knotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const stringGeo = makeTaperedTube([
            [knotPos[0] + sgn * 0.008 * S, knotPos[1] - 0.004 * S, knotPos[2] + 0.002 * S],
            [knotPos[0] + sgn * 0.022 * S, knotPos[1] - 0.038 * S, knotPos[2] + 0.010 * S],
            [knotPos[0] + sgn * (0.018 + (sgn > 0 ? 0.010 : 0)) * S, knotPos[1] - 0.072 * S, knotPos[2] + 0.008 * S]
        ], [0.0055 * S, 0.005 * S, 0.0045 * S], 8, 6);
        trunk.torsoPivot.add(makeMesh(`waist_drawstring_${sgn > 0 ? 'l' : 'r'}`, stringGeo, matIvory, false));
        stringGeo.dispose();
    }

    const chestHost = pauldronsTier >= 2 ? trunk.upperTorsoHost : trunk.torsoPivot;
    const chestDecalMesh = pauldronsTier >= 2 ? trunk.upperTorsoHost.getObjectByName('char_impact_vest') : rashguardMesh;
    mountSurfaceDecal('chest_wave_decal', chestDecalMesh, chestWaveDecalMat, [0.11 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0, (pauldronsTier >= 2 ? 0.01 : 0.06) * S], parent: chestHost
    });

    if (pauldronsTier === 1) {
        mountSurfaceDecal('back_crest_decal', rashguardMesh, backCrestDecalMat, [0.15 * S, 0.15 * S], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto',
            offsetUV: [0, 0.04 * S], parent: trunk.torsoPivot
        });
    } else {
        const bagGroup = new THREE.Group();
        bagGroup.name = 'surf_drybag_group';
        const backSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.006 * S);
        bagGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.60), backSurf[2] - 0.052 * S);
        trunk.upperTorsoHost.add(bagGroup);

        const bagBodyGeo = makeRoundedBox(0.19 * S, 0.24 * S, 0.115 * S, 0.034 * S, 2, 2.4, 0.92);
        bagGroup.add(markNamedPart(makeMesh('drybag_body', bagBodyGeo, matShorts)));
        bagBodyGeo.dispose();

        const rollTopGeo = makeRoundedBox(0.18 * S, 0.044 * S, 0.068 * S, 0.016 * S, 2, 2.4);
        const rollTop = makeMesh('drybag_rolltop', rollTopGeo, matTrim);
        rollTop.position.set(0, 0.122 * S, 0.008 * S);
        bagGroup.add(rollTop);
        rollTopGeo.dispose();

        const bagBuckleGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.4);
        const bagBuckle = makeMesh('drybag_buckle', bagBuckleGeo, matHardware, false);
        bagBuckle.position.set(0, 0.122 * S, -0.028 * S);
        bagGroup.add(bagBuckle);
        bagBuckleGeo.dispose();

        const beaconGeo = makeRoundedBox(0.032 * S, 0.046 * S, 0.020 * S, 0.008 * S, 2, 2.4);
        const beacon = makeMesh('drybag_beacon', beaconGeo, matGlow, false);
        beacon.position.set(0.048 * S, 0.02 * S, -0.056 * S);
        bagGroup.add(beacon);
        beaconGeo.dispose();

        for (const sgn of [-1, 1]) {
            const strapGeo = makeTorsoConformedStrap(
                torsoSpec,
                [sgn * 0.085 * S, L.torsoH * 0.86, -L.torsoD * 0.48],
                [sgn * 0.095 * S, L.torsoH * 0.24, -L.torsoD * 0.45],
                { mode: 'over_shoulder', clearance: 0.018 * S, strapWidth: 0.034 * S, strapThick: 0.012 * S, inBackMountSpace: false }
            );
            const strapMesh = makeMesh(`drybag_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matTrim);
            strapMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
            trunk.upperTorsoHost.add(strapMesh);
            strapGeo.dispose();
        }
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck, L.rNeck * 1.10, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.092 * S, 0.012 * S], [0.084 * S, 0.032 * S], [0.068 * S, 0.034 * S], [0, 0.034 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('rashguard_collar', collarGeo, matTrim));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const cordPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = -Math.PI * 0.55 + (i / 10) * Math.PI * 1.1;
        const rCord = 0.096 * S;
        const dropY = Math.cos(ang) * 0.038 * S;
        cordPts.push([Math.sin(ang) * rCord, trunk.toUpperTorsoY(L.torsoH + 0.002 * S) - dropY, Math.cos(ang) * rCord + 0.014 * S]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.006 * S, 16, 6);
    trunk.upperTorsoHost.add(makeMesh('necklace_cord', cordGeo, matRubber, false));
    cordGeo.dispose();

    const toothGeo = makeLatheProfile([
        [0, -0.022 * S], [0.012 * S, -0.006 * S], [0.015 * S, 0.012 * S], [0, 0.016 * S]
    ], 10, [1.0, 1.0, 0.55]);
    const toothMesh = makeMesh('necklace_pendant', toothGeo, matIvory, false);
    toothMesh.position.set(0.012 * S, trunk.toUpperTorsoY(L.torsoH - 0.042 * S), 0.112 * S);
    toothMesh.rotation.set(0.22, 0.14, -0.18);
    trunk.upperTorsoHost.add(toothMesh);
    toothGeo.dispose();

    for (const sgn of [-1, 1]) {
        const beadGeo = new THREE.SphereGeometry(0.009 * S, 8, 8);
        const bead = makeMesh(`necklace_bead_${sgn > 0 ? 'l' : 'r'}`, beadGeo, matGlow, false);
        bead.position.set(0.012 * S + sgn * 0.022 * S, trunk.toUpperTorsoY(L.torsoH - 0.030 * S), 0.108 * S);
        trunk.upperTorsoHost.add(bead);
        beadGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: pal.lens, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.042 * S, 0.020 * S, 0.010 * S, 0.008 * S, 2, 2.4);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'sunglasses') {
        const glassesGroup = new THREE.Group();
        glassesGroup.name = 'surf_sunglasses';
        glassesGroup.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(glassesGroup);

        const bridgePt = evalVinylHeadPoint(L.headH, 0, 26, 0.018 * S);
        const bridgeGeo = makeRoundedBox(0.052 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const bridgeMesh = makeMesh('glasses_bridge', bridgeGeo, matTrim);
        bridgeMesh.position.set(bridgePt[0], bridgePt[1], bridgePt[2]);
        bridgeMesh.rotation.set(-0.34, 0, 0);
        glassesGroup.add(bridgeMesh);
        bridgeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const lensPt = evalVinylHeadPoint(L.headH, sgn * 24, 26, 0.018 * S);
            const frameGeo = makeRoundedBox(0.088 * S, 0.056 * S, 0.018 * S, 0.014 * S, 2, 2.4);
            const frameMesh = markNamedPart(makeMesh(`glasses_frame_${sgn > 0 ? 'l' : 'r'}`, frameGeo, matTrim));
            frameMesh.position.set(lensPt[0], lensPt[1], lensPt[2]);
            frameMesh.rotation.set(-0.36, sgn * 0.34, -sgn * 0.08);
            glassesGroup.add(frameMesh);
            frameGeo.dispose();

            const lensGeo = makeRoundedBox(0.068 * S, 0.038 * S, 0.012 * S, 0.010 * S, 2, 2.4);
            const lensMesh = makeMesh(`glasses_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matLens, false);
            lensMesh.position.set(0, 0, 0.006 * S);
            frameMesh.add(lensMesh);
            lensGeo.dispose();

            const templeStart = evalVinylHeadPoint(L.headH, sgn * 44, 24, 0.016 * S);
            const templeMid = evalVinylHeadPoint(L.headH, sgn * 72, 18, 0.014 * S);
            const templeEnd = evalVinylHeadPoint(L.headH, sgn * 96, 12, 0.008 * S);
            const templeGeo = makeTaperedTube([templeStart, templeMid, templeEnd], [0.009 * S, 0.008 * S, 0.006 * S], 10, 6);
            glassesGroup.add(makeMesh(`glasses_temple_${sgn > 0 ? 'l' : 'r'}`, templeGeo, matTrim));
            templeGeo.dispose();
        }
    } else if (headgearStyle === 'visor_cap') {
        const visorGroup = new THREE.Group();
        visorGroup.name = 'surf_visor_cap';
        visorGroup.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorGroup);

        const bandPts = [];
        for (let i = 0; i <= 18; i++) {
            const az = -155 + (i / 18) * 310;
            bandPts.push(evalVinylHeadPoint(L.headH, az, 26, 0.016 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, 0.022 * S, 24, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
        visorGroup.add(markNamedPart(makeMesh('visor_band', bandGeo, matShorts)));
        bandGeo.dispose();

        const brimAnchor = evalVinylHeadPoint(L.headH, 0, 24, 0.022 * S);
        const brimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.13 * S, 0.018 * S, 2.2 / (0.24 * S), 0.8 / (0.13 * S), { oval: 0.65 }), 0.10);
        const brimMesh = markNamedPart(makeMesh('visor_brim', brimGeo, matTrim));
        brimMesh.position.set(brimAnchor[0], brimAnchor[1] - 0.008 * S, brimAnchor[2] + 0.048 * S);
        brimMesh.rotation.set(-Math.PI * 0.44, 0, 0);
        visorGroup.add(brimMesh);
        brimGeo.dispose();

        const badgeGeo = makeRoundedBox(0.046 * S, 0.022 * S, 0.010 * S, 0.005 * S, 2, 2.4);
        const badgeMesh = makeMesh('visor_badge', badgeGeo, matHardware, false);
        badgeMesh.position.set(brimAnchor[0], brimAnchor[1] + 0.008 * S, brimAnchor[2] + 0.008 * S);
        visorGroup.add(badgeMesh);
        badgeGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.02, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(markNamedPart(makeMesh(`sleeve_cuff_${side}`, sleeveGeo, matRashguard)));
        sleeveGeo.dispose();

        if (pauldronsTier >= 2) {
            const guardGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
            });
            arm.lowerAttachFrame.add(makeMesh(`forearm_guard_${side}`, guardGeo, matTrim));
            guardGeo.dispose();
        }

        if (side === 'l') {
            const watchBandGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.74, yEndFrac: 0.90, clearance: 0.012 * S, flareTop: 0.003 * S, flareBot: 0.003 * S
            });
            arm.lowerAttachFrame.add(makeMesh('watch_band_l', watchBandGeo, matRubber));
            watchBandGeo.dispose();

            const watchBezelGeo = makeLatheProfile([
                [0, 0], [L.rWatch, 0], [L.rWatch * 1.04, 0.008 * S], [L.rWatch * 0.92, 0.014 * S], [0, 0.014 * S]
            ], 16);
            const watchBezel = markNamedPart(makeMesh('watch_bezel_l', watchBezelGeo, matHardware));
            watchBezel.position.set(0.044 * S, -L.lowerArmLen * 0.82, 0.008 * S);
            watchBezel.rotation.set(0, 0, -Math.PI * 0.5);
            arm.lowerAttachFrame.add(watchBezel);
            watchBezelGeo.dispose();

            mountSurfaceDecal('watch_dial_decal_l', watchBezel, watchDialDecalMat, [L.rWatch * 1.68, L.rWatch * 1.68], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: watchBezel
            });
        } else {
            const cordWristGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.76, yEndFrac: 0.88, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            arm.lowerAttachFrame.add(makeMesh('wrist_cord_r', cordWristGeo, matShorts));
            cordWristGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 3) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.8 / pW, 1.4 / (0.13 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matShorts));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const relaxedUpper = { ...leg.jointSpecs.upper, limitsDeg: { x: [-46, 46], y: [-24, 24], z: [-28, 28] } };
        registerJoint(leg.upperBone, relaxedUpper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shortLegGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.86, clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.016 * S
        });
        leg.upperAttachFrame.add(markNamedPart(makeMesh(`short_cuff_${side}`, shortLegGeo, matShorts)));
        shortLegGeo.dispose();

        if (pauldronsTier >= 3) {
            const kneeGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.36, clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.005 * S
            });
            leg.lowerAttachFrame.add(makeMesh(`knee_sleeve_${side}`, kneeGeo, matTrim));
            kneeGeo.dispose();
        }

        if (side === 'r') {
            const leashCuffGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.62, yEndFrac: 0.80, clearance: 0.014 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.lowerAttachFrame.add(markNamedPart(makeMesh('ankle_leash_cuff_r', leashCuffGeo, matTrim)));
            leashCuffGeo.dispose();

            const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 16);
            const leashRing = makeMesh('ankle_leash_ring_r', ringGeo, matHardware, false);
            leashRing.position.set(0, -L.lowerLegLen * 0.71, -0.068 * S);
            leashRing.rotation.set(0, Math.PI * 0.5, 0);
            leg.lowerAttachFrame.add(leashRing);
            ringGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matTrim, sole: matRubber, hardware: matHardware
        }, { leg, soleH: L.soleH, bootH: 0.095 * S, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_surfer_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
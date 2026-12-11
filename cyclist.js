// Asset: cyclist | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center
// Pro road cyclist in unified vinyl_chibi proportions with aero helmet/cap, cycling kit, rear bidon pockets & cleats.

export const meta = {
    id: 'cyclist',
    name: 'Pro Road Cyclist',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'cyclist', 'athlete', 'sport', 'racing', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tour_yellow', options: ['tour_yellow', 'crimson_peloton', 'midnight_aero'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.06 },
        gearTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'aero_helmet', options: ['aero_helmet', 'visor_helmet', 'cycling_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tour Leader', values: { colorway: 'tour_yellow', accentColor: '', buildWidth: 1.0, gearTier: 2, headgearStyle: 'aero_helmet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Climber', values: { colorway: 'crimson_peloton', accentColor: '', buildWidth: 0.88, gearTier: 1, headgearStyle: 'cycling_cap', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Time Trial Pro', values: { colorway: 'tour_yellow', accentColor: '', buildWidth: 1.16, gearTier: 3, headgearStyle: 'visor_helmet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Criterium', values: { colorway: 'midnight_aero', accentColor: '#00E5FF', buildWidth: 1.0, gearTier: 3, headgearStyle: 'visor_helmet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Peloton Sprinter', values: { colorway: 'crimson_peloton', accentColor: '#FF9E2C', buildWidth: 0.94, gearTier: 2, headgearStyle: 'cycling_cap', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['road_racing_bicycle', 'aero_cycling_helmet', 'bike_repair_stand', 'peloton_water_bottle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tour_yellow', 'crimson_peloton', 'midnight_aero'], 'tour_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const gearTier = clampInt(options.gearTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['aero_helmet', 'visor_helmet', 'cycling_cap'], 'aero_helmet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, gearTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        tour_yellow: {
            jersey: '#F2C94C', bib: '#2B303A', helmet: '#F2F5F9', carbon: '#383F4B',
            metal: '#B8C4D0', skin: '#F4C6A8', hair: '#3B2820', shoe: '#EEF3F8',
            accent: '#1F6FEB', glow: '#00E5FF', bottle: '#2F80ED'
        },
        crimson_peloton: {
            jersey: '#D63A49', bib: '#262B34', helmet: '#E6ECF2', carbon: '#323842',
            metal: '#D4A24C', skin: '#F2C1A0', hair: '#2B303C', shoe: '#2A303B',
            accent: '#FF9E2C', glow: '#FF9E2C', bottle: '#F2C94C'
        },
        midnight_aero: {
            jersey: '#2B3E5E', bib: '#1E232D', helmet: '#242B38', carbon: '#1B2028',
            metal: '#9BA8B8', skin: '#ECC0A4', hair: '#232732', shoe: '#252C38',
            accent: '#00E5FF', glow: '#00E5FF', bottle: '#00B8D4'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.tour_yellow;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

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
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        gearTier,
        rEye: 0.064 * 0.42 * S,
        rBottle: 0.029 * S,
        rDial: 0.015 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matJersey = makeMat('mat_cycling_jersey', 'cloth_accent', { color: pal.jersey, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBib = makeMat('mat_bib_shorts', 'secondary_trim', { color: pal.bib, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matHelmet = makeMat('mat_helmet_shell', 'primary_surface', { color: pal.helmet, roughness: 0.28, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.18 });
    const matCarbon = makeMat('mat_carbon_trim', 'secondary_trim', { color: pal.carbon, roughness: 0.36, metalness: 0.22, microKind: 'carbon_weave' });
    const matShoe = makeMat('mat_cleat_upper', 'primary_surface', { color: pal.shoe, roughness: 0.42, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_rubber_sole', 'secondary_trim', { color: '#262A32', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_metal_hw', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matAccent = makeMat('mat_aero_accent', 'cloth_accent', { color: accentHex, roughness: 0.46, metalness: 0.06 });
    const matBottle = makeMat('mat_bidon_bottle', 'primary_surface', { color: pal.bottle, roughness: 0.34, metalness: 0.04 });
    const matVisor = makeMat('mat_aero_visor', 'glass_clear', {
        color: '#23344A', roughness: 0.10, metalness: 0.32, transparent: true, opacity: 0.80, depthWrite: false,
        clearcoat: 0.8, clearcoatRoughness: 0.08
    });
    const matSafetyLed = makeMat('mat_safety_led', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.08,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.6 : 0.22,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.22, nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.6
    });
    const matGpsGlow = makeMat('mat_gps_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('decal_jersey_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(w * 0.06, h * 0.18, w * 0.88, h * 0.64);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.24);
        ctx.lineTo(w * 0.28, h * 0.50);
        ctx.lineTo(w * 0.12, h * 0.76);
        ctx.lineTo(w * 0.20, h * 0.76);
        ctx.lineTo(w * 0.36, h * 0.50);
        ctx.lineTo(w * 0.20, h * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F7FAFC';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('VELO', w * 0.40, h * 0.51, w * 0.50);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });

    const matDecalBib = makeCanvasDecal('decal_race_bib', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F8FAFC';
        ctx.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.strokeStyle = '#1E242E';
        ctx.lineWidth = 8;
        ctx.strokeRect(w * 0.09, h * 0.09, w * 0.82, h * 0.82);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.09, h * 0.09, w * 0.82, h * 0.22);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRO TOUR', w * 0.50, h * 0.20, w * 0.72);
        ctx.fillStyle = '#1A202C';
        ctx.font = 'bold 96px sans-serif';
        ctx.fillText('07', w * 0.50, h * 0.62, w * 0.74);
    }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tour_yellow;
        const acc = rHex(applied.accentColor, p.accent);
        const glw = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cycling_jersey) matByName.mat_cycling_jersey.color.set(p.jersey);
        if (matByName.mat_bib_shorts) matByName.mat_bib_shorts.color.set(p.bib);
        if (matByName.mat_helmet_shell) matByName.mat_helmet_shell.color.set(p.helmet);
        if (matByName.mat_carbon_trim) matByName.mat_carbon_trim.color.set(p.carbon);
        if (matByName.mat_cleat_upper) matByName.mat_cleat_upper.color.set(p.shoe);
        if (matByName.mat_metal_hw) matByName.mat_metal_hw.color.set(p.metal);
        if (matByName.mat_aero_accent) matByName.mat_aero_accent.color.set(acc);
        if (matByName.mat_bidon_bottle) matByName.mat_bidon_bottle.color.set(p.bottle);
        if (matByName.mat_gps_glow) {
            matByName.mat_gps_glow.color.set(glw);
            setDayEmissive(matByName.mat_gps_glow, glw, 0.25);
            setNightEmissive(matByName.mat_gps_glow, glw, 1.35);
        }
        if (matByName.mat_safety_led) {
            setDayEmissive(matByName.mat_safety_led, '#FF3B4E', 0.22);
            setNightEmissive(matByName.mat_safety_led, '#FF3B4E', 1.6);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.32);
    const pelvisWrap = makeMesh('pelvis_bib_wrap', makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.042 * S, 2, 2.4, 1.0), matBib);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matBib));
    trunk.torsoPivot.add(torsoMesh);

    const jerseyMesh = markNamedPart(makeMesh('cycling_jersey', makeConformedGarmentShell(torsoSpec, 0.025 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.008 * S
    }), matJersey));
    trunk.torsoPivot.add(jerseyMesh);

    const waistGripper = makeMesh('jersey_waist_gripper', makeConformedGarmentShell(torsoSpec, 0.022 * S, 0.072 * S, {
        overOuterGarment: true, thickness: 0.010 * S
    }), matCarbon);
    trunk.torsoPivot.add(waistGripper);

    const zipPts = [];
    for (let i = 0; i <= 6; i++) {
        const y = (0.075 + (i / 6) * (L.torsoH * 0.85 - 0.075)) * S;
        const p = torsoSpec.evalOuterSurfaceAt(y, 0, 0.004 * S);
        zipPts.push([p[0], p[1], p[2]]);
    }
    trunk.torsoPivot.add(makeMesh('jersey_front_zipper', makeTaperedTube(zipPts, 0.0045 * S, 10, 6, { profile: 'rect' }), matCarbon));

    const zipTop = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.91, 0, 0.008 * S);
    const zipPull = makeMesh('jersey_zipper_pull', makeRoundedBox(0.012 * S, 0.022 * S, 0.008 * S, 0.003 * S, 2, 2.2), matMetal);
    zipPull.position.set(zipTop[0], zipTop[1], zipTop[2]);
    trunk.torsoPivot.add(zipPull);

    mountSurfaceDecal('decal_jersey_front', jerseyMesh, matDecalFront, [0.135 * S, 0.07 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.055 * S], conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    const collarProfile = [
        [0, 0], [0.074 * S, 0], [0.076 * S, 0.016 * S], [0.070 * S, 0.044 * S], [0.062 * S, 0.046 * S], [0, 0.046 * S]
    ];
    const collarMesh = makeMesh('jersey_stand_collar', makeLatheProfile(collarProfile, 16), matAccent);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // Rear 3-pocket cycling bar + hydration bidon & safety LED
    const pocketY = 0.135 * S;
    const backCenter = torsoSpec.evalOuterSurfaceAt(pocketY, Math.PI, -0.004 * S);
    const pocketBar = markNamedPart(makeMesh('rear_jersey_pockets', makeRoundedBox(0.21 * S * buildWidth, 0.11 * S, 0.042 * S, 0.014 * S, 2, 2.4), matJersey));
    pocketBar.position.set(0, pocketY, backCenter[2] - 0.014 * S);
    trunk.torsoPivot.add(pocketBar);

    const pocketTrim = makeMesh('rear_pocket_elastic', makeRoundedBox(0.216 * S * buildWidth, 0.018 * S, 0.046 * S, 0.006 * S, 2, 2.2), matAccent);
    pocketTrim.position.set(0, pocketY + 0.048 * S, backCenter[2] - 0.014 * S);
    trunk.torsoPivot.add(pocketTrim);

    const rearLedHousing = makeMesh('rear_led_housing', makeRoundedBox(0.032 * S, 0.046 * S, 0.018 * S, 0.006 * S, 2, 2.2), matCarbon);
    rearLedHousing.position.set(0, pocketY + 0.004 * S, backCenter[2] - 0.036 * S);
    trunk.torsoPivot.add(rearLedHousing);

    const rearLedLens = makeMesh('rear_safety_led', makeRoundedBox(0.018 * S, 0.030 * S, 0.010 * S, 0.004 * S, 2, 2.4), matSafetyLed, false);
    rearLedLens.position.set(0, pocketY + 0.004 * S, backCenter[2] - 0.043 * S);
    trunk.torsoPivot.add(rearLedLens);

    if (gearTier >= 2) {
        const bidonProfile = [
            [0, 0], [L.rBottle * 0.92, 0], [L.rBottle, 0.02 * S], [L.rBottle, 0.105 * S],
            [L.rBottle * 0.78, 0.12 * S], [L.rBottle * 0.88, 0.132 * S], [L.rBottle * 0.86, 0.146 * S],
            [L.rBottle * 0.34, 0.152 * S], [L.rBottle * 0.30, 0.172 * S], [0, 0.172 * S]
        ];
        const bidon = markNamedPart(makeMesh('rear_bidon_bottle', makeLatheProfile(bidonProfile, 14), matBottle));
        bidon.position.set(-0.068 * S * buildWidth, pocketY - 0.015 * S, backCenter[2] - 0.018 * S);
        bidon.rotation.set(-0.18, 0, 0.14);
        trunk.torsoPivot.add(bidon);

        const gelPack = makeMesh('rear_energy_gel', makeRoundedBox(0.034 * S, 0.072 * S, 0.014 * S, 0.005 * S, 2, 2.2), matAccent);
        gelPack.position.set(0.068 * S * buildWidth, pocketY + 0.042 * S, backCenter[2] - 0.014 * S);
        gelPack.rotation.set(-0.14, 0, -0.12);
        trunk.torsoPivot.add(gelPack);

        const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.65, 0.005 * S);
        const strapEnd = torsoSpec.evalOuterSurfaceAt(0.09 * S, -0.85, 0.005 * S);
        const aeroStrap = makeMesh('cross_chest_radio_strap', makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
            mode: 'cross_chest', clearance: 0.008 * S, strapWidth: 0.024 * S, strapThick: 0.007 * S, inBackMountSpace: false
        }), matCarbon);
        trunk.torsoPivot.add(aeroStrap);

        const radioClipPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0.48, 0.012 * S);
        const radioClip = makeMesh('team_radio_mic', makeRoundedBox(0.028 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.2), matCarbon);
        radioClip.position.set(radioClipPos[0], radioClipPos[1], radioClipPos[2]);
        trunk.torsoPivot.add(radioClip);
    }

    if (gearTier >= 3) {
        const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.60, Math.PI, 0.002 * S);
        const aeroPack = markNamedPart(makeMesh('rear_aero_hydration_pod', makeRoundedBox(0.145 * S * buildWidth, 0.175 * S, 0.055 * S, 0.024 * S, 2, 2.5, 0.82), matCarbon));
        aeroPack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), backPlatePos[2] - 0.022 * S);
        trunk.upperTorsoHost.add(aeroPack);

        const aeroStripe = makeMesh('rear_aero_pod_stripe', makeRoundedBox(0.028 * S, 0.145 * S, 0.012 * S, 0.005 * S, 2, 2.2), matAccent);
        aeroStripe.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), backPlatePos[2] - 0.048 * S);
        trunk.upperTorsoHost.add(aeroStripe);

        mountSurfaceDecal('decal_race_bib', aeroPack, matDecalBib, [0.115 * S, 0.115 * S], {
            face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0], conformToSurface: 'auto', parent: trunk.upperTorsoHost
        });
    } else {
        mountSurfaceDecal('decal_race_bib', jerseyMesh, matDecalBib, [0.135 * S, 0.115 * S], {
            face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.055 * S], conformToSurface: 'auto', parent: trunk.torsoPivot
        });
    }

    // Head, face, hair & cycling headgear
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: accentHex, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, 0.016 * S, 0.010 * S, 0.005 * S, 2, 2.4), matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'cycling_cap') {
        const capCfg = {
            style: 'hard_hat', expand: 0.020 * S, crownExpand: 0.028 * S, sideExpand: 0.018 * S, backExpand: 0.022 * S,
            wallThick: 0.012 * S, brimWidth: 0.056 * S, frontCutRatio: 0.16, crownRidge: 0.008 * S
        };
        const capMesh = markNamedPart(makeMesh('cycling_cap_shell', makeHelmetShell(L.headH, capCfg), matHelmet));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);

        const stripePts = [36, 62, 88, 114, 140].map((el) => {
            const az = el <= 90 ? 0 : 180;
            const eVal = el <= 90 ? el : 180 - el;
            return evalVinylHeadPoint(L.headH, az, eVal, 0.036 * S);
        });
        const capStripe = makeMesh('cycling_cap_stripe', makeTaperedTube(stripePts, 0.014 * S, 12, 8, { profile: 'strap', aspect: 0.45, widthHint: [1, 0, 0] }), matAccent);
        capStripe.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capStripe);
    } else {
        const helmCfg = {
            style: 'open_face',
            expand: 0.036 * S,
            crownExpand: 0.044 * S,
            sideExpand: 0.030 * S,
            backExpand: headgearStyle === 'visor_helmet' ? 0.072 * S : 0.052 * S,
            wallThick: 0.020 * S,
            faceOpenHalfWDeg: 62,
            faceTopElevDeg: 22,
            faceBotElevDeg: -26,
            browPeak: 0.014 * S,
            browOverhang: 0.022 * S,
            crownRidge: 0.018 * S,
            napeFlare: 0.014 * S
        };
        const helmetMesh = markNamedPart(makeMesh('aero_helmet_shell', makeHelmetShell(L.headH, helmCfg), matHelmet));
        helmetMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmetMesh);

        for (const xOff of [-0.055 * S, 0, 0.055 * S]) {
            const az = xOff === 0 ? 0 : (xOff > 0 ? 22 : -22);
            const ventPts = [
                evalVinylHeadPoint(L.headH, az, 44, 0.056 * S),
                evalVinylHeadPoint(L.headH, az, 72, 0.062 * S),
                evalVinylHeadPoint(L.headH, 180 - az, 64, 0.064 * S),
                evalVinylHeadPoint(L.headH, 180 - az, 36, 0.066 * S)
            ];
            const ventRib = makeMesh(`helmet_aero_rib_${xOff === 0 ? 'c' : (xOff > 0 ? 'l' : 'r')}`, makeTaperedTube(ventPts, [0.008 * S, 0.011 * S, 0.011 * S, 0.007 * S], 12, 6, {
                profile: 'd_trim', widthHint: [1, 0, 0]
            }), xOff === 0 ? matAccent : matCarbon);
            ventRib.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(ventRib);
        }

        const dialPos = evalVinylHeadPoint(L.headH, 180, -14, 0.044 * S);
        const rearDial = makeMesh('helmet_retention_dial', new THREE.CylinderGeometry(L.rDial, L.rDial, 0.016 * S, 10), matCarbon);
        rearDial.rotation.x = Math.PI * 0.5;
        rearDial.position.set(dialPos[0], L.headH * 0.46 + dialPos[1], dialPos[2]);
        trunk.headPivot.add(rearDial);

        const helmLed = makeMesh('helmet_rear_led', makeRoundedBox(0.026 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.2), matSafetyLed, false);
        helmLed.position.set(dialPos[0], L.headH * 0.46 + dialPos[1] + 0.024 * S, dialPos[2] - 0.004 * S);
        trunk.headPivot.add(helmLed);

        for (const sgn of [-1, 1]) {
            const strapPts = [
                evalVinylHeadPoint(L.headH, sgn * 84, -4, 0.028 * S),
                evalVinylHeadPoint(L.headH, sgn * 56, -42, 0.016 * S),
                evalVinylHeadPoint(L.headH, sgn * 18, -72, 0.012 * S)
            ];
            const chinStrap = makeMesh(`helmet_chin_strap_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(strapPts, 0.006 * S, 8, 6, { profile: 'strap' }), matCarbon);
            chinStrap.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(chinStrap);
        }

        if (headgearStyle === 'visor_helmet') {
            const visorGeo = makeHelmetVisor(L.headH, {
                ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.010 * S, domeBulge: 0.014 * S
            });
            const visorMesh = markNamedPart(makeMesh('aero_helmet_visor', visorGeo, matVisor));
            visorMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(visorMesh);
        }
    }

    // Skinned Arms, Short Sleeves, Fingerless Cycling Gloves & GPS Watch
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.upperAttachFrame.add(makeMesh(`jersey_sleeve_${side}`, makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
        }), matJersey));

        arm.upperAttachFrame.add(makeMesh(`sleeve_gripper_${side}`, makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.66, yEndFrac: 0.78, clearance: 0.015 * S, flareTop: 0.003 * S, flareBot: 0.003 * S
        }), side === 'l' ? matAccent : matCarbon));

        arm.lowerAttachFrame.add(makeMesh(`cycling_glove_cuff_${side}`, makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.76, yEndFrac: 1.0, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        }), matCarbon));

        if (side === 'l' && gearTier >= 2) {
            const watchBand = makeMesh('gps_watch_band', makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.62, yEndFrac: 0.74, clearance: 0.013 * S, flareTop: 0.003 * S, flareBot: 0.003 * S
            }), matCarbon);
            arm.lowerAttachFrame.add(watchBand);

            const watchFace = makeMesh('gps_watch_screen', makeRoundedBox(0.026 * S, 0.030 * S, 0.014 * S, 0.005 * S, 2, 2.2), matGpsGlow, false);
            watchFace.position.set(0.044 * S, -L.lowerArmLen * 0.68, 0.014 * S);
            arm.lowerAttachFrame.add(watchFace);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matCarbon, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (gearTier >= 3) {
            const aeroCap = makeMesh(`aero_shoulder_patch_${side}`, bakeConvexEdgeHighlight(makeCurvedPatch(0.095 * S, 0.105 * S, 0.014 * S, 2.6 / (0.095 * S), 1.4 / (0.105 * S), { oval: 0.78 }), 0.10), matAccent);
            aeroCap.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
            aeroCap.position.set(sgn * (L.shoulderHalfW - 0.005 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.045 * S), 0);
            trunk.upperTorsoHost.add(aeroCap);
        }
    }

    // Skinned Legs, Bib Shorts, Cycling Socks & Road Cleats with BOA Dials
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        leg.upperAttachFrame.add(makeMesh(`bib_short_leg_${side}`, makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.74, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        }), matBib));

        leg.upperAttachFrame.add(makeMesh(`bib_leg_gripper_${side}`, makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.68, yEndFrac: 0.80, clearance: 0.015 * S, flareTop: 0.003 * S, flareBot: 0.003 * S
        }), matAccent));

        leg.lowerAttachFrame.add(makeMesh(`cycling_sock_${side}`, makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: gearTier >= 3 ? 0.36 : 0.52, yEndFrac: 0.92, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.003 * S
        }), matHelmet));

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const cleatHost = footPivot ?? leg.lowerAttachFrame;
        buildStylizedBoot(side, cleatHost, { leather: matShoe, sole: matRubber, hardware: matMetal }, {
            leg, soleH: L.soleH, bootH: 0.105 * S, scale: S, hasToeCap: true, hasBuckle: true
        });

        const boaDial = makeMesh(`cleat_boa_dial_${side}`, new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.012 * S, 10), matMetal);
        boaDial.rotation.z = Math.PI * 0.5;
        boaDial.position.set(sgn * 0.056 * S, footPivot ? -0.028 * S : -L.lowerLegLen + 0.042 * S, 0.025 * S);
        cleatHost.add(boaDial);
    }

    // Standard + Role Sockets & Physics Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: gearTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.05 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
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
// Asset: construction_worker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Construction Worker with Hi-Vis Vest, Hard Hat/Visor, Utility Belt & Dorsal Tool Pack
export const meta = {
    id: 'construction_worker',
    name: 'Construction Worker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'construction', 'worker', 'industrial', 'city', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hi_vis_yellow', options: ['hi_vis_yellow', 'safety_orange', 'night_crew'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hard_hat', options: ['hard_hat', 'foreman_visor', 'goggles_crop'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Site Crew', values: { colorway: 'hi_vis_yellow', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'hard_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice', values: { colorway: 'hi_vis_yellow', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'goggles_crop', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Foreman', values: { colorway: 'safety_orange', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'foreman_visor', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Shift', values: { colorway: 'night_crew', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'hard_hat', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Safety Inspector', values: { colorway: 'safety_orange', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'foreman_visor', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_sledgehammer', 'site_tool_toolbox', 'warning_traffic_cone', 'hydraulic_excavator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hi_vis_yellow', 'safety_orange', 'night_crew'], 'hi_vis_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['hard_hat', 'foreman_visor', 'goggles_crop'], 'hard_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        hi_vis_yellow: {
            vest: '#F2B705', helmet: '#F7C600', shirt: '#2B466E', pants: '#354861',
            leather: '#8C582B', boot: '#A66E38', metal: '#B8C4D0', brass: '#D4A24C',
            skin: '#F4C6A8', hair: '#3B2820', rubber: '#2E333B', lamp: '#FF9E2C', iris: '#4A3728'
        },
        safety_orange: {
            vest: '#E85D22', helmet: '#EEF3F8', shirt: '#343C47', pants: '#2D3440',
            leather: '#5A3A22', boot: '#6E4726', metal: '#B8C4D0', brass: '#D4A24C',
            skin: '#F0BE9E', hair: '#262A34', rubber: '#262B33', lamp: '#FF9E2C', iris: '#2F6FD6'
        },
        night_crew: {
            vest: '#8ED629', helmet: '#3E4652', shirt: '#26303D', pants: '#232A35',
            leather: '#4A3322', boot: '#523825', metal: '#C4D0DC', brass: '#CFA049',
            skin: '#EDC0A4', hair: '#232732', rubber: '#1F242B', lamp: '#00E5FF', iris: '#3B8C5A'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.hi_vis_yellow;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_worker_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_worker_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.46, metalness: 0.01 });
    const matShirt = makeMat('mat_worker_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_worker_pants', 'cloth_accent', { color: pal.pants, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_worker_vest', 'primary_surface', { color: pal.vest, roughness: 0.76, metalness: 0.02, microKind: 'cloth' });
    const matHelmet = makeMat('mat_worker_helmet', 'primary_surface', {
        color: pal.helmet, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.48, hdrClearcoatRoughness: 0.18
    });
    const matLeather = makeMat('mat_worker_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBoot = makeMat('mat_worker_boot', 'secondary_trim', { color: pal.boot, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matRubber = makeMat('mat_worker_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.84, metalness: 0.03, microKind: 'rubber' });
    const matHair = makeMat('mat_worker_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_worker_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matBrass = makeMat('mat_worker_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30
    });
    const matReflect = makeMat('mat_worker_reflect', 'metal_hardware', {
        color: '#DCE6F0', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.86
    });
    const matBlueprint = makeMat('mat_worker_blueprint', 'cloth_accent', { color: '#2F6FD6', roughness: 0.78, metalness: 0.02 });
    const matGlass = makeMat('mat_worker_glass', 'glass_clear', {
        color: '#A8DDF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matLamp = makeMat('mat_worker_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.10,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.25, nightEmissive: lampHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matIdDecal = makeCanvasDecal('mat_worker_id_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2B466E';
        ctx.fillRect(0, 0, w, Math.round(h * 0.28));
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(Math.round(w * 0.10), Math.round(h * 0.36), Math.round(w * 0.32), Math.round(h * 0.42));
        ctx.fillStyle = '#2E333B';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CREW ID', w * 0.5, h * 0.14, w * 0.86);
        ctx.fillStyle = '#525964';
        ctx.fillRect(Math.round(w * 0.48), Math.round(h * 0.42), Math.round(w * 0.42), Math.round(h * 0.08));
        ctx.fillRect(Math.round(w * 0.48), Math.round(h * 0.56), Math.round(w * 0.34), Math.round(h * 0.08));
        ctx.fillRect(Math.round(w * 0.48), Math.round(h * 0.70), Math.round(w * 0.38), Math.round(h * 0.08));
    }, { width: 256, height: 192, roughness: 0.38, metalness: 0.02 });

    const matHatBadgeDecal = makeCanvasDecal('mat_worker_hat_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F7C600';
        ctx.lineWidth = Math.round(w * 0.06);
        ctx.stroke();
        ctx.fillStyle = '#F7C600';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.78, h * 0.74);
        ctx.lineTo(w * 0.22, h * 0.74);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2E333B';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.5, h * 0.56, w * 0.40);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hi_vis_yellow;
        const g = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_worker_vest) matByName.mat_worker_vest.color.set(p.vest);
        if (matByName.mat_worker_helmet) matByName.mat_worker_helmet.color.set(p.helmet);
        if (matByName.mat_worker_shirt) matByName.mat_worker_shirt.color.set(p.shirt);
        if (matByName.mat_worker_pants) matByName.mat_worker_pants.color.set(p.pants);
        if (matByName.mat_worker_leather) matByName.mat_worker_leather.color.set(p.leather);
        if (matByName.mat_worker_boot) matByName.mat_worker_boot.color.set(p.boot);
        if (matByName.mat_worker_lamp) {
            matByName.mat_worker_lamp.color.set(g);
            setDayEmissive(matByName.mat_worker_lamp, g, 0.25);
            setNightEmissive(matByName.mat_worker_lamp, g, 1.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('worker_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.93, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 22, lapelFlare: 0.014 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('worker_vest', vestGeo, matVest)));
    vestGeo.dispose();

    const reflectBandGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.36, L.torsoH * 0.45, {
        isTrimBand: true, clearance: 0.006 * S, thickness: 0.008 * S, openFrontDeg: 24
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('worker_reflect_band', reflectBandGeo, matReflect)));
    reflectBandGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('worker_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.003 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('worker_belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.014 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.82, 0.016 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.020 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S
    });
    trunk.torsoPivot.add(makeMesh('worker_harness_strap', strapGeo, matRubber));
    strapGeo.dispose();

    const radioPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, -0.52, 0.012 * S);
    const radioGeo = makeRoundedBox(0.046 * S, 0.088 * S, 0.032 * S, 0.008 * S, 2, 2.4);
    const radioMesh = markNamedPart(makeMesh('worker_chest_radio', radioGeo, matRubber));
    radioMesh.position.set(radioPos[0], trunk.toUpperTorsoY(radioPos[1]), radioPos[2]);
    radioMesh.rotation.set(0, -0.44, 0.06);
    trunk.upperTorsoHost.add(radioMesh);
    radioGeo.dispose();

    const antMesh = makeMesh('worker_radio_antenna', new THREE.CylinderGeometry(0.004 * S, 0.006 * S, 0.075 * S, 8), matRubber);
    antMesh.position.set(-0.012 * S, 0.072 * S, 0);
    radioMesh.add(antMesh);

    const radioLed = makeMesh('worker_radio_led', new THREE.SphereGeometry(0.007 * S, 8, 8), matLamp, false);
    radioLed.position.set(0.010 * S, 0.026 * S, 0.014 * S);
    radioMesh.add(radioLed);

    const idPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, 0.44, 0.008 * S);
    const idPlateGeo = makeRoundedBox(0.064 * S, 0.048 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const idPlate = makeMesh('worker_id_plate', idPlateGeo, matMetal);
    idPlate.position.set(idPos[0], trunk.toUpperTorsoY(idPos[1]), idPos[2]);
    idPlate.rotation.set(0, 0.36, 0);
    trunk.upperTorsoHost.add(idPlate);
    idPlateGeo.dispose();
    mountSurfaceDecal('worker_id_decal', idPlate, matIdDecal, [0.056 * S, 0.040 * S], { face: '+z', surfaceOffset: 0.0045 });

    const pouchLPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.018 * S);
    const pouchLGeo = makeRoundedBox(0.058 * S, 0.105 * S, 0.088 * S, 0.014 * S, 2, 2.4);
    const pouchL = markNamedPart(makeMesh('worker_pouch_l', pouchLGeo, matLeather));
    pouchL.position.set(pouchLPos[0], pouchLPos[1], pouchLPos[2]);
    pouchL.rotation.set(0, 0.18, -0.06);
    trunk.torsoPivot.add(pouchL);
    pouchLGeo.dispose();

    const flapGeo = makeRoundedBox(0.064 * S, 0.036 * S, 0.092 * S, 0.008 * S, 2, 2.4);
    const flapMesh = makeMesh('worker_pouch_l_flap', flapGeo, matBoot);
    flapMesh.position.set(0.004 * S, 0.034 * S, 0);
    pouchL.add(flapMesh);
    flapGeo.dispose();

    const tapeRPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.35, 0.016 * S);
    const tapeGeo = makeRoundedBox(0.042 * S, 0.066 * S, 0.066 * S, 0.016 * S, 2, 2.5);
    const tapeMesh = makeMesh('worker_tape_r', tapeGeo, matVest);
    tapeMesh.position.set(tapeRPos[0], tapeRPos[1], tapeRPos[2]);
    tapeMesh.rotation.set(0, -0.15, 0.05);
    trunk.torsoPivot.add(tapeMesh);
    tapeGeo.dispose();

    const loopPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.85, 0.014 * S);
    const loopMesh = makeMesh('worker_hammer_loop_r', makeRoundedBox(0.022 * S, 0.054 * S, 0.050 * S, 0.006 * S, 2, 2.4), matMetal);
    loopMesh.position.set(loopPos[0], loopPos[1], loopPos[2]);
    trunk.torsoPivot.add(loopMesh);

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.036 * S);
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.105 * S, 0.026 * S, 2, 2.35), 0.10);
    const backPack = markNamedPart(makeMesh('worker_back_pack', packGeo, matLeather));
    backPack.position.set(backPos[0], trunk.toUpperTorsoY(backPos[1]), backPos[2]);
    trunk.upperTorsoHost.add(backPack);
    packGeo.dispose();

    const packStripeGeo = makeRoundedBox(0.20 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const packStripe = makeMesh('worker_back_pack_reflect', packStripeGeo, matReflect);
    packStripe.position.set(0, 0.04 * S, -0.052 * S);
    backPack.add(packStripe);
    packStripeGeo.dispose();

    const rTube = 0.032 * S;
    const tubeGeo = makeLatheProfile([
        [0, -0.17 * S], [rTube, -0.17 * S], [rTube * 1.05, -0.15 * S],
        [rTube, 0.14 * S], [rTube * 1.08, 0.16 * S], [0, 0.16 * S]
    ], 14);
    const bpTube = markNamedPart(makeMesh('worker_blueprint_tube', tubeGeo, matRubber));
    bpTube.position.set(0.115 * S, 0.05 * S, -0.02 * S);
    bpTube.rotation.set(0.10, 0, -0.16);
    backPack.add(bpTube);
    tubeGeo.dispose();

    const bpRollGeo = new THREE.CylinderGeometry(rTube * 0.72, rTube * 0.72, 0.09 * S, 12);
    const bpRoll = makeMesh('worker_blueprint_roll', bpRollGeo, matBlueprint);
    bpRoll.position.set(0, 0.18 * S, 0);
    bpTube.add(bpRoll);
    bpRollGeo.dispose();

    const dRingGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const dRing = makeMesh('worker_back_dring', dRingGeo, matMetal);
    dRing.position.set(0, 0.125 * S, -0.02 * S);
    backPack.add(dRing);
    dRingGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.076 * S, 0.024 * S], [0.064 * S, 0.038 * S], [0, 0.038 * S]
    ], 16);
    const collarMesh = makeMesh('worker_shirt_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('worker_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.35);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'sculpted_cavity'
    });

    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'hard_hat' || headgearStyle === 'foreman_visor') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'hard_hat', expand: 1.07, crownExpand: 1.13, sideExpand: 1.08, backExpand: 1.08,
            wallThick: 0.018 * S, brimWidth: 0.056 * S, crownRidge: 0.024 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('worker_hardhat', helmGeo, matHelmet));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const lampPt = evalVinylHeadPoint(L.headH, 0, 44, 0.044 * S);
        const lampHousingGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.048 * S, 0.012 * S, 2, 2.4);
        const lampHousing = markNamedPart(makeMesh('worker_headlamp_housing', lampHousingGeo, matRubber));
        lampHousing.position.set(lampPt[0], headCenterY + lampPt[1], lampPt[2]);
        lampHousing.rotation.set(-0.22, 0, 0);
        trunk.headPivot.add(lampHousing);
        lampHousingGeo.dispose();

        const lampLensGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.016 * S, 14);
        lampLensGeo.rotateX(Math.PI * 0.5);
        const lampLens = makeMesh('worker_headlamp_lens', lampLensGeo, matLamp, false);
        lampLens.position.set(0, 0, 0.021 * S);
        lampHousing.add(lampLens);
        lampLensGeo.dispose();

        const badgePt = evalVinylHeadPoint(L.headH, 0, 24, 0.036 * S);
        const badgeGeo = new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.010 * S, 16);
        badgeGeo.rotateX(Math.PI * 0.5);
        const hatBadge = makeMesh('worker_hardhat_badge', badgeGeo, matRubber);
        hatBadge.position.set(badgePt[0], headCenterY + badgePt[1], badgePt[2]);
        hatBadge.rotation.set(-0.34, 0, 0);
        trunk.headPivot.add(hatBadge);
        badgeGeo.dispose();
        mountSurfaceDecal('worker_hardhat_decal', hatBadge, matHatBadgeDecal, [0.042 * S, 0.042 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        if (headgearStyle === 'foreman_visor') {
            const visorPivotOffset = [0, 0.065 * S, 0.018 * S];
            const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
                visorPivotOffset[0], headCenterY + visorPivotOffset[1], visorPivotOffset[2]
            ], {
                role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 5] }
            });
            const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.08, 0, 0] });
            const visorGeo = makeHelmetVisor(L.headH, {
                ...helmCfg, visorStyle: 'riot_shield', pivotOrigin: visorPivotOffset
            });
            visorOffset.add(markNamedPart(makeMesh('worker_face_visor', visorGeo, matGlass, false)));
            visorGeo.dispose();

            for (const sgn of [-1, 1]) {
                const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.030 * S);
                const muffGeo = makeRoundedBox(0.038 * S, 0.082 * S, 0.068 * S, 0.016 * S, 2, 2.4);
                const muff = makeMesh(`worker_earmuff_${sgn > 0 ? 'l' : 'r'}`, muffGeo, matVest);
                muff.position.set(earPt[0], headCenterY + earPt[1], earPt[2]);
                trunk.headPivot.add(muff);
                muffGeo.dispose();

                const clipGeo = makeRoundedBox(0.016 * S, 0.056 * S, 0.018 * S, 0.004 * S, 2, 2.4);
                const clip = makeMesh(`worker_earmuff_arm_${sgn > 0 ? 'l' : 'r'}`, clipGeo, matMetal);
                clip.position.set(-sgn * 0.014 * S, 0.056 * S, 0);
                muff.add(clip);
                clipGeo.dispose();
            }
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: true });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const strapPts = [];
        for (let i = 0; i < 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 32, 0.022 * S);
            strapPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const gStrapGeo = makeTaperedTube(strapPts, 0.012 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.5 });
        trunk.headPivot.add(makeMesh('worker_goggle_strap', gStrapGeo, matRubber));
        gStrapGeo.dispose();

        const rGoggle = 0.036 * S;
        for (const sgn of [-1, 1]) {
            const gPt = evalVinylHeadPoint(L.headH, sgn * 22, 34, 0.032 * S);
            const gRimGeo = new THREE.CylinderGeometry(rGoggle, rGoggle * 1.04, 0.028 * S, 16);
            gRimGeo.rotateX(Math.PI * 0.5);
            const gRim = makeMesh(`worker_goggle_rim_${sgn > 0 ? 'l' : 'r'}`, gRimGeo, matRubber);
            gRim.position.set(gPt[0], headCenterY + gPt[1], gPt[2]);
            gRim.rotation.set(-0.34, sgn * 0.28, 0);
            trunk.headPivot.add(gRim);
            gRimGeo.dispose();

            const gLensGeo = new THREE.CylinderGeometry(rGoggle * 0.80, rGoggle * 0.80, 0.010 * S, 14);
            gLensGeo.rotateX(Math.PI * 0.5);
            const gLens = makeMesh(`worker_goggle_lens_${sgn > 0 ? 'l' : 'r'}`, gLensGeo, matGlass, false);
            gLens.position.set(0, 0, 0.012 * S);
            gRim.add(gLens);
            gLensGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.58, yEndFrac: 0.94, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matShirt));
        sleeveCuffGeo.dispose();

        const gloveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.52, yEndFrac: 0.96, clearance: 0.014 * S, flareTop: 0.011 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`glove_cuff_${side}`, gloveCuffGeo, matLeather));
        gloveCuffGeo.dispose();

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
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, pauldronsTier === 3 ? matHelmet : matRubber));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pStripGeo = makeRoundedBox(pW * 0.72, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4);
            const pStrip = makeMesh(`pauldron_reflect_${side}`, pStripGeo, matReflect);
            pStrip.position.set(sgn * (pW * 0.36), 0.036 * S, 0);
            pPivot.add(pStrip);
            pStripGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kpGeo = makeCurvedPatch(0.092 * S, 0.088 * S, 0.018 * S, 6.5, 3.0, { oval: 0.75 });
        const kneePad = makeMesh(`kneepad_${side}`, kpGeo, matRubber);
        kneePad.position.set(0, -0.024 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneePad);
        kpGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matBoot, sole: matRubber, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.14 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['tool', 'pickup']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-L.torsoW * 0.54, 0.14 * S, -0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['tool', 'weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_worker_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
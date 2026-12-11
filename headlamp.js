// Asset: headlamp | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: hinge_mechanism | Pivot: attach-point
export const meta = {
    id: 'headlamp',
    name: 'Explorer Headlamp',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'tilting_lamp', 'night_light'],
    sceneTags: ['headlamp', 'wearable', 'camping', 'mining', 'rescue', 'light'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'tactical_olive', 'cave_cobalt'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasTopStrap: { type: 'boolean', group: 'structure', default: true },
        hasProtectiveGuard: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Rescue Orange Explorer',
            values: { colorway: 'rescue_orange', fitClearance: 1.0, scale: 1.0, hasTopStrap: true, hasProtectiveGuard: true, openAmount: 0.15, nightMode: false }
        },
        compact_min: {
            label: 'Ultralight Runner',
            values: { colorway: 'cave_cobalt', fitClearance: 0.95, scale: 0.85, hasTopStrap: false, hasProtectiveGuard: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Helmet Mount',
            values: { colorway: 'tactical_olive', fitClearance: 1.15, scale: 1.2, hasTopStrap: true, hasProtectiveGuard: true, openAmount: 0.3, nightMode: false }
        },
        night_or_state: {
            label: 'Cave Night Beam',
            values: { colorway: 'rescue_orange', fitClearance: 1.0, scale: 1.05, hasTopStrap: true, hasProtectiveGuard: false, openAmount: 0.45, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tactical Low-Profile',
            values: { colorway: 'tactical_olive', fitClearance: 1.05, scale: 1.0, hasTopStrap: false, hasProtectiveGuard: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['explorer_backpack', 'mining_hard_hat', 'camping_lantern', 'tactical_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeLoftSurface, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'tactical_olive', 'cave_cobalt'], 'rescue_orange');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasTopStrap = options.hasTopStrap !== undefined ? Boolean(options.hasTopStrap) : true;
    const hasProtectiveGuard = options.hasProtectiveGuard !== undefined ? Boolean(options.hasProtectiveGuard) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, hasTopStrap, hasProtectiveGuard, openAmount, nightMode });

    const PALETTES = {
        rescue_orange: {
            body: '#E86A28',
            strap: '#2E343D',
            stripe: '#FF9E2C',
            rubber: '#3A414A',
            metal: '#B8C4D0',
            core: '#FFF6E5',
            redLed: '#FF3B4E'
        },
        tactical_olive: {
            body: '#4A5D44',
            strap: '#2B3028',
            stripe: '#D4A24C',
            rubber: '#353A34',
            metal: '#7D8790',
            core: '#FFF6E5',
            redLed: '#FF3B4E'
        },
        cave_cobalt: {
            body: '#2F6FD6',
            strap: '#283244',
            stripe: '#00E5FF',
            rubber: '#363E4A',
            metal: '#C4D0DC',
            core: '#E8F9FF',
            redLed: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const bandRx = Math.max(clr.innerRx || 0.168, 0.168) * S;
    const bandRz = Math.max(clr.innerRz || 0.178, 0.178) * S;
    const bandThick = 0.012 * S;
    const bandH = 0.044 * S;
    const cradleFrontZ = bandRz + bandThick + 0.018 * S;
    const trunnionZ = cradleFrontZ + 0.022 * S;
    const lampW = 0.118 * S;
    const lampH = 0.066 * S;
    const lampD = 0.056 * S;
    const lampCenterLocalZ = 0.014 * S;
    const battW = 0.104 * S;
    const battH = 0.062 * S;
    const battD = 0.036 * S;
    const battCenterZ = -(bandRz + bandThick * 0.75 + battD * 0.5);

    const L = strictLayout({
        S,
        bandRx,
        bandRz,
        bandThick,
        bandH,
        crownArchY: Math.max((clr.crownClearY || 0.21) * S, 0.215 * S),
        cradleFrontZ,
        trunnionZ,
        lampW,
        lampH,
        lampD,
        lampCenterLocalZ,
        rBezelOuter: 0.029 * S,
        rBezelInner: 0.022 * S,
        rLens: 0.021 * S,
        rAuxOuter: 0.012 * S,
        rAuxInner: 0.0085 * S,
        rBtn: 0.0125 * S,
        rBolt: 0.009 * S,
        coreLocalZ: lampCenterLocalZ + lampD * 0.36,
        lensFrontZ: lampCenterLocalZ + lampD * 0.5 + 0.018 * S,
        battW,
        battH,
        battD,
        battCenterZ,
        battRearZ: battCenterZ - battD * 0.5,
        tiltRad: (openAmount * 55) * (Math.PI / 180)
    });

    const matBody = makeMat('mat_headlamp_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.06, aoMode: 'warm'
    });
    const matStrap = makeMat('mat_headlamp_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStripe = makeMat('mat_headlamp_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_headlamp_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_headlamp_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matReflector = makeMat('mat_headlamp_reflector', 'metal_hardware', {
        color: '#E6EEF5', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_headlamp_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matCore = makeMat('mat_headlamp_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matRedLed = makeMat('mat_headlamp_red_led', 'emissive_core', {
        color: pal.redLed, roughness: 0.14, metalness: 0.08,
        emissive: pal.redLed, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: pal.redLed, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.redLed, nightEmissiveIntensity: 1.25
    });

    const matDecalPower = makeCanvasDecal('mat_decal_power', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.085;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, w * 0.23, -Math.PI * 0.22, Math.PI * 1.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.5, h * 0.48);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.04 });

    const matDecalSpec = makeCanvasDecal('mat_decal_spec', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242931';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('800 LM · IP68', w * 0.5, h * 0.42, w * 0.82);
        ctx.fillStyle = '#9BA8B8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('EXPLORER SERIES', w * 0.5, h * 0.74, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        if (matByName.mat_headlamp_body) matByName.mat_headlamp_body.color.set(p.body);
        if (matByName.mat_headlamp_strap) matByName.mat_headlamp_strap.color.set(p.strap);
        if (matByName.mat_headlamp_stripe) matByName.mat_headlamp_stripe.color.set(p.stripe);
        if (matByName.mat_headlamp_rubber) matByName.mat_headlamp_rubber.color.set(p.rubber);
        if (matByName.mat_headlamp_metal) matByName.mat_headlamp_metal.color.set(p.metal);
        if (matByName.mat_headlamp_core) {
            matByName.mat_headlamp_core.color.set(p.core);
            setDayEmissive(matByName.mat_headlamp_core, p.core, 0.35);
            setNightEmissive(matByName.mat_headlamp_core, p.core, 1.65);
        }
        if (matByName.mat_headlamp_red_led) {
            matByName.mat_headlamp_red_led.color.set(p.redLed);
            setDayEmissive(matByName.mat_headlamp_red_led, p.redLed, 0.22);
            setNightEmissive(matByName.mat_headlamp_red_led, p.redLed, 1.25);
        }
    });

    // 1. Primary Elastic Headband Loop & Outer Accent Stripe
    const bandPts = [];
    const stripePts = [];
    const bandSegs = 28;
    for (let i = 0; i < bandSegs; i++) {
        const a = (i / bandSegs) * Math.PI * 2;
        const rxMid = L.bandRx + L.bandThick * 0.5;
        const rzMid = L.bandRz + L.bandThick * 0.5;
        bandPts.push([Math.sin(a) * rxMid, 0, Math.cos(a) * rzMid]);
        stripePts.push([Math.sin(a) * (rxMid + L.bandThick * 0.18), 0, Math.cos(a) * (rzMid + L.bandThick * 0.18)]);
    }
    const headbandGeo = makeLoftSurface(bandPts, [
        { t: 0, profile: 'rect', scaleX: L.bandH * 0.5, scaleY: L.bandThick * 0.5 },
        { t: 1, profile: 'rect', scaleX: L.bandH * 0.5, scaleY: L.bandThick * 0.5 }
    ], { tubularSeg: 32, radialSeg: 10, closed: true, normalHint: [0, 1, 0], smoothCapNormals: true });
    animGroup.add(markNamedPart(makeMesh('headband_main', headbandGeo, matStrap)));

    const stripeGeo = makeLoftSurface(stripePts, [
        { t: 0, profile: 'rect', scaleX: L.bandH * 0.16, scaleY: L.bandThick * 0.36 },
        { t: 1, profile: 'rect', scaleX: L.bandH * 0.16, scaleY: L.bandThick * 0.36 }
    ], { tubularSeg: 32, radialSeg: 8, closed: true, normalHint: [0, 1, 0], smoothCapNormals: true });
    animGroup.add(makeMesh('headband_accent_stripe', stripeGeo, matStripe));

    // 2. Front Forehead Pad, Cradle Plate, Strap Loops & Hinge Trunnions
    const foreheadPad = makeMesh('forehead_comfort_pad', makeRoundedBox(0.112 * S, 0.062 * S, 0.018 * S, 0.007 * S, 2, 2.5), matRubber);
    foreheadPad.position.set(0, 0, L.bandRz + L.bandThick * 0.72);
    animGroup.add(markNamedPart(foreheadPad));

    const cradlePlate = makeMesh('mount_cradle_plate', makeRoundedBox(0.102 * S, 0.052 * S, 0.016 * S, 0.006 * S, 2, 2.4), matMetal);
    cradlePlate.position.set(0, 0, L.cradleFrontZ - 0.006 * S);
    animGroup.add(markNamedPart(cradlePlate));

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strapLoop = makeMesh(`strap_retainer_loop_${tag}`, makeRoundedBox(0.016 * S, L.bandH + 0.012 * S, 0.022 * S, 0.004 * S, 2, 2.3), matRubber);
        strapLoop.position.set(sgn * 0.064 * S, 0, L.bandRz + L.bandThick * 0.52);
        strapLoop.rotation.y = sgn * 0.34;
        animGroup.add(strapLoop);

        const earX = sgn * (L.lampW * 0.5 + 0.009 * S);
        const hingeEar = makeMesh(`hinge_ear_${tag}`, makeRoundedBox(0.014 * S, 0.032 * S, 0.034 * S, 0.005 * S, 2, 2.4), matMetal);
        hingeEar.position.set(earX, 0, L.cradleFrontZ + 0.010 * S);
        animGroup.add(hingeEar);

        const boltGeo = makeLatheProfile([
            [0, -0.006 * S], [L.rBolt, -0.006 * S], [L.rBolt, 0.004 * S],
            [L.rBolt * 0.72, 0.006 * S], [0, 0.006 * S]
        ], 8);
        const hingeBolt = makeMesh(`hinge_bolt_${tag}`, boltGeo, matMetal);
        hingeBolt.position.set(earX + sgn * 0.007 * S, 0, L.trunnionZ);
        hingeBolt.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(hingeBolt);
        if (idx === 0) markNamedPart(hingeEar);
    }

    // 3. Articulated Tilting Lamp Head (Zeroed Rest Pose + Offset Sink)
    const lampTiltPivot = markNamedPart(mountPivotAtLocal('lamp_tilt_pivot', animGroup, [0, 0, L.trunnionZ], {
        role: 'lamp_tilt',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-15, 70] },
        defaultOpenRatio: openAmount
    }));
    const lampTiltOffset = makeOffsetGroup(lampTiltPivot, 'lamp_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const lampHousing = makeMesh('lamp_housing', makeRoundedBox(L.lampW, L.lampH, L.lampD, 0.014 * S, 3, 2.45), matBody);
    lampHousing.position.set(0, 0, L.lampCenterLocalZ);
    lampTiltOffset.add(markNamedPart(lampHousing));

    const bumperFrame = makeMesh('lamp_front_bumper', makeRoundedBox(L.lampW + 0.008 * S, L.lampH + 0.008 * S, 0.018 * S, 0.011 * S, 2, 2.4), matRubber);
    bumperFrame.position.set(0, 0, L.lampCenterLocalZ + L.lampD * 0.34);
    lampTiltOffset.add(bumperFrame);

    // Top-Rear Aluminum Cooling Heat-Sink Fins
    for (let i = -1; i <= 1; i++) {
        const fin = makeMesh(`heatsink_fin_${i + 2}`, makeRoundedBox(0.010 * S, 0.016 * S, L.lampD * 0.68, 0.003 * S, 2, 2.3), matMetal);
        fin.position.set(i * 0.022 * S, L.lampH * 0.48, L.lampCenterLocalZ - 0.004 * S);
        lampTiltOffset.add(fin);
    }

    // Main Spot Bezel, Parabolic Reflector, LED Core & Domed Glass Lens
    const bezelGeo = makeLatheProfile([
        [L.rBezelInner, 0], [L.rBezelOuter, 0], [L.rBezelOuter, 0.015 * S],
        [L.rBezelOuter * 0.92, 0.018 * S], [L.rBezelInner * 1.04, 0.018 * S],
        [L.rBezelInner, 0.013 * S], [L.rBezelInner, 0]
    ], 20);
    const spotBezel = makeMesh('spot_bezel_ring', bezelGeo, matMetal);
    spotBezel.position.set(0, 0, L.lampCenterLocalZ + L.lampD * 0.42);
    spotBezel.rotation.x = Math.PI * 0.5;
    lampTiltOffset.add(markNamedPart(spotBezel));

    const reflectorGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rBezelInner * 0.98, -0.004 * S], [L.rBezelInner * 0.98, 0.012 * S],
        [L.rBezelInner * 0.88, 0.012 * S], [L.rBezelInner * 0.42, 0.002 * S], [0, 0]
    ], 18);
    const spotReflector = makeMesh('spot_reflector_dish', reflectorGeo, matReflector);
    spotReflector.position.set(0, 0, L.lampCenterLocalZ + L.lampD * 0.40);
    spotReflector.rotation.x = Math.PI * 0.5;
    lampTiltOffset.add(spotReflector);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampTiltOffset, [0, 0, L.coreLocalZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const ledCoreGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.0085 * S, 0.005 * S], [0.005 * S, 0.008 * S], [0, 0.009 * S]
    ], 12);
    const ledCore = makeMesh('led_emitter_core', ledCoreGeo, matCore, false);
    ledCore.rotation.x = Math.PI * 0.5;
    corePivot.add(markNamedPart(ledCore));

    const lensGeo = makeLatheProfile([
        [0, 0], [L.rLens, 0], [L.rLens, 0.003 * S], [L.rLens * 0.65, 0.0085 * S], [0, 0.0105 * S]
    ], 18);
    const spotLens = makeMesh('spot_lens_glass', lensGeo, matGlass, false);
    spotLens.position.set(0, 0, L.lampCenterLocalZ + L.lampD * 0.42 + 0.011 * S);
    spotLens.rotation.x = Math.PI * 0.5;
    lampTiltOffset.add(markNamedPart(spotLens));

    // Asymmetric Secondary Optics: Left (+X) Red Night-Vision LED, Right (-X) Wide-Flood COB Bar
    const auxBezelGeo = makeLatheProfile([
        [L.rAuxInner, 0], [L.rAuxOuter, 0], [L.rAuxOuter, 0.011 * S],
        [L.rAuxInner, 0.011 * S], [L.rAuxInner, 0]
    ], 14);
    const auxRedBezel = makeMesh('aux_red_bezel_l', auxBezelGeo, matMetal);
    auxRedBezel.position.set(0.041 * S, 0.004 * S, L.lampCenterLocalZ + L.lampD * 0.43);
    auxRedBezel.rotation.x = Math.PI * 0.5;
    lampTiltOffset.add(auxRedBezel);

    const auxRedLed = makeMesh('aux_red_led_l', new THREE.SphereGeometry(L.rAuxInner * 0.88, 12, 8), matRedLed, false);
    auxRedLed.position.set(0.041 * S, 0.004 * S, L.lampCenterLocalZ + L.lampD * 0.48);
    lampTiltOffset.add(auxRedLed);

    const floodBezel = makeMesh('aux_flood_bezel_r', makeRecessedPanel(0.018 * S, 0.032 * S, 0.012 * S, 0.0035 * S, 0.006 * S, 0.002 * S, { face: '+z' }), matMetal);
    floodBezel.position.set(-0.041 * S, 0, L.lampCenterLocalZ + L.lampD * 0.47);
    lampTiltOffset.add(floodBezel);

    const floodStrip = makeMesh('aux_flood_cob_r', makeRoundedBox(0.010 * S, 0.022 * S, 0.006 * S, 0.002 * S, 2, 2.2), matCore, false);
    floodStrip.position.set(-0.041 * S, 0, L.lampCenterLocalZ + L.lampD * 0.49);
    lampTiltOffset.add(floodStrip);

    // Top Tactile Power Button + Power Icon Decal
    const btnBase = makeMesh('power_button_base', makeRoundedBox(0.032 * S, 0.010 * S, 0.028 * S, 0.004 * S, 2, 2.3), matRubber);
    btnBase.position.set(0, L.lampH * 0.5 + 0.002 * S, L.lampCenterLocalZ + 0.008 * S);
    lampTiltOffset.add(btnBase);

    const btnCapGeo = makeLatheProfile([
        [0, 0], [L.rBtn, 0], [L.rBtn, 0.007 * S], [L.rBtn * 0.86, 0.009 * S], [0, 0.009 * S]
    ], 16);
    const btnCap = makeMesh('power_button_cap', btnCapGeo, matMetal);
    btnCap.position.set(0, L.lampH * 0.5 + 0.006 * S, L.lampCenterLocalZ + 0.008 * S);
    lampTiltOffset.add(markNamedPart(btnCap));

    mountSurfaceDecal('decal_power_btn', btnCap, matDecalPower, [L.rBtn * 1.48, L.rBtn * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0025, conformToSurface: 'auto', parent: lampTiltOffset
    });

    // Optional Protective Metal Roll-Cage / Visor Guard (Structure Knob)
    if (hasProtectiveGuard) {
        const gX = L.lampW * 0.5 + 0.004 * S;
        const gY = L.lampH * 0.5 + 0.014 * S;
        const gZ = L.lampCenterLocalZ + L.lampD * 0.52;
        const guardPts = [
            [-gX, 0.004 * S, L.lampCenterLocalZ + 0.008 * S],
            [-gX * 0.96, gY * 0.85, gZ * 0.92],
            [-gX * 0.55, gY, gZ],
            [0, gY * 1.04, gZ + 0.005 * S],
            [gX * 0.55, gY, gZ],
            [gX * 0.96, gY * 0.85, gZ * 0.92],
            [gX, 0.004 * S, L.lampCenterLocalZ + 0.008 * S]
        ];
        const guardArch = makeMesh('visor_guard_arch', makeTaperedTube(guardPts, 0.0045 * S, 20, 8), matMetal);
        lampTiltOffset.add(markNamedPart(guardArch));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = makeMesh(`visor_guard_mount_${tag}`, makeRoundedBox(0.012 * S, 0.016 * S, 0.016 * S, 0.003 * S, 2, 2.3), matRubber);
            post.position.set(sgn * (L.lampW * 0.48), 0.004 * S, L.lampCenterLocalZ + 0.008 * S);
            lampTiltOffset.add(post);
        }
    }

    // 4. Rear Counterweight Battery Pack, Articulated Hatch & Safety Taillight
    const battHousing = makeMesh('battery_pack_housing', makeRoundedBox(L.battW, L.battH, L.battD, 0.011 * S, 2, 2.45), matBody);
    battHousing.position.set(0, 0, L.battCenterZ);
    animGroup.add(markNamedPart(battHousing));

    const battPad = makeMesh('battery_inner_pad', makeRoundedBox(L.battW * 0.92, L.battH * 0.88, 0.014 * S, 0.005 * S, 2, 2.4), matRubber);
    battPad.position.set(0, 0, -(L.bandRz + L.bandThick * 0.72));
    animGroup.add(battPad);

    const battHatchPivot = markNamedPart(mountPivotAtLocal('battery_hatch_pivot', animGroup, [0, L.battH * 0.40, L.battRearZ], {
        role: 'hatch_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 95] },
        defaultOpenRatio: 0
    }));
    const battHatch = makeMesh('battery_hatch_door', makeRoundedBox(L.battW * 0.84, L.battH * 0.78, 0.008 * S, 0.003 * S, 2, 2.3), matRubber);
    battHatch.position.set(0, -L.battH * 0.40, -0.003 * S);
    battHatchPivot.add(markNamedPart(battHatch));

    const hatchLatch = makeMesh('battery_hatch_latch', makeRoundedBox(0.024 * S, 0.010 * S, 0.008 * S, 0.002 * S, 2, 2.2), matMetal);
    hatchLatch.position.set(0, -L.battH * 0.78, -0.006 * S);
    battHatchPivot.add(hatchLatch);

    mountSurfaceDecal('decal_spec_badge', battHatch, matDecalSpec, [L.battW * 0.66, L.battH * 0.34], {
        face: '-z', shape: 'rect', surfaceOffset: 0.003, conformToSurface: 'auto', parent: battHatchPivot
    });

    const rearSafetyBar = makeMesh('rear_safety_taillight', makeRoundedBox(L.battW * 0.56, 0.009 * S, 0.007 * S, 0.003 * S, 2, 2.3), matRedLed, false);
    rearSafetyBar.position.set(0, L.battH * 0.34, L.battRearZ - 0.004 * S);
    animGroup.add(markNamedPart(rearSafetyBar));

    for (let i = -1; i <= 1; i++) {
        const dot = makeMesh(`charge_led_${i + 2}`, new THREE.SphereGeometry(0.0038 * S, 8, 6), matCore, false);
        dot.position.set(i * 0.013 * S, L.battH * 0.50, L.battCenterZ);
        animGroup.add(dot);
    }

    // 5. Optional Top Crown Stabilizer Strap & Buckle (Structure Knob)
    if (hasTopStrap) {
        const topPts = [];
        const steps = 14;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = (t - 0.5) * Math.PI;
            const z = Math.sin(ang) * (L.bandRz + L.bandThick * 0.6);
            const y = Math.cos(ang) * L.crownArchY;
            topPts.push([0, Math.max(0.010 * S, y), z]);
        }
        const topStrapGeo = makeTaperedTube(topPts, 0.0045 * S, 22, 8, {
            profile: 'strap', aspect: 3.4, normalHint: [1, 0, 0]
        });
        animGroup.add(markNamedPart(makeMesh('top_crown_strap', topStrapGeo, matStrap)));

        const topBuckle = makeMesh('top_strap_buckle', makeRoundedBox(0.036 * S, 0.012 * S, 0.028 * S, 0.003 * S, 2, 2.3), matRubber);
        topBuckle.position.set(0, L.crownArchY + 0.002 * S, -0.022 * S);
        topBuckle.rotation.x = -0.10;
        animGroup.add(topBuckle);

        const topBucklePin = makeMesh('top_strap_buckle_pin', makeRoundedBox(0.032 * S, 0.006 * S, 0.006 * S, 0.002 * S, 2, 2.2), matMetal);
        topBucklePin.position.set(0, L.crownArchY + 0.005 * S, -0.022 * S);
        animGroup.add(topBucklePin);
    }

    // 6. Asymmetric Side Details: Left (+X) Tension Buckle, Right (-X) Power Conduit Cable & Clips
    const sideBuckle = makeMesh('side_tension_buckle', makeRoundedBox(0.016 * S, L.bandH + 0.010 * S, 0.036 * S, 0.004 * S, 2, 2.3), matRubber);
    sideBuckle.position.set(L.bandRx + L.bandThick * 0.72, 0, 0.012 * S);
    animGroup.add(markNamedPart(sideBuckle));

    const sideBucklePin = makeMesh('side_buckle_pin', makeRoundedBox(0.008 * S, L.bandH + 0.004 * S, 0.008 * S, 0.002 * S, 2, 2.2), matMetal);
    sideBucklePin.position.set(L.bandRx + L.bandThick * 1.15, 0, 0.012 * S);
    animGroup.add(sideBucklePin);

    const cablePts = [];
    const cableSegs = 12;
    for (let i = 0; i <= cableSegs; i++) {
        const t = i / cableSegs;
        const ang = -Math.PI * 0.16 - t * Math.PI * 0.68;
        const cx = Math.sin(ang) * (L.bandRx + L.bandThick * 1.18);
        const cz = Math.cos(ang) * (L.bandRz + L.bandThick * 1.18);
        const cy = -L.bandH * 0.34 + Math.sin(t * Math.PI * 4) * 0.003 * S;
        cablePts.push([cx, cy, cz]);
    }
    const powerCable = makeMesh('power_conduit_cable', makeTaperedTube(cablePts, 0.0048 * S, 20, 8), matRubber);
    animGroup.add(markNamedPart(powerCable));

    for (const [idx, ang] of [-Math.PI * 0.32, -Math.PI * 0.68].entries()) {
        const clip = makeMesh(`cable_clip_${idx + 1}`, makeRoundedBox(0.016 * S, 0.020 * S, 0.014 * S, 0.003 * S, 2, 2.3), matMetal);
        clip.position.set(
            Math.sin(ang) * (L.bandRx + L.bandThick * 0.92),
            -L.bandH * 0.30,
            Math.cos(ang) * (L.bandRz + L.bandThick * 0.92)
        );
        clip.rotation.y = ang;
        animGroup.add(clip);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });
    addSocket('vfx_beam', lampTiltOffset, [0, 0, L.lensFrontZ], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_status']
    });

    addCollider({
        name: 'col_headband_loop',
        type: 'box',
        parentNode: animGroup,
        center: [0, hasTopStrap ? L.crownArchY * 0.35 : 0, 0],
        halfExtents: [L.bandRx + L.bandThick + 0.015 * S, hasTopStrap ? L.crownArchY * 0.65 : L.bandH * 0.65, L.bandRz + L.bandThick + 0.02 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_lamp_head',
        type: 'box',
        parentNode: lampTiltPivot,
        center: [0, 0, L.lampCenterLocalZ + 0.006 * S],
        halfExtents: [L.lampW * 0.56, L.lampH * 0.58, L.lampD * 0.62],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_battery_pack',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0, L.battCenterZ],
        halfExtents: [L.battW * 0.54, L.battH * 0.54, L.battD * 0.60],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
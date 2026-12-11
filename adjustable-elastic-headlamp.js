// Asset: adjustable_elastic_headlamp | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat/headband) | Rig: hinge_mechanism | Pivot: attach-point (locked)

export const meta = {
    id: 'adjustable_elastic_headlamp',
    name: 'Adjustable Elastic Headlamp',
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
    affordances: ['equippable_head', 'tiltable_lamp', 'toggle_light'],
    sceneTags: ['headlamp', 'headband', 'wearable', 'camping', 'outdoor', 'mining', 'expedition', 'lighting'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_amber', options: ['alpine_amber', 'rescue_crimson', 'tactical_olive'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        tiltAngle: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        hasTopStrap: { type: 'boolean', group: 'structure', default: true },
        hasRearBatteryPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine Expedition',
            values: { colorway: 'alpine_amber', fitClearance: 1.0, tiltAngle: 0.2, hasTopStrap: true, hasRearBatteryPack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ultralight Trail',
            values: { colorway: 'tactical_olive', fitClearance: 0.95, tiltAngle: 0.0, hasTopStrap: false, hasRearBatteryPack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Rescue Rig',
            values: { colorway: 'rescue_crimson', fitClearance: 1.15, tiltAngle: 0.4, hasTopStrap: true, hasRearBatteryPack: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Cave Beam',
            values: { colorway: 'alpine_amber', fitClearance: 1.05, tiltAngle: 0.6, hasTopStrap: true, hasRearBatteryPack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Runner Band',
            values: { colorway: 'rescue_crimson', fitClearance: 1.0, tiltAngle: 0.2, hasTopStrap: true, hasRearBatteryPack: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['camping_lantern_prop', 'expedition_backpack', 'miner_safety_helmet', 'tactical_nvg_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_amber', 'rescue_crimson', 'tactical_olive'], 'alpine_amber');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const tiltAngle = clamp(options.tiltAngle, 0.0, 1.0, 0.2);
    const hasTopStrap = options.hasTopStrap !== undefined ? Boolean(options.hasTopStrap) : true;
    const hasRearBatteryPack = options.hasRearBatteryPack !== undefined ? Boolean(options.hasRearBatteryPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, tiltAngle, hasTopStrap, hasRearBatteryPack, nightMode, scale: S });

    const PALETTES = {
        alpine_amber: {
            shell: '#E87A24',
            band: '#3A414A',
            stripe: '#D4A24C',
            polymer: '#2B3038',
            metal: '#B8C4D0',
            mainLed: '#FFF4D6',
            auxLed: '#FF3B4E'
        },
        rescue_crimson: {
            shell: '#C93B4B',
            band: '#2E3947',
            stripe: '#F2B84B',
            polymer: '#262B33',
            metal: '#C4CFD9',
            mainLed: '#F2FAFF',
            auxLed: '#FF3B6B'
        },
        tactical_olive: {
            shell: '#4F6649',
            band: '#363C34',
            stripe: '#C8B07A',
            polymer: '#252924',
            metal: '#8A949E',
            mainLed: '#FFF2CC',
            auxLed: '#FF453A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_amber;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const innerRx = Math.max(0.185, clr.innerRx || 0.19) * S;
    const innerRz = Math.max(0.185, clr.innerRz || 0.19) * S;
    const bandThick = 0.009 * S;
    const bandH = 0.044 * S;
    const bandRx = innerRx + bandThick * 0.5 + 0.004 * S;
    const bandRz = innerRz + bandThick * 0.5 + 0.004 * S;
    const crownClearY = Math.max(0.178, clr.crownClearY || 0.185) * S;

    const L = strictLayout({
        S,
        innerRx,
        innerRz,
        bandThick,
        bandH,
        bandRx,
        bandRz,
        crownY: crownClearY + 0.014 * S,
        browPlateW: 0.118 * S,
        browPlateH: 0.062 * S,
        browPlateD: 0.016 * S,
        browZ: bandRz + 0.007 * S,
        hingeZ: bandRz + 0.028 * S,
        hingeEarHalfX: 0.036 * S,
        lampW: 0.112 * S,
        lampH: 0.062 * S,
        lampD: 0.056 * S,
        lampOffsetY: 0.004 * S,
        lampOffsetZ: 0.032 * S,
        lampFrontZ: 0.064 * S,
        rMainBezel: 0.021 * S,
        rAuxBezel: 0.011 * S,
        rPin: 0.006 * S,
        rCable: 0.0042 * S,
        battW: 0.098 * S,
        battH: 0.058 * S,
        battD: 0.034 * S,
        battZ: -(bandRz + 0.015 * S),
        hasTopStrap: hasTopStrap ? 1 : 0,
        hasRearBatteryPack: hasRearBatteryPack ? 1 : 0
    });

    const matShell = makeMat('mat_housing_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.06, aoMode: 'warm'
    });
    const matBand = makeMat('mat_band_elastic', 'cloth_accent', {
        color: pal.band, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', normalScale: 0.55
    });
    const matStripe = makeMat('mat_band_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.68, metalness: 0.04, microKind: 'rubber', normalScale: 0.35
    });
    const matPolymer = makeMat('mat_dark_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.74, metalness: 0.03, microKind: 'rubber', normalScale: 0.40
    });
    const matMetal = makeMat('mat_metal_bezel', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLens = makeMat('mat_lens_glass', 'glass_clear', {
        color: '#D4F1FF', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.42,
        depthWrite: false, side: THREE.FrontSide
    });
    const matMainLed = makeMat('mat_led_main', 'emissive_core', {
        color: pal.mainLed, roughness: 0.14, metalness: 0.12,
        emissive: pal.mainLed, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.mainLed, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.mainLed, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matAuxLed = makeMat('mat_led_aux', 'emissive_core', {
        color: pal.auxLed, roughness: 0.14, metalness: 0.10,
        emissive: pal.auxLed, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.auxLed, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.auxLed, nightEmissiveIntensity: 1.35
    });

    const matTopDecal = makeCanvasDecal('mat_headlamp_spec_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(26, 30, 36, 0.85)';
        ctx.beginPath();
        ctx.roundRect(14, 18, w - 28, h - 36, 22);
        ctx.fill();
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('800 LM', 36, h * 0.44, 175);

        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('IPX6 TRAIL', 36, h * 0.72, 175);

        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = i < 3 ? '#00E5FF' : '#525964';
            ctx.fillRect(228 + i * 24, h * 0.34, 16, 48);
        }
    }, {
        width: 356, height: 144, roughness: 0.38, metalness: 0.08,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_amber;
        if (matByName.mat_housing_shell) matByName.mat_housing_shell.color.set(p.shell);
        if (matByName.mat_band_elastic) matByName.mat_band_elastic.color.set(p.band);
        if (matByName.mat_band_stripe) matByName.mat_band_stripe.color.set(p.stripe);
        if (matByName.mat_dark_polymer) matByName.mat_dark_polymer.color.set(p.polymer);
        if (matByName.mat_metal_bezel) matByName.mat_metal_bezel.color.set(p.metal);
        if (matByName.mat_led_main) {
            matByName.mat_led_main.color.set(p.mainLed);
            setDayEmissive(matByName.mat_led_main, p.mainLed, 0.22);
            setNightEmissive(matByName.mat_led_main, p.mainLed, 1.55);
        }
        if (matByName.mat_led_aux) {
            matByName.mat_led_aux.color.set(p.auxLed);
            setDayEmissive(matByName.mat_led_aux, p.auxLed, 0.18);
            setNightEmissive(matByName.mat_led_aux, p.auxLed, 1.35);
        }
    });

    const headbandPivot = markNamedPart(mountPivotAtLocal('headband_pivot', animGroup, [0, 0, 0], {
        role: 'wearable_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 5] }
    }));

    const loopPts = [];
    const stripePts = [];
    const segLoop = lodSeg(32, 20);
    for (let i = 0; i < segLoop; i++) {
        const a = (i / segLoop) * Math.PI * 2;
        const sinA = Math.sin(a);
        const cosA = Math.cos(a);
        loopPts.push([sinA * L.bandRx, 0, cosA * L.bandRz]);
        stripePts.push([sinA * (L.bandRx + 0.005 * S), 0, cosA * (L.bandRz + 0.005 * S)]);
    }

    const bandGeo = makeTaperedTube(loopPts, L.bandThick * 0.5, {
        closed: true, tubularSeg: lodSeg(48, 28), radialSeg: 8,
        profile: 'strap', normalHint: [0, 1, 0], aspect: L.bandH / L.bandThick
    });
    headbandPivot.add(markNamedPart(makeMesh('band_elastic_loop', bandGeo, matBand)));

    const stripeGeo = makeTaperedTube(stripePts, 0.0024 * S, {
        closed: true, tubularSeg: lodSeg(48, 28), radialSeg: 6,
        profile: 'strap', normalHint: [0, 1, 0], aspect: (L.bandH * 0.34) / (0.0048 * S)
    });
    headbandPivot.add(makeMesh('band_accent_stripe', stripeGeo, matStripe));

    const browPadGeo = makeCurvedPatch(L.browPlateW * 0.94, L.browPlateH * 0.90, 0.010 * S, 1.85, 0.18, { segX: 12, segY: 6, oval: 0.22 });
    const browPad = makeMesh('brow_cushion_pad', browPadGeo, matPolymer);
    browPad.position.set(0, 0, L.bandRz - 0.001 * S);
    headbandPivot.add(browPad);

    const browPlate = markNamedPart(makeMesh(
        'brow_mount_plate',
        makeRoundedBox(L.browPlateW, L.browPlateH, L.browPlateD, 0.006 * S, 2, 2.45),
        matPolymer
    ));
    browPlate.position.set(0, 0, L.browZ);
    headbandPivot.add(browPlate);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const strapLoop = makeMesh(
            `brow_strap_loop_${side}`,
            makeRoundedBox(0.016 * S, L.bandH + 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.3),
            matPolymer
        );
        strapLoop.position.set(sgn * (L.browPlateW * 0.5 + 0.004 * S), 0, L.bandRz + 0.002 * S);
        strapLoop.rotation.y = sgn * 0.28;
        headbandPivot.add(strapLoop);

        const hingeEar = makeMesh(
            `hinge_ear_${side}`,
            makeRoundedBox(0.014 * S, 0.036 * S, 0.030 * S, 0.004 * S, 2, 2.4),
            matPolymer
        );
        hingeEar.position.set(sgn * L.hingeEarHalfX, 0, L.browZ + 0.014 * S);
        headbandPivot.add(hingeEar);
    }

    const pinLen = (L.hingeEarHalfX + 0.012 * S) * 2;
    const pinGeo = makeLatheProfile([
        [0, -pinLen * 0.5], [L.rPin, -pinLen * 0.5], [L.rPin, pinLen * 0.5], [0, pinLen * 0.5]
    ], lodSeg(14, 10));
    const hingePin = makeMesh('hinge_axle_pin', pinGeo, matMetal);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, 0, L.hingeZ);
    headbandPivot.add(hingePin);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const cap = makeMesh(
            `hinge_cap_${side}`,
            makeRoundedBox(0.007 * S, 0.018 * S, 0.018 * S, 0.003 * S, 2, 2.3),
            matMetal
        );
        cap.position.set(sgn * (L.hingeEarHalfX + 0.010 * S), 0, L.hingeZ);
        headbandPivot.add(cap);
    }

    const sliderPivot = markNamedPart(mountPivotAtLocal('slider_clip_r_pivot', headbandPivot, [-(L.bandRx + 0.004 * S), 0, 0.015 * S], {
        role: 'strap_adjuster', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.035 * S, 0.035 * S] }, defaultOpenRatio: 0.5
    }));
    const sliderFrame = makeMesh(
        'slider_frame_r',
        makeRoundedBox(0.016 * S, L.bandH + 0.016 * S, 0.032 * S, 0.004 * S, 2, 2.35),
        matPolymer
    );
    const sliderBar = makeMesh(
        'slider_pin_r',
        makeRoundedBox(0.006 * S, L.bandH + 0.004 * S, 0.008 * S, 0.002 * S, 2, 2.2),
        matMetal
    );
    sliderBar.position.set(-0.006 * S, 0, 0);
    sliderPivot.add(sliderFrame, sliderBar);

    const cableClipL = makeMesh(
        'cable_clip_l',
        makeRoundedBox(0.018 * S, L.bandH + 0.012 * S, 0.024 * S, 0.004 * S, 2, 2.35),
        matPolymer
    );
    cableClipL.position.set(L.bandRx + 0.004 * S, 0, -0.010 * S);
    headbandPivot.add(cableClipL);

    const lampTiltPivot = markNamedPart(mountPivotAtLocal('lamp_tilt_pivot', headbandPivot, [0, 0, L.hingeZ], {
        role: 'lamp_tilt_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 65] }, defaultOpenRatio: tiltAngle
    }));
    const lampTiltOffset = makeOffsetGroup(lampTiltPivot, 'lamp_tilt_offset', [tiltAngle * 1.02, 0, 0]);

    const lampKnuckle = makeMesh(
        'lamp_hinge_knuckle',
        makeRoundedBox(L.hingeEarHalfX * 1.55, 0.028 * S, 0.024 * S, 0.005 * S, 2, 2.4),
        matPolymer
    );
    lampTiltOffset.add(lampKnuckle);

    const lampBody = markNamedPart(makeMesh(
        'lamp_housing_body',
        makeRoundedBox(L.lampW, L.lampH, L.lampD, 0.014 * S, { segments: 3, smoothness: 2.5, taper: 0.93 }),
        matShell
    ));
    lampBody.position.set(0, L.lampOffsetY, L.lampOffsetZ);
    lampTiltOffset.add(lampBody);

    const frontBay = makeMesh(
        'lamp_recess_bay',
        makeRecessedPanel(L.lampW * 0.86, L.lampH * 0.78, 0.014 * S, 0.008 * S, 0.009 * S, 0.003 * S, { face: '+z' }),
        matPolymer
    );
    frontBay.position.set(0, L.lampOffsetY, L.lampOffsetZ + L.lampD * 0.5 - 0.003 * S);
    lampTiltOffset.add(frontBay);

    const mainX = 0.016 * S;
    const auxX = -0.029 * S;
    const opticZ = L.lampOffsetZ + L.lampD * 0.5 + 0.003 * S;

    const mainBezelGeo = makeLatheProfile([
        [0, 0], [L.rMainBezel * 1.08, 0], [L.rMainBezel * 1.12, 0.006 * S],
        [L.rMainBezel * 1.04, 0.014 * S], [L.rMainBezel * 0.84, 0.014 * S],
        [L.rMainBezel * 0.72, 0.004 * S], [0, 0.004 * S]
    ], lodSeg(22, 14));
    const mainBezel = markNamedPart(makeMesh('lamp_main_bezel', mainBezelGeo, matMetal));
    mainBezel.rotation.x = Math.PI * 0.5;
    mainBezel.position.set(mainX, L.lampOffsetY, opticZ - 0.004 * S);
    lampTiltOffset.add(mainBezel);

    const mainReflectorGeo = makeLatheProfile([
        [0, 0], [L.rMainBezel * 0.42, 0.002 * S], [L.rMainBezel * 0.78, 0.009 * S], [0, 0.009 * S]
    ], lodSeg(18, 12));
    const mainReflector = makeMesh('lamp_main_reflector', mainReflectorGeo, matMetal);
    mainReflector.rotation.x = Math.PI * 0.5;
    mainReflector.position.set(mainX, L.lampOffsetY, opticZ - 0.001 * S);
    lampTiltOffset.add(mainReflector);

    const mainLedGeo = makeLatheProfile([
        [0, 0], [L.rMainBezel * 0.44, 0], [L.rMainBezel * 0.38, 0.005 * S], [0, 0.007 * S]
    ], lodSeg(14, 10));
    const mainLed = markNamedPart(makeMesh('lamp_main_led', mainLedGeo, matMainLed, false));
    mainLed.rotation.x = Math.PI * 0.5;
    mainLed.position.set(mainX, L.lampOffsetY, opticZ + 0.002 * S);
    lampTiltOffset.add(mainLed);

    const mainLensGeo = makeLatheProfile([
        [0, 0], [L.rMainBezel * 0.86, 0], [L.rMainBezel * 0.82, 0.005 * S],
        [L.rMainBezel * 0.48, 0.009 * S], [0, 0.010 * S]
    ], lodSeg(20, 12));
    const mainLens = makeMesh('lamp_main_lens', mainLensGeo, matLens, false);
    mainLens.rotation.x = Math.PI * 0.5;
    mainLens.position.set(mainX, L.lampOffsetY, opticZ + 0.006 * S);
    lampTiltOffset.add(mainLens);

    const auxBezelGeo = makeLatheProfile([
        [0, 0], [L.rAuxBezel * 1.15, 0], [L.rAuxBezel * 1.10, 0.011 * S],
        [L.rAuxBezel * 0.80, 0.011 * S], [0, 0.004 * S]
    ], lodSeg(16, 10));
    const auxBezel = makeMesh('lamp_aux_bezel', auxBezelGeo, matMetal);
    auxBezel.rotation.x = Math.PI * 0.5;
    auxBezel.position.set(auxX, L.lampOffsetY, opticZ - 0.003 * S);
    lampTiltOffset.add(auxBezel);

    const auxLedGeo = makeLatheProfile([
        [0, 0], [L.rAuxBezel * 0.58, 0], [L.rAuxBezel * 0.44, 0.004 * S], [0, 0.006 * S]
    ], lodSeg(12, 8));
    const auxLed = makeMesh('lamp_aux_led', auxLedGeo, matAuxLed, false);
    auxLed.rotation.x = Math.PI * 0.5;
    auxLed.position.set(auxX, L.lampOffsetY, opticZ + 0.002 * S);
    lampTiltOffset.add(auxLed);

    const auxLensGeo = makeLatheProfile([
        [0, 0], [L.rAuxBezel * 0.82, 0], [L.rAuxBezel * 0.54, 0.005 * S], [0, 0.006 * S]
    ], lodSeg(14, 10));
    const auxLens = makeMesh('lamp_aux_lens', auxLensGeo, matLens, false);
    auxLens.rotation.x = Math.PI * 0.5;
    auxLens.position.set(auxX, L.lampOffsetY, opticZ + 0.005 * S);
    lampTiltOffset.add(auxLens);

    const topY = L.lampOffsetY + L.lampH * 0.5;
    const powerBtnBase = makeMesh(
        'lamp_power_btn_base',
        makeRoundedBox(0.028 * S, 0.008 * S, 0.022 * S, 0.003 * S, 2, 2.3),
        matPolymer
    );
    powerBtnBase.position.set(-0.024 * S, topY + 0.002 * S, L.lampOffsetZ + 0.006 * S);
    const powerBtnCap = markNamedPart(makeMesh(
        'lamp_power_btn_cap',
        makeRoundedBox(0.020 * S, 0.009 * S, 0.015 * S, 0.003 * S, 2, 2.4),
        matStripe
    ));
    powerBtnCap.position.set(-0.024 * S, topY + 0.007 * S, L.lampOffsetZ + 0.006 * S);

    const modeBtnCap = makeMesh(
        'lamp_mode_btn_cap',
        makeRoundedBox(0.014 * S, 0.007 * S, 0.012 * S, 0.003 * S, 2, 2.3),
        matPolymer
    );
    modeBtnCap.position.set(-0.044 * S, topY + 0.004 * S, L.lampOffsetZ + 0.006 * S);

    const portFlap = makeMesh(
        'lamp_port_flap',
        makeRoundedBox(0.024 * S, 0.006 * S, 0.014 * S, 0.002 * S, 2, 2.2),
        matPolymer
    );
    portFlap.position.set(0.018 * S, L.lampOffsetY - L.lampH * 0.5 - 0.001 * S, L.lampOffsetZ + 0.004 * S);
    lampTiltOffset.add(powerBtnBase, powerBtnCap, modeBtnCap, portFlap);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        for (let i = 0; i < 3; i++) {
            const fin = makeMesh(
                `lamp_fin_${side}_${i + 1}`,
                makeRoundedBox(0.009 * S, 0.036 * S, 0.006 * S, 0.002 * S, 2, 2.2),
                matMetal
            );
            fin.position.set(sgn * (L.lampW * 0.5 + 0.001 * S), L.lampOffsetY, L.lampOffsetZ - 0.012 * S + i * 0.013 * S);
            lampTiltOffset.add(fin);
        }
    }

    mountSurfaceDecal('lamp_top_decal', lampBody, matTopDecal, [0.046 * S, 0.020 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0.020 * S, 0.004 * S], conformToSurface: 'auto', parent: lampTiltOffset
    });

    if (hasTopStrap) {
        const crownPts = [];
        const crownSeg = 14;
        for (let i = 0; i <= crownSeg; i++) {
            const t = i / crownSeg;
            const ang = t * Math.PI;
            const y = Math.sin(ang) * L.crownY;
            const z = Math.cos(ang) * L.bandRz;
            crownPts.push([0, Math.max(0.008 * S, y), z]);
        }
        const topStrapGeo = makeTaperedTube(crownPts, L.bandThick * 0.45, {
            tubularSeg: lodSeg(24, 14), radialSeg: 8,
            profile: 'strap', normalHint: [1, 0, 0], aspect: (L.bandH * 0.78) / (L.bandThick * 0.9)
        });
        headbandPivot.add(markNamedPart(makeMesh('top_crown_strap', topStrapGeo, matBand)));

        const topStripePts = crownPts.map(([x, y, z]) => [x, y + 0.0048 * S, z * 1.018]);
        const topStripeGeo = makeTaperedTube(topStripePts, 0.002 * S, {
            tubularSeg: lodSeg(24, 14), radialSeg: 6,
            profile: 'strap', normalHint: [1, 0, 0], aspect: (L.bandH * 0.28) / (0.004 * S)
        });
        headbandPivot.add(makeMesh('top_crown_stripe', topStripeGeo, matStripe));

        const frontCrownLoop = makeMesh(
            'top_strap_front_anchor',
            makeRoundedBox(L.bandH * 0.95, 0.014 * S, 0.018 * S, 0.003 * S, 2, 2.3),
            matPolymer
        );
        frontCrownLoop.position.set(0, L.browPlateH * 0.5 + 0.003 * S, L.browZ - 0.004 * S);

        const rearCrownLoop = makeMesh(
            'top_strap_rear_anchor',
            makeRoundedBox(L.bandH * 0.95, 0.018 * S, 0.018 * S, 0.003 * S, 2, 2.3),
            matPolymer
        );
        rearCrownLoop.position.set(0, L.bandH * 0.48, -L.bandRz - 0.003 * S);

        const crownBuckle = makeMesh(
            'crown_adjuster_buckle',
            makeRoundedBox(L.bandH * 0.98, 0.013 * S, 0.028 * S, 0.004 * S, 2, 2.3),
            matPolymer
        );
        crownBuckle.position.set(0, L.crownY - 0.008 * S, -0.052 * S);
        crownBuckle.rotation.x = 0.28;

        const crownBucklePin = makeMesh(
            'crown_adjuster_pin',
            makeRoundedBox(L.bandH * 0.86, 0.006 * S, 0.006 * S, 0.002 * S, 2, 2.2),
            matMetal
        );
        crownBucklePin.position.set(0, L.crownY - 0.002 * S, -0.052 * S);
        crownBucklePin.rotation.x = 0.28;

        headbandPivot.add(frontCrownLoop, rearCrownLoop, crownBuckle, crownBucklePin);
    }

    if (hasRearBatteryPack) {
        const battBody = markNamedPart(makeMesh(
            'rear_battery_housing',
            makeRoundedBox(L.battW, L.battH, L.battD, 0.010 * S, 2, 2.45),
            matPolymer
        ));
        battBody.position.set(0, 0, L.battZ);
        headbandPivot.add(battBody);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const bLoop = makeMesh(
                `rear_strap_loop_${side}`,
                makeRoundedBox(0.014 * S, L.bandH + 0.012 * S, 0.018 * S, 0.004 * S, 2, 2.3),
                matPolymer
            );
            bLoop.position.set(sgn * (L.battW * 0.5 + 0.003 * S), 0, -L.bandRz - 0.004 * S);
            bLoop.rotation.y = -sgn * 0.24;
            headbandPivot.add(bLoop);
        }

        const battLidPivot = markNamedPart(mountPivotAtLocal('battery_lid_pivot', headbandPivot, [0, L.battH * 0.44, L.battZ - L.battD * 0.5], {
            role: 'battery_cover_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: 0
        }));
        const battLidPanel = makeMesh(
            'rear_battery_lid',
            makeRoundedBox(L.battW * 0.88, L.battH * 0.86, 0.010 * S, 0.005 * S, 2, 2.4),
            matShell
        );
        battLidPanel.position.set(0, -L.battH * 0.44, -0.003 * S);

        const rearLedBar = markNamedPart(makeMesh(
            'rear_safety_led_bar',
            makeRoundedBox(L.battW * 0.52, 0.010 * S, 0.007 * S, 0.003 * S, 2, 2.3),
            matAuxLed,
            false
        ));
        rearLedBar.position.set(0, -L.battH * 0.44, -0.008 * S);

        const rearLatch = makeMesh(
            'rear_battery_latch',
            makeRoundedBox(0.020 * S, 0.010 * S, 0.009 * S, 0.003 * S, 2, 2.2),
            matMetal
        );
        rearLatch.position.set(0, -L.battH * 0.84, -0.005 * S);
        battLidPivot.add(battLidPanel, rearLedBar, rearLatch);

        const cablePts = [];
        const cableSeg = 16;
        for (let i = 0; i <= cableSeg; i++) {
            const t = i / cableSeg;
            const ang = 0.24 + t * (Math.PI - 0.48);
            const rOffset = 0.009 * S;
            const waveY = Math.sin(t * Math.PI * 5) * 0.004 * S;
            cablePts.push([
                Math.sin(ang) * (L.bandRx + rOffset),
                waveY,
                Math.cos(ang) * (L.bandRz + rOffset)
            ]);
        }
        const powerCable = markNamedPart(makeMesh(
            'power_cable_left',
            makeTaperedTube(cablePts, L.rCable, lodSeg(28, 16), 8),
            matPolymer
        ));
        headbandPivot.add(powerCable);

        const grommetFront = makeMesh(
            'cable_grommet_front',
            makeRoundedBox(0.014 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.2),
            matMetal
        );
        grommetFront.position.set(cablePts[0][0], cablePts[0][1], cablePts[0][2]);

        const grommetRear = makeMesh(
            'cable_grommet_rear',
            makeRoundedBox(0.014 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.2),
            matMetal
        );
        grommetRear.position.set(cablePts[cablePts.length - 1][0], cablePts[cablePts.length - 1][1], cablePts[cablePts.length - 1][2]);
        headbandPivot.add(grommetFront, grommetRear);

        addCollider({
            name: 'col_battery_pack', type: 'box', parentNode: headbandPivot,
            center: [0, 0, L.battZ], halfExtents: [L.battW * 0.52, L.battH * 0.52, L.battD * 0.58], layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });
    addSocket('vfx_beam_origin', lampTiltOffset, [mainX, L.lampOffsetY, L.lampFrontZ], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_status']
    });

    addCollider({
        name: 'col_headband_ring', type: 'box', parentNode: headbandPivot,
        center: [0, hasTopStrap ? L.crownY * 0.42 : 0, 0],
        halfExtents: [L.bandRx + 0.012 * S, hasTopStrap ? L.crownY * 0.56 : L.bandH * 0.65, L.bandRz + 0.012 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_lamp_pod', type: 'box', parentNode: lampTiltOffset,
        center: [0, L.lampOffsetY, L.lampOffsetZ],
        halfExtents: [L.lampW * 0.55, L.lampH * 0.55, L.lampD * 0.55],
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
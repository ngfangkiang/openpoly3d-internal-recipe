// Asset: headlamp_elastic_strap | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Wearable expedition headlamp with elastic strap, tilting optical housing, flip-up visor & optional rear battery pack.
export const meta = {
    id: 'headlamp_elastic_strap',
    name: 'Headlamp Elastic Strap',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'tiltable_beam', 'flip_diffuser'],
    sceneTags: ['headlamp', 'wearable', 'headband', 'camping', 'mining', 'expedition', 'outdoor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_orange', options: ['alpine_orange', 'tactical_olive', 'arctic_cyan'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.2, step: 0.05 },
        tiltAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        hasTopStrap: { type: 'boolean', group: 'structure', default: true },
        hasBatteryPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine Trail Hero',
            values: { colorway: 'alpine_orange', fitClearance: 1.0, tiltAmount: 0.2, hasTopStrap: true, hasBatteryPack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ultralight Runner',
            values: { colorway: 'arctic_cyan', fitClearance: 0.95, tiltAmount: 0.0, hasTopStrap: false, hasBatteryPack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Expedition Helmet-Fit',
            values: { colorway: 'tactical_olive', fitClearance: 1.15, tiltAmount: 0.4, hasTopStrap: true, hasBatteryPack: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Trail Beam',
            values: { colorway: 'alpine_orange', fitClearance: 1.05, tiltAmount: 0.6, hasTopStrap: true, hasBatteryPack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Tactical',
            values: { colorway: 'tactical_olive', fitClearance: 1.0, tiltAmount: 0.8, hasTopStrap: false, hasBatteryPack: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['explorer_canvas_backpack', 'expedition_hard_hat', 'camping_gas_lantern', 'tactical_nvg_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_orange', 'tactical_olive', 'arctic_cyan'], 'alpine_orange');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.0);
    const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.2);
    const hasTopStrap = options.hasTopStrap !== undefined ? Boolean(options.hasTopStrap) : true;
    const hasBatteryPack = options.hasBatteryPack !== undefined ? Boolean(options.hasBatteryPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, tiltAmount, hasTopStrap, hasBatteryPack, nightMode, scale: S });

    const PALETTES = {
        alpine_orange: {
            housing: '#E36426',
            strap: '#38404A',
            stripe: '#F29F3D',
            metal: '#B8C4D0',
            rubber: '#262B33',
            led: '#FFF4D6',
            redLed: '#FF3B4E',
            labelBg: '#1F242C'
        },
        tactical_olive: {
            housing: '#4F6248',
            strap: '#2F352E',
            stripe: '#B89B5E',
            metal: '#485058',
            rubber: '#222624',
            led: '#F5FAFF',
            redLed: '#FF3545',
            labelBg: '#1C201C'
        },
        arctic_cyan: {
            housing: '#2F8FC9',
            strap: '#303B4A',
            stripe: '#5EE3FF',
            metal: '#C4D0DC',
            rubber: '#232A34',
            led: '#E6F9FF',
            redLed: '#FF4060',
            labelBg: '#18212B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_orange;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('hat', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const bandRx = Math.max(0.19 * S * fitClearance, (clr.innerRx || 0.20 * S) + 0.008 * S);
    const bandRz = Math.max(0.20 * S * fitClearance, (clr.innerRz || 0.21 * S) + 0.008 * S);
    const crownPeakY = Math.max(0.185 * S * fitClearance, (clr.crownClearY || 0.165 * S) + 0.025 * S);
    const lampW = 0.096 * S;
    const lampH = 0.056 * S;
    const lampD = 0.052 * S;
    const lampPivotZ = bandRz + 0.032 * S;
    const lampCenterZ = lampD * 0.5 + 0.008 * S;
    const lampFrontZ = lampCenterZ + lampD * 0.5;

    const L = strictLayout({
        S,
        headH,
        bandRx,
        bandRz,
        crownPeakY,
        rStrap: 0.008 * S,
        rStripe: 0.0028 * S,
        lampW,
        lampH,
        lampD,
        lampPivotY: -0.004 * S,
        lampPivotZ,
        lampCenterY: 0.006 * S,
        lampCenterZ,
        lampFrontZ,
        batW: 0.098 * S,
        batH: 0.054 * S,
        batD: 0.032 * S,
        batCenterZ: -bandRz - 0.012 * S,
        tiltRad: THREE.MathUtils.degToRad(tiltAmount * 48),
        visorOpenRad: THREE.MathUtils.degToRad(nightMode ? -72 : -14)
    });

    const matHousing = makeMat('mat_lamp_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.06, surfaceFinish: 'satin'
    });
    const matStrap = makeMat('mat_elastic_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStripe = makeMat('mat_strap_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matReflector = makeMat('mat_optical_reflector', 'metal_hardware', {
        color: '#DCE6F0', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.95
    });
    const matLens = makeMat('mat_optical_lens', 'glass_clear', {
        color: '#DFF4FF', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matDiffuser = makeMat('mat_diffuser_lens', 'glass_clear', {
        color: '#FFF4E2', roughness: 0.34, metalness: 0.05,
        transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
    });
    const matLedCore = makeMat('mat_led_core', 'emissive_core', {
        color: pal.led, roughness: 0.12, metalness: 0.08,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matRedLed = makeMat('mat_red_led', 'emissive_core', {
        color: pal.redLed, roughness: 0.16, metalness: 0.06,
        emissive: pal.redLed, emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: pal.redLed, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.redLed, nightEmissiveIntensity: 1.25
    });

    const decalSpecMat = makeCanvasDecal('decal_lamp_spec', (ctx, w, h) => {
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('800 LM', w * 0.5, h * 0.42, w * 0.82);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('IPX6  SPOT / FLOOD', w * 0.5, h * 0.76, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.08 });

    const decalReflectiveMat = makeCanvasDecal('decal_strap_reflective', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E8F2FA';
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.22);
        ctx.lineTo(w * 0.38, h * 0.22);
        ctx.lineTo(w * 0.28, h * 0.78);
        ctx.lineTo(w * 0.02, h * 0.78);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.52, h * 0.22);
        ctx.lineTo(w * 0.78, h * 0.22);
        ctx.lineTo(w * 0.68, h * 0.78);
        ctx.lineTo(w * 0.42, h * 0.78);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 128, roughness: 0.22, metalness: 0.35 });

    const decalBatteryMat = makeCanvasDecal('decal_battery_status', (ctx, w, h) => {
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5B6573';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = i < 3 ? '#4ADE80' : '#334155';
            ctx.fillRect(28 + i * 52, 26, 40, 30);
        }
        ctx.fillStyle = '#CBD5E1';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LI-ION 3200mAh', w * 0.5, h * 0.78, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_orange;
        if (matByName.mat_lamp_housing) matByName.mat_lamp_housing.color.set(p.housing);
        if (matByName.mat_elastic_strap) matByName.mat_elastic_strap.color.set(p.strap);
        if (matByName.mat_strap_stripe) matByName.mat_strap_stripe.color.set(p.stripe);
        if (matByName.mat_rubber_trim) matByName.mat_rubber_trim.color.set(p.rubber);
        if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
        if (matByName.mat_led_core) {
            matByName.mat_led_core.color.set(p.led);
            setDayEmissive(matByName.mat_led_core, p.led, 0.28);
            setNightEmissive(matByName.mat_led_core, p.led, 1.65);
        }
        if (matByName.mat_red_led) {
            matByName.mat_red_led.color.set(p.redLed);
            setDayEmissive(matByName.mat_red_led, p.redLed, 0.12);
            setNightEmissive(matByName.mat_red_led, p.redLed, 1.25);
        }
    });

    // 1. Primary Elastic Headband Loop + Twin Accent Stripes
    const loopSegs = 40;
    const bandPts = [];
    const stripeTopPts = [];
    const stripeBotPts = [];
    for (let i = 0; i < loopSegs; i++) {
        const ang = (i / loopSegs) * Math.PI * 2;
        const sn = Math.sin(ang);
        const cs = Math.cos(ang);
        const px = L.bandRx * sn;
        const pz = L.bandRz * cs;
        bandPts.push([px, 0, pz]);
        const sx = (L.bandRx + 0.0026 * S) * sn;
        const sz = (L.bandRz + 0.0026 * S) * cs;
        stripeTopPts.push([sx, 0.0135 * S, sz]);
        stripeBotPts.push([sx, -0.0135 * S, sz]);
    }

    const headbandMesh = markNamedPart(makeMesh(
        'headband_main',
        makeTaperedTube(bandPts, L.rStrap, {
            closed: true, profile: 'strap', aspect: 2.6, normalHint: [0, 1, 0], tubularSeg: 48, radialSeg: 10
        }),
        matStrap
    ));
    const stripeTopMesh = makeMesh(
        'headband_stripe_top',
        makeTaperedTube(stripeTopPts, L.rStripe, {
            closed: true, profile: 'strap', aspect: 1.4, normalHint: [0, 1, 0], tubularSeg: 44, radialSeg: 8
        }),
        matStripe
    );
    const stripeBotMesh = makeMesh(
        'headband_stripe_bot',
        makeTaperedTube(stripeBotPts, L.rStripe, {
            closed: true, profile: 'strap', aspect: 1.4, normalHint: [0, 1, 0], tubularSeg: 44, radialSeg: 8
        }),
        matStripe
    );
    animGroup.add(headbandMesh, stripeTopMesh, stripeBotMesh);

    // 2. Optional Over-Head Crown Stabilizer Strap
    if (hasTopStrap) {
        const crownPts = [];
        const crownSegs = 20;
        for (let i = 0; i <= crownSegs; i++) {
            const u = i / crownSegs;
            const theta = (u - 0.5) * Math.PI;
            const z = L.bandRz * Math.sin(-theta);
            const y = L.crownPeakY * Math.cos(theta);
            crownPts.push([0, Math.max(0.004 * S, y), z]);
        }
        const topStrapMesh = markNamedPart(makeMesh(
            'crown_stabilizer_strap',
            makeTaperedTube(crownPts, 0.0068 * S, {
                closed: false, profile: 'strap', aspect: 2.5, normalHint: [1, 0, 0], tubularSeg: 28, radialSeg: 8
            }),
            matStrap
        ));
        const topBuckle = makeMesh('top_strap_buckle', makeRoundedBox(0.044 * S, 0.016 * S, 0.028 * S, 0.004 * S, 2, 2.3), matRubber);
        topBuckle.position.set(0, L.crownPeakY * 0.78, -L.bandRz * 0.62);
        topBuckle.rotation.x = 0.68;
        const topFrontLoop = makeMesh('top_strap_front_loop', makeRoundedBox(0.042 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.3), matRubber);
        topFrontLoop.position.set(0, 0.024 * S, L.bandRz + 0.006 * S);
        animGroup.add(topStrapMesh, topBuckle, topFrontLoop);
    }

    // 3. Forehead Cushion Pad, Mounting Cradle & Ratchet Hinge Ears
    const foreheadPad = markNamedPart(makeMesh(
        'forehead_pad',
        makeRoundedBox(0.116 * S, 0.056 * S, 0.018 * S, 0.007 * S, 2, 2.4),
        matRubber
    ));
    foreheadPad.position.set(0, 0, L.bandRz + 0.003 * S);

    const mountCradle = markNamedPart(makeMesh(
        'lamp_mount_cradle',
        makeRoundedBox(0.092 * S, 0.048 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matHousing
    ));
    mountCradle.position.set(0, 0, L.bandRz + 0.014 * S);

    const hingeEarL = makeMesh('hinge_ear_l', makeRoundedBox(0.012 * S, 0.026 * S, 0.028 * S, 0.004 * S, 2, 2.3), matRubber);
    hingeEarL.position.set(0.030 * S, L.lampPivotY, L.bandRz + 0.026 * S);
    const hingeEarR = makeMesh('hinge_ear_r', makeRoundedBox(0.012 * S, 0.026 * S, 0.028 * S, 0.004 * S, 2, 2.3), matRubber);
    hingeEarR.position.set(-0.030 * S, L.lampPivotY, L.bandRz + 0.026 * S);

    const pinGeo = makeLatheProfile([
        [0, -0.040 * S], [0.0055 * S, -0.040 * S], [0.0055 * S, 0.040 * S], [0, 0.040 * S]
    ], 12);
    const hingeAxlePin = makeMesh('hinge_axle_pin', pinGeo, matMetal);
    hingeAxlePin.rotation.z = -Math.PI * 0.5;
    hingeAxlePin.position.set(0, L.lampPivotY, L.lampPivotZ);

    animGroup.add(foreheadPad, mountCradle, hingeEarL, hingeEarR, hingeAxlePin);

    // 4. Side Tri-Glide Buckles & Left Reflective Grip Patch
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const buckle = markNamedPart(makeMesh(
            `strap_buckle_${tag}`,
            makeRoundedBox(0.016 * S, 0.052 * S, 0.034 * S, 0.004 * S, 2, 2.3),
            matRubber
        ));
        buckle.position.set(sgn * (L.bandRx + 0.002 * S), 0, 0.065 * S);
        buckle.rotation.y = sgn * -0.28;
        const bar = makeMesh(`strap_buckle_bar_${tag}`, makeRoundedBox(0.019 * S, 0.044 * S, 0.008 * S, 0.002 * S, 2, 2.2), matMetal);
        bar.position.set(sgn * (L.bandRx + 0.003 * S), 0, 0.065 * S);
        bar.rotation.y = sgn * -0.28;
        animGroup.add(buckle, bar);
    }

    const gripTabL = markNamedPart(makeMesh(
        'strap_grip_tab_l',
        makeRoundedBox(0.014 * S, 0.044 * S, 0.064 * S, 0.004 * S, 2, 2.3),
        matRubber
    ));
    gripTabL.position.set(L.bandRx + 0.003 * S, 0, -0.045 * S);
    gripTabL.rotation.y = 0.22;
    animGroup.add(gripTabL);
    mountSurfaceDecal('decal_strap_reflective_l', gripTabL, decalReflectiveMat, [0.048 * S, 0.026 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Rear Counterweight Battery Pack + Side Cable OR Ultralight Tension Clip
    if (hasBatteryPack) {
        const batBody = markNamedPart(makeMesh(
            'battery_pack_body',
            makeRoundedBox(L.batW, L.batH, L.batD, 0.010 * S, 2, 2.4),
            matHousing
        ));
        batBody.position.set(0, 0, L.batCenterZ);

        const batBumperL = makeMesh('battery_bumper_l', makeRoundedBox(0.016 * S, L.batH * 1.04, L.batD * 1.04, 0.006 * S, 2, 2.3), matRubber);
        batBumperL.position.set(L.batW * 0.45, 0, L.batCenterZ);
        const batBumperR = makeMesh('battery_bumper_r', makeRoundedBox(0.016 * S, L.batH * 1.04, L.batD * 1.04, 0.006 * S, 2, 2.3), matRubber);
        batBumperR.position.set(-L.batW * 0.45, 0, L.batCenterZ);

        const rearLedBar = markNamedPart(makeMesh(
            'rear_safety_led',
            makeRoundedBox(0.056 * S, 0.010 * S, 0.008 * S, 0.003 * S, 2, 2.3),
            matRedLed,
            false
        ));
        rearLedBar.position.set(0, 0.014 * S, L.batCenterZ - L.batD * 0.5 - 0.002 * S);

        const usbCover = makeMesh('usb_port_cover', makeRoundedBox(0.024 * S, 0.008 * S, 0.014 * S, 0.003 * S, 2, 2.2), matRubber);
        usbCover.position.set(0, -L.batH * 0.5 - 0.002 * S, L.batCenterZ);

        const cablePts = [];
        const cableSegs = 16;
        for (let i = 0; i <= cableSegs; i++) {
            const u = i / cableSegs;
            const ang = Math.PI + u * Math.PI * 0.94;
            const cx = (L.bandRx + 0.010 * S) * Math.sin(ang);
            const cz = (L.bandRz + 0.008 * S) * Math.cos(ang);
            const cy = -0.012 * S + Math.sin(u * Math.PI) * 0.005 * S;
            cablePts.push([cx, cy, cz]);
        }
        const powerCable = markNamedPart(makeMesh(
            'side_power_cable',
            makeTaperedTube(cablePts, 0.0042 * S, { closed: false, profile: 'round', tubularSeg: 28, radialSeg: 8 }),
            matRubber
        ));
        const cableClipR = makeMesh('cable_clip_r', makeRoundedBox(0.014 * S, 0.036 * S, 0.020 * S, 0.004 * S, 2, 2.2), matMetal);
        cableClipR.position.set(-L.bandRx - 0.006 * S, -0.005 * S, -0.035 * S);
        cableClipR.rotation.y = -0.18;

        animGroup.add(batBody, batBumperL, batBumperR, rearLedBar, usbCover, powerCable, cableClipR);
        mountSurfaceDecal('decal_battery_status_rear', batBody, decalBatteryMat, [0.062 * S, 0.026 * S], {
            face: '-z', offsetUV: [0, -0.008 * S], surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        addCollider({
            name: 'col_battery_pack', type: 'box', parentNode: animGroup,
            center: [0, 0, L.batCenterZ],
            halfExtents: [L.batW * 0.54, L.batH * 0.54, L.batD * 0.56],
            layer: 'equipment'
        });
    } else {
        const rearClip = markNamedPart(makeMesh(
            'rear_tension_clip',
            makeRoundedBox(0.056 * S, 0.048 * S, 0.018 * S, 0.006 * S, 2, 2.4),
            matRubber
        ));
        rearClip.position.set(0, 0, -L.bandRz - 0.004 * S);
        const rearClipBar = makeMesh('rear_tension_bar', makeRoundedBox(0.038 * S, 0.036 * S, 0.022 * S, 0.004 * S, 2, 2.2), matMetal);
        rearClipBar.position.set(0, 0, -L.bandRz - 0.005 * S);
        animGroup.add(rearClip, rearClipBar);
    }

    // 6. Articulated Tilting Headlamp Housing (Zeroed Rest Pose Pivot + Offset Sink)
    const lampTiltPivot = markNamedPart(mountPivotAtLocal('lamp_tilt_pivot', animGroup, [0, L.lampPivotY, L.lampPivotZ], {
        role: 'lamp_tilt',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-20, 65] },
        defaultOpenRatio: tiltAmount
    }));
    const lampTiltOffset = makeOffsetGroup(lampTiltPivot, 'lamp_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const hingeKnuckle = makeMesh('lamp_hinge_knuckle', makeRoundedBox(0.044 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.4), matRubber);
    const lampBody = markNamedPart(makeMesh(
        'lamp_housing_body',
        makeRoundedBox(L.lampW, L.lampH, L.lampD, 0.012 * S, 2, 2.4, 1.06),
        matHousing
    ));
    lampBody.position.set(0, L.lampCenterY, L.lampCenterZ);

    lampTiltOffset.add(hingeKnuckle, lampBody);

    // Heatsink cooling fins across top of housing
    for (let f = 0; f < 3; f++) {
        const finZ = L.lampCenterZ - 0.010 * S + f * 0.011 * S;
        const fin = makeMesh(
            `lamp_heatsink_fin_${f + 1}`,
            makeRoundedBox(L.lampW * 0.62, 0.007 * S, 0.005 * S, 0.002 * S, 2, 2.2),
            matMetal
        );
        fin.position.set(0.008 * S, L.lampCenterY + L.lampH * 0.5 + 0.002 * S, finZ);
        lampTiltOffset.add(fin);
    }

    // Top tactile power button & side rotary dimmer dial
    const powerBtn = markNamedPart(makeMesh(
        'power_button_pad',
        makeRoundedBox(0.022 * S, 0.010 * S, 0.018 * S, 0.004 * S, 2, 2.3),
        matRubber
    ));
    powerBtn.position.set(-0.028 * S, L.lampCenterY + L.lampH * 0.5 + 0.003 * S, L.lampCenterZ + 0.004 * S);

    const dialGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.014 * S, 0.004 * S], [0.014 * S, 0.014 * S], [0.011 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const dimmerDial = markNamedPart(makeMesh('dimmer_dial_knob', dialGeo, matMetal));
    dimmerDial.rotation.z = -Math.PI * 0.5;
    dimmerDial.position.set(L.lampW * 0.5 - 0.002 * S, L.lampCenterY, L.lampCenterZ + 0.002 * S);
    lampTiltOffset.add(powerBtn, dimmerDial);

    // Recessed front optical faceplate
    const bezelRecess = markNamedPart(makeMesh(
        'lamp_bezel_recess',
        makeRecessedPanel(L.lampW * 0.88, L.lampH * 0.80, 0.016 * S, 0.008 * S, 0.010 * S, 0.003 * S, { face: '+z' }),
        matRubber
    ));
    bezelRecess.position.set(0, L.lampCenterY, L.lampFrontZ + 0.004 * S);
    lampTiltOffset.add(bezelRecess);

    // Main parabolic reflector, energy core LED, and convex clear lens
    const reflectorGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0.001 * S], [0.014 * S, 0.006 * S], [0.018 * S, 0.012 * S],
        [0.019 * S, 0.012 * S], [0.019 * S, 0], [0, 0]
    ], 20);
    const reflectorDish = markNamedPart(makeMesh('lamp_reflector_dish', reflectorGeo, matReflector));
    reflectorDish.rotation.x = Math.PI * 0.5;
    reflectorDish.position.set(0.014 * S, L.lampCenterY, L.lampFrontZ + 0.001 * S);
    lampTiltOffset.add(reflectorDish);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampTiltOffset, [0.014 * S, L.lampCenterY, L.lampFrontZ + 0.006 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const mainLedGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.0075 * S, 0.0035 * S], [0.004 * S, 0.0055 * S], [0, 0.006 * S]
    ], 14);
    const mainLedMesh = makeMesh('led_main_core', mainLedGeo, matLedCore, false);
    mainLedMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(mainLedMesh);

    const lensGeo = makeLatheProfile([
        [0, 0], [0.0185 * S, 0], [0.0185 * S, 0.0025 * S], [0.014 * S, 0.0055 * S], [0.007 * S, 0.0072 * S], [0, 0.0078 * S]
    ], 20);
    const opticalLens = markNamedPart(makeMesh('lamp_optical_lens', lensGeo, matLens, false));
    opticalLens.rotation.x = Math.PI * 0.5;
    opticalLens.position.set(0.014 * S, L.lampCenterY, L.lampFrontZ + 0.010 * S);
    lampTiltOffset.add(opticalLens);

    // Asymmetric secondary red/night-vision auxiliary LED on right (-X)
    const auxBezelGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, 0.008 * S], [0.007 * S, 0.008 * S], [0.007 * S, 0.002 * S], [0, 0.002 * S]
    ], 14);
    const auxBezel = makeMesh('aux_led_bezel', auxBezelGeo, matMetal);
    auxBezel.rotation.x = Math.PI * 0.5;
    auxBezel.position.set(-0.025 * S, L.lampCenterY + 0.002 * S, L.lampFrontZ + 0.004 * S);
    const auxLedGeo = makeLatheProfile([
        [0, 0], [0.0062 * S, 0], [0.0055 * S, 0.003 * S], [0, 0.0045 * S]
    ], 12);
    const auxLed = makeMesh('aux_led_core', auxLedGeo, matRedLed, false);
    auxLed.rotation.x = Math.PI * 0.5;
    auxLed.position.set(-0.025 * S, L.lampCenterY + 0.002 * S, L.lampFrontZ + 0.008 * S);
    lampTiltOffset.add(auxBezel, auxLed);

    // 7. Hinged Flip-Up Diffuser / Glare Visor (`lid_pivot` on upper lamp rim, -X opens upward)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', lampTiltOffset, [0, L.lampCenterY + L.lampH * 0.42, L.lampFrontZ + 0.008 * S], {
        role: 'diffuser_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: nightMode ? 0.76 : 0.15
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [L.visorOpenRad, 0, 0] });
    const visorFrame = markNamedPart(makeMesh(
        'diffuser_visor_frame',
        makeRoundedBox(L.lampW * 0.84, 0.008 * S, 0.032 * S, 0.003 * S, 2, 2.3),
        matHousing
    ));
    visorFrame.position.set(0, 0.002 * S, 0.015 * S);
    const visorLens = makeMesh(
        'diffuser_visor_lens',
        makeRoundedBox(L.lampW * 0.70, 0.004 * S, 0.022 * S, 0.0015 * S, 2, 2.2),
        matDiffuser,
        false
    );
    visorLens.position.set(0, -0.001 * S, 0.016 * S);
    lidOffset.add(visorFrame, visorLens);

    // Spec decal on top of lamp housing
    mountSurfaceDecal('decal_lamp_spec_top', lampBody, decalSpecMat, [0.056 * S, 0.024 * S], {
        face: '+y', offsetUV: [0, 0.012 * S], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 8. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'hat', hairOcclusion: 'none' });
    addSocket('beam_fx', lampTiltOffset, [0.014 * S, L.lampCenterY, L.lampFrontZ + 0.018 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_status']
    });

    addCollider({
        name: 'col_headband', type: 'box', parentNode: animGroup,
        center: [0, hasTopStrap ? L.crownPeakY * 0.45 : 0, 0],
        halfExtents: [L.bandRx + 0.015 * S, hasTopStrap ? L.crownPeakY * 0.55 + 0.02 * S : 0.032 * S, L.bandRz + 0.02 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_lamp_housing', type: 'box', parentNode: lampTiltPivot,
        center: [0, L.lampCenterY, L.lampCenterZ],
        halfExtents: [L.lampW * 0.56, L.lampH * 0.56, L.lampD * 0.62],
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
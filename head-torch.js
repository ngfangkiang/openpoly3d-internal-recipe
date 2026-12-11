// Asset: head_torch | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Host-envelope-aware wearable expedition head torch with elastic headband, optional crown strap & rear battery pack,
// tilting dual-optic spotlight housing (lamp_tilt_pivot), flip-up frosted diffuser cover (lid_pivot), and localized LED emissive core.

export const meta = {
    id: 'head_torch',
    name: 'Head Torch',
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
    affordances: ['equippable_head', 'tiltable_lamp', 'flip_diffuser', 'night_beam'],
    sceneTags: ['head_torch', 'headlamp', 'wearable', 'camping', 'mining', 'expedition', 'lighting'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'expedition_amber', options: ['expedition_amber', 'alpine_cobalt', 'tactical_olive'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        hasTopStrap: { type: 'boolean', group: 'structure', default: true },
        hasBatteryPack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Expedition Amber',
            values: { colorway: 'expedition_amber', fitClearance: 1.0, hasTopStrap: true, hasBatteryPack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ultralight Trail',
            values: { colorway: 'alpine_cobalt', fitClearance: 0.9, hasTopStrap: false, hasBatteryPack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Cave Rig',
            values: { colorway: 'expedition_amber', fitClearance: 1.15, hasTopStrap: true, hasBatteryPack: true, openAmount: 0.2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Search Active',
            values: { colorway: 'tactical_olive', fitClearance: 1.05, hasTopStrap: true, hasBatteryPack: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Alpine Open Diffuser',
            values: { colorway: 'alpine_cobalt', fitClearance: 1.0, hasTopStrap: false, hasBatteryPack: true, openAmount: 0.8, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['explorer_backpack', 'mining_hard_hat', 'camping_lantern', 'tactical_nvg_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['expedition_amber', 'alpine_cobalt', 'tactical_olive'], 'expedition_amber');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const hasTopStrap = options.hasTopStrap !== undefined ? Boolean(options.hasTopStrap) : true;
    const hasBatteryPack = options.hasBatteryPack !== undefined ? Boolean(options.hasBatteryPack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hasTopStrap, hasBatteryPack, openAmount, nightMode, scale: S });

    const PALETTES = {
        expedition_amber: {
            body: '#E07A22',
            strap: '#2E343E',
            stripe: '#F2B84B',
            rubber: '#232830',
            metal: '#B8C4D0',
            accentMetal: '#D4A24C',
            beam: '#FFF2CC',
            diffuser: '#FFBE55',
            safety: '#FF3B4E'
        },
        alpine_cobalt: {
            body: '#2F6FD6',
            strap: '#273142',
            stripe: '#62D0FF',
            rubber: '#1F2630',
            metal: '#C4D0DC',
            accentMetal: '#9BA9B8',
            beam: '#E8F9FF',
            diffuser: '#8FD3F4',
            safety: '#FF3B5C'
        },
        tactical_olive: {
            body: '#4A5D3E',
            strap: '#353A32',
            stripe: '#98A869',
            rubber: '#222620',
            metal: '#48505A',
            accentMetal: '#C99A49',
            beam: '#FFF4D6',
            diffuser: '#FF8A4C',
            safety: '#FF3344'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.expedition_amber;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const innerRxBase = clr.innerRx || 0.215;
    const innerRzBase = clr.innerRz || 0.225;
    const crownClearBase = clr.crownClearY || 0.145;
    const bandHalfThickBase = 0.0075;
    const bandRxBase = innerRxBase + bandHalfThickBase + 0.005;
    const bandRzBase = innerRzBase + bandHalfThickBase + 0.005;
    const cradleDBase = 0.024;
    const cradleCenterZBase = bandRzBase + cradleDBase * 0.36;
    const hingeZBase = cradleCenterZBase + cradleDBase * 0.5 + 0.011;
    const lampDBase = 0.068;
    const lampCenterZBase = lampDBase * 0.5 + 0.008;

    const L = strictLayout({
        S,
        innerRx: innerRxBase * S,
        innerRz: innerRzBase * S,
        crownClearY: crownClearBase * S,
        bandHalfThick: bandHalfThickBase * S,
        bandRx: bandRxBase * S,
        bandRz: bandRzBase * S,
        bandH: 0.044 * S,
        cradleW: 0.138 * S,
        cradleH: 0.068 * S,
        cradleD: cradleDBase * S,
        cradleCenterZ: cradleCenterZBase * S,
        hingeZ: hingeZBase * S,
        lampW: 0.132 * S,
        lampH: 0.072 * S,
        lampD: lampDBase * S,
        lampCenterZ: lampCenterZBase * S,
        lampFrontZ: (lampCenterZBase + lampDBase * 0.5) * S,
        mainOpticX: -0.018 * S,
        rMainBezel: 0.027 * S,
        auxOpticX: 0.038 * S,
        rAuxBezel: 0.014 * S,
        rDial: 0.014 * S,
        rCore: 0.011 * S,
        batW: 0.118 * S,
        batH: 0.062 * S,
        batD: 0.038 * S,
        batCenterZ: -(bandRzBase + 0.017) * S
    });

    const matBody = makeMat('mat_torch_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.06, aoBottom: 0.84, aoTop: 1.05
    });
    const matStrap = makeMat('mat_torch_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStripe = makeMat('mat_torch_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.54, metalness: 0.08
    });
    const matRubber = makeMat('mat_torch_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.03, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_torch_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccentMetal = makeMat('mat_torch_accent_metal', 'metal_hardware', {
        color: pal.accentMetal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matReflector = makeMat('mat_torch_reflector', 'metal_hardware', {
        color: '#DCE6F0', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94
    });
    const matLens = makeMat('mat_torch_lens', 'glass_clear', {
        color: '#E8F6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matDiffuser = makeMat('mat_torch_diffuser', 'glass_clear', {
        color: pal.diffuser, roughness: 0.34, metalness: 0.06,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matLedCore = makeMat('mat_torch_led_core', 'emissive_core', {
        color: pal.beam, roughness: 0.12, metalness: 0.10,
        emissive: pal.beam, emissiveIntensity: nightMode ? 1.8 : 0.25,
        dayEmissive: pal.beam, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.beam, nightEmissiveIntensity: 1.8, nightUseAccent: true
    });
    const matSafetyLed = makeMat('mat_torch_safety_led', 'emissive_core', {
        color: pal.safety, roughness: 0.14, metalness: 0.08,
        emissive: pal.safety, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: pal.safety, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.safety, nightEmissiveIntensity: 1.35
    });

    const matTopDecal = makeCanvasDecal('mat_torch_top_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F5F8FC';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('850 LM', 28, h * 0.38, w * 0.56);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('IP68 PRO', 28, h * 0.72, w * 0.54);
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = i < 3 ? '#4ADE80' : '#475569';
            ctx.fillRect(w - 92 + i * 18, h * 0.30, 12, h * 0.40);
        }
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.expedition_amber;
        if (matByName.mat_torch_body) matByName.mat_torch_body.color.set(p.body);
        if (matByName.mat_torch_strap) matByName.mat_torch_strap.color.set(p.strap);
        if (matByName.mat_torch_stripe) matByName.mat_torch_stripe.color.set(p.stripe);
        if (matByName.mat_torch_rubber) matByName.mat_torch_rubber.color.set(p.rubber);
        if (matByName.mat_torch_metal) matByName.mat_torch_metal.color.set(p.metal);
        if (matByName.mat_torch_accent_metal) matByName.mat_torch_accent_metal.color.set(p.accentMetal);
        if (matByName.mat_torch_diffuser) matByName.mat_torch_diffuser.color.set(p.diffuser);
        if (matByName.mat_torch_led_core) {
            matByName.mat_torch_led_core.color.set(p.beam);
            setDayEmissive(matByName.mat_torch_led_core, p.beam, 0.25);
            setNightEmissive(matByName.mat_torch_led_core, p.beam, 1.8);
        }
        if (matByName.mat_torch_safety_led) {
            matByName.mat_torch_safety_led.color.set(p.safety);
            setDayEmissive(matByName.mat_torch_safety_led, p.safety, 0.14);
            setNightEmissive(matByName.mat_torch_safety_led, p.safety, 1.35);
        }
    });

    // 1. Primary Massing: Main Elastic Headband & Reflective Side Stripes
    const bandPts = [];
    const bandCount = 32;
    for (let i = 0; i < bandCount; i++) {
        const a = (i / bandCount) * Math.PI * 2;
        bandPts.push([Math.sin(a) * L.bandRx, 0, Math.cos(a) * L.bandRz]);
    }
    const headbandMesh = markNamedPart(makeMesh(
        'headband_main',
        makeTaperedTube(bandPts, L.bandHalfThick, 40, 10, {
            profile: 'strap', aspect: 2.9, closed: true, normalHint: [0, 1, 0]
        }),
        matStrap
    ));
    animGroup.add(headbandMesh);

    for (const [sideIdx, sgn] of [1, -1].entries()) {
        const tag = sideIdx === 0 ? 'l' : 'r';
        const stripePts = [];
        for (let i = 0; i <= 10; i++) {
            const a = sgn * (0.48 + (i / 10) * 1.95);
            stripePts.push([
                Math.sin(a) * (L.bandRx + L.bandHalfThick + 0.002 * S),
                0,
                Math.cos(a) * (L.bandRz + L.bandHalfThick + 0.002 * S)
            ]);
        }
        animGroup.add(makeMesh(
            `headband_stripe_${tag}`,
            makeTaperedTube(stripePts, 0.0036 * S, 16, 6, {
                profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0]
            }),
            matStripe
        ));

        // Side Tension Buckles
        const angBuckle = sgn * 1.35;
        const bx = Math.sin(angBuckle) * (L.bandRx + 0.005 * S);
        const bz = Math.cos(angBuckle) * (L.bandRz + 0.005 * S);
        const buckle = markNamedPart(makeMesh(
            `strap_buckle_${tag}`,
            makeRoundedBox(0.016 * S, L.bandH + 0.014 * S, 0.036 * S, 0.004 * S, 2, 2.4),
            matRubber
        ));
        buckle.position.set(bx, 0, bz);
        buckle.rotation.y = angBuckle - sgn * Math.PI * 0.5;
        animGroup.add(buckle);

        const buckleBar = makeMesh(
            `strap_buckle_bar_${tag}`,
            makeRoundedBox(0.008 * S, L.bandH + 0.004 * S, 0.010 * S, 0.0025 * S, 2, 2.3),
            matAccentMetal
        );
        buckleBar.position.set(
            Math.sin(angBuckle) * (L.bandRx + 0.013 * S),
            0,
            Math.cos(angBuckle) * (L.bandRz + 0.013 * S)
        );
        buckleBar.rotation.y = angBuckle - sgn * Math.PI * 0.5;
        animGroup.add(buckleBar);
    }

    // Forehead Cushion & Mounting Cradle
    const foreheadPad = makeMesh(
        'forehead_cushion_pad',
        makeCurvedPatch(L.cradleW * 1.06, L.cradleH * 0.94, 0.012 * S, 1.8 / S, 0.25 / S, { segX: 12, segY: 6, oval: 0.25 }),
        matRubber
    );
    foreheadPad.position.set(0, 0, L.innerRz + 0.009 * S);
    animGroup.add(foreheadPad);

    const cradlePlate = markNamedPart(makeMesh(
        'forehead_cradle_plate',
        makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.009 * S, 2, 2.5),
        matRubber
    ));
    cradlePlate.position.set(0, 0, L.cradleCenterZ);
    animGroup.add(cradlePlate);

    for (const [earIdx, sgn] of [1, -1].entries()) {
        const tag = earIdx === 0 ? 'l' : 'r';
        const ear = makeMesh(
            `cradle_hinge_ear_${tag}`,
            makeRoundedBox(0.016 * S, 0.036 * S, 0.032 * S, 0.005 * S, 2, 2.4),
            matMetal
        );
        ear.position.set(sgn * 0.044 * S, 0, L.hingeZ - 0.006 * S);
        animGroup.add(ear);
    }

    const hingeAxleGeo = makeLatheProfile([
        [0, -0.056 * S],
        [0.0075 * S, -0.056 * S],
        [0.0075 * S, 0.056 * S],
        [0, 0.056 * S]
    ], 12);
    const hingeAxle = makeMesh('cradle_hinge_axle', hingeAxleGeo, matAccentMetal);
    hingeAxle.rotation.z = Math.PI * 0.5;
    hingeAxle.position.set(0, 0, L.hingeZ);
    animGroup.add(hingeAxle);

    // Optional Over-the-Crown Top Strap (Structure Knob 1)
    if (hasTopStrap) {
        const topPts = [];
        const topSteps = 18;
        const topPeakY = L.crownClearY + 0.032 * S;
        for (let i = 0; i <= topSteps; i++) {
            const t = i / topSteps;
            const ang = (t - 0.5) * Math.PI;
            const z = Math.sin(ang) * (L.bandRz + 0.003 * S);
            const y = Math.cos(ang) * topPeakY;
            topPts.push([0, Math.max(0.006 * S, y), z]);
        }
        const topStrap = markNamedPart(makeMesh(
            'top_crown_strap',
            makeTaperedTube(topPts, 0.0065 * S, 24, 8, {
                profile: 'strap', aspect: 2.5, normalHint: [1, 0, 0]
            }),
            matStrap
        ));
        animGroup.add(topStrap);

        const topBuckle = markNamedPart(makeMesh(
            'top_crown_buckle',
            makeRoundedBox(0.044 * S, 0.014 * S, 0.034 * S, 0.004 * S, 2, 2.4),
            matRubber
        ));
        topBuckle.position.set(0, topPeakY + 0.002 * S, 0.018 * S);
        animGroup.add(topBuckle);

        for (const [aIdx, zSign] of [1, -1].entries()) {
            const anchorTag = aIdx === 0 ? 'front' : 'rear';
            const anchorLoop = makeMesh(
                `top_strap_anchor_${anchorTag}`,
                makeRoundedBox(0.042 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.3),
                matMetal
            );
            anchorLoop.position.set(0, L.bandH * 0.45, zSign * (L.bandRz + 0.006 * S));
            animGroup.add(anchorLoop);
        }
    }

    // Optional Rear Battery Pack & Side Coiled Power Cable (Structure Knob 2)
    if (hasBatteryPack) {
        const batBody = markNamedPart(makeMesh(
            'rear_battery_pack',
            makeRoundedBox(L.batW, L.batH, L.batD, 0.011 * S, 2, 2.5),
            matBody
        ));
        batBody.position.set(0, 0, L.batCenterZ);
        animGroup.add(batBody);

        const batTrim = makeMesh(
            'rear_battery_trim',
            makeRoundedBox(L.batW * 0.88, L.batH * 0.78, 0.010 * S, 0.004 * S, 2, 2.4),
            matRubber
        );
        batTrim.position.set(0, 0, L.batCenterZ - L.batD * 0.5 - 0.002 * S);
        animGroup.add(batTrim);

        const rearSafetyLed = markNamedPart(makeMesh(
            'rear_safety_strobe_led',
            makeRoundedBox(L.batW * 0.54, 0.012 * S, 0.008 * S, 0.0035 * S, 2, 2.3),
            matSafetyLed,
            false
        ));
        rearSafetyLed.position.set(0, 0.006 * S, L.batCenterZ - L.batD * 0.5 - 0.008 * S);
        animGroup.add(rearSafetyLed);

        const batLatch = makeMesh(
            'rear_battery_latch',
            makeRoundedBox(0.032 * S, 0.012 * S, 0.018 * S, 0.003 * S, 2, 2.3),
            matAccentMetal
        );
        batLatch.position.set(0, L.batH * 0.5 + 0.003 * S, L.batCenterZ - 0.004 * S);
        animGroup.add(batLatch);

        // Asymmetric USB-C Charge Port Cap on right (-X) flank of battery pack
        const chargePort = makeMesh(
            'rear_charge_port_cap',
            makeRoundedBox(0.010 * S, 0.020 * S, 0.016 * S, 0.003 * S, 2, 2.3),
            matRubber
        );
        chargePort.position.set(-(L.batW * 0.5 + 0.003 * S), -0.006 * S, L.batCenterZ - 0.002 * S);
        animGroup.add(chargePort);

        // Asymmetric Power Cable routed along left (+X) temple from battery pack to cradle
        const cablePts = [];
        for (let i = 0; i <= 14; i++) {
            const t = i / 14;
            const ang = Math.PI - 0.24 - t * (Math.PI - 0.52);
            const rOffset = L.bandHalfThick + 0.012 * S + Math.sin(t * Math.PI * 6) * 0.0025 * S;
            cablePts.push([
                Math.sin(ang) * (L.bandRx + rOffset),
                -0.012 * S + Math.cos(t * Math.PI * 6) * 0.003 * S,
                Math.cos(ang) * (L.bandRz + rOffset)
            ]);
        }
        animGroup.add(markNamedPart(makeMesh(
            'side_power_cable',
            makeTaperedTube(cablePts, 0.0055 * S, 24, 8),
            matRubber
        )));

        for (const clipAng of [0.95, 2.15]) {
            const clip = makeMesh(
                `cable_guide_clip_${clipAng > 1.5 ? 'rear' : 'front'}`,
                makeRoundedBox(0.014 * S, 0.022 * S, 0.014 * S, 0.0035 * S, 2, 2.3),
                matMetal
            );
            clip.position.set(
                Math.sin(clipAng) * (L.bandRx + L.bandHalfThick + 0.010 * S),
                -0.012 * S,
                Math.cos(clipAng) * (L.bandRz + L.bandHalfThick + 0.010 * S)
            );
            clip.rotation.y = clipAng - Math.PI * 0.5;
            animGroup.add(clip);
        }

        addCollider({
            name: 'col_battery_pack', type: 'box', parentNode: animGroup,
            center: [0, 0, L.batCenterZ],
            halfExtents: [L.batW * 0.55, L.batH * 0.55, L.batD * 0.65],
            layer: 'equipment'
        });
    }

    // 2. Secondary Massing: Articulated Tilting Lamp Head (lamp_tilt_pivot)
    const lampTiltPivot = markNamedPart(mountPivotAtLocal('lamp_tilt_pivot', animGroup, [0, 0, L.hingeZ], {
        role: 'lamp_tilt',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-15, 65] },
        defaultOpenRatio: openAmount
    }));
    const tiltRad = openAmount * 0.52;
    const lampTiltHost = makeOffsetGroup(lampTiltPivot, 'lamp_tilt_offset', { rot: [tiltRad, 0, 0] });

    const lampChassis = markNamedPart(makeMesh(
        'lamp_housing_chassis',
        makeRoundedBox(L.lampW, L.lampH, L.lampD, 0.014 * S, 2, 2.45),
        matBody
    ));
    lampChassis.position.set(0, 0, L.lampCenterZ);
    lampTiltHost.add(lampChassis);

    // Rear hinge knuckles bridging chassis cleanly onto the hinge axle
    for (const [kIdx, sgn] of [1, -1].entries()) {
        const tag = kIdx === 0 ? 'l' : 'r';
        const knuckle = makeMesh(
            `lamp_hinge_knuckle_${tag}`,
            makeRoundedBox(0.018 * S, 0.032 * S, 0.028 * S, 0.005 * S, 2, 2.3),
            matRubber
        );
        knuckle.position.set(sgn * 0.024 * S, 0, 0.006 * S);
        lampTiltHost.add(knuckle);
    }

    // Machined Cooling Heatsink Fins stepped along upper/side shoulders
    for (let i = 0; i < 3; i++) {
        const zFin = L.lampCenterZ - 0.014 * S + i * 0.014 * S;
        const fin = makeMesh(
            `lamp_heatsink_fin_${i + 1}`,
            makeRoundedBox(L.lampW + 0.012 * S, L.lampH * 0.72, 0.006 * S, 0.002 * S, 2, 2.3),
            matMetal
        );
        fin.position.set(0, -0.002 * S, zFin);
        lampTiltHost.add(fin);
    }

    // Main Spotlight Bezel, Parabolic Reflector, LED Core & Glass Lens
    const rBezelOut = L.rMainBezel;
    const rBezelIn = L.rMainBezel * 0.78;
    const mainBezelGeo = makeLatheProfile([
        [rBezelIn, -0.012 * S],
        [rBezelOut, -0.012 * S],
        [rBezelOut, 0.006 * S],
        [rBezelOut * 0.94, 0.013 * S],
        [rBezelIn, 0.013 * S],
        [rBezelIn, -0.012 * S]
    ], 22);
    const mainBezel = markNamedPart(makeMesh('main_spotlight_bezel', mainBezelGeo, matAccentMetal));
    mainBezel.rotation.x = Math.PI * 0.5;
    mainBezel.position.set(L.mainOpticX, 0, L.lampFrontZ);
    lampTiltHost.add(mainBezel);

    const reflectorGeo = makeLatheProfile([
        [0, -0.016 * S],
        [rBezelIn * 0.96, -0.014 * S],
        [rBezelIn * 0.96, 0.004 * S],
        [rBezelIn * 0.48, -0.006 * S],
        [0, -0.009 * S]
    ], 20);
    const mainReflector = makeMesh('main_parabolic_reflector', reflectorGeo, matReflector);
    mainReflector.rotation.x = Math.PI * 0.5;
    mainReflector.position.set(L.mainOpticX, 0, L.lampFrontZ);
    lampTiltHost.add(mainReflector);

    // Core Pivot (Standard Energy Core Hardware Interface)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampTiltHost, [L.mainOpticX, 0, L.lampFrontZ - 0.004 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const ledCoreGeo = makeLatheProfile([
        [0, -0.004 * S],
        [L.rCore, -0.004 * S],
        [L.rCore * 0.85, 0.003 * S],
        [L.rCore * 0.40, 0.0065 * S],
        [0, 0.0075 * S]
    ], 14);
    const ledCore = makeMesh('main_led_emitter_core', ledCoreGeo, matLedCore, false);
    ledCore.rotation.x = Math.PI * 0.5;
    corePivot.add(ledCore);

    const lensGeo = makeLatheProfile([
        [0, -0.002 * S],
        [rBezelIn * 0.98, -0.002 * S],
        [rBezelIn * 0.98, 0.002 * S],
        [rBezelIn * 0.55, 0.0055 * S],
        [0, 0.007 * S]
    ], 18);
    const mainLens = makeMesh('main_optic_lens', lensGeo, matLens, false);
    mainLens.rotation.x = Math.PI * 0.5;
    mainLens.position.set(L.mainOpticX, 0, L.lampFrontZ + 0.006 * S);
    lampTiltHost.add(mainLens);

    // Asymmetric Secondary Flood Optic & Red Night-Vision Diode on +X side
    const auxBezelGeo = makeLatheProfile([
        [L.rAuxBezel * 0.72, -0.008 * S],
        [L.rAuxBezel, -0.008 * S],
        [L.rAuxBezel, 0.007 * S],
        [L.rAuxBezel * 0.72, 0.007 * S],
        [L.rAuxBezel * 0.72, -0.008 * S]
    ], 16);
    const auxBezel = markNamedPart(makeMesh('aux_flood_bezel', auxBezelGeo, matMetal));
    auxBezel.rotation.x = Math.PI * 0.5;
    auxBezel.position.set(L.auxOpticX, 0.009 * S, L.lampFrontZ);
    lampTiltHost.add(auxBezel);

    const auxCoreGeo = makeLatheProfile([
        [0, -0.004 * S],
        [L.rAuxBezel * 0.72, -0.004 * S],
        [L.rAuxBezel * 0.64, 0.004 * S],
        [0, 0.005 * S]
    ], 14);
    const auxLed = makeMesh('aux_flood_emitter', auxCoreGeo, matLedCore, false);
    auxLed.rotation.x = Math.PI * 0.5;
    auxLed.position.set(L.auxOpticX, 0.009 * S, L.lampFrontZ);
    lampTiltHost.add(auxLed);

    const redDiodeGeo = makeLatheProfile([
        [0, -0.004 * S],
        [0.007 * S, -0.004 * S],
        [0.006 * S, 0.004 * S],
        [0, 0.0055 * S]
    ], 12);
    const redDiode = makeMesh('aux_red_night_diode', redDiodeGeo, matSafetyLed, false);
    redDiode.rotation.x = Math.PI * 0.5;
    redDiode.position.set(L.auxOpticX, -0.015 * S, L.lampFrontZ);
    lampTiltHost.add(redDiode);

    // Top Tactile Power Button & Asymmetric Side Dimmer Dial
    const btnBase = makeMesh(
        'top_power_button_base',
        makeRoundedBox(0.032 * S, 0.010 * S, 0.024 * S, 0.003 * S, 2, 2.3),
        matMetal
    );
    btnBase.position.set(0.030 * S, L.lampH * 0.5 + 0.002 * S, L.lampCenterZ + 0.004 * S);
    lampTiltHost.add(btnBase);

    const btnCap = markNamedPart(makeMesh(
        'top_power_button_cap',
        makeRoundedBox(0.024 * S, 0.009 * S, 0.018 * S, 0.0035 * S, 2, 2.4),
        matRubber
    ));
    btnCap.position.set(0.030 * S, L.lampH * 0.5 + 0.008 * S, L.lampCenterZ + 0.004 * S);
    lampTiltHost.add(btnCap);

    const sideDialGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rDial, -0.008 * S],
        [L.rDial, 0.008 * S],
        [L.rDial * 0.84, 0.012 * S],
        [0, 0.012 * S]
    ], 16);
    const sideDial = markNamedPart(makeMesh('side_dimmer_dial', sideDialGeo, matAccentMetal));
    sideDial.rotation.z = Math.PI * 0.5;
    sideDial.position.set(-(L.lampW * 0.5 + 0.004 * S), 0.002 * S, L.lampCenterZ + 0.002 * S);
    lampTiltHost.add(sideDial);

    // Top Telemetry Decal (unobstructed left-top deck of lamp chassis)
    mountSurfaceDecal('decal_lamp_telemetry', lampChassis, matTopDecal, [0.056 * S, 0.028 * S], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        offsetUV: [-0.024 * S, -0.002 * S],
        parent: lampTiltHost
    });

    // 3. Tertiary Massing: Flip-Up Frosted Diffuser Cover (lid_pivot at upper-rear bezel rim)
    const lidPivotY = L.rMainBezel + 0.006 * S;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', lampTiltHost, [L.mainOpticX, lidPivotY, L.lampFrontZ + 0.004 * S], {
        role: 'diffuser_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-115, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidHost = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-openAmount * 1.75, 0, 0] });

    const lidKnuckle = makeMesh(
        'diffuser_hinge_knuckle',
        makeRoundedBox(0.022 * S, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.3),
        matRubber
    );
    lidHost.add(lidKnuckle);

    const diffRingGeo = makeLatheProfile([
        [rBezelIn * 0.92, -0.005 * S],
        [rBezelOut * 1.04, -0.005 * S],
        [rBezelOut * 1.04, 0.005 * S],
        [rBezelIn * 0.92, 0.005 * S],
        [rBezelIn * 0.92, -0.005 * S]
    ], 22);
    const diffRing = markNamedPart(makeMesh('diffuser_frame_ring', diffRingGeo, matRubber));
    diffRing.rotation.x = Math.PI * 0.5;
    diffRing.position.set(0, -lidPivotY, 0.014 * S);
    lidHost.add(diffRing);

    const diffPaneGeo = makeLatheProfile([
        [0, -0.0025 * S],
        [rBezelIn * 0.96, -0.0025 * S],
        [rBezelIn * 0.96, 0.0025 * S],
        [0, 0.0035 * S]
    ], 18);
    const diffPane = makeMesh('diffuser_frosted_pane', diffPaneGeo, matDiffuser, false);
    diffPane.rotation.x = Math.PI * 0.5;
    diffPane.position.set(0, -lidPivotY, 0.014 * S);
    lidHost.add(diffPane);

    const diffTab = makeMesh(
        'diffuser_thumb_tab',
        makeRoundedBox(0.018 * S, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.3),
        matAccentMetal
    );
    diffTab.position.set(0, -(lidPivotY + rBezelOut * 1.05), 0.014 * S);
    lidHost.add(diffTab);

    // Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });
    addSocket('beam_fx', lampTiltHost, [L.mainOpticX, 0, L.lampFrontZ + 0.022 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_status']
    });

    addCollider({
        name: 'col_headband', type: 'box', parentNode: animGroup,
        center: [0, hasTopStrap ? L.crownClearY * 0.35 : 0, 0],
        halfExtents: [L.bandRx + 0.016 * S, hasTopStrap ? L.crownClearY * 0.65 : L.bandH * 0.65, L.bandRz + 0.016 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_lamp_head', type: 'box', parentNode: lampTiltPivot,
        center: [0, 0, L.lampCenterZ],
        halfExtents: [L.lampW * 0.56, L.lampH * 0.58, L.lampD * 0.65],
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
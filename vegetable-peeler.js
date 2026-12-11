// Asset: vegetable_peeler | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Y-Style Ergonomic Vegetable Peeler
// Features: Sculpted palm-swell handle, rubber grip ribs, potato-eye remover scoop, swivel slotted blade, optional countertop plinth.

export const meta = {
    id: 'vegetable_peeler',
    name: 'Ergonomic Y-Style Vegetable Peeler',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_tool', 'swivel_blade'],
    sceneTags: ['kitchen', 'utensil', 'peeler', 'culinary', 'product', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chef_obsidian', options: ['chef_obsidian', 'sage_ceramic', 'copper_atelier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.02 },
        bladeStyle: { type: 'select', group: 'structure', default: 'swivel_straight', options: ['swivel_straight', 'julienne_serrated'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chef Obsidian Showcase', values: { colorway: 'chef_obsidian', accentColor: '', handleLength: 0.56, bladeStyle: 'swivel_straight', hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sage Peeler', values: { colorway: 'sage_ceramic', accentColor: '', handleLength: 0.46, bladeStyle: 'swivel_straight', hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Atelier Copper Julienne', values: { colorway: 'copper_atelier', accentColor: '', handleLength: 0.66, bladeStyle: 'julienne_serrated', hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Counter Display', values: { colorway: 'chef_obsidian', accentColor: '#00E5FF', handleLength: 0.58, bladeStyle: 'swivel_straight', hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Standalone Julienne Cutter', values: { colorway: 'sage_ceramic', accentColor: '#FF9E2C', handleLength: 0.52, bladeStyle: 'julienne_serrated', hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['chef_knife_showcase', 'silicone_whisk_showcase', 'espresso_tamper_showcase', 'garlic_press_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chef_obsidian', 'sage_ceramic', 'copper_atelier'], 'chef_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.46, 0.68, 0.56);
    const bladeStyle = pick(options.bladeStyle, ['swivel_straight', 'julienne_serrated'], 'swivel_straight');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, handleLength, bladeStyle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        chef_obsidian: { body: '#2E3440', grip: '#1D2129', steel: '#C8D2DC', accent: '#D4A24C', plinth: '#232832', glow: '#00E5FF' },
        sage_ceramic: { body: '#7FA692', grip: '#3A4640', steel: '#D0D8E0', accent: '#E2C285', plinth: '#2A332E', glow: '#3FB950' },
        copper_atelier: { body: '#B86B43', grip: '#3B2820', steel: '#C2CCD6', accent: '#E0A858', plinth: '#2B221E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.chef_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthHVal = hasPedestal ? 0.14 * S : 0;
    const handleBaseYVal = hasPedestal ? plinthHVal + 0.025 * S : 0.032 * S;
    const handleHVal = handleLength * S;
    const bolsterBaseYVal = handleBaseYVal + handleHVal;
    const bolsterHVal = 0.085 * S;
    const yokeBaseYVal = bolsterBaseYVal + bolsterHVal - 0.012 * S;
    const yokeHVal = 0.29 * S;
    const bladeYVal = yokeBaseYVal + yokeHVal;

    const L = strictLayout({
        S,
        plinthW: 0.64 * S,
        plinthH: plinthHVal,
        plinthD: 0.46 * S,
        cradleW: 0.24 * S,
        cradleH: 0.075 * S,
        cradleD: 0.20 * S,
        handleBaseY: handleBaseYVal,
        handleH: handleHVal,
        rHandleBase: 0.052 * S,
        rHandleBelly: 0.074 * S,
        rHandleNeck: 0.046 * S,
        handleScaleZ: 0.72,
        bolsterBaseY: bolsterBaseYVal,
        bolsterH: bolsterHVal,
        yokeBaseY: yokeBaseYVal,
        yokeH: yokeHVal,
        yokeHalfW: 0.22 * S,
        bladeY: bladeYVal,
        bladeHalfW: 0.195 * S,
        bladeSlotH: 0.022 * S,
        rAxle: 0.016 * S,
        rHub: 0.030 * S,
        rEyelet: 0.032 * S,
        topY: bladeYVal + 0.055 * S,
        gripCenterY: handleBaseYVal + handleHVal * 0.48
    });

    const matBody = makeMat('mat_peeler_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.18
    });
    const matGrip = makeMat('mat_peeler_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_peeler_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_peeler_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_peeler_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_peeler_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chef_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_peeler_body) matByName.mat_peeler_body.color.set(p.body);
        if (matByName.mat_peeler_grip) matByName.mat_peeler_grip.color.set(p.grip);
        if (matByName.mat_peeler_steel) matByName.mat_peeler_steel.color.set(p.steel);
        if (matByName.mat_peeler_accent) matByName.mat_peeler_accent.color.set(p.accent);
        if (matByName.mat_peeler_plinth) matByName.mat_peeler_plinth.color.set(p.plinth);
        if (matByName.mat_peeler_glow) {
            matByName.mat_peeler_glow.color.set(g);
            setDayEmissive(matByName.mat_peeler_glow, g, 0.30);
            setNightEmissive(matByName.mat_peeler_glow, g, 1.45);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('peeler_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`peeler_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matAccent);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cradle = markNamedPart(makeMesh('peeler_plinth_cradle', makeRecessedPanel(L.cradleW, L.cradleH, L.cradleD, 0.026 * S, 0.044 * S, 0.008 * S, { upAxis: '+y' }), matSteel));
        cradle.position.set(0, L.plinthH + 0.018 * S + L.cradleH * 0.5 - 0.012 * S, 0);
        animGroup.add(cradle);

        const ledStrip = makeMesh('peeler_plinth_led_strip', makeRoundedBox(L.plinthW * 0.72, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4), matGlow, false);
        ledStrip.position.set(0, L.plinthH + 0.008 * S, L.plinthD * 0.5 - 0.012 * S);
        animGroup.add(ledStrip);

        const plaqueHousing = markNamedPart(makeMesh('peeler_plaque_bezel', makeRoundedBox(0.30 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6), matSteel));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, -0.006 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_peeler_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F5F7FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('PRO Y-PEELER', w * 0.5, h * 0.46, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText(bladeStyle === 'julienne_serrated' ? '420 STEEL · JULIENNE' : '420 STEEL · SWIVEL', w * 0.5, h * 0.78, w - 56);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('peeler_plaque_face', plaqueHousing, matPlaque, [0.255 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    const handleProfile = [
        [0, 0],
        [L.rHandleBase * 0.88, 0],
        [L.rHandleBase, 0.025 * S],
        [L.rHandleBelly * 0.92, L.handleH * 0.24],
        [L.rHandleBelly, L.handleH * 0.52],
        [L.rHandleBelly * 0.90, L.handleH * 0.78],
        [L.rHandleNeck * 1.06, L.handleH * 0.92],
        [L.rHandleNeck, L.handleH],
        [0, L.handleH]
    ];
    const handleCore = markNamedPart(makeMesh('peeler_handle_core', makeLatheProfile(handleProfile, 24, [1.0, 1.0, L.handleScaleZ]), matBody));
    handleCore.position.set(0, L.handleBaseY, 0);
    animGroup.add(handleCore);

    const pommelCap = markNamedPart(makeMesh('peeler_pommel_cap', makeRoundedBox(L.rHandleBase * 1.92, 0.036 * S, L.rHandleBase * 1.92 * L.handleScaleZ, 0.012 * S, 2, 2.5), matAccent));
    pommelCap.position.set(0, L.handleBaseY + 0.008 * S, 0);
    animGroup.add(pommelCap);

    const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0085 * S, 8, 20);
    const hangingEyelet = markNamedPart(makeMesh('peeler_hanging_eyelet', eyeletGeo, matSteel));
    hangingEyelet.position.set(0, L.handleBaseY - 0.012 * S, 0);
    animGroup.add(hangingEyelet);
    eyeletGeo.dispose();

    const gripPadGeo = makeRoundedBox(0.028 * S, L.handleH * 0.62, L.rHandleBelly * 1.06 * L.handleScaleZ, 0.012 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const gripPad = markNamedPart(makeMesh(`peeler_grip_pad_${sx > 0 ? 'l' : 'r'}`, gripPadGeo, matGrip));
        gripPad.position.set(sx * (L.rHandleBelly * 0.91), L.handleBaseY + L.handleH * 0.48, 0);
        animGroup.add(gripPad);
    }
    gripPadGeo.dispose();

    const ribGeo = makeRoundedBox(L.rHandleBelly * 1.94, 0.016 * S, L.rHandleBelly * 1.50 * L.handleScaleZ, 0.007 * S, 2, 2.3);
    for (let i = 0; i < 5; i++) {
        const ry = L.handleBaseY + L.handleH * (0.24 + i * 0.095);
        const rib = makeMesh(`peeler_grip_rib_${i}`, ribGeo, matGrip);
        rib.position.set(0, ry, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const thumbRest = markNamedPart(makeMesh('peeler_thumb_rest', makeRoundedBox(0.088 * S, 0.096 * S, 0.028 * S, 0.012 * S, 2, 2.5), matGrip));
    thumbRest.position.set(0, L.handleBaseY + L.handleH * 0.80, L.rHandleBelly * L.handleScaleZ * 0.88);
    animGroup.add(thumbRest);

    const matBrandDecal = makeCanvasDecal('mat_peeler_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP', w * 0.5, h * 0.52, w * 0.65);
    }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.35 });
    mountSurfaceDecal('peeler_brand_badge', thumbRest, matBrandDecal, [0.062 * S, 0.062 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearSpinePts = [
        [0, L.handleBaseY + L.handleH * 0.12, -L.rHandleBase * L.handleScaleZ * 0.96],
        [0, L.handleBaseY + L.handleH * 0.50, -L.rHandleBelly * L.handleScaleZ * 0.98],
        [0, L.handleBaseY + L.handleH * 0.92, -L.rHandleNeck * L.handleScaleZ * 0.96]
    ];
    const rearSpine = makeMesh('peeler_rear_spine', makeTaperedTube(rearSpinePts, [0.016 * S, 0.022 * S, 0.015 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 0, -1] }), matSteel);
    animGroup.add(rearSpine);

    const bolsterProfile = [
        [0, 0],
        [L.rHandleNeck * 1.05, 0],
        [L.rHandleNeck * 1.12, L.bolsterH * 0.25],
        [L.rHandleNeck * 0.95, L.bolsterH * 0.65],
        [L.rHandleNeck * 1.18, L.bolsterH],
        [0, L.bolsterH]
    ];
    const neckBolster = markNamedPart(makeMesh('peeler_neck_bolster', makeLatheProfile(bolsterProfile, 20, [1.0, 1.0, 0.78]), matSteel));
    neckBolster.position.set(0, L.bolsterBaseY - 0.010 * S, 0);
    animGroup.add(neckBolster);

    const bolsterRing = makeMesh('peeler_bolster_ring', makeRoundedBox(L.rHandleNeck * 2.32, 0.018 * S, L.rHandleNeck * 1.88, 0.007 * S, 2, 2.5), matAccent);
    bolsterRing.position.set(0, L.bolsterBaseY + 0.006 * S, 0);
    animGroup.add(bolsterRing);

    const statusLed = makeMesh('peeler_status_led', new THREE.SphereGeometry(0.010 * S, 10, 8), matGlow, false);
    statusLed.position.set(0, L.bolsterBaseY + L.bolsterH * 0.48, L.rHandleNeck * 0.80);
    animGroup.add(statusLed);

    const yokeBridge = makeMesh('peeler_yoke_bridge', makeRoundedBox(0.14 * S, 0.048 * S, 0.046 * S, 0.014 * S, 2, 2.5), matSteel);
    yokeBridge.position.set(0, L.yokeBaseY + 0.024 * S, 0);
    animGroup.add(yokeBridge);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armPts = [
            [sx * 0.018 * S, L.yokeBaseY + 0.008 * S, 0],
            [sx * 0.105 * S, L.yokeBaseY + L.yokeH * 0.28, 0],
            [sx * (L.yokeHalfW * 0.94), L.yokeBaseY + L.yokeH * 0.68, 0],
            [sx * L.yokeHalfW, L.bladeY, 0]
        ];
        const armGeo = makeTaperedTube(armPts, [0.022 * S, 0.020 * S, 0.017 * S, 0.016 * S], 18, 10, {
            profile: 'strap', aspect: 0.56, widthHint: [0, 0, 1]
        });
        const yokeArm = markNamedPart(makeMesh(`peeler_yoke_arm_${tag}`, armGeo, matSteel));
        animGroup.add(yokeArm);

        const axleHub = makeMesh(`peeler_axle_hub_${tag}`, makeRoundedBox(0.032 * S, L.rHub * 2.0, L.rHub * 2.0, 0.010 * S, 2, 2.5), matSteel);
        axleHub.position.set(sx * L.yokeHalfW, L.bladeY, 0);
        animGroup.add(axleHub);

        const capGeo = new THREE.CylinderGeometry(L.rAxle * 1.15, L.rAxle * 1.15, 0.016 * S, 12);
        capGeo.rotateZ(Math.PI * 0.5);
        const axleCap = makeMesh(`peeler_axle_cap_${tag}`, capGeo, matAccent);
        axleCap.position.set(sx * (L.yokeHalfW + 0.018 * S), L.bladeY, 0);
        animGroup.add(axleCap);
    }

    const scoopPts = [
        [-L.yokeHalfW - 0.008 * S, L.bladeY - 0.068 * S, 0],
        [-L.yokeHalfW - 0.056 * S, L.bladeY - 0.044 * S, 0.008 * S],
        [-L.yokeHalfW - 0.068 * S, L.bladeY - 0.006 * S, 0.012 * S],
        [-L.yokeHalfW - 0.048 * S, L.bladeY + 0.024 * S, 0.006 * S],
        [-L.yokeHalfW - 0.008 * S, L.bladeY + 0.014 * S, 0]
    ];
    const eyeRemover = markNamedPart(makeMesh('peeler_eye_remover_scoop', makeTaperedTube(scoopPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.010 * S, 0.011 * S], 16, 8, {
        profile: 'strap', aspect: 0.45, widthHint: [0, 0, 1]
    }), matSteel));
    animGroup.add(eyeRemover);

    const bladePivot = markNamedPart(mountPivotAtLocal('blade_pivot', animGroup, [0, L.bladeY, 0], {
        role: 'blade_swivel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const bladeOffset = makeOffsetGroup(bladePivot, 'blade_offset', { rot: [0.12, 0, 0] });

    const axlePinGeo = new THREE.CylinderGeometry(L.rAxle * 0.58, L.rAxle * 0.58, L.yokeHalfW * 2.02, 10);
    axlePinGeo.rotateZ(Math.PI * 0.5);
    const bladeAxlePin = makeMesh('peeler_blade_axle_pin', axlePinGeo, matAccent);
    bladeOffset.add(bladeAxlePin);

    const railProfile = [
        [-L.bladeHalfW, -0.011 * S],
        [L.bladeHalfW, -0.011 * S],
        [L.bladeHalfW, 0.011 * S],
        [-L.bladeHalfW, 0.011 * S]
    ];
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railProfile, 0.009 * S, 0.003 * S, { bevelSegments: 2 }));
    const railTop = markNamedPart(makeMesh('peeler_blade_rail_top', railGeo, matSteel));
    railTop.position.set(0, L.bladeSlotH * 0.5 + 0.011 * S, 0);
    const railBot = markNamedPart(makeMesh('peeler_blade_rail_bot', railGeo, matSteel));
    railBot.position.set(0, -(L.bladeSlotH * 0.5 + 0.011 * S), 0);
    bladeOffset.add(railTop, railBot);

    const endBridgeGeo = makeRoundedBox(0.026 * S, L.bladeSlotH + 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const endBridge = makeMesh(`peeler_blade_end_${sx > 0 ? 'l' : 'r'}`, endBridgeGeo, matSteel);
        endBridge.position.set(sx * (L.bladeHalfW - 0.004 * S), 0, 0);
        bladeOffset.add(endBridge);
    }
    endBridgeGeo.dispose();

    if (bladeStyle === 'julienne_serrated') {
        const toothCount = 7;
        const toothSpan = L.bladeHalfW * 1.60;
        const toothGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.014 * S, 0.002 * S, 1, 2.2);
        for (let i = 0; i < toothCount; i++) {
            const tx = -toothSpan * 0.5 + (toothSpan * i) / (toothCount - 1);
            const tooth = makeMesh(`peeler_julienne_tooth_${i}`, toothGeo, matAccent);
            tooth.position.set(tx, -(L.bladeSlotH * 0.5 + 0.022 * S), 0.005 * S);
            bladeOffset.add(tooth);
        }
        toothGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.topY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.gripCenterY, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_peeler_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
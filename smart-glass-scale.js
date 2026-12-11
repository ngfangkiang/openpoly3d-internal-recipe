// Asset: smart_glass_scale | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Tempered glass smart BIA weighing scale with recessed 512px LED readout, quad load-cell feet,
// brushed aluminum segmental sensor bar, rear USB-C/unit bay, and optional retail showcase plinth.

export const meta = {
    id: 'smart_glass_scale',
    name: 'Smart Tempered Glass Scale',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'weighing_surface', 'digital_readout'],
    sceneTags: ['glass', 'scale', 'smart_scale', 'wellness', 'ecommerce', 'product', 'minimal', 'saas'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_pearl', options: ['arctic_pearl', 'obsidian_pro', 'champagne_quartz'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckWidth: { type: 'number', group: 'proportion', default: 0.86, min: 0.74, max: 0.98, step: 0.04 },
        hasSensorBar: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arctic Pearl Showcase',
            values: { colorway: 'arctic_pearl', accentColor: '', deckWidth: 0.86, hasSensorBar: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Floor Scale',
            values: { colorway: 'arctic_pearl', accentColor: '', deckWidth: 0.74, hasSensorBar: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Champagne Pro Edition',
            values: { colorway: 'champagne_quartz', accentColor: '', deckWidth: 0.98, hasSensorBar: true, hasPedestal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Obsidian Night Readout',
            values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', deckWidth: 0.86, hasSensorBar: true, hasPedestal: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Obsidian Clean Plinth',
            values: { colorway: 'obsidian_pro', accentColor: '#FF9E2C', deckWidth: 0.90, hasSensorBar: false, hasPedestal: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['smart_fitness_watch', 'wireless_charging_dock', 'glass_water_carafe', 'digital_air_purifier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_pearl', 'obsidian_pro', 'champagne_quartz'], 'arctic_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckWidth = clamp(options.deckWidth, 0.74, 0.98, 0.86);
    const hasSensorBar = options.hasSensorBar !== undefined ? Boolean(options.hasSensorBar) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, deckWidth, hasSensorBar, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        arctic_pearl: {
            deck: '#EEF3F7', chassis: '#D4DCE4', metal: '#B8C4D0', electrode: '#C9D3DC',
            glass: '#BCE4F8', rubber: '#323842', plinth: '#262C36', glow: '#00E5FF'
        },
        obsidian_pro: {
            deck: '#262C36', chassis: '#1E232B', metal: '#5C6674', electrode: '#8E99A8',
            glass: '#8FD3F4', rubber: '#181C22', plinth: '#2E3440', glow: '#00E5FF'
        },
        champagne_quartz: {
            deck: '#F4EDE2', chassis: '#DDD2C4', metal: '#D4A24C', electrode: '#DEC07C',
            glass: '#CDEAF7', rubber: '#3A332C', plinth: '#2B2520', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_pearl;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const deckW = deckWidth * S;
    const deckD = deckWidth * 0.96 * S;
    const plinthFootH = 0.024 * S;
    const plinthH = 0.125 * S;
    const plinthBotY = 0.016 * S;
    const plinthTopY = plinthBotY + plinthH;
    const scaleBaseY = hasPedestal ? (plinthTopY - 0.004 * S) : 0;
    const footH = 0.036 * S;
    const chassisH = 0.056 * S;
    const chassisCenterY = scaleBaseY + 0.054 * S;
    const frameH = 0.038 * S;
    const frameCenterY = scaleBaseY + 0.091 * S;
    const deckCenterY = scaleBaseY + 0.098 * S;
    const dispCenterY = scaleBaseY + 0.112 * S;
    const glassH = 0.032 * S;
    const glassCenterY = scaleBaseY + 0.124 * S;
    const glassTopY = glassCenterY + glassH * 0.5;
    const barCenterY = scaleBaseY + 0.195 * S;
    const topY = hasSensorBar ? (barCenterY + 0.032 * S) : glassTopY;

    const L = strictLayout({
        S,
        deckW,
        deckD,
        plinthW: deckW + 0.22 * S,
        plinthD: deckD + 0.22 * S,
        plinthFootH,
        plinthH,
        plinthBotY,
        plinthTopY,
        scaleBaseY,
        footH,
        rFoot: 0.068 * S,
        rCollar: 0.076 * S,
        chassisW: deckW * 0.88,
        chassisD: deckD * 0.88,
        chassisH,
        chassisCenterY,
        frameW: deckW + 0.024 * S,
        frameD: deckD + 0.024 * S,
        frameH,
        frameCenterY,
        deckCenterY,
        dispW: deckW * 0.44,
        dispD: deckD * 0.20,
        dispH: 0.016 * S,
        dispZ: -deckD * 0.27,
        dispCenterY,
        padW: deckW * 0.30,
        padD: deckD * 0.17,
        padH: 0.016 * S,
        padCenterY: scaleBaseY + 0.114 * S,
        rMedallion: 0.068 * S,
        glassH,
        glassCenterY,
        glassTopY,
        barLen: deckW * 0.74,
        rBar: 0.024 * S,
        barZ: -deckD * 0.45,
        barCenterY,
        topY,
        smooth: roleProfile.smoothness
    });

    const matDeck = makeMat('mat_scale_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matChassis = makeMat('mat_scale_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.66, metalness: 0.04, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_scale_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matElectrode = makeMat('mat_scale_electrode', 'metal_hardware', {
        color: pal.electrode, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matRubber = makeMat('mat_scale_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_scale_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'stone'
    });
    const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
        clearcoat: 1.0, clearcoatRoughness: 0.04, hdrClearcoat: 1.0, renderOrder: 6
    });
    const matGlow = makeMat('mat_scale_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matLedDecal = makeCanvasDecal('mat_scale_led_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1219';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 112px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('64.8', w * 0.44, h * 0.48, w * 0.56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('kg', w * 0.74, h * 0.56, w * 0.18);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(36, h * 0.80, w * 0.24, 14);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36 + w * 0.27, h * 0.80, w * 0.28, 14);
        ctx2d.fillStyle = '#2B3646';
        ctx2d.fillRect(36 + w * 0.58, h * 0.80, w * 0.28, 14);
        ctx2d.fillStyle = '#9FB3C8';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('BMI 21.4  BT', w - 30, 38, w * 0.44);
    }, {
        width: 512, height: 224, transparent: false, roughness: 0.16, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_scale_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GLASS SCALE PRO', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('TEMPERED BIA  0.05 KG', w * 0.5, h * 0.72, w - 56);
    }, {
        width: 512, height: 144, transparent: false, roughness: 0.22, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_pearl;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scale_deck) matByName.mat_scale_deck.color.set(p.deck);
        if (matByName.mat_scale_chassis) matByName.mat_scale_chassis.color.set(p.chassis);
        if (matByName.mat_scale_metal) matByName.mat_scale_metal.color.set(p.metal);
        if (matByName.mat_scale_electrode) matByName.mat_scale_electrode.color.set(p.electrode);
        if (matByName.mat_scale_rubber) matByName.mat_scale_rubber.color.set(p.rubber);
        if (matByName.mat_scale_plinth) matByName.mat_scale_plinth.color.set(p.plinth);
        if (matByName.mat_scale_glass) matByName.mat_scale_glass.color.set(p.glass);
        if (matByName.mat_scale_glow) {
            matByName.mat_scale_glow.color.set(g);
            setDayEmissive(matByName.mat_scale_glow, g, 0.35);
            setNightEmissive(matByName.mat_scale_glow, g, 1.45);
        }
        if (matByName.mat_scale_led_decal) {
            setDayEmissive(matByName.mat_scale_led_decal, g, 0.45);
            setNightEmissive(matByName.mat_scale_led_decal, g, 1.35);
        }
        if (matByName.mat_scale_plaque_decal) {
            setDayEmissive(matByName.mat_scale_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_scale_plaque_decal, g, 1.20);
        }
    });

    // Optional Showcase Plinth
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'scale_showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, L.smooth),
            matPlinth
        ));
        plinth.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const pFootGeo = makeRoundedBox(0.11 * S, L.plinthFootH, 0.11 * S, 0.008 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pFoot = makeMesh(`scale_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matRubber);
                pFoot.position.set(sx * L.plinthW * 0.40, L.plinthFootH * 0.5, sz * L.plinthD * 0.40);
                animGroup.add(pFoot);
            }
        }
        pFootGeo.dispose();

        const plinthAccent = makeMesh(
            'scale_plinth_glow_strip',
            makeRoundedBox(L.plinthW * 0.72, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4),
            matGlow,
            false
        );
        mountOnBounds(plinthAccent, plinth, '+z', 0.004 * S, [0, -L.plinthH * 0.34, 0], animGroup);

        const plaqueHousing = markNamedPart(makeMesh(
            'scale_plaque_bezel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, L.smooth)),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0.008 * S, 0], animGroup);
        mountSurfaceDecal('scale_plaque_face', plaqueHousing, matPlaqueDecal, [0.31 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // Quad Load-Cell Rubber Feet & Brushed Sensor Collars
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.35],
        [L.rFoot * 0.94, L.footH], [0, L.footH]
    ], 16);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar, 0], [L.rCollar * 1.04, 0.010 * S],
        [L.rCollar * 0.92, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const footOffX = L.deckW * 0.34;
    const footOffZ = L.deckD * 0.34;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`scale_load_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * footOffX, L.scaleBaseY, sz * footOffZ);
            const collar = makeMesh(`scale_sensor_collar_${tag}`, collarGeo, matMetal);
            collar.position.set(sx * footOffX, L.scaleBaseY + 0.018 * S, sz * footOffZ);
            animGroup.add(foot, collar);
        }
    }
    footGeo.dispose();
    collarGeo.dispose();

    // Sculpted Underbody Chassis & Rear Technical Service Bay
    const chassis = markNamedPart(makeMesh(
        'scale_underbody_chassis',
        makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.024 * S, 3, L.smooth, 1.06),
        matChassis
    ));
    chassis.position.set(0, L.chassisCenterY, 0);
    animGroup.add(chassis);

    const rearBay = makeMesh(
        'scale_rear_service_bay',
        makeRecessedPanel(L.chassisW * 0.44, L.chassisH * 0.62, 0.032 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }),
        matRubber
    );
    rearBay.position.set(0, L.chassisCenterY - 0.002 * S, -L.chassisD * 0.5 + 0.008 * S);
    const usbcPort = makeMesh(
        'scale_usbc_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.5)),
        matMetal
    );
    usbcPort.position.set(-0.068 * S, L.chassisCenterY - 0.002 * S, -L.chassisD * 0.5 - 0.004 * S);
    const unitButton = markNamedPart(makeMesh(
        'scale_unit_toggle_btn',
        makeRoundedBox(0.062 * S, 0.020 * S, 0.020 * S, 0.006 * S, 2, 2.4),
        matMetal
    ));
    unitButton.position.set(0.072 * S, L.chassisCenterY - 0.002 * S, -L.chassisD * 0.5 - 0.006 * S);
    const rearLedDot = makeMesh(
        'scale_charge_led',
        new THREE.SphereGeometry(0.009 * S, 8, 6),
        matGlow,
        false
    );
    rearLedDot.position.set(-0.115 * S, L.chassisCenterY - 0.002 * S, -L.chassisD * 0.5 - 0.006 * S);
    animGroup.add(rearBay, usbcPort, unitButton, rearLedDot);

    // Anodized Brushed Metal Perimeter Frame & Opaque Inner Substrate Deck
    const metalFrame = markNamedPart(makeMesh(
        'scale_metal_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameH, L.frameD, 0.048 * S, 3, L.smooth)),
        matMetal
    ));
    metalFrame.position.set(0, L.frameCenterY, 0);

    const innerDeck = markNamedPart(makeMesh(
        'scale_inner_substrate',
        makeRoundedBox(L.deckW - 0.016 * S, 0.028 * S, L.deckD - 0.016 * S, 0.040 * S, 3, L.smooth),
        matDeck
    ));
    innerDeck.position.set(0, L.deckCenterY, 0);
    animGroup.add(metalFrame, innerDeck);

    // Recessed Digital LED Display Housing + Full-Bleed 512px Readout Decal
    const dispHousing = markNamedPart(makeMesh(
        'scale_led_display_housing',
        makeRoundedBox(L.dispW, L.dispH, L.dispD, 0.012 * S, 2, 2.5),
        matRubber
    ));
    dispHousing.position.set(0, L.dispCenterY, L.dispZ);
    const dispTrim = makeMesh(
        'scale_led_display_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dispW + 0.022 * S, 0.010 * S, L.dispD + 0.022 * S, 0.010 * S, 2, 2.5)),
        matMetal
    );
    dispTrim.position.set(0, L.dispCenterY - 0.004 * S, L.dispZ);
    animGroup.add(dispHousing, dispTrim);

    mountSurfaceDecal('scale_led_readout', dispHousing, matLedDecal, [L.dispW * 0.90, L.dispD * 0.84], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Quad Brushed-Metal BIA Bio-Impedance Electrode Pads + Center Medallion
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.032 * S, 3, L.smooth));
    const padInsetGeo = makeRoundedBox(L.padW * 0.72, 0.008 * S, L.padD * 0.56, 0.018 * S, 2, L.smooth);
    const padZCoords = [0.06 * S, L.deckD * 0.30];
    for (const sx of [-1, 1]) {
        for (const [zi, pz] of padZCoords.entries()) {
            const padTag = `${sx > 0 ? 'l' : 'r'}_${zi === 0 ? 'mid' : 'fwd'}`;
            const pad = markNamedPart(makeMesh(`scale_bia_electrode_${padTag}`, padGeo, matElectrode));
            pad.position.set(sx * L.deckW * 0.255, L.padCenterY, pz);
            const padCore = makeMesh(`scale_bia_inset_${padTag}`, padInsetGeo, matMetal);
            padCore.position.set(sx * L.deckW * 0.255, L.padCenterY + 0.006 * S, pz);
            animGroup.add(pad, padCore);
        }
    }
    padGeo.dispose();
    padInsetGeo.dispose();

    const medallionGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.008 * S],
        [L.rMedallion * 0.72, 0.013 * S], [0, 0.013 * S]
    ], 20);
    const medallion = markNamedPart(makeMesh('scale_center_medallion', medallionGeo, matMetal));
    medallion.position.set(0, L.scaleBaseY + 0.109 * S, 0.14 * S);
    const medallionGlow = makeMesh(
        'scale_status_ring',
        new THREE.TorusGeometry(L.rMedallion * 0.52, 0.005 * S, 8, 20),
        matGlow,
        false
    );
    medallionGlow.rotation.x = Math.PI * 0.5;
    medallionGlow.position.set(0, L.scaleBaseY + 0.123 * S, 0.14 * S);
    animGroup.add(medallion, medallionGlow);
    medallionGeo.dispose();

    // Corner Precision Bevel Clips on Metal Frame
    const clipGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.056 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const clip = makeMesh(`scale_corner_clip_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clipGeo, matElectrode);
            clip.position.set(sx * (L.frameW * 0.5 - 0.026 * S), L.frameCenterY + 0.012 * S, sz * (L.frameD * 0.5 - 0.026 * S));
            animGroup.add(clip);
        }
    }
    clipGeo.dispose();

    // Tempered Glass Top Plate (FrontSide, depthWrite: false, clearcoat)
    const glassPlate = markNamedPart(makeMesh(
        'scale_tempered_glass_plate',
        makeRoundedBox(L.deckW, L.glassH, L.deckD, 0.044 * S, 3, L.smooth),
        matGlass
    ));
    glassPlate.position.set(0, L.glassCenterY, 0);
    animGroup.add(glassPlate);

    // Optional Segmental BIA Hand-Electrode Sensor Bar + Magnetic Cradles
    if (hasSensorBar) {
        const cradleX = L.barLen * 0.34;
        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.095 * S, 0.072 * S, 0.016 * S, 2, L.smooth));
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const cradle = markNamedPart(makeMesh(`scale_bar_cradle_${side}`, cradleGeo, matChassis));
            cradle.position.set(sx * cradleX, L.scaleBaseY + 0.142 * S, L.barZ);
            animGroup.add(cradle);

            makeStrutBetween(
                `scale_bar_grommet_${side}`,
                [sx * cradleX, L.frameCenterY, L.barZ + 0.028 * S],
                [sx * cradleX, L.barCenterY - 0.014 * S, L.barZ],
                [0.014 * S, 0.012 * S],
                matRubber,
                { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
            );
        }
        cradleGeo.dispose();

        const barGeo = makeLatheProfile([
            [0, -L.barLen * 0.5], [L.rBar * 0.72, -L.barLen * 0.5],
            [L.rBar, -L.barLen * 0.46], [L.rBar, L.barLen * 0.46],
            [L.rBar * 0.72, L.barLen * 0.5], [0, L.barLen * 0.5]
        ], 18);
        const sensorBar = markNamedPart(makeMesh('scale_bia_sensor_bar', barGeo, matMetal));
        sensorBar.rotation.z = -Math.PI * 0.5;
        sensorBar.position.set(0, L.barCenterY, L.barZ);
        animGroup.add(sensorBar);
        barGeo.dispose();

        const gripRingGeo = makeLatheProfile([
            [0, -0.044 * S], [L.rBar * 1.14, -0.040 * S],
            [L.rBar * 1.16, 0.040 * S], [0, 0.044 * S]
        ], 16);
        for (const sx of [-1, 1]) {
            for (const [gi, gx] of [L.barLen * 0.22, L.barLen * 0.39].entries()) {
                const grip = makeMesh(`scale_bar_electrode_${sx > 0 ? 'l' : 'r'}_${gi + 1}`, gripRingGeo, matElectrode);
                grip.rotation.z = -Math.PI * 0.5;
                grip.position.set(sx * gx, L.barCenterY, L.barZ);
                animGroup.add(grip);
            }
        }
        gripRingGeo.dispose();

        const barIndicator = makeMesh(
            'scale_bar_status_led',
            makeRoundedBox(0.088 * S, 0.008 * S, 0.012 * S, 0.003 * S, 2, 2.4),
            matGlow,
            false
        );
        barIndicator.position.set(0, L.barCenterY + L.rBar + 0.002 * S, L.barZ);
        animGroup.add(barIndicator);
    }

    addSocket('label_anchor', animGroup, [0, L.topY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.glassTopY, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_glass_scale_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
// Asset: usb_thumb_drive | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade stylized USB 3.2 thumb drive showcase with articulated flip-back metal bail,
// sculpted USB-A connector with blue wafer & gold pins, dual 512px spec decals, and optional studio plinth.

export const meta = {
    id: 'usb_thumb_drive',
    name: 'USB Thumb Drive Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.62,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['web3d_showcase', 'product_display', 'swivel_guard'],
    sceneTags: ['usb', 'thumb_drive', 'flash_drive', 'storage', 'tech', 'gadget', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'titanium_blue',
            options: ['titanium_blue', 'midnight_obsidian', 'artisan_walnut']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.26, step: 0.02 },
        swivelOpen: { type: 'number', group: 'state', default: 0.72, min: 0.0, max: 1.0, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Titanium USB 3.2 Showcase',
            values: { colorway: 'titanium_blue', accentColor: '', bodyThickness: 0.20, swivelOpen: 0.72, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Obsidian Drive',
            values: { colorway: 'midnight_obsidian', accentColor: '', bodyThickness: 0.16, swivelOpen: 0.24, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Artisan Walnut Collector',
            values: { colorway: 'artisan_walnut', accentColor: '', bodyThickness: 0.26, swivelOpen: 0.88, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Transfer',
            values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', bodyThickness: 0.22, swivelOpen: 0.72, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sealed Travel Mode',
            values: { colorway: 'titanium_blue', accentColor: '#FF9E2C', bodyThickness: 0.24, swivelOpen: 0.0, hasPedestal: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['wireless_earbuds_case', 'portable_ssd_drive', 'smartwatch_stand', 'mechanical_keypad_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_blue', 'midnight_obsidian', 'artisan_walnut'], 'titanium_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.16, 0.26, 0.20);
    const swivelOpen = clamp(options.swivelOpen, 0.0, 1.0, 0.72);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, swivelOpen, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        titanium_blue: {
            body: '#D8E1EB',
            steel: '#B8C4D0',
            grip: '#2B313C',
            plinth: '#232832',
            wafer: '#2F6FD6',
            brass: '#D4A24C',
            glow: '#00E5FF',
            bodyRough: 0.40,
            bodyMetal: 0.18,
            capacityText: '256 GB'
        },
        midnight_obsidian: {
            body: '#323945',
            steel: '#9AA6B4',
            grip: '#1E232B',
            plinth: '#1C2028',
            wafer: '#2F6FD6',
            brass: '#D4A24C',
            glow: '#00E5FF',
            bodyRough: 0.44,
            bodyMetal: 0.22,
            capacityText: '512 GB'
        },
        artisan_walnut: {
            body: '#9C6B3F',
            steel: '#C5CED8',
            grip: '#4A311E',
            plinth: '#2B2420',
            wafer: '#2F6FD6',
            brass: '#D9A74A',
            glow: '#FF9E2C',
            bodyRough: 0.70,
            bodyMetal: 0.04,
            capacityText: '128 GB'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const plinthH = 0.15 * S;
    const bodyW = 0.36 * S;
    const bodyH = 0.66 * S;
    const bodyD = bodyThickness * S;
    const bodyBotY = hasPedestal ? plinthH + 0.16 * S : 0.15 * S;
    const bodyCenterY = bodyBotY + bodyH * 0.5;
    const bodyTopY = bodyBotY + bodyH;
    const neckH = 0.052 * S;
    const plugW = 0.215 * S;
    const plugH = 0.225 * S;
    const plugD = 0.096 * S;
    const plugBaseY = bodyTopY + neckH - 0.022 * S;
    const plugCenterY = plugBaseY + plugH * 0.5;
    const plugTopY = plugBaseY + plugH;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.58 * S,
        bodyW,
        bodyH,
        bodyD,
        bodyBotY,
        bodyCenterY,
        bodyTopY,
        neckH,
        plugW,
        plugH,
        plugD,
        plugBaseY,
        plugCenterY,
        plugTopY,
        recessD: 0.036 * S,
        recessDepth: 0.018 * S,
        armOffsetX: bodyW * 0.5 + 0.028 * S,
        armThickX: 0.024 * S,
        armDepthZ: bodyD * 0.72,
        swivelPivotY: bodyCenterY + 0.02 * S,
        swivelTopClearY: plugTopY + 0.042 * S,
        swivelAngleRad: swivelOpen * (76 * Math.PI / 180),
        rBoss: 0.042 * S,
        rRing: 0.046 * S
    });

    const matBody = makeMat('mat_usb_body', colorway === 'artisan_walnut' ? 'wood_natural' : 'primary_surface', {
        color: pal.body,
        roughness: pal.bodyRough,
        metalness: pal.bodyMetal,
        hdrClearcoat: colorway === 'artisan_walnut' ? 0.15 : 0.55,
        microKind: colorway === 'artisan_walnut' ? 'wood' : 'panel_lines'
    });
    const matSteel = makeMat('mat_usb_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_usb_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGrip = makeMat('mat_usb_grip', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.86,
        metalness: 0.03,
        microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_usb_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matWafer = makeMat('mat_usb_wafer', 'primary_surface', {
        color: pal.wafer,
        roughness: 0.18,
        metalness: 0.06,
        hdrClearcoat: 0.60
    });
    const matDarkCavity = makeMat('mat_usb_cavity', 'secondary_trim', {
        color: '#171B22',
        roughness: 0.88,
        metalness: 0.04
    });
    const matLed = makeMat('mat_usb_led', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matLed, { pulseHz: 0.85, pulseAmpRange: [0.35, 1.0] });

    const matFrontDecal = makeCanvasDecal('mat_usb_front_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);

        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.5, h * 0.44);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.34);
        ctx2d.lineTo(w * 0.34, h * 0.26);
        ctx2d.moveTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.66, h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, 16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.26, 11, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillRect(w * 0.62, h * 0.18, 22, 22);

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(pal.capacityText, w * 0.5, h * 0.72, w - 64);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('USB 3.2 GEN2', w * 0.5, h * 0.87, w - 64);
    }, {
        width: 512,
        height: 512,
        roughness: 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });

    const matRearDecal = makeCanvasDecal('mat_usb_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#191E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#525964';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);

        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CE   FC   RoHS', w * 0.5, h * 0.30, w - 64);

        ctx2d.fillStyle = '#8A96A6';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('MODEL OP-320X', w * 0.5, h * 0.54, w - 64);
        ctx2d.fillText('5V === 500mA', w * 0.5, h * 0.70, w - 64);

        ctx2d.fillStyle = '#DCE4EC';
        for (let i = 0; i < 16; i++) {
            const bw = (i % 3 === 0) ? 12 : 6;
            ctx2d.fillRect(72 + i * 23, h * 0.78, bw, 54);
        }
    }, { width: 512, height: 384, roughness: 0.38 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_usb_body) {
            matByName.mat_usb_body.color.set(p.body);
            matByName.mat_usb_body.roughness = p.bodyRough;
            matByName.mat_usb_body.metalness = p.bodyMetal;
        }
        if (matByName.mat_usb_steel) matByName.mat_usb_steel.color.set(p.steel);
        if (matByName.mat_usb_grip) matByName.mat_usb_grip.color.set(p.grip);
        if (matByName.mat_usb_plinth) matByName.mat_usb_plinth.color.set(p.plinth);
        if (matByName.mat_usb_brass) matByName.mat_usb_brass.color.set(p.brass);
        if (matByName.mat_usb_led) {
            matByName.mat_usb_led.color.set(g);
            setDayEmissive(matByName.mat_usb_led, g, 0.35);
            setNightEmissive(matByName.mat_usb_led, g, 1.55);
        }
    });

    // ---- 1. Optional Studio Showcase Pedestal & Dock Cradle ----
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, L.smooth),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh(
            'showcase_plinth_trim',
            makeRoundedBox(L.plinthW * 0.94, 0.022 * S, L.plinthD * 0.92, 0.010 * S, 2, L.smooth),
            matSteel
        );
        plinthTrim.position.set(0, L.plinthH + 0.004 * S, 0);
        animGroup.add(plinthTrim);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, L.smooth),
            matSteel
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_usb_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('USB 3.2 PRO', 36, h * 0.46, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 32px monospace';
            ctx2d.fillText(`${pal.capacityText} · 420 MB/s`, 36, h * 0.78, w - 72);
        }, {
            width: 512,
            height: 160,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.068 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const cradleBase = markNamedPart(makeMesh(
            'showcase_cradle_base',
            makeRoundedBox(L.bodyW + 0.09 * S, 0.042 * S, L.bodyD + 0.09 * S, 0.014 * S, 2, L.smooth),
            matSteel
        ));
        cradleBase.position.set(0, L.plinthH + 0.022 * S, 0);
        animGroup.add(cradleBase);

        const jawH = (L.bodyBotY + 0.075 * S) - (L.plinthH + 0.020 * S);
        const jawGeo = makeRoundedBox(0.044 * S, jawH, L.bodyD * 0.72, 0.012 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            const jaw = makeMesh(`showcase_cradle_jaw_${sx > 0 ? 'l' : 'r'}`, jawGeo, matSteel);
            jaw.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.plinthH + 0.020 * S + jawH * 0.5, 0);
            animGroup.add(jaw);
        }
        jawGeo.dispose();
    }

    // ---- 2. Main USB Thumb Drive Body, Recessed Bays & Decals ----
    const bodyMesh = markNamedPart(makeMesh(
        'usb_body_shell',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.042 * S, 3, 2.6),
        matBody
    ));
    bodyMesh.position.set(0, L.bodyCenterY, 0);
    animGroup.add(bodyMesh);

    const frontRecess = markNamedPart(makeMesh(
        'usb_front_recess',
        makeRecessedPanel(L.bodyW * 0.76, L.bodyH * 0.56, L.recessD, 0.022 * S, L.recessDepth, 0.006 * S),
        matGrip
    ));
    frontRecess.position.set(0, L.bodyCenterY - 0.035 * S, L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(frontRecess);

    mountSurfaceDecal('usb_front_decal', frontRecess, matFrontDecal, [L.bodyW * 0.60, L.bodyH * 0.44], {
        face: '+z',
        insideRecess: true,
        recessDepth: L.recessDepth,
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const rearRecess = markNamedPart(makeMesh(
        'usb_rear_recess',
        makeRecessedPanel(L.bodyW * 0.74, L.bodyH * 0.46, L.recessD, 0.020 * S, L.recessDepth, 0.006 * S),
        matGrip
    ));
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.bodyCenterY - 0.025 * S, -(L.bodyD * 0.5 + 0.006 * S));
    animGroup.add(rearRecess);

    mountSurfaceDecal('usb_rear_decal', rearRecess, matRearDecal, [L.bodyW * 0.58, L.bodyH * 0.34], {
        face: '-z',
        insideRecess: true,
        recessDepth: L.recessDepth,
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const gripRailGeo = makeRoundedBox(0.024 * S, L.bodyH * 0.58, L.bodyD * 0.56, 0.008 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`usb_side_grip_${sx > 0 ? 'l' : 'r'}`, gripRailGeo, matGrip);
        rail.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), L.bodyCenterY - 0.03 * S, 0);
        animGroup.add(rail);
    }
    gripRailGeo.dispose();

    // ---- 3. Upper Shoulder Activity LED Core ----
    const ledY = L.bodyCenterY + L.bodyH * 0.35;
    const ledBezel = makeMesh(
        'usb_led_bezel',
        makeRoundedBox(0.135 * S, 0.044 * S, 0.028 * S, 0.010 * S, 2, L.smooth),
        matSteel
    );
    ledBezel.position.set(0, ledY, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(ledBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, ledY, L.bodyD * 0.5 + 0.018 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.9 }
    }));
    const ledGem = makeMesh(
        'usb_core_led',
        bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.096 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.2))),
        matLed,
        false
    );
    corePivot.add(ledGem);

    // ---- 4. Top USB-A 3.2 Connector Assembly ----
    const neckCollar = markNamedPart(makeMesh(
        'usb_neck_collar',
        makeRoundedBox(L.plugW + 0.055 * S, L.neckH, L.plugD + 0.045 * S, 0.014 * S, 2, L.smooth),
        matGrip
    ));
    neckCollar.position.set(0, L.bodyTopY + L.neckH * 0.5 - 0.014 * S, 0);
    animGroup.add(neckCollar);

    const connectorShell = markNamedPart(makeMesh(
        'usb_connector_shell',
        makeRoundedBox(L.plugW, L.plugH, L.plugD, 0.012 * S, 2, 2.4),
        matSteel
    ));
    connectorShell.position.set(0, L.plugCenterY, 0);
    animGroup.add(connectorShell);

    const portCavity = makeMesh(
        'usb_connector_cavity',
        makeRecessedPanel(L.plugW * 0.88, 0.038 * S, L.plugD * 0.84, 0.014 * S, 0.024 * S, 0.004 * S, { upAxis: '+y' }),
        matDarkCavity
    );
    portCavity.position.set(0, L.plugTopY - 0.010 * S, 0);
    animGroup.add(portCavity);

    const tongueWafer = markNamedPart(makeMesh(
        'usb_tongue_wafer',
        makeRoundedBox(L.plugW * 0.72, 0.036 * S, L.plugD * 0.24, 0.004 * S, 2, 2.2),
        matWafer
    ));
    tongueWafer.position.set(0, L.plugTopY - 0.012 * S, -L.plugD * 0.16);
    animGroup.add(tongueWafer);

    const pinGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.0);
    for (let i = 0; i < 4; i++) {
        const px = (-0.054 + i * 0.036) * S;
        const pin = makeMesh(`usb_pin_${i + 1}`, pinGeo, matBrass);
        pin.position.set(px, L.plugTopY - 0.008 * S, -L.plugD * 0.03);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const slotGeo = makeRoundedBox(0.042 * S, 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.0);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const slot = makeMesh(`usb_port_slot_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, slotGeo, matDarkCavity);
            slot.position.set(sx * 0.052 * S, L.plugCenterY + 0.024 * S, sz * (L.plugD * 0.5 - 0.002 * S));
            animGroup.add(slot);
        }
    }
    slotGeo.dispose();

    // ---- 5. Lower End-Cap, Lanyard Arch & Keychain Split Ring ----
    const endcap = markNamedPart(makeMesh(
        'usb_endcap_base',
        makeRoundedBox(L.bodyW * 0.92, 0.056 * S, L.bodyD * 0.92, 0.018 * S, 2, L.smooth),
        matSteel
    ));
    endcap.position.set(0, L.bodyBotY - 0.010 * S, 0);
    animGroup.add(endcap);

    const archTopY = L.bodyBotY - 0.014 * S;
    const archBotY = L.bodyBotY - 0.105 * S;
    const archPts = [
        [-0.068 * S, archTopY, 0],
        [-0.066 * S, archTopY - 0.058 * S, 0],
        [-0.036 * S, archBotY, 0],
        [0, archBotY - 0.006 * S, 0],
        [0.036 * S, archBotY, 0],
        [0.066 * S, archTopY - 0.058 * S, 0],
        [0.068 * S, archTopY, 0]
    ];
    const lanyardArch = markNamedPart(makeMesh(
        'usb_lanyard_arch',
        makeTaperedTube(archPts, 0.016 * S, 20, 10, { profile: 'strap', aspect: 0.68, widthHint: [0, 0, 1], capEnds: true }),
        matSteel
    ));
    animGroup.add(lanyardArch);

    const keyringGeo = new THREE.TorusGeometry(L.rRing, 0.009 * S, 8, 22);
    const keyring = makeMesh('usb_keyring_torus', keyringGeo, matBrass);
    keyring.position.set(0, archBotY - L.rRing * 0.62, 0);
    keyring.rotation.y = Math.PI * 0.25;
    animGroup.add(keyring);
    keyringGeo.dispose();

    // ---- 6. Articulated Flip-Back Metal Swivel Bail (`swivel_pivot`) ----
    const bossGeo = new THREE.CylinderGeometry(L.rBoss, L.rBoss, 0.034 * S, 16);
    bossGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const boss = makeMesh(`usb_pivot_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matBrass);
        boss.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.swivelPivotY, 0);
        animGroup.add(boss);
    }
    bossGeo.dispose();

    const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.swivelPivotY, 0], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-125, 0] }
    }));
    const swivelOffset = makeOffsetGroup(swivelPivot, 'swivel_offset', { rot: [-L.swivelAngleRad, 0, 0] });

    const armSpanY = L.swivelTopClearY - L.swivelPivotY;
    const armTotalH = armSpanY + 0.055 * S;
    const armGeo = makeRoundedBox(L.armThickX, armTotalH, L.armDepthZ, 0.010 * S, 2, L.smooth);
    const dimpleGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.018 * S, 12);
    dimpleGeo.rotateZ(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const arm = markNamedPart(makeMesh(`swivel_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matSteel));
        arm.position.set(sx * L.armOffsetX, armSpanY * 0.5 - 0.018 * S, 0);
        swivelOffset.add(arm);

        const dimple = makeMesh(`swivel_dimple_${sx > 0 ? 'l' : 'r'}`, dimpleGeo, matBrass);
        dimple.position.set(sx * (L.armOffsetX + L.armThickX * 0.45), 0, 0);
        swivelOffset.add(dimple);
    }
    armGeo.dispose();
    dimpleGeo.dispose();

    const bridgeW = L.armOffsetX * 2 + L.armThickX;
    const swivelBridge = markNamedPart(makeMesh(
        'swivel_top_bridge',
        makeRoundedBox(bridgeW, 0.032 * S, L.armDepthZ * 1.04, 0.012 * S, 3, L.smooth),
        matSteel
    ));
    swivelBridge.position.set(0, armSpanY + 0.008 * S, 0);
    swivelOffset.add(swivelBridge);

    const ridgeGeo = makeRoundedBox(bridgeW * 0.62, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.0);
    for (const sz of [-1, 1]) {
        const ridge = makeMesh(`swivel_grip_ridge_${sz > 0 ? 'f' : 'b'}`, ridgeGeo, matGrip);
        ridge.position.set(0, armSpanY + 0.024 * S, sz * (L.armDepthZ * 0.22));
        swivelOffset.add(ridge);
    }
    ridgeGeo.dispose();

    // ---- 7. Sockets, Collider & Finalization ----
    addSocket('label_anchor', animGroup, [0, L.plugTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('custom_usb_port', animGroup, [0, L.plugTopY, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_usb_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
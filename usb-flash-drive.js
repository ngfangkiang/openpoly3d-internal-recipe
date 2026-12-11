// Asset: usb_flash_drive | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade USB 3.2 flash drive showcase with hollow USB-A plug, articulated swivel U-clip, and glowing status core.

export const meta = {
    id: 'usb_flash_drive',
    name: 'USB Flash Drive Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'swivel_mechanism'],
    sceneTags: ['usb', 'flash_drive', 'tech', 'electronics', 'storage', 'ecommerce', 'product', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'anodized_silver', options: ['anodized_silver', 'midnight_obsidian', 'studio_cobalt', 'champagne_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        hasSwivelClip: { type: 'boolean', group: 'structure', default: true },
        hasKeyringLoop: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Anodized Silver Pro', values: { colorway: 'anodized_silver', accentColor: '', bodyThickness: 0.18, hasSwivelClip: true, hasKeyringLoop: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Capless Obsidian', values: { colorway: 'midnight_obsidian', accentColor: '', bodyThickness: 0.14, hasSwivelClip: false, hasKeyringLoop: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Champagne Edition', values: { colorway: 'champagne_gold', accentColor: '', bodyThickness: 0.24, hasSwivelClip: true, hasKeyringLoop: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Cobalt', values: { colorway: 'studio_cobalt', accentColor: '#00E5FF', bodyThickness: 0.18, hasSwivelClip: true, hasKeyringLoop: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Obsidian Keychain Stick', values: { colorway: 'midnight_obsidian', accentColor: '#FF9E2C', bodyThickness: 0.20, hasSwivelClip: false, hasKeyringLoop: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wireless_earbuds_case', 'portable_ssd_drive', 'usb_c_hub_dock', 'mechanical_keycap_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['anodized_silver', 'midnight_obsidian', 'studio_cobalt', 'champagne_gold'], 'anodized_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.14, 0.24, 0.18);
    const hasSwivelClip = options.hasSwivelClip !== undefined ? Boolean(options.hasSwivelClip) : true;
    const hasKeyringLoop = options.hasKeyringLoop !== undefined ? Boolean(options.hasKeyringLoop) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, hasSwivelClip, hasKeyringLoop, nightMode, scale: S });

    const PALETTES = {
        anodized_silver: { body: '#D5DDE6', steel: '#B8C4D0', plinth: '#252A34', grip: '#3A414A', tongue: '#2F6FD6', glow: '#00E5FF' },
        midnight_obsidian: { body: '#2E3440', steel: '#9AA6B4', plinth: '#1E222A', grip: '#464E5C', tongue: '#2F6FD6', glow: '#FF9E2C' },
        studio_cobalt: { body: '#2F6FD6', steel: '#C2CDD8', plinth: '#202632', grip: '#25395A', tongue: '#00B8D9', glow: '#00E5FF' },
        champagne_gold: { body: '#D9BC8C', steel: '#C7CFD9', plinth: '#2B2420', grip: '#5C4A38', tongue: '#2F6FD6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.anodized_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = 0.14 * S;
    const cradleH = 0.12 * S;
    const bodyW = 0.36 * S;
    const bodyH = 0.58 * S;
    const bodyD = bodyThickness * S;
    const bodyBotY = plinthH + cradleH - 0.002 * S;
    const bodyCenterY = bodyBotY + bodyH * 0.5;
    const bodyTopY = bodyBotY + bodyH;
    const plugW = 0.23 * S;
    const plugH = 0.25 * S;
    const plugD = 0.106 * S;
    const plugWall = 0.014 * S;
    const plugBotY = bodyTopY + 0.020 * S;
    const plugCenterY = plugBotY + plugH * 0.5;
    const plugTopY = plugBotY + plugH;
    const pivotY = bodyCenterY + 0.04 * S;

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.58 * S,
        cradleH,
        bodyW,
        bodyH,
        bodyD,
        bodyBotY,
        bodyCenterY,
        bodyTopY,
        plugW,
        plugH,
        plugD,
        plugWall,
        plugBotY,
        plugCenterY,
        plugTopY,
        pivotY,
        rRivet: 0.064 * S,
        rCore: 0.038 * S,
        rKeyring: 0.072 * S,
        hasSwivelClip: hasSwivelClip ? 1 : 0,
        hasKeyringLoop: hasKeyringLoop ? 1 : 0
    });

    const matBody = makeMat('mat_usb_body', 'primary_surface', {
        color: pal.body, roughness: 0.32, metalness: 0.28, hdrMetalness: 0.72, hdrClearcoat: 0.55, microKind: 'metal'
    });
    const matSteel = makeMat('mat_usb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matGold = makeMat('mat_usb_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matPlinth = makeMat('mat_usb_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_usb_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matTongue = makeMat('mat_usb_tongue', 'secondary_trim', {
        color: pal.tongue, roughness: 0.42, metalness: 0.06
    });
    const matDarkHole = makeMat('mat_usb_recess_dark', 'stone_mineral', {
        color: '#141820', roughness: 0.88, metalness: 0.02
    });
    const matGlass = makeMat('mat_usb_lens_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_usb_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.anodized_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_usb_body) matByName.mat_usb_body.color.set(p.body);
        if (matByName.mat_usb_steel) matByName.mat_usb_steel.color.set(p.steel);
        if (matByName.mat_usb_plinth) matByName.mat_usb_plinth.color.set(p.plinth);
        if (matByName.mat_usb_grip) matByName.mat_usb_grip.color.set(p.grip);
        if (matByName.mat_usb_tongue) matByName.mat_usb_tongue.color.set(p.tongue);
        if (matByName.mat_usb_led) {
            matByName.mat_usb_led.color.set(g);
            setDayEmissive(matByName.mat_usb_led, g, 0.35);
            setNightEmissive(matByName.mat_usb_led, g, 1.55);
        }
    });

    // ---- 1. Showcase Plinth & Spec Plaque ----
    const plinth = markNamedPart(makeMesh('usb_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTier = makeMesh('usb_plinth_tier_ring', makeRoundedBox(L.plinthW - 0.08 * S, 0.028 * S, L.plinthD - 0.08 * S, 0.014 * S, 2, roleProfile.smoothness), matSteel);
    plinthTier.position.set(0, L.plinthH + 0.006 * S, 0);
    animGroup.add(plinthTier);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`usb_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.009 * S, 2, 2.5), matSteel);
            foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }

    const plinthRearVent = makeMesh('usb_plinth_rear_vent', makeRecessedPanel(L.plinthW * 0.48, L.plinthH * 0.52, 0.032 * S, 0.016 * S, 0.016 * S, 0.005 * S), matGrip);
    plinthRearVent.rotation.y = Math.PI;
    plinthRearVent.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(plinthRearVent);

    const plaqueBezel = markNamedPart(makeMesh('usb_plaque_bezel', makeRoundedBox(0.36 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6), matSteel));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_usb_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('USB 3.2 GEN2', 36, 68, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('256 GB  ·  10 Gbps', 36, 122, w - 72);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('usb_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // ---- 2. Display Cradle ----
    const cradleRiser = markNamedPart(makeMesh('usb_cradle_riser', makeRoundedBox(L.bodyW + 0.06 * S, L.cradleH, L.bodyD + 0.06 * S, 0.024 * S, 2, 2.5), matGrip));
    cradleRiser.position.set(0, L.plinthH + L.cradleH * 0.5 + 0.008 * S, 0);
    animGroup.add(cradleRiser);

    const cradleCollarBot = makeMesh('usb_cradle_collar_bot', makeRoundedBox(L.bodyW + 0.11 * S, 0.028 * S, L.bodyD + 0.11 * S, 0.012 * S, 2, 2.5), matSteel);
    cradleCollarBot.position.set(0, L.plinthH + 0.024 * S, 0);
    const cradleCollarTop = makeMesh('usb_cradle_collar_top', makeRoundedBox(L.bodyW + 0.08 * S, 0.026 * S, L.bodyD + 0.08 * S, 0.010 * S, 2, 2.5), matSteel);
    cradleCollarTop.position.set(0, L.bodyBotY + 0.008 * S, 0);
    animGroup.add(cradleCollarBot, cradleCollarTop);

    // ---- 3. USB Flash Drive Main Body ----
    const bodyShell = markNamedPart(makeMesh('usb_body_shell', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.042 * S, 3, 2.6), matBody));
    bodyShell.position.set(0, L.bodyCenterY, 0);
    animGroup.add(bodyShell);

    const frontRecess = makeMesh('usb_front_recess', makeRecessedPanel(L.bodyW * 0.72, L.bodyH * 0.56, 0.028 * S, 0.020 * S, 0.014 * S, 0.005 * S), matGrip);
    frontRecess.position.set(0, L.bodyCenterY - 0.05 * S, L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(frontRecess);

    const matFrontBadge = makeCanvasDecal('mat_usb_front_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = '#E8EEF5';
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.lineWidth = 12;
        const cx = w * 0.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.62);
        ctx2d.lineTo(cx, h * 0.22);
        ctx2d.moveTo(cx, h * 0.50);
        ctx2d.lineTo(cx - 56, h * 0.38);
        ctx2d.moveTo(cx, h * 0.44);
        ctx2d.lineTo(cx + 56, h * 0.32);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(cx, h * 0.66, 20, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.14);
        ctx2d.lineTo(cx - 22, h * 0.24);
        ctx2d.lineTo(cx + 22, h * 0.24);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillRect(cx - 72, h * 0.33, 28, 28);
        ctx2d.beginPath();
        ctx2d.arc(cx + 56, h * 0.30, 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('256 GB', cx, h * 0.86, w - 64);
    }, { width: 320, height: 384, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });
    mountSurfaceDecal('usb_front_label', frontRecess, matFrontBadge, [L.bodyW * 0.56, L.bodyH * 0.44], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearRecess = makeMesh('usb_rear_recess', makeRecessedPanel(L.bodyW * 0.68, L.bodyH * 0.50, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S), matGrip);
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.bodyCenterY - 0.04 * S, -L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(rearRecess);

    const matRearSpec = makeCanvasDecal('mat_usb_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B202A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6B7686';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#C8D2DE';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('MODEL: OP3D-256', 32, 74, w - 64);
        ctx2d.font = '26px sans-serif';
        ctx2d.fillText('5V DC · 500mA MAX', 32, 128, w - 64);
        ctx2d.fillText('CE  FC  RoHS', 32, 184, w - 64);
        for (let i = 0; i < 14; i++) {
            ctx2d.fillRect(34 + i * 18, 224, i % 3 === 0 ? 10 : 5, 58);
        }
    }, { width: 320, height: 320 });
    mountSurfaceDecal('usb_rear_label', rearRecess, matRearSpec, [L.bodyW * 0.52, L.bodyH * 0.38], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Side knurled grip pads + horizontal ribs
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pad = makeMesh(`usb_side_grip_${tag}`, makeRoundedBox(0.022 * S, L.bodyH * 0.62, L.bodyD * 0.64, 0.008 * S, 2, 2.4), matGrip);
        pad.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.bodyCenterY - 0.02 * S, 0);
        animGroup.add(pad);

        for (let i = 0; i < 3; i++) {
            const ribY = L.bodyCenterY - 0.11 * S + i * 0.09 * S;
            const rib = makeMesh(`usb_grip_rib_${tag}_${i}`, makeRoundedBox(0.016 * S, 0.020 * S, L.bodyD * 0.52, 0.006 * S, 2, 2.4), matSteel);
            rib.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), ribY, 0);
            animGroup.add(rib);
        }
    }

    // ---- 4. Activity LED Window & Spinning Data Core (`core_pivot`) ----
    const ledY = L.bodyTopY - 0.088 * S;
    const ledBezel = makeMesh('usb_led_bezel', makeRoundedBox(0.11 * S, 0.096 * S, 0.026 * S, 0.024 * S, 2, 2.6), matSteel);
    ledBezel.position.set(0, ledY, L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(ledBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, ledY, L.bodyD * 0.5 + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.9 }
    }));
    corePivot.add(makeMesh('usb_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matLed, false));

    const ledLens = makeMesh('usb_led_lens', makeRoundedBox(0.086 * S, 0.074 * S, 0.018 * S, 0.016 * S, 2, 2.6), matGlass, false);
    ledLens.position.set(0, ledY, L.bodyD * 0.5 + 0.016 * S);
    animGroup.add(ledLens);

    for (const sz of [-1, 1]) {
        const strip = makeMesh(`usb_led_strip_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.bodyW * 0.56, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.4), matLed, false);
        strip.position.set(0, L.bodyTopY - 0.022 * S, sz * (L.bodyD * 0.5 - 0.001 * S));
        animGroup.add(strip);
    }

    // ---- 5. Top Shoulder Collar & Hollow USB-A Metal Plug ----
    const neckCollar = markNamedPart(makeMesh('usb_neck_collar', makeRoundedBox(L.plugW + 0.056 * S, 0.044 * S, L.plugD + 0.048 * S, 0.014 * S, 2, 2.5), matGrip));
    neckCollar.position.set(0, L.bodyTopY + 0.012 * S, 0);
    animGroup.add(neckCollar);

    const wallFront = makeMesh('usb_plug_wall_f', makeRoundedBox(L.plugW, L.plugH, L.plugWall, 0.004 * S, 2, 2.4), matSteel);
    wallFront.position.set(0, L.plugCenterY, L.plugD * 0.5 - L.plugWall * 0.5);
    const wallBack = makeMesh('usb_plug_wall_b', makeRoundedBox(L.plugW, L.plugH, L.plugWall, 0.004 * S, 2, 2.4), matSteel);
    wallBack.position.set(0, L.plugCenterY, -(L.plugD * 0.5 - L.plugWall * 0.5));
    const sideDepth = L.plugD - L.plugWall * 2.02;
    const wallLeft = makeMesh('usb_plug_wall_l', makeRoundedBox(L.plugWall, L.plugH, sideDepth, 0.004 * S, 2, 2.4), matSteel);
    wallLeft.position.set(L.plugW * 0.5 - L.plugWall * 0.5, L.plugCenterY, 0);
    const wallRight = makeMesh('usb_plug_wall_r', makeRoundedBox(L.plugWall, L.plugH, sideDepth, 0.004 * S, 2, 2.4), matSteel);
    wallRight.position.set(-(L.plugW * 0.5 - L.plugWall * 0.5), L.plugCenterY, 0);
    const plugFloor = makeMesh('usb_plug_floor', makeRoundedBox(L.plugW - L.plugWall * 2.04, 0.026 * S, sideDepth - 0.004 * S, 0.003 * S, 1, 2.2), matDarkHole);
    plugFloor.position.set(0, L.plugBotY + 0.014 * S, 0);
    animGroup.add(wallFront, wallBack, wallLeft, wallRight, plugFloor);

    // Signature USB-A square latch cutouts on both +Z and -Z faces
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const hole = makeMesh(`usb_plug_hole_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.044 * S, 0.010 * S, 0.004 * S, 1, 2.2), matDarkHole);
            hole.position.set(sx * 0.056 * S, L.plugCenterY + 0.022 * S, sz * (L.plugD * 0.5 + 0.001 * S));
            animGroup.add(hole);
        }
    }

    // Internal USB 3.0 tongue + 4 gold contact pins
    const tongueH = L.plugH - 0.020 * S;
    const tongueZ = -0.018 * S;
    const tongue = markNamedPart(makeMesh('usb_plug_tongue', makeRoundedBox(L.plugW - L.plugWall * 2.5, tongueH, 0.024 * S, 0.004 * S, 2, 2.4), matTongue));
    tongue.position.set(0, L.plugBotY + tongueH * 0.5 + 0.008 * S, tongueZ);
    animGroup.add(tongue);

    for (let i = 0; i < 4; i++) {
        const px = (-1.5 + i) * 0.040 * S;
        const pin = makeMesh(`usb_plug_pin_${i}`, makeRoundedBox(0.022 * S, tongueH * 0.72, 0.008 * S, 0.002 * S, 1, 2.2), matGold);
        pin.position.set(px, L.plugCenterY + 0.012 * S, tongueZ + 0.013 * S);
        animGroup.add(pin);
    }

    // ---- 6. Articulated Swivel Metal U-Clip (`cap_pivot`) ----
    if (hasSwivelClip) {
        const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', animGroup, [0, L.pivotY, 0], {
            role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
        }));
        const capOffset = makeOffsetGroup(capPivot, 'cap_offset', { rot: [0, 0, -1.92] });

        const clipGapZ = L.bodyD * 0.5 + 0.022 * S;
        const clipThick = 0.018 * S;
        const clipArmW = 0.28 * S;
        const clipArmLen = (L.plugTopY + 0.042 * S) - L.pivotY;

        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const arm = makeMesh(`usb_clip_arm_${tag}`, makeRoundedBox(clipArmW, clipArmLen, clipThick, 0.008 * S, 2, 2.5), matSteel);
            arm.position.set(0, clipArmLen * 0.5 - 0.036 * S, sz * clipGapZ);
            capOffset.add(arm);

            const accentRib = makeMesh(`usb_clip_rib_${tag}`, makeRoundedBox(clipArmW * 0.62, clipArmLen * 0.56, 0.008 * S, 0.003 * S, 2, 2.4), matGold);
            accentRib.position.set(0, clipArmLen * 0.52, sz * (clipGapZ + clipThick * 0.5 + 0.001 * S));
            capOffset.add(accentRib);

            const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, clipGapZ + clipThick * 0.6 - (L.bodyD * 0.5 - 0.016 * S), 18);
            rivetGeo.rotateX(Math.PI * 0.5);
            const rivet = makeMesh(`usb_clip_rivet_${tag}`, rivetGeo, matGold);
            rivet.position.set(0, 0, sz * (L.bodyD * 0.5 + (clipGapZ + clipThick * 0.6 - L.bodyD * 0.5) * 0.5));
            capPivot.add(rivet);
        }

        const archDepth = clipGapZ * 2 + clipThick * 0.96;
        const clipArch = makeMesh('usb_clip_arch', makeRoundedBox(clipArmW - 0.008 * S, 0.032 * S, archDepth, 0.012 * S, 2, 2.6), matSteel);
        clipArch.position.set(0, clipArmLen - 0.032 * S, 0);
        capOffset.add(clipArch);
    }

    // ---- 7. Optional Keyring Loop & Capacity Charm ----
    if (hasKeyringLoop) {
        const eyeY = L.bodyBotY + 0.11 * S;
        const eyelet = makeMesh('usb_lanyard_eyelet', makeRoundedBox(0.056 * S, 0.058 * S, 0.056 * S, 0.014 * S, 2, 2.5), matSteel);
        eyelet.position.set(-(L.bodyW * 0.5 + 0.012 * S), eyeY, 0);
        animGroup.add(eyelet);

        const ringCx = -(L.bodyW * 0.5 + 0.022 * S + L.rKeyring);
        const ringPts = [];
        const segs = 12;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            ringPts.push([ringCx + Math.cos(a) * L.rKeyring, eyeY + Math.sin(a) * L.rKeyring, 0]);
        }
        const keyringGeo = makeTaperedTube(ringPts, 0.013 * S, 24, 10, { closed: true, widthHint: [0, 0, 1] });
        const keyring = markNamedPart(makeMesh('usb_keyring_loop', keyringGeo, matSteel));
        animGroup.add(keyring);

        const charm = makeMesh('usb_charm_tag', makeRoundedBox(0.068 * S, 0.11 * S, 0.022 * S, 0.008 * S, 2, 2.5), matGold);
        charm.position.set(ringCx - L.rKeyring * 0.65, eyeY - L.rKeyring - 0.036 * S, 0);
        charm.rotation.z = 0.24;
        animGroup.add(charm);
    }

    // ---- 8. Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.plugTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_usb_showcase_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
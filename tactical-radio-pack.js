// Asset: tactical_radio_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Back-mount tactical field radio pack (z=0 backplate -> +Z outer face) with conformed harness,
// articulated sway body, opening top control-deck lid, sliding power cell, folding whip antenna, and side PTT handset.

export const meta = {
    id: 'tactical_radio_pack',
    name: 'Tactical Radio Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_lid', 'folding_antenna', 'sliding_battery_module'],
    sceneTags: ['backpack', 'radio', 'tactical', 'scifi', 'military', 'comms', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'desert_sand', 'urban_specops'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasSideHandset: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Comms Ready', values: { colorway: 'ranger_olive', strapMode: 'worn', pauldronsTier: 2, hasSideHandset: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Recon Unit', values: { colorway: 'ranger_olive', strapMode: 'tucked', pauldronsTier: 1, hasSideHandset: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Desert Relay', values: { colorway: 'desert_sand', strapMode: 'worn', pauldronsTier: 3, hasSideHandset: true, openAmount: 0.4, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Active', values: { colorway: 'urban_specops', strapMode: 'worn', pauldronsTier: 2, hasSideHandset: true, openAmount: 0.8, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Mounted Relay Pod', values: { colorway: 'desert_sand', strapMode: 'tucked', pauldronsTier: 2, hasSideHandset: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_helmet_nvg', 'field_comms_handset', 'combat_utility_belt', 'scifi_recon_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'desert_sand', 'urban_specops'], 'ranger_olive');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasSideHandset = options.hasSideHandset !== undefined ? Boolean(options.hasSideHandset) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, hasSideHandset, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { body: '#4A5D44', armor: '#353F35', strap: '#5A4A36', metal: '#4B535C', brass: '#D4A24C', rubber: '#282C30', led: '#00E5FF', screenBg: '#0E2A26', screenFg: '#4CFFB5' },
        desert_sand: { body: '#B59B72', armor: '#7C6A50', strap: '#5A3A22', metal: '#525964', brass: '#D4A24C', rubber: '#2F2B28', led: '#FF9E2C', screenBg: '#2A1E0E', screenFg: '#FFB84D' },
        urban_specops: { body: '#3B424D', armor: '#262B33', strap: '#2D3138', metal: '#7D8A99', brass: '#C49A45', rubber: '#1F2329', led: '#FF3B6B', screenBg: '#161C2E', screenFg: '#54D6FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0
    });

    const backClear = Math.max(0.022, clr.backClearZ || 0.024);
    const packW = 0.34 * S;
    const packH = 0.44 * S;
    const packD = 0.17 * S;
    const frameThick = 0.024 * S;
    const swayY = 0.14 * S;
    const swayZ = backClear * S + frameThick * 0.5;
    const bodyCenterY = -0.14 * S;
    const bodyCenterZ = packD * 0.5 + 0.012 * S;
    const packTopY = bodyCenterY + packH * 0.5;
    const packBotY = bodyCenterY - packH * 0.5;
    const lidW = packW * 0.62;
    const lidD = packD * 0.80;
    const lidH = 0.032 * S;
    const lidX = 0.036 * S;
    const lidHingeY = packTopY + 0.008 * S;
    const lidHingeZ = bodyCenterZ - lidD * 0.46;
    const antennaX = -packW * 0.41;
    const antennaY = packTopY + 0.010 * S;
    const antennaZ = bodyCenterZ - packD * 0.18;
    const whipLen = 0.46 * S;
    const slideX = -packW * 0.5 - 0.026 * S;
    const slideY = bodyCenterY - 0.02 * S;
    const slideZ = bodyCenterZ - 0.006 * S;
    const slideStroke = 0.095 * S;

    const L = strictLayout({
        S,
        packW, packH, packD, frameThick,
        swayY, swayZ, bodyCenterY, bodyCenterZ,
        packTopY, packBotY,
        lidW, lidD, lidH, lidX, lidHingeY, lidHingeZ,
        antennaX, antennaY, antennaZ, whipLen,
        slideX, slideY, slideZ, slideStroke,
        strapX: Math.min(packW * 0.38, (clr.torsoHalfW || 0.155) * 0.82 * S),
        rKnob: 0.020 * S,
        rAntenna: 0.016 * S,
        rBeacon: 0.013 * S,
        rFlare: 0.022 * S
    });

    const matBody = makeMat('mat_radio_body', 'primary_surface', {
        color: pal.body, roughness: 0.76, metalness: 0.04, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_radio_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.54, metalness: 0.10, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matStrap = makeMat('mat_radio_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matMetal = makeMat('mat_radio_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_radio_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_radio_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_radio_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matLed = makeMat('mat_radio_led', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_radio_screen', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.screenFg;
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.screenFg;
        ctx.font = 'bold 46px monospace';
        ctx.fillText('148.625 MHz', 28, 76, w - 56);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('CH-04  ENC:AES  TX-OK', 28, 122, w - 56);
        for (let i = 0; i < 14; i++) {
            const barH = 22 + ((i * 29 + 17) % 68);
            ctx.fillRect(28 + i * 32, h - 24 - barH, 22, barH);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: pal.screenFg, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: pal.screenFg, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.screenFg, nightEmissiveIntensity: 1.25
    });

    const matStencil = makeCanvasDecal('mat_radio_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SIG-09', w * 0.5, 118, w - 60);
        ctx.font = 'bold 34px monospace';
        ctx.fillText('UHF // TAC', w * 0.5, 178, w - 60);
        ctx.fillRect(54, 202, w - 108, 10);
    }, {
        width: 256, height: 256, transparent: true, alphaTest: 0.25, roughness: 0.62, metalness: 0.05
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_radio_body) matByName.mat_radio_body.color.set(p.body);
        if (matByName.mat_radio_armor) matByName.mat_radio_armor.color.set(p.armor);
        if (matByName.mat_radio_strap) matByName.mat_radio_strap.color.set(p.strap);
        if (matByName.mat_radio_metal) matByName.mat_radio_metal.color.set(p.metal);
        if (matByName.mat_radio_brass) matByName.mat_radio_brass.color.set(p.brass);
        if (matByName.mat_radio_rubber) matByName.mat_radio_rubber.color.set(p.rubber);
        if (matByName.mat_radio_led) {
            matByName.mat_radio_led.color.set(p.led);
            setDayEmissive(matByName.mat_radio_led, p.led, 0.35);
            setNightEmissive(matByName.mat_radio_led, p.led, 1.55);
        }
        if (matByName.mat_radio_screen) {
            setDayEmissive(matByName.mat_radio_screen, p.screenFg, 0.35);
            setNightEmissive(matByName.mat_radio_screen, p.screenFg, 1.25);
        }
    });

    // ---- 1. Back-Mount Harness Frame & Straps (animGroup) ----
    const backFrame = markNamedPart(makeMesh(
        'pack_back_frame',
        makeRoundedBox(L.packW * 0.90, L.packH * 0.92, L.frameThick, 0.010 * S, 2, 2.4),
        matArmor
    ));
    backFrame.position.set(0, 0, L.frameThick * 0.5);
    animGroup.add(backFrame);

    for (const [idx, yOff] of [0.10 * S, -0.11 * S].entries()) {
        const cushion = makeMesh(
            `lumbar_pad_${idx + 1}`,
            makeRoundedBox(L.packW * 0.78, 0.095 * S, 0.018 * S, 0.008 * S, 2, 2.5),
            matRubber
        );
        cushion.position.set(0, yOff, 0.007 * S);
        animGroup.add(cushion);
    }

    const scaledEnv = {
        torsoHalfW: (clr.torsoHalfW || 0.16) * S,
        torsoDepth: (clr.torsoDepth || 0.22) * S,
        shoulderBridgeY: (clr.shoulderBridgeY || 0.24) * S,
        strapClearance: (clr.strapClearance || 0.018) * S
    };

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const topAnchor = [sgn * L.strapX, L.swayY + 0.04 * S, L.frameThick * 0.65];
        const botAnchor = [sgn * (L.strapX + 0.015 * S), -0.15 * S, L.frameThick * 0.65];

        const topBuckle = makeMesh(`strap_buckle_top_${tag}`, makeRoundedBox(0.046 * S, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.3), matMetal);
        topBuckle.position.set(topAnchor[0], topAnchor[1], topAnchor[2] + 0.006 * S);
        const botBuckle = makeMesh(`strap_buckle_bot_${tag}`, makeRoundedBox(0.046 * S, 0.030 * S, 0.022 * S, 0.006 * S, 2, 2.3), matMetal);
        botBuckle.position.set(botAnchor[0], botAnchor[1], botAnchor[2] + 0.006 * S);
        animGroup.add(topBuckle, botBuckle);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(scaledEnv, topAnchor, botAnchor, {
                mode: 'over_shoulder', strapWidth: 0.040 * S, strapThick: 0.011 * S,
                inBackMountSpace: true, zeroOrigin: false
            });
            animGroup.add(markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matStrap)));
        } else {
            const stowedLoop = makeMesh(
                `stowed_molle_loop_${tag}`,
                makeRoundedBox(0.042 * S, 0.18 * S, 0.014 * S, 0.005 * S, 2, 2.4),
                matStrap
            );
            stowedLoop.position.set(sgn * L.strapX, 0.01 * S, 0.009 * S);
            animGroup.add(stowedLoop);
        }
    }

    if (strapMode === 'worn') {
        const crossGeo = makeTorsoConformedStrap(
            scaledEnv,
            [-L.strapX, 0.04 * S, L.frameThick * 0.6],
            [L.strapX, -0.02 * S, L.frameThick * 0.6],
            { mode: 'cross_chest', strapWidth: 0.026 * S, strapThick: 0.009 * S, inBackMountSpace: true, zeroOrigin: false }
        );
        animGroup.add(makeMesh('chest_retainer_strap', crossGeo, matStrap));
    }

    // ---- 2. Main Articulated Pack Body (pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Structural mounting bridges between back frame & sway body
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `sway_mount_lug_${sgn < 0 ? 'l' : 'r'}`,
            [sgn * L.packW * 0.30, 0, -0.018 * S],
            [sgn * L.packW * 0.30, -0.02 * S, 0.028 * S],
            0.014 * S, matMetal, { embed: 0.012 * S, parent: packSwayPivot }
        );
    }

    const mainHull = markNamedPart(makeMesh(
        'radio_main_hull',
        makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.4),
        matBody
    ));
    mainHull.position.set(0, L.bodyCenterY, L.bodyCenterZ);
    packSwayPivot.add(mainHull);

    // Armored outer +Z faceplate & stencil decal
    const frontArmor = markNamedPart(makeMesh(
        'radio_front_armor',
        makeRoundedBox(L.packW * 0.88, L.packH * 0.44, 0.028 * S, 0.010 * S, 2, 2.3),
        matArmor
    ));
    frontArmor.position.set(0, L.bodyCenterY + L.packH * 0.16, L.bodyCenterZ + L.packD * 0.5 + 0.006 * S);
    packSwayPivot.add(frontArmor);

    mountSurfaceDecal('radio_unit_stencil', frontArmor, matStencil, [L.packW * 0.46, L.packW * 0.46], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.02 * S, 0]
    });

    // Lower +Z recessed speaker & heatsink bay
    const speakerBay = makeMesh(
        'radio_speaker_bay',
        makeRecessedPanel(L.packW * 0.80, L.packH * 0.32, 0.032 * S, 0.018 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' }),
        matArmor
    );
    speakerBay.position.set(0, L.bodyCenterY - L.packH * 0.24, L.bodyCenterZ + L.packD * 0.5 + 0.008 * S);
    packSwayPivot.add(speakerBay);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(
            `speaker_louver_${i + 1}`,
            makeRoundedBox(L.packW * 0.66, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.2),
            matMetal
        );
        louver.position.set(
            0,
            L.bodyCenterY - L.packH * 0.33 + i * 0.028 * S,
            L.bodyCenterZ + L.packD * 0.5 + 0.014 * S
        );
        packSwayPivot.add(louver);
    }

    // 4 chunky corner bumper guards
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bumper = makeMesh(
                `corner_bumper_${sx < 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
                makeRoundedBox(0.056 * S, 0.068 * S, L.packD * 0.94, 0.012 * S, 2, 2.4),
                matRubber
            );
            bumper.position.set(
                sx * (L.packW * 0.5 - 0.016 * S),
                L.bodyCenterY + sy * (L.packH * 0.5 - 0.022 * S),
                L.bodyCenterZ
            );
            packSwayPivot.add(bumper);
        }
    }

    // Upper-right status LED beacon cluster on front faceplate
    for (let i = 0; i < 2; i++) {
        const led = makeMesh(
            `front_status_led_${i + 1}`,
            makeRoundedBox(0.020 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.2),
            matLed,
            false
        );
        led.position.set(
            L.packW * 0.28,
            L.bodyCenterY + L.packH * 0.26 - i * 0.024 * S,
            L.bodyCenterZ + L.packD * 0.5 + 0.020 * S
        );
        packSwayPivot.add(led);
    }

    // Protective rear-top roll-bar grab handle (positioned cleanly behind lid hinge)
    const rollBar = makeMesh(
        'top_roll_handle',
        makeTaperedTube([
            [-0.08 * S, L.packTopY - 0.012 * S, L.bodyCenterZ - L.packD * 0.38],
            [-0.07 * S, L.packTopY + 0.044 * S, L.bodyCenterZ - L.packD * 0.44],
            [0.07 * S, L.packTopY + 0.044 * S, L.bodyCenterZ - L.packD * 0.44],
            [0.08 * S, L.packTopY - 0.012 * S, L.bodyCenterZ - L.packD * 0.38]
        ], 0.011 * S, 16, 8),
        matMetal
    );
    packSwayPivot.add(rollBar);

    // ---- 3. Recessed Top Control Deck (Visible When Lid Opens) ----
    const deckBay = makeMesh(
        'top_control_bay',
        makeRecessedPanel(L.lidW * 0.94, 0.032 * S, L.lidD * 0.90, 0.014 * S, 0.020 * S, 0.004 * S, { upAxis: '+y' }),
        matArmor
    );
    deckBay.position.set(L.lidX, L.packTopY - 0.006 * S, L.bodyCenterZ + 0.006 * S);
    packSwayPivot.add(deckBay);

    const screenBase = makeMesh(
        'lcd_screen_plate',
        makeRoundedBox(L.lidW * 0.56, 0.010 * S, L.lidD * 0.44, 0.002 * S, 2, 2.2),
        matRubber
    );
    screenBase.position.set(L.lidX - 0.022 * S, L.packTopY - 0.002 * S, L.bodyCenterZ + 0.016 * S);
    packSwayPivot.add(screenBase);

    mountSurfaceDecal('lcd_screen_decal', screenBase, matScreen, [L.lidW * 0.52, L.lidD * 0.40], {
        face: '+y', surfaceOffset: 0.0035, conformToSurface: false
    });

    const screenGlass = makeMesh(
        'lcd_screen_glass',
        makeRoundedBox(L.lidW * 0.54, 0.004 * S, L.lidD * 0.42, 0.0015 * S, 2, 2.1),
        matGlass,
        false
    );
    screenGlass.position.set(L.lidX - 0.022 * S, L.packTopY + 0.008 * S, L.bodyCenterZ + 0.016 * S);
    packSwayPivot.add(screenGlass);

    const knobProfile = [
        [0, 0], [L.rKnob, 0], [L.rKnob, 0.018 * S],
        [L.rKnob * 0.82, 0.024 * S], [0, 0.024 * S]
    ];
    for (let i = 0; i < 2; i++) {
        const knob = makeMesh(`tuning_knob_${i + 1}`, makeLatheProfile(knobProfile, 12), i === 0 ? matBrass : matMetal);
        knob.position.set(
            L.lidX + L.lidW * 0.28,
            L.packTopY - 0.004 * S,
            L.bodyCenterZ - 0.018 * S + i * 0.044 * S
        );
        packSwayPivot.add(knob);
    }

    // ---- 4. Articulated Top Control Lid (flap_lid_pivot) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [L.lidX, L.lidHingeY, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: 0
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', [-openAmount * 1.15, 0, 0], [0, 0, 0]);

    const lidShell = markNamedPart(makeMesh(
        'flap_lid_shell',
        makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.009 * S, 2, 2.4),
        matArmor
    ));
    lidShell.position.set(0, L.lidH * 0.48, L.lidD * 0.5);
    flapLidOffset.add(lidShell);

    const lidLatch = makeMesh(
        'flap_lid_latch',
        makeRoundedBox(0.048 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.3),
        matBrass
    );
    lidLatch.position.set(0, L.lidH * 0.15, L.lidD + 0.004 * S);
    flapLidOffset.add(lidLatch);

    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(
            `lid_hinge_knuckle_${sgn < 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.024 * S, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.3),
            matMetal
        );
        knuckle.position.set(sgn * L.lidW * 0.32, 0.004 * S, 0);
        flapLidOffset.add(knuckle);
    }

    // ---- 5. Sliding Modular Power Cell (pouch_slide_pivot - Prismatic Slide) ----
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [L.slideX, L.slideY, L.slideZ], {
        role: 'battery_slide', kind: 'prismatic_slide',
        axes: ['y'], limitsMeters: { y: [0, L.slideStroke] }, defaultOpenRatio: 0
    }));
    const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', [0, 0, 0], [0, openAmount * L.slideStroke * 0.85, 0]);

    const slideCell = markNamedPart(makeMesh(
        'power_cell_cartridge',
        makeRoundedBox(0.068 * S, 0.175 * S, 0.105 * S, 0.012 * S, 2, 2.4),
        matArmor
    ));
    pouchSlideOffset.add(slideCell);

    const cellHandle = makeMesh(
        'power_cell_pull_ring',
        makeRoundedBox(0.042 * S, 0.018 * S, 0.046 * S, 0.005 * S, 2, 2.3),
        matBrass
    );
    cellHandle.position.set(0, 0.095 * S, 0);
    pouchSlideOffset.add(cellHandle);

    for (let i = 0; i < 2; i++) {
        const bar = makeMesh(
            `power_cell_led_${i + 1}`,
            makeRoundedBox(0.008 * S, 0.016 * S, 0.032 * S, 0.002 * S, 2, 2.2),
            matLed,
            false
        );
        bar.position.set(-0.035 * S, 0.028 * S - i * 0.028 * S, 0);
        pouchSlideOffset.add(bar);
    }

    // Fixed rail bracket on -X side of hull embedding power cell
    const slideRail = makeMesh(
        'power_cell_rail',
        makeRoundedBox(0.032 * S, 0.21 * S, 0.118 * S, 0.008 * S, 2, 2.3),
        matMetal
    );
    slideRail.position.set(-L.packW * 0.5 + 0.002 * S, L.slideY, L.slideZ);
    packSwayPivot.add(slideRail);

    // ---- 6. Folding Whip Antenna (antenna_pivot on -X turret) ----
    const antennaBase = makeMesh(
        'antenna_turret_base',
        makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.028 * S, 0.016 * S],
            [0.022 * S, 0.030 * S], [0, 0.030 * S]
        ], 12),
        matMetal
    );
    antennaBase.position.set(L.antennaX, L.antennaY - 0.014 * S, L.antennaZ);
    packSwayPivot.add(antennaBase);

    const antennaPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', packSwayPivot, [L.antennaX, L.antennaY + 0.016 * S, L.antennaZ], {
        role: 'antenna_fold', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-90, 15] }, defaultOpenRatio: 0
    }));
    const antennaOffset = makeOffsetGroup(antennaPivot, 'antenna_offset', [-(1 - openAmount) * 0.14, 0, 0], [0, 0, 0]);

    const antennaBoot = makeMesh(
        'antenna_spring_boot',
        makeLatheProfile([
            [0, 0], [L.rAntenna, 0], [L.rAntenna * 0.9, 0.048 * S],
            [L.rAntenna * 0.65, 0.068 * S], [0, 0.068 * S]
        ], 10),
        matRubber
    );
    const antennaWhip = markNamedPart(makeMesh(
        'antenna_whip_mast',
        makeTaperedTube([
            [0, 0.055 * S, 0],
            [0, L.whipLen * 0.55, -0.008 * S],
            [0, L.whipLen, -0.022 * S]
        ], [0.0075 * S, 0.0052 * S, 0.0032 * S], 14, 8),
        matMetal
    ));
    const antennaBeacon = makeMesh(
        'antenna_tip_beacon',
        makeLatheProfile([
            [0, 0], [L.rBeacon, 0.008 * S], [L.rBeacon, 0.024 * S], [0, 0.032 * S]
        ], 10),
        matLed,
        false
    );
    antennaBeacon.position.set(0, L.whipLen - 0.006 * S, -0.022 * S);
    antennaOffset.add(antennaBoot, antennaWhip, antennaBeacon);

    // ---- 7. Asymmetric Right-Side PTT Handset & Flare Canister (hasSideHandset) ----
    if (hasSideHandset) {
        const rightX = L.packW * 0.5;
        const cradle = makeMesh(
            'handset_cradle',
            makeRoundedBox(0.036 * S, 0.12 * S, 0.062 * S, 0.008 * S, 2, 2.3),
            matMetal
        );
        cradle.position.set(rightX + 0.008 * S, L.bodyCenterY + 0.06 * S, L.bodyCenterZ + 0.01 * S);
        packSwayPivot.add(cradle);

        const handsetBody = markNamedPart(makeMesh(
            'tactical_ptt_handset',
            makeRoundedBox(0.046 * S, 0.155 * S, 0.044 * S, 0.012 * S, 2, 2.5),
            matRubber
        ));
        handsetBody.position.set(rightX + 0.032 * S, L.bodyCenterY + 0.065 * S, L.bodyCenterZ + 0.014 * S);
        handsetBody.rotation.z = -0.08;
        packSwayPivot.add(handsetBody);

        const pttButton = makeMesh(
            'handset_ptt_button',
            makeRoundedBox(0.014 * S, 0.044 * S, 0.020 * S, 0.004 * S, 2, 2.2),
            matBrass
        );
        pttButton.position.set(rightX + 0.054 * S, L.bodyCenterY + 0.070 * S, L.bodyCenterZ + 0.016 * S);
        packSwayPivot.add(pttButton);

        const coaxJack = makeMesh(
            'handset_coax_jack',
            makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.024 * S], [0, 0.024 * S]], 10),
            matBrass
        );
        coaxJack.rotation.z = -Math.PI * 0.5;
        coaxJack.position.set(rightX - 0.006 * S, L.bodyCenterY - 0.095 * S, L.bodyCenterZ + 0.018 * S);
        packSwayPivot.add(coaxJack);

        const cablePts = [
            [rightX + 0.034 * S, L.bodyCenterY - 0.005 * S, L.bodyCenterZ + 0.014 * S],
            [rightX + 0.068 * S, L.bodyCenterY - 0.055 * S, L.bodyCenterZ + 0.024 * S],
            [rightX + 0.056 * S, L.bodyCenterY - 0.112 * S, L.bodyCenterZ + 0.026 * S],
            [rightX + 0.012 * S, L.bodyCenterY - 0.095 * S, L.bodyCenterZ + 0.018 * S]
        ];
        packSwayPivot.add(makeMesh('handset_umbilical_cord', makeTaperedTube(cablePts, 0.007 * S, 16, 8), matRubber));

        const flareCanister = makeMesh(
            'signal_flare_canister',
            makeLatheProfile([
                [0, 0], [L.rFlare, 0], [L.rFlare, 0.11 * S],
                [L.rFlare * 0.78, 0.125 * S], [0, 0.125 * S]
            ], 12),
            matBrass
        );
        flareCanister.position.set(rightX + 0.022 * S, L.bodyCenterY - 0.195 * S, L.bodyCenterZ - 0.024 * S);
        packSwayPivot.add(flareCanister);
    }

    // ---- 8. Sockets & Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', packSwayPivot, [0, L.packTopY + 0.046 * S, L.bodyCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('slot_1', packSwayPivot, [L.packW * 0.5 + 0.02 * S, L.bodyCenterY, L.bodyCenterZ], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });

    addCollider({
        name: 'col_pack_frame', type: 'box', parentNode: animGroup,
        center: [0, 0, L.frameThick * 0.5],
        halfExtents: [L.packW * 0.46, L.packH * 0.46, L.frameThick * 0.7],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_radio_body', type: 'box', parentNode: packSwayPivot,
        center: [0, L.bodyCenterY, L.bodyCenterZ],
        halfExtents: [L.packW * 0.54, L.packH * 0.52, L.packD * 0.56],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_antenna_whip', type: 'capsule', parentNode: antennaOffset,
        center: [0, L.whipLen * 0.5, -0.010 * S],
        radius: 0.018 * S, height: L.whipLen, axis: 'y',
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
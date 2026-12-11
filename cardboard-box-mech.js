// Asset: cardboard_box_mech | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16B_combat_walker_mech) | Rig: biped_humanoid (lite_11 / standard_15)
// DIY corrugated cardboard mech with articulated box flaps, recessed cockpit hatch, knee pistons, and mailing-tube cannons.

export const meta = {
    id: 'cardboard_box_mech',
    name: 'Cardboard Box Mech',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'openable_cockpit', 'articulated_biped', 'diy_craft'],
    sceneTags: ['mech', 'cardboard', 'box', 'robot', 'diy', 'chibi', 'walker'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kraft_delivery', options: ['kraft_delivery', 'express_white', 'hazmat_crate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        hasTubeCannons: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Kraft Parcel Unit',
            values: { colorway: 'kraft_delivery', accentColor: '', armorBulk: 1.0, hasTubeCannons: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Mailer',
            values: { colorway: 'kraft_delivery', accentColor: '', armorBulk: 0.88, hasTubeCannons: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Freight Titan',
            values: { colorway: 'hazmat_crate', accentColor: '', armorBulk: 1.16, hasTubeCannons: true, openAmount: 0.3, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Express',
            values: { colorway: 'express_white', accentColor: '#00E5FF', armorBulk: 1.04, hasTubeCannons: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Bay Workshop',
            values: { colorway: 'express_white', accentColor: '#FF9E2C', armorBulk: 1.12, hasTubeCannons: false, openAmount: 0.9, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cardboard_drop_pod', 'duct_tape_shield', 'warehouse_pallet_fort', 'parcel_drone_scout'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildHumanoidRigTrunk, makeSkinnedLimb, buildVinylMittenHand,
        buildTelescopingPiston, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kraft_delivery', 'express_white', 'hazmat_crate'], 'kraft_delivery');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.88, 1.16, 1.0);
    const hasTubeCannons = options.hasTubeCannons !== undefined ? Boolean(options.hasTubeCannons) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasTubeCannons, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        kraft_delivery: {
            box: '#C69765',
            boxDark: '#9A6D41',
            tape: '#DFCA9F',
            frame: '#343B45',
            chrome: '#B8C4D0',
            rubber: '#262B33',
            labelBg: '#FFF6E5',
            labelInk: '#C93B4B',
            glow: '#FF9E2C'
        },
        express_white: {
            box: '#E6E1D6',
            boxDark: '#B8AEA0',
            tape: '#3B7DD8',
            frame: '#2E3540',
            chrome: '#C8D4E0',
            rubber: '#252A32',
            labelBg: '#FFFFFF',
            labelInk: '#2F6FD6',
            glow: '#00E5FF'
        },
        hazmat_crate: {
            box: '#CFA452',
            boxDark: '#8F6A2E',
            tape: '#E0B928',
            frame: '#2B3038',
            chrome: '#C4B388',
            rubber: '#22262C',
            labelBg: '#F6E6A8',
            labelInk: '#23272E',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.kraft_delivery;
    const glowHex = resolveHex(accentColor, pal.glow);

    const soleH = 0.11 * S;
    const upperLegLen = 0.46 * S;
    const lowerLegLen = 0.46 * S;
    const hipY = soleH + upperLegLen + lowerLegLen;
    const torsoH = 0.74 * S;
    const headH = 0.54 * S;

    const L = strictLayout({
        S,
        armorBulk,
        soleH,
        upperLegLen,
        lowerLegLen,
        legLength: upperLegLen + lowerLegLen + soleH,
        hipY,
        hipHalfW: 0.23 * S * armorBulk,
        pelvisW: 0.62 * S * armorBulk,
        pelvisH: 0.22 * S,
        pelvisD: 0.48 * S * armorBulk,
        torsoLocalY: 0.09 * S,
        chestLocalY: 0.36 * S,
        torsoH,
        neckLocalY: torsoH + 0.02 * S,
        chestW: 0.86 * S * armorBulk,
        chestD: 0.68 * S * armorBulk,
        shoulderHalfW: 0.56 * S * armorBulk,
        shoulderLocalY: torsoH - 0.14 * S,
        upperArmLen: 0.40 * S,
        lowerArmLen: 0.38 * S,
        headH,
        headW: 0.56 * S,
        headD: 0.52 * S,
        packW: 0.56 * S * armorBulk,
        packH: 0.54 * S,
        packD: 0.28 * S
    });

    const matBox = makeMat('mat_cardboard_outer', 'primary_surface', {
        color: pal.box, roughness: 0.84, metalness: 0.02, microKind: 'cork', aoMode: 'warm'
    });
    const matBoxDark = makeMat('mat_cardboard_inner', 'secondary_trim', {
        color: pal.boxDark, roughness: 0.88, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matTape = makeMat('mat_packing_tape', 'cloth_accent', {
        color: pal.tape, roughness: 0.34, metalness: 0.06, aoMode: 'warm'
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matVisor = makeMat('mat_visor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('decal_front_label', (ctx, w, h) => {
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.labelInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.labelInk;
        ctx.fillRect(20, 20, w - 40, 86);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('UNIT BOX-01', w * 0.5, 82, w - 70);
        ctx.fillStyle = '#23272E';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('FRAGILE MECH', w * 0.5, 165, w - 70);
        ctx.fillText('THIS SIDE UP', w * 0.5, 220, w - 70);
        for (let i = 0; i < 24; i++) {
            const bw = (i % 3 === 0) ? 10 : 5;
            ctx.fillRect(58 + i * 16, 260, bw, 92);
        }
        ctx.font = 'bold 26px monospace';
        ctx.fillText('OP3D-MK1-CARDBOARD', w * 0.5, 392, w - 70);
    }, { size: 512, roughness: 0.72, metalness: 0.02 });

    const decalBackMat = makeCanvasDecal('decal_back_manifest', (ctx, w, h) => {
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#23272E';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#23272E';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('PARCEL LOG', 46, 92, w - 92);
        ctx.fillRect(46, 114, w - 92, 6);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('WT: 4.2 KG (CORRUGATED)', 46, 174, w - 92);
        ctx.fillText('CLASS: HEAVY DIY WALKER', 46, 224, w - 92);
        ctx.fillText('KEEP DRY / DO NOT CRUSH', 46, 274, w - 92);
        ctx.fillStyle = pal.labelInk;
        ctx.fillRect(46, 320, w - 92, 74);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRIORITY EXPRESS', w * 0.5, 370, w - 110);
    }, { size: 512, roughness: 0.74, metalness: 0.02 });

    const decalHudMat = makeCanvasDecal('decal_cockpit_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.beginPath();
        ctx.arc(w * 0.32, h * 0.54, 72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('SYS: ONLINE', 42, 74, w - 84);
        ctx.fillText('TAPE: 98%', w * 0.54, h * 0.44, w * 0.42);
        ctx.fillText('BOX: INTACT', w * 0.54, h * 0.64, w * 0.42);
    }, {
        size: 512, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kraft_delivery;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cardboard_outer) matByName.mat_cardboard_outer.color.set(p.box);
        if (matByName.mat_cardboard_inner) matByName.mat_cardboard_inner.color.set(p.boxDark);
        if (matByName.mat_packing_tape) matByName.mat_packing_tape.color.set(p.tape);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_chrome) matByName.mat_mech_chrome.color.set(p.chrome);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.35);
            setNightEmissive(matByName.mat_mech_glow, g, 1.55);
        }
        if (matByName.decal_cockpit_hud) {
            setDayEmissive(matByName.decal_cockpit_hud, g, 0.42);
            setNightEmissive(matByName.decal_cockpit_hud, g, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, {
        rigTier: options.rigTier ?? 'lite_11',
        useBones: true
    });
    const upperHost = trunk.upperTorsoHost;

    // ---- Pelvis & Waist Box ----
    const pelvisBox = markNamedPart(makeMesh(
        'pelvis_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.028 * S, 2, 2.55)),
        matBox
    ));
    pelvisBox.position.set(0, 0.02 * S, 0);
    trunk.hipsPivot.add(pelvisBox);

    const pelvisCrotchGuard = makeMesh(
        'pelvis_front_flap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, 0.24 * S, 0.09 * S, 0.018 * S, 2, 2.5)),
        matBoxDark
    );
    pelvisCrotchGuard.position.set(0, -0.02 * S, L.pelvisD * 0.5 + 0.025 * S);
    trunk.hipsPivot.add(pelvisCrotchGuard);

    const waistColumn = makeMesh(
        'waist_core_drum',
        makeLatheProfile([[0, 0], [0.22 * S, 0], [0.24 * S, 0.14 * S], [0.20 * S, 0.18 * S], [0, 0.18 * S]], 16),
        matFrame
    );
    waistColumn.position.set(0, 0.04 * S, 0);
    trunk.hipsPivot.add(waistColumn);

    for (const sgn of [-1, 1]) {
        const skirtFlap = makeMesh(
            `hip_skirt_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.24 * S, 0.34 * S, 0.014 * S, 2, 2.5)),
            matBox
        );
        skirtFlap.position.set(sgn * (L.pelvisW * 0.5 + 0.025 * S), -0.03 * S, 0);
        skirtFlap.rotation.z = sgn * 0.14;
        trunk.hipsPivot.add(skirtFlap);
    }

    // ---- Main Cardboard Shipping Box Torso & Recessed Cockpit ----
    const torsoCore = markNamedPart(makeMesh(
        'torso_cardboard_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW, L.torsoH, L.chestD, 0.034 * S, 2, 2.55, 1.05)),
        matBox
    ));
    torsoCore.position.set(0, L.torsoH * 0.5, 0);
    trunk.lowerTorsoHost.add(torsoCore);

    const topTapeSeam = makeMesh(
        'torso_top_tape',
        makeRoundedBox(L.chestW * 0.94, 0.024 * S, 0.13 * S, 0.008 * S, 1, 2.5),
        matTape
    );
    topTapeSeam.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.006 * S), 0);
    upperHost.add(topTapeSeam);

    for (const sgn of [-1, 1]) {
        const sideTape = makeMesh(
            `torso_side_tape_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.024 * S, 0.14 * S, L.chestD * 0.82, 0.008 * S, 1, 2.5),
            matTape
        );
        sideTape.position.set(sgn * (L.chestW * 0.5 + 0.008 * S), trunk.toUpperTorsoY(L.torsoH * 0.72), 0);
        upperHost.add(sideTape);

        const cornerBracket = makeMesh(
            `torso_corner_staple_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.07 * S, 0.03 * S, 0.08 * S, 0.008 * S, 1, 2.5),
            matChrome
        );
        cornerBracket.position.set(sgn * (L.chestW * 0.45), trunk.toUpperTorsoY(L.torsoH - 0.04 * S), L.chestD * 0.46);
        upperHost.add(cornerBracket);
    }

    // Recessed Chest Cockpit Bay (strictly proud of front torso face)
    const cockpitBay = markNamedPart(makeMesh(
        'cockpit_recess_bay',
        makeRecessedPanel(L.chestW * 0.64, L.torsoH * 0.56, 0.14 * S, 0.045 * S, 0.10 * S, 0.012 * S),
        matBoxDark
    ));
    cockpitBay.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.54), L.chestD * 0.5 + 0.015 * S);
    upperHost.add(cockpitBay);

    const pilotSeat = makeMesh(
        'cockpit_milk_crate_seat',
        makeRoundedBox(0.24 * S, 0.22 * S, 0.06 * S, 0.015 * S, 1, 2.5),
        matFrame
    );
    pilotSeat.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.48), L.chestD * 0.5 - 0.008 * S);
    upperHost.add(pilotSeat);

    const hudTablet = makeMesh(
        'cockpit_hud_tablet',
        makeRoundedBox(0.26 * S, 0.14 * S, 0.022 * S, 0.008 * S, 1, 2.5),
        matFrame
    );
    hudTablet.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.60), L.chestD * 0.5 + 0.052 * S);
    hudTablet.rotation.x = -0.22;
    upperHost.add(hudTablet);
    mountSurfaceDecal('cockpit_hud_screen', hudTablet, decalHudMat, [0.22 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Articulated Front Cardboard Cockpit Hatch (bottom-hinged)
    const cockpitPivot = markNamedPart(mountPivotAtLocal(
        'cockpit_pivot',
        upperHost,
        [0, trunk.toUpperTorsoY(L.torsoH * 0.26), L.chestD * 0.5 + 0.075 * S],
        { role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 82] }, defaultOpenRatio: openAmount }
    ));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_offset', {
        rot: [openAmount * (74 * Math.PI / 180), 0, 0]
    });
    const hatchPanel = markNamedPart(makeMesh(
        'cockpit_hatch_flap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.62, L.torsoH * 0.54, 0.048 * S, 0.018 * S, 2, 2.55)),
        matBox
    ));
    hatchPanel.position.set(0, L.torsoH * 0.27, 0.024 * S);
    cockpitOffset.add(hatchPanel);

    const hatchHandle = makeMesh(
        'cockpit_tape_pull_tab',
        makeRoundedBox(0.14 * S, 0.036 * S, 0.036 * S, 0.010 * S, 1, 2.5),
        matChrome
    );
    hatchHandle.position.set(0, L.torsoH * 0.48, 0.056 * S);
    cockpitOffset.add(hatchHandle);

    mountSurfaceDecal('chest_shipping_label', hatchPanel, decalFrontMat, [L.chestW * 0.46, L.torsoH * 0.40], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S]
    });

    // ---- Neck Column & Cardboard Box Head ----
    const neckCol = makeMesh(
        'neck_column',
        makeLatheProfile([[0, 0], [0.12 * S, 0], [0.11 * S, 0.14 * S], [0, 0.14 * S]], 12),
        matFrame
    );
    neckCol.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.04 * S), 0);
    upperHost.add(neckCol);

    const headBox = markNamedPart(makeMesh(
        'head_cardboard_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.032 * S, 2, 2.55)),
        matBox
    ));
    headBox.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headBox);

    const visorFrame = makeMesh(
        'head_visor_cutout',
        makeRecessedPanel(L.headW * 0.78, L.headH * 0.34, 0.09 * S, 0.032 * S, 0.055 * S, 0.010 * S),
        matBoxDark
    );
    visorFrame.position.set(0, L.headH * 0.48, L.headD * 0.5 + 0.010 * S);
    trunk.headPivot.add(visorFrame);

    const visorGlass = makeMesh(
        'head_visor_cellophane',
        makeRoundedBox(L.headW * 0.68, L.headH * 0.24, 0.024 * S, 0.008 * S, 1, 2.5),
        matVisor,
        false
    );
    visorGlass.position.set(0, L.headH * 0.48, L.headD * 0.5 + 0.032 * S);
    trunk.headPivot.add(visorGlass);

    for (const sgn of [-1, 1]) {
        const ledEye = makeMesh(
            `head_led_eye_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.095 * S, 0.068 * S, 0.028 * S, 0.014 * S, 1, 2.4),
            matGlow,
            false
        );
        ledEye.position.set(sgn * 0.125 * S, L.headH * 0.48, L.headD * 0.5 + 0.018 * S);
        trunk.headPivot.add(ledEye);

        // Open folded cardboard top flaps (asymmetric angles for DIY silhouette charm)
        const topFlap = makeMesh(
            `head_top_flap_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.032 * S, L.headD * 0.86, 0.010 * S, 2, 2.5)),
            matBoxDark
        );
        topFlap.position.set(sgn * (L.headW * 0.52), L.headH * 0.96, 0);
        topFlap.rotation.z = sgn > 0 ? 0.42 : -0.26;
        trunk.headPivot.add(topFlap);

        const earCup = makeMesh(
            `head_ear_cap_${sgn > 0 ? 'l' : 'r'}`,
            makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.065 * S, 0.065 * S], [0, 0.065 * S]], 12),
            matFrame
        );
        earCup.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        earCup.position.set(sgn * (L.headW * 0.5 - 0.01 * S), L.headH * 0.48, 0);
        trunk.headPivot.add(earCup);
    }

    const headBrowTape = makeMesh(
        'head_brow_tape',
        makeRoundedBox(L.headW * 0.86, 0.072 * S, 0.024 * S, 0.008 * S, 1, 2.5),
        matTape
    );
    headBrowTape.position.set(0, L.headH * 0.78, L.headD * 0.5 + 0.008 * S);
    trunk.headPivot.add(headBrowTape);

    // Hero Asymmetry: bent coat-hanger comms antenna on left side of head (+X)
    const wireAntenna = makeMesh(
        'head_wire_antenna',
        makeTaperedTube([
            [L.headW * 0.48, L.headH * 0.54, -0.04 * S],
            [L.headW * 0.58, L.headH * 0.86, -0.06 * S],
            [L.headW * 0.50, L.headH * 1.18, -0.10 * S]
        ], [0.016 * S, 0.012 * S, 0.010 * S], 10, 8),
        matChrome
    );
    const antennaTip = makeMesh('head_antenna_beacon', makeRoundedBox(0.042 * S, 0.042 * S, 0.042 * S, 0.014 * S, 1, 2.4), matGlow, false);
    antennaTip.position.set(L.headW * 0.50, L.headH * 1.20, -0.10 * S);
    trunk.headPivot.add(wireAntenna, antennaTip);

    // ---- Pauldrons (strictly under upperHost, clear of headPivot) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pauldronPivot = markNamedPart(mountPivotAtLocal(
            `pauldron_${side}_pivot`,
            upperHost,
            [sgn * (L.chestW * 0.5 + 0.07 * S), trunk.toUpperTorsoY(L.torsoH - 0.09 * S), 0],
            {
                role: 'pauldron_flap',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-8, 36] : [-36, 8] }
            }
        ));
        const pShell = makeMesh(
            `pauldron_box_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S * armorBulk, 0.28 * S, 0.36 * S * armorBulk, 0.026 * S, 2, 2.55)),
            matBox
        );
        pShell.position.set(sgn * 0.11 * S, -0.04 * S, 0);
        pShell.rotation.z = -sgn * 0.16;
        const pTape = makeMesh(
            `pauldron_tape_${side}`,
            makeRoundedBox(0.32 * S * armorBulk, 0.075 * S, 0.11 * S, 0.008 * S, 1, 2.5),
            matTape
        );
        pTape.position.set(sgn * 0.11 * S, 0.06 * S, 0);
        pTape.rotation.z = -sgn * 0.16;
        const pHinge = makeMesh(
            `pauldron_hinge_${side}`,
            makeRoundedBox(0.11 * S, 0.07 * S, 0.12 * S, 0.012 * S, 1, 2.5),
            matFrame
        );
        pHinge.position.set(-sgn * 0.02 * S, 0.01 * S, 0);
        pauldronPivot.add(pShell, pTape, pHinge);
    }

    // ---- Cardboard Jetpack & Articulated Tin-Can Thrusters (Back 3/4 Polish) ----
    const backpack = markNamedPart(makeMesh(
        'backpack_parcel_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.028 * S, 2, 2.55)),
        matBox
    ));
    backpack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.chestD * 0.5 + L.packD * 0.5 - 0.02 * S));
    upperHost.add(backpack);
    mountSurfaceDecal('back_parcel_manifest', backpack, decalBackMat, [L.packW * 0.78, L.packH * 0.68], {
        face: '-z', surfaceOffset: 0.0045
    });

    const thrusterPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = markNamedPart(mountPivotAtLocal(
            `thruster_${side}_pivot`,
            upperHost,
            [sgn * (L.packW * 0.34), trunk.toUpperTorsoY(L.torsoH * 0.36), -(L.chestD * 0.5 + L.packD * 0.78)],
            { role: 'thruster_nozzle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] } }
        ));
        thrusterPivots[side] = tPivot;
        const canGeo = makeLatheProfile([
            [0, 0.12 * S], [0.085 * S, 0.12 * S], [0.095 * S, -0.02 * S],
            [0.115 * S, -0.18 * S], [0.092 * S, -0.18 * S], [0, -0.12 * S]
        ], 14);
        const canMesh = makeMesh(`thruster_can_${side}`, canGeo, matChrome);
        canMesh.rotation.x = 0.24;
        const glowCone = makeMesh(
            `thruster_glow_${side}`,
            makeLatheProfile([[0, -0.10 * S], [0.068 * S, -0.10 * S], [0.052 * S, -0.175 * S], [0, -0.175 * S]], 12),
            matGlow,
            false
        );
        glowCone.rotation.x = 0.24;
        const strap = makeMesh(`thruster_strap_${side}`, makeRoundedBox(0.18 * S, 0.05 * S, 0.14 * S, 0.01 * S, 1, 2.5), matTape);
        strap.position.set(0, 0.06 * S, 0.04 * S);
        tPivot.add(canMesh, glowCone, strap);
    }

    // ---- Structure Knob: Mailing-Tube Shoulder Rocket Pod + Forearm Blaster ----
    if (hasTubeCannons) {
        // Right-shoulder (-X) 4-tube cardboard rocket pod clear of head and pauldron
        const podMount = makeGroup('shoulder_rocket_pod_group');
        podMount.position.set(-(L.chestW * 0.44), trunk.toUpperTorsoY(L.torsoH + 0.14 * S), -0.08 * S);
        upperHost.add(podMount);

        makeStrutBetween('rocket_pod_pylon', [0, -0.18 * S, 0], [0, 0, 0], [0.042 * S, 0.036 * S], matFrame, { parent: podMount });
        const podHousing = markNamedPart(makeMesh(
            'rocket_pod_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.26 * S, 0.38 * S, 0.022 * S, 2, 2.55)),
            matBoxDark
        ));
        podMount.add(podHousing);

        const tubeOffsets = [[-0.06 * S, 0.06 * S], [0.06 * S, 0.06 * S], [-0.06 * S, -0.06 * S], [0.06 * S, -0.06 * S]];
        for (const [idx, [tx, ty]] of tubeOffsets.entries()) {
            const tubeGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.046 * S, 0.44 * S], [0, 0.44 * S]], 10);
            tubeGeo.rotateX(Math.PI * 0.5);
            const tube = makeMesh(`rocket_tube_${idx + 1}`, tubeGeo, matBox);
            tube.position.set(tx, ty, -0.18 * S);
            const warhead = makeMesh(`rocket_tip_${idx + 1}`, makeRoundedBox(0.048 * S, 0.048 * S, 0.048 * S, 0.016 * S, 1, 2.4), matGlow, false);
            warhead.position.set(tx, ty, 0.25 * S);
            podMount.add(tube, warhead);
            tubeGeo.dispose();
        }
    }

    // ---- Articulated Skinned Arms + Cardboard Sleeve Armor + Mitten Hands ----
    const armRefs = {};
    const mittenRefs = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFrame, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.072 * S,
            rJoint: 0.068 * S,
            rEnd: 0.062 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 10,
            lowerBendXDeg: -16,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: upperHost
        });
        armRefs[side] = arm;
        K.registerJoint(arm.upperBone, arm.jointSpecs.upper);
        K.registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperBox = makeMesh(
            `upper_arm_box_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * armorBulk, L.upperArmLen * 0.78, 0.22 * S * armorBulk, 0.022 * S, 2, 2.55)),
            matBox
        );
        upperBox.position.set(0, -L.upperArmLen * 0.46, 0);
        const elbowDrum = makeMesh(
            `elbow_joint_drum_${side}`,
            makeLatheProfile([[0, -0.09 * S], [0.085 * S, -0.09 * S], [0.085 * S, 0.09 * S], [0, 0.09 * S]], 12),
            matFrame
        );
        elbowDrum.rotation.z = Math.PI * 0.5;
        elbowDrum.position.set(0, -L.upperArmLen, 0);
        arm.upperAttachFrame.add(upperBox, elbowDrum);

        const forearmBox = makeMesh(
            `forearm_box_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, L.lowerArmLen * 0.84, 0.25 * S * armorBulk, 0.024 * S, 2, 2.55)),
            matBox
        );
        forearmBox.position.set(0, -L.lowerArmLen * 0.48, 0);
        const cuffTape = makeMesh(
            `forearm_tape_${side}`,
            makeRoundedBox(0.26 * S * armorBulk, 0.07 * S, 0.27 * S * armorBulk, 0.010 * S, 1, 2.5),
            matTape
        );
        cuffTape.position.set(0, -L.lowerArmLen * 0.74, 0);
        arm.lowerAttachFrame.add(forearmBox, cuffTape);

        if (hasTubeCannons && side === 'l') {
            const barrelGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.46 * S], [0.074 * S, 0.50 * S], [0, 0.50 * S]], 12);
            barrelGeo.rotateX(Math.PI * 0.5);
            const armCannon = markNamedPart(makeMesh('forearm_tube_blaster', barrelGeo, matBoxDark));
            armCannon.position.set(0.14 * S, -L.lowerArmLen * 0.52, -0.04 * S);
            const cannonRing = makeMesh('forearm_blaster_ring', makeRoundedBox(0.16 * S, 0.16 * S, 0.07 * S, 0.014 * S, 1, 2.5), matTape);
            cannonRing.position.set(0.14 * S, -L.lowerArmLen * 0.52, 0.06 * S);
            arm.lowerAttachFrame.add(armCannon, cannonRing);
            barrelGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const handHost = handPivot ?? arm.lowerAttachFrame;
        const mitten = buildVinylMittenHand(side, handHost, matFrame, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            isWristPivot: Boolean(handPivot),
            scale: S * 1.15
        });
        mittenRefs[side] = mitten;
    }

    // ---- Articulated Skinned Legs + Cardboard Leg Armor + Knee Pistons + Stabilizer Feet ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFrame, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.088 * S,
            rJoint: 0.082 * S,
            rEnd: 0.076 * S,
            origin: [sgn * L.hipHalfW, 0, 0],
            restAngleZDeg: 0,
            lowerBendXDeg: 0,
            isLeg: true,
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        K.registerJoint(leg.upperBone, leg.jointSpecs.upper);
        K.registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighBox = makeMesh(
            `thigh_box_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.27 * S * armorBulk, L.upperLegLen * 0.80, 0.29 * S * armorBulk, 0.024 * S, 2, 2.55)),
            matBox
        );
        thighBox.position.set(0, -L.upperLegLen * 0.46, 0);
        const kneeCap = makeMesh(
            `knee_armor_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * armorBulk, 0.18 * S, 0.14 * S, 0.022 * S, 2, 2.55)),
            matBoxDark
        );
        kneeCap.position.set(0, -L.upperLegLen, 0.14 * S * armorBulk);
        leg.upperAttachFrame.add(thighBox, kneeCap);

        const shinBox = makeMesh(
            `shin_box_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S * armorBulk, L.lowerLegLen * 0.82, 0.32 * S * armorBulk, 0.026 * S, 2, 2.55, 0.92)),
            matBox
        );
        shinBox.position.set(0, -L.lowerLegLen * 0.46, 0.01 * S);
        const shinTape = makeMesh(
            `shin_tape_${side}`,
            makeRoundedBox(0.32 * S * armorBulk, 0.075 * S, 0.34 * S * armorBulk, 0.010 * S, 1, 2.5),
            matTape
        );
        shinTape.position.set(0, -L.lowerLegLen * 0.28, 0.01 * S);
        leg.lowerAttachFrame.add(shinBox, shinTape);

        // Articulated rear knee hydraulic piston (look_at_pair)
        buildTelescopingPiston(
            `knee_piston_${side}`,
            leg.upperAttachFrame,
            [0, -L.upperLegLen * 0.56, -0.15 * S * armorBulk],
            leg.lowerAttachFrame,
            [0, -L.lowerLegLen * 0.44, -0.16 * S * armorBulk],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        // Dual-toe cardboard stabilizer foot flush at y = 0
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const footY = footPivot ? 0 : leg.endInAttachFrame[1];

        const footSole = makeMesh(
            `foot_sole_${side}`,
            makeRoundedBox(0.34 * S * armorBulk, L.soleH * 0.46, 0.46 * S, 0.018 * S, 2, 2.5),
            matRubber
        );
        footSole.position.set(0, footY - L.soleH * 0.77, 0.06 * S);

        const footUpper = makeMesh(
            `foot_box_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * armorBulk, L.soleH * 0.72, 0.42 * S, 0.022 * S, 2, 2.55)),
            matBoxDark
        );
        footUpper.position.set(0, footY - L.soleH * 0.28, 0.05 * S);

        for (const toeSgn of [-1, 1]) {
            const toePad = makeMesh(
                `foot_toe_${side}_${toeSgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S * armorBulk, L.soleH * 0.58, 0.14 * S, 0.018 * S, 2, 2.5)),
                matBox
            );
            toePad.position.set(toeSgn * 0.09 * S * armorBulk, footY - L.soleH * 0.44, 0.26 * S);
            footHost.add(toePad);
        }
        footHost.add(footSole, footUpper);
    }

    // ---- Standard & Role-Driven Sockets ----
    if (mittenRefs.r) {
        addSocket('hand_r', mittenRefs.r.host, mittenRefs.r.gripLocalPos, armRefs.r.handSocketForwardRot, {
            accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
            tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0] }
        });
    }
    if (mittenRefs.l) {
        addSocket('hand_l', mittenRefs.l.host, mittenRefs.l.gripLocalPos, armRefs.l.handSocketForwardRot, {
            accepts: ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: { shield: [-Math.PI * 0.5, 0, 0] }
        });
    }
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headW * 0.5, headRz: L.headD * 0.5, hairCrownExpand: 0.02 * S }
    });
    addSocket('back_mount', upperHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.chestD * 0.5 + L.packD)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: armorBulk, pauldronsTier: 2, shoulderHalfW: L.shoulderHalfW, chestDepth: L.chestD }
    });
    addSocket('shoulder_mount_r', upperHost, [-(L.chestW * 0.44), trunk.toUpperTorsoY(L.torsoH + 0.04 * S), -0.06 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx_l', thrusterPivots.l, [0, -0.20 * S, -0.04 * S], [Math.PI * 0.5 + 0.24, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', thrusterPivots.r, [0, -0.20 * S, -0.04 * S], [Math.PI * 0.5 + 0.24, 0, 0], { accepts: ['vfx_thruster'] });

    // ---- Analytical Physics Colliders ----
    addAutoCollider(animGroup, { name: 'col_mech_body', type: 'capsule', layer: 'character' });
    addAutoCollider(backpack, { name: 'col_mech_backpack', type: 'box', parentNode: upperHost, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: ({ alignShiftY }) => ({
            legLength: Number(L.legLength.toFixed(4)),
            hipHeight: Number((L.hipY + alignShiftY).toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        })
    });
}
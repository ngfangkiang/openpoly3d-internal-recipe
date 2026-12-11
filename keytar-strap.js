// Asset: keytar_strap | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack slot) | Rig: hinge_mechanism | Pivot: attach-point
export const meta = {
    id: 'keytar_strap',
    name: 'Synthwave Keytar Strap',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'articulated_sway', 'openable_deck_cover'],
    sceneTags: ['keytar', 'strap', 'music', 'synth', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_sunset', options: ['neon_sunset', 'cyber_mint', 'classic_ivory'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        hasPickPouch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Sunset Gig', values: { colorway: 'neon_sunset', strapMode: 'worn', pauldronsTier: 1, openAmount: 0.15, hasPickPouch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked', values: { colorway: 'classic_ivory', strapMode: 'tucked', pauldronsTier: 1, openAmount: 0.0, hasPickPouch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Armor Stage', values: { colorway: 'cyber_mint', strapMode: 'worn', pauldronsTier: 3, openAmount: 0.75, hasPickPouch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Club Synth', values: { colorway: 'neon_sunset', strapMode: 'worn', pauldronsTier: 2, openAmount: 0.45, hasPickPouch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ivory Studio Tucked', values: { colorway: 'classic_ivory', strapMode: 'tucked', pauldronsTier: 2, openAmount: 0.6, hasPickPouch: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stage_amp_stack', 'dj_headphones_wearable', 'retro_cassette_pack', 'neon_mic_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_sunset', 'cyber_mint', 'classic_ivory'], 'neon_sunset');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const hasPickPouch = options.hasPickPouch !== undefined ? Boolean(options.hasPickPouch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, openAmount, hasPickPouch, nightMode, scale: S });

    const PALETTES = {
        neon_sunset: { body: '#C93B4B', trim: '#2E333B', strap: '#4A3122', hardware: '#D4A24C', glow: '#00E5FF', pickA: '#FF9E2C', pickB: '#FF3B6B' },
        cyber_mint: { body: '#2F6FD6', trim: '#343C48', strap: '#2D343E', hardware: '#B8C4D0', glow: '#38F2C2', pickA: '#00E5FF', pickB: '#FF9E2C' },
        classic_ivory: { body: '#EDE4D3', trim: '#3A414A', strap: '#5A3A22', hardware: '#D4A24C', glow: '#FF9E2C', pickA: '#C93B4B', pickB: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_sunset;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier
    });

    const L = strictLayout({
        S,
        mountPadD: 0.026 * S,
        backZ: Math.max(0.044 * S, (clr.backClearZ || 0.045) * S),
        swayY: 0.04 * S,
        slingAngleRad: 0.42,
        bodyW: 0.44 * S,
        bodyH: 0.24 * S,
        bodyD: 0.056 * S,
        bodyCenterZ: 0.040 * S,
        neckLen: 0.27 * S,
        neckH: 0.068 * S,
        neckD: 0.036 * S,
        neckY: 0.050 * S,
        keybedW: 0.36 * S,
        keybedH: 0.096 * S,
        keybedD: 0.022 * S,
        keybedY: -0.048 * S,
        deckW: 0.27 * S,
        deckH: 0.068 * S,
        deckD: 0.018 * S,
        deckX: 0.025 * S,
        deckY: 0.052 * S,
        strapW: 0.046 * S,
        strapThick: 0.011 * S,
        rKnob: 0.011 * S,
        rPin: 0.010 * S,
        rWheel: 0.013 * S,
        rCable: 0.006 * S,
        strapStartX: -0.13 * S,
        strapStartY: 0.14 * S,
        strapEndX: 0.15 * S,
        strapEndY: -0.14 * S,
        coverOpenRad: openAmount * 1.48
    });

    const matBody = makeMat('mat_keytar_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.06, surfaceFinish: 'satin', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_keytar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_strap_leather', 'cloth_accent', {
        color: pal.strap, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWhiteKey = makeMat('mat_white_keys', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.22, metalness: 0.02
    });
    const matBlackKey = makeMat('mat_black_keys', 'secondary_trim', {
        color: '#1F242B', roughness: 0.18, metalness: 0.05
    });
    const matGlass = makeMat('mat_cover_glass', 'glass_clear', {
        color: '#9AD4F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_synth_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matPickA = makeMat('mat_pick_a', 'cloth_accent', { color: pal.pickA, roughness: 0.36, metalness: 0.04 });
    const matPickB = makeMat('mat_pick_b', 'cloth_accent', { color: pal.pickB, roughness: 0.36, metalness: 0.04 });

    const matVuDecal = makeCanvasDecal('mat_vu_decal', (ctx, w, h) => {
        ctx.fillStyle = '#121822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3B4E';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        const bars = [0.42, 0.72, 0.92, 0.65, 0.84, 0.50, 0.78, 0.95, 0.58, 0.36];
        const bw = (w - 56) / bars.length;
        for (let i = 0; i < bars.length; i++) {
            const bh = (h - 86) * bars[i];
            const bx = 28 + i * bw + 4;
            const by = h - 24 - bh;
            ctx.fillStyle = bars[i] > 0.85 ? '#FF3B6B' : (bars[i] > 0.62 ? '#FF9E2C' : '#00E5FF');
            ctx.fillRect(bx, by, bw - 8, bh);
        }
        ctx.fillStyle = '#E8F7FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('SYNTH-88', 24, 48, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.06,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.20,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.20,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_sunset;
        if (matByName.mat_keytar_body) matByName.mat_keytar_body.color.set(p.body);
        if (matByName.mat_keytar_trim) matByName.mat_keytar_trim.color.set(p.trim);
        if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.strap);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_pick_a) matByName.mat_pick_a.color.set(p.pickA);
        if (matByName.mat_pick_b) matByName.mat_pick_b.color.set(p.pickB);
        if (matByName.mat_synth_glow) {
            matByName.mat_synth_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_synth_glow, p.glow, 0.28);
            setNightEmissive(matByName.mat_synth_glow, p.glow, 1.45);
        }
        if (matByName.mat_vu_decal) {
            setDayEmissive(matByName.mat_vu_decal, p.glow, 0.20);
            setNightEmissive(matByName.mat_vu_decal, p.glow, 0.95);
        }
    });

    // ---- 1. Back-Mount Harness Plate & Torso-Conformed Strap (animGroup) ----
    const mountPad = markNamedPart(makeMesh('harness_mount_pad', makeRoundedBox(0.18 * S, 0.15 * S, L.mountPadD, 0.010 * S, 2, 2.4), matTrim));
    mountPad.position.set(0, L.swayY, L.mountPadD * 0.5);
    animGroup.add(mountPad);

    const mountBracket = makeMesh('harness_mount_bracket', makeRoundedBox(0.11 * S, 0.08 * S, L.backZ + 0.012 * S, 0.008 * S, 2, 2.4), matHardware);
    mountBracket.position.set(0, L.swayY, (L.backZ + 0.012 * S) * 0.5);
    animGroup.add(mountBracket);

    for (const [idx, rx] of [-0.068 * S, 0.068 * S].entries()) {
        for (const [idy, ry] of [-0.052 * S, 0.052 * S].entries()) {
            const bolt = makeMesh(`harness_rivet_${idx}_${idy}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.2), matHardware);
            bolt.position.set(rx, L.swayY + ry, L.mountPadD + 0.002 * S);
            animGroup.add(bolt);
        }
    }

    if (strapMode === 'worn') {
        const strapGeo = makeTorsoConformedStrap(clr, [L.strapStartX, L.strapStartY, L.mountPadD * 0.6], [L.strapEndX, L.strapEndY, L.mountPadD * 0.6], {
            mode: 'cross_chest', strapWidth: L.strapW, strapThick: L.strapThick, inBackMountSpace: true
        });
        const wornStrap = markNamedPart(makeMesh('worn_cross_strap', strapGeo, matStrap));
        animGroup.add(wornStrap);

        const padY = (clr.shoulderBridgeY || 0.22) * S;
        const shoulderCushion = markNamedPart(makeMesh('strap_shoulder_pad', makeRoundedBox(0.066 * S, 0.024 * S, 0.13 * S, 0.009 * S, 2, 2.5), matStrap));
        shoulderCushion.position.set(L.strapStartX * 0.85, padY + 0.012 * S, -0.055 * S);
        shoulderCushion.rotation.set(0.18, 0.22, -0.14);
        animGroup.add(shoulderCushion);

        const triBuckle = markNamedPart(makeMesh('strap_adjust_buckle', makeRoundedBox(0.058 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.4), matHardware));
        triBuckle.position.set(L.strapStartX * 0.92, L.strapStartY + 0.02 * S, L.mountPadD * 0.7);
        triBuckle.rotation.set(0, 0, L.slingAngleRad);
        animGroup.add(triBuckle);

        const claspTop = makeMesh('strap_clasp_top', makeRoundedBox(0.036 * S, 0.028 * S, 0.024 * S, 0.006 * S, 2, 2.4), matHardware);
        claspTop.position.set(L.strapStartX, L.strapStartY, L.mountPadD * 0.75);
        const claspBot = makeMesh('strap_clasp_bot', makeRoundedBox(0.036 * S, 0.028 * S, 0.024 * S, 0.006 * S, 2, 2.4), matHardware);
        claspBot.position.set(L.strapEndX, L.strapEndY, L.mountPadD * 0.75);
        animGroup.add(claspTop, claspBot);
    } else {
        const tuckedLoopPts = [
            [-0.07 * S, L.swayY + 0.05 * S, L.mountPadD * 0.7],
            [-0.11 * S, L.swayY - 0.02 * S, L.mountPadD + 0.012 * S],
            [0.0, L.swayY - 0.08 * S, L.mountPadD + 0.016 * S],
            [0.11 * S, L.swayY - 0.02 * S, L.mountPadD + 0.012 * S],
            [0.07 * S, L.swayY + 0.05 * S, L.mountPadD * 0.7]
        ];
        const tuckedStrap = markNamedPart(makeMesh('tucked_strap_loop', makeTaperedTube(tuckedLoopPts, L.strapW * 0.45, 16, 8, { profile: 'strap', aspect: 0.28 }), matStrap));
        animGroup.add(tuckedStrap);

        const keeperRing = makeMesh('tucked_strap_keeper', makeRoundedBox(0.054 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.4), matHardware);
        keeperRing.position.set(0, L.swayY - 0.08 * S, L.mountPadD + 0.016 * S);
        animGroup.add(keeperRing);
    }

    // ---- 2. Articulated Sway Pivot & Slung Keytar Body ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.backZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));
    const keytarHost = makeOffsetGroup(packSwayPivot, 'keytar_sling_offset', { rot: [0, 0, L.slingAngleRad], pos: [0, 0, 0] });

    const bodyProfile = [
        [-0.22 * S, -0.105 * S],
        [0.18 * S, -0.118 * S],
        [0.23 * S, -0.045 * S],
        [0.215 * S, 0.088 * S],
        [0.11 * S, 0.122 * S],
        [-0.17 * S, 0.114 * S],
        [-0.22 * S, 0.045 * S]
    ];
    const bodyMesh = markNamedPart(makeMesh('keytar_body_shell', makeBeveledExtrude(bodyProfile, L.bodyD, 0.010 * S, {
        axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2
    }), matBody));
    bodyMesh.position.set(0, 0, L.bodyCenterZ);
    keytarHost.add(bodyMesh);

    const zFront = L.bodyCenterZ + L.bodyD * 0.5;
    const zBack = L.bodyCenterZ - L.bodyD * 0.5;

    // Back-3/4 sculpted battery plate & vent ribs
    const backPlate = makeMesh('keytar_battery_plate', makeRoundedBox(0.22 * S, 0.11 * S, 0.012 * S, 0.004 * S, 2, 2.3), matTrim);
    backPlate.position.set(0.01 * S, -0.01 * S, zBack - 0.003 * S);
    keytarHost.add(backPlate);

    for (let i = 0; i < 4; i++) {
        const vent = makeMesh(`keytar_back_vent_${i}`, makeRoundedBox(0.055 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2), matHardware);
        vent.position.set(-0.145 * S, 0.032 * S - i * 0.020 * S, zBack - 0.002 * S);
        keytarHost.add(vent);
    }

    // ---- 3. Recessed Keybed with Rhythmic White & Black Keys ----
    const keybedFrame = markNamedPart(makeMesh('keytar_keybed_bay', makeRecessedPanel(L.keybedW, L.keybedH, L.keybedD, 0.010 * S, 0.012 * S, 0.004 * S), matTrim));
    keybedFrame.position.set(-0.005 * S, L.keybedY, zFront + L.keybedD * 0.5 - 0.006 * S);
    keytarHost.add(keybedFrame);

    const whiteCount = 10;
    const innerKeyW = L.keybedW - 0.028 * S;
    const keyPitch = innerKeyW / whiteCount;
    const keyStartX = -0.005 * S - innerKeyW * 0.5 + keyPitch * 0.5;
    for (let i = 0; i < whiteCount; i++) {
        const wk = makeMesh(`key_white_${i}`, makeRoundedBox(keyPitch * 0.86, L.keybedH - 0.024 * S, 0.018 * S, 0.003 * S, 1, 2.2), matWhiteKey);
        wk.position.set(keyStartX + i * keyPitch, L.keybedY, zFront + 0.009 * S);
        keytarHost.add(wk);
    }

    const blackSlots = [0, 1, 3, 4, 5, 7, 8];
    for (const [bIdx, slot] of blackSlots.entries()) {
        const bk = makeMesh(`key_black_${bIdx}`, makeRoundedBox(keyPitch * 0.56, (L.keybedH - 0.024 * S) * 0.58, 0.018 * S, 0.0025 * S, 1, 2.2), matBlackKey);
        bk.position.set(keyStartX + (slot + 0.5) * keyPitch, L.keybedY + 0.014 * S, zFront + 0.019 * S);
        keytarHost.add(bk);
    }

    // ---- 4. Recessed Synth Control Deck, VU Screen & Knobs ----
    const deckBay = markNamedPart(makeMesh('synth_control_deck', makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.008 * S, 0.010 * S, 0.003 * S), matTrim));
    deckBay.position.set(L.deckX, L.deckY, zFront + L.deckD * 0.5 - 0.005 * S);
    keytarHost.add(deckBay);

    mountSurfaceDecal('vu_screen_decal', deckBay, matVuDecal, [0.112 * S, 0.044 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.003 * S,
        offsetUV: [-0.062 * S, 0], clampToHost: true
    });

    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob, 0], [L.rKnob, 0.012 * S], [L.rKnob * 0.82, 0.018 * S], [0, 0.018 * S]
    ], 12);
    knobGeo.rotateX(Math.PI * 0.5);
    for (let k = 0; k < 3; k++) {
        const knob = makeMesh(`synth_rotary_knob_${k}`, knobGeo.clone(), matHardware);
        knob.position.set(L.deckX + 0.026 * S + k * 0.036 * S, L.deckY + 0.012 * S, zFront + 0.003 * S);
        keytarHost.add(knob);
    }

    for (let p = 0; p < 4; p++) {
        const pad = makeMesh(`synth_glow_pad_${p}`, makeRoundedBox(0.020 * S, 0.014 * S, 0.008 * S, 0.002 * S, 1, 2.2), matGlow, false);
        pad.position.set(L.deckX + 0.018 * S + p * 0.028 * S, L.deckY - 0.016 * S, zFront + 0.006 * S);
        keytarHost.add(pad);
    }

    // ---- 5. Hinged Smoked-Acrylic Deck Cover (flap_lid_pivot) ----
    const flapPivotY = L.deckY + L.deckH * 0.5;
    const flapPivotZ = zFront + L.deckD - 0.003 * S;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', keytarHost, [L.deckX, flapPivotY, flapPivotZ], {
        role: 'deck_cover_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-L.coverOpenRad, 0, 0], pos: [0, 0, 0] });

    for (const [hIdx, hx] of [-L.deckW * 0.36, L.deckW * 0.36].entries()) {
        const knuckle = makeMesh(`cover_hinge_knuckle_${hIdx}`, makeRoundedBox(0.024 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.3), matHardware);
        knuckle.position.set(hx, 0, 0);
        flapLidOffset.add(knuckle);
    }

    const coverFrameTop = makeMesh('cover_frame_top', makeRoundedBox(L.deckW + 0.008 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.3), matTrim);
    coverFrameTop.position.set(0, -0.005 * S, 0.006 * S);
    const coverFrameBot = makeMesh('cover_frame_bot', makeRoundedBox(L.deckW + 0.008 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.3), matTrim);
    coverFrameBot.position.set(0, -L.deckH + 0.005 * S, 0.006 * S);
    const coverGlass = markNamedPart(makeMesh('cover_acrylic_window', makeRoundedBox(L.deckW - 0.006 * S, L.deckH - 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.2), matGlass, false));
    coverGlass.position.set(0, -L.deckH * 0.5, 0.007 * S);
    const coverLatch = makeMesh('cover_thumb_latch', makeRoundedBox(0.038 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.3), matHardware);
    coverLatch.position.set(0, -L.deckH - 0.003 * S, 0.009 * S);
    flapLidOffset.add(coverFrameTop, coverFrameBot, coverGlass, coverLatch);

    // ---- 6. Keytar Neck, Headstock, Ribbon Strip & Pitch Wheel (core_pivot) ----
    const neckMesh = markNamedPart(makeMesh('keytar_neck', makeRoundedBox(L.neckLen, L.neckH, L.neckD, 0.010 * S, 2, 2.4), matBody));
    neckMesh.position.set(-0.20 * S - L.neckLen * 0.5 + 0.02 * S, L.neckY, L.bodyCenterZ);
    keytarHost.add(neckMesh);

    const headstock = markNamedPart(makeMesh('keytar_headstock', makeRoundedBox(0.075 * S, 0.092 * S, L.neckD + 0.008 * S, 0.012 * S, 2, 2.4), matTrim));
    headstock.position.set(-0.20 * S - L.neckLen + 0.01 * S, L.neckY + 0.008 * S, L.bodyCenterZ);
    headstock.rotation.set(0, 0, 0.14);
    keytarHost.add(headstock);

    const ribbonStrip = makeMesh('neck_ribbon_strip', makeRoundedBox(L.neckLen * 0.62, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.2), matGlow, false);
    ribbonStrip.position.set(-0.20 * S - L.neckLen * 0.44, L.neckY + 0.006 * S, L.bodyCenterZ + L.neckD * 0.5 + 0.002 * S);
    keytarHost.add(ribbonStrip);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', keytarHost, [-0.20 * S - L.neckLen * 0.80, L.neckY - 0.008 * S, L.bodyCenterZ + L.neckD * 0.5], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 45] }
    }));
    const modWheelGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rWheel, -0.012 * S], [L.rWheel, 0.012 * S], [0, 0.012 * S]
    ], 14);
    modWheelGeo.rotateZ(Math.PI * 0.5);
    corePivot.add(makeMesh('neck_mod_wheel', modWheelGeo, matGlow, false));

    // Strap-lock pins on headstock and right horn
    const pinGeo = makeLatheProfile([
        [0, 0], [L.rPin * 0.6, 0], [L.rPin * 0.6, 0.014 * S], [L.rPin, 0.018 * S], [L.rPin, 0.024 * S], [0, 0.024 * S]
    ], 10);
    const pinHead = makeMesh('strap_pin_neck', pinGeo.clone(), matHardware);
    pinHead.rotation.z = Math.PI * 0.5;
    pinHead.position.set(-0.20 * S - L.neckLen - 0.022 * S, L.neckY + 0.016 * S, L.bodyCenterZ);
    const pinBody = makeMesh('strap_pin_body', pinGeo.clone(), matHardware);
    pinBody.rotation.z = -Math.PI * 0.5;
    pinBody.position.set(0.222 * S, -0.028 * S, L.bodyCenterZ);
    keytarHost.add(pinHead, pinBody);

    // ---- 7. Optional Asymmetric Pick Pouch & Coiled Audio Patch Cable ----
    if (hasPickPouch) {
        const pouchBody = markNamedPart(makeMesh('pick_pouch_body', makeRoundedBox(0.064 * S, 0.072 * S, 0.024 * S, 0.008 * S, 2, 2.4), matStrap));
        pouchBody.position.set(-0.155 * S, 0.068 * S, zFront + 0.008 * S);
        pouchBody.rotation.set(0, 0, -0.10);
        keytarHost.add(pouchBody);

        const pouchRivet = makeMesh('pick_pouch_snap', makeRoundedBox(0.016 * S, 0.016 * S, 0.010 * S, 0.005 * S, 1, 2.2), matHardware);
        pouchRivet.position.set(-0.155 * S, 0.056 * S, zFront + 0.020 * S);
        keytarHost.add(pouchRivet);

        const pickShape = [[0, 0.024 * S], [0.018 * S, 0.004 * S], [0.012 * S, -0.020 * S], [-0.012 * S, -0.020 * S], [-0.018 * S, 0.004 * S]];
        const pick1 = makeMesh('guitar_pick_a', makeBeveledExtrude(pickShape, 0.004 * S, 0.001 * S, { axis: 'z', cornerRadius: 0.004 * S }), matPickA);
        pick1.position.set(-0.166 * S, 0.102 * S, zFront + 0.010 * S);
        pick1.rotation.set(0, 0, 0.16);
        const pick2 = makeMesh('guitar_pick_b', makeBeveledExtrude(pickShape, 0.004 * S, 0.001 * S, { axis: 'z', cornerRadius: 0.004 * S }), matPickB);
        pick2.position.set(-0.144 * S, 0.098 * S, zFront + 0.013 * S);
        pick2.rotation.set(0, 0, -0.20);
        keytarHost.add(pick1, pick2);

        const jackPlug = makeMesh('audio_jack_plug', makeRoundedBox(0.020 * S, 0.036 * S, 0.020 * S, 0.005 * S, 1, 2.3), matHardware);
        jackPlug.position.set(0.185 * S, -0.122 * S, L.bodyCenterZ);
        keytarHost.add(jackPlug);

        const coilPts = [
            [0.185 * S, -0.132 * S, L.bodyCenterZ],
            [0.195 * S, -0.175 * S, L.bodyCenterZ + 0.018 * S],
            [0.145 * S, -0.190 * S, L.bodyCenterZ - 0.016 * S],
            [0.105 * S, -0.162 * S, L.bodyCenterZ + 0.016 * S],
            [0.132 * S, -0.125 * S, L.bodyCenterZ - 0.010 * S],
            [0.152 * S, -0.102 * S, L.bodyCenterZ]
        ];
        const cableCoil = markNamedPart(makeMesh('coiled_patch_cable', makeTaperedTube(coilPts, L.rCable, 18, 8), matTrim));
        keytarHost.add(cableCoil);
    }

    // Structural bridge connecting back-mount bracket into slung keytar rear
    makeStrutBetween('harness_sway_link', [0, 0, -0.022 * S], [0, 0, L.bodyCenterZ - 0.008 * S], 0.018 * S, matHardware, {
        embed: 0.010 * S, parent: packSwayPivot
    });

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('strap_charm_slot', keytarHost, [-0.20 * S - L.neckLen - 0.02 * S, L.neckY - 0.03 * S, L.bodyCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({ name: 'col_harness_pad', type: 'box', parentNode: animGroup, center: [0, L.swayY, L.mountPadD * 0.5], halfExtents: [0.10 * S, 0.09 * S, 0.025 * S], layer: 'equipment' });
    addCollider({ name: 'col_keytar_body', type: 'box', parentNode: keytarHost, center: [0, 0, L.bodyCenterZ], halfExtents: [L.bodyW * 0.52, L.bodyH * 0.52, L.bodyD * 0.65], layer: 'equipment' });
    addCollider({ name: 'col_keytar_neck', type: 'box', parentNode: keytarHost, center: [-0.20 * S - L.neckLen * 0.5, L.neckY, L.bodyCenterZ], halfExtents: [L.neckLen * 0.56, L.neckH * 0.65, L.neckD * 0.70], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}
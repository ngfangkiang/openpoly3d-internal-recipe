// Asset: usb_midi_controller | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Web3D Studio USB MIDI Controller with Velocity RGB Pads, Synth Keybed, Encoders, Faders & OLED Display
// Rig: handheld_showcase | Articulated Pitch/Mod Wheels + Master Data Encoder (core_pivot)

export const meta = {
    id: 'usb_midi_controller',
    name: 'USB MIDI Controller',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'music_hardware', 'interactive_controls'],
    sceneTags: ['midi', 'controller', 'music', 'studio', 'synthesizer', 'product', 'ecommerce', 'usb', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_graphite', options: ['studio_graphite', 'walnut_ivory', 'cyber_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        keyOctaves: { type: 'select', group: 'structure', default: '25_key', options: ['15_key', '25_key'] },
        hasStudioStand: { type: 'boolean', group: 'structure', default: true },
        deckDepth: { type: 'number', group: 'proportion', default: 0.56, min: 0.48, max: 0.66, step: 0.06 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Studio 25-Key Pro',
            values: { colorway: 'studio_graphite', accentColor: '', keyOctaves: '25_key', hasStudioStand: true, deckDepth: 0.56, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket 15-Key Mini',
            values: { colorway: 'walnut_ivory', accentColor: '', keyOctaves: '15_key', hasStudioStand: false, deckDepth: 0.48, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Master Studio Edition',
            values: { colorway: 'walnut_ivory', accentColor: '', keyOctaves: '25_key', hasStudioStand: true, deckDepth: 0.66, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Live Stage Neon',
            values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', keyOctaves: '25_key', hasStudioStand: true, deckDepth: 0.60, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Compact Beat Station',
            values: { colorway: 'cyber_cobalt', accentColor: '#FF3B6B', keyOctaves: '15_key', hasStudioStand: true, deckDepth: 0.54, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['studio_monitor_speaker', 'usb_audio_interface', 'condenser_studio_mic', 'dj_headphone_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_graphite', 'walnut_ivory', 'cyber_cobalt'], 'studio_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const keyOctaves = pick(options.keyOctaves, ['15_key', '25_key'], '25_key');
    const hasStudioStand = options.hasStudioStand !== undefined ? Boolean(options.hasStudioStand) : true;
    const deckDepth = clamp(options.deckDepth, 0.48, 0.66, 0.56);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, keyOctaves, hasStudioStand, deckDepth, nightMode, scale: S });

    const PALETTES = {
        studio_graphite: {
            chassis: '#2F353F',
            deck: '#252A33',
            cheek: '#8C5A34',
            plinth: '#1E222A',
            metal: '#B8C4D0',
            rubber: '#20242B',
            keyWhite: '#F4F2EC',
            keyBlack: '#1C1F24',
            glow: '#00E5FF',
            glowAlt: '#FF9E2C'
        },
        walnut_ivory: {
            chassis: '#EAE4DA',
            deck: '#D8D1C6',
            cheek: '#6E4726',
            plinth: '#2A2521',
            metal: '#D4A24C',
            rubber: '#34302C',
            keyWhite: '#FFFDF7',
            keyBlack: '#24201D',
            glow: '#FF9E2C',
            glowAlt: '#00E5FF'
        },
        cyber_cobalt: {
            chassis: '#243044',
            deck: '#1A2333',
            cheek: '#2F6FD6',
            plinth: '#141923',
            metal: '#C4D2E0',
            rubber: '#19202C',
            keyWhite: '#EEF3FA',
            keyBlack: '#151A24',
            glow: '#FF3B6B',
            glowAlt: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const is25 = keyOctaves === '25_key';
    const bodyW = (is25 ? 1.24 : 0.88) * S;
    const bodyD = deckDepth * S;
    const bodyH = 0.086 * S;
    const rearDeckH = 0.132 * S;
    const standH = hasStudioStand ? 0.145 * S : 0.022 * S;
    const rearDeckD = bodyD * 0.56;
    const keybedD = bodyD * 0.40;

    const L = strictLayout({
        S,
        is25,
        bodyW,
        bodyD,
        bodyH,
        rearDeckH,
        standH,
        chassisBaseY: standH,
        keybedTopY: standH + bodyH,
        deckTopY: standH + rearDeckH,
        rearDeckD,
        rearDeckZ: -bodyD * 0.5 + rearDeckD * 0.5 + 0.008 * S,
        keybedD,
        keybedZ: bodyD * 0.5 - keybedD * 0.5 - 0.010 * S,
        cheekT: 0.032 * S,
        plinthW: bodyW * 0.88,
        plinthH: 0.095 * S,
        plinthD: bodyD * 0.82,
        wheelBayX: -bodyW * 0.5 + 0.092 * S,
        whiteKeyCount: is25 ? 15 : 9,
        encoderCols: is25 ? 4 : 2,
        faderCount: is25 ? 4 : 2,
        rKnob: 0.021 * S,
        rMasterDial: 0.030 * S,
        rWheel: 0.034 * S,
        rJack: 0.013 * S,
        rScrew: 0.0085 * S
    });

    const matChassis = makeMat('mat_midi_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.52, hdrClearcoat: 0.35, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_midi_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.52, metalness: 0.14, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matCheek = makeMat('mat_midi_cheek', 'wood_natural', {
        color: pal.cheek, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matPlinth = makeMat('mat_midi_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matRubber = makeMat('mat_midi_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_midi_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matKeyWhite = makeMat('mat_midi_key_white', 'primary_surface', {
        color: pal.keyWhite, roughness: 0.18, metalness: 0.04, hdrClearcoat: 0.80
    });
    const matKeyBlack = makeMat('mat_midi_key_black', 'secondary_trim', {
        color: pal.keyBlack, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_midi_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.24, depthWrite: false
    });
    const matGlow = makeMat('mat_midi_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matGlowAlt = makeMat('mat_midi_glow_alt', 'emissive_core', {
        color: pal.glowAlt, roughness: 0.14, metalness: 0.06,
        emissive: pal.glowAlt, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: pal.glowAlt, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.glowAlt, nightEmissiveIntensity: 1.35
    });

    const matOledDecal = makeCanvasDecal('mat_midi_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A1018';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 44px monospace';
        ctx2d.fillText('BPM 128.0', 28, 66, w - 56);
        ctx2d.fillStyle = '#DCE8F5';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText(is25 ? 'CH01  OCT 0  ARP ON' : 'CH01  MINI  ARP ON', 28, 108, w - 56);
        const bars = [0.42, 0.78, 0.62, 0.92, 0.55, 0.85, 0.48, 0.72, 0.88, 0.60, 0.40, 0.68];
        const barW = (w - 84) / bars.length;
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * 84;
            ctx2d.fillStyle = i % 3 === 0 ? pal.glowAlt : glowHex;
            ctx2d.fillRect(30 + i * barW, h - 28 - bh, barW - 8, bh);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matRearDecal = makeCanvasDecal('mat_midi_rear_io_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#525C6C';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('USB-C', 36, 52, 110);
        ctx2d.fillText('MIDI OUT', 162, 52, 130);
        ctx2d.fillText('SUSTAIN', 306, 52, 115);
        ctx2d.fillText('PWR', 432, 52, 68);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(34, 82, w - 68, 8);
    }, { width: 512, height: 128, transparent: false, roughness: 0.55 });

    const matPlaqueDecal = makeCanvasDecal('mat_midi_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText(is25 ? 'OP-25 PRO MIDI' : 'OP-15 MINI MIDI', 28, 72, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('USB-C  |  8 RGB PADS  |  OLED', 28, 118, w - 56);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_midi_chassis) matByName.mat_midi_chassis.color.set(p.chassis);
        if (matByName.mat_midi_deck) matByName.mat_midi_deck.color.set(p.deck);
        if (matByName.mat_midi_cheek) matByName.mat_midi_cheek.color.set(p.cheek);
        if (matByName.mat_midi_plinth) matByName.mat_midi_plinth.color.set(p.plinth);
        if (matByName.mat_midi_rubber) matByName.mat_midi_rubber.color.set(p.rubber);
        if (matByName.mat_midi_metal) matByName.mat_midi_metal.color.set(p.metal);
        if (matByName.mat_midi_key_white) matByName.mat_midi_key_white.color.set(p.keyWhite);
        if (matByName.mat_midi_key_black) matByName.mat_midi_key_black.color.set(p.keyBlack);
        if (matByName.mat_midi_glow) {
            matByName.mat_midi_glow.color.set(g);
            setDayEmissive(matByName.mat_midi_glow, g, 0.38);
            setNightEmissive(matByName.mat_midi_glow, g, 1.45);
        }
        if (matByName.mat_midi_glow_alt) {
            matByName.mat_midi_glow_alt.color.set(p.glowAlt);
            setDayEmissive(matByName.mat_midi_glow_alt, p.glowAlt, 0.32);
            setNightEmissive(matByName.mat_midi_glow_alt, p.glowAlt, 1.35);
        }
        if (matByName.mat_midi_oled_decal) {
            setDayEmissive(matByName.mat_midi_oled_decal, g, 0.35);
            setNightEmissive(matByName.mat_midi_oled_decal, g, 1.25);
        }
        if (matByName.mat_midi_plaque_decal) {
            setDayEmissive(matByName.mat_midi_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_midi_plaque_decal, g, 1.15);
        }
    });

    // --- 1. Studio Display Plinth or Rubber Desk Feet ---
    if (hasStudioStand) {
        const plinth = markNamedPart(makeMesh(
            'midi_showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.014 * S, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.095 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`midi_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.42), 0.011 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cradleGeo = makeRoundedBox(0.085 * S, L.standH - L.plinthH + 0.032 * S, L.plinthD * 0.72, 0.012 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const cradle = makeMesh(`midi_stand_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matMetal);
            cradle.position.set(sx * (L.plinthW * 0.34), L.plinthH + (L.standH - L.plinthH) * 0.5 + 0.008 * S, 0);
            animGroup.add(cradle);
        }
        cradleGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'midi_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.068 * S, 0.028 * S, 0.008 * S, 2, 2.5),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('midi_plaque_face', plaqueHousing, matPlaqueDecal, [0.275 * S, 0.050 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    } else {
        const rubberFootGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.036 * S, 0.010 * S], [0.032 * S, 0.028 * S], [0, 0.028 * S]
        ], lodSeg(14, 10));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`midi_desk_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rubberFootGeo, matRubber);
                foot.position.set(sx * (L.bodyW * 0.42), 0, sz * (L.bodyD * 0.38));
                animGroup.add(foot);
            }
        }
        rubberFootGeo.dispose();
    }

    // --- 2. Primary Chassis, Stepped Control Deck & Sculpted Side Cheeks ---
    const chassisBase = markNamedPart(makeMesh(
        'midi_chassis_base',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, 3, 2.55),
        matChassis
    ));
    chassisBase.position.set(0, L.chassisBaseY + L.bodyH * 0.5, 0);
    animGroup.add(chassisBase);

    const upperDeckH = (L.rearDeckH - L.bodyH) + 0.014 * S;
    const upperDeck = markNamedPart(makeMesh(
        'midi_control_deck',
        makeRoundedBox(L.bodyW - 0.024 * S, upperDeckH, L.rearDeckD, 0.014 * S, 2, 2.5),
        matDeck
    ));
    upperDeck.position.set(0, L.deckTopY - upperDeckH * 0.5, L.rearDeckZ);
    animGroup.add(upperDeck);

    const halfD = L.bodyD * 0.5 + 0.006 * S;
    const stepZ = L.rearDeckZ + L.rearDeckD * 0.5 + 0.004 * S;
    const cheekPts = [
        [-halfD, 0],
        [halfD, 0],
        [halfD, L.bodyH + 0.012 * S],
        [stepZ + 0.018 * S, L.bodyH + 0.014 * S],
        [stepZ - 0.024 * S, L.rearDeckH + 0.014 * S],
        [-halfD, L.rearDeckH + 0.014 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekT, 0.007 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const screwGeo = makeLatheProfile([
        [0, 0], [L.rScrew, 0], [L.rScrew, 0.006 * S], [L.rScrew * 0.72, 0.009 * S], [0, 0.009 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'r' : 'l';
        const cheek = markNamedPart(makeMesh(`midi_side_cheek_${tag}`, cheekGeo, matCheek));
        cheek.position.set(sx * (L.bodyW * 0.5 + L.cheekT * 0.34), L.chassisBaseY - 0.002 * S, 0);
        animGroup.add(cheek);

        for (const [sz, sy] of [[-halfD * 0.68, L.rearDeckH * 0.66], [halfD * 0.66, L.bodyH * 0.56]]) {
            const screw = makeMesh(`midi_cheek_screw_${tag}_${sz < 0 ? 'b' : 'f'}`, screwGeo, matMetal);
            screw.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            screw.position.set(sx * (L.bodyW * 0.5 + L.cheekT * 0.84), L.chassisBaseY + sy, sz);
            animGroup.add(screw);
        }
    }
    cheekGeo.dispose();
    screwGeo.dispose();

    // --- 3. Front Keybed & Sculpted Piano Keys ---
    const keyStartX = L.wheelBayX + 0.078 * S;
    const keyEndX = L.bodyW * 0.5 - 0.032 * S;
    const keysTotalW = keyEndX - keyStartX;
    const whitePitch = keysTotalW / L.whiteKeyCount;
    const whiteKeyW = whitePitch * 0.87;
    const whiteKeyH = 0.028 * S;
    const whiteKeyD = L.keybedD * 0.92;

    const keybedTrough = makeMesh(
        'midi_keybed_trough',
        makeRoundedBox(keysTotalW + 0.020 * S, 0.014 * S, L.keybedD + 0.012 * S, 0.004 * S, 2, 2.4),
        matRubber
    );
    keybedTrough.position.set((keyStartX + keyEndX) * 0.5, L.keybedTopY - 0.002 * S, L.keybedZ);
    animGroup.add(keybedTrough);

    const whiteKeyGeo = makeRoundedBox(whiteKeyW, whiteKeyH, whiteKeyD, 0.0045 * S, 2, 2.5);
    const blackKeyW = whitePitch * 0.56;
    const blackKeyH = 0.026 * S;
    const blackKeyD = whiteKeyD * 0.58;
    const blackKeyGeo = makeRoundedBox(blackKeyW, blackKeyH, blackKeyD, 0.004 * S, 2, 2.5);
    const blackPattern = new Set([0, 1, 3, 4, 5]);

    for (let i = 0; i < L.whiteKeyCount; i++) {
        const kx = keyStartX + (i + 0.5) * whitePitch;
        const wKey = makeMesh(`midi_white_key_${i + 1}`, whiteKeyGeo, matKeyWhite);
        wKey.position.set(kx, L.keybedTopY + whiteKeyH * 0.36, L.keybedZ + 0.004 * S);
        animGroup.add(wKey);

        if (i < L.whiteKeyCount - 1 && blackPattern.has(i % 7)) {
            const bKey = makeMesh(`midi_black_key_${i + 1}`, blackKeyGeo, matKeyBlack);
            bKey.position.set(kx + whitePitch * 0.5, L.keybedTopY + whiteKeyH * 0.84, L.keybedZ - whiteKeyD * 0.19);
            animGroup.add(bKey);
        }
    }
    whiteKeyGeo.dispose();
    blackKeyGeo.dispose();

    // --- 4. Articulated Pitch & Modulation Wheels (Zeroed Pivots) ---
    const wheelWell = markNamedPart(makeMesh(
        'midi_wheel_well',
        makeRecessedPanel(0.115 * S, 0.022 * S, L.keybedD * 0.84, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }),
        matDeck
    ));
    wheelWell.position.set(L.wheelBayX, L.keybedTopY + 0.005 * S, L.keybedZ);
    animGroup.add(wheelWell);

    const wheelGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rWheel * 0.86, -0.012 * S], [L.rWheel, -0.009 * S],
        [L.rWheel, 0.009 * S], [L.rWheel * 0.86, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(18, 12));
    const wheelNotchGeo = makeRoundedBox(0.026 * S, 0.009 * S, 0.010 * S, 0.002 * S, 2, 2.3);

    for (const [wName, dx, matInd] of [['pitch_wheel_pivot', -0.024 * S, matGlow], ['mod_wheel_pivot', 0.024 * S, matGlowAlt]]) {
        const wPivot = markNamedPart(mountPivotAtLocal(wName, animGroup, [L.wheelBayX + dx, L.keybedTopY + 0.004 * S, L.keybedZ], {
            role: 'rotary_control', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 40] }
        }));
        const wheelMesh = makeMesh(`${wName}_drum`, wheelGeo, matRubber);
        wheelMesh.rotation.z = Math.PI * 0.5;
        const notch = makeMesh(`${wName}_notch`, wheelNotchGeo, matInd, false);
        notch.position.set(0, L.rWheel - 0.002 * S, 0);
        wPivot.add(wheelMesh, notch);
    }
    wheelGeo.dispose();
    wheelNotchGeo.dispose();

    // --- 5. Left Deck: 8 Velocity-Sensitive RGB Drum Pads ---
    const padCenterX = (is25 ? -0.355 : -0.235) * S;
    const padW = (is25 ? 0.070 : 0.054) * S;
    const padD = Math.min(0.068 * S, L.rearDeckD * 0.34);
    const padStepX = padW + 0.015 * S;
    const padStepZ = padD + 0.018 * S;

    const padCollarGeo = makeRoundedBox(padW + 0.008 * S, 0.012 * S, padD + 0.008 * S, 0.004 * S, 2, 2.4);
    const padCapGeo = makeRoundedBox(padW, 0.016 * S, padD, 0.005 * S, 2, 2.5);
    for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 4; col++) {
            const px = padCenterX + (col - 1.5) * padStepX;
            const pz = L.rearDeckZ + (row - 0.5) * padStepZ;
            const padIdx = row * 4 + col + 1;
            const ledMat = (row + col) % 2 === 0 ? matGlow : matGlowAlt;
            const collar = makeMesh(`midi_pad_led_${padIdx}`, padCollarGeo, ledMat, false);
            collar.position.set(px, L.deckTopY + 0.002 * S, pz);
            const cap = makeMesh(`midi_drum_pad_${padIdx}`, padCapGeo, matRubber);
            cap.position.set(px, L.deckTopY + 0.010 * S, pz);
            animGroup.add(collar, cap);
        }
    }
    padCollarGeo.dispose();
    padCapGeo.dispose();

    // --- 6. Center Deck: OLED Display, Master Data Encoder (core_pivot) & Transport ---
    const centerZoneX = (is25 ? -0.035 : 0.020) * S;
    const oledW = (is25 ? 0.175 : 0.150) * S;
    const oledD = Math.min(0.092 * S, L.rearDeckD * 0.38);
    const oledZ = L.rearDeckZ - L.rearDeckD * 0.20;

    const oledHousing = markNamedPart(makeMesh(
        'midi_oled_housing',
        makeRoundedBox(oledW, 0.018 * S, oledD, 0.006 * S, 2, 2.5),
        matPlinth
    ));
    oledHousing.position.set(centerZoneX, L.deckTopY + 0.005 * S, oledZ);
    animGroup.add(oledHousing);

    mountSurfaceDecal('midi_oled_screen', oledHousing, matOledDecal, [oledW * 0.86, oledD * 0.78], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const oledGlass = makeMesh(
        'midi_oled_glass',
        makeRoundedBox(oledW * 0.90, 0.004 * S, oledD * 0.82, 0.002 * S, 2, 2.4),
        matGlass,
        false
    );
    oledGlass.position.set(centerZoneX, L.deckTopY + 0.017 * S, oledZ);
    animGroup.add(oledGlass);

    const lowerCenterZ = L.rearDeckZ + L.rearDeckD * 0.24;
    const masterDialX = centerZoneX - oledW * 0.30;
    const masterRing = makeMesh(
        'midi_master_dial_led',
        makeLatheProfile([
            [0, 0], [L.rMasterDial + 0.006 * S, 0], [L.rMasterDial + 0.006 * S, 0.008 * S], [0, 0.008 * S]
        ], lodSeg(18, 12)),
        matGlow,
        false
    );
    masterRing.position.set(masterDialX, L.deckTopY - 0.002 * S, lowerCenterZ);
    animGroup.add(masterRing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [masterDialX, L.deckTopY + 0.004 * S, lowerCenterZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const masterCap = makeMesh(
        'midi_master_dial_cap',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rMasterDial, 0], [L.rMasterDial, 0.022 * S],
            [L.rMasterDial * 0.88, 0.028 * S], [0, 0.028 * S]
        ], lodSeg(20, 14))),
        matMetal
    );
    const masterTick = makeMesh('midi_master_dial_tick', makeRoundedBox(0.005 * S, 0.006 * S, 0.014 * S, 0.0015 * S, 2, 2.3), matGlow, false);
    masterTick.position.set(0, 0.028 * S, L.rMasterDial * 0.48);
    corePivot.add(masterCap, masterTick);

    const transportBtnGeo = makeRoundedBox(0.020 * S, 0.012 * S, 0.018 * S, 0.003 * S, 2, 2.4);
    const transportStartX = centerZoneX + 0.006 * S;
    for (let t = 0; t < 4; t++) {
        const tx = transportStartX + (t % 2) * 0.032 * S;
        const tz = lowerCenterZ + (Math.floor(t / 2) - 0.5) * 0.028 * S;
        const tMat = t === 2 ? matGlowAlt : (t === 1 ? matGlow : matChassis);
        const btn = makeMesh(`midi_transport_btn_${t + 1}`, transportBtnGeo, tMat);
        btn.position.set(tx, L.deckTopY + 0.004 * S, tz);
        animGroup.add(btn);
    }
    transportBtnGeo.dispose();

    // --- 7. Right Deck: Rotary Encoders & Channel Faders ---
    const encCenterX = (is25 ? 0.215 : 0.195) * S;
    const encStepX = 0.060 * S;
    const encStepZ = Math.min(0.072 * S, L.rearDeckD * 0.36);

    const knobBaseGeo = makeLatheProfile([
        [0, 0], [L.rKnob, 0], [L.rKnob * 0.94, 0.024 * S],
        [L.rKnob * 0.82, 0.028 * S], [0, 0.028 * S]
    ], lodSeg(14, 10));
    const knobTickGeo = makeRoundedBox(0.004 * S, 0.005 * S, 0.010 * S, 0.001 * S, 2, 2.2);

    for (let r = 0; r < 2; r++) {
        for (let c = 0; c < L.encoderCols; c++) {
            const ex = encCenterX + (c - (L.encoderCols - 1) * 0.5) * encStepX;
            const ez = L.rearDeckZ + (r - 0.5) * encStepZ;
            const idx = r * L.encoderCols + c + 1;
            const knob = makeMesh(`midi_encoder_knob_${idx}`, knobBaseGeo, matMetal);
            knob.position.set(ex, L.deckTopY - 0.002 * S, ez);
            const tick = makeMesh(`midi_encoder_tick_${idx}`, knobTickGeo, matGlow, false);
            const ang = -0.9 + ((idx * 0.57) % 1.8);
            tick.position.set(ex + Math.sin(ang) * L.rKnob * 0.45, L.deckTopY + 0.026 * S, ez + Math.cos(ang) * L.rKnob * 0.45);
            tick.rotation.y = ang;
            animGroup.add(knob, tick);
        }
    }
    knobBaseGeo.dispose();
    knobTickGeo.dispose();

    const faderCenterX = (is25 ? 0.460 : 0.325) * S;
    const faderStepX = (is25 ? 0.042 : 0.048) * S;
    const faderTrackD = Math.min(0.145 * S, L.rearDeckD * 0.68);
    const faderLevels = [-0.28, 0.24, 0.08, 0.34];

    const faderTrackGeo = makeRoundedBox(0.012 * S, 0.008 * S, faderTrackD, 0.002 * S, 2, 2.3);
    const faderCapGeo = makeRoundedBox(0.024 * S, 0.020 * S, 0.032 * S, 0.004 * S, 2, 2.5);
    const faderStripeGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.005 * S, 0.001 * S, 2, 2.2);

    for (let f = 0; f < L.faderCount; f++) {
        const fx = faderCenterX + (f - (L.faderCount - 1) * 0.5) * faderStepX;
        const track = makeMesh(`midi_fader_track_${f + 1}`, faderTrackGeo, matPlinth);
        track.position.set(fx, L.deckTopY + 0.001 * S, L.rearDeckZ);
        const fz = L.rearDeckZ - faderLevels[f % faderLevels.length] * faderTrackD;
        const cap = makeMesh(`midi_fader_cap_${f + 1}`, faderCapGeo, matMetal);
        cap.position.set(fx, L.deckTopY + 0.012 * S, fz);
        const stripe = makeMesh(`midi_fader_stripe_${f + 1}`, faderStripeGeo, matGlow, false);
        stripe.position.set(fx, L.deckTopY + 0.023 * S, fz);
        animGroup.add(track, cap, stripe);
    }
    faderTrackGeo.dispose();
    faderCapGeo.dispose();
    faderStripeGeo.dispose();

    // --- 8. Rear I/O Panel (Back-3/4 Polish: USB-C, MIDI DIN, Sustain Jack, Power Switch) ---
    const rearIoY = L.chassisBaseY + L.bodyH * 0.62;
    const rearIoZ = -L.bodyD * 0.5;
    const rearPlateW = (is25 ? 0.44 : 0.36) * S;

    const rearIoPlate = markNamedPart(makeMesh(
        'midi_rear_io_plate',
        makeRoundedBox(rearPlateW, 0.054 * S, 0.018 * S, 0.004 * S, 2, 2.4),
        matPlinth
    ));
    rearIoPlate.position.set(0, rearIoY, rearIoZ - 0.002 * S);
    animGroup.add(rearIoPlate);

    mountSurfaceDecal('midi_rear_io_labels', rearIoPlate, matRearDecal, [rearPlateW * 0.90, 0.044 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const usbShroud = makeMesh('midi_usb_c_port', makeRoundedBox(0.032 * S, 0.015 * S, 0.016 * S, 0.004 * S, 2, 2.5), matMetal);
    usbShroud.position.set(-rearPlateW * 0.34, rearIoY - 0.006 * S, rearIoZ - 0.012 * S);
    const usbCore = makeMesh('midi_usb_c_cavity', makeRoundedBox(0.022 * S, 0.008 * S, 0.012 * S, 0.002 * S, 2, 2.2), matRubber);
    usbCore.position.set(-rearPlateW * 0.34, rearIoY - 0.006 * S, rearIoZ - 0.016 * S);

    const dinGeo = makeLatheProfile([
        [0, 0], [L.rJack * 1.25, 0], [L.rJack * 1.25, 0.014 * S],
        [L.rJack * 1.05, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(14, 10));
    const midiDin = makeMesh('midi_din_out_jack', dinGeo, matMetal);
    midiDin.rotation.x = -Math.PI * 0.5;
    midiDin.position.set(-rearPlateW * 0.08, rearIoY - 0.006 * S, rearIoZ - 0.008 * S);

    const sustainJack = makeMesh('midi_sustain_jack', dinGeo, matMetal);
    sustainJack.rotation.x = -Math.PI * 0.5;
    sustainJack.scale.set(0.80, 1.0, 0.80);
    sustainJack.position.set(rearPlateW * 0.16, rearIoY - 0.006 * S, rearIoZ - 0.008 * S);
    dinGeo.dispose();

    const pwrSwitch = makeMesh('midi_power_switch', makeRoundedBox(0.024 * S, 0.016 * S, 0.018 * S, 0.003 * S, 2, 2.3), matGlowAlt);
    pwrSwitch.position.set(rearPlateW * 0.36, rearIoY - 0.006 * S, rearIoZ - 0.012 * S);
    animGroup.add(usbShroud, usbCore, midiDin, sustainJack, pwrSwitch);

    // --- 9. Sockets & Analytical Collider ---
    addSocket('label_anchor', animGroup, [0, L.deckTopY + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_midi_controller_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
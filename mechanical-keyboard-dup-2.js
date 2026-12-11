// Asset: mechanical_keyboard | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Custom CNC Mechanical Keyboard with sculpted tapered keycaps, OLED telemetry screen, rotary encoder, wrist rest & coiled aviator cable.
export const meta = {
    id: 'mechanical_keyboard',
    name: 'Custom CNC Mechanical Keyboard',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'tactile_hardware'],
    sceneTags: ['keyboard', 'mechanical', 'hardware', 'tech', 'desk', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_slate', options: ['cyber_slate', 'retro_beige', 'botanical_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        layoutSize: { type: 'select', group: 'structure', default: '75_pro', options: ['65_compact', '75_pro', 'tkl_80'] },
        hasWristRest: { type: 'boolean', group: 'structure', default: true },
        hasCoiledCable: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: '75% Pro Cyber Slate',
            values: { colorway: 'cyber_slate', accentColor: '', layoutSize: '75_pro', hasWristRest: true, hasCoiledCable: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: '65% Retro Minimal',
            values: { colorway: 'retro_beige', accentColor: '', layoutSize: '65_compact', hasWristRest: false, hasCoiledCable: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'TKL Botanical Studio',
            values: { colorway: 'botanical_walnut', accentColor: '', layoutSize: 'tkl_80', hasWristRest: true, hasCoiledCable: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night RGB Battlestation',
            values: { colorway: 'cyber_slate', accentColor: '#00E5FF', layoutSize: '75_pro', hasWristRest: false, hasCoiledCable: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'TKL Classic Wireless',
            values: { colorway: 'retro_beige', accentColor: '#FF9E2C', layoutSize: 'tkl_80', hasWristRest: true, hasCoiledCable: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wireless_ergonomic_mouse', 'studio_monitor_headphones', 'stream_macro_deck', 'minimal_desk_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_slate', 'retro_beige', 'botanical_walnut'], 'cyber_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const layoutSize = pick(options.layoutSize, ['65_compact', '75_pro', 'tkl_80'], '75_pro');
    const hasWristRest = options.hasWristRest !== undefined ? Boolean(options.hasWristRest) : true;
    const hasCoiledCable = options.hasCoiledCable !== undefined ? Boolean(options.hasCoiledCable) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, layoutSize, hasWristRest, hasCoiledCable, nightMode, scale: S });

    const PALETTES = {
        cyber_slate: {
            case: '#2B313C',
            keyAlpha: '#DCE3EC',
            keyMod: '#485263',
            keyAccent: '#2F6FD6',
            brass: '#D4A24C',
            wood: '#6E4726',
            cable: '#232830',
            glow: '#00E5FF'
        },
        retro_beige: {
            case: '#DDD4C3',
            keyAlpha: '#F2ECE1',
            keyMod: '#B5AC9C',
            keyAccent: '#C94A38',
            brass: '#C99B49',
            wood: '#9C6B3F',
            cable: '#524C44',
            glow: '#FF9E2C'
        },
        botanical_walnut: {
            case: '#2D453B',
            keyAlpha: '#EEF2EC',
            keyMod: '#567868',
            keyAccent: '#3B8C5A',
            brass: '#D4A24C',
            wood: '#784E2C',
            cable: '#2E3B35',
            glow: '#52E5A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const is65 = layoutSize === '65_compact';
    const isTkl = layoutSize === 'tkl_80';
    const colsU = is65 ? 12.0 : (isTkl ? 15.5 : 13.5);
    const rowCount = is65 ? 5 : 6;
    const uPitch = 0.080 * S;
    const bezelX = 0.056 * S;
    const bezelZ = 0.048 * S;
    const wellW = colsU * uPitch;
    const wellD = rowCount * uPitch;
    const caseW = wellW + bezelX * 2;
    const caseD = wellD + bezelZ * 2;
    const footH = 0.016 * S;
    const yFrontTop = footH + 0.064 * S;
    const yRearTop = footH + 0.126 * S;
    const tiltRad = Math.atan2(yRearTop - yFrontTop, caseD);
    const yMidTop = (yFrontTop + yRearTop) * 0.5;

    const L = strictLayout({
        S,
        colsU,
        rowCount,
        uPitch,
        bezelX,
        bezelZ,
        wellW,
        wellD,
        caseW,
        caseD,
        halfW: caseW * 0.5,
        halfD: caseD * 0.5,
        footH,
        yFrontTop,
        yRearTop,
        yMidTop,
        tiltRad,
        cosTilt: Math.cos(tiltRad),
        sinTilt: Math.sin(tiltRad),
        keyGap: 0.009 * S,
        keyBaseH: 0.030 * S,
        wallH: 0.022 * S,
        rKnob: 0.036 * S,
        rCable: 0.011 * S,
        rCoil: 0.028 * S,
        restD: 0.195 * S,
        restGap: 0.032 * S
    });

    const matCase = makeMat('mat_kb_case', 'primary_surface', {
        color: pal.case, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', hdrClearcoat: 0.35
    });
    const matKeyAlpha = makeMat('mat_kb_key_alpha', 'secondary_trim', {
        color: pal.keyAlpha, roughness: 0.62, metalness: 0.02
    });
    const matKeyMod = makeMat('mat_kb_key_mod', 'cloth_accent', {
        color: pal.keyMod, roughness: 0.66, metalness: 0.02
    });
    const matKeyAccent = makeMat('mat_kb_key_accent', 'secondary_trim', {
        color: pal.keyAccent, roughness: 0.42, metalness: 0.04, clearcoat: 0.25
    });
    const matBrass = makeMat('mat_kb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_kb_rubber', 'stone_mineral', {
        color: pal.cable, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_kb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_kb_glass', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_kb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kb_case) matByName.mat_kb_case.color.set(p.case);
        if (matByName.mat_kb_key_alpha) matByName.mat_kb_key_alpha.color.set(p.keyAlpha);
        if (matByName.mat_kb_key_mod) matByName.mat_kb_key_mod.color.set(p.keyMod);
        if (matByName.mat_kb_key_accent) matByName.mat_kb_key_accent.color.set(p.keyAccent);
        if (matByName.mat_kb_brass) matByName.mat_kb_brass.color.set(p.brass);
        if (matByName.mat_kb_wood) matByName.mat_kb_wood.color.set(p.wood);
        if (matByName.mat_kb_rubber) matByName.mat_kb_rubber.color.set(p.cable);
        if (matByName.mat_kb_glow) {
            matByName.mat_kb_glow.color.set(g);
            setDayEmissive(matByName.mat_kb_glow, g, 0.32);
            setNightEmissive(matByName.mat_kb_glow, g, 1.55);
        }
    });

    // 1. Primary CNC Wedge Chassis (extruded along X so u->+Z, v->+Y)
    const wedgePts = [
        [-L.halfD, L.footH],
        [L.halfD, L.footH],
        [L.halfD, L.yFrontTop],
        [-L.halfD, L.yRearTop]
    ];
    const chassisMesh = markNamedPart(makeMesh(
        'kb_cnc_chassis',
        makeBeveledExtrude(wedgePts, L.caseW, 0.012 * S, {
            axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
        }),
        matCase
    ));
    animGroup.add(chassisMesh);

    // Translucent RGB Underglow Diffuser Strip inset along lower chassis skirt
    const diffuserStrip = markNamedPart(makeMesh(
        'kb_underglow_strip',
        makeRoundedBox(L.caseW + 0.008 * S, 0.014 * S, L.caseD + 0.008 * S, 0.005 * S, 2, 2.4),
        matGlow,
        false
    ));
    diffuserStrip.position.set(0, L.footH + 0.016 * S, 0);
    animGroup.add(diffuserStrip);

    // 4 Chunky Silicone Rubber Feet + Dual Rear Flip-Out Kickstand Feet
    const footGeo = makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.044 * S, 0.006 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`kb_rubber_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.halfW - 0.095 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.halfD - 0.065 * S));
            animGroup.add(foot);
        }
        const kickStand = makeMesh(
            `kb_kickstand_${sx > 0 ? 'r' : 'l'}`,
            makeRoundedBox(0.052 * S, 0.018 * S, 0.072 * S, 0.005 * S, 2, 2.3),
            matBrass
        );
        kickStand.position.set(sx * (L.halfW - 0.19 * S), L.footH + 0.003 * S, -L.halfD + 0.068 * S);
        animGroup.add(kickStand);
    }
    footGeo.dispose();

    // 2. Back 3/4 Detail: Brushed Brass Rear Weight Bar, Spec Plaque, Hex Screws & Recessed USB-C Port
    const rearWeight = markNamedPart(makeMesh(
        'kb_rear_brass_weight',
        makeRoundedBox(L.caseW * 0.62, 0.056 * S, 0.026 * S, 0.007 * S, 2, 2.4),
        matBrass
    ));
    rearWeight.position.set(0, L.footH + 0.064 * S, -L.halfD - 0.006 * S);
    animGroup.add(rearWeight);

    const matRearPlaque = makeCanvasDecal('mat_kb_rear_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F5EFE6';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`OPENPOLY CNC-${is65 ? '65' : (isTkl ? '80' : '75')}`, w * 0.5, h * 0.42, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('GASKET MOUNT · EDITION 01', w * 0.5, h * 0.74, w - 56);
    }, { width: 512, height: 144, roughness: 0.34, metalness: 0.35 });
    mountSurfaceDecal('kb_rear_plaque_decal', rearWeight, matRearPlaque, [L.caseW * 0.44, 0.036 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const screwGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`kb_rear_screw_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matCase);
            screw.rotation.x = Math.PI * 0.5;
            screw.position.set(sx * (L.caseW * 0.275), L.footH + 0.064 * S + sy * 0.016 * S, -L.halfD - 0.016 * S);
            animGroup.add(screw);
        }
    }
    screwGeo.dispose();

    const usbPortX = -L.halfW + 0.16 * S;
    const usbPortY = L.footH + 0.068 * S;
    const usbPort = markNamedPart(makeMesh(
        'kb_usbc_port_bay',
        makeRecessedPanel(0.088 * S, 0.042 * S, 0.030 * S, 0.011 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' }),
        matRubber
    ));
    usbPort.position.set(usbPortX, usbPortY, -L.halfD - 0.004 * S);
    animGroup.add(usbPort);

    // 3. Tilted Top Deck Group (exact slope match to wedge chassis)
    const deckTiltGroup = makeGroup('kb_deck_tilt');
    deckTiltGroup.position.set(0, L.yMidTop, 0);
    deckTiltGroup.rotation.x = L.tiltRad;
    animGroup.add(deckTiltGroup);

    const deckDepth = L.caseD / L.cosTilt;
    const wellInnerD = L.wellD / L.cosTilt;

    // Switch Plate sitting flush on wedge top
    const switchPlate = markNamedPart(makeMesh(
        'kb_switch_plate',
        makeRoundedBox(L.wellW + 0.016 * S, 0.014 * S, wellInnerD + 0.016 * S, 0.004 * S, 1, 2.2),
        matBrass
    ));
    switchPlate.position.set(0, -0.002 * S, 0);
    deckTiltGroup.add(switchPlate);

    // 4-Rail Raised CNC Top Bezel Frame forming a true recessed key well
    const railRear = makeMesh('kb_bezel_rear', makeRoundedBox(L.caseW, L.wallH, L.bezelZ, 0.008 * S, 2, 2.4), matCase);
    railRear.position.set(0, L.wallH * 0.38, -(deckDepth - L.bezelZ) * 0.5);
    const railFront = makeMesh('kb_bezel_front', makeRoundedBox(L.caseW, L.wallH, L.bezelZ, 0.008 * S, 2, 2.4), matCase);
    railFront.position.set(0, L.wallH * 0.38, (deckDepth - L.bezelZ) * 0.5);
    const sideRailLen = deckDepth - L.bezelZ * 1.6;
    const railLeft = makeMesh('kb_bezel_left', makeRoundedBox(L.bezelX, L.wallH, sideRailLen, 0.008 * S, 2, 2.4), matCase);
    railLeft.position.set(-(L.caseW - L.bezelX) * 0.5, L.wallH * 0.38, 0);
    const railRight = makeMesh('kb_bezel_right', makeRoundedBox(L.bezelX, L.wallH, sideRailLen, 0.008 * S, 2, 2.4), matCase);
    railRight.position.set((L.caseW - L.bezelX) * 0.5, L.wallH * 0.38, 0);
    deckTiltGroup.add(railRear, railFront, railLeft, railRight);

    // 4. Sculpted Tapered Keycap Matrix, OLED Telemetry Screen & Rotary Encoder
    const rows = [];
    if (!is65) {
        if (isTkl) {
            rows.push([
                [1, 'accent'], [0.5, 'gap'],
                [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [0.25, 'gap'],
                [1, 'mod'], [1, 'mod'], [1, 'mod'], [1, 'mod'], [0.25, 'gap'],
                [1, 'alpha'], [1, 'alpha'], [0.25, 'gap'],
                [2.0, 'oled'], [1.25, 'knob']
            ]);
        } else {
            rows.push([
                [1, 'accent'], [0.25, 'gap'],
                [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [0.25, 'gap'],
                [1, 'mod'], [1, 'mod'], [1, 'mod'], [1, 'mod'], [0.25, 'gap'],
                [1.75, 'oled'], [1.0, 'knob']
            ]);
        }
    }

    // Row 1: Number row
    if (is65) {
        rows.push([
            [1, 'accent'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1.0, 'oled'], [1.0, 'knob']
        ]);
    } else if (isTkl) {
        rows.push([
            [1, 'mod'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1.5, 'mod'], [0.5, 'gap'], [1, 'mod'], [1, 'mod'], [0.5, 'gap']
        ]);
    } else {
        rows.push([
            [1, 'mod'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1.5, 'mod'], [1, 'mod']
        ]);
    }

    // Row 2: QWERTY row
    if (is65) {
        rows.push([
            [1.25, 'mod'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1.75, 'mod']
        ]);
    } else if (isTkl) {
        rows.push([
            [1.5, 'mod'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1.0, 'mod'], [0.5, 'gap'], [1, 'mod'], [1, 'mod'], [0.5, 'gap']
        ]);
    } else {
        rows.push([
            [1.5, 'mod'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1.0, 'mod'], [1, 'mod']
        ]);
    }

    // Row 3: ASDF row
    if (is65) {
        rows.push([
            [1.5, 'mod'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [2.5, 'accent']
        ]);
    } else if (isTkl) {
        rows.push([
            [1.75, 'mod'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1.75, 'accent'], [0.5, 'gap'], [2.5, 'badge']
        ]);
    } else {
        rows.push([
            [1.75, 'mod'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1.75, 'accent'], [1, 'mod']
        ]);
    }

    // Row 4: ZXCV row
    if (is65) {
        rows.push([
            [1.75, 'mod'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1.25, 'mod'],
            [1, 'accent'], [1, 'mod']
        ]);
    } else if (isTkl) {
        rows.push([
            [2.0, 'mod'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [2.5, 'mod'], [1.5, 'gap'], [1, 'accent'], [0.5, 'gap']
        ]);
    } else {
        rows.push([
            [2.0, 'mod'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
            [1.5, 'mod'], [1, 'accent'], [1, 'mod']
        ]);
    }

    // Row 5: Bottom row
    if (is65) {
        rows.push([
            [1.25, 'mod'], [1.25, 'mod'], [4.5, 'accent'], [1, 'mod'], [1, 'mod'],
            [1, 'accent'], [1, 'accent'], [1, 'accent']
        ]);
    } else if (isTkl) {
        rows.push([
            [1.25, 'mod'], [1.25, 'mod'], [1.25, 'mod'], [5.25, 'accent'],
            [1.25, 'mod'], [1.25, 'mod'], [1.0, 'mod'], [0.25, 'gap'],
            [1, 'accent'], [1, 'accent'], [1, 'accent']
        ]);
    } else {
        rows.push([
            [1.25, 'mod'], [1.25, 'mod'], [1.25, 'mod'], [5.0, 'accent'],
            [1, 'mod'], [0.75, 'mod'], [1, 'accent'], [1, 'accent'], [1, 'accent']
        ]);
    }

    const rowHeightMult = is65 ? [1.08, 0.96, 0.92, 0.98, 1.04] : [1.12, 1.04, 0.96, 0.92, 0.98, 1.04];
    const startX = -L.wellW * 0.5;
    const startZ = -wellInnerD * 0.5;
    const rowStepZ = wellInnerD / rows.length;
    let keyIdx = 0;

    const matOledScreen = makeCanvasDecal('mat_kb_oled_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#090D14';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'top';
        ctx2d.fillText('118 WPM', 28, 26, w - 56);
        ctx2d.fillStyle = '#E6EDF7';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('LYR 01 · RGB', 28, 108, w - 56);
        for (let b = 0; b < 8; b++) {
            ctx2d.fillStyle = b < 6 ? glowHex : '#283345';
            ctx2d.fillRect(28 + b * 54, 174, 42, 46);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    for (let r = 0; r < rows.length; r++) {
        const row = rows[r];
        let cursorU = 0;
        const cz = startZ + (r + 0.5) * rowStepZ;
        const kH = L.keyBaseH * (rowHeightMult[r] || 1.0);
        for (let c = 0; c < row.length; c++) {
            const [units, role] = row[c];
            const cx = startX + (cursorU + units * 0.5) * L.uPitch;
            cursorU += units;
            if (role === 'gap') continue;

            if (role === 'oled') {
                const oledW = units * L.uPitch - L.keyGap;
                const oledD = rowStepZ - L.keyGap;
                const oledBezel = markNamedPart(makeMesh(
                    'kb_oled_bezel',
                    makeRoundedBox(oledW, 0.022 * S, oledD, 0.005 * S, 2, 2.4),
                    matCase
                ));
                oledBezel.position.set(cx, 0.011 * S, cz);
                deckTiltGroup.add(oledBezel);
                mountSurfaceDecal('kb_oled_display', oledBezel, matOledScreen, [oledW * 0.84, oledD * 0.74], {
                    face: '+y', surfaceOffset: 0.0035 * S, parent: deckTiltGroup
                });
                const oledLens = makeMesh(
                    'kb_oled_glass',
                    makeRoundedBox(oledW * 0.88, 0.004 * S, oledD * 0.78, 0.0015 * S, 1, 2.2),
                    matGlass,
                    false
                );
                oledLens.position.set(cx, 0.025 * S, cz);
                deckTiltGroup.add(oledLens);
                continue;
            }

            if (role === 'knob') {
                const knobBase = makeMesh(
                    'kb_knob_collar',
                    new THREE.CylinderGeometry(L.rKnob * 0.92, L.rKnob * 1.02, 0.012 * S, 16),
                    matRubber
                );
                knobBase.position.set(cx, 0.006 * S, cz);
                deckTiltGroup.add(knobBase);

                const knobHalo = makeMesh(
                    'kb_knob_led_ring',
                    new THREE.TorusGeometry(L.rKnob * 0.84, 0.004 * S, 8, 20),
                    matGlow,
                    false
                );
                knobHalo.rotation.x = Math.PI * 0.5;
                knobHalo.position.set(cx, 0.013 * S, cz);
                deckTiltGroup.add(knobHalo);

                const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', deckTiltGroup, [cx, 0.014 * S, cz], {
                    role: 'energy_core', order: 'XYZ', axes: ['y'],
                    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
                }));
                const knobProfile = [
                    [0, 0],
                    [L.rKnob * 0.82, 0],
                    [L.rKnob * 0.86, 0.008 * S],
                    [L.rKnob * 0.86, 0.032 * S],
                    [L.rKnob * 0.74, 0.040 * S],
                    [0, 0.040 * S]
                ];
                const knobDial = markNamedPart(makeMesh('kb_rotary_encoder', makeLatheProfile(knobProfile, 20), matBrass));
                const knobNotch = makeMesh('kb_rotary_indicator', makeRoundedBox(0.007 * S, 0.005 * S, 0.018 * S, 0.002 * S, 1, 2.2), matGlow, false);
                knobNotch.position.set(0, 0.041 * S, -L.rKnob * 0.42);
                corePivot.add(knobDial, knobNotch);
                continue;
            }

            if (role === 'badge') {
                const badgeW = units * L.uPitch - L.keyGap;
                const badgeBar = makeMesh(
                    'kb_deck_brass_badge',
                    makeRoundedBox(badgeW, 0.018 * S, rowStepZ * 0.62, 0.005 * S, 2, 2.4),
                    matBrass
                );
                badgeBar.position.set(cx, 0.009 * S, cz);
                const ledPip = makeMesh('kb_status_led_pip', makeRoundedBox(badgeW * 0.36, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.2), matGlow, false);
                ledPip.position.set(cx, 0.019 * S, cz);
                deckTiltGroup.add(badgeBar, ledPip);
                continue;
            }

            const kW = units * L.uPitch - L.keyGap;
            const kD = rowStepZ - L.keyGap;
            const matKey = role === 'accent' ? matKeyAccent : (role === 'mod' ? matKeyMod : matKeyAlpha);
            const capMesh = makeMesh(
                `kb_key_${r}_${keyIdx++}`,
                makeRoundedBox(kW, kH, kD, 0.0065 * S, 1, 2.35, 0.82),
                matKey
            );
            capMesh.position.set(cx, kH * 0.5 + 0.003 * S, cz);
            deckTiltGroup.add(capMesh);
        }
    }

    // 5. Optional Sculpted Walnut Wrist Rest (+Z front)
    if (hasWristRest) {
        const restZCenter = L.halfD + L.restGap + L.restD * 0.5;
        const restPts = [
            [-L.restD * 0.5, L.footH * 0.6],
            [L.restD * 0.5, L.footH * 0.6],
            [L.restD * 0.5, L.footH * 0.6 + 0.036 * S],
            [-L.restD * 0.5, L.yFrontTop - 0.004 * S]
        ];
        const wristRest = markNamedPart(makeMesh(
            'kb_wrist_rest',
            makeBeveledExtrude(restPts, L.caseW, 0.010 * S, {
                axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
            }),
            matWood
        ));
        wristRest.position.set(0, 0, restZCenter);
        animGroup.add(wristRest);

        const restInlay = makeMesh(
            'kb_wrist_rest_inlay',
            makeRoundedBox(L.caseW * 0.28, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.3),
            matBrass
        );
        restInlay.position.set(0, L.yFrontTop - 0.008 * S, restZCenter - L.restD * 0.34);
        restInlay.rotation.x = L.tiltRad * 1.15;
        animGroup.add(restInlay);

        const restFootGeo = makeRoundedBox(0.072 * S, L.footH * 0.8, 0.036 * S, 0.004 * S, 1, 2.2);
        for (const sx of [-1, 1]) {
            const rf = makeMesh(`kb_wrist_foot_${sx > 0 ? 'r' : 'l'}`, restFootGeo, matRubber);
            rf.position.set(sx * (L.halfW - 0.10 * S), L.footH * 0.4, restZCenter);
            animGroup.add(rf);
        }
        restFootGeo.dispose();
    }

    // 6. Optional Braided Coiled USB-C Aviator Cable (-Z rear)
    if (hasCoiledCable) {
        const plugHousing = markNamedPart(makeMesh(
            'kb_usbc_plug',
            makeRoundedBox(0.038 * S, 0.024 * S, 0.068 * S, 0.006 * S, 2, 2.4),
            matBrass
        ));
        plugHousing.position.set(usbPortX, usbPortY, -L.halfD - 0.022 * S);
        animGroup.add(plugHousing);

        const coilZ = -L.halfD - 0.145 * S;
        const coilY = L.rCoil + L.rCable * 0.6;
        const leadPts = [
            [usbPortX, usbPortY, -L.halfD - 0.048 * S],
            [usbPortX, usbPortY * 0.72, -L.halfD - 0.115 * S],
            [usbPortX + 0.035 * S, coilY, coilZ],
            [usbPortX + 0.085 * S, coilY, coilZ]
        ];
        animGroup.add(makeMesh('kb_cable_lead_in', makeTaperedTube(leadPts, L.rCable, 14, 10), matRubber));

        const coilPts = [];
        const turns = 9;
        const steps = turns * 10;
        const coilStartX = usbPortX + 0.085 * S;
        const coilLenX = 0.28 * S;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = t * turns * Math.PI * 2;
            coilPts.push([
                coilStartX + t * coilLenX,
                coilY + Math.sin(ang) * L.rCoil,
                coilZ + Math.cos(ang) * L.rCoil
            ]);
        }
        animGroup.add(markNamedPart(makeMesh('kb_coiled_cable', makeTaperedTube(coilPts, L.rCable * 0.92, steps, 8), matRubber)));

        const gxX = coilStartX + coilLenX + 0.075 * S;
        const bridgePts = [
            [coilStartX + coilLenX, coilY, coilZ + L.rCoil],
            [coilStartX + coilLenX + 0.032 * S, coilY, coilZ],
            [gxX, coilY, coilZ]
        ];
        animGroup.add(makeMesh('kb_cable_to_aviator', makeTaperedTube(bridgePts, L.rCable, 10, 8), matRubber));

        const gxProfile = [
            [0, -0.056 * S],
            [0.015 * S, -0.056 * S],
            [0.022 * S, -0.036 * S],
            [0.022 * S, -0.008 * S],
            [0.026 * S, -0.006 * S],
            [0.026 * S, 0.014 * S],
            [0.022 * S, 0.016 * S],
            [0.022 * S, 0.038 * S],
            [0.015 * S, 0.056 * S],
            [0, 0.056 * S]
        ];
        const aviator = markNamedPart(makeMesh('kb_aviator_connector', makeLatheProfile(gxProfile, 16), matBrass));
        aviator.rotation.z = -Math.PI * 0.5;
        aviator.position.set(gxX + 0.048 * S, coilY, coilZ);
        animGroup.add(aviator);

        const tailPts = [
            [gxX + 0.098 * S, coilY, coilZ],
            [gxX + 0.175 * S, coilY * 0.72, coilZ - 0.035 * S],
            [gxX + 0.215 * S, L.rCable, coilZ - 0.125 * S]
        ];
        animGroup.add(makeMesh('kb_cable_exit', makeTaperedTube(tailPts, L.rCable, 12, 8), matRubber));
    }

    addSocket('label_anchor', animGroup, [0, L.yRearTop + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_keyboard_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
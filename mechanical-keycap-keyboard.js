// Asset: mechanical_keycap_keyboard | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Custom CNC aluminum mechanical keyboard showcase with sculpted PBT keycaps, rotary encoder, OLED display, and walnut wrist rest.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'mechanical_keycap_keyboard',
    name: 'Mechanical Keycap Keyboard',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'tactile_hardware'],
    sceneTags: ['keyboard', 'mechanical', 'keycap', 'hardware', 'ecommerce', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dolch_orange', options: ['dolch_orange', 'retro_beige', 'cyber_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        layoutSize: { type: 'select', group: 'proportion', default: 'tkl_75', options: ['compact_65', 'tkl_75', 'full_85'] },
        hasWristRest: { type: 'boolean', group: 'structure', default: true },
        hasRotaryKnob: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dolch 75% Studio', values: { colorway: 'dolch_orange', accentColor: '', layoutSize: 'tkl_75', hasWristRest: true, hasRotaryKnob: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Retro 65% Minimal', values: { colorway: 'retro_beige', accentColor: '', layoutSize: 'compact_65', hasWristRest: false, hasRotaryKnob: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Cyber 85% Pro Desk', values: { colorway: 'cyber_cyan', accentColor: '', layoutSize: 'full_85', hasWristRest: true, hasRotaryKnob: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Cyber Night Underglow', values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', layoutSize: 'tkl_75', hasWristRest: true, hasRotaryKnob: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Beige 65% Encoder', values: { colorway: 'retro_beige', accentColor: '#FF9E2C', layoutSize: 'compact_65', hasWristRest: false, hasRotaryKnob: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wireless_ergonomic_mouse', 'studio_monitor_headphones', 'modular_macro_numpad', 'aluminum_desk_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dolch_orange', 'retro_beige', 'cyber_cyan'], 'dolch_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const layoutSize = pick(options.layoutSize, ['compact_65', 'tkl_75', 'full_85'], 'tkl_75');
    const hasWristRest = options.hasWristRest !== undefined ? Boolean(options.hasWristRest) : true;
    const hasRotaryKnob = options.hasRotaryKnob !== undefined ? Boolean(options.hasRotaryKnob) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, layoutSize, hasWristRest, hasRotaryKnob, nightMode, scale: S });

    const PALETTES = {
        dolch_orange: {
            chassis: '#353B45', plate: '#22262E', alpha: '#D8DCE2', mod: '#4D5563',
            accent: '#E86A2C', metal: '#D4A24C', wood: '#7E5332', plinth: '#232830', glow: '#FF9E2C'
        },
        retro_beige: {
            chassis: '#D8CEBC', plate: '#4B463F', alpha: '#F0EAE0', mod: '#B7AD9B',
            accent: '#C93B4B', metal: '#C49A4A', wood: '#9C6B3F', plinth: '#2F2C28', glow: '#FF9E2C'
        },
        cyber_cyan: {
            chassis: '#252C38', plate: '#171C24', alpha: '#3B4454', mod: '#2B3342',
            accent: '#2F6FD6', metal: '#B8C4D0', wood: '#4A433D', plinth: '#1C2029', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.dolch_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const cols = layoutSize === 'compact_65' ? 11 : (layoutSize === 'full_85' ? 14 : 12);
    const rows = layoutSize === 'compact_65' ? 4 : 5;
    const keyPitch = 0.072 * S;
    const kbW = cols * keyPitch + 0.14 * S;
    const kbD = rows * keyPitch + 0.12 * S;
    const frontH = 0.072 * S;
    const rearH = 0.132 * S;
    const caseBevel = 0.014 * S;
    const tiltRad = Math.atan2(rearH - frontH, kbD);
    const wristD = 0.22 * S;
    const wristGap = 0.028 * S;
    const plinthPadX = 0.12 * S;
    const plinthPadZ = 0.12 * S;
    const kbCenterZ = hasWristRest ? -(wristD + wristGap) * 0.36 : 0;
    const plinthD = kbD + plinthPadZ * 2 + (hasWristRest ? wristD + wristGap : 0);
    const plinthCenterZ = hasWristRest ? kbCenterZ + (wristD + wristGap) * 0.5 : 0;

    const L = strictLayout({
        S, cols, rows, keyPitch,
        kbW, kbD, frontH, rearH,
        midTopY: (frontH + rearH) * 0.5,
        caseBevel, tiltRad,
        plinthW: kbW + plinthPadX * 2,
        plinthH: 0.048 * S,
        plinthD, plinthCenterZ,
        kbCenterZ,
        footH: 0.016 * S,
        keyH: 0.036 * S,
        keyGap: 0.008 * S,
        wristD, wristGap,
        wristH: frontH * 0.78,
        rKnob: 0.026 * S,
        rScrew: 0.009 * S,
        rCable: 0.012 * S
    });

    const matChassis = makeMat('mat_kb_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.25, microKind: 'panel_lines'
    });
    const matPlate = makeMat('mat_kb_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.76, metalness: 0.08
    });
    const matRubber = makeMat('mat_kb_rubber', 'secondary_trim', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matKeyAlpha = makeMat('mat_kb_key_alpha', 'primary_surface', {
        color: pal.alpha, roughness: 0.56, metalness: 0.02
    });
    const matKeyMod = makeMat('mat_kb_key_mod', 'secondary_trim', {
        color: pal.mod, roughness: 0.58, metalness: 0.02
    });
    const matKeyAccent = makeMat('mat_kb_key_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.40, metalness: 0.04, hdrClearcoat: 0.35
    });
    const matMetal = makeMat('mat_kb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matWood = makeMat('mat_kb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_kb_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_kb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dolch_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kb_chassis) matByName.mat_kb_chassis.color.set(p.chassis);
        if (matByName.mat_kb_plate) matByName.mat_kb_plate.color.set(p.plate);
        if (matByName.mat_kb_rubber) matByName.mat_kb_rubber.color.set(p.plinth);
        if (matByName.mat_kb_key_alpha) matByName.mat_kb_key_alpha.color.set(p.alpha);
        if (matByName.mat_kb_key_mod) matByName.mat_kb_key_mod.color.set(p.mod);
        if (matByName.mat_kb_key_accent) matByName.mat_kb_key_accent.color.set(p.accent);
        if (matByName.mat_kb_metal) matByName.mat_kb_metal.color.set(p.metal);
        if (matByName.mat_kb_wood) matByName.mat_kb_wood.color.set(p.wood);
        if (matByName.mat_kb_glow) {
            matByName.mat_kb_glow.color.set(g);
            setDayEmissive(matByName.mat_kb_glow, g, 0.25);
            setNightEmissive(matByName.mat_kb_glow, g, 1.45);
        }
    });

    // 1. Low-profile deskmat showcase plinth & front spec plaque
    const plinth = markNamedPart(makeMesh(
        'kb_showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, roleProfile.smoothness),
        matRubber
    ));
    plinth.position.set(0, L.plinthH * 0.5, L.plinthCenterZ);
    animGroup.add(plinth);

    const plinthFootGeo = makeRoundedBox(0.08 * S, 0.014 * S, 0.08 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pFoot = makeMesh(`kb_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, plinthFootGeo, matMetal);
            pFoot.position.set(sx * (L.plinthW * 0.44), 0.007 * S, L.plinthCenterZ + sz * (L.plinthD * 0.42));
            animGroup.add(pFoot);
        }
    }
    plinthFootGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
        'kb_plaque_bezel',
        makeRoundedBox(0.30 * S, 0.042 * S, 0.024 * S, 0.006 * S, 2, 2.5),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.008 * S, [0, 0, 0], animGroup);

    const layoutTag = layoutSize === 'compact_65' ? 'MK-65' : (layoutSize === 'full_85' ? 'MK-85' : 'MK-75');
    const matPlaque = makeCanvasDecal('mat_kb_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F2F5FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`${layoutTag} MECHANICAL`, w * 0.5, h * 0.5, w - 48);
    }, {
        width: 512, height: 96, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('kb_plaque_face', plaqueBezel, matPlaque, [0.26 * S, 0.030 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Sculpted CNC Aluminum Wedge Chassis
    const caseBaseY = L.plinthH + L.footH;
    const halfInnerD = L.kbD * 0.5 - L.caseBevel;
    const wedgePts = [
        [-halfInnerD, 0],
        [halfInnerD, 0],
        [halfInnerD, L.frontH - L.caseBevel * 2],
        [-halfInnerD, L.rearH - L.caseBevel * 2]
    ];
    const chassisGeo = makeBeveledExtrude(wedgePts, L.kbW - L.caseBevel * 2, L.caseBevel, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 3
    });
    const chassisMesh = markNamedPart(makeMesh('kb_chassis_body', chassisGeo, matChassis));
    chassisMesh.position.set(0, caseBaseY + L.caseBevel, L.kbCenterZ);
    animGroup.add(chassisMesh);

    // Lower underglow diffuser strip recessed around base perimeter
    const glowStrip = markNamedPart(makeMesh(
        'kb_underglow_strip',
        makeRoundedBox(L.kbW * 0.96, 0.014 * S, L.kbD * 0.95, 0.005 * S, 1, 2.4),
        matGlow, false
    ));
    glowStrip.position.set(0, caseBaseY + 0.008 * S, L.kbCenterZ);
    animGroup.add(glowStrip);

    // Chassis anti-slip rubber feet & rear flip-out kickstands
    const kbFootGeo = makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.038 * S, 0.006 * S, 1, 2.3);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const f = makeMesh(`kb_case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, kbFootGeo, matRubber);
            f.position.set(sx * (L.kbW * 0.40), L.plinthH + L.footH * 0.5, L.kbCenterZ + sz * (L.kbD * 0.38));
            animGroup.add(f);
        }
        const kick = makeMesh(`kb_kickstand_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.056 * S, 0.022 * S, 0.068 * S, 0.006 * S, 1, 2.3), matPlate);
        kick.position.set(sx * (L.kbW * 0.30), L.plinthH + 0.014 * S, L.kbCenterZ - L.kbD * 0.36);
        animGroup.add(kick);
    }
    kbFootGeo.dispose();

    // 3. Inclined Top Keyboard Deck (Switch Plate, Keycaps, Rotary Knob & OLED)
    const deckGroup = makeGroup('kb_deck_group');
    deckGroup.position.set(0, caseBaseY + L.midTopY, L.kbCenterZ);
    deckGroup.rotation.x = L.tiltRad;
    animGroup.add(deckGroup);

    const innerW = L.cols * L.keyPitch + 0.028 * S;
    const innerD = L.rows * L.keyPitch + 0.024 * S;
    const switchPlate = markNamedPart(makeMesh(
        'kb_switch_plate',
        makeRecessedPanel(innerW + 0.036 * S, 0.028 * S, innerD + 0.036 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
        matPlate
    ));
    switchPlate.position.set(0, -0.004 * S, 0);
    deckGroup.add(switchPlate);

    // Localized subtle LED under-row strips inside switch bay (<= 10% emissive area)
    for (let r = 0; r < L.rows; r++) {
        const rz = -innerD * 0.5 + 0.012 * S + (r + 0.5) * L.keyPitch;
        const ledBar = makeMesh(`kb_led_strip_${r}`, makeRoundedBox(innerW * 0.92, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.2), matGlow, false);
        ledBar.position.set(0, 0.002 * S, rz);
        deckGroup.add(ledBar);
    }

    // Build sculpted PBT keycap matrix with shared width geometries
    const keyGeos = {};
    const getKeyGeo = (units) => {
        const k = String(units);
        if (!keyGeos[k]) {
            const kw = units * L.keyPitch - L.keyGap;
            const kd = L.keyPitch - L.keyGap;
            keyGeos[k] = makeRoundedBox(kw, L.keyH, kd, 0.007 * S, {
                segments: 1, smoothness: 2.35, taper: 0.78, taperAnchor: 'bottom'
            });
        }
        return keyGeos[k];
    };

    const startX = -L.cols * L.keyPitch * 0.5;
    const startZ = -L.rows * L.keyPitch * 0.5;
    const keyBaseY = 0.004 * S + L.keyH * 0.5;

    // Row definitions per layout size (sum of widths == L.cols)
    const buildRowSpecs = () => {
        const list = [];
        if (L.rows === 5) {
            // Top F-row (reserve rightmost 2u for OLED + rotary knob when enabled)
            const fRow = [];
            fRow.push({ u: 1, role: 'accent', id: 'esc' });
            const endCol = hasRotaryKnob ? L.cols - 2 : L.cols;
            for (let c = 1; c < endCol; c++) {
                fRow.push({ u: 1, role: (c === 5 || c === 9) ? 'mod' : 'alpha' });
            }
            list.push(fRow);
        }
        // Number / Top alpha row
        const numRow = [];
        if (L.rows === 4) {
            numRow.push({ u: 1, role: 'accent', id: 'esc' });
        } else {
            numRow.push({ u: 1, role: 'mod' });
        }
        const numEnd = (L.rows === 4 && hasRotaryKnob) ? L.cols - 2 : L.cols - 1.5;
        let used = 1;
        while (used + 1 <= numEnd + 0.01) {
            numRow.push({ u: 1, role: 'alpha' });
            used += 1;
        }
        if (!(L.rows === 4 && hasRotaryKnob)) {
            const rem = Number((L.cols - used).toFixed(2));
            if (rem >= 0.9) numRow.push({ u: rem, role: 'mod' });
        }
        list.push(numRow);

        // QWERTY row
        const qRow = [{ u: 1.5, role: 'mod' }];
        let qUsed = 1.5;
        while (qUsed + 1 <= L.cols - 1.5 + 0.01) {
            qRow.push({ u: 1, role: 'alpha' });
            qUsed += 1;
        }
        qRow.push({ u: Number((L.cols - qUsed).toFixed(2)), role: 'mod' });
        list.push(qRow);

        // Home row with Accent Enter key
        const hRow = [{ u: 1.75, role: 'mod' }];
        let hUsed = 1.75;
        while (hUsed + 1 <= L.cols - 2.25 + 0.01) {
            hRow.push({ u: 1, role: 'alpha' });
            hUsed += 1;
        }
        hRow.push({ u: Number((L.cols - hUsed).toFixed(2)), role: 'accent', id: 'enter' });
        list.push(hRow);

        // Bottom spacebar + modifier row
        const spaceU = L.cols >= 14 ? 6.0 : (L.cols >= 12 ? 5.0 : 4.5);
        const leftMods = [1.25, 1.25];
        const leftSum = 2.5;
        const rightRem = L.cols - leftSum - spaceU;
        const bRow = [
            { u: leftMods[0], role: 'mod' },
            { u: leftMods[1], role: 'mod' },
            { u: spaceU, role: 'accent', id: 'space' }
        ];
        let rUsed = 0;
        while (rUsed + 1 <= rightRem - 0.5) {
            bRow.push({ u: 1, role: 'mod' });
            rUsed += 1;
        }
        const tailU = Number((rightRem - rUsed).toFixed(2));
        if (tailU >= 0.75) bRow.push({ u: tailU, role: 'mod' });
        list.push(bRow);

        return list;
    };

    const rowSpecs = buildRowSpecs();
    for (let r = 0; r < rowSpecs.length; r++) {
        const rz = startZ + (r + 0.5) * L.keyPitch;
        const rowLift = (rowSpecs.length - 1 - r) * 0.002 * S;
        let cursorU = 0;
        for (let c = 0; c < rowSpecs[r].length; c++) {
            const spec = rowSpecs[r][c];
            const cx = startX + (cursorU + spec.u * 0.5) * L.keyPitch;
            const matK = spec.role === 'accent' ? matKeyAccent : (spec.role === 'mod' ? matKeyMod : matKeyAlpha);
            const geoK = getKeyGeo(spec.u);

            if (spec.id === 'esc') {
                const escPivot = markNamedPart(mountPivotAtLocal('esc_key_pivot', deckGroup, [cx, keyBaseY + rowLift, rz], {
                    role: 'key_press', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.014 * S, 0] }
                }));
                const escMesh = markNamedPart(makeMesh('kb_key_esc', geoK, matK));
                escPivot.add(escMesh);
            } else {
                const kName = spec.id ? `kb_key_${spec.id}` : `kb_key_r${r}c${c}`;
                const kMesh = makeMesh(kName, geoK, matK);
                if (spec.id === 'space' || spec.id === 'enter') markNamedPart(kMesh);
                kMesh.position.set(cx, keyBaseY + rowLift, rz);
                deckGroup.add(kMesh);
            }
            cursorU += spec.u;
        }
    }
    for (const g of Object.values(keyGeos)) g.dispose();

    // 4. Optional CNC Rotary Encoder Knob + OLED Mini Status Display
    if (hasRotaryKnob) {
        const topRowZ = startZ + 0.5 * L.keyPitch;
        const knobX = startX + (L.cols - 0.5) * L.keyPitch;
        const oledX = startX + (L.cols - 1.55) * L.keyPitch;

        const knobCollar = makeMesh(
            'kb_knob_collar',
            makeLatheProfile([[0, 0], [L.rKnob * 1.18, 0], [L.rKnob * 1.18, 0.012 * S], [L.rKnob * 0.92, 0.016 * S], [0, 0.016 * S]], 16),
            matPlate
        );
        knobCollar.position.set(knobX, 0.002 * S, topRowZ);
        deckGroup.add(knobCollar);

        const knobPivot = markNamedPart(mountPivotAtLocal('knob_pivot', deckGroup, [knobX, 0.014 * S, topRowZ], {
            role: 'dial_rotary', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const knobBody = markNamedPart(makeMesh(
            'kb_rotary_knob',
            makeLatheProfile([
                [0, 0], [L.rKnob * 0.96, 0], [L.rKnob, 0.006 * S],
                [L.rKnob, 0.032 * S], [L.rKnob * 0.88, 0.038 * S], [0, 0.038 * S]
            ], 18),
            matMetal
        ));
        const knobDot = makeMesh('kb_knob_indicator', makeRoundedBox(0.005 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.2), matGlow, false);
        knobDot.position.set(0, 0.038 * S, L.rKnob * 0.45);
        knobPivot.add(knobBody, knobDot);

        const oledW = L.keyPitch * 1.02;
        const oledD = L.keyPitch * 0.84;
        const oledBezel = markNamedPart(makeMesh(
            'kb_oled_bezel',
            makeRoundedBox(oledW, 0.022 * S, oledD, 0.005 * S, 2, 2.5),
            matPlate
        ));
        oledBezel.position.set(oledX, 0.012 * S, topRowZ);
        deckGroup.add(oledBezel);

        const matOled = makeCanvasDecal('mat_kb_oled_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0B1018';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 46px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('LYR 01', 26, 68, w - 52);
            ctx2d.fillStyle = '#E8F0FF';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('112 WPM', 26, 128, w - 52);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(26, 158, w * 0.62, 16);
        }, {
            width: 256, height: 196, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
        });
        mountSurfaceDecal('kb_oled_screen', oledBezel, matOled, [oledW * 0.84, oledD * 0.78], {
            face: '+y', surfaceOffset: 0.0045 * S, parent: deckGroup
        });

        const oledGlass = makeMesh('kb_oled_glass', makeRoundedBox(oledW * 0.88, 0.004 * S, oledD * 0.82, 0.0015 * S, 1, 2.4), matGlass, false);
        oledGlass.position.set(oledX, 0.026 * S, topRowZ);
        deckGroup.add(oledGlass);
    }

    // 5. Rear 3/4 Details: Recessed USB-C Port Bay, Coiled Cable, Brass Acoustic Weight & Screws
    const rearFaceZ = L.kbCenterZ - L.kbD * 0.5;
    const usbY = caseBaseY + L.rearH * 0.46;
    const usbBay = markNamedPart(makeMesh(
        'kb_usbc_bay',
        makeRecessedPanel(0.11 * S, 0.044 * S, 0.026 * S, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }),
        matPlate
    ));
    usbBay.position.set(-L.kbW * 0.24, usbY, rearFaceZ + 0.004 * S);
    animGroup.add(usbBay);

    const usbCollar = makeMesh('kb_usbc_collar', makeRoundedBox(0.044 * S, 0.020 * S, 0.036 * S, 0.006 * S, 1, 2.4), matMetal);
    usbCollar.position.set(-L.kbW * 0.24, usbY, rearFaceZ - 0.014 * S);
    animGroup.add(usbCollar);

    const cablePts = [
        [-L.kbW * 0.24, usbY, rearFaceZ - 0.024 * S],
        [-L.kbW * 0.24, usbY - 0.012 * S, rearFaceZ - 0.068 * S],
        [-L.kbW * 0.14, L.plinthH + L.rCable * 1.1, rearFaceZ - 0.082 * S],
        [L.kbW * 0.10, L.plinthH + L.rCable * 1.1, rearFaceZ - 0.082 * S]
    ];
    const cableMesh = markNamedPart(makeMesh(
        'kb_usb_cable',
        makeTaperedTube(cablePts, [L.rCable, L.rCable * 1.05, L.rCable * 1.25, L.rCable * 1.25], 16, 8, { capEnds: true }),
        matKeyAccent
    ));
    animGroup.add(cableMesh);

    const aviatorPlug = makeMesh('kb_aviator_coupler', makeRoundedBox(0.064 * S, 0.028 * S, 0.028 * S, 0.010 * S, 2, 2.5), matMetal);
    aviatorPlug.position.set(L.kbW * 0.10, L.plinthH + L.rCable * 1.15, rearFaceZ - 0.082 * S);
    animGroup.add(aviatorPlug);

    const rearWeight = markNamedPart(makeMesh(
        'kb_rear_brass_weight',
        makeRoundedBox(L.kbW * 0.44, L.rearH * 0.46, 0.024 * S, 0.007 * S, 2, 2.5),
        matMetal
    ));
    rearWeight.position.set(L.kbW * 0.16, caseBaseY + L.rearH * 0.46, rearFaceZ - 0.002 * S);
    animGroup.add(rearWeight);

    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.012 * S, 6);
    screwGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const sc = makeMesh(`kb_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matPlate);
            sc.position.set(L.kbW * 0.16 + sx * (L.kbW * 0.19), caseBaseY + L.rearH * 0.46 + sy * (L.rearH * 0.14), rearFaceZ - 0.012 * S);
            animGroup.add(sc);
        }
    }
    screwGeo.dispose();

    // 6. Optional Sculpted Walnut Ergonomic Wrist Rest
    if (hasWristRest) {
        const wristZ = L.kbCenterZ + L.kbD * 0.5 + L.wristGap + L.wristD * 0.5;
        const wHalfD = L.wristD * 0.5 - 0.010 * S;
        const wristPts = [
            [-wHalfD, 0],
            [wHalfD, 0],
            [wHalfD, L.wristH * 0.55],
            [-wHalfD, L.wristH]
        ];
        const wristGeo = makeBeveledExtrude(wristPts, L.kbW - 0.020 * S, 0.010 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 3
        });
        const wristMesh = markNamedPart(makeMesh('kb_wrist_rest', wristGeo, matWood));
        wristMesh.position.set(0, L.plinthH + 0.014 * S, wristZ);
        animGroup.add(wristMesh);

        const pinGeo = makeRoundedBox(0.022 * S, 0.014 * S, L.wristGap + 0.036 * S, 0.004 * S, 1, 2.3);
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`kb_wrist_align_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matMetal);
            pin.position.set(sx * (L.kbW * 0.34), L.plinthH + 0.024 * S, L.kbCenterZ + L.kbD * 0.5 + L.wristGap * 0.5);
            animGroup.add(pin);
        }
        pinGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('label_anchor', animGroup, [0, caseBaseY + L.rearH + 0.16 * S, L.kbCenterZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('usb_port', animGroup, [-L.kbW * 0.24, usbY, rearFaceZ - 0.02 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_keyboard_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
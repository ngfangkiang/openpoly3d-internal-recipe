// Asset: mechanical_keyboard | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Custom CNC mechanical keyboard showcase with sculpted PBT keycaps, OLED telemetry screen, rotary encoder, walnut wrist rest, and coiled aviator cable.

export const meta = {
    id: 'mechanical_keyboard',
    name: 'Custom Mechanical Keyboard',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'rotary_encoder'],
    sceneTags: ['keyboard', 'mechanical', 'tech', 'peripheral', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_silver', options: ['studio_silver', 'midnight_cyber', 'retro_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        layoutSize: { type: 'select', group: 'proportion', default: '75_percent', options: ['65_compact', '75_percent', 'full_pro'] },
        hasWristRest: { type: 'boolean', group: 'structure', default: true },
        hasCoiledCable: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Studio 75% Silver',
            values: { colorway: 'studio_silver', accentColor: '', layoutSize: '75_percent', hasWristRest: true, hasCoiledCable: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 65% Retro',
            values: { colorway: 'retro_cream', accentColor: '', layoutSize: '65_compact', hasWristRest: false, hasCoiledCable: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full Pro Workstation',
            values: { colorway: 'studio_silver', accentColor: '#FF9E2C', layoutSize: 'full_pro', hasWristRest: true, hasCoiledCable: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight RGB Night',
            values: { colorway: 'midnight_cyber', accentColor: '#00E5FF', layoutSize: '75_percent', hasWristRest: true, hasCoiledCable: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Retro Full Coiled',
            values: { colorway: 'retro_cream', accentColor: '#C93B4B', layoutSize: 'full_pro', hasWristRest: false, hasCoiledCable: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wireless_ergonomic_mouse', 'studio_monitor_display', 'desk_audio_dac', 'custom_keycap_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_silver', 'midnight_cyber', 'retro_cream'], 'studio_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const layoutSize = pick(options.layoutSize, ['65_compact', '75_percent', 'full_pro'], '75_percent');
    const hasWristRest = options.hasWristRest !== undefined ? Boolean(options.hasWristRest) : true;
    const hasCoiledCable = options.hasCoiledCable !== undefined ? Boolean(options.hasCoiledCable) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, layoutSize, hasWristRest, hasCoiledCable, nightMode, scale: S });

    const PALETTES = {
        studio_silver: {
            chassis: '#C8D1DC', plate: '#2B313B', alpha: '#F1F4F8', mod: '#5A6575',
            accent: '#2F6FD6', brass: '#D4A24C', rubber: '#262B33', wood: '#8B5A32',
            cable: '#3A4556', glow: '#00E5FF'
        },
        midnight_cyber: {
            chassis: '#2A303C', plate: '#1A1F28', alpha: '#384050', mod: '#232834',
            accent: '#FF3B6B', brass: '#B8C4D0', rubber: '#1C2028', wood: '#4A3830',
            cable: '#253145', glow: '#00E5FF'
        },
        retro_cream: {
            chassis: '#E8DEC8', plate: '#4C463E', alpha: '#F5EFE2', mod: '#BEB39E',
            accent: '#C93B4B', brass: '#D4A24C', rubber: '#3D3A36', wood: '#9C6B3F',
            cable: '#7C4B3B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_silver;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const is65 = layoutSize === '65_compact';
    const isFull = layoutSize === 'full_pro';
    const keyPitch = 0.064 * S;
    const keyGap = 0.008 * S;
    const mainCols = 14;
    const numCols = isFull ? 3 : 0;
    const numGap = isFull ? 0.036 * S : 0;
    const rowCount = is65 ? 5 : 6;
    const bezelSide = 0.036 * S;
    const bezelFrontBack = 0.034 * S;
    const wellW = mainCols * keyPitch + numGap + numCols * keyPitch;
    const wellD = rowCount * keyPitch;
    const caseW = wellW + bezelSide * 2;
    const caseD = wellD + bezelFrontBack * 2;
    const caseH = 0.072 * S;
    const tiltRad = 0.115;
    const matH = 0.016 * S;
    const wristD = 0.21 * S;
    const wristGap = 0.018 * S;
    const cablePadBack = hasCoiledCable ? 0.19 * S : 0.06 * S;
    const frontPad = hasWristRest ? (wristD + wristGap + 0.06 * S) : 0.08 * S;
    const matW = caseW + 0.16 * S;
    const matD = caseD + frontPad + cablePadBack;
    const deckPivotZ = (cablePadBack - frontPad) * 0.5;
    const deckPivotY = matH + 0.015 * S + (caseD * 0.5) * Math.sin(tiltRad);
    const wellFloorY = caseH * 0.78 + caseH * 0.24 - 0.020 * S;

    const L = strictLayout({
        S, keyPitch, keyGap, mainCols, numCols, numGap, rowCount,
        bezelSide, bezelFrontBack, wellW, wellD, caseW, caseD, caseH,
        tiltRad, matH, matW, matD, wristD, wristGap, deckPivotY, deckPivotZ,
        wellFloorY, keyH: 0.036 * S, rKnob: 0.028 * S, rCable: 0.010 * S,
        rCoil: 0.026 * S, rPlug: 0.014 * S,
        deckTopY: deckPivotY + caseH + (caseD * 0.5) * Math.sin(tiltRad)
    });

    const matChassis = makeMat('mat_kb_chassis', 'primary_surface', {
        color: pal.chassis, roughness: colorway === 'retro_cream' ? 0.36 : 0.26,
        metalness: colorway === 'retro_cream' ? 0.12 : 0.54, hdrMetalness: colorway === 'retro_cream' ? 0.18 : 0.88,
        hdrClearcoat: 0.35
    });
    const matPlate = makeMat('mat_kb_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matKeyAlpha = makeMat('mat_kb_key_alpha', 'primary_surface', {
        color: pal.alpha, roughness: 0.52, metalness: 0.02
    });
    const matKeyMod = makeMat('mat_kb_key_mod', 'secondary_trim', {
        color: pal.mod, roughness: 0.56, metalness: 0.02
    });
    const matKeyAccent = makeMat('mat_kb_key_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.44, metalness: 0.04
    });
    const matBrass = makeMat('mat_kb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_kb_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_kb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matCable = makeMat('mat_kb_cable', 'cloth_accent', {
        color: pal.cable, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matGlass = makeMat('mat_kb_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
    });
    const matGlow = makeMat('mat_kb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matOledDecal = makeCanvasDecal('mat_kb_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('118 WPM', 30, 86, w - 60);
        ctx2d.fillStyle = '#DCE6F2';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('LYR 1 · USB-C', 30, 146, w - 60);
        const barVals = [0.42, 0.72, 0.94, 0.65, 0.88, 0.54, 0.78, 0.92, 0.48, 0.68];
        for (let i = 0; i < barVals.length; i++) {
            const bh = Math.round(barVals[i] * 56);
            ctx2d.fillStyle = i % 3 === 0 ? '#FFFFFF' : glowHex;
            ctx2d.fillRect(30 + i * 44, h - 24 - bh, 28, bh);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matRearBadgeDecal = makeCanvasDecal('mat_kb_rear_badge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#241E18';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2D08B';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('OPENPOLY // MK-PRO', 28, 74, w - 56);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = '26px monospace';
        ctx2d.fillText('CNC 6063 · GASKET MOUNT · V1.0', 28, 122, w - 56);
    }, { width: 512, height: 160, transparent: false, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        const isCream = applied.colorway === 'retro_cream';
        if (matByName.mat_kb_chassis) {
            matByName.mat_kb_chassis.color.set(p.chassis);
            setBasePbr(matByName.mat_kb_chassis, { roughness: isCream ? 0.36 : 0.26, metalness: isCream ? 0.12 : 0.54, hdrMetalness: isCream ? 0.18 : 0.88 });
        }
        if (matByName.mat_kb_plate) matByName.mat_kb_plate.color.set(p.plate);
        if (matByName.mat_kb_key_alpha) matByName.mat_kb_key_alpha.color.set(p.alpha);
        if (matByName.mat_kb_key_mod) matByName.mat_kb_key_mod.color.set(p.mod);
        if (matByName.mat_kb_key_accent) matByName.mat_kb_key_accent.color.set(a);
        if (matByName.mat_kb_brass) matByName.mat_kb_brass.color.set(p.brass);
        if (matByName.mat_kb_rubber) matByName.mat_kb_rubber.color.set(p.rubber);
        if (matByName.mat_kb_wood) matByName.mat_kb_wood.color.set(p.wood);
        if (matByName.mat_kb_cable) matByName.mat_kb_cable.color.set(p.cable);
        if (matByName.mat_kb_glow) {
            matByName.mat_kb_glow.color.set(g);
            setDayEmissive(matByName.mat_kb_glow, g, 0.35);
            setNightEmissive(matByName.mat_kb_glow, g, 1.55);
        }
        if (matByName.mat_kb_oled_decal) {
            setDayEmissive(matByName.mat_kb_oled_decal, g, 0.45);
            setNightEmissive(matByName.mat_kb_oled_decal, g, 1.40);
        }
    });

    // 1. Acoustic Desk Mat Plinth
    const deskMat = markNamedPart(makeMesh(
        'kb_desk_mat',
        makeRoundedBox(L.matW, L.matH, L.matD, 0.008 * S, 2, roleProfile.smoothness),
        matRubber
    ));
    deskMat.position.set(0, L.matH * 0.5, 0);
    animGroup.add(deskMat);

    const matBorderTrim = makeMesh(
        'kb_desk_mat_trim',
        makeRoundedBox(L.matW - 0.024 * S, 0.004 * S, L.matD - 0.024 * S, 0.004 * S, 1, 2.4),
        matPlate
    );
    matBorderTrim.position.set(0, L.matH + 0.001 * S, 0);
    animGroup.add(matBorderTrim);

    // 2. Angled Keyboard Deck Offset (Zeroed Rest Pose)
    const deckOffset = makeOffsetGroup(animGroup, 'keyboard_deck_offset', {
        rot: [L.tiltRad, 0, 0],
        pos: [0, L.deckPivotY, L.deckPivotZ]
    });

    // 3. Two-Piece CNC Aluminum Chassis + Recessed RGB Underglow Seam
    const caseLower = markNamedPart(makeMesh(
        'kb_case_lower',
        makeRoundedBox(L.caseW, L.caseH * 0.54, L.caseD, 0.018 * S, 3, 2.55),
        matChassis
    ));
    caseLower.position.set(0, L.caseH * 0.27, 0);
    deckOffset.add(caseLower);

    const rgbDiffuser = markNamedPart(makeMesh(
        'kb_rgb_diffuser',
        makeRoundedBox(L.caseW - 0.012 * S, 0.014 * S, L.caseD - 0.012 * S, 0.010 * S, 2, 2.4),
        matGlow,
        false
    ));
    rgbDiffuser.position.set(0, L.caseH * 0.55, 0);
    deckOffset.add(rgbDiffuser);

    const caseUpper = markNamedPart(makeMesh(
        'kb_case_upper',
        makeRecessedPanel(L.caseW, L.caseH * 0.48, L.caseD, L.bezelSide * 0.84, 0.020 * S, 0.008 * S, { upAxis: '+y' }),
        matChassis
    ));
    caseUpper.position.set(0, L.caseH * 0.78, 0);
    deckOffset.add(caseUpper);

    const switchPlate = markNamedPart(makeMesh(
        'kb_switch_plate',
        makeRoundedBox(L.wellW + 0.010 * S, 0.008 * S, L.wellD + 0.010 * S, 0.003 * S, 1, 2.2),
        matPlate
    ));
    switchPlate.position.set(0, L.wellFloorY + 0.002 * S, 0);
    deckOffset.add(switchPlate);

    // Side Brass Chamfer Bars
    const sideBarGeo = makeRoundedBox(0.014 * S, 0.022 * S, L.caseD * 0.62, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const sideBar = makeMesh(`kb_side_accent_${sx > 0 ? 'l' : 'r'}`, sideBarGeo, matBrass);
        sideBar.position.set(sx * (L.caseW * 0.5 + 0.002 * S), L.caseH * 0.55, 0);
        deckOffset.add(sideBar);
    }
    sideBarGeo.dispose();

    // 4. Support Feet & Rear Kickstands (Embedded Solidly into Desk Mat & Chassis)
    const frontFootGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.4);
    const frontFootZ = L.deckPivotZ + L.caseD * 0.38 * Math.cos(L.tiltRad);
    const rearFootZ = L.deckPivotZ - L.caseD * 0.36 * Math.cos(L.tiltRad);
    const rearHeight = L.deckPivotY + (L.caseD * 0.36) * Math.sin(L.tiltRad) - L.matH + 0.016 * S;
    const rearFootGeo = makeRoundedBox(0.092 * S, rearHeight, 0.048 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const fFoot = makeMesh(`kb_foot_front_${sx > 0 ? 'l' : 'r'}`, frontFootGeo, matRubber);
        fFoot.position.set(sx * (L.caseW * 0.38), L.matH + 0.008 * S, frontFootZ);
        animGroup.add(fFoot);

        const rFoot = makeMesh(`kb_kickstand_rear_${sx > 0 ? 'l' : 'r'}`, rearFootGeo, matPlate);
        rFoot.position.set(sx * (L.caseW * 0.38), L.matH + rearHeight * 0.5 - 0.004 * S, rearFootZ);
        animGroup.add(rFoot);
    }
    frontFootGeo.dispose();
    rearFootGeo.dispose();

    // 5. Sculpted PBT Keycap Matrix
    const keyBaseY = L.wellFloorY + L.keyH * 0.5 + 0.002 * S;
    const leftEdgeX = -L.wellW * 0.5;
    const backEdgeZ = -L.wellD * 0.5;
    const keyGeoCache = new Map();
    const getKeyGeo = (units) => {
        const key = String(units);
        if (!keyGeoCache.has(key)) {
            const kw = units * L.keyPitch - L.keyGap;
            const kd = L.keyPitch - L.keyGap;
            keyGeoCache.set(key, makeRoundedBox(kw, L.keyH, kd, 0.008 * S, 1, 2.35, 0.80));
        }
        return keyGeoCache.get(key);
    };

    const addKeyRow = (rowIdx, specs, startX) => {
        let cursor = startX;
        const z = backEdgeZ + (rowIdx + 0.5) * L.keyPitch;
        for (let i = 0; i < specs.length; i++) {
            const [u, role] = specs[i];
            const wSpan = u * L.keyPitch;
            if (role !== 'skip') {
                const mat = role === 'acc' ? matKeyAccent : (role === 'mod' ? matKeyMod : matKeyAlpha);
                const mesh = makeMesh(`kb_key_r${rowIdx}_c${i}`, getKeyGeo(u), mat);
                mesh.position.set(cursor + wSpan * 0.5, keyBaseY, z);
                deckOffset.add(mesh);
            }
            cursor += wSpan;
        }
    };

    const rowOffset = is65 ? 0 : 1;
    if (!is65) {
        addKeyRow(0, [
            [1, 'acc'], [0.5, 'skip'],
            [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [0.25, 'skip'],
            [1, 'mod'], [1, 'mod'], [1, 'mod'], [1, 'mod'], [0.25, 'skip'],
            [3, 'skip']
        ], leftEdgeX);
    }
    addKeyRow(rowOffset + 0, [
        [1, is65 ? 'acc' : 'mod'],
        [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
        [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
        [1, 'alpha'], [2, 'mod']
    ], leftEdgeX);
    addKeyRow(rowOffset + 1, [
        [1.5, 'mod'],
        [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
        [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
        [1, 'alpha'], [1.5, 'mod']
    ], leftEdgeX);
    addKeyRow(rowOffset + 2, [
        [1.75, 'mod'],
        [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
        [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
        [2.25, 'acc']
    ], leftEdgeX);
    addKeyRow(rowOffset + 3, [
        [2.25, 'mod'],
        [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1, 'alpha'],
        [1, 'alpha'], [1, 'alpha'], [1, 'alpha'], [1.75, 'mod'],
        [1, 'mod'], [1, 'mod']
    ], leftEdgeX);
    addKeyRow(rowOffset + 4, [
        [1.25, 'mod'], [1.25, 'mod'], [1.25, 'mod'],
        [5.25, 'alpha'],
        [1, 'mod'], [1, 'mod'], [1, 'acc'], [1, 'acc'], [1, 'acc']
    ], leftEdgeX);

    if (isFull) {
        const numStartX = leftEdgeX + L.mainCols * L.keyPitch + L.numGap;
        addKeyRow(1, [[1, 'mod'], [1, 'mod'], [1, 'mod']], numStartX);
        addKeyRow(2, [[1, 'alpha'], [1, 'alpha'], [1, 'alpha']], numStartX);
        addKeyRow(3, [[1, 'alpha'], [1, 'alpha'], [1, 'alpha']], numStartX);
        addKeyRow(4, [[1, 'alpha'], [1, 'alpha'], [1, 'alpha']], numStartX);
        addKeyRow(5, [[2, 'alpha'], [1, 'acc']], numStartX);
    }

    for (const geo of keyGeoCache.values()) geo.dispose();

    // 6. Top-Right OLED Telemetry Display & Rotary Encoder Volume Knob (core_pivot)
    const topBarZ = is65 ? (-L.caseD * 0.5 + 0.016 * S) : (backEdgeZ + 0.5 * L.keyPitch);
    const oledW = is65 ? 0.115 * S : 0.125 * S;
    const oledD = is65 ? 0.024 * S : 0.056 * S;
    const oledX = leftEdgeX + (L.mainCols - 2.15) * L.keyPitch;
    const oledY = is65 ? (L.caseH * 1.01) : (L.wellFloorY + 0.016 * S);

    const oledBezel = markNamedPart(makeMesh(
        'kb_oled_bezel',
        makeRoundedBox(oledW, 0.022 * S, oledD, 0.005 * S, 2, 2.5),
        matPlate
    ));
    oledBezel.position.set(oledX, oledY, topBarZ);
    deckOffset.add(oledBezel);

    mountSurfaceDecal('kb_oled_screen', oledBezel, matOledDecal, [oledW * 0.86, oledD * 0.78], {
        face: '+y', surfaceOffset: 0.0038 * S, parent: deckOffset
    });

    const oledGlass = makeMesh(
        'kb_oled_glass',
        makeRoundedBox(oledW * 0.90, 0.004 * S, oledD * 0.82, 0.002 * S, 1, 2.2),
        matGlass,
        false
    );
    oledGlass.position.set(oledX, oledY + 0.014 * S, topBarZ);
    deckOffset.add(oledGlass);

    const knobX = isFull
        ? (leftEdgeX + L.mainCols * L.keyPitch + L.numGap + 2.2 * L.keyPitch)
        : (leftEdgeX + (L.mainCols - 0.55) * L.keyPitch);
    const knobZ = is65 ? (backEdgeZ + 0.5 * L.keyPitch) : (backEdgeZ + 0.5 * L.keyPitch);
    const knobY = L.wellFloorY + 0.006 * S;

    const knobCollar = makeMesh(
        'kb_knob_collar',
        makeLatheProfile([
            [0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 1.12, 0.012 * S],
            [L.rKnob * 0.96, 0.014 * S], [0, 0.014 * S]
        ], 20),
        matPlate
    );
    knobCollar.position.set(knobX, knobY, knobZ);
    deckOffset.add(knobCollar);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', deckOffset, [knobX, knobY + 0.010 * S, knobZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const knobBody = markNamedPart(makeMesh(
        'kb_rotary_knob',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rKnob * 0.95, 0], [L.rKnob, 0.005 * S],
            [L.rKnob, 0.028 * S], [L.rKnob * 0.86, 0.035 * S], [0, 0.035 * S]
        ], 18)),
        matBrass
    ));
    const knobGlowRing = makeMesh(
        'kb_knob_glow_ring',
        new THREE.TorusGeometry(L.rKnob * 0.68, 0.0032 * S, 8, 20),
        matGlow,
        false
    );
    knobGlowRing.rotation.x = Math.PI * 0.5;
    knobGlowRing.position.set(0, 0.034 * S, 0);
    const knobNotch = makeMesh(
        'kb_knob_indicator',
        makeRoundedBox(0.005 * S, 0.005 * S, 0.012 * S, 0.0015 * S, 1, 2.2),
        matPlate
    );
    knobNotch.position.set(0, 0.036 * S, -L.rKnob * 0.42);
    corePivot.add(knobBody, knobGlowRing, knobNotch);

    // Status LED Indicators (Caps / Scroll / Wireless)
    const ledGeo = makeRoundedBox(0.014 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const led = makeMesh(`kb_status_led_${i + 1}`, ledGeo, i === 0 ? matGlow : matBrass, false);
        led.position.set(-L.caseW * 0.38 + i * 0.024 * S, L.caseH * 1.02, -L.caseD * 0.5 + 0.014 * S);
        deckOffset.add(led);
    }
    ledGeo.dispose();

    // 7. Rear Detail (BACK 3/4 Polish: Machined Brass Weight, Spec Plaque, Recessed USB-C Bay & Mode Switch)
    const rearBadgeW = 0.28 * S;
    const rearBadgeH = 0.034 * S;
    const rearBadge = markNamedPart(makeMesh(
        'kb_rear_brass_badge',
        makeRoundedBox(rearBadgeW, rearBadgeH, 0.018 * S, 0.005 * S, 2, 2.4),
        matBrass
    ));
    rearBadge.position.set(0, L.caseH * 0.52, -L.caseD * 0.5 - 0.004 * S);
    deckOffset.add(rearBadge);

    mountSurfaceDecal('kb_rear_badge_face', rearBadge, matRearBadgeDecal, [rearBadgeW * 0.88, rearBadgeH * 0.76], {
        face: '-z', surfaceOffset: 0.004 * S, parent: deckOffset
    });

    const usbPortX = -L.caseW * 0.30;
    const usbPortBay = markNamedPart(makeMesh(
        'kb_usbc_port_bay',
        makeRecessedPanel(0.072 * S, 0.030 * S, 0.020 * S, 0.008 * S, 0.012 * S, 0.003 * S, { upAxis: '-z' }),
        matPlate
    ));
    usbPortBay.position.set(usbPortX, L.caseH * 0.44, -L.caseD * 0.5 - 0.002 * S);
    deckOffset.add(usbPortBay);

    const modeSwitchBase = makeMesh(
        'kb_mode_switch_housing',
        makeRoundedBox(0.064 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.3),
        matPlate
    );
    modeSwitchBase.position.set(L.caseW * 0.30, L.caseH * 0.46, -L.caseD * 0.5 - 0.003 * S);
    const modeSwitchSlider = makeMesh(
        'kb_mode_switch_slider',
        makeRoundedBox(0.018 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.2),
        matBrass
    );
    modeSwitchSlider.position.set(L.caseW * 0.30 + 0.010 * S, L.caseH * 0.46, -L.caseD * 0.5 - 0.010 * S);
    deckOffset.add(modeSwitchBase, modeSwitchSlider);

    const screwGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.006 * S, 6);
    for (const sx of [-1, 1]) {
        const screw = makeMesh(`kb_rear_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matBrass);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(sx * (L.caseW * 0.44), L.caseH * 0.52, -L.caseD * 0.5 - 0.002 * S);
        deckOffset.add(screw);
    }
    screwGeo.dispose();

    // 8. Optional Ergonomic Walnut Magnetic Wrist Rest
    if (hasWristRest) {
        const wristZ = L.deckPivotZ + L.caseD * 0.5 * Math.cos(L.tiltRad) + L.wristGap + L.wristD * 0.5;
        const wristProfile = [
            [-L.wristD * 0.5, 0],
            [L.wristD * 0.5, 0],
            [L.wristD * 0.5, 0.022 * S],
            [-L.wristD * 0.5, 0.056 * S]
        ];
        const wristGeo = makeBeveledExtrude(wristProfile, L.caseW - 0.012 * S, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        });
        const wristMesh = markNamedPart(makeMesh('kb_wrist_rest', wristGeo, matWood));
        wristMesh.position.set(0, L.matH - 0.002 * S, wristZ);
        animGroup.add(wristMesh);

        const inlayGeo = makeRoundedBox(0.012 * S, 0.014 * S, L.wristD * 0.65, 0.003 * S, 1, 2.3);
        for (const sx of [-1, 1]) {
            const inlay = makeMesh(`kb_wrist_inlay_${sx > 0 ? 'l' : 'r'}`, inlayGeo, matBrass);
            inlay.position.set(sx * (L.caseW * 0.46), L.matH + 0.026 * S, wristZ);
            inlay.rotation.x = 0.16;
            animGroup.add(inlay);
        }
        inlayGeo.dispose();
    }

    // 9. Optional Braided Coiled USB-C Aviator Cable
    if (hasCoiledCable) {
        const portWorldY = L.deckPivotY + L.caseH * 0.44 * Math.cos(L.tiltRad) + (L.caseD * 0.5) * Math.sin(L.tiltRad);
        const portWorldZ = L.deckPivotZ - (L.caseD * 0.5) * Math.cos(L.tiltRad) + L.caseH * 0.44 * Math.sin(L.tiltRad);

        const usbcPlug = markNamedPart(makeMesh(
            'kb_usbc_plug',
            makeRoundedBox(0.028 * S, 0.018 * S, 0.048 * S, 0.005 * S, 2, 2.4),
            matBrass
        ));
        usbcPlug.position.set(usbPortX, portWorldY, portWorldZ - 0.018 * S);
        animGroup.add(usbcPlug);

        const coilZ = portWorldZ - 0.105 * S;
        const coilY = L.matH + L.rCoil + 0.002 * S;
        const coilStartX = usbPortX + 0.04 * S;
        const coilEndX = usbPortX + 0.34 * S;

        const leadCurve = [
            [usbPortX, portWorldY, portWorldZ - 0.036 * S],
            [usbPortX, portWorldY - 0.018 * S, portWorldZ - 0.078 * S],
            [usbPortX + 0.015 * S, coilY, coilZ],
            [coilStartX, coilY, coilZ]
        ];
        const leadMesh = makeMesh('kb_cable_lead', makeTaperedTube(leadCurve, L.rCable, 12, 8), matCable);
        animGroup.add(leadMesh);

        const coilPts = [];
        const turns = 11;
        const samples = turns * 8;
        for (let i = 0; i <= samples; i++) {
            const t = i / samples;
            const ang = t * turns * Math.PI * 2;
            const cx = coilStartX + (coilEndX - coilStartX) * t;
            const cy = coilY + Math.sin(ang) * L.rCoil;
            const cz = coilZ + Math.cos(ang) * L.rCoil;
            coilPts.push([cx, cy, cz]);
        }
        const coilMesh = markNamedPart(makeMesh('kb_coiled_cable', makeTaperedTube(coilPts, L.rCable * 0.85, samples, 6), matCable));
        animGroup.add(coilMesh);

        const avX = coilEndX + 0.055 * S;
        const avGeo = makeLatheProfile([
            [0, -0.052 * S], [L.rPlug * 0.72, -0.052 * S], [L.rPlug * 0.72, -0.034 * S],
            [L.rPlug, -0.030 * S], [L.rPlug, -0.008 * S], [L.rPlug * 1.18, -0.006 * S],
            [L.rPlug * 1.18, 0.006 * S], [L.rPlug, 0.008 * S], [L.rPlug, 0.030 * S],
            [L.rPlug * 0.72, 0.034 * S], [L.rPlug * 0.72, 0.052 * S], [0, 0.052 * S]
        ], 14);
        const aviatorConn = markNamedPart(makeMesh('kb_aviator_connector', bakeConvexEdgeHighlight(avGeo), matBrass));
        aviatorConn.rotation.z = -Math.PI * 0.5;
        aviatorConn.position.set(avX, coilY, coilZ);
        animGroup.add(aviatorConn);

        const grommetX = avX + 0.14 * S;
        const grommetZ = -L.matD * 0.5 + 0.035 * S;
        const tailCurve = [
            [avX + 0.048 * S, coilY, coilZ],
            [avX + 0.105 * S, L.matH + L.rCable, coilZ - 0.015 * S],
            [grommetX, L.matH + L.rCable, grommetZ + 0.015 * S],
            [grommetX, L.matH - 0.004 * S, grommetZ]
        ];
        const tailMesh = makeMesh('kb_cable_tail', makeTaperedTube(tailCurve, L.rCable, 12, 8), matCable);
        const grommet = makeMesh(
            'kb_cable_grommet',
            makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.010 * S], [0.014 * S, 0.014 * S], [0, 0.014 * S]], 12),
            matPlate
        );
        grommet.position.set(grommetX, L.matH - 0.004 * S, grommetZ);
        animGroup.add(tailMesh, grommet);
    }

    // 10. Sockets & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.deckTopY + 0.14 * S, L.deckPivotZ], [0, 0, 0], { accepts: ['vfx_status'] });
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
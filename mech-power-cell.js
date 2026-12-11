// Asset: mech_power_cell | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Sci-Fi Mech Fusion Battery Cell
// Primary: chamfered armor plinth + cap + borosilicate containment chamber | Secondary: spine radiators + coolant manifold + roll cage | Tertiary: telemetry decal + pressure dial + LED bars

export const meta = {
    id: 'mech_power_cell',
    name: 'Mech Power Cell',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'energy_refill', 'mech_battery'],
    sceneTags: ['mech', 'power_cell', 'battery', 'energy_core', 'scifi', 'pickup', 'powerup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'vanguard_amber',
            options: ['vanguard_amber', 'plasma_cyan', 'reactor_crimson']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.80, min: 0.25, max: 1.0, step: 0.05 },
        cellHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.02 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Fusion Cell',
            values: { colorway: 'vanguard_amber', accentColor: '', chargeLevel: 0.80, cellHeight: 0.42, hasRollCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Reserve Cell',
            values: { colorway: 'plasma_cyan', accentColor: '', chargeLevel: 0.45, cellHeight: 0.34, hasRollCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Titan Overdrive Cell',
            values: { colorway: 'reactor_crimson', accentColor: '', chargeLevel: 1.0, cellHeight: 0.52, hasRollCage: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Charged Night Core',
            values: { colorway: 'plasma_cyan', accentColor: '#00E5FF', chargeLevel: 0.90, cellHeight: 0.44, hasRollCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Field Canister',
            values: { colorway: 'vanguard_amber', accentColor: '#FF9E2C', chargeLevel: 0.60, cellHeight: 0.38, hasRollCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['heavy_assault_mech', 'mech_repair_bay', 'plasma_ammo_crate', 'pilot_helmet_visor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_amber', 'plasma_cyan', 'reactor_crimson'], 'vanguard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.25, 1.0, 0.80);
    const cellHeight = clamp(options.cellHeight, 0.32, 0.54, 0.42);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, chargeLevel, cellHeight, hasRollCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        vanguard_amber: { armor: '#D69A32', metal: '#B8C4D0', core: '#00E5FF', stripe: '#F4C44E' },
        plasma_cyan: { armor: '#386FA4', metal: '#C4D0DC', core: '#00E5FF', stripe: '#66E3FF' },
        reactor_crimson: { armor: '#B83A44', metal: '#D4A24C', core: '#FF9E2C', stripe: '#FF6B5A' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_amber;
    const coreHex = resolveHex(accentColor, pal.core);

    const totalH = cellHeight * S;
    const baseH = 0.080 * S;
    const capH = 0.084 * S;
    const coreSpanH = Math.max(0.14 * S, totalH - baseH - capH);

    const L = strictLayout({
        S,
        totalH,
        footH: 0.014 * S,
        baseH,
        capH,
        coreSpanH,
        bodyW: 0.220 * S,
        bodyD: 0.180 * S,
        capW: 0.206 * S,
        capD: 0.168 * S,
        rCoreOuter: 0.062 * S,
        rCoreInner: 0.044 * S,
        rCollar: 0.076 * S,
        rDial: 0.032 * S,
        rBolt: 0.008 * S,
        spineX: 0.084 * S,
        spineW: 0.040 * S,
        spineD: 0.086 * S,
        coreBottomY: baseH + 0.008 * S,
        coreTopY: baseH + coreSpanH - 0.008 * S,
        chargeLevel,
        hasRollCage
    });

    const matArmor = makeMat('mat_cell_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.16,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matChassis = makeMat('mat_cell_chassis', 'secondary_trim', {
        color: '#3A414A',
        roughness: 0.54,
        metalness: 0.30,
        microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_cell_rubber', 'secondary_trim', {
        color: '#262B32',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_cell_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matCopper = makeMat('mat_cell_copper', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#D4F2FF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCore = makeMat('mat_cell_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.14,
        metalness: 0.06,
        aoAxis: 'radial_y',
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTelemetryDecal = makeCanvasDecal('mat_cell_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#1B222C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = Math.max(4, w * 0.016);
        ctx.strokeRect(w * 0.04, h * 0.06, w * 0.92, h * 0.88);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            const x0 = w * (0.06 + i * 0.15);
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.10);
            ctx.lineTo(x0 + w * 0.07, h * 0.10);
            ctx.lineTo(x0 + w * 0.03, h * 0.24);
            ctx.lineTo(x0 - w * 0.04, h * 0.24);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E8F1FA';
        ctx.font = `bold ${Math.round(h * 0.22)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV CELL', w * 0.5, h * 0.48, w * 0.84);
        ctx.fillStyle = coreHex;
        ctx.font = `bold ${Math.round(h * 0.18)}px monospace`;
        ctx.fillText(`${Math.round(chargeLevel * 100)}% 480GW`, w * 0.5, h * 0.76, w * 0.84);
    }, {
        width: 512,
        height: 256,
        roughness: 0.34,
        metalness: 0.10,
        transparent: false,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.38,
        nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_cell_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#141B24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9FB2C8';
        ctx.lineWidth = w * 0.035;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = -Math.PI * 0.75 + (i / 11) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 9 ? '#FF5252' : '#D9E8F5';
            ctx.lineWidth = w * 0.024;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx.stroke();
        }
        const needleAng = -Math.PI * 0.75 + chargeLevel * Math.PI * 1.5;
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(needleAng) * r * 0.72, cy + Math.sin(needleAng) * r * 0.72);
        ctx.stroke();
        ctx.fillStyle = '#E8F1FA';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#C8D8E8';
        ctx.font = `bold ${Math.round(h * 0.13)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.52, w * 0.50);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.22,
        metalness: 0.08,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.10,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_amber;
        const glow = rHex(applied.accentColor, p.core);
        if (matByName.mat_cell_armor) matByName.mat_cell_armor.color.set(p.armor);
        if (matByName.mat_cell_metal) matByName.mat_cell_metal.color.set(p.metal);
        if (matByName.mat_cell_core) {
            matByName.mat_cell_core.color.set(glow);
            setDayEmissive(matByName.mat_cell_core, glow, 0.42);
            setNightEmissive(matByName.mat_cell_core, glow, 1.45);
        }
        if (matByName.mat_cell_telemetry) {
            setDayEmissive(matByName.mat_cell_telemetry, glow, 0.08);
            setNightEmissive(matByName.mat_cell_telemetry, glow, 0.38);
        }
        if (matByName.mat_cell_dial) {
            setDayEmissive(matByName.mat_cell_dial, glow, 0.10);
            setNightEmissive(matByName.mat_cell_dial, glow, 0.45);
        }
    });

    // 1. Base Plinth & Shock Feet
    const footGeo = makeRoundedBox(0.054 * S, L.footH + 0.008 * S, 0.048 * S, 0.006 * S, 2, 2.8);
    const footOffsets = [
        [L.bodyW * 0.34, L.bodyD * 0.32],
        [-L.bodyW * 0.34, L.bodyD * 0.32],
        [L.bodyW * 0.34, -L.bodyD * 0.32],
        [-L.bodyW * 0.34, -L.bodyD * 0.32]
    ];
    for (const [idx, [fx, fz]] of footOffsets.entries()) {
        const foot = makeMesh(`cell_foot_pad_${idx + 1}`, footGeo, matRubber);
        foot.position.set(fx, (L.footH + 0.008 * S) * 0.5, fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const baseBodyH = L.baseH - L.footH;
    const basePlinthGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.bodyW, baseBodyH, L.bodyD, 0.016 * S, 2, 3.2, 0.94)
    );
    const basePlinth = markNamedPart(makeMesh('cell_base_plinth', basePlinthGeo, matArmor));
    basePlinth.position.set(0, L.footH + baseBodyH * 0.5, 0);
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const baseSkirtGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.bodyW * 0.92, 0.018 * S, L.bodyD * 0.92, 0.007 * S, 2, 3.0)
    );
    const baseSkirt = makeMesh('cell_base_chassis_trim', baseSkirtGeo, matChassis);
    baseSkirt.position.set(0, L.footH + 0.010 * S, 0);
    animGroup.add(baseSkirt);
    baseSkirtGeo.dispose();

    const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.006 * S],
        [L.rCollar * 1.08, L.baseH - 0.006 * S],
        [L.rCollar * 1.04, L.baseH + 0.014 * S],
        [L.rCoreOuter * 1.02, L.baseH + 0.018 * S],
        [0, L.baseH + 0.018 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('cell_base_collar', baseCollarGeo, matMetal)));
    baseCollarGeo.dispose();

    // Front docking latch bay (+Z) & Rear high-voltage busbar bay (-Z)
    const latchBayGeo = makeRecessedPanel(0.088 * S, 0.036 * S, 0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' });
    const latchBay = makeMesh('cell_front_dock_latch', latchBayGeo, matChassis);
    latchBay.position.set(0, L.footH + baseBodyH * 0.48, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(latchBay);
    latchBayGeo.dispose();

    const latchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.8));
    const latchBar = makeMesh('cell_front_latch_bar', latchBarGeo, matCopper);
    latchBar.position.set(0, L.footH + baseBodyH * 0.48, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(latchBar);
    latchBarGeo.dispose();

    const rearBayGeo = makeRecessedPanel(0.104 * S, 0.042 * S, 0.018 * S, 0.009 * S, 0.009 * S, 0.003 * S, { upAxis: '-z' });
    const rearBay = markNamedPart(makeMesh('cell_rear_busbar_bay', rearBayGeo, matChassis));
    rearBay.position.set(0, L.footH + baseBodyH * 0.50, -(L.bodyD * 0.5 + 0.005 * S));
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, 0],
        [0.010 * S, 0],
        [0.010 * S, 0.018 * S],
        [0.007 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 10);
    for (const [side, sx] of [['l', 0.024 * S], ['r', -0.024 * S]]) {
        const pin = makeMesh(`cell_rear_terminal_${side}`, pinGeo, matCopper);
        pin.rotation.x = -Math.PI * 0.5;
        pin.position.set(sx, L.footH + baseBodyH * 0.50, -(L.bodyD * 0.5 + 0.002 * S));
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // 2. Central Containment Chamber & Rotating Energy Core
    const glassGeo = makeLatheProfile([
        [0, L.coreBottomY],
        [L.rCoreOuter, L.coreBottomY],
        [L.rCoreOuter, L.coreTopY],
        [0, L.coreTopY]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('cell_glass_chamber', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const coreCenterY = L.baseH + L.coreSpanH * 0.5;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    });

    const usableCoreH = L.coreSpanH - 0.036 * S;
    const plasmaH = Math.max(0.035 * S, usableCoreH * L.chargeLevel);
    const plasmaBotLocal = -usableCoreH * 0.5;
    const plasmaTopLocal = plasmaBotLocal + plasmaH;

    const plasmaGeo = makeLatheProfile([
        [0, plasmaBotLocal],
        [L.rCoreInner * 0.90, plasmaBotLocal],
        [L.rCoreInner, plasmaBotLocal + plasmaH * 0.14],
        [L.rCoreInner, plasmaTopLocal - plasmaH * 0.10],
        [L.rCoreInner * 0.84, plasmaTopLocal],
        [0, plasmaTopLocal]
    ], 16);
    corePivot.add(markNamedPart(makeMesh('cell_plasma_core', plasmaGeo, matCore, false)));
    plasmaGeo.dispose();

    const spindleGeo = makeLatheProfile([
        [0, -usableCoreH * 0.5 - 0.008 * S],
        [0.013 * S, -usableCoreH * 0.5 - 0.008 * S],
        [0.010 * S, 0],
        [0.013 * S, usableCoreH * 0.5 + 0.008 * S],
        [0, usableCoreH * 0.5 + 0.008 * S]
    ], 10);
    corePivot.add(makeMesh('cell_core_spindle', spindleGeo, matMetal));
    spindleGeo.dispose();

    const coilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCoreInner * 0.72, -0.005 * S],
        [L.rCoreOuter - 0.010 * S, -0.005 * S],
        [L.rCoreOuter - 0.008 * S, 0.005 * S],
        [L.rCoreInner * 0.72, 0.005 * S]
    ], 14));
    for (let i = 0; i < 3; i++) {
        const yOff = (-0.30 + i * 0.30) * usableCoreH;
        const coil = makeMesh(`cell_core_baffle_${i + 1}`, coilGeo, matCopper);
        coil.position.set(0, yOff, 0);
        corePivot.add(coil);
    }
    coilGeo.dispose();

    // Side armored spines & recessed radiator vents
    const spineGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.spineW, L.coreSpanH + 0.028 * S, L.spineD, 0.009 * S, 2, 3.0)
    );
    const ventGeoL = makeRecessedPanel(0.014 * S, L.coreSpanH * 0.62, L.spineD * 0.66, 0.007 * S, 0.006 * S, 0.002 * S, { upAxis: '+x' });
    const ventGeoR = makeRecessedPanel(0.014 * S, L.coreSpanH * 0.62, L.spineD * 0.66, 0.007 * S, 0.006 * S, 0.002 * S, { upAxis: '-x' });

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const spine = markNamedPart(makeMesh(`cell_side_spine_${side}`, spineGeo, matChassis));
        spine.position.set(sgn * L.spineX, coreCenterY, 0);
        animGroup.add(spine);

        const vent = makeMesh(`cell_radiator_vent_${side}`, sgn > 0 ? ventGeoL : ventGeoR, matMetal);
        vent.position.set(sgn * (L.spineX + L.spineW * 0.5 + 0.003 * S), coreCenterY, 0);
        animGroup.add(vent);
    }
    spineGeo.dispose();
    ventGeoL.dispose();
    ventGeoR.dispose();

    // Asymmetric front-left LED charge bar array
    const ledFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.coreSpanH * 0.56, 0.014 * S, 0.003 * S, 1, 2.8));
    const ledFrame = markNamedPart(makeMesh('cell_led_bar_housing', ledFrameGeo, matChassis));
    ledFrame.position.set(L.spineX, coreCenterY, L.spineD * 0.5 + 0.006 * S);
    animGroup.add(ledFrame);
    ledFrameGeo.dispose();

    const ledSegGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.006 * S, 0.002 * S, 1, 2.6);
    const litCount = Math.max(1, Math.round(L.chargeLevel * 4));
    for (let i = 0; i < 4; i++) {
        const isLit = i < litCount;
        const seg = makeMesh(`cell_charge_led_${i + 1}`, ledSegGeo, isLit ? matCore : matRubber, false);
        const ly = coreCenterY + (-0.18 + i * 0.12) * L.coreSpanH;
        seg.position.set(L.spineX, ly, L.spineD * 0.5 + 0.013 * S);
        animGroup.add(seg);
    }
    ledSegGeo.dispose();

    // Rear external coolant transfer pipe (-Z, back-3/4 focal detail)
    const pipeZ = -(L.rCoreOuter + 0.022 * S);
    const coolantPipeGeo = makeTaperedTube([
        [0.026 * S, L.baseH - 0.010 * S, pipeZ + 0.012 * S],
        [0.026 * S, L.baseH + L.coreSpanH * 0.14, pipeZ],
        [0.026 * S, L.baseH + L.coreSpanH * 0.86, pipeZ],
        [0.026 * S, L.baseH + L.coreSpanH + 0.010 * S, pipeZ + 0.012 * S]
    ], 0.009 * S, 12, 8);
    animGroup.add(markNamedPart(makeMesh('cell_rear_coolant_pipe', coolantPipeGeo, matCopper)));
    coolantPipeGeo.dispose();

    const clampGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.8);
    for (const [ci, frac] of [0.28, 0.72].entries()) {
        const cl = makeMesh(`cell_pipe_clamp_${ci + 1}`, clampGeo, matMetal);
        cl.position.set(0.026 * S, L.baseH + L.coreSpanH * frac, pipeZ);
        animGroup.add(cl);
    }
    clampGeo.dispose();

    // 3. Top Manifold Cap, Dial Gauge, Telemetry Decal & Carry Handle
    const topCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH + L.coreSpanH - 0.018 * S],
        [L.rCoreOuter * 1.02, L.baseH + L.coreSpanH - 0.018 * S],
        [L.rCollar * 1.04, L.baseH + L.coreSpanH - 0.012 * S],
        [L.rCollar * 1.08, L.baseH + L.coreSpanH + 0.008 * S],
        [0, L.baseH + L.coreSpanH + 0.008 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('cell_top_collar', topCollarGeo, matMetal)));
    topCollarGeo.dispose();

    const capY = L.baseH + L.coreSpanH + L.capH * 0.5;
    const topCapGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.capW, L.capH, L.capD, 0.016 * S, 2, 3.2, 0.90)
    );
    const topCap = markNamedPart(makeMesh('cell_top_cap', topCapGeo, matArmor));
    topCap.position.set(0, capY, 0);
    animGroup.add(topCap);
    topCapGeo.dispose();

    mountSurfaceDecal('cell_front_telemetry_decal', topCap, matTelemetryDecal, [0.112 * S, 0.052 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Top circular pressure/charge dial (+Y top-down focal detail)
    const capTopY = L.baseH + L.coreSpanH + L.capH;
    const dialBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capTopY - 0.008 * S],
        [L.rDial * 1.12, capTopY - 0.008 * S],
        [L.rDial * 1.08, capTopY + 0.012 * S],
        [L.rDial * 0.94, capTopY + 0.012 * S],
        [0, capTopY + 0.012 * S]
    ], 16));
    const dialBezel = markNamedPart(makeMesh('cell_top_dial_bezel', dialBezelGeo, matMetal));
    dialBezel.position.set(0.036 * S, 0, 0.012 * S);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();

    mountSurfaceDecal('cell_top_dial_decal', dialBezel, matDialDecal, [L.rDial * 1.68, L.rDial * 1.68], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0035,
        parent: animGroup
    });

    // Asymmetric pressure relief valve on left side of top cap
    const valveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capTopY - 0.008 * S],
        [0.018 * S, capTopY - 0.008 * S],
        [0.016 * S, capTopY + 0.016 * S],
        [0.022 * S, capTopY + 0.020 * S],
        [0.022 * S, capTopY + 0.028 * S],
        [0, capTopY + 0.028 * S]
    ], 8));
    const reliefValve = makeMesh('cell_pressure_valve', valveGeo, matCopper);
    reliefValve.position.set(-0.044 * S, 0, -0.016 * S);
    animGroup.add(reliefValve);
    valveGeo.dispose();

    // Heavy top carry handle arch
    const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.028 * S, 0.004 * S, 1, 2.8));
    for (const [side, sx] of [['l', 0.068 * S], ['r', -0.068 * S]]) {
        const hm = makeMesh(`cell_handle_mount_${side}`, handleMountGeo, matChassis);
        hm.position.set(sx, capTopY + 0.003 * S, -0.036 * S);
        animGroup.add(hm);
    }
    handleMountGeo.dispose();

    const handleArchGeo = makeTaperedTube([
        [-0.068 * S, capTopY + 0.004 * S, -0.036 * S],
        [-0.064 * S, capTopY + 0.056 * S, -0.036 * S],
        [0, capTopY + 0.064 * S, -0.036 * S],
        [0.064 * S, capTopY + 0.056 * S, -0.036 * S],
        [0.068 * S, capTopY + 0.004 * S, -0.036 * S]
    ], 0.009 * S, 16, 8);
    animGroup.add(markNamedPart(makeMesh('cell_carry_handle', handleArchGeo, matMetal)));
    handleArchGeo.dispose();

    const gripGeo = makeRoundedBox(0.080 * S, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.6);
    const handleGrip = makeMesh('cell_handle_grip', gripGeo, matRubber);
    handleGrip.position.set(0, capTopY + 0.062 * S, -0.036 * S);
    animGroup.add(handleGrip);
    gripGeo.dispose();

    // Corner hex flange bolts on top cap
    const boltGeo = makeLatheProfile([
        [0, 0],
        [L.rBolt, 0],
        [L.rBolt, 0.009 * S],
        [L.rBolt * 0.72, 0.011 * S],
        [0, 0.011 * S]
    ], 6);
    for (const [bi, [bx, bz]] of [
        [L.capW * 0.38, L.capD * 0.34],
        [-L.capW * 0.38, L.capD * 0.34],
        [L.capW * 0.38, -L.capD * 0.34],
        [-L.capW * 0.38, -L.capD * 0.34]
    ].entries()) {
        const bolt = makeMesh(`cell_cap_bolt_${bi + 1}`, boltGeo, matMetal);
        bolt.position.set(bx, capTopY - 0.004 * S, bz);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 4. Optional External Roll Cage & Bumper Guard (Structure Knob)
    if (L.hasRollCage) {
        const cageCorners = [
            [L.bodyW * 0.42, L.bodyD * 0.39],
            [-L.bodyW * 0.42, L.bodyD * 0.39],
            [L.bodyW * 0.42, -L.bodyD * 0.39],
            [-L.bodyW * 0.42, -L.bodyD * 0.39]
        ];
        for (const [ci, [cx, cz]] of cageCorners.entries()) {
            makeStrutBetween(
                `cell_cage_bar_${ci + 1}`,
                [cx, L.baseH - 0.008 * S, cz],
                [cx * 0.95, L.baseH + L.coreSpanH + 0.008 * S, cz * 0.95],
                0.009 * S,
                matMetal,
                { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, L.bodyD * 0.84, 0.005 * S, 1, 2.8));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const bumper = makeMesh(`cell_cage_bumper_${side}`, bumperGeo, matChassis);
            bumper.position.set(sgn * (L.bodyW * 0.43), coreCenterY, 0);
            animGroup.add(bumper);
        }
        bumperGeo.dispose();

        const frontGuardGeo = makeTaperedTube([
            [-L.bodyW * 0.41, coreCenterY, L.bodyD * 0.39],
            [-L.bodyW * 0.24, coreCenterY, L.bodyD * 0.48],
            [L.bodyW * 0.24, coreCenterY, L.bodyD * 0.48],
            [L.bodyW * 0.41, coreCenterY, L.bodyD * 0.39]
        ], 0.007 * S, 12, 6);
        animGroup.add(markNamedPart(makeMesh('cell_cage_front_guard', frontGuardGeo, matMetal)));
        frontGuardGeo.dispose();
    }

    // 5. Standard Pickup Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, {
        name: 'col_mech_power_cell',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'pickup'
    });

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
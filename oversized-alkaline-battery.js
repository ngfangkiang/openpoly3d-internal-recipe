// Asset: oversized_alkaline_battery | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'oversized_alkaline_battery',
    name: 'Oversized Alkaline Battery',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'energy_powerup', 'charge_indicator'],
    sceneTags: ['battery', 'alkaline', 'powerup', 'pickup', 'energy', 'cell', 'oversized', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'copper_classic', options: ['copper_classic', 'volt_gold', 'cyber_cyan', 'hazard_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.34, max: 0.62, step: 0.04 },
        chargeLevel: { type: 'number', group: 'state', default: 0.85, min: 0.2, max: 1.0, step: 0.2 },
        hasSafetyCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Copper Cell', values: { colorway: 'copper_classic', accentColor: '', bodyHeight: 0.48, chargeLevel: 0.85, hasSafetyCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stubby Heavy D-Cell', values: { colorway: 'volt_gold', accentColor: '', bodyHeight: 0.34, chargeLevel: 0.6, hasSafetyCollar: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Mega Overcharge Cell', values: { colorway: 'hazard_crimson', accentColor: '', bodyHeight: 0.62, chargeLevel: 1.0, hasSafetyCollar: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Luminous Surge Cell', values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', bodyHeight: 0.48, chargeLevel: 1.0, hasSafetyCollar: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Classic Alkaline', values: { colorway: 'copper_classic', accentColor: '#FF9E2C', bodyHeight: 0.56, chargeLevel: 0.4, hasSafetyCollar: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mini_lightning_coil_pickup', 'overcharge_capacitor_cell', 'retro_voltage_booster_pack', 'portable_jumpstart_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, mountPivotAtLocal, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['copper_classic', 'volt_gold', 'cyber_cyan', 'hazard_crimson'], 'copper_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.34, 0.62, 0.48);
    const chargeLevel = clamp(options.chargeLevel, 0.2, 1.0, 0.85);
    const hasSafetyCollar = options.hasSafetyCollar !== undefined ? Boolean(options.hasSafetyCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, chargeLevel, hasSafetyCollar, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: chargeLevel >= 0.8 ? 'epic' : 'rare'
    });

    const PALETTES = {
        copper_classic: { copper: '#D98236', jacket: '#232832', trim: '#E6B24C', rubber: '#333A46', led: '#2CE67A', steel: '#C2CDD8' },
        volt_gold: { copper: '#E0A938', jacket: '#1E335A', trim: '#F2C96B', rubber: '#2C3442', led: '#FFB020', steel: '#C6D1DC' },
        cyber_cyan: { copper: '#3FB4C8', jacket: '#252C38', trim: '#7EE8FA', rubber: '#2F3642', led: '#00E5FF', steel: '#C8D4E0' },
        hazard_crimson: { copper: '#C93B4B', jacket: '#26272E', trim: '#E8A848', rubber: '#32343C', led: '#FF6B3D', steel: '#BDC8D4' }
    };
    const pal = PALETTES[colorway] || PALETTES.copper_classic;
    const ledHex = resolveHex(accentColor, pal.led);

    const bodyH = bodyHeight * S;
    const L = strictLayout({
        S,
        bodyH,
        rBody: 0.125 * S,
        baseRimH: 0.022 * S,
        splitY: bodyH * 0.67,
        splitBandH: 0.016 * S,
        nubH: 0.044 * S,
        rNub: 0.044 * S,
        insulatorH: 0.011 * S,
        rInsulator: 0.096 * S,
        meterW: 0.088 * S,
        meterH: Math.min(0.165 * S, bodyH * 0.36),
        meterD: 0.028 * S,
        meterY: bodyH * 0.35,
        collarH: 0.040 * S,
        rCollar: 0.135 * S,
        litBars: Math.max(1, Math.min(4, Math.round(chargeLevel * 4)))
    });

    const matJacket = makeMat('mat_battery_jacket', 'primary_surface', {
        color: pal.jacket,
        roughness: 0.44,
        metalness: 0.06,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matCopper = makeMat('mat_battery_copper', 'secondary_trim', {
        color: pal.copper,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microTexture: true,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_battery_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_battery_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microTexture: true,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_battery_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matLedOn = makeMat('mat_battery_led_on', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matLedOff = makeMat('mat_battery_led_off', 'secondary_trim', {
        color: '#2B333E',
        roughness: 0.30,
        metalness: 0.15
    });
    const matGlass = makeMat('mat_battery_lens', 'glass_clear', {
        color: '#D8F3FF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matSideLabelL = makeCanvasDecal('mat_battery_label_l', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 32, 0.82)';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 24, w - 40, h - 48);

        ctx.fillStyle = pal.copper;
        ctx.fillRect(28, 34, w - 56, 76);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ALKALINE', w * 0.5, 74, w - 72);

        ctx.fillStyle = ledHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.54, 134);
        ctx.lineTo(w * 0.36, 224);
        ctx.lineTo(w * 0.50, 224);
        ctx.lineTo(w * 0.44, 314);
        ctx.lineTo(w * 0.65, 206);
        ctx.lineTo(w * 0.50, 206);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.fillText('1.5V', w * 0.5, 366, w - 72);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('SUPER POWER CELL', w * 0.5, 424, w - 72);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.08, alphaTest: 0.1 });

    const matSideLabelR = makeCanvasDecal('mat_battery_label_r', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 32, 0.82)';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = pal.copper;
        ctx.lineWidth = 7;
        ctx.strokeRect(20, 24, w - 40, h - 48);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LR20 · MAX', w * 0.5, 86, w - 72);

        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HEAVY DUTY ALKALINE', w * 0.5, 138, w - 72);

        ctx.fillStyle = '#FFF6E5';
        for (let i = 0; i < 16; i++) {
            const bw = i % 3 === 0 ? 12 : 6;
            ctx.fillRect(88 + i * 21, 188, bw, 118);
        }

        ctx.fillStyle = pal.copper;
        ctx.fillRect(48, 344, w - 96, 46);
        ctx.fillStyle = '#1A1E26';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('DO NOT DISPOSE IN FIRE', w * 0.5, 368, w - 112);

        ctx.fillStyle = '#C2CDD8';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('+  POLARITY VERIFIED  -', w * 0.5, 428, w - 72);
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.06, alphaTest: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.copper_classic;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_battery_jacket) matByName.mat_battery_jacket.color.set(p.jacket);
        if (matByName.mat_battery_copper) matByName.mat_battery_copper.color.set(p.copper);
        if (matByName.mat_battery_trim) matByName.mat_battery_trim.color.set(p.trim);
        if (matByName.mat_battery_rubber) matByName.mat_battery_rubber.color.set(p.rubber);
        if (matByName.mat_battery_steel) matByName.mat_battery_steel.color.set(p.steel);
        if (matByName.mat_battery_led_on) {
            matByName.mat_battery_led_on.color.set(g);
            setDayEmissive(matByName.mat_battery_led_on, g, 0.45);
            setNightEmissive(matByName.mat_battery_led_on, g, 1.55);
        }
    });

    const segC = lodSeg(24, 16);

    const baseTermGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBody * 0.72, 0],
        [L.rBody * 0.76, 0.003 * S],
        [L.rBody * 0.90, 0.003 * S],
        [L.rBody * 0.97, 0.009 * S],
        [L.rBody * 1.006, L.baseRimH * 0.72],
        [L.rBody * 0.992, L.baseRimH],
        [0, L.baseRimH]
    ], segC));
    animGroup.add(markNamedPart(makeMesh('battery_base_terminal', baseTermGeo, matSteel)));
    baseTermGeo.dispose();

    const lowerJacketGeo = makeLatheProfile([
        [0, L.baseRimH - 0.004 * S],
        [L.rBody * 0.99, L.baseRimH - 0.004 * S],
        [L.rBody, L.baseRimH + 0.012 * S],
        [L.rBody * 1.01, (L.baseRimH + L.splitY) * 0.5],
        [L.rBody, L.splitY - 0.006 * S],
        [L.rBody * 0.985, L.splitY],
        [0, L.splitY]
    ], segC);
    const lowerJacketMesh = markNamedPart(makeMesh('battery_lower_jacket', lowerJacketGeo, matJacket));
    animGroup.add(lowerJacketMesh);
    lowerJacketGeo.dispose();

    const splitRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.splitY - L.splitBandH * 0.5],
        [L.rBody * 1.018, L.splitY - L.splitBandH * 0.42],
        [L.rBody * 1.022, L.splitY],
        [L.rBody * 1.018, L.splitY + L.splitBandH * 0.42],
        [0, L.splitY + L.splitBandH * 0.5]
    ], segC));
    animGroup.add(markNamedPart(makeMesh('battery_split_ring', splitRingGeo, matTrim)));
    splitRingGeo.dispose();

    const upperCopperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.splitY + 0.002 * S],
        [L.rBody * 0.99, L.splitY + 0.002 * S],
        [L.rBody * 1.004, L.splitY + (L.bodyH - L.splitY) * 0.35],
        [L.rBody * 1.002, L.bodyH - 0.024 * S],
        [L.rBody * 0.96, L.bodyH - 0.008 * S],
        [L.rBody * 0.85, L.bodyH],
        [0, L.bodyH]
    ], segC));
    animGroup.add(markNamedPart(makeMesh('battery_upper_copper', upperCopperGeo, matCopper)));
    upperCopperGeo.dispose();

    const insulatorGeo = makeLatheProfile([
        [0, L.bodyH - 0.004 * S],
        [L.rInsulator, L.bodyH - 0.004 * S],
        [L.rInsulator, L.bodyH + L.insulatorH * 0.65],
        [L.rInsulator * 0.92, L.bodyH + L.insulatorH],
        [0, L.bodyH + L.insulatorH]
    ], segC);
    animGroup.add(markNamedPart(makeMesh('battery_top_insulator', insulatorGeo, matRubber)));
    insulatorGeo.dispose();

    const posNubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + L.insulatorH - 0.004 * S],
        [L.rNub * 1.16, L.bodyH + L.insulatorH - 0.004 * S],
        [L.rNub * 1.16, L.bodyH + L.insulatorH + 0.008 * S],
        [L.rNub, L.bodyH + L.insulatorH + 0.011 * S],
        [L.rNub * 0.97, L.bodyH + L.nubH - 0.008 * S],
        [L.rNub * 0.84, L.bodyH + L.nubH],
        [0, L.bodyH + L.nubH]
    ], lodSeg(18, 12)));
    animGroup.add(markNamedPart(makeMesh('battery_pos_terminal', posNubGeo, matSteel)));
    posNubGeo.dispose();

    const ventStudGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.009 * S, 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const vent = makeMesh(`battery_vent_port_${i + 1}`, ventStudGeo, matSteel);
        vent.position.set(Math.cos(ang) * L.rInsulator * 0.72, L.bodyH + L.insulatorH + 0.002 * S, Math.sin(ang) * L.rInsulator * 0.72);
        animGroup.add(vent);
    }
    ventStudGeo.dispose();

    const meterHousingGeo = makeRecessedPanel(L.meterW, L.meterH, L.meterD, 0.013 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
    const meterHousing = markNamedPart(makeMesh('battery_meter_housing', meterHousingGeo, matRubber));
    meterHousing.position.set(0, L.meterY, L.rBody - 0.002 * S);
    animGroup.add(meterHousing);
    meterHousingGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.meterY, L.rBody + 0.001 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-5, 5] }
    });

    const barCount = 4;
    const innerMeterH = L.meterH - 0.032 * S;
    const barSlotH = innerMeterH / barCount;
    const barGeo = makeRoundedBox(L.meterW - 0.032 * S, barSlotH * 0.66, 0.008 * S, 0.0025 * S, 1, 2.4);
    for (let i = 0; i < barCount; i++) {
        const isLit = i < L.litBars;
        const bar = makeMesh(`battery_led_bar_${i + 1}`, barGeo, isLit ? matLedOn : matLedOff, false);
        const by = -innerMeterH * 0.5 + (i + 0.5) * barSlotH;
        bar.position.set(0, by, 0.002 * S);
        corePivot.add(bar);
    }
    barGeo.dispose();

    const lensGeo = makeRoundedBox(L.meterW - 0.022 * S, L.meterH - 0.022 * S, 0.004 * S, 0.002 * S, 1, 2.2);
    const meterLens = makeMesh('battery_meter_lens', lensGeo, matGlass, false);
    meterLens.position.set(0, L.meterY, L.rBody + L.meterD * 0.5 - 0.001 * S);
    animGroup.add(meterLens);
    lensGeo.dispose();

    const plusA = 0.024 * S;
    const plusB = 0.008 * S;
    const plusPts = [
        [-plusB, plusA], [plusB, plusA], [plusB, plusB], [plusA, plusB],
        [plusA, -plusB], [plusB, -plusB], [plusB, -plusA], [-plusB, -plusA],
        [-plusB, -plusB], [-plusA, -plusB], [-plusA, plusB], [-plusB, plusB]
    ];
    const plusGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plusPts, 0.012 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 }));
    const plusMesh = markNamedPart(makeMesh('battery_plus_emblem', plusGeo, matTrim));
    plusMesh.position.set(0, L.splitY + (L.bodyH - L.splitY) * 0.50, L.rBody + 0.002 * S);
    animGroup.add(plusMesh);
    plusGeo.dispose();

    const minusGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    const minusMesh = makeMesh('battery_minus_emblem', minusGeo, matSteel);
    minusMesh.position.set(0, L.baseRimH + (L.meterY - L.meterH * 0.5 - L.baseRimH) * 0.5, L.rBody + 0.001 * S);
    animGroup.add(minusMesh);
    minusGeo.dispose();

    const backSeamGeo = makeRoundedBox(0.014 * S, L.bodyH - L.baseRimH - 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.3);
    const backSeam = makeMesh('battery_back_seam', backSeamGeo, matRubber);
    backSeam.position.set(0, (L.baseRimH + L.bodyH - 0.02 * S) * 0.5, -L.rBody + 0.001 * S);
    animGroup.add(backSeam);
    backSeamGeo.dispose();

    const testPlateGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const testPlate = makeMesh('battery_rear_test_plate', testPlateGeo, matTrim);
    testPlate.position.set(0, L.meterY, -L.rBody - 0.003 * S);
    animGroup.add(testPlate);
    testPlateGeo.dispose();

    const testDotGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.008 * S, 10);
    testDotGeo.rotateX(Math.PI * 0.5);
    for (const [idx, dy] of [[1, 0.024 * S], [2, -0.024 * S]]) {
        const dot = makeMesh(`battery_test_dot_${idx}`, testDotGeo, matCopper);
        dot.position.set(0, L.meterY + dy, -L.rBody - 0.010 * S);
        animGroup.add(dot);
    }
    testDotGeo.dispose();

    const labelH = Math.min(0.18 * S, (L.splitY - L.baseRimH) * 0.68);
    const labelW = labelH * 0.88;
    mountSurfaceDecal('battery_decal_left', lowerJacketMesh, matSideLabelL, [labelW, labelH], {
        face: '+x',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('battery_decal_right', lowerJacketMesh, matSideLabelR, [labelW, labelH], {
        face: '-x',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    if (hasSafetyCollar) {
        const botCollarGeo = makeLatheProfile([
            [0, 0.006 * S],
            [L.rCollar, 0.012 * S],
            [L.rCollar * 1.015, L.collarH * 0.65],
            [L.rBody * 1.02, L.collarH + 0.008 * S],
            [0, L.collarH + 0.008 * S]
        ], segC);
        animGroup.add(markNamedPart(makeMesh('battery_collar_bot', botCollarGeo, matRubber)));
        botCollarGeo.dispose();

        const topCollarY = L.bodyH - 0.036 * S;
        const topCollarGeo = makeLatheProfile([
            [0, topCollarY],
            [L.rBody * 1.02, topCollarY],
            [L.rCollar * 1.01, topCollarY + 0.014 * S],
            [L.rCollar, L.bodyH - 0.006 * S],
            [L.rBody * 0.92, L.bodyH + 0.004 * S],
            [0, L.bodyH + 0.004 * S]
        ], segC);
        animGroup.add(markNamedPart(makeMesh('battery_collar_top', topCollarGeo, matRubber)));
        topCollarGeo.dispose();

        const ribAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
        for (let i = 0; i < ribAngles.length; i++) {
            const ang = ribAngles[i];
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const rRib = L.rBody + 0.009 * S;
            const ribPts = [
                [c * rRib, L.collarH * 0.7, s * rRib],
                [c * (rRib + 0.004 * S), L.bodyH * 0.5, s * (rRib + 0.004 * S)],
                [c * rRib, topCollarY + 0.014 * S, s * rRib]
            ];
            const ribGeo = makeTaperedTube(ribPts, 0.010 * S, 8, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`battery_grip_rib_${i + 1}`, ribGeo, matRubber));
            ribGeo.dispose();
        }

        const lugGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.2);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const lug = makeMesh(`battery_bot_lug_${i + 1}`, lugGeo, matTrim);
            lug.position.set(Math.cos(ang) * (L.rCollar - 0.001 * S), L.collarH * 0.58, Math.sin(ang) * (L.rCollar - 0.001 * S));
            lug.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const guardPts = [
            [-0.016 * S, 0], [0.016 * S, 0], [0.012 * S, 0.036 * S], [-0.012 * S, 0.036 * S]
        ];
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }));
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const guard = makeMesh(`battery_terminal_guard_${tag}`, guardGeo, matTrim);
            guard.position.set(sgn * (L.rNub + 0.032 * S), L.bodyH + 0.002 * S, 0);
            animGroup.add(guard);
        }
        guardGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_terminal', animGroup, [0, L.bodyH + L.nubH, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_battery_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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
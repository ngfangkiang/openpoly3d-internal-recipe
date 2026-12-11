// Asset: lithium_battery_pack | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Sci-Fi Industrial Lithium Power Cell

export const meta = {
    id: 'lithium_battery_pack',
    name: 'Lithium Battery Pack',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'power_source', 'rechargeable_cell'],
    sceneTags: ['battery', 'lithium', 'power_cell', 'energy', 'scifi', 'trooper', 'pickup', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'tactical_slate', 'cyber_cyan', 'bio_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'state', default: 0.85, min: 0.20, max: 1.0, step: 0.15 },
        cellRows: { type: 'select', group: 'proportion', default: 'standard', options: ['compact', 'standard', 'heavy'] },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Amber 48V',
            values: { colorway: 'hazard_amber', accentColor: '', chargeLevel: 0.85, cellRows: 'standard', hasRollCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Cell',
            values: { colorway: 'tactical_slate', accentColor: '', chargeLevel: 0.50, cellRows: 'compact', hasRollCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Bio-Grid Pack',
            values: { colorway: 'bio_emerald', accentColor: '', chargeLevel: 1.0, cellRows: 'heavy', hasRollCage: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Overcharged Cyber Cell',
            values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', chargeLevel: 1.0, cellRows: 'standard', hasRollCage: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Heavy Module',
            values: { colorway: 'tactical_slate', accentColor: '#FF3B6B', chargeLevel: 0.35, cellRows: 'heavy', hasRollCage: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['solar_power_bank', 'portable_plasma_charger', 'tactical_med_stim', 'field_repair_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'tactical_slate', 'cyber_cyan', 'bio_emerald'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.20, 1.0, 0.85);
    const cellRows = pick(options.cellRows, ['compact', 'standard', 'heavy'], 'standard');
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, chargeLevel, cellRows, hasRollCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        hazard_amber: { chassis: '#E09A2B', cellWrap: '#2F6FD6', glow: '#00E5FF', dark: '#363C45', stripe: '#F4C430' },
        tactical_slate: { chassis: '#566270', cellWrap: '#C93B4B', glow: '#FF9E2C', dark: '#2E333B', stripe: '#D4A24C' },
        cyber_cyan: { chassis: '#2E7FA6', cellWrap: '#5C3FA8', glow: '#00E5FF', dark: '#29303A', stripe: '#5BE0FF' },
        bio_emerald: { chassis: '#3B8C5A', cellWrap: '#D4A24C', glow: '#44FF88', dark: '#2D3832', stripe: '#7AE582' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rowCount = cellRows === 'compact' ? 2 : (cellRows === 'heavy' ? 4 : 3);
    const bodyHBase = cellRows === 'compact' ? 0.25 : (cellRows === 'heavy' ? 0.37 : 0.31);
    const bodyWBase = cellRows === 'heavy' ? 0.31 : 0.28;

    const L = strictLayout({
        S,
        rowCount,
        footH: 0.016 * S,
        baseH: 0.036 * S,
        bodyW: bodyWBase * S,
        bodyH: bodyHBase * S,
        bodyD: 0.20 * S,
        topCapH: 0.032 * S,
        frontBayW: bodyWBase * 0.72 * S,
        frontBayH: Math.min(0.115 * S, bodyHBase * 0.36 * S),
        frontBayD: 0.028 * S,
        frontBayRecess: 0.014 * S,
        rearBayW: bodyWBase * 0.70 * S,
        rearBayH: Math.min(0.125 * S, bodyHBase * 0.38 * S),
        rearBayD: 0.026 * S,
        rearBayRecess: 0.014 * S,
        sideBayW: 0.132 * S,
        sideBayH: bodyHBase * 0.72 * S,
        sideBayD: 0.034 * S,
        sideBayRecess: 0.020 * S,
        rCell: 0.0155 * S,
        cellLen: 0.102 * S,
        rTerm: 0.022 * S,
        termH: 0.044 * S,
        rGauge: 0.030 * S,
        rHandle: 0.013 * S,
        handleH: 0.068 * S,
        rPost: 0.011 * S,
        rBolt: 0.008 * S
    });

    const baseCenterY = L.footH + L.baseH * 0.5 - 0.004 * S;
    const baseTopY = baseCenterY + L.baseH * 0.5;
    const chassisCenterY = baseTopY + L.bodyH * 0.5 - 0.008 * S;
    const chassisTopY = chassisCenterY + L.bodyH * 0.5;
    const topCapCenterY = chassisTopY + L.topCapH * 0.5 - 0.008 * S;
    const topCapTopY = topCapCenterY + L.topCapH * 0.5;
    const frontBayY = chassisCenterY + L.bodyH * 0.17;
    const rearBayY = chassisCenterY + L.bodyH * 0.16;

    const matChassis = makeMat('mat_battery_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_battery_rubber', 'secondary_trim', {
        color: pal.dark, roughness: 0.86, metalness: 0.02,
        microKind: 'rubber', aoMode: 'cool'
    });
    const matDarkTrim = makeMat('mat_battery_trim', 'secondary_trim', {
        color: '#424A56', roughness: 0.62, metalness: 0.12,
        microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_battery_metal', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_battery_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPosRed = makeMat('mat_battery_pos_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.42, metalness: 0.06
    });
    const matNegBlue = makeMat('mat_battery_neg_blue', 'cloth_accent', {
        color: '#2B4C7E', roughness: 0.46, metalness: 0.06
    });
    const matCellWrap = makeMat('mat_battery_cell_wrap', 'cloth_accent', {
        color: pal.cellWrap, roughness: 0.36, metalness: 0.10
    });
    const matLedOn = makeMat('mat_battery_led_on', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLedOff = makeMat('mat_battery_led_off', 'secondary_trim', {
        color: '#232830', roughness: 0.24, metalness: 0.15
    });
    const matGlass = makeMat('mat_battery_glass', 'glass_clear', {
        color: '#BEE9FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });

    const frontDecalMat = makeCanvasDecal('mat_battery_front_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, 16, 86, h - 32);
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.moveTo(68, 34);
        ctx.lineTo(36, h * 0.54);
        ctx.lineTo(58, h * 0.54);
        ctx.lineTo(48, h - 34);
        ctx.lineTo(84, h * 0.44);
        ctx.lineTo(62, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LI-ION 48V', 120, h * 0.37, w - 140);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('HIGH DENSITY · 12.8Ah', 120, h * 0.72, w - 140);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.08 });

    const rearDecalMat = makeCanvasDecal('mat_battery_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8FA0B2';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        for (let i = 0; i < 10; i++) {
            ctx.fillStyle = i % 2 === 0 ? pal.stripe : '#252B33';
            ctx.fillRect(16 + i * 48, 16, 36, 22);
        }
        ctx.fillStyle = '#DCE6F0';
        ctx.font = 'bold 38px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CELL-PACK // MK-IV', 26, h * 0.52, w - 52);
        ctx.fillStyle = '#9FB0C2';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('MAX DISCHARGE 60A · DO NOT PUNCTURE', 26, h * 0.78, w - 52);
    }, { width: 512, height: 192, roughness: 0.38, metalness: 0.08 });

    const gaugeDecalMat = makeCanvasDecal('mat_battery_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#181E26';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6C7D8E';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = (-210 + i * 30) * (Math.PI / 180);
            ctx.strokeStyle = i >= 6 ? '#FF5252' : (i >= 4 ? '#FFCA28' : '#00E5FF');
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
            ctx.stroke();
        }
        const needleAng = (-210 + chargeLevel * 240) * (Math.PI / 180);
        ctx.strokeStyle = '#FF5252';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(needleAng) * rad * 0.64, cy + Math.sin(needleAng) * rad * 0.64);
        ctx.stroke();
        ctx.fillStyle = '#DCE6F0';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#B8C8D8';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('48V', cx, cy + rad * 0.44, rad * 0.9);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_battery_chassis) matByName.mat_battery_chassis.color.set(p.chassis);
        if (matByName.mat_battery_rubber) matByName.mat_battery_rubber.color.set(p.dark);
        if (matByName.mat_battery_cell_wrap) matByName.mat_battery_cell_wrap.color.set(p.cellWrap);
        if (matByName.mat_battery_led_on) {
            matByName.mat_battery_led_on.color.set(g);
            setDayEmissive(matByName.mat_battery_led_on, g, 0.45);
            setNightEmissive(matByName.mat_battery_led_on, g, 1.55);
        }
    });

    // 1. Bottom Rubberized Skid Base & 4 Corner Feet
    const footGeo = makeRoundedBox(0.056 * S, L.footH, 0.052 * S, 0.006 * S, 1, 2.3);
    const fx = L.bodyW * 0.5 - 0.022 * S;
    const fz = L.bodyD * 0.5 - 0.020 * S;
    let fi = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            fi++;
            const foot = makeMesh(`battery_foot_${fi}`, footGeo, matRubber);
            foot.position.set(sx * fx, L.footH * 0.5, sz * fz);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.020 * S, L.baseH, L.bodyD + 0.020 * S, 0.012 * S, 2, 2.4));
    const baseMesh = makeMesh('battery_rubber_base', baseGeo, matRubber);
    baseMesh.position.set(0, baseCenterY, 0);
    animGroup.add(markNamedPart(baseMesh));
    baseGeo.dispose();

    // 2. Primary Armored Chassis & Top Terminal Cap
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, 2, 2.35));
    const chassisMesh = makeMesh('battery_chassis_main', chassisGeo, matChassis);
    chassisMesh.position.set(0, chassisCenterY, 0);
    animGroup.add(markNamedPart(chassisMesh));
    chassisGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.020 * S, L.topCapH, L.bodyD - 0.020 * S, 0.012 * S, 2, 2.4));
    const topCapMesh = makeMesh('battery_top_cap', topCapGeo, matDarkTrim);
    topCapMesh.position.set(0, topCapCenterY, 0);
    animGroup.add(markNamedPart(topCapMesh));
    topCapGeo.dispose();

    // 3. Front Recessed Telemetry Bay + core_pivot LED Charge Bars + Sight Glass
    const frontBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.frontBayW, L.frontBayH, L.frontBayD, 0.013 * S, L.frontBayRecess, 0.004 * S, { upAxis: '+z' }
    ));
    const frontBayZ = L.bodyD * 0.5 + 0.008 * S;
    const frontBayMesh = makeMesh('battery_front_bay', frontBayGeo, matDarkTrim);
    frontBayMesh.position.set(0, frontBayY, frontBayZ);
    animGroup.add(markNamedPart(frontBayMesh));
    frontBayGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, frontBayY, frontBayZ + 0.004 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-10, 10] }
    });
    const ledCount = 5;
    const litCount = Math.max(1, Math.min(ledCount, Math.round(chargeLevel * ledCount)));
    const ledSpanW = L.frontBayW - 0.044 * S;
    const ledW = (ledSpanW / ledCount) * 0.72;
    const ledH = L.frontBayH - 0.038 * S;
    const ledGeo = makeRoundedBox(ledW, ledH, 0.007 * S, 0.002 * S, 1, 2.3);
    for (let i = 0; i < ledCount; i++) {
        const u = (i / (ledCount - 1)) - 0.5;
        const isLit = i < litCount;
        const led = makeMesh(`battery_led_${i + 1}`, ledGeo, isLit ? matLedOn : matLedOff, false);
        led.position.set(u * (ledSpanW - ledW), 0, 0);
        corePivot.add(led);
    }
    ledGeo.dispose();

    const glassGeo = makeRoundedBox(L.frontBayW - 0.028 * S, L.frontBayH - 0.028 * S, 0.003 * S, 0.001 * S, 1, 2.2);
    const glassMesh = makeMesh('battery_sight_glass', glassGeo, matGlass, false);
    glassMesh.position.set(0, frontBayY, frontBayZ + 0.011 * S);
    animGroup.add(markNamedPart(glassMesh));
    glassGeo.dispose();

    // Front Telemetry Decal on Lower Chassis
    mountSurfaceDecal('battery_front_decal', chassisMesh, frontDecalMat, [L.bodyW * 0.70, L.bodyH * 0.26], {
        face: '+z', offsetUV: [0, -L.bodyH * 0.25], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Rear Recessed Heatsink Fin Array + Quick-Charge Port + Spec Decal
    const rearBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.rearBayW, L.rearBayH, L.rearBayD, 0.013 * S, L.rearBayRecess, 0.004 * S, { upAxis: '-z' }
    ));
    const rearBayZ = -(L.bodyD * 0.5 + 0.007 * S);
    const rearBayMesh = makeMesh('battery_rear_bay', rearBayGeo, matDarkTrim);
    rearBayMesh.position.set(0, rearBayY, rearBayZ);
    animGroup.add(markNamedPart(rearBayMesh));
    rearBayGeo.dispose();

    const finCount = 5;
    const finGeo = makeRoundedBox(0.010 * S, L.rearBayH - 0.032 * S, 0.014 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < finCount; i++) {
        const u = (i / (finCount - 1)) - 0.5;
        const fin = makeMesh(`battery_heatsink_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(u * (L.rearBayW - 0.052 * S), rearBayY, rearBayZ - 0.004 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const portGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.013 * S, 0.018 * S], [0, 0.018 * S]
    ], 12));
    const rearPort = makeMesh('battery_charge_port', portGeo, matMetal);
    rearPort.rotation.x = -Math.PI * 0.5;
    rearPort.position.set(L.bodyW * 0.34, chassisCenterY - L.bodyH * 0.25, -L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(markNamedPart(rearPort));
    portGeo.dispose();

    mountSurfaceDecal('battery_rear_decal', chassisMesh, rearDecalMat, [L.bodyW * 0.58, L.bodyH * 0.24], {
        face: '-z', offsetUV: [-L.bodyW * 0.06, -L.bodyH * 0.25], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Left & Right Recessed Cylindrical Lithium Cell Banks
    const cellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.cellLen * 0.5], [L.rCell * 0.88, -L.cellLen * 0.5], [L.rCell, -L.cellLen * 0.44],
        [L.rCell, L.cellLen * 0.44], [L.rCell * 0.88, L.cellLen * 0.5], [0, L.cellLen * 0.5]
    ], 12));
    const capRingGeo = makeLatheProfile([
        [0, -0.007 * S], [L.rCell * 1.04, -0.007 * S], [L.rCell * 1.04, 0.007 * S], [0, 0.007 * S]
    ], 12);
    const strapGeo = makeRoundedBox(0.010 * S, L.sideBayH - 0.022 * S, 0.016 * S, 0.003 * S, 1, 2.2);

    for (const [si, sgn] of [-1, 1].entries()) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.sideBayD, L.sideBayH, L.sideBayW, 0.012 * S, L.sideBayRecess, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }
        ));
        const sideBayX = sgn * (L.bodyW * 0.5 + 0.011 * S);
        const sideBayMesh = makeMesh(`battery_side_bay_${sideTag}`, bayGeo, matDarkTrim);
        sideBayMesh.position.set(sideBayX, chassisCenterY, 0);
        animGroup.add(markNamedPart(sideBayMesh));
        bayGeo.dispose();

        const cellSpanY = L.sideBayH - 0.044 * S - L.rCell * 2;
        for (let r = 0; r < L.rowCount; r++) {
            const frac = L.rowCount === 1 ? 0 : (r / (L.rowCount - 1)) - 0.5;
            const cy = chassisCenterY + frac * cellSpanY;
            const cx = sgn * (L.bodyW * 0.5 + 0.016 * S);

            const cell = makeMesh(`battery_cell_${sideTag}_${r + 1}`, cellGeo, matCellWrap);
            cell.rotation.x = Math.PI * 0.5;
            cell.position.set(cx, cy, 0);
            animGroup.add(cell);

            const capF = makeMesh(`battery_cell_cap_${sideTag}_${r + 1}_f`, capRingGeo, matMetal);
            capF.rotation.x = Math.PI * 0.5;
            capF.position.set(cx, cy, L.cellLen * 0.47);
            animGroup.add(capF);

            const capB = makeMesh(`battery_cell_cap_${sideTag}_${r + 1}_b`, capRingGeo, matMetal);
            capB.rotation.x = Math.PI * 0.5;
            capB.position.set(cx, cy, -L.cellLen * 0.47);
            animGroup.add(capB);
        }

        const strap = makeMesh(`battery_cell_strap_${sideTag}`, strapGeo, matMetal);
        strap.position.set(sgn * (L.bodyW * 0.5 + 0.028 * S), chassisCenterY, 0);
        animGroup.add(strap);

        if (si === 1) {
            const diagPlug = makeMesh('battery_diag_plug', makeRoundedBox(0.016 * S, 0.032 * S, 0.024 * S, 0.004 * S, 1, 2.3), matBrass);
            diagPlug.position.set(L.bodyW * 0.5 + 0.006 * S, chassisCenterY - L.bodyH * 0.32, L.bodyD * 0.34);
            animGroup.add(diagPlug);
        }
    }
    cellGeo.dispose();
    capRingGeo.dispose();
    strapGeo.dispose();

    // 6. Top Deck: Heavy Brass Power Terminals (+ / -), Voltage Gauge & Ergonomic Carry Handle
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rTerm * 1.48, -0.008 * S], [L.rTerm * 1.42, 0.014 * S],
        [L.rTerm * 1.18, 0.018 * S], [0, 0.018 * S]
    ], 14));
    const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTerm, 0], [L.rTerm, L.termH * 0.72], [L.rTerm * 0.76, L.termH * 0.78],
        [L.rTerm * 0.76, L.termH], [0, L.termH]
    ], 14));
    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTerm * 1.16, 0], [L.rTerm * 1.16, 0.013 * S], [0, 0.013 * S]
    ], 6));

    const termX = L.bodyW * 0.30;
    const termZ = L.bodyD * 0.24;
    for (const [isPos, sx] of [[true, 1], [false, -1]]) {
        const tag = isPos ? 'pos' : 'neg';
        const tx = sx * termX;

        const collar = makeMesh(`battery_collar_${tag}`, collarGeo, isPos ? matPosRed : matNegBlue);
        collar.position.set(tx, topCapTopY, termZ);
        animGroup.add(collar);

        const post = makeMesh(`battery_term_${tag}`, postGeo, matBrass);
        post.position.set(tx, topCapTopY + 0.006 * S, termZ);
        animGroup.add(markNamedPart(post));

        const nut = makeMesh(`battery_nut_${tag}`, nutGeo, matMetal);
        nut.position.set(tx, topCapTopY + 0.016 * S, termZ);
        animGroup.add(nut);

        if (isPos) {
            const guard = makeMesh('battery_pos_guard', makeRoundedBox(0.056 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.3), matPosRed);
            guard.position.set(tx, topCapTopY + 0.010 * S, termZ + L.rTerm * 1.60);
            animGroup.add(guard);

            const plusH = makeMesh('battery_plus_h', makeRoundedBox(0.022 * S, 0.005 * S, 0.006 * S, 0.001 * S, 1, 2.2), matPosRed);
            plusH.position.set(tx, topCapTopY + L.termH + 0.007 * S, termZ);
            animGroup.add(plusH);
            const plusV = makeMesh('battery_plus_v', makeRoundedBox(0.006 * S, 0.005 * S, 0.022 * S, 0.001 * S, 1, 2.2), matPosRed);
            plusV.position.set(tx, topCapTopY + L.termH + 0.007 * S, termZ);
            animGroup.add(plusV);
        } else {
            const minusH = makeMesh('battery_minus_h', makeRoundedBox(0.022 * S, 0.005 * S, 0.006 * S, 0.001 * S, 1, 2.2), matNegBlue);
            minusH.position.set(tx, topCapTopY + L.termH + 0.007 * S, termZ);
            animGroup.add(minusH);
        }
    }
    collarGeo.dispose();
    postGeo.dispose();
    nutGeo.dispose();

    // Circular Voltage Gauge on Top-Rear Left Deck
    const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rGauge * 1.12, -0.008 * S], [L.rGauge * 1.08, 0.014 * S],
        [L.rGauge, 0.018 * S], [0, 0.018 * S]
    ], 16));
    const gaugeMesh = makeMesh('battery_gauge_bezel', gaugeGeo, matMetal);
    gaugeMesh.position.set(-L.bodyW * 0.24, topCapTopY, -L.bodyD * 0.22);
    animGroup.add(markNamedPart(gaugeMesh));
    gaugeGeo.dispose();

    mountSurfaceDecal('battery_gauge_decal', gaugeMesh, gaugeDecalMat, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // Ergonomic Top Carry Handle
    const hSpanX = L.bodyW * 0.30;
    const hZ = -L.bodyD * 0.02;
    const handlePts = [
        [-hSpanX, topCapTopY - 0.012 * S, hZ],
        [-hSpanX, topCapTopY + L.handleH * 0.84, hZ],
        [-hSpanX * 0.72, topCapTopY + L.handleH, hZ],
        [hSpanX * 0.72, topCapTopY + L.handleH, hZ],
        [hSpanX, topCapTopY + L.handleH * 0.84, hZ],
        [hSpanX, topCapTopY - 0.012 * S, hZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandle, 16, 8, { profile: 'rect', aspect: 1.15 });
    animGroup.add(markNamedPart(makeMesh('battery_top_handle', handleGeo, matMetal)));
    handleGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(hSpanX * 1.25, L.rHandle * 2.55, L.rHandle * 2.55, 0.008 * S, 2, 2.4));
    const gripMesh = makeMesh('battery_handle_grip', gripGeo, matRubber);
    gripMesh.position.set(0, topCapTopY + L.handleH, hZ);
    animGroup.add(markNamedPart(gripMesh));
    gripGeo.dispose();

    const bracketGeo = makeRoundedBox(0.030 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.3);
    for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
        const brk = makeMesh(`battery_handle_mount_${bTag}`, bracketGeo, matDarkTrim);
        brk.position.set(sx * hSpanX, topCapTopY + 0.006 * S, hZ);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    // 7. Optional Heavy Roll-Cage Frame, Guard Rails & Hex Rivets (hasRollCage)
    if (hasRollCage) {
        const cx = L.bodyW * 0.5 + 0.004 * S;
        const cz = L.bodyD * 0.5 + 0.004 * S;
        const yBot = baseCenterY;
        const yTop = topCapTopY + 0.026 * S;
        let pi = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                pi++;
                const postPts = [
                    [sx * (cx - 0.006 * S), yBot, sz * (cz - 0.006 * S)],
                    [sx * (cx + 0.008 * S), yBot + 0.018 * S, sz * (cz + 0.008 * S)],
                    [sx * (cx + 0.008 * S), chassisTopY, sz * (cz + 0.008 * S)],
                    [sx * (cx - 0.008 * S), yTop, sz * (cz - 0.008 * S)]
                ];
                const cagePostGeo = makeTaperedTube(postPts, L.rPost, 10, 8, { profile: 'round' });
                animGroup.add(makeMesh(`battery_cage_post_${pi}`, cagePostGeo, matRubber));
                cagePostGeo.dispose();
            }
        }

        for (const [rTag, sx] of [['l', 1], ['r', -1]]) {
            const railPts = [
                [sx * (cx - 0.008 * S), yTop, -(cz - 0.008 * S)],
                [sx * (cx - 0.008 * S), yTop + 0.014 * S, 0],
                [sx * (cx - 0.008 * S), yTop, (cz - 0.008 * S)]
            ];
            const railGeo = makeTaperedTube(railPts, L.rPost * 0.92, 10, 8, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`battery_cage_rail_${rTag}`, railGeo, matMetal)));
            railGeo.dispose();
        }

        const boltGeo = makeLatheProfile([
            [0, 0], [L.rBolt, 0], [L.rBolt, 0.008 * S], [L.rBolt * 0.72, 0.011 * S], [0, 0.011 * S]
        ], 6);
        let bi = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                for (const by of [chassisCenterY - L.bodyH * 0.34, chassisCenterY + L.bodyH * 0.34]) {
                    bi++;
                    const bolt = makeMesh(`battery_rivet_${bi}`, boltGeo, matMetal);
                    bolt.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                    bolt.position.set(sx * (L.bodyW * 0.42), by, sz * (L.bodyD * 0.5 - 0.002 * S));
                    animGroup.add(bolt);
                }
            }
        }
        boltGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, chassisCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', animGroup, [0, topCapTopY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_battery_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
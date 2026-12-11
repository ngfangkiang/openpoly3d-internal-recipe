// Asset: giant_battery | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Blueprint: Industrial grid-scale giant power cell with recessed glowing charge meter,
// top positive-terminal cooling rotor, rear breaker bay, and optional side capacitor pod.

export const meta = {
    id: 'giant_battery',
    name: 'Giant Battery',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_storage'],
    sceneTags: ['battery', 'power_cell', 'green_energy', 'generator', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'eco_volt', options: ['eco_volt', 'copper_cell', 'arctic_grid'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeBars: { type: 'number', group: 'proportion', default: 5, min: 3, max: 6, step: 1 },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasCoolingTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Eco Volt Grid Cell',
            values: { colorway: 'eco_volt', accentColor: '', chargeBars: 5, bladeCount: 6, hasCoolingTower: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Copper Core',
            values: { colorway: 'copper_cell', accentColor: '', chargeBars: 3, bladeCount: 4, hasCoolingTower: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Arctic Megacell',
            values: { colorway: 'arctic_grid', accentColor: '', chargeBars: 6, bladeCount: 8, hasCoolingTower: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Overcharge Cell',
            values: { colorway: 'eco_volt', accentColor: '#00E5FF', chargeBars: 5, bladeCount: 7, hasCoolingTower: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Standalone Copper Cell',
            values: { colorway: 'copper_cell', accentColor: '#FF9E2C', chargeBars: 4, bladeCount: 5, hasCoolingTower: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['wind_turbine_tower', 'solar_panel_array', 'power_substation_transformer', 'industrial_capacitor_bank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['eco_volt', 'copper_cell', 'arctic_grid'], 'eco_volt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeBars = clampInt(options.chargeBars, 3, 6, 5);
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasCoolingTower = options.hasCoolingTower !== undefined ? Boolean(options.hasCoolingTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chargeBars, bladeCount, hasCoolingTower, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        eco_volt: { casing: '#2E7D54', frame: '#3A414A', copper: '#D4A24C', steel: '#B8C4D0', base: '#252932', glow: '#3FB950', danger: '#E0483E' },
        copper_cell: { casing: '#2C323B', frame: '#3E4652', copper: '#C8783A', steel: '#BCC6D2', base: '#20242C', glow: '#FF9E2C', danger: '#D93B3B' },
        arctic_grid: { casing: '#D8E3EE', frame: '#3B4B5E', copper: '#4A8FE7', steel: '#B8C4D0', base: '#262C36', glow: '#00E5FF', danger: '#FF5A4E' }
    };
    const pal = PALETTES[colorway] || PALETTES.eco_volt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        chargeBars,
        bladeCount,
        baseW: 1.44 * S,
        baseH: 0.18 * S,
        baseD: 1.44 * S,
        rCell: 0.56 * S,
        cellBotY: 0.18 * S,
        cellTopY: 1.66 * S,
        rTermOuter: 0.37 * S,
        rTermInner: 0.25 * S,
        termTopY: 1.94 * S,
        rotorY: 1.81 * S,
        rRotor: 0.225 * S,
        meterY: 0.94 * S,
        meterZ: 0.54 * S,
        portY: 0.56 * S,
        podX: 0.88 * S,
        podZ: -0.10 * S,
        rPod: 0.19 * S,
        podTopY: 1.38 * S,
        rGauge: 0.105 * S,
        rBeacon: 0.055 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_bat_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matCasing = makeMat('mat_bat_casing', 'primary_surface', {
        color: pal.casing,
        roughness: 0.44,
        metalness: 0.12,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_bat_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.40,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matCopper = makeMat('mat_bat_copper', 'metal_hardware', {
        color: pal.copper,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_bat_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_bat_rotor', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matDanger = makeMat('mat_bat_danger', 'cloth_accent', {
        color: pal.danger,
        roughness: 0.38,
        metalness: 0.10
    });
    const matGlass = makeMat('mat_bat_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.32,
        depthWrite: false
    });
    const matGlow = makeMat('mat_bat_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.34,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_bat_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = pal.copper;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.22);
        ctx2d.lineTo(w * 0.13, h * 0.54);
        ctx2d.lineTo(w * 0.20, h * 0.54);
        ctx2d.lineTo(w * 0.15, h * 0.80);
        ctx2d.lineTo(w * 0.28, h * 0.45);
        ctx2d.lineTo(w * 0.21, h * 0.45);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MEGA-CELL', w * 0.33, h * 0.38, w * 0.58);
        ctx2d.fillStyle = pal.copper;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('100 kV · DC', w * 0.33, h * 0.68, w * 0.58);
    }, {
        width: 512,
        height: 256,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.55
    });

    const matHazard = makeCanvasDecal('mat_bat_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8B838';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1D2128';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i - 20, h);
            ctx2d.lineTo(i - 40, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1D2128';
        ctx2d.fillRect(28, 36, w - 56, h - 72);
        ctx2d.strokeStyle = '#E8B838';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(34, 42, w - 68, h - 84);
        ctx2d.fillStyle = '#E8B838';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.5, w - 90);
    }, { width: 256, height: 128, roughness: 0.55, metalness: 0.05 });

    const matGauge = makeCanvasDecal('mat_bat_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const ang = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = t >= 7 ? '#FF4D4D' : '#9FB2C6';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.29, h * 0.5 + Math.sin(ang) * h * 0.29);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.37, h * 0.5 + Math.sin(ang) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.31);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', w * 0.5, h * 0.74, w * 0.45);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.eco_volt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bat_casing) matByName.mat_bat_casing.color.set(p.casing);
        if (matByName.mat_bat_frame) matByName.mat_bat_frame.color.set(p.frame);
        if (matByName.mat_bat_copper) matByName.mat_bat_copper.color.set(p.copper);
        if (matByName.mat_bat_steel) matByName.mat_bat_steel.color.set(p.steel);
        if (matByName.mat_bat_rotor) matByName.mat_bat_rotor.color.set(p.steel);
        if (matByName.mat_bat_base) matByName.mat_bat_base.color.set(p.base);
        if (matByName.mat_bat_danger) matByName.mat_bat_danger.color.set(p.danger);
        if (matByName.mat_bat_glow) {
            matByName.mat_bat_glow.color.set(g);
            setDayEmissive(matByName.mat_bat_glow, g, 0.34);
            setNightEmissive(matByName.mat_bat_glow, g, 1.60);
        }
        if (matByName.mat_bat_badge) {
            setDayEmissive(matByName.mat_bat_badge, g, 0.12);
            setNightEmissive(matByName.mat_bat_badge, g, 0.55);
        }
        if (matByName.mat_bat_gauge) {
            setDayEmissive(matByName.mat_bat_gauge, g, 0.22);
            setNightEmissive(matByName.mat_bat_gauge, g, 1.15);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'bat_concrete_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const cornerFootGeo = makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.018 * S, 2, smooth);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.024 * S], [0.022 * S, 0.034 * S], [0, 0.034 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`bat_corner_foot_${tag}`, cornerFootGeo, matFrame);
            foot.position.set(sx * 0.58 * S, L.baseH + 0.025 * S, sz * 0.58 * S);
            animGroup.add(foot);
            const bolt = makeMesh(`bat_base_bolt_${tag}`, boltGeo, matCopper);
            bolt.position.set(sx * 0.58 * S, L.baseH + 0.062 * S, sz * 0.58 * S);
            animGroup.add(bolt);
        }
    }
    cornerFootGeo.dispose();
    boltGeo.dispose();

    const cellProfile = [
        [0, L.cellBotY - 0.02 * S],
        [L.rCell + 0.05 * S, L.cellBotY - 0.02 * S],
        [L.rCell + 0.05 * S, L.cellBotY + 0.09 * S],
        [L.rCell, L.cellBotY + 0.13 * S],
        [L.rCell, 0.62 * S],
        [L.rCell - 0.02 * S, 0.65 * S],
        [L.rCell - 0.02 * S, 0.71 * S],
        [L.rCell, 0.74 * S],
        [L.rCell, 1.46 * S],
        [L.rCell - 0.03 * S, 1.54 * S],
        [L.rCell - 0.08 * S, L.cellTopY],
        [0, L.cellTopY]
    ];
    const cellDrum = markNamedPart(makeMesh('bat_cell_drum', makeLatheProfile(cellProfile, 28, null, 28), matCasing));
    animGroup.add(cellDrum);

    const upperCapProfile = [
        [0, 1.44 * S],
        [L.rCell + 0.022 * S, 1.44 * S],
        [L.rCell + 0.022 * S, 1.53 * S],
        [L.rCell - 0.02 * S, 1.62 * S],
        [L.rCell - 0.07 * S, L.cellTopY + 0.02 * S],
        [0, L.cellTopY + 0.02 * S]
    ];
    const upperCap = markNamedPart(makeMesh('bat_copper_shoulder', makeLatheProfile(upperCapProfile, 28, null, 26), matCopper));
    animGroup.add(upperCap);

    const hoopGeo = makeLatheProfile([
        [0, 0],
        [L.rCell + 0.032 * S, 0],
        [L.rCell + 0.032 * S, 0.065 * S],
        [0, 0.065 * S]
    ], 28);
    for (const [idx, hy] of [0.34 * S, 1.32 * S].entries()) {
        const hoop = makeMesh(`bat_clamp_hoop_${idx + 1}`, hoopGeo, matFrame);
        hoop.position.set(0, hy, 0);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 1.24 * S, 0.14 * S, 0.018 * S, 2, smooth));
    const buttressAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (const [idx, ang] of buttressAngles.entries()) {
        const rib = makeMesh(`bat_buttress_rib_${idx + 1}`, buttressGeo, matFrame);
        const rMid = L.rCell - 0.015 * S;
        rib.position.set(Math.sin(ang) * rMid, 0.86 * S, Math.cos(ang) * rMid);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    buttressGeo.dispose();

    const termProfile = [
        [0, L.cellTopY - 0.01 * S],
        [L.rTermOuter + 0.03 * S, L.cellTopY - 0.01 * S],
        [L.rTermOuter + 0.03 * S, L.cellTopY + 0.06 * S],
        [L.rTermOuter, L.cellTopY + 0.09 * S],
        [L.rTermOuter, L.termTopY - 0.03 * S],
        [L.rTermOuter - 0.035 * S, L.termTopY],
        [L.rTermInner + 0.01 * S, L.termTopY],
        [L.rTermInner, L.termTopY - 0.02 * S],
        [L.rTermInner, L.cellTopY + 0.06 * S],
        [0, L.cellTopY + 0.06 * S]
    ];
    const positiveTerminal = markNamedPart(makeMesh('bat_positive_terminal', makeLatheProfile(termProfile, 24, null, 28), matCopper));
    animGroup.add(positiveTerminal);

    const plusBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.042 * S, 0.072 * S, 0.010 * S, 2, smooth));
    const plusBarX = makeMesh('bat_terminal_guard_x', plusBarGeo, matSteel);
    plusBarX.position.set(0, L.termTopY + 0.015 * S, 0);
    const plusBarZ = makeMesh('bat_terminal_guard_z', plusBarGeo, matSteel);
    plusBarZ.position.set(0, L.termTopY + 0.015 * S, 0);
    plusBarZ.rotation.y = Math.PI * 0.5;
    animGroup.add(plusBarX, plusBarZ);
    plusBarGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.055 * S],
        [0.068 * S, -0.055 * S],
        [0.068 * S, 0.025 * S],
        [0.036 * S, 0.060 * S],
        [0, 0.060 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('bat_rotor_hub', rotorHubGeo, matRotor)));
    rotorHubGeo.dispose();

    const bladePts = [
        [0.045 * S, -0.024 * S],
        [L.rRotor, -0.042 * S],
        [L.rRotor, 0.042 * S],
        [0.045 * S, 0.024 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.014 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 });
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const blade = makeMesh(`bat_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.rotation.set(0.32, ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const meterHousing = markNamedPart(makeMesh(
        'bat_meter_housing',
        makeRecessedPanel(0.42 * S, 0.68 * S, 0.16 * S, 0.046 * S, 0.052 * S, 0.012 * S, { upAxis: '+z' }),
        matFrame
    ));
    meterHousing.position.set(0, L.meterY, L.meterZ);
    animGroup.add(meterHousing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.meterY, L.meterZ + 0.045 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-5, 5] }
    }));
    const barSpanH = 0.50 * S;
    const barStep = barSpanH / L.chargeBars;
    const barH = Math.max(0.032 * S, barStep * 0.66);
    const barGeo = makeRoundedBox(0.29 * S, barH, 0.026 * S, 0.006 * S, 1, 2.3);
    for (let i = 0; i < L.chargeBars; i++) {
        const barY = -barSpanH * 0.5 + barStep * (i + 0.5);
        const bar = makeMesh(`bat_charge_bar_${i + 1}`, barGeo, matGlow, false);
        bar.position.set(0, barY, 0);
        corePivot.add(bar);
    }
    barGeo.dispose();

    const meterGlass = makeMesh('bat_meter_glass', makeRoundedBox(0.325 * S, 0.58 * S, 0.010 * S, 0.004 * S, 1, 2.4), matGlass, false);
    meterGlass.position.set(0, L.meterY, L.meterZ + 0.072 * S);
    animGroup.add(meterGlass);

    const badgePlate = makeMesh('bat_front_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.19 * S, 0.08 * S, 0.012 * S, 2, smooth)), matFrame);
    badgePlate.position.set(0, 0.44 * S, L.meterZ + 0.025 * S);
    animGroup.add(badgePlate);
    mountSurfaceDecal('bat_front_badge_decal', badgePlate, matBadge, [0.36 * S, 0.16 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const breakerBox = markNamedPart(makeMesh(
        'bat_rear_breaker_box',
        makeRecessedPanel(0.44 * S, 0.52 * S, 0.16 * S, 0.044 * S, 0.050 * S, 0.012 * S, { upAxis: '-z' }),
        matFrame
    ));
    breakerBox.position.set(0, 0.88 * S, -L.meterZ);
    animGroup.add(breakerBox);

    const switchBlock = makeMesh('bat_breaker_block', makeRoundedBox(0.16 * S, 0.20 * S, 0.045 * S, 0.008 * S, 1, 2.4), matSteel);
    switchBlock.position.set(0, 0.88 * S, -L.meterZ - 0.042 * S);
    const leverGrip = makeMesh('bat_breaker_lever', makeRoundedBox(0.24 * S, 0.045 * S, 0.045 * S, 0.012 * S, 1, 2.2), matDanger);
    leverGrip.position.set(0, 0.94 * S, -L.meterZ - 0.072 * S);
    animGroup.add(switchBlock, leverGrip);

    const rearPlate = makeMesh('bat_rear_stencil_plate', makeRoundedBox(0.42 * S, 0.16 * S, 0.08 * S, 0.010 * S, 2, smooth), matFrame);
    rearPlate.position.set(0, 0.44 * S, -L.meterZ - 0.022 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('bat_rear_hazard_decal', rearPlate, matHazard, [0.36 * S, 0.13 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const heatFinGeo = makeRoundedBox(0.36 * S, 0.028 * S, 0.09 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`bat_rear_heatsink_${f + 1}`, heatFinGeo, matSteel);
        fin.position.set(0, 1.24 * S + f * 0.068 * S, -L.rCell - 0.012 * S);
        animGroup.add(fin);
    }
    heatFinGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.045 * S],
        [0.112 * S, 0.045 * S],
        [0.112 * S, 0.17 * S],
        [0, 0.17 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`bat_power_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matCopper);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rCell - 0.02 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    if (hasCoolingTower) {
        const podBase = markNamedPart(makeMesh(
            'bat_pod_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.baseH, 0.46 * S, 0.03 * S, 2, smooth)),
            matBase
        ));
        podBase.position.set(L.podX, L.baseH * 0.5, L.podZ);
        animGroup.add(podBase);

        const bridgeBeam = makeStrutBetween(
            'bat_pod_base_bridge',
            [L.baseW * 0.44, L.baseH * 0.5, L.podZ],
            [L.podX - 0.16 * S, L.baseH * 0.5, L.podZ],
            0.065 * S,
            matFrame,
            { embed: 0.03 * S, parent: animGroup }
        );
        markNamedPart(bridgeBeam);

        const podProfile = [
            [0, L.baseH - 0.01 * S],
            [L.rPod + 0.025 * S, L.baseH - 0.01 * S],
            [L.rPod + 0.025 * S, L.baseH + 0.06 * S],
            [L.rPod, L.baseH + 0.09 * S],
            [L.rPod, L.podTopY - 0.08 * S],
            [L.rPod - 0.025 * S, L.podTopY],
            [0, L.podTopY]
        ];
        const podDrum = markNamedPart(makeMesh('bat_capacitor_pod', makeLatheProfile(podProfile, 20, null, 28), matFrame));
        podDrum.position.set(L.podX, 0, L.podZ);
        animGroup.add(podDrum);

        const podRingGeo = makeLatheProfile([[0, 0], [L.rPod + 0.022 * S, 0], [L.rPod + 0.022 * S, 0.042 * S], [0, 0.042 * S]], 20);
        for (const [idx, ry] of [0.46 * S, 1.12 * S].entries()) {
            const pRing = makeMesh(`bat_pod_collar_${idx + 1}`, podRingGeo, matCopper);
            pRing.position.set(L.podX, ry, L.podZ);
            animGroup.add(pRing);
        }
        podRingGeo.dispose();

        const conduitTopPts = [
            [L.rCell - 0.04 * S, 1.22 * S, L.podZ],
            [L.rCell + 0.12 * S, 1.24 * S, L.podZ],
            [L.podX - 0.04 * S, 1.18 * S, L.podZ]
        ];
        const conduitBotPts = [
            [L.rCell - 0.04 * S, 0.42 * S, L.podZ],
            [L.rCell + 0.12 * S, 0.40 * S, L.podZ],
            [L.podX - 0.04 * S, 0.44 * S, L.podZ]
        ];
        animGroup.add(
            makeMesh('bat_conduit_upper', makeTaperedTube(conduitTopPts, 0.036 * S, 12, 10), matCopper),
            makeMesh('bat_conduit_lower', makeTaperedTube(conduitBotPts, 0.036 * S, 12, 10), matCopper)
        );

        const dialProfile = [
            [0, 0],
            [L.rGauge + 0.018 * S, 0],
            [L.rGauge + 0.018 * S, 0.055 * S],
            [L.rGauge, 0.068 * S],
            [0, 0.068 * S]
        ];
        const dialBody = makeMesh('bat_voltage_dial_body', makeLatheProfile(dialProfile, 20), matSteel);
        dialBody.rotation.x = Math.PI * 0.5;
        dialBody.position.set(L.podX, 0.84 * S, L.podZ + L.rPod - 0.02 * S);
        animGroup.add(dialBody);
        mountSurfaceDecal('bat_voltage_dial_face', dialBody, matGauge, [L.rGauge * 1.82, L.rGauge * 1.82], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.005 * S,
            parent: animGroup
        });

        const beaconCollar = makeMesh(
            'bat_beacon_collar',
            makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.038 * S], [0.050 * S, 0.055 * S], [0, 0.055 * S]], 12),
            matCopper
        );
        beaconCollar.position.set(L.podX, L.podTopY - 0.01 * S, L.podZ);
        const beaconBulb = makeMesh('bat_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false);
        beaconBulb.position.set(L.podX, L.podTopY + 0.065 * S, L.podZ);
        animGroup.add(beaconCollar, beaconBulb);

        addAutoCollider([podBase, podDrum], { name: 'col_capacitor_pod', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    addSocket('port_a', animGroup, [-(L.rCell + 0.15 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rCell + 0.15 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider([baseSlab, cellDrum, positiveTerminal], { name: 'col_battery_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
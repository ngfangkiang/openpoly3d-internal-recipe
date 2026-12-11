// Asset: mechanical_ward_totem | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy stone/iron plinth + buttress fins -> steam-core column w/ side pipe ports & gauge -> counter-rotating cog collar -> rotating optical ward lantern & crystal core -> upper gyroscopic halo spire.

export const meta = {
    id: 'mechanical_ward_totem',
    name: 'Mechanical Ward Totem',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'ward_beacon', 'pipe_ports'],
    sceneTags: ['ward', 'totem', 'mechanical', 'steampunk', 'beacon', 'clockwork', 'sentinel', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aether_brass', options: ['aether_brass', 'iron_sentinel', 'verdigris_clockwork'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringTeeth: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasGyroHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aether Brass Ward',
            values: { colorway: 'aether_brass', accentColor: '', ringTeeth: 12, finCount: 4, hasGyroHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Totem',
            values: { colorway: 'iron_sentinel', accentColor: '', ringTeeth: 8, finCount: 3, hasGyroHalo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Verdigris Spire',
            values: { colorway: 'verdigris_clockwork', accentColor: '', ringTeeth: 16, finCount: 4, hasGyroHalo: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Sentinel',
            values: { colorway: 'aether_brass', accentColor: '#00E5FF', ringTeeth: 14, finCount: 4, hasGyroHalo: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tri-Fin Iron Ward',
            values: { colorway: 'iron_sentinel', accentColor: '#FF9E2C', ringTeeth: 10, finCount: 3, hasGyroHalo: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['clockwork_sentry_turret', 'aether_conduit_pylon', 'brass_pressure_manifold', 'steampunk_radar_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aether_brass', 'iron_sentinel', 'verdigris_clockwork'], 'aether_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringTeeth = clampInt(options.ringTeeth, 8, 16, 12);
    const finCount = clampInt(options.finCount, 3, 4, 4);
    const hasGyroHalo = options.hasGyroHalo !== undefined ? Boolean(options.hasGyroHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ringTeeth, finCount, hasGyroHalo, nightMode, scale: S });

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
        aether_brass: {
            iron: '#3A414A',
            brass: '#D4A24C',
            copper: '#B86B43',
            base: '#2B303A',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        iron_sentinel: {
            iron: '#323842',
            brass: '#B8C4D0',
            copper: '#7A543E',
            base: '#22262E',
            glass: '#A4D8F0',
            glow: '#FF9E2C'
        },
        verdigris_clockwork: {
            iron: '#2F4F4A',
            brass: '#CFA254',
            copper: '#8E6248',
            base: '#252E32',
            glass: '#9AE6D8',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aether_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.46 * S,
        baseH: 0.22 * S,
        colBotY: 0.20 * S,
        colTopY: 0.98 * S,
        rColBot: 0.27 * S,
        rColTop: 0.21 * S,
        portY: 0.56 * S,
        portX: 0.40 * S,
        gaugeY: 0.62 * S,
        gaugeZ: 0.25 * S,
        rGauge: 0.105 * S,
        gearY: 1.04 * S,
        rGear: 0.34 * S,
        headY: 1.14 * S,
        lanternH: 0.48 * S,
        rLantern: 0.24 * S,
        rCore: 0.11 * S,
        lensLocalY: 0.24 * S,
        lensFrontZ: 0.35 * S,
        haloLocalY: 0.64 * S,
        rHalo: 0.31 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_totem_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matIronSpinY = makeMat('mat_totem_iron_spin', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrassSpinY = makeMat('mat_totem_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_totem_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_totem_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
    });
    const matGlow = makeMat('mat_totem_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aether_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_base) matByName.mat_totem_base.color.set(p.base);
        if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
        if (matByName.mat_totem_iron_spin) matByName.mat_totem_iron_spin.color.set(p.iron);
        if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
        if (matByName.mat_totem_brass_spin) matByName.mat_totem_brass_spin.color.set(p.brass);
        if (matByName.mat_totem_copper) matByName.mat_totem_copper.color.set(p.copper);
        if (matByName.mat_totem_glass) matByName.mat_totem_glass.color.set(p.glass);
        if (matByName.mat_totem_glow) {
            matByName.mat_totem_glow.color.set(g);
            setDayEmissive(matByName.mat_totem_glow, g, 0.35);
            setNightEmissive(matByName.mat_totem_glow, g, 1.65);
        }
        if (matByName.mat_totem_gauge) {
            setDayEmissive(matByName.mat_totem_gauge, g, 0.20);
            setNightEmissive(matByName.mat_totem_gauge, g, 1.15);
        }
    });

    // 1. Stepped Stone & Brass Base Plinth
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, 0.08 * S], [L.rBase * 0.88, 0.12 * S],
        [L.rBase * 0.84, L.baseH], [0, L.baseH]
    ], 8));
    const basePlinth = markNamedPart(makeMesh('totem_base_plinth', plinthGeo, matBase));
    animGroup.add(basePlinth);
    plinthGeo.dispose();

    const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.015 * S], [L.rBase * 0.74, L.baseH - 0.015 * S],
        [L.rBase * 0.74, L.baseH + 0.05 * S], [L.rBase * 0.64, L.baseH + 0.075 * S], [0, L.baseH + 0.075 * S]
    ], 16));
    const baseCollar = markNamedPart(makeMesh('totem_base_collar', baseCollarGeo, matBrass));
    animGroup.add(baseCollar);
    baseCollarGeo.dispose();

    // 2. Central Steam-Core Pedestal Column
    const colGeo = makeLatheProfile([
        [0, L.colBotY], [L.rColBot, L.colBotY], [L.rColBot * 0.94, 0.44 * S],
        [L.rColTop * 1.06, 0.76 * S], [L.rColTop, L.colTopY], [0, L.colTopY]
    ], 16);
    const mainColumn = markNamedPart(makeMesh('totem_main_column', colGeo, matIron));
    animGroup.add(mainColumn);
    colGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.colTopY - 0.05 * S], [L.rColTop * 1.18, L.colTopY - 0.05 * S],
        [L.rColTop * 1.22, L.colTopY + 0.02 * S], [L.rColTop * 0.82, L.colTopY + 0.05 * S], [0, L.colTopY + 0.05 * S]
    ], 16));
    const neckCollar = markNamedPart(makeMesh('totem_neck_collar', neckCollarGeo, matCopper));
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    // 3. Stabilizer Claw Buttresses (finCount: 3 or 4)
    const finShape = [
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.06 * S], [0.16 * S, 0.16 * S],
        [0.09 * S, 0.44 * S], [0, 0.46 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finShape, 0.072 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    const boltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 8);
    const finOffsetAng = finCount === 4 ? Math.PI * 0.25 : Math.PI / 3;
    for (let i = 0; i < finCount; i++) {
        const ang = finOffsetAng + (i * Math.PI * 2) / finCount;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const fin = makeMesh(`totem_buttress_fin_${i + 1}`, finGeo, matIron);
        fin.position.set(sa * 0.20 * S, 0.02 * S, ca * 0.20 * S);
        fin.rotation.y = ang;
        animGroup.add(fin);

        const bolt = makeMesh(`totem_buttress_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(sa * 0.36 * S, 0.14 * S, ca * 0.36 * S);
        animGroup.add(bolt);

        makeStrutBetween(
            `totem_buttress_brace_${i + 1}`,
            [sa * 0.29 * S, 0.38 * S, ca * 0.29 * S],
            [sa * 0.21 * S, 0.86 * S, ca * 0.21 * S],
            [0.022 * S, 0.018 * S],
            matCopper,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    finGeo.dispose();
    boltGeo.dispose();

    // 4. Twin Side Pipe Flanges (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.12 * S], [0.13 * S, 0.12 * S],
        [0.13 * S, 0.165 * S], [0.08 * S, 0.165 * S], [0, 0.165 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`totem_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.23 * S, L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 5. Front Recessed Pressure Gauge (+Z)
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.055 * S],
        [L.rGauge * 0.98, 0.072 * S], [0, 0.072 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('totem_gauge_housing', gaugeBodyGeo, matBrass));
    gaugeHousing.position.set(0, L.gaugeY, L.gaugeZ - 0.025 * S);
    animGroup.add(gaugeHousing);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_totem_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6D5A8';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 7 ? '#FF5252' : '#DCE4EC';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * w * 0.38);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('WARD', cx, cy + w * 0.25, w * 0.55);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.26, cy - h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('totem_gauge_dial', gaugeHousing, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Back-3/4 Asymmetric Steam Condenser Tank & Cooling Fins (strictly below rotary sweep)
    const finBackGeo = makeRoundedBox(0.24 * S, 0.026 * S, 0.065 * S, 0.007 * S, 1, L.smooth);
    for (let f = 0; f < 3; f++) {
        const bFin = makeMesh(`totem_rear_fin_${f + 1}`, finBackGeo, matCopper);
        bFin.position.set(0, 0.44 * S + f * 0.13 * S, -0.25 * S);
        animGroup.add(bFin);
    }
    finBackGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.075 * S, 0.05 * S],
        [0.075 * S, 0.30 * S], [0.055 * S, 0.35 * S], [0, 0.36 * S]
    ], 12);
    const condenserTank = markNamedPart(makeMesh('totem_condenser_tank', tankGeo, matCopper));
    condenserTank.position.set(0.18 * S, 0.26 * S, -0.22 * S);
    animGroup.add(condenserTank);
    tankGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [0.18 * S, 0.60 * S, -0.22 * S],
        [0.18 * S, 0.78 * S, -0.22 * S],
        [0.12 * S, 0.84 * S, -0.16 * S],
        [0.06 * S, 0.84 * S, -0.10 * S]
    ], 0.022 * S, 14, 8);
    animGroup.add(makeMesh('totem_steam_conduit', conduitGeo, matBrass));
    conduitGeo.dispose();

    // 7. Counter-Rotating Clockwork Gear Collar (gear_pivot)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(ringTeeth, L.rGear, L.rGear * 0.80, 0.46),
        0.075 * S, 0.011 * S, { axis: 'y', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('totem_gear_ring', cogGeo, matBrassSpinY)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.055 * S], [0.16 * S, -0.055 * S], [0.16 * S, 0.055 * S], [0, 0.055 * S]
    ], 14);
    gearPivot.add(makeMesh('totem_gear_hub', gearHubGeo, matIronSpinY));
    gearHubGeo.dispose();

    const gearBoltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.02 * S], [0, 0.024 * S]], 8);
    for (let b = 0; b < 4; b++) {
        const a = (b * Math.PI) * 0.5;
        const gb = makeMesh(`totem_gear_rivet_${b + 1}`, gearBoltGeo, matIronSpinY);
        gb.position.set(Math.sin(a) * 0.22 * S, 0.036 * S, Math.cos(a) * 0.22 * S);
        gearPivot.add(gb);
    }
    gearBoltGeo.dispose();

    // 8. Rotating Sentinel Ward Lantern Head (turret_yaw_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.headY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crownBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.03 * S], [0.13 * S, -0.03 * S], [L.rLantern, 0.02 * S],
        [L.rLantern, 0.07 * S], [0, 0.07 * S]
    ], 16));
    turretYawPivot.add(markNamedPart(makeMesh('totem_lantern_base', crownBotGeo, matIronSpinY)));
    crownBotGeo.dispose();

    const crownTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.lanternH - 0.06 * S], [L.rLantern * 1.04, L.lanternH - 0.06 * S],
        [L.rLantern * 0.96, L.lanternH], [L.rLantern * 0.55, L.lanternH + 0.065 * S],
        [0, L.lanternH + 0.065 * S]
    ], 16));
    turretYawPivot.add(markNamedPart(makeMesh('totem_lantern_crown', crownTopGeo, matBrassSpinY)));
    crownTopGeo.dispose();

    // Protective glass lantern globe
    const globeGeo = makeLatheProfile([
        [0, 0.06 * S], [L.rLantern * 0.72, 0.06 * S], [L.rLantern * 0.78, L.lanternH * 0.5],
        [L.rLantern * 0.72, L.lanternH - 0.05 * S], [0, L.lanternH - 0.05 * S]
    ], 18);
    turretYawPivot.add(markNamedPart(makeMesh('totem_lantern_glass', globeGeo, matGlass, false)));
    globeGeo.dispose();

    // Cage bars framing the ward core
    for (let c = 0; c < finCount; c++) {
        const a = Math.PI * 0.25 + (c * Math.PI * 2) / finCount;
        const cx = Math.sin(a) * L.rLantern * 0.88;
        const cz = Math.cos(a) * L.rLantern * 0.88;
        makeStrutBetween(
            `totem_cage_bar_${c + 1}`,
            [cx, 0.05 * S, cz],
            [cx, L.lanternH - 0.04 * S, cz],
            0.019 * S,
            matBrassSpinY,
            { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
        );
    }

    // Standard Energy Core Node (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, L.lanternH * 0.5, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.35], [L.rCore, 0], [0, L.rCore * 1.35]
    ], 6)));
    corePivot.add(markNamedPart(makeMesh('totem_ward_crystal', crystalGeo, matGlow, false)));
    crystalGeo.dispose();

    // Front Optical Scanner Lens (+Z of turret_yaw_pivot)
    const lensHoodGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.125 * S, 0.07 * S],
        [0.098 * S, 0.13 * S], [0, 0.13 * S]
    ], 16);
    lensHoodGeo.rotateX(Math.PI * 0.5);
    const lensHood = markNamedPart(makeMesh('totem_optical_hood', lensHoodGeo, matIronSpinY));
    lensHood.position.set(0, L.lensLocalY, L.rLantern * 0.82);
    turretYawPivot.add(lensHood);
    lensHoodGeo.dispose();

    const lensRimGeo = new THREE.TorusGeometry(0.095 * S, 0.015 * S, 8, 16);
    const lensRim = makeMesh('totem_optical_rim', lensRimGeo, matBrassSpinY);
    lensRim.position.set(0, L.lensLocalY, L.rLantern * 0.82 + 0.125 * S);
    turretYawPivot.add(lensRim);
    lensRimGeo.dispose();

    const lensEyeGeo = new THREE.SphereGeometry(0.072 * S, 12, 10);
    lensEyeGeo.scale(1, 1, 0.55);
    const lensEye = markNamedPart(makeMesh('totem_optical_lens', lensEyeGeo, matGlow, false));
    lensEye.position.set(0, L.lensLocalY, L.rLantern * 0.82 + 0.115 * S);
    turretYawPivot.add(lensEye);
    lensEyeGeo.dispose();

    // Rear Counterweight Battery Pack (-Z of turret_yaw_pivot)
    const counterBox = makeMesh(
        'totem_head_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.11 * S, 0.018 * S, 2, L.smooth)),
        matIronSpinY
    );
    counterBox.position.set(0, L.lensLocalY, -L.rLantern * 0.88);
    turretYawPivot.add(counterBox);

    // 9. Upper Gyroscopic Ward Halo & Spire Finial (optional structure knob)
    if (hasGyroHalo) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYawPivot, [0, L.haloLocalY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const spindleGeo = makeLatheProfile([
            [0, -0.14 * S], [0.055 * S, -0.14 * S], [0.042 * S, 0.02 * S],
            [0.068 * S, 0.04 * S], [0.032 * S, 0.24 * S], [0, 0.28 * S]
        ], 12);
        ringOuterPivot.add(markNamedPart(makeMesh('totem_spire_finial', spindleGeo, matBrassSpinY)));
        spindleGeo.dispose();

        const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.022 * S, 8, 24);
        haloRingGeo.rotateX(Math.PI * 0.5);
        ringOuterPivot.add(markNamedPart(makeMesh('totem_gyro_halo', haloRingGeo, matBrassSpinY)));
        haloRingGeo.dispose();

        const prongGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.016 * S, 0.09 * S], [0, 0.13 * S]
        ], 8);
        for (let p = 0; p < 4; p++) {
            const a = (p * Math.PI) * 0.5;
            const sx = Math.sin(a);
            const sz = Math.cos(a);
            makeStrutBetween(
                `totem_halo_spoke_${p + 1}`,
                [0, 0, 0],
                [sx * L.rHalo, 0, sz * L.rHalo],
                0.014 * S,
                matIronSpinY,
                { embed: 0.015 * S, radialSeg: 6, parent: ringOuterPivot }
            );
            const prong = makeMesh(`totem_halo_prong_${p + 1}`, prongGeo, matBrassSpinY);
            prong.position.set(sx * L.rHalo, 0.012 * S, sz * L.rHalo);
            ringOuterPivot.add(prong);
        }
        prongGeo.dispose();

        const tipBead = makeMesh('totem_spire_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        tipBead.position.set(0, 0.29 * S, 0);
        ringOuterPivot.add(tipBead);
    }

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', turretYawPivot, [0, L.lensLocalY, L.lensFrontZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([basePlinth, mainColumn], { name: 'col_totem_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_totem_lantern', type: 'capsule', parentNode: turretYawPivot, axis: 'y', layer: 'mechanism' });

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
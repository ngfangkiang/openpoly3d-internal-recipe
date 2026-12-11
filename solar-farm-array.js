// Asset: solar_farm_array | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Dual-Axis Tracker + Hydraulic Actuator)
// Features: Modular PV Wings, Slew-Ring Azimuth Drive, Elevation Piston, Grid-Tie Inverter & Anemometer

export const meta = {
    id: 'solar_farm_array',
    name: 'Solar Farm Array',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'solar_tracker'],
    sceneTags: ['solar', 'photovoltaic', 'renewable', 'green_energy', 'tracker', 'power_grid', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_eco', options: ['cobalt_eco', 'desert_sand', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelColumns: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        tiltDeg: { type: 'number', group: 'proportion', default: 28, min: 10, max: 45, step: 5 },
        hasSensorPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cobalt 6-Panel Tracker',
            values: { colorway: 'cobalt_eco', accentColor: '', panelColumns: 3, tiltDeg: 28, hasSensorPack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Panel Unit',
            values: { colorway: 'industrial_slate', accentColor: '', panelColumns: 2, tiltDeg: 15, hasSensorPack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Desert 8-Panel Array',
            values: { colorway: 'desert_sand', accentColor: '', panelColumns: 4, tiltDeg: 35, hasSensorPack: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'cobalt_eco', accentColor: '#00E5FF', panelColumns: 3, tiltDeg: 20, hasSensorPack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'High-Tilt Clean Wing',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', panelColumns: 4, tiltDeg: 45, hasSensorPack: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wind_turbine_generator', 'hydro_micro_turbine', 'grid_battery_substation', 'geothermal_heat_exchanger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_eco', 'desert_sand', 'industrial_slate'], 'cobalt_eco');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelColumns = clampInt(options.panelColumns, 2, 4, 3);
    const tiltDeg = clamp(options.tiltDeg, 10, 45, 28);
    const hasSensorPack = options.hasSensorPack !== undefined ? Boolean(options.hasSensorPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, panelColumns, tiltDeg, hasSensorPack, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cobalt_eco: {
            pedestal: '#DCE4EC',
            frame: '#B8C4D0',
            darkMetal: '#3A414A',
            gear: '#D4A24C',
            concrete: '#6F7782',
            cellTint: '#143366',
            cellLine: '#7FB6FF',
            glow: '#3FB950'
        },
        desert_sand: {
            pedestal: '#D6C29F',
            frame: '#C4CCD4',
            darkMetal: '#3F444C',
            gear: '#D4A24C',
            concrete: '#8A8172',
            cellTint: '#102A54',
            cellLine: '#88C4FF',
            glow: '#FF9E2C'
        },
        industrial_slate: {
            pedestal: '#4A5260',
            frame: '#AEB8C4',
            darkMetal: '#2B3038',
            gear: '#C8A054',
            concrete: '#5A616C',
            cellTint: '#0E2448',
            cellLine: '#66B2FF',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_eco;
    const glowHex = resolveHex(accentColor, pal.glow);

    const modW = 0.74 * S;
    const modD = 0.66 * S;
    const modGap = 0.045 * S;
    const arrayW = panelColumns * modW + (panelColumns - 1) * modGap;
    const arrayD = 2 * modD + modGap;

    const L = strictLayout({
        S,
        panelColumns,
        tiltDeg,
        tiltRad: THREE.MathUtils.degToRad(tiltDeg),
        baseW: 1.38 * S,
        baseH: 0.18 * S,
        baseD: 1.18 * S,
        colH: 0.78 * S,
        rColBot: 0.21 * S,
        rColTop: 0.16 * S,
        slewY: 0.96 * S,
        rSlew: 0.23 * S,
        trunnionLift: 0.36 * S,
        yokeHalfX: 0.23 * S,
        rTorque: 0.056 * S,
        modW,
        modD,
        modH: 0.062 * S,
        modGap,
        arrayW,
        arrayD,
        portY: 0.42 * S,
        rConduit: 0.032 * S,
        rAnemo: 0.085 * S
    });

    const matConcrete = makeMat('mat_solar_base', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03
    });
    const matPedestal = makeMat('mat_solar_pedestal', 'primary_surface', {
        color: pal.pedestal, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.64, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_solar_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_solar_dark', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matGear = makeMat('mat_solar_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_solar_chrome', 'metal_hardware', {
        color: '#E4ECF4', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_solar_rubber', 'secondary_trim', {
        color: '#232830', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matPvGlass = makeMat('mat_solar_cell_base', 'glass_clear', {
        color: pal.cellTint, roughness: 0.10, metalness: 0.38, clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matAnemo = makeMat('mat_solar_anemo', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matBeacon = makeMat('mat_solar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPvDecal = makeCanvasDecal('mat_solar_pv_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.cellTint;
        ctx.fillRect(0, 0, w, h);
        const cols = 4;
        const rows = 4;
        const cw = w / cols;
        const ch = h / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x0 = c * cw + 5;
                const y0 = r * ch + 5;
                const bw = cw - 10;
                const bh = ch - 10;
                const grad = ctx.createLinearGradient(x0, y0, x0 + bw, y0 + bh);
                grad.addColorStop(0, '#1B4A8E');
                grad.addColorStop(0.5, pal.cellTint);
                grad.addColorStop(1, '#0C1E40');
                ctx.fillStyle = grad;
                ctx.fillRect(x0, y0, bw, bh);
                ctx.strokeStyle = 'rgba(180, 220, 255, 0.24)';
                ctx.lineWidth = 1.5;
                for (let f = 1; f < 6; f++) {
                    const fy = y0 + (bh * f) / 6;
                    ctx.beginPath();
                    ctx.moveTo(x0, fy);
                    ctx.lineTo(x0 + bw, fy);
                    ctx.stroke();
                }
                ctx.strokeStyle = pal.cellLine;
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.moveTo(x0 + bw * 0.32, y0);
                ctx.lineTo(x0 + bw * 0.32, y0 + bh);
                ctx.moveTo(x0 + bw * 0.68, y0);
                ctx.lineTo(x0 + bw * 0.68, y0 + bh);
                ctx.stroke();
                ctx.fillStyle = '#DCE8F5';
                const chm = 7;
                for (const [cx, cy] of [[x0, y0], [x0 + bw, y0], [x0, y0 + bh], [x0 + bw, y0 + bh]]) {
                    ctx.beginPath();
                    ctx.arc(cx, cy, chm, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }
        ctx.strokeStyle = '#C8D8E8';
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, w - 4, h - 4);
    }, { width: 512, height: 512, transparent: false, roughness: 0.14, metalness: 0.28 });

    const matInverterLcd = makeCanvasDecal('mat_solar_inverter_lcd', (ctx, w, h) => {
        ctx.fillStyle = '#0D141C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('PV GRID OK', 24, 56, w - 48);
        ctx.fillStyle = '#E6F4FF';
        ctx.font = 'bold 48px monospace';
        ctx.fillText('18.4 kW', 24, 118, w - 48);
        ctx.fillStyle = '#8FA4B8';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('EFF 98.4%  SYNC', 24, 158, w - 48);
        for (let i = 0; i < 6; i++) {
            const bh = 22 + ((i * 13) % 44);
            ctx.fillStyle = i < 5 ? glowHex : '#FF9E2C';
            ctx.fillRect(26 + i * 34, h - 24 - bh, 22, bh);
        }
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_solar_gauge', (ctx, w, h) => {
        ctx.fillStyle = '#141A22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#3FB950';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.75, Math.PI * 1.85);
        ctx.stroke();
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.74, h * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#E4ECF4';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matHazard = makeCanvasDecal('mat_solar_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1B1E24';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#1B1E24';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('CAUTION DC', 22, 54, w - 44);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HIGH VOLTAGE', 20, 96, w - 40);
    }, { width: 256, height: 128, transparent: false, roughness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_eco;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_solar_base) matByName.mat_solar_base.color.set(p.concrete);
        if (matByName.mat_solar_pedestal) matByName.mat_solar_pedestal.color.set(p.pedestal);
        if (matByName.mat_solar_frame) matByName.mat_solar_frame.color.set(p.frame);
        if (matByName.mat_solar_dark) matByName.mat_solar_dark.color.set(p.darkMetal);
        if (matByName.mat_solar_gear) matByName.mat_solar_gear.color.set(p.gear);
        if (matByName.mat_solar_anemo) matByName.mat_solar_anemo.color.set(p.gear);
        if (matByName.mat_solar_cell_base) matByName.mat_solar_cell_base.color.set(p.cellTint);
        if (matByName.mat_solar_beacon) {
            matByName.mat_solar_beacon.color.set(g);
            setDayEmissive(matByName.mat_solar_beacon, g, 0.30);
            setNightEmissive(matByName.mat_solar_beacon, g, 1.55);
        }
        if (matByName.mat_solar_inverter_lcd) {
            setDayEmissive(matByName.mat_solar_inverter_lcd, g, 0.25);
            setNightEmissive(matByName.mat_solar_inverter_lcd, g, 1.25);
        }
        if (matByName.mat_solar_gauge) {
            setDayEmissive(matByName.mat_solar_gauge, g, 0.20);
            setNightEmissive(matByName.mat_solar_gauge, g, 1.15);
        }
    });

    // 1. Foundation Plinth & Anchor Hardware
    const baseGroup = makeGroup('solar_foundation_group');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh('solar_concrete_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5)), matConcrete));
    plinth.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(plinth);

    const plinthCap = makeMesh('solar_plinth_cap', makeRoundedBox(L.baseW * 0.86, 0.04 * S, L.baseD * 0.84, 0.014 * S, 2, 2.5), matDarkMetal);
    plinthCap.position.set(0, L.baseH + 0.012 * S, 0);
    baseGroup.add(plinthCap);

    const anchorPlateGeo = makeRoundedBox(0.16 * S, 0.028 * S, 0.16 * S, 0.008 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.036 * S], [0.016 * S, 0.044 * S], [0, 0.044 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const plate = makeMesh(`solar_anchor_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorPlateGeo, matDarkMetal);
            plate.position.set(sx * L.baseW * 0.41, L.baseH + 0.012 * S, sz * L.baseD * 0.39);
            const bolt = makeMesh(`solar_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matGear);
            bolt.position.set(sx * L.baseW * 0.41, L.baseH + 0.022 * S, sz * L.baseD * 0.39);
            baseGroup.add(plate, bolt);
        }
    }
    anchorPlateGeo.dispose();
    boltGeo.dispose();

    // 2. Central Pedestal Column, Gussets & Flanged Conduit Ports
    const pedestalGroup = makeGroup('solar_pedestal_group');
    animGroup.add(pedestalGroup);

    const colGeo = makeLatheProfile([
        [0, 0],
        [L.rColBot * 1.28, 0],
        [L.rColBot * 1.28, 0.06 * S],
        [L.rColBot, 0.10 * S],
        [L.rColTop, L.colH - 0.08 * S],
        [L.rColTop * 1.18, L.colH - 0.04 * S],
        [L.rColTop * 1.18, L.colH],
        [0, L.colH]
    ], 16);
    const pedestalCol = markNamedPart(makeMesh('solar_pedestal_column', colGeo, matPedestal));
    pedestalCol.position.set(0, L.baseH - 0.01 * S, 0);
    pedestalGroup.add(pedestalCol);
    colGeo.dispose();

    const gussetGeo = makeBeveledExtrude([
        [0, 0],
        [0.20 * S, 0],
        [0.04 * S, 0.28 * S],
        [0, 0.28 * S]
    ], 0.034 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    for (let g = 0; g < 4; g++) {
        const ang = (g * Math.PI) * 0.5 + Math.PI * 0.25;
        const gusset = makeMesh(`solar_pedestal_gusset_${g + 1}`, gussetGeo, matDarkMetal);
        gusset.position.set(Math.cos(ang) * (L.rColBot * 0.72), L.baseH + 0.015 * S, Math.sin(ang) * (L.rColBot * 0.72));
        gusset.rotation.y = -ang;
        pedestalGroup.add(gusset);
    }
    gussetGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.055 * S, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.032 * S],
        [0.075 * S, 0.032 * S],
        [0.075 * S, 0.24 * S],
        [0.055 * S, 0.24 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`solar_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matDarkMetal));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rColBot * 0.85 + 0.24 * S), L.portY, 0);
        pedestalGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 3. Rear Pedestal Grid-Tie Inverter Cabinet (strictly below slew ring height)
    const inverterCab = markNamedPart(makeMesh('solar_inverter_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.48 * S, 0.24 * S, 0.025 * S, 2, 2.5)), matPedestal));
    inverterCab.position.set(0, L.baseH + 0.30 * S, -0.30 * S);
    pedestalGroup.add(inverterCab);

    const invFinGeo = makeRoundedBox(0.38 * S, 0.022 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`solar_inverter_fin_${f + 1}`, invFinGeo, matDarkMetal);
        fin.position.set(0, L.baseH + 0.14 * S + f * 0.09 * S, -0.43 * S);
        pedestalGroup.add(fin);
    }
    invFinGeo.dispose();

    mountSurfaceDecal('solar_inverter_screen', inverterCab, matInverterLcd, [0.20 * S, 0.18 * S], {
        face: '-z', offsetUV: [-0.08 * S, 0.06 * S], surfaceOffset: 0.005 * S, parent: pedestalGroup
    });
    mountSurfaceDecal('solar_inverter_hazard', inverterCab, matHazard, [0.16 * S, 0.08 * S], {
        face: '-z', offsetUV: [0.11 * S, -0.14 * S], surfaceOffset: 0.005 * S, parent: pedestalGroup
    });

    const dialBaseGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.028 * S], [0.064 * S, 0.036 * S], [0, 0.036 * S]], 16);
    const dialBezel = makeMesh('solar_voltage_dial_bezel', dialBaseGeo, matGear);
    dialBezel.rotation.x = -Math.PI * 0.5;
    dialBezel.position.set(0.11 * S, L.baseH + 0.38 * S, -0.415 * S);
    pedestalGroup.add(dialBezel);
    dialBaseGeo.dispose();

    mountSurfaceDecal('solar_voltage_dial_face', dialBezel, matGauge, [0.11 * S, 0.11 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: pedestalGroup
    });

    // Optional Lower LiFePO4 Battery Module on Front-Right Plinth (strictly below slew ring)
    if (hasSensorPack) {
        const battPack = markNamedPart(makeMesh('solar_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.30 * S, 0.24 * S, 0.022 * S, 2, 2.5)), matDarkMetal));
        battPack.position.set(0.34 * S, L.baseH + 0.16 * S, 0.30 * S);
        pedestalGroup.add(battPack);

        const battLed = makeMesh('solar_battery_led', makeRoundedBox(0.22 * S, 0.026 * S, 0.018 * S, 0.006 * S, 1, 2.4), matBeacon, false);
        battLed.position.set(0.34 * S, L.baseH + 0.24 * S, 0.422 * S);
        pedestalGroup.add(battLed);

        const battCable = makeMesh('solar_battery_conduit', makeTaperedTube([
            [0.34 * S, L.baseH + 0.24 * S, 0.20 * S],
            [0.24 * S, L.baseH + 0.26 * S, 0.12 * S],
            [0.14 * S, L.baseH + 0.30 * S, 0.04 * S]
        ], L.rConduit * 0.72, 12, 8), matRubber);
        pedestalGroup.add(battCable);
    }

    // 4. Slew-Ring Azimuth Tracker Pivot (turret_yaw_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'azimuth_tracker', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-180, 180] },
        idleMotion: { spinRpm: 1.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.84, 0.45), 0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('solar_slew_ring_gear', slewGearGeo, matGear));
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const slewCollarGeo = makeLatheProfile([
        [0, -0.05 * S],
        [L.rSlew * 0.80, -0.05 * S],
        [L.rSlew * 0.80, 0.075 * S],
        [L.rSlew * 0.68, 0.11 * S],
        [0, 0.11 * S]
    ], 16);
    const slewCollar = makeMesh('solar_slew_collar', slewCollarGeo, matDarkMetal);
    turretYawPivot.add(slewCollar);
    slewCollarGeo.dispose();

    const yokeBase = makeMesh('solar_yoke_base', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.08 * S, 0.38 * S, 0.02 * S, 2, 2.5)), matPedestal);
    yokeBase.position.set(0, 0.11 * S, 0);
    turretYawPivot.add(yokeBase);

    const yokeArmGeo = makeRoundedBox(0.08 * S, L.trunnionLift - 0.06 * S, 0.18 * S, 0.018 * S, 2, 2.5);
    const pinCapGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.035 * S], [0.034 * S, 0.048 * S], [0, 0.048 * S]], 12);
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`solar_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matPedestal);
        arm.position.set(sgn * L.yokeHalfX, 0.10 * S + (L.trunnionLift - 0.06 * S) * 0.5, 0);
        const cap = makeMesh(`solar_trunnion_pin_${sgn > 0 ? 'l' : 'r'}`, pinCapGeo, matChrome);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfX + 0.032 * S), L.trunnionLift, 0);
        turretYawPivot.add(arm, cap);
    }
    yokeArmGeo.dispose();
    pinCapGeo.dispose();

    const motorHousing = makeMesh('solar_azimuth_drive_motor', makeRoundedBox(0.18 * S, 0.14 * S, 0.24 * S, 0.02 * S, 2, 2.5), matDarkMetal);
    motorHousing.position.set(-0.24 * S, 0.01 * S, -0.14 * S);
    turretYawPivot.add(motorHousing);

    const clevisBot = makeMesh('solar_piston_clevis_bot', makeRoundedBox(0.11 * S, 0.09 * S, 0.12 * S, 0.014 * S, 1, 2.5), matDarkMetal);
    clevisBot.position.set(0, 0.08 * S, 0.24 * S);
    turretYawPivot.add(clevisBot);

    // 5. Elevation Pitch Pivot (panel_pitch_pivot) & Offset Sink
    const panelPitchPivot = markNamedPart(mountPivotAtLocal('panel_pitch_pivot', turretYawPivot, [0, L.trunnionLift, 0], {
        role: 'elevation_tracker', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 12] }
    }));
    const panelTiltOffset = makeOffsetGroup(panelPitchPivot, 'panel_tilt_offset', { rot: [-L.tiltRad, 0, 0] });

    // Central Torque Tube & Rear Space-Frame Truss
    const torqueGeo = makeLatheProfile([
        [0, -L.arrayW * 0.46],
        [L.rTorque, -L.arrayW * 0.46],
        [L.rTorque, L.arrayW * 0.46],
        [0, L.arrayW * 0.46]
    ], 12);
    torqueGeo.rotateZ(Math.PI * 0.5);
    const torqueTube = markNamedPart(makeMesh('solar_torque_tube', torqueGeo, matDarkMetal));
    panelTiltOffset.add(torqueTube);
    torqueGeo.dispose();

    const saddleClamp = makeMesh('solar_trunnion_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.16 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matDarkMetal);
    panelTiltOffset.add(saddleClamp);

    const clevisTop = makeMesh('solar_piston_clevis_top', makeRoundedBox(0.10 * S, 0.08 * S, 0.10 * S, 0.014 * S, 1, 2.5), matDarkMetal);
    clevisTop.position.set(0, -0.06 * S, 0.42 * S);
    panelTiltOffset.add(clevisTop);

    // Longitudinal Purlin Rails & Transverse Ribs
    const purlinGeo = makeRoundedBox(L.arrayW * 0.96, 0.044 * S, 0.048 * S, 0.008 * S, 1, 2.5);
    for (const pz of [-L.arrayD * 0.34, L.arrayD * 0.34]) {
        const purlin = makeMesh(`solar_purlin_rail_${pz > 0 ? 'f' : 'b'}`, purlinGeo, matFrame);
        purlin.position.set(0, 0.055 * S, pz);
        panelTiltOffset.add(purlin);
    }
    purlinGeo.dispose();

    const ribGeo = makeRoundedBox(0.042 * S, 0.052 * S, L.arrayD * 0.92, 0.008 * S, 1, 2.5);
    for (let c = 0; c <= panelColumns; c++) {
        const rx = -L.arrayW * 0.5 + c * (L.modW + L.modGap) - (c === panelColumns ? L.modGap : 0);
        const clampedRx = clamp(rx, -L.arrayW * 0.46, L.arrayW * 0.46, 0);
        const rib = makeMesh(`solar_transverse_rib_${c + 1}`, ribGeo, matDarkMetal);
        rib.position.set(clampedRx, 0.042 * S, 0);
        panelTiltOffset.add(rib);
    }
    ribGeo.dispose();

    const combinerBox = markNamedPart(makeMesh('solar_dc_combiner_box', makeRoundedBox(0.28 * S, 0.10 * S, 0.18 * S, 0.016 * S, 2, 2.5), matPedestal));
    combinerBox.position.set(0.22 * S, -0.055 * S, -0.14 * S);
    panelTiltOffset.add(combinerBox);

    const dcCable = makeMesh('solar_dc_flex_cable', makeTaperedTube([
        [0.22 * S, -0.08 * S, -0.14 * S],
        [0.14 * S, -0.16 * S, -0.12 * S],
        [0.06 * S, -0.06 * S, -0.04 * S]
    ], L.rConduit * 0.65, 12, 8), matRubber);
    panelTiltOffset.add(dcCable);

    // 6. Coupled Hydraulic Elevation Actuator (look_at_pair)
    buildTelescopingPiston(
        'elev_piston',
        turretYawPivot,
        [0, 0.08 * S, 0.26 * S],
        panelTiltOffset,
        [0, -0.07 * S, 0.42 * S],
        [0.036 * S, 0.020 * S],
        { cylinder: matDarkMetal, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 0.68 }
    );

    // 7. Modular Framed Photovoltaic Panels (panelColumns x 2 rows)
    const panelWingGroup = makeGroup('solar_pv_wings');
    panelTiltOffset.add(panelWingGroup);

    const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.modW, L.modH, L.modD, 0.038 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }));
    const cellSlabGeo = makeRoundedBox(L.modW - 0.088 * S, 0.014 * S, L.modD - 0.088 * S, 0.003 * S, 1, 2.4);

    for (let r = 0; r < 2; r++) {
        const mz = (r === 0 ? -1 : 1) * (L.modD * 0.5 + L.modGap * 0.5);
        for (let c = 0; c < panelColumns; c++) {
            const mx = -L.arrayW * 0.5 + L.modW * 0.5 + c * (L.modW + L.modGap);
            const modFrame = makeMesh(`solar_pv_frame_r${r + 1}_c${c + 1}`, frameGeo, matFrame);
            modFrame.position.set(mx, 0.095 * S, mz);
            panelWingGroup.add(modFrame);

            const cellSlab = makeMesh(`solar_pv_glass_r${r + 1}_c${c + 1}`, cellSlabGeo, matPvGlass);
            cellSlab.position.set(mx, 0.112 * S, mz);
            panelWingGroup.add(cellSlab);

            mountSurfaceDecal(`solar_pv_cells_r${r + 1}_c${c + 1}`, cellSlab, matPvDecal, [L.modW - 0.10 * S, L.modD - 0.10 * S], {
                face: '+y', surfaceOffset: 0.004 * S, parent: panelWingGroup
            });
        }
    }
    frameGeo.dispose();
    cellSlabGeo.dispose();

    // 8. Optional Co-Rotating Irradiance Sensor, Spinning Anemometer & Status Beacon
    if (hasSensorPack) {
        const mastBaseX = L.arrayW * 0.5 - 0.12 * S;
        const mastBaseZ = -L.arrayD * 0.5 + 0.06 * S;
        const mastPole = makeStrutBetween(
            'solar_sensor_mast',
            [mastBaseX, 0.08 * S, mastBaseZ],
            [mastBaseX, 0.44 * S, mastBaseZ],
            0.018 * S,
            matFrame,
            { embed: 0.02 * S, parent: panelTiltOffset }
        );
        markNamedPart(mastPole);

        const sensorCross = makeMesh('solar_sensor_crossbar', makeRoundedBox(0.24 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.4), matDarkMetal);
        sensorCross.position.set(mastBaseX, 0.38 * S, mastBaseZ);
        panelTiltOffset.add(sensorCross);

        const pyranometer = makeMesh('solar_pyranometer_dome', new THREE.SphereGeometry(0.038 * S, 10, 8), matPvGlass);
        pyranometer.position.set(mastBaseX - 0.10 * S, 0.405 * S, mastBaseZ);
        panelTiltOffset.add(pyranometer);

        const beaconBase = makeMesh('solar_beacon_base', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.026 * S, 0.042 * S], [0, 0.042 * S]], 10), matDarkMetal);
        beaconBase.position.set(mastBaseX, 0.43 * S, mastBaseZ);
        const beaconLens = makeMesh('solar_status_beacon', new THREE.SphereGeometry(0.034 * S, 10, 8), matBeacon, false);
        beaconLens.position.set(mastBaseX, 0.48 * S, mastBaseZ);
        panelTiltOffset.add(beaconBase, beaconLens);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', panelTiltOffset, [mastBaseX + 0.10 * S, 0.42 * S, mastBaseZ], {
            role: 'anemometer_rotor', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const anemoHub = makeMesh('solar_anemo_hub', makeLatheProfile([[0, -0.022 * S], [0.022 * S, -0.022 * S], [0.022 * S, 0.022 * S], [0, 0.022 * S]], 10), matDarkMetal);
        rotorPivot.add(anemoHub);

        const cupGeo = new THREE.SphereGeometry(0.026 * S, 10, 8, 0, Math.PI);
        for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3;
            const armEnd = [Math.cos(ang) * L.rAnemo, 0, Math.sin(ang) * L.rAnemo];
            makeStrutBetween(`solar_anemo_arm_${k + 1}`, [0, 0, 0], armEnd, 0.006 * S, matChrome, { embed: 0.008 * S, parent: rotorPivot });
            const cup = makeMesh(`solar_anemo_cup_${k + 1}`, cupGeo, matAnemo);
            cup.position.set(armEnd[0], armEnd[1], armEnd[2]);
            cup.rotation.y = -ang;
            rotorPivot.add(cup);
        }
        cupGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rColBot * 0.85 + 0.24 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [+(L.rColBot * 0.85 + 0.24 * S), L.portY, 0], [0, +Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_solar_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(pedestalGroup, { name: 'col_solar_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(panelWingGroup, { name: 'col_solar_pv_wings', type: 'box', parentNode: panelTiltOffset, layer: 'mechanism' });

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
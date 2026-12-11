// Asset: rocket_solar_wing | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Deployable aerospace solar array wing with 360-deg tracking slew ring, pitch yoke, modular PV panels & optional RCS pods.
export const meta = {
    id: 'rocket_solar_wing',
    name: 'Rocket Solar Wing',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'solar_tracking', 'pipe_ports'],
    sceneTags: ['rocket', 'solar', 'wing', 'space', 'satellite', 'array', 'machinery', 'aerospace'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'gold_foil', 'deep_space_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasAuxThrusters: { type: 'boolean', group: 'structure', default: true },
        wingTiltDeg: { type: 'number', group: 'proportion', default: 22, min: 0, max: 55, step: 5 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White 3-Panel',
            values: { colorway: 'orbital_white', accentColor: '', panelCount: 3, hasAuxThrusters: true, wingTiltDeg: 22, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Panel Probe',
            values: { colorway: 'deep_space_slate', accentColor: '', panelCount: 2, hasAuxThrusters: false, wingTiltDeg: 10, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Gold-Foil 4-Panel',
            values: { colorway: 'gold_foil', accentColor: '', panelCount: 4, hasAuxThrusters: true, wingTiltDeg: 30, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Orbit Telemetry',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', panelCount: 3, hasAuxThrusters: true, wingTiltDeg: 35, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Long-Span Array',
            values: { colorway: 'gold_foil', accentColor: '#FF9E2C', panelCount: 4, hasAuxThrusters: false, wingTiltDeg: 5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rocket_booster_stage', 'orbital_comms_dish', 'lunar_rover_chassis', 'eva_docking_airlock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'gold_foil', 'deep_space_slate'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelCount = clampInt(options.panelCount, 2, 4, 3);
    const hasAuxThrusters = options.hasAuxThrusters !== undefined ? Boolean(options.hasAuxThrusters) : true;
    const wingTiltDeg = clamp(options.wingTiltDeg, 0, 55, 22);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, panelCount, hasAuxThrusters, wingTiltDeg, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#E6ECF2',
            frame: '#B8C4D0',
            trim: '#D4A24C',
            dark: '#2B313B',
            cell: '#142654',
            glow: '#00E5FF'
        },
        gold_foil: {
            hull: '#D8DEE6',
            frame: '#9AA7B8',
            trim: '#E0A838',
            dark: '#262B34',
            cell: '#172A5E',
            glow: '#FF9E2C'
        },
        deep_space_slate: {
            hull: '#4B5564',
            frame: '#8F9CAA',
            trim: '#C89B42',
            dark: '#1E222A',
            cell: '#10224A',
            glow: '#38BDF8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        panelCount,
        hasAuxThrusters,
        wingTiltRad: (wingTiltDeg * Math.PI) / 180,
        baseW: 1.08 * S,
        baseH: 0.14 * S,
        baseD: 0.96 * S,
        housingW: 0.78 * S,
        housingH: 0.44 * S,
        housingD: 0.68 * S,
        slewY: 0.60 * S,
        rSlew: 0.30 * S,
        mastH: 0.66 * S,
        rMast: 0.145 * S,
        yokeLocalY: 0.72 * S,
        hubHalfW: 0.24 * S,
        rAxle: 0.115 * S,
        yokeArmSpan: 0.22 * S,
        panelW: 0.56 * S,
        panelH: 0.88 * S,
        panelD: 0.044 * S,
        panelGap: 0.055 * S,
        panelBorder: 0.036 * S,
        panelRecess: 0.014 * S,
        rPort: 0.11 * S,
        rNozzle: 0.068 * S,
        rBeacon: 0.042 * S
    });

    const matBasePad = makeMat('mat_rsw_base_pad', 'stone_mineral', {
        color: pal.dark,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber',
        weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_rsw_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.42,
        metalness: 0.10,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rsw_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88,
        weathering: roleProfile.weatheringPreset
    });
    const matGoldFoil = makeMat('mat_rsw_gold_foil', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'carbon_weave'
    });
    const matSlewGear = makeMat('mat_rsw_slew_gear', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matAxleDrum = makeMat('mat_rsw_axle_drum', 'metal_hardware', {
        color: pal.dark,
        roughness: 0.34,
        metalness: 0.50,
        hdrMetalness: 0.84,
        aoAxis: 'radial_x'
    });
    const matCellSubstrate = makeMat('mat_rsw_cell_substrate', 'secondary_trim', {
        color: pal.cell,
        roughness: 0.16,
        metalness: 0.36,
        hdrMetalness: 0.55
    });
    const matGlow = makeMat('mat_rsw_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSolarDecal = makeCanvasDecal('mat_rsw_solar_grid', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11224D';
        ctx2d.fillRect(0, 0, w, h);
        const cols = 4;
        const rows = 6;
        const pad = 16;
        const cellW = (w - pad * 2) / cols;
        const cellH = (h - pad * 2) / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = pad + c * cellW + 4;
                const cy = pad + r * cellH + 4;
                const cw = cellW - 8;
                const ch = cellH - 8;
                const grad = ctx2d.createLinearGradient(cx, cy, cx + cw, cy + ch);
                grad.addColorStop(0, '#1B3A7A');
                grad.addColorStop(0.5, '#13285C');
                grad.addColorStop(1, '#0F1F48');
                ctx2d.fillStyle = grad;
                ctx2d.fillRect(cx, cy, cw, ch);
                ctx2d.strokeStyle = 'rgba(184, 212, 245, 0.32)';
                ctx2d.lineWidth = 2;
                ctx2d.strokeRect(cx, cy, cw, ch);
                ctx2d.strokeStyle = 'rgba(218, 232, 250, 0.45)';
                ctx2d.lineWidth = 1.5;
                for (let f = 1; f <= 3; f++) {
                    const fy = cy + (ch * f) / 4;
                    ctx2d.beginPath();
                    ctx2d.moveTo(cx + 3, fy);
                    ctx2d.lineTo(cx + cw - 3, fy);
                    ctx2d.stroke();
                }
                ctx2d.fillStyle = '#D4A24C';
                ctx2d.fillRect(cx + cw * 0.46, cy + 2, cw * 0.08, ch - 4);
            }
        }
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
    }, { width: 512, height: 512, roughness: 0.14, metalness: 0.32, transparent: false });

    const matBackplaneDecal = makeCanvasDecal('mat_rsw_backplane', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A303A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#525C6C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#C99A3E';
        ctx2d.lineWidth = 4;
        for (let i = 1; i <= 4; i++) {
            const yy = (h * i) / 5;
            ctx2d.beginPath();
            ctx2d.moveTo(24, yy);
            ctx2d.lineTo(w - 24, yy);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(w * 0.45, 24, w * 0.10, h - 48);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PV-ARRAY // BACK', w * 0.5, h * 0.14, w - 64);
    }, { width: 256, height: 256, roughness: 0.54, metalness: 0.24, transparent: false });

    const matTelemetryDecal = makeCanvasDecal('mat_rsw_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#38BDF8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SOLAR WING-01', 26, 48, w - 52);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('OUTPUT 14.8 kW', 26, 86, w - 52);
        const barColors = ['#3FB950', '#3FB950', '#3FB950', '#00E5FF', '#FF9E2C'];
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = barColors[b];
            ctx2d.fillRect(26 + b * 40, 114, 30, 56);
        }
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('TRACKING: LOCK', 26, 206, w - 52);
    }, {
        width: 256,
        height: 256,
        roughness: 0.22,
        metalness: 0.08,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rsw_hull) matByName.mat_rsw_hull.color.set(p.hull);
        if (matByName.mat_rsw_frame) matByName.mat_rsw_frame.color.set(p.frame);
        if (matByName.mat_rsw_slew_gear) matByName.mat_rsw_slew_gear.color.set(p.frame);
        if (matByName.mat_rsw_gold_foil) matByName.mat_rsw_gold_foil.color.set(p.trim);
        if (matByName.mat_rsw_base_pad) matByName.mat_rsw_base_pad.color.set(p.dark);
        if (matByName.mat_rsw_axle_drum) matByName.mat_rsw_axle_drum.color.set(p.dark);
        if (matByName.mat_rsw_cell_substrate) matByName.mat_rsw_cell_substrate.color.set(p.cell);
        if (matByName.mat_rsw_beacon) {
            matByName.mat_rsw_beacon.color.set(g);
            setDayEmissive(matByName.mat_rsw_beacon, g, 0.30);
            setNightEmissive(matByName.mat_rsw_beacon, g, 1.55);
        }
        if (matByName.mat_rsw_telemetry) {
            setDayEmissive(matByName.mat_rsw_telemetry, g, 0.22);
            setNightEmissive(matByName.mat_rsw_telemetry, g, 1.15);
        }
    });

    // ---- 1. Rocket Hull Mounting Plinth & Base Housing ----
    const basePlinth = markNamedPart(makeMesh(
        'rsw_hull_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.45)),
        matBasePad
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const clampPadGeo = makeRoundedBox(0.16 * S, 0.045 * S, 0.16 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.038 * S, 0.022 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.baseW * 0.41);
            const bz = sz * (L.baseD * 0.40);
            const cPad = makeMesh(`rsw_clamp_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampPadGeo, matFrame);
            cPad.position.set(bx, L.baseH + 0.014 * S, bz);
            const bolt = makeMesh(`rsw_clamp_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matGoldFoil);
            bolt.position.set(bx, L.baseH + 0.032 * S, bz);
            animGroup.add(cPad, bolt);
        }
    }
    clampPadGeo.dispose();
    boltGeo.dispose();

    const baseHousing = markNamedPart(makeMesh(
        'rsw_power_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.04 * S, 2, 2.45, 0.92)),
        matHull
    ));
    baseHousing.position.set(0, L.baseH + L.housingH * 0.5 - 0.01 * S, 0);
    animGroup.add(baseHousing);

    const teleBezel = markNamedPart(makeMesh(
        'rsw_telemetry_bezel',
        makeRecessedPanel(0.36 * S, 0.26 * S, 0.05 * S, 0.028 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }),
        matBasePad
    ));
    teleBezel.position.set(0, L.baseH + L.housingH * 0.52, L.housingD * 0.5 + 0.006 * S);
    animGroup.add(teleBezel);

    const teleScreenPlate = makeMesh(
        'rsw_telemetry_screen_plate',
        makeRoundedBox(0.29 * S, 0.19 * S, 0.016 * S, 0.004 * S, 1, 2.5),
        matBasePad
    );
    teleScreenPlate.position.set(0, L.baseH + L.housingH * 0.52, L.housingD * 0.5 + 0.018 * S);
    animGroup.add(teleScreenPlate);
    mountSurfaceDecal('rsw_telemetry_screen', teleScreenPlate, matTelemetryDecal, [0.275 * S, 0.175 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const finGeo = makeRoundedBox(0.54 * S, 0.028 * S, 0.065 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rsw_rear_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.09 * S + f * 0.088 * S, -(L.housingD * 0.5 + 0.018 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const conduitGeo = makeTaperedTube(
        [
            [0.24 * S, L.baseH + 0.08 * S, -L.housingD * 0.44],
            [0.36 * S, L.baseH + 0.18 * S, -L.housingD * 0.48],
            [0.32 * S, L.baseH + 0.34 * S, -L.housingD * 0.34]
        ],
        [0.026 * S, 0.024 * S, 0.024 * S],
        10,
        8
    );
    const rearConduit = makeMesh('rsw_rear_umbilical_conduit', conduitGeo, matGoldFoil);
    animGroup.add(rearConduit);

    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rPort * 1.18, 0], [L.rPort * 1.18, 0.036 * S],
        [L.rPort * 0.88, 0.036 * S], [L.rPort * 0.88, 0.14 * S],
        [L.rPort * 1.05, 0.14 * S], [L.rPort * 1.05, 0.175 * S], [0, 0.175 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`rsw_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.housingW * 0.46), L.baseH + L.housingH * 0.46, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. Rotary Solar-Tracking Slew Ring & Mast (`turret_yaw_pivot`, Y-axis) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rSlew, L.rSlew * 0.84, 0.46),
        0.095 * S,
        0.012 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('rsw_slew_ring_gear', slewGearGeo, matSlewGear));
    slewGear.position.set(0, 0.02 * S, 0);
    turretYawPivot.add(slewGear);

    const mastGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rMast * 1.24, -0.02 * S],
        [L.rMast * 1.24, 0.10 * S],
        [L.rMast * 1.04, 0.16 * S],
        [L.rMast * 0.92, L.mastH * 0.72],
        [L.rMast * 1.12, L.mastH * 0.88],
        [L.rMast * 1.12, L.mastH],
        [0, L.mastH]
    ], 16);
    const mastMesh = markNamedPart(makeMesh('rsw_tracking_mast', mastGeo, matHull));
    mastMesh.position.set(0, 0.04 * S, 0);
    turretYawPivot.add(mastMesh);

    const foilCollarGeo = makeLatheProfile([
        [0, 0], [L.rMast * 1.16, 0], [L.rMast * 1.16, 0.065 * S], [0, 0.065 * S]
    ], 16);
    for (const cy of [0.22 * S, 0.46 * S]) {
        const collar = makeMesh(`rsw_mast_foil_collar_${cy > 0.35 * S ? 'top' : 'bot'}`, foilCollarGeo, matGoldFoil);
        collar.position.set(0, cy, 0);
        turretYawPivot.add(collar);
    }
    foilCollarGeo.dispose();

    const gussetGeo = makeRoundedBox(0.055 * S, 0.34 * S, 0.14 * S, 0.012 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const gusset = makeMesh(`rsw_mast_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matFrame);
        gusset.position.set(sx * (L.rMast * 1.02), 0.24 * S, 0);
        gusset.rotation.z = sx * 0.16;
        turretYawPivot.add(gusset);
    }
    gussetGeo.dispose();

    const yokeCheekGeo = makeRoundedBox(0.068 * S, 0.26 * S, 0.22 * S, 0.016 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`rsw_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, yokeCheekGeo, matFrame);
        cheek.position.set(sx * (L.hubHalfW - 0.04 * S), L.yokeLocalY - 0.05 * S, 0);
        turretYawPivot.add(cheek);
        makeStrutBetween(
            `rsw_yoke_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.rMast * 0.78), L.mastH - 0.06 * S, 0],
            [sx * (L.hubHalfW - 0.04 * S), L.yokeLocalY - 0.12 * S, 0],
            0.032 * S,
            matFrame,
            { embed: 0.025 * S, parent: turretYawPivot }
        );
    }
    yokeCheekGeo.dispose();

    const sensorBase = makeMesh(
        'rsw_sun_sensor_base',
        makeLatheProfile([[0, 0], [0.075 * S, 0], [0.065 * S, 0.055 * S], [0, 0.055 * S]], 12),
        matBasePad
    );
    sensorBase.position.set(0, L.yokeLocalY + 0.105 * S, 0);
    const sensorBeacon = markNamedPart(makeMesh(
        'rsw_sun_sensor_beacon',
        new THREE.SphereGeometry(L.rBeacon, 12, 10),
        matGlow,
        false
    ));
    sensorBeacon.position.set(0, L.yokeLocalY + 0.168 * S, 0);
    turretYawPivot.add(sensorBase, sensorBeacon);

    // ---- 3. Pitch Sun-Tracking Drive Axle (`rotor_pivot`, X-axis) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, L.yokeLocalY, 0], {
        role: 'solar_pitch_drive',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-75, 75] }
    }));

    const wingPitchOffset = makeOffsetGroup(rotorPivot, 'rsw_wing_pitch_offset', { rot: [L.wingTiltRad, 0, 0] });

    const axleDrumGeo = makeLatheProfile([
        [0, -L.hubHalfW - 0.02 * S],
        [L.rAxle * 0.86, -L.hubHalfW - 0.02 * S],
        [L.rAxle * 0.86, -L.hubHalfW + 0.04 * S],
        [L.rAxle * 1.08, -L.hubHalfW + 0.06 * S],
        [L.rAxle * 1.08, L.hubHalfW - 0.06 * S],
        [L.rAxle * 0.86, L.hubHalfW - 0.04 * S],
        [L.rAxle * 0.86, L.hubHalfW + 0.02 * S],
        [0, L.hubHalfW + 0.02 * S]
    ], 16);
    axleDrumGeo.rotateZ(-Math.PI * 0.5);
    const axleDrum = markNamedPart(makeMesh('rsw_pitch_drive_drum', axleDrumGeo, matAxleDrum));
    wingPitchOffset.add(axleDrum);

    const driveRingGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rAxle * 1.18, -0.028 * S], [L.rAxle * 1.18, 0.028 * S], [0, 0.028 * S]
    ], 16);
    driveRingGeo.rotateZ(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`rsw_drive_collar_${sx > 0 ? 'l' : 'r'}`, driveRingGeo, matGoldFoil);
        ring.position.set(sx * (L.hubHalfW * 0.55), 0, 0);
        wingPitchOffset.add(ring);
    }
    driveRingGeo.dispose();

    // ---- 4. Twin Articulated Rocket Solar Wing Arrays ----
    const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.panelW, L.panelH, L.panelD, L.panelBorder, L.panelRecess, 0.008 * S, { upAxis: '+z' }
    ));
    const cellPlateGeo = makeRoundedBox(
        L.panelW - L.panelBorder * 2.05,
        L.panelH - L.panelBorder * 2.05,
        0.012 * S,
        0.004 * S,
        1,
        2.5
    );
    const hingeKnuckleGeo = makeRoundedBox(0.072 * S, 0.088 * S, 0.056 * S, 0.014 * S, 1, 2.5);
    const tipBumperGeo = makeRoundedBox(0.052 * S, L.panelH * 0.86, L.panelD * 1.18, 0.014 * S, 1, 2.45);
    const strobeGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);

    const rcsPodGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.14 * S, 0.024 * S, 2, 2.45);
    const rcsNozzleGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzle * 0.45, 0],
        [L.rNozzle * 0.56, -0.03 * S],
        [L.rNozzle, -0.125 * S],
        [L.rNozzle * 0.84, -0.125 * S],
        [L.rNozzle * 0.38, -0.03 * S],
        [0, -0.02 * S]
    ], 12);
    const radFinGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.024 * S, 0.006 * S, 1, 2.5);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, wingPitchOffset, [sgn * L.hubHalfW, 0, 0], {
            role: 'wing_fold',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-75, 15] : [-15, 75] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, `rsw_wing_${tag}_offset`, { rot: [0, 0, 0] });

        const firstPanelInnerX = sgn * L.yokeArmSpan;
        makeStrutBetween(
            `rsw_wing_truss_top_${tag}`,
            [-sgn * 0.02 * S, 0.04 * S, 0],
            [firstPanelInnerX + sgn * 0.02 * S, L.panelH * 0.34, 0],
            0.024 * S,
            matFrame,
            { embed: 0.02 * S, parent: wingOffset }
        );
        makeStrutBetween(
            `rsw_wing_truss_bot_${tag}`,
            [-sgn * 0.02 * S, -0.04 * S, 0],
            [firstPanelInnerX + sgn * 0.02 * S, -L.panelH * 0.34, 0],
            0.024 * S,
            matFrame,
            { embed: 0.02 * S, parent: wingOffset }
        );
        makeStrutBetween(
            `rsw_wing_truss_mid_${tag}`,
            [-sgn * 0.02 * S, 0, 0],
            [firstPanelInnerX + sgn * 0.02 * S, 0, 0],
            0.030 * S,
            matGoldFoil,
            { embed: 0.02 * S, parent: wingOffset }
        );

        let outerEdgeX = firstPanelInnerX;
        for (let i = 0; i < L.panelCount; i++) {
            const pCenterX = firstPanelInnerX + sgn * (L.panelW * 0.5 + i * (L.panelW + L.panelGap));
            outerEdgeX = pCenterX + sgn * (L.panelW * 0.5);

            const panelFrame = markNamedPart(makeMesh(`rsw_solar_frame_${tag}_${i + 1}`, frameGeo, matFrame));
            panelFrame.position.set(pCenterX, 0, 0);
            wingOffset.add(panelFrame);

            const cellPlate = makeMesh(`rsw_solar_cells_${tag}_${i + 1}`, cellPlateGeo, matCellSubstrate);
            cellPlate.position.set(pCenterX, 0, L.panelD * 0.5 - L.panelRecess + 0.004 * S);
            wingOffset.add(cellPlate);

            mountSurfaceDecal(`rsw_solar_grid_decal_${tag}_${i + 1}`, cellPlate, matSolarDecal, [
                (L.panelW - L.panelBorder * 2.15),
                (L.panelH - L.panelBorder * 2.15)
            ], {
                face: '+z',
                surfaceOffset: 0.0045 * S,
                parent: wingOffset
            });

            mountSurfaceDecal(`rsw_backplane_decal_${tag}_${i + 1}`, panelFrame, matBackplaneDecal, [
                (L.panelW - L.panelBorder * 2.15),
                (L.panelH - L.panelBorder * 2.15)
            ], {
                face: '-z',
                surfaceOffset: 0.0045 * S,
                parent: wingOffset
            });

            if (i < L.panelCount - 1) {
                const hingeX = pCenterX + sgn * (L.panelW * 0.5 + L.panelGap * 0.5);
                for (const hy of [-L.panelH * 0.30, L.panelH * 0.30]) {
                    const knuckle = makeMesh(`rsw_hinge_${tag}_${i + 1}_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matGoldFoil);
                    knuckle.position.set(hingeX, hy, 0);
                    wingOffset.add(knuckle);
                }
            }
        }

        const tipBumper = markNamedPart(makeMesh(`rsw_wingtip_bumper_${tag}`, tipBumperGeo, matHull));
        tipBumper.position.set(outerEdgeX + sgn * 0.022 * S, 0, 0);
        wingOffset.add(tipBumper);

        const tipStrobe = makeMesh(`rsw_wingtip_strobe_${tag}`, strobeGeo, matGlow, false);
        tipStrobe.position.set(outerEdgeX + sgn * 0.052 * S, L.panelH * 0.34, 0);
        wingOffset.add(tipStrobe);

        if (L.hasAuxThrusters) {
            const podX = sgn * (L.yokeArmSpan * 0.48);
            const rcsPod = markNamedPart(makeMesh(`rsw_rcs_pod_${tag}`, rcsPodGeo, matHull));
            rcsPod.position.set(podX, -0.14 * S, -0.02 * S);
            wingOffset.add(rcsPod);

            const rcsNozzle = makeMesh(`rsw_rcs_nozzle_${tag}`, rcsNozzleGeo, matBasePad);
            rcsNozzle.position.set(podX, -0.20 * S, -0.02 * S);
            wingOffset.add(rcsNozzle);

            addSocket(`thruster_fx_${sgn > 0 ? '1' : '2'}`, wingOffset, [podX, -0.33 * S, -0.02 * S], [Math.PI * 0.5, 0, 0], {
                accepts: ['vfx_thruster']
            });
        }

        addAutoCollider(wingOffset, { name: `col_solar_wing_${tag}`, type: 'box', parentNode: wingOffset, layer: 'mechanism' });
    }

    if (L.hasAuxThrusters) {
        for (const sx of [-1, 1]) {
            const radFin = makeMesh(`rsw_mast_radiator_${sx > 0 ? 'l' : 'r'}`, radFinGeo, matGoldFoil);
            radFin.position.set(sx * (L.rMast * 1.12), 0.42 * S, -0.10 * S);
            radFin.rotation.y = -sx * 0.38;
            turretYawPivot.add(radFin);
        }
    }

    frameGeo.dispose();
    cellPlateGeo.dispose();
    hingeKnuckleGeo.dispose();
    tipBumperGeo.dispose();
    strobeGeo.dispose();
    rcsPodGeo.dispose();
    rcsNozzleGeo.dispose();
    radFinGeo.dispose();

    // ---- 5. Standard Sockets & Base Collider ----
    addSocket('port_a', animGroup, [-(L.housingW * 0.46 + 0.175 * S), L.baseH + L.housingH * 0.46, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [L.housingW * 0.46 + 0.175 * S, L.baseH + L.housingH * 0.46, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider([basePlinth, baseHousing, mastMesh], { name: 'col_solar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
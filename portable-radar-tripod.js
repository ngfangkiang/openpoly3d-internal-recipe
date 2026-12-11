// Asset: portable_radar_tripod | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Portable tactical field radar with telescoping tripod, battery pack, rotary azimuth turret, pitched parabolic dish & telemetry console.

export const meta = {
    id: 'portable_radar_tripod',
    name: 'Portable Radar Tripod',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_scanner'],
    sceneTags: ['radar', 'tripod', 'military', 'tactical', 'scanner', 'comms', 'portable', 'recon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'desert_tan', 'arctic_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.54, step: 0.02 },
        hasSideConsole: { type: 'boolean', group: 'structure', default: true },
        hasWeatherShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Tactical Recon',
            values: { colorway: 'olive_tactical', accentColor: '', dishRadius: 0.44, hasSideConsole: true, hasWeatherShroud: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Dish',
            values: { colorway: 'desert_tan', accentColor: '', dishRadius: 0.34, hasSideConsole: false, hasWeatherShroud: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Long-Range Arctic Array',
            values: { colorway: 'arctic_recon', accentColor: '', dishRadius: 0.54, hasSideConsole: true, hasWeatherShroud: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Sweep',
            values: { colorway: 'olive_tactical', accentColor: '#00E5FF', dishRadius: 0.46, hasSideConsole: true, hasWeatherShroud: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Relay Unit',
            values: { colorway: 'desert_tan', accentColor: '#FF9E2C', dishRadius: 0.42, hasSideConsole: false, hasWeatherShroud: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['field_comms_generator', 'tactical_drone_pad', 'mobile_command_crate', 'perimeter_sensor_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'desert_tan', 'arctic_recon'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadiusRaw = clamp(options.dishRadius, 0.34, 0.54, 0.44);
    const hasSideConsole = options.hasSideConsole !== undefined ? Boolean(options.hasSideConsole) : true;
    const hasWeatherShroud = options.hasWeatherShroud !== undefined ? Boolean(options.hasWeatherShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius: dishRadiusRaw, hasSideConsole, hasWeatherShroud, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_tactical: { primary: '#4D5D43', dish: '#647359', dark: '#343A42', bright: '#B8C4D0', rubber: '#252930', glow: '#00E5FF' },
        desert_tan: { primary: '#B89B72', dish: '#D2BC96', dark: '#3E3A36', bright: '#C8BFB0', rubber: '#2A2724', glow: '#FF9E2C' },
        arctic_recon: { primary: '#CBD4DC', dish: '#E4ECF2', dark: '#3A4450', bright: '#A8B8C8', rubber: '#242A32', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rDish: dishRadiusRaw * S,
        dishDepth: dishRadiusRaw * 0.34 * S,
        feedZ: dishRadiusRaw * 0.84 * S,
        hubY: 0.92 * S,
        spreaderY: 0.40 * S,
        slewY: 1.08 * S,
        pitchY: 1.62 * S,
        pitchLocalY: 0.54 * S,
        rHub: 0.14 * S,
        rSpreader: 0.085 * S,
        rSlew: 0.175 * S,
        rFootSpread: 0.68 * S,
        footPadH: 0.046 * S,
        yokeHalfW: 0.21 * S,
        battY: 0.54 * S,
        battW: 0.30 * S,
        battH: 0.21 * S,
        battD: 0.23 * S
    });

    const matBody = makeMat('mat_radar_body', 'primary_surface', {
        color: pal.primary, roughness: 0.52, metalness: 0.16, hdrMetalness: 0.32,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTurret = makeMat('mat_radar_turret', 'primary_surface', {
        color: pal.dish, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.42,
        aoAxis: 'radial_y', microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_radar_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82,
        aoAxis: 'radial_y', microKind: 'metal'
    });
    const matBright = makeMat('mat_radar_bright', 'metal_hardware', {
        color: pal.bright, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_radar_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03,
        aoAxis: 'radial_y', microKind: 'rubber'
    });
    const matGlow = makeMat('mat_radar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_body) matByName.mat_radar_body.color.set(p.primary);
        if (matByName.mat_radar_turret) matByName.mat_radar_turret.color.set(p.dish);
        if (matByName.mat_radar_dark) matByName.mat_radar_dark.color.set(p.dark);
        if (matByName.mat_radar_bright) matByName.mat_radar_bright.color.set(p.bright);
        if (matByName.mat_radar_rubber) matByName.mat_radar_rubber.color.set(p.rubber);
        if (matByName.mat_radar_glow) {
            matByName.mat_radar_glow.color.set(g);
            setDayEmissive(matByName.mat_radar_glow, g, 0.32);
            setNightEmissive(matByName.mat_radar_glow, g, 1.55);
        }
    });

    const baseGroupMeshes = [];

    // 1. Tripod Central Column, Apex Hub & Spreader Collar
    const colGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.72 * S], [0.072 * S, 0.74 * S],
        [0.072 * S, 0.78 * S], [0, 0.78 * S]
    ], 14);
    const centerCol = markNamedPart(makeMesh('tripod_center_column', colGeo, matDark));
    centerCol.position.set(0, L.spreaderY - 0.06 * S, 0);
    animGroup.add(centerCol);
    baseGroupMeshes.push(centerCol);
    colGeo.dispose();

    const apexGeo = makeLatheProfile([
        [0, -0.075 * S], [L.rHub * 0.86, -0.075 * S], [L.rHub, -0.045 * S],
        [L.rHub, 0.048 * S], [L.rHub * 0.90, 0.075 * S], [0, 0.075 * S]
    ], 16);
    const apexHub = markNamedPart(makeMesh('tripod_apex_hub', apexGeo, matBody));
    apexHub.position.set(0, L.hubY, 0);
    animGroup.add(apexHub);
    baseGroupMeshes.push(apexHub);
    apexGeo.dispose();

    const spreaderGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rSpreader, -0.042 * S], [L.rSpreader * 1.12, 0],
        [L.rSpreader, 0.042 * S], [0, 0.042 * S]
    ], 14);
    const spreaderHub = markNamedPart(makeMesh('tripod_spreader_hub', spreaderGeo, matDark));
    spreaderHub.position.set(0, L.spreaderY, 0);
    animGroup.add(spreaderHub);
    baseGroupMeshes.push(spreaderHub);
    spreaderGeo.dispose();

    const levelCollarGeo = makeLatheProfile([
        [0, -0.03 * S], [0.115 * S, -0.03 * S], [0.125 * S, 0],
        [0.115 * S, 0.03 * S], [0, 0.03 * S]
    ], 16);
    const levelCollar = makeMesh('tripod_level_collar', levelCollarGeo, matBright);
    levelCollar.position.set(0, L.slewY - 0.045 * S, 0);
    animGroup.add(levelCollar);
    baseGroupMeshes.push(levelCollar);
    levelCollarGeo.dispose();

    // 2. Three Telescoping Tripod Legs (30°, 150°, 270° -> 2 front-splayed, 1 rear)
    const footPadGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.096 * S, 0.022 * S], [0.078 * S, L.footPadH], [0, L.footPadH]
    ], 14);
    const footCapGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.048 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);
    const clampGeo = makeRoundedBox(0.088 * S, 0.096 * S, 0.088 * S, 0.018 * S, 2, 2.4);
    const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];

    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const topPt = [cx * (L.rHub - 0.015 * S), L.hubY - 0.015 * S, cz * (L.rHub - 0.015 * S)];
        const botPt = [cx * L.rFootSpread, L.footPadH * 0.92, cz * L.rFootSpread];
        const midPt = [
            topPt[0] + (botPt[0] - topPt[0]) * 0.52,
            topPt[1] + (botPt[1] - topPt[1]) * 0.52,
            topPt[2] + (botPt[2] - topPt[2]) * 0.52
        ];

        const upperLeg = makeStrutBetween(`tripod_leg_upper_${i + 1}`, topPt, midPt, [0.036 * S, 0.032 * S], matBody, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });
        const lowerLeg = makeStrutBetween(`tripod_leg_lower_${i + 1}`, midPt, botPt, [0.024 * S, 0.022 * S], matBright, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });

        const clampCollar = makeMesh(`tripod_leg_clamp_${i + 1}`, clampGeo, matDark);
        clampCollar.position.set(midPt[0], midPt[1], midPt[2]);
        clampCollar.rotation.y = -ang;
        animGroup.add(clampCollar);

        const spreadStart = [cx * (L.rSpreader - 0.01 * S), L.spreaderY, cz * (L.rSpreader - 0.01 * S)];
        const spreaderStrut = makeStrutBetween(`tripod_spreader_strut_${i + 1}`, spreadStart, midPt, [0.017 * S, 0.015 * S], matDark, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });

        const footPad = makeMesh(`tripod_foot_pad_${i + 1}`, footPadGeo, matRubber);
        footPad.position.set(botPt[0], 0, botPt[2]);
        const footCap = makeMesh(`tripod_foot_cap_${i + 1}`, footCapGeo, matDark);
        footCap.position.set(botPt[0], L.footPadH - 0.008 * S, botPt[2]);
        animGroup.add(footPad, footCap);

        baseGroupMeshes.push(upperLeg, lowerLeg, clampCollar, spreaderStrut, footPad, footCap);
    }
    footPadGeo.dispose();
    footCapGeo.dispose();
    clampGeo.dispose();

    // 3. Rugged Field Battery Pack & Power Conduit on Lower Column
    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.battW, L.battH, L.battD, 0.028 * S, 2, 2.5));
    const battBox = markNamedPart(makeMesh('radar_battery_pack', battGeo, matBody));
    battBox.position.set(0, L.battY, -0.02 * S);
    animGroup.add(battBox);
    baseGroupMeshes.push(battBox);
    battGeo.dispose();

    const strapGeo = makeRoundedBox(0.038 * S, L.battH + 0.018 * S, L.battD + 0.018 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const strap = makeMesh(`radar_batt_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matRubber);
        strap.position.set(sx * 0.095 * S, L.battY, -0.02 * S);
        animGroup.add(strap);
        baseGroupMeshes.push(strap);
    }
    strapGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.026 * S], [0.032 * S, 0.026 * S], [0.032 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const powerPort = makeMesh('radar_power_port', portFlangeGeo, matBright);
    powerPort.rotation.z = Math.PI * 0.5;
    powerPort.position.set(-L.battW * 0.5 + 0.008 * S, L.battY, -0.02 * S);
    animGroup.add(powerPort);
    baseGroupMeshes.push(powerPort);
    portFlangeGeo.dispose();

    const cableGeo = makeTaperedTube([
        [0.09 * S, L.battY + L.battH * 0.45, -0.06 * S],
        [0.145 * S, L.battY + 0.16 * S, -0.10 * S],
        [0.135 * S, L.hubY - 0.02 * S, -0.09 * S],
        [0.09 * S, L.slewY - 0.04 * S, -0.05 * S]
    ], 0.016 * S, 14, 8);
    const powerCable = makeMesh('radar_power_conduit', cableGeo, matRubber);
    animGroup.add(powerCable);
    baseGroupMeshes.push(powerCable);
    cableGeo.dispose();

    if (hasWeatherShroud) {
        const guardGeo = makeRoundedBox(L.battW * 0.86, 0.024 * S, L.battD * 0.82, 0.008 * S, 1, 2.5);
        const battGuard = makeMesh('radar_batt_top_guard', guardGeo, matDark);
        battGuard.position.set(0, L.battY + L.battH * 0.5 + 0.008 * S, -0.02 * S);
        animGroup.add(battGuard);
        baseGroupMeshes.push(battGuard);
        guardGeo.dispose();
    }

    // 4. Optional Asymmetric Side Telemetry Console (Strictly Below Turret Sweep Cylinder)
    if (hasSideConsole) {
        const conPos = [-0.34 * S, L.hubY - 0.08 * S, 0.12 * S];
        const conArm = makeStrutBetween(
            'radar_console_arm',
            [-L.rHub * 0.85, L.hubY - 0.02 * S, 0.04 * S],
            [conPos[0] + 0.06 * S, conPos[1], conPos[2] - 0.02 * S],
            [0.024 * S, 0.022 * S], matDark, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        const conGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.17 * S, 0.075 * S, 0.024 * S, 0.014 * S, 0.010 * S, { face: '+z' }));
        const conBody = markNamedPart(makeMesh('radar_telemetry_console', conGeo, matDark));
        conBody.position.set(conPos[0], conPos[1], conPos[2]);
        conBody.rotation.y = -0.26;
        conBody.rotation.x = -0.34;
        animGroup.add(conBody);
        conGeo.dispose();

        const matScope = makeCanvasDecal('mat_radar_scope', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0B161C';
            ctx2d.fillRect(0, 0, w, h);
            const cx = w * 0.42;
            const cy = h * 0.52;
            const rMax = h * 0.38;
            ctx2d.strokeStyle = '#1E5B63';
            ctx2d.lineWidth = 3;
            for (const frac of [0.35, 0.68, 1.0]) {
                ctx2d.beginPath(); ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2); ctx2d.stroke();
            }
            ctx2d.beginPath(); ctx2d.moveTo(cx - rMax, cy); ctx2d.lineTo(cx + rMax, cy); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.moveTo(cx, cy - rMax); ctx2d.lineTo(cx, cy + rMax); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 5;
            ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + rMax * 0.72, cy - rMax * 0.56); ctx2d.stroke();
            ctx2d.fillStyle = '#FF9E2C';
            ctx2d.beginPath(); ctx2d.arc(cx + rMax * 0.42, cy - rMax * 0.30, 7, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.fillStyle = '#D8F6FF';
            ctx2d.font = 'bold 20px monospace';
            ctx2d.fillText('SCAN', w * 0.74, h * 0.34, w * 0.22);
            ctx2d.fillText('RF-7', w * 0.74, h * 0.58, w * 0.22);
        }, {
            width: 256, height: 192, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('radar_scope_screen', conBody, matScope, [0.18 * S, 0.115 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.003 * S, parent: conBody
        });

        const knobGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.022 * S], [0, 0.022 * S]], 10);
        knobGeo.rotateX(Math.PI * 0.5);
        for (const ky of [-0.032 * S, 0.032 * S]) {
            const knob = makeMesh(`radar_console_knob_${ky > 0 ? 't' : 'b'}`, knobGeo, matBright);
            knob.position.set(0.098 * S, ky, 0.036 * S);
            conBody.add(knob);
        }
        knobGeo.dispose();
        baseGroupMeshes.push(conArm, conBody);
    }

    // 5. Rotary Azimuth Turret Assembly (turret_yaw_pivot)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSlew, -0.02 * S], [L.rSlew * 1.06, 0.015 * S],
        [L.rSlew * 1.06, 0.068 * S], [L.rSlew * 0.92, 0.088 * S], [0, 0.088 * S]
    ], 18);
    turretYaw.add(markNamedPart(makeMesh('radar_slew_ring', slewGeo, matDark)));
    slewGeo.dispose();

    const gearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.30 * S, 0.032 * S, 2, 2.5));
    const gearBox = markNamedPart(makeMesh('radar_azimuth_housing', gearBoxGeo, matTurret));
    gearBox.position.set(0, 0.16 * S, -0.02 * S);
    turretYaw.add(gearBox);
    gearBoxGeo.dispose();

    const matDial = makeCanvasDecal('mat_radar_rear_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#EAB308';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RF', w * 0.5, h * 0.48, w * 0.62);
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillStyle = '#EAB308';
        ctx2d.fillText('24V', w * 0.5, h * 0.72, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('radar_rear_dial', gearBox, matDial, [0.14 * S, 0.14 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    // Twin Sculpted Trunnion Yoke Arms
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.44 * S, 0.13 * S, 0.018 * S, 2, 2.4, 0.78));
    const capGeo = makeLatheProfile([[0, -0.02 * S], [0.064 * S, -0.02 * S], [0.056 * S, 0.032 * S], [0, 0.032 * S]], 14);
    for (const sgn of [-1, 1]) {
        const yoke = makeMesh(`radar_yoke_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matDark);
        yoke.position.set(sgn * L.yokeHalfW, 0.36 * S, 0);
        turretYaw.add(yoke);

        const cap = makeMesh(`radar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBright);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.032 * S), L.pitchLocalY, 0);
        turretYaw.add(cap);
    }
    yokeGeo.dispose();
    capGeo.dispose();

    // Asymmetric Status Beacon Mast on Turret Rear-Left
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.036 * S, 0.055 * S], [0, 0.055 * S]], 12);
    const beaconBase = makeMesh('radar_beacon_base', beaconBaseGeo, matDark);
    beaconBase.position.set(0.115 * S, 0.255 * S, -0.105 * S);
    const beaconDome = makeMesh('radar_status_beacon', new THREE.SphereGeometry(0.036 * S, 12, 10), matGlow, false);
    beaconDome.position.set(0.115 * S, 0.315 * S, -0.105 * S);
    turretYaw.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // 6. Elevation Pitch Assembly (barrel_pitch_pivot) & Parabolic Dish
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.pitchLocalY, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 20] }
    }));
    const dishTiltOffset = makeOffsetGroup(pitchPivot, 'dish_tilt_offset', { rot: [-0.22, 0, 0] });

    const trunnionAxle = makeStrutBetween(
        'radar_trunnion_axle',
        [-L.yokeHalfW, 0, 0],
        [L.yokeHalfW, 0, 0],
        0.036 * S, matBright, { embed: 0.02 * S, radialSeg: 12, parent: dishTiltOffset }
    );
    markNamedPart(trunnionAxle);

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.21 * S, 0.22 * S, 0.03 * S, 2, 2.5));
    const transceiverPod = markNamedPart(makeMesh('radar_transceiver_pod', podGeo, matDark));
    transceiverPod.position.set(0, 0, -0.02 * S);
    dishTiltOffset.add(transceiverPod);
    podGeo.dispose();

    // Watertight Parabolic Dish Shell (Lathe along +Y then rotated +90° X to open toward +Z)
    const dishPts = [[0, -0.035 * S]];
    const steps = 6;
    for (let k = 1; k <= steps; k++) {
        const u = k / steps;
        const r = L.rDish * u;
        const y = L.dishDepth * u * u - 0.032 * S;
        dishPts.push([r, y]);
    }
    dishPts.push([L.rDish + 0.022 * S, L.dishDepth - 0.012 * S]);
    dishPts.push([L.rDish + 0.022 * S, L.dishDepth + 0.026 * S]);
    dishPts.push([L.rDish - 0.016 * S, L.dishDepth + 0.026 * S]);
    for (let k = steps - 1; k >= 1; k--) {
        const u = k / steps;
        const r = (L.rDish - 0.018 * S) * u;
        const y = L.dishDepth * u * u + 0.012 * S;
        dishPts.push([r, y]);
    }
    dishPts.push([0, 0.010 * S]);

    const dishGeo = makeLatheProfile(dishPts, 24);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matTurret));
    dishMesh.position.set(0, 0, 0.095 * S);
    dishTiltOffset.add(dishMesh);
    dishGeo.dispose();

    // 4 Chunky Dish Rim Protective Bumpers
    const bumperGeo = makeRoundedBox(0.082 * S, 0.044 * S, 0.064 * S, 0.012 * S, 1, 2.4);
    for (let b = 0; b < 4; b++) {
        const bAng = (b * Math.PI) / 2;
        const bumper = makeMesh(`radar_rim_bumper_${b + 1}`, bumperGeo, matRubber);
        bumper.position.set(
            Math.cos(bAng) * (L.rDish + 0.008 * S),
            Math.sin(bAng) * (L.rDish + 0.008 * S),
            0.095 * S + L.dishDepth + 0.006 * S
        );
        bumper.rotation.z = bAng + Math.PI * 0.5;
        dishTiltOffset.add(bumper);
    }
    bumperGeo.dispose();

    // Optional Weather Shroud Reinforcement Ribs & Rear Cooling Fins
    if (hasWeatherShroud) {
        for (let r = 0; r < 4; r++) {
            const rAng = (r * Math.PI) / 2 + Math.PI / 4;
            const pA = [Math.cos(rAng) * 0.08 * S, Math.sin(rAng) * 0.08 * S, 0.03 * S];
            const pB = [Math.cos(rAng) * (L.rDish * 0.92), Math.sin(rAng) * (L.rDish * 0.92), 0.095 * S + L.dishDepth * 0.78];
            makeStrutBetween(`radar_dish_rib_${r + 1}`, pA, pB, [0.020 * S, 0.014 * S], matDark, { embed: 0.018 * S, radialSeg: 8, parent: dishTiltOffset });
        }
        const finGeo = makeRoundedBox(0.18 * S, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.6);
        for (let f = -1; f <= 1; f++) {
            const fin = makeMesh(`radar_pod_fin_${f + 2}`, finGeo, matBright);
            fin.position.set(0, f * 0.052 * S, -0.138 * S);
            dishTiltOffset.add(fin);
        }
        finGeo.dispose();
    }

    // Central Waveguide Feedhorn & 3 Tripod Feed Struts
    const feedGeo = makeLatheProfile([
        [0, -0.04 * S], [0.048 * S, -0.04 * S], [0.058 * S, 0.02 * S],
        [0.038 * S, 0.085 * S], [0.052 * S, 0.11 * S], [0, 0.11 * S]
    ], 14);
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('radar_feedhorn', feedGeo, matBright));
    feedHorn.position.set(0, 0, 0.095 * S + L.feedZ);
    dishTiltOffset.add(feedHorn);
    feedGeo.dispose();

    const feedLens = makeMesh('radar_feed_emitter', new THREE.SphereGeometry(0.032 * S, 12, 8), matGlow, false);
    feedLens.position.set(0, 0, 0.095 * S + L.feedZ + 0.102 * S);
    dishTiltOffset.add(feedLens);

    const feedAngles = [Math.PI / 2, (7 * Math.PI) / 6, (11 * Math.PI) / 6];
    for (let k = 0; k < feedAngles.length; k++) {
        const fa = feedAngles[k];
        const anchorR = L.rDish * 0.72;
        const dishPt = [
            Math.cos(fa) * anchorR,
            Math.sin(fa) * anchorR,
            0.095 * S + L.dishDepth * 0.52
        ];
        const hornPt = [
            Math.cos(fa) * 0.038 * S,
            Math.sin(fa) * 0.038 * S,
            0.095 * S + L.feedZ + 0.012 * S
        ];
        makeStrutBetween(`radar_feed_strut_${k + 1}`, dishPt, hornPt, [0.013 * S, 0.011 * S], matDark, { embed: 0.016 * S, radialSeg: 8, parent: dishTiltOffset });
    }

    // Articulated Elevation Actuator (look_at_pair telescoping piston)
    buildTelescopingPiston(
        'radar_elev_piston',
        turretYaw, [0, 0.22 * S, -0.14 * S],
        dishTiltOffset, [0, -0.09 * S, -0.10 * S],
        [0.022 * S, 0.013 * S],
        { cylinder: matDark, rod: matBright },
        { embed: 0.016 * S, overlapRatio: 0.35, maxStrokeRatio: 0.45 }
    );

    // 7. Standard Sockets & Colliders
    addSocket('turret_muzzle', dishTiltOffset, [0, 0, 0.095 * S + L.feedZ + 0.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.battW * 0.5 - 0.048 * S, L.battY, -0.02 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_status', turretYaw, [0.115 * S, 0.355 * S, -0.105 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroupMeshes, { name: 'col_tripod_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_radar_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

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
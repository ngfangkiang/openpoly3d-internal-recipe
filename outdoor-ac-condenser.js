// Asset: outdoor_ac_condenser | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Spinning axial fan rotor, recessed coil fins, copper refrigerant ports, protective wire cage, & mounting brackets

export const meta = {
    id: 'outdoor_ac_condenser',
    name: 'Outdoor AC Condenser',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['ac', 'condenser', 'hvac', 'fan', 'industrial', 'factory', 'rooftop', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_beige', options: ['arctic_beige', 'industrial_slate', 'weathered_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 3, min: 3, max: 5, step: 1 },
        hasProtectiveCage: { type: 'boolean', group: 'structure', default: true },
        hasWallBrackets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Inverter Unit',
            values: { colorway: 'arctic_beige', accentColor: '', bladeCount: 3, hasProtectiveCage: true, hasWallBrackets: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Uncaged Slate',
            values: { colorway: 'industrial_slate', accentColor: '', bladeCount: 3, hasProtectiveCage: false, hasWallBrackets: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 5-Blade Commercial',
            values: { colorway: 'weathered_ivory', accentColor: '', bladeCount: 5, hasProtectiveCage: true, hasWallBrackets: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Inverter',
            values: { colorway: 'industrial_slate', accentColor: '#00E5FF', bladeCount: 4, hasProtectiveCage: true, hasWallBrackets: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Fan Service Unit',
            values: { colorway: 'weathered_ivory', accentColor: '#FF9E2C', bladeCount: 4, hasProtectiveCage: false, hasWallBrackets: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rooftop_ventilation_duct', 'industrial_chiller_unit', 'wall_breaker_panel', 'solar_inverter_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_beige', 'industrial_slate', 'weathered_ivory'], 'arctic_beige');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 3, 5, 3);
    const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
    const hasWallBrackets = options.hasWallBrackets !== undefined ? Boolean(options.hasWallBrackets) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasProtectiveCage, hasWallBrackets, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arctic_beige: {
            cabinet: '#D9D4C7', lid: '#CFC9BA', trim: '#3D444E',
            metal: '#B8C4D0', brass: '#C98A4B', coil: '#8E98A4',
            blade: '#2E343D', rubber: '#22262C', glow: '#3FB950'
        },
        industrial_slate: {
            cabinet: '#5A6370', lid: '#49515C', trim: '#282E36',
            metal: '#C4CFD9', brass: '#D49A52', coil: '#7E8794',
            blade: '#1F242B', rubber: '#1A1D22', glow: '#00E5FF'
        },
        weathered_ivory: {
            cabinet: '#C8BFA8', lid: '#B7AD94', trim: '#4A463F',
            metal: '#A8B1BA', brass: '#B87B3E', coil: '#828991',
            blade: '#33363C', rubber: '#252629', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_beige;
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = (hasWallBrackets ? 0.085 : 0.055) * S;
    const cabW = 0.96 * S;
    const cabH = 0.72 * S;
    const cabD = 0.40 * S;
    const cabBaseY = footH;
    const cabCenterY = cabBaseY + cabH * 0.5;
    const cabFrontZ = cabD * 0.5;
    const cabBackZ = -cabD * 0.5;

    const L = strictLayout({
        S, footH, cabW, cabH, cabD, cabBaseY, cabCenterY, cabFrontZ, cabBackZ,
        lidH: 0.042 * S,
        fanX: -0.14 * S,
        fanY: cabBaseY + cabH * 0.50,
        fanZ: cabFrontZ + 0.018 * S,
        rFan: 0.245 * S,
        rShroudOuter: 0.295 * S,
        rHub: 0.068 * S,
        panelX: 0.31 * S,
        rGauge: 0.048 * S,
        pipeX: cabW * 0.5,
        bladeCount,
        hasProtectiveCage,
        hasWallBrackets
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matCabinet = makeMat('mat_ac_cabinet', 'primary_surface', {
        color: pal.cabinet, roughness: 0.46, metalness: 0.24, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matLid = makeMat('mat_ac_lid', 'secondary_trim', {
        color: pal.lid, roughness: 0.50, metalness: 0.28, hdrMetalness: 0.46,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_ac_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.16, hdrMetalness: 0.26
    });
    const matMetal = makeMat('mat_ac_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_ac_copper', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCoil = makeMat('mat_ac_coil', 'metal_hardware', {
        color: pal.coil, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.80
    });
    const matFanBlade = makeMat('mat_ac_fan_blade', 'secondary_trim', {
        color: pal.blade, roughness: 0.38, metalness: 0.20, aoAxis: 'radial_z'
    });
    const matFanHub = makeMat('mat_ac_fan_hub', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_ac_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_ac_status_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matNameplate = makeCanvasDecal('mat_ac_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(22, 24, w - 44, 48);
        ctx2d.fillStyle = '#14181F';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('INVERTER R-32', w * 0.5, 58, w - 60);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('AERO-COOL 4800', w * 0.5, 118, w - 56);
        ctx2d.fillStyle = '#9BA7B4';
        ctx2d.font = '20px monospace';
        ctx2d.fillText('230V ~ 50Hz  IPX4', w * 0.5, 158, w - 56);
        ctx2d.fillText('CAP: 5.2kW  SEER 21', w * 0.5, 192, w - 56);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(26, 212, w - 52, 20);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.15 });

    const matTopWarning = makeCanvasDecal('mat_ac_top_warning', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2B830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1B1F24';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#1B1F24';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION: FAN', w * 0.5, 56, w - 40);
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('DO NOT OBSTRUCT AIRFLOW', w * 0.5, 100, w - 40);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.05 });

    const matBadge = makeCanvasDecal('mat_ac_hub_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AC', w * 0.5, h * 0.60, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

    const matGauge = makeCanvasDecal('mat_ac_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F3F6F9';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#242A32';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 16;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.65); ctx2d.stroke();
        ctx2d.strokeStyle = '#D94040';
        ctx2d.lineWidth = 16;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.68, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = '#1A1F26';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#1A1F26';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.50);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_beige;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ac_cabinet) matByName.mat_ac_cabinet.color.set(p.cabinet);
        if (matByName.mat_ac_lid) matByName.mat_ac_lid.color.set(p.lid);
        if (matByName.mat_ac_trim) matByName.mat_ac_trim.color.set(p.trim);
        if (matByName.mat_ac_steel) matByName.mat_ac_steel.color.set(p.metal);
        if (matByName.mat_ac_copper) matByName.mat_ac_copper.color.set(p.brass);
        if (matByName.mat_ac_coil) matByName.mat_ac_coil.color.set(p.coil);
        if (matByName.mat_ac_fan_blade) matByName.mat_ac_fan_blade.color.set(p.blade);
        if (matByName.mat_ac_fan_hub) matByName.mat_ac_fan_hub.color.set(p.metal);
        if (matByName.mat_ac_status_led) {
            matByName.mat_ac_status_led.color.set(g);
            setDayEmissive(matByName.mat_ac_status_led, g, 0.32);
            setNightEmissive(matByName.mat_ac_status_led, g, 1.65);
        }
    });

    // ---- 1. Primary Cabinet Shell & Overhanging Top Cap ----
    const cabinet = markNamedPart(makeMesh(
        'ac_main_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.024 * S, 2, smooth)),
        matCabinet
    ));
    cabinet.position.set(0, L.cabCenterY, 0);
    animGroup.add(cabinet);

    const topLid = markNamedPart(makeMesh(
        'ac_top_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.lidH, L.cabD + 0.024 * S, 0.014 * S, 2, 2.55)),
        matLid
    ));
    topLid.position.set(0, L.cabBaseY + L.cabH + L.lidH * 0.35, 0);
    animGroup.add(topLid);

    const topRibGeo = makeRoundedBox(L.cabW * 0.78, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5);
    for (let r = 0; r < 3; r++) {
        const rib = makeMesh(`ac_top_rib_${r + 1}`, topRibGeo, matLid);
        rib.position.set(0, L.cabBaseY + L.cabH + L.lidH * 0.85, (-0.11 + r * 0.11) * S);
        animGroup.add(rib);
    }
    topRibGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.012 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const screw = makeMesh(`ac_lid_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matMetal);
            screw.position.set(sx * (L.cabW * 0.45), L.cabBaseY + L.cabH + L.lidH * 0.86, sz * (L.cabD * 0.44));
            animGroup.add(screw);
        }
    }
    screwGeo.dispose();

    mountSurfaceDecal('ac_top_warning_decal', topLid, matTopWarning, [0.34 * S, 0.085 * S], {
        face: '+y', offsetUV: [0.22 * S, -0.02 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 2. Front Recessed Fan Shroud & Spinning Axial Fan Rotor ----
    const shroudSeg = lodSeg(28, 16);
    const shroudGeo = makeLatheProfile([
        [0, 0],
        [L.rFan * 1.03, 0],
        [L.rFan * 1.03, 0.048 * S],
        [L.rShroudOuter, 0.056 * S],
        [L.rShroudOuter, 0.016 * S],
        [L.rShroudOuter - 0.012 * S, 0]
    ], shroudSeg);
    shroudGeo.rotateX(Math.PI * 0.5);
    const fanShroud = markNamedPart(makeMesh('ac_fan_shroud_ring', bakeConvexEdgeHighlight(shroudGeo), matTrim));
    fanShroud.position.set(L.fanX, L.fanY, L.cabFrontZ - 0.008 * S);
    animGroup.add(fanShroud);
    shroudGeo.dispose();

    const backingGeo = makeLatheProfile([[0, 0], [L.rFan * 1.01, 0], [L.rFan * 1.01, 0.014 * S], [0, 0.014 * S]], shroudSeg);
    backingGeo.rotateX(Math.PI * 0.5);
    const fanBacking = makeMesh('ac_fan_bay_backplate', backingGeo, matRubber);
    fanBacking.position.set(L.fanX, L.fanY, L.cabFrontZ - 0.002 * S);
    animGroup.add(fanBacking);
    backingGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.fanX, L.fanY, L.fanZ], {
        role: 'condenser_fan', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.020 * S],
        [L.rHub, -0.020 * S],
        [L.rHub, 0.014 * S],
        [L.rHub * 0.72, 0.028 * S],
        [0, 0.032 * S]
    ], lodSeg(16, 10));
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('ac_fan_hub', hubGeo, matFanHub)));
    hubGeo.dispose();

    const bladePts = [
        [-0.022 * S, L.rHub * 0.65],
        [-0.048 * S, L.rFan * 0.52],
        [-0.068 * S, L.rFan * 0.88],
        [-0.032 * S, L.rFan * 0.96],
        [0.036 * S, L.rFan * 0.93],
        [0.066 * S, L.rFan * 0.64],
        [0.046 * S, L.rFan * 0.34],
        [0.020 * S, L.rHub * 0.65]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.name = `ac_blade_arm_${b + 1}`;
        bladeHolder.rotation.z = ang;
        const bladeMesh = makeMesh(`ac_fan_blade_${b + 1}`, bladeGeo, matFanBlade);
        bladeMesh.rotation.y = 0.44;
        bladeHolder.add(bladeMesh);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // ---- 3. Front Protective Wire Cage (Structure Knob: hasProtectiveCage) ----
    if (L.hasProtectiveCage) {
        const cageZ = L.fanZ + 0.056 * S;
        const ringRadii = [L.rFan * 0.36, L.rFan * 0.66, L.rFan * 0.94];
        for (const [idx, rRing] of ringRadii.entries()) {
            const ringGeo = new THREE.TorusGeometry(rRing, 0.0065 * S, 6, lodSeg(24, 14));
            const ringMesh = makeMesh(`ac_cage_ring_${idx + 1}`, ringGeo, matMetal);
            ringMesh.position.set(L.fanX, L.fanY, cageZ);
            animGroup.add(ringMesh);
            ringGeo.dispose();
        }
        for (let sp = 0; sp < 4; sp++) {
            const a = sp * Math.PI * 0.5 + Math.PI * 0.25;
            const pOuter = [
                L.fanX + Math.cos(a) * (L.rShroudOuter - 0.018 * S),
                L.fanY + Math.sin(a) * (L.rShroudOuter - 0.018 * S),
                L.cabFrontZ + 0.036 * S
            ];
            const pInner = [
                L.fanX + Math.cos(a) * (L.rHub * 0.55),
                L.fanY + Math.sin(a) * (L.rHub * 0.55),
                cageZ + 0.004 * S
            ];
            makeStrutBetween(`ac_cage_spoke_${sp + 1}`, pOuter, pInner, 0.006 * S, matMetal, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
        }
        const badgeGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.012 * S], [0.048 * S, 0.016 * S], [0, 0.016 * S]], 16);
        badgeGeo.rotateX(Math.PI * 0.5);
        const badgeCap = markNamedPart(makeMesh('ac_cage_center_badge', badgeGeo, matTrim));
        badgeCap.position.set(L.fanX, L.fanY, cageZ - 0.004 * S);
        animGroup.add(badgeCap);
        badgeGeo.dispose();
        mountSurfaceDecal('ac_cage_badge_decal', badgeCap, matBadge, [0.088 * S, 0.088 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- 4. Front-Right Control Bay, Nameplate & Status LED ----
    const ctrlPanel = markNamedPart(makeMesh(
        'ac_front_control_panel',
        makeRecessedPanel(0.24 * S, 0.52 * S, 0.032 * S, 0.022 * S, 0.014 * S, 0.005 * S, { face: '+z' }),
        matCabinet
    ));
    ctrlPanel.position.set(L.panelX, L.cabCenterY, L.cabFrontZ + 0.008 * S);
    animGroup.add(ctrlPanel);

    mountSurfaceDecal('ac_inverter_nameplate', ctrlPanel, matNameplate, [0.18 * S, 0.095 * S], {
        face: '+z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.014 * S, parent: animGroup
    });

    const ledBezel = makeMesh('ac_status_led_bezel', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.012 * S], [0.020 * S, 0.016 * S], [0, 0.016 * S]], 12), matTrim);
    ledBezel.rotation.x = Math.PI * 0.5;
    ledBezel.position.set(L.panelX - 0.055 * S, L.cabCenterY + 0.015 * S, L.cabFrontZ + 0.008 * S);
    const ledLens = markNamedPart(makeMesh('ac_status_led_lens', new THREE.SphereGeometry(0.016 * S, 10, 8), matGlow, false));
    ledLens.position.set(L.panelX - 0.055 * S, L.cabCenterY + 0.015 * S, L.cabFrontZ + 0.024 * S);
    animGroup.add(ledBezel, ledLens);

    const miniLouvGeo = makeRoundedBox(0.16 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const lv = makeMesh(`ac_front_vent_slat_${i + 1}`, miniLouvGeo, matTrim);
        lv.position.set(L.panelX, L.cabBaseY + 0.14 * S + i * 0.036 * S, L.cabFrontZ + 0.014 * S);
        lv.rotation.x = 0.35;
        animGroup.add(lv);
    }
    miniLouvGeo.dispose();

    // ---- 5. Rear Condenser Radiator Coil & Protective Bars (Back-3/4 Polish) ----
    const rearFrame = markNamedPart(makeMesh(
        'ac_rear_coil_frame',
        makeRecessedPanel(L.cabW * 0.84, L.cabH * 0.82, 0.036 * S, 0.036 * S, 0.022 * S, 0.006 * S, { face: '-z' }),
        matTrim
    ));
    rearFrame.position.set(0, L.cabCenterY, L.cabBackZ - 0.008 * S);
    animGroup.add(rearFrame);

    const coilFinGeo = makeRoundedBox(L.cabW * 0.74, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5);
    for (let f = 0; f < 10; f++) {
        const fin = makeMesh(`ac_rear_coil_fin_${f + 1}`, coilFinGeo, matCoil);
        fin.position.set(0, L.cabBaseY + 0.115 * S + f * 0.054 * S, L.cabBackZ - 0.012 * S);
        animGroup.add(fin);
    }
    coilFinGeo.dispose();

    const rearBarGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, L.cabH * 0.76, 6);
    for (let b = 0; b < 4; b++) {
        const bar = makeMesh(`ac_rear_guard_bar_${b + 1}`, rearBarGeo, matMetal);
        bar.position.set((-0.27 + b * 0.18) * S, L.cabCenterY, L.cabBackZ - 0.028 * S);
        animGroup.add(bar);
    }
    rearBarGeo.dispose();

    // ---- 6. Left Side (-X) Intake Louver Grille ----
    const sideFrame = markNamedPart(makeMesh(
        'ac_left_intake_frame',
        makeRecessedPanel(0.028 * S, L.cabH * 0.68, L.cabD * 0.68, 0.026 * S, 0.016 * S, 0.005 * S, { face: '-x' }),
        matTrim
    ));
    sideFrame.position.set(-L.cabW * 0.5 - 0.006 * S, L.cabCenterY, 0);
    animGroup.add(sideFrame);

    const sideSlatGeo = makeRoundedBox(0.018 * S, 0.014 * S, L.cabD * 0.54, 0.003 * S, 1, 2.5);
    for (let s = 0; s < 6; s++) {
        const slat = makeMesh(`ac_left_louver_${s + 1}`, sideSlatGeo, matCoil);
        slat.position.set(-L.cabW * 0.5 - 0.012 * S, L.cabBaseY + 0.16 * S + s * 0.078 * S, 0);
        slat.rotation.z = -0.38;
        animGroup.add(slat);
    }
    sideSlatGeo.dispose();

    // ---- 7. Right Side (+X) Service Valve Manifold, Pressure Gauge & Copper Pipes ----
    const valveCover = markNamedPart(makeMesh(
        'ac_service_valve_cover',
        bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.24 * S, 0.19 * S, 0.016 * S, 2, 2.5)),
        matTrim
    ));
    valveCover.position.set(L.pipeX + 0.036 * S, L.cabBaseY + 0.18 * S, -0.02 * S);
    animGroup.add(valveCover);

    const junctionBox = makeMesh('ac_electrical_junction_box', makeRoundedBox(0.075 * S, 0.14 * S, 0.13 * S, 0.012 * S, 2, 2.5), matLid);
    junctionBox.position.set(L.pipeX + 0.028 * S, L.cabBaseY + 0.46 * S, -0.04 * S);
    animGroup.add(junctionBox);

    const gaugeBodyGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.026 * S], [L.rGauge * 0.92, 0.032 * S], [0, 0.032 * S]], 16);
    gaugeBodyGeo.rotateZ(-Math.PI * 0.5);
    const sideGauge = markNamedPart(makeMesh('ac_service_pressure_gauge', gaugeBodyGeo, matBrass));
    sideGauge.position.set(L.pipeX + 0.020 * S, L.cabBaseY + 0.46 * S, 0.09 * S);
    animGroup.add(sideGauge);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('ac_pressure_gauge_face', sideGauge, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const pipeHighPts = [
        [L.pipeX + 0.06 * S, L.cabBaseY + 0.13 * S, 0.02 * S],
        [L.pipeX + 0.13 * S, L.cabBaseY + 0.13 * S, 0.02 * S],
        [L.pipeX + 0.17 * S, L.cabBaseY + 0.18 * S, 0.02 * S],
        [L.pipeX + 0.17 * S, L.cabBaseY + 0.30 * S, 0.02 * S]
    ];
    const pipeLowPts = [
        [L.pipeX + 0.06 * S, L.cabBaseY + 0.22 * S, -0.06 * S],
        [L.pipeX + 0.14 * S, L.cabBaseY + 0.22 * S, -0.06 * S],
        [L.pipeX + 0.18 * S, L.cabBaseY + 0.26 * S, -0.06 * S],
        [L.pipeX + 0.18 * S, L.cabBaseY + 0.36 * S, -0.06 * S]
    ];
    const pipeHigh = markNamedPart(makeMesh('ac_refrigerant_pipe_liquid', makeTaperedTube(pipeHighPts, 0.015 * S, 14, 10), matBrass));
    const pipeLow = markNamedPart(makeMesh('ac_refrigerant_pipe_suction', makeTaperedTube(pipeLowPts, 0.022 * S, 14, 10), matRubber));
    animGroup.add(pipeHigh, pipeLow);

    const nutGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.026 * S, 6);
    const nutA = makeMesh('ac_flare_nut_a', nutGeo, matBrass);
    nutA.position.set(L.pipeX + 0.17 * S, L.cabBaseY + 0.30 * S, 0.02 * S);
    const nutB = makeMesh('ac_flare_nut_b', nutGeo, matBrass);
    nutB.position.set(L.pipeX + 0.18 * S, L.cabBaseY + 0.36 * S, -0.06 * S);
    animGroup.add(nutA, nutB);
    nutGeo.dispose();

    const handleGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.12 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const handle = makeMesh(`ac_side_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matTrim);
        handle.position.set(sx * (L.cabW * 0.5 + 0.008 * S), L.cabBaseY + L.cabH * 0.78, 0.05 * S);
        animGroup.add(handle);
    }
    handleGeo.dispose();

    // ---- 8. Anti-Vibration Feet & Optional Heavy Mounting Brackets (hasWallBrackets) ----
    const padGeo = makeRoundedBox(0.11 * S, 0.042 * S, 0.11 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`ac_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * (L.cabW * 0.35), 0.021 * S, sz * (L.cabD * 0.36));
            animGroup.add(pad);
        }
    }
    padGeo.dispose();

    if (L.hasWallBrackets) {
        const railGeo = makeRoundedBox(0.068 * S, 0.048 * S, L.cabD + 0.12 * S, 0.008 * S, 2, 2.55);
        const riserGeo = makeRoundedBox(0.068 * S, 0.34 * S, 0.044 * S, 0.008 * S, 2, 2.55);
        for (const sx of [-1, 1]) {
            const xPos = sx * (L.cabW * 0.35);
            const rail = markNamedPart(makeMesh(`ac_mount_rail_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(railGeo), matMetal));
            rail.position.set(xPos, L.footH - 0.020 * S, -0.02 * S);
            const riser = makeMesh(`ac_wall_bracket_riser_${sx > 0 ? 'l' : 'r'}`, riserGeo, matMetal);
            riser.position.set(xPos, L.footH + 0.14 * S, L.cabBackZ - 0.056 * S);
            animGroup.add(rail, riser);
            makeStrutBetween(
                `ac_bracket_gusset_${sx > 0 ? 'l' : 'r'}`,
                [xPos, L.footH - 0.012 * S, L.cabBackZ + 0.12 * S],
                [xPos, L.footH + 0.24 * S, L.cabBackZ - 0.052 * S],
                0.016 * S, matMetal, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
            );
        }
        railGeo.dispose();
        riserGeo.dispose();

        const drainGeo = makeTaperedTube([
            [0, L.cabBaseY + 0.01 * S, 0],
            [0, L.footH * 0.42, 0.02 * S],
            [0.06 * S, L.footH * 0.32, 0.08 * S]
        ], 0.014 * S, 10, 8);
        animGroup.add(makeMesh('ac_condensate_drain_elbow', drainGeo, matRubber));
        drainGeo.dispose();
    } else {
        const skidGeo = makeRoundedBox(0.08 * S, 0.026 * S, L.cabD * 0.92, 0.006 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const skid = makeMesh(`ac_compact_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matMetal);
            skid.position.set(sx * (L.cabW * 0.35), L.footH - 0.010 * S, 0);
            animGroup.add(skid);
        }
        skidGeo.dispose();
    }

    // ---- 9. Pipe Sockets & Analytical Collider ----
    addSocket('port_a', animGroup, [L.pipeX + 0.17 * S, L.cabBaseY + 0.315 * S, 0.02 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pipeX + 0.18 * S, L.cabBaseY + 0.375 * S, -0.06 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_ac_condenser_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
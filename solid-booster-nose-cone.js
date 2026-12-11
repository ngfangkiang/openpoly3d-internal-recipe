// Asset: solid_booster_nose_cone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Solid Rocket Booster nose cone frustum with rotary telemetry collar, BSM thruster pods, umbilical raceway & aerospike probe.

export const meta = {
    id: 'solid_booster_nose_cone',
    name: 'Solid Booster Nose Cone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['rocket', 'booster', 'nose_cone', 'aerospace', 'space', 'machinery', 'thruster'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shuttle_white', options: ['shuttle_white', 'heavy_orange', 'orbital_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coneHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSepMotors: { type: 'boolean', group: 'structure', default: true },
        hasAerospike: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Flight-Ready SRB Cone',
            values: { colorway: 'shuttle_white', accentColor: '', coneHeightRatio: 1.0, hasSepMotors: true, hasAerospike: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stubby Recovery Frustum',
            values: { colorway: 'orbital_titanium', accentColor: '', coneHeightRatio: 0.85, hasSepMotors: false, hasAerospike: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Extended Heavy Booster Cone',
            values: { colorway: 'heavy_orange', accentColor: '', coneHeightRatio: 1.2, hasSepMotors: true, hasAerospike: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Pad Telemetry',
            values: { colorway: 'shuttle_white', accentColor: '#00E5FF', coneHeightRatio: 1.05, hasSepMotors: true, hasAerospike: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Orbital Fairing',
            values: { colorway: 'heavy_orange', accentColor: '#FF9E2C', coneHeightRatio: 1.1, hasSepMotors: false, hasAerospike: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'solid_booster_motor_segment',
        'solid_booster_aft_skirt',
        'orbital_launch_pad_clamp',
        'cryogenic_umbilical_tower'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shuttle_white', 'heavy_orange', 'orbital_titanium'], 'shuttle_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coneHeightRatio = clamp(options.coneHeightRatio, 0.85, 1.2, 1.0);
    const hasSepMotors = options.hasSepMotors !== undefined ? Boolean(options.hasSepMotors) : true;
    const hasAerospike = options.hasAerospike !== undefined ? Boolean(options.hasAerospike) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coneHeightRatio, hasSepMotors, hasAerospike, nightMode, scale: S });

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
        shuttle_white: {
            shell: '#E8EDF2',
            band: '#D94E2A',
            ablative: '#2D323A',
            steel: '#B8C4D0',
            rotor: '#D4A24C',
            pad: '#23272F',
            glow: '#FF9E2C'
        },
        heavy_orange: {
            shell: '#C9632B',
            band: '#2B313B',
            ablative: '#262A32',
            steel: '#AAB6C2',
            rotor: '#D4A24C',
            pad: '#20242B',
            glow: '#00E5FF'
        },
        orbital_titanium: {
            shell: '#7E8A98',
            band: '#2F6FD6',
            ablative: '#282E38',
            steel: '#CFD9E4',
            rotor: '#9EB0C4',
            pad: '#1E2229',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.shuttle_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const basePadH = 0.08 * S;
    const flangeH = 0.14 * S;
    const skirtH = 0.56 * S;
    const frustumH = 1.18 * S * coneHeightRatio;
    const collarH = 0.14 * S;
    const capH = 0.34 * S;
    const probeH = hasAerospike ? 0.44 * S : 0;

    const skirtBotY = basePadH + flangeH;
    const skirtTopY = skirtBotY + skirtH;
    const frustumTopY = skirtTopY + frustumH;
    const rotorY = frustumTopY + collarH * 0.5;
    const capBotY = frustumTopY + collarH;
    const capTopY = capBotY + capH;
    const tipY = capTopY + probeH;

    const L = strictLayout({
        S,
        coneHeightRatio,
        hasSepMotors,
        hasAerospike,
        rPad: 0.78 * S,
        rFlange: 0.76 * S,
        rSkirt: 0.66 * S,
        rFrustumTop: 0.31 * S,
        rRotor: 0.345 * S,
        rCapBase: 0.29 * S,
        rProbe: 0.036 * S,
        rGauge: 0.11 * S,
        basePadH,
        flangeH,
        skirtH,
        frustumH,
        collarH,
        capH,
        probeH,
        skirtBotY,
        skirtTopY,
        frustumTopY,
        rotorY,
        capBotY,
        capTopY,
        tipY,
        portY: skirtBotY + skirtH * 0.48
    });

    const evalFrustumR = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.skirtTopY) / L.frustumH));
        return L.rSkirt + (L.rFrustumTop - L.rSkirt) * t;
    };

    const matPad = makeMat('mat_srb_base_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matShell = makeMat('mat_srb_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBand = makeMat('mat_srb_band', 'secondary_trim', {
        color: pal.band, roughness: 0.36, metalness: 0.18
    });
    const matAblative = makeMat('mat_srb_ablative', 'secondary_trim', {
        color: pal.ablative, roughness: 0.56, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_srb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_srb_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_srb_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shuttle_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_srb_shell) matByName.mat_srb_shell.color.set(p.shell);
        if (matByName.mat_srb_band) matByName.mat_srb_band.color.set(p.band);
        if (matByName.mat_srb_ablative) matByName.mat_srb_ablative.color.set(p.ablative);
        if (matByName.mat_srb_steel) matByName.mat_srb_steel.color.set(p.steel);
        if (matByName.mat_srb_rotor) matByName.mat_srb_rotor.color.set(p.rotor);
        if (matByName.mat_srb_beacon) {
            matByName.mat_srb_beacon.color.set(g);
            setDayEmissive(matByName.mat_srb_beacon, g, 0.32);
            setNightEmissive(matByName.mat_srb_beacon, g, 1.55);
        }
    });

    const basePadGeo = makeLatheProfile([
        [0, 0],
        [L.rPad, 0],
        [L.rPad, L.basePadH * 0.72],
        [L.rPad * 0.96, L.basePadH],
        [0, L.basePadH]
    ], 24);
    const basePad = markNamedPart(makeMesh('srb_base_pad', basePadGeo, matPad));
    animGroup.add(basePad);

    const flangeGeo = makeLatheProfile([
        [0, L.basePadH - 0.01 * S],
        [L.rFlange, L.basePadH - 0.01 * S],
        [L.rFlange, L.basePadH + L.flangeH * 0.58],
        [L.rSkirt + 0.045 * S, L.basePadH + L.flangeH * 0.72],
        [L.rSkirt + 0.045 * S, L.skirtBotY + 0.015 * S],
        [0, L.skirtBotY + 0.015 * S]
    ], 24);
    const matingFlange = markNamedPart(makeMesh('srb_mating_flange', flangeGeo, matSteel));
    animGroup.add(matingFlange);

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.16 * S, 0.11 * S, 0.012 * S, 1, 2.5));
    const boltGeo = makeRoundedBox(0.044 * S, 0.042 * S, 0.044 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI * 2) / 8 + Math.PI / 8;
        const gx = Math.sin(ang) * (L.rSkirt + 0.03 * S);
        const gz = Math.cos(ang) * (L.rSkirt + 0.03 * S);
        const gusset = makeMesh(`srb_base_gusset_${i + 1}`, gussetGeo, matSteel);
        gusset.position.set(gx, L.skirtBotY + 0.055 * S, gz);
        gusset.rotation.y = ang;
        animGroup.add(gusset);

        const bAng = (i * Math.PI * 2) / 8;
        const bx = Math.sin(bAng) * (L.rFlange - 0.045 * S);
        const bz = Math.cos(bAng) * (L.rFlange - 0.045 * S);
        const bolt = makeMesh(`srb_flange_bolt_${i + 1}`, boltGeo, matAblative);
        bolt.position.set(bx, L.basePadH + L.flangeH * 0.68, bz);
        bolt.rotation.y = bAng;
        animGroup.add(bolt);
    }
    gussetGeo.dispose();
    boltGeo.dispose();

    const skirtGeo = makeLatheProfile([
        [0, L.skirtBotY - 0.01 * S],
        [L.rSkirt, L.skirtBotY - 0.01 * S],
        [L.rSkirt, L.skirtBotY + L.skirtH * 0.45],
        [L.rSkirt + 0.012 * S, L.skirtBotY + L.skirtH * 0.48],
        [L.rSkirt + 0.012 * S, L.skirtBotY + L.skirtH * 0.54],
        [L.rSkirt, L.skirtBotY + L.skirtH * 0.57],
        [L.rSkirt, L.skirtTopY + 0.01 * S],
        [0, L.skirtTopY + 0.01 * S]
    ], 24);
    const fwdSkirt = markNamedPart(makeMesh('srb_fwd_skirt', skirtGeo, matShell));
    animGroup.add(fwdSkirt);

    const frustumGeo = makeLatheProfile([
        [0, L.skirtTopY - 0.015 * S],
        [L.rSkirt + 0.018 * S, L.skirtTopY - 0.015 * S],
        [L.rSkirt + 0.018 * S, L.skirtTopY + 0.035 * S],
        [L.rSkirt, L.skirtTopY + 0.045 * S],
        [evalFrustumR(L.skirtTopY + L.frustumH * 0.35), L.skirtTopY + L.frustumH * 0.35],
        [evalFrustumR(L.skirtTopY + L.frustumH * 0.72), L.skirtTopY + L.frustumH * 0.72],
        [L.rFrustumTop, L.frustumTopY],
        [L.rFrustumTop - 0.04 * S, L.frustumTopY + 0.02 * S],
        [0, L.frustumTopY + 0.02 * S]
    ], 24);
    const frustumShell = markNamedPart(makeMesh('srb_frustum_shell', frustumGeo, matShell));
    animGroup.add(frustumShell);

    const bandY0 = L.skirtTopY + L.frustumH * 0.14;
    const bandY1 = L.skirtTopY + L.frustumH * 0.25;
    const lowerBandGeo = makeLatheProfile([
        [0, bandY0],
        [evalFrustumR(bandY0) + 0.011 * S, bandY0],
        [evalFrustumR(bandY1) + 0.011 * S, bandY1],
        [0, bandY1]
    ], 24);
    animGroup.add(makeMesh('srb_roll_band_lower', lowerBandGeo, matBand));

    const bandY2 = L.skirtTopY + L.frustumH * 0.80;
    const bandY3 = L.skirtTopY + L.frustumH * 0.90;
    const upperBandGeo = makeLatheProfile([
        [0, bandY2],
        [evalFrustumR(bandY2) + 0.011 * S, bandY2],
        [evalFrustumR(bandY3) + 0.011 * S, bandY3],
        [0, bandY3]
    ], 24);
    animGroup.add(makeMesh('srb_roll_band_upper', upperBandGeo, matAblative));

    const avionicsBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.38 * S, 0.30 * S, 0.08 * S, 0.036 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' }));
    const avionicsBay = markNamedPart(makeMesh('srb_avionics_bay', avionicsBayGeo, matAblative));
    avionicsBay.position.set(0, L.skirtBotY + L.skirtH * 0.50, L.rSkirt + 0.022 * S);
    animGroup.add(avionicsBay);

    const matTelemetryScreen = makeCanvasDecal('mat_srb_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1621';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SRB-FWD TELEMETRY', 22, 54, w - 44);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('PYRO ARM: SAFE', 22, 104, w - 44);
        ctx2d.fillText('DROGUE: READY', 22, 142, w - 44);
        ctx2d.fillStyle = '#3FB950';
        for (let b = 0; b < 6; b++) {
            const bh = 22 + ((b * 13) % 44);
            ctx2d.fillRect(24 + b * 36, h - 24 - bh, 24, bh);
        }
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('srb_avionics_screen', avionicsBay, matTelemetryScreen, [0.28 * S, 0.20 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const matStencil = makeCanvasDecal('mat_srb_mission_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(16, 18, w - 32, 46);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('SRB-04 // NOSE', 30, 52, w - 60);
        const sq = 28;
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 6; c++) {
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#1E232B' : '#D94E2A';
                ctx2d.fillRect(42 + c * sq, 84 + r * sq, sq, sq);
            }
        }
    }, { width: 256, height: 160, transparent: true });
    mountSurfaceDecal('srb_mission_stencil', frustumShell, matStencil, [0.42 * S, 0.24 * S], {
        face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    const gaugePodGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.14, 0],
        [L.rGauge * 1.14, 0.06 * S],
        [L.rGauge, 0.08 * S],
        [0, 0.08 * S]
    ], 18);
    const gaugeHousing = markNamedPart(makeMesh('srb_gauge_housing', gaugePodGeo, matSteel));
    gaugeHousing.rotation.z = -Math.PI * 0.5;
    gaugeHousing.position.set(L.rSkirt - 0.02 * S, L.skirtBotY + L.skirtH * 0.72, 0.22 * S);
    animGroup.add(gaugeHousing);

    const matGaugeDial = makeCanvasDecal('mat_srb_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('PSI', w * 0.38, h * 0.78, w * 0.36);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('srb_gauge_dial', gaugeHousing, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const portGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.04 * S],
        [0.115 * S, 0.04 * S],
        [0.115 * S, 0.16 * S],
        [0.08 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`srb_pipe_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matSteel));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rSkirt - 0.02 * S), L.portY, 0);
        animGroup.add(port);
    }
    portGeo.dispose();

    const racewayPts = [
        [0, L.skirtBotY + 0.04 * S, -(L.rSkirt + 0.035 * S)],
        [0, L.skirtTopY, -(L.rSkirt + 0.035 * S)],
        [0, L.skirtTopY + L.frustumH * 0.48, -(evalFrustumR(L.skirtTopY + L.frustumH * 0.48) + 0.03 * S)],
        [0, L.frustumTopY - 0.06 * S, -(evalFrustumR(L.frustumTopY - 0.06 * S) + 0.024 * S)]
    ];
    const racewaySpine = markNamedPart(makeMesh('srb_raceway_spine', makeTaperedTube(racewayPts, 0.046 * S, 16, 8, { profile: 'rect', aspect: 0.72, normalHint: [0, 0, -1] }), matAblative));
    animGroup.add(racewaySpine);

    const clampGeo = makeRoundedBox(0.14 * S, 0.045 * S, 0.085 * S, 0.009 * S, 1, 2.5);
    const clampYs = [L.skirtBotY + L.skirtH * 0.45, L.skirtTopY + L.frustumH * 0.28, L.skirtTopY + L.frustumH * 0.68];
    clampYs.forEach((cy, idx) => {
        const rHere = cy <= L.skirtTopY ? L.rSkirt : evalFrustumR(cy);
        const clampMesh = makeMesh(`srb_raceway_clamp_${idx + 1}`, clampGeo, matSteel);
        clampMesh.position.set(0, cy, -(rHere + 0.02 * S));
        animGroup.add(clampMesh);
    });
    clampGeo.dispose();

    const jBox = makeMesh('srb_raceway_box', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.12 * S, 0.018 * S, 2, 2.5)), matSteel);
    jBox.position.set(0, L.skirtBotY + 0.18 * S, -(L.rSkirt + 0.025 * S));
    animGroup.add(jBox);

    const rotorCoreGeo = makeLatheProfile([
        [0, L.frustumTopY - 0.01 * S],
        [L.rFrustumTop - 0.05 * S, L.frustumTopY - 0.01 * S],
        [L.rFrustumTop - 0.05 * S, L.capBotY + 0.02 * S],
        [0, L.capBotY + 0.02 * S]
    ], 18);
    animGroup.add(makeMesh('srb_rotor_spindle', rotorCoreGeo, matAblative));

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(14, L.rRotor, L.rRotor * 0.86, 0.44), L.collarH * 0.62, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    cogGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('srb_rotor_ring', cogGeo, matRotor)));
    cogGeo.dispose();

    const hubCollarGeo = makeLatheProfile([
        [0, -L.collarH * 0.46],
        [L.rRotor * 0.84, -L.collarH * 0.46],
        [L.rRotor * 0.84, L.collarH * 0.46],
        [0, L.collarH * 0.46]
    ], 18);
    rotorPivot.add(makeMesh('srb_rotor_hub', hubCollarGeo, matRotor));
    hubCollarGeo.dispose();

    const lugGeo = makeRoundedBox(0.052 * S, 0.052 * S, 0.072 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6;
        const lug = makeMesh(`srb_rotor_lug_${i + 1}`, lugGeo, matRotor);
        lug.position.set(Math.sin(ang) * (L.rRotor * 0.88), 0, Math.cos(ang) * (L.rRotor * 0.88));
        lug.rotation.y = ang;
        rotorPivot.add(lug);
    }
    lugGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, L.capBotY - 0.012 * S],
        [L.rCapBase, L.capBotY - 0.012 * S],
        [L.rCapBase, L.capBotY + L.capH * 0.18],
        [L.rCapBase * 0.88, L.capBotY + L.capH * 0.48],
        [L.rCapBase * 0.60, L.capBotY + L.capH * 0.78],
        [L.rCapBase * 0.30, L.capBotY + L.capH * 0.94],
        [0, L.capTopY]
    ], 24);
    const noseCap = markNamedPart(makeMesh('srb_nose_cap', capGeo, matAblative));
    animGroup.add(noseCap);

    const noseCollarGeo = makeLatheProfile([
        [0, L.capBotY - 0.008 * S],
        [L.rCapBase + 0.018 * S, L.capBotY - 0.008 * S],
        [L.rCapBase + 0.018 * S, L.capBotY + 0.042 * S],
        [0, L.capBotY + 0.042 * S]
    ], 20);
    animGroup.add(makeMesh('srb_nose_collar', noseCollarGeo, matSteel));

    const apexBeaconGeo = makeLatheProfile([
        [0, L.capTopY - 0.025 * S],
        [0.072 * S, L.capTopY - 0.025 * S],
        [0.064 * S, L.capTopY + 0.025 * S],
        [0, L.capTopY + 0.045 * S]
    ], 14);
    animGroup.add(makeMesh('srb_apex_beacon', apexBeaconGeo, matGlow, false));

    if (hasSepMotors) {
        const bsmY = L.skirtTopY + L.frustumH * 0.50;
        const rBsm = evalFrustumR(bsmY);
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, 0.16 * S, 0.024 * S, 2, 2.5));
        const nozzleGeo = makeLatheProfile([
            [0, 0],
            [0.058 * S, 0],
            [0.042 * S, 0.065 * S],
            [0.052 * S, 0.12 * S],
            [0, 0.12 * S]
        ], 14);
        const collarBsmGeo = makeRoundedBox(0.16 * S, 0.06 * S, 0.12 * S, 0.012 * S, 1, 2.5);
        const bsmAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        bsmAngles.forEach((ang, idx) => {
            const podGroup = new THREE.Group();
            podGroup.name = `srb_bsm_group_${idx + 1}`;
            podGroup.position.set(Math.sin(ang) * (rBsm + 0.025 * S), bsmY, Math.cos(ang) * (rBsm + 0.025 * S));
            podGroup.rotation.y = ang;

            const podMesh = makeMesh(`srb_bsm_pod_${idx + 1}`, podGeo, matSteel);
            podMesh.rotation.x = -0.26;
            podGroup.add(podMesh);

            const collarMesh = makeMesh(`srb_bsm_collar_${idx + 1}`, collarBsmGeo, matBand);
            collarMesh.position.set(0, -0.02 * S, -0.045 * S);
            podGroup.add(collarMesh);

            const nozzleMesh = makeMesh(`srb_bsm_nozzle_${idx + 1}`, nozzleGeo, matAblative);
            nozzleMesh.position.set(0, 0.12 * S, 0.03 * S);
            nozzleMesh.rotation.x = 0.24;
            podGroup.add(nozzleMesh);

            animGroup.add(podGroup);
        });
        podGeo.dispose();
        nozzleGeo.dispose();
        collarBsmGeo.dispose();
    }

    if (hasAerospike) {
        const probeGeo = makeLatheProfile([
            [0, L.capTopY - 0.02 * S],
            [L.rProbe * 1.8, L.capTopY - 0.02 * S],
            [L.rProbe * 1.3, L.capTopY + L.probeH * 0.14],
            [L.rProbe, L.capTopY + L.probeH * 0.45],
            [L.rProbe * 1.65, L.capTopY + L.probeH * 0.48],
            [L.rProbe * 1.65, L.capTopY + L.probeH * 0.54],
            [L.rProbe * 0.72, L.capTopY + L.probeH * 0.58],
            [L.rProbe * 0.46, L.capTopY + L.probeH * 0.90],
            [0, L.tipY]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('srb_aerospike_probe', probeGeo, matSteel)));

        const tipLampGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
        const tipLamp = makeMesh('srb_probe_beacon', tipLampGeo, matGlow, false);
        tipLamp.position.set(0, L.tipY + 0.012 * S, 0);
        animGroup.add(tipLamp);
        tipLampGeo.dispose();

        const antY = L.skirtTopY + L.frustumH * 0.68;
        const rAnt = evalFrustumR(antY);
        const antBase = makeMesh('srb_telemetry_ant_base', makeRoundedBox(0.09 * S, 0.08 * S, 0.07 * S, 0.012 * S, 1, 2.5), matAblative);
        antBase.position.set(-(rAnt + 0.02 * S), antY, 0.04 * S);
        const antBlade = makeMesh('srb_telemetry_ant_blade', makeRoundedBox(0.024 * S, 0.24 * S, 0.075 * S, 0.006 * S, 1, 2.5), matSteel);
        antBlade.position.set(-(rAnt + 0.055 * S), antY + 0.09 * S, 0.04 * S);
        antBlade.rotation.z = 0.22;
        animGroup.add(antBase, antBlade);
    }

    addSocket('port_a', animGroup, [-(L.rSkirt + 0.14 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rSkirt + 0.14 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('nose_tip_fx', animGroup, [0, L.tipY + (hasAerospike ? 0.045 * S : 0.05 * S), 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([basePad, matingFlange, fwdSkirt], { name: 'col_srb_skirt', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([frustumShell, noseCap], { name: 'col_srb_frustum', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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
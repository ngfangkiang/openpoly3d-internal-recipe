// Asset: retractable_landing_strut | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Telescoping Oleo + Drive Cog

export const meta = {
    id: 'retractable_landing_strut',
    name: 'Retractable Landing Strut',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retractable_mechanism', 'hydraulic_suspension', 'pipe_ports'],
    sceneTags: ['landing_gear', 'strut', 'hydraulic', 'spacecraft', 'machinery', 'aerospace', 'sci_fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'hazard_industrial', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        strutHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.20, step: 0.05 },
        retractRatio: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 0.85, step: 0.05 },
        hasAeroFairing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Titanium Extended',
            values: { colorway: 'orbital_titanium', accentColor: '', strutHeight: 1.85, retractRatio: 0.0, hasAeroFairing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Hazard Bare Strut',
            values: { colorway: 'hazard_industrial', accentColor: '', strutHeight: 1.55, retractRatio: 0.25, hasAeroFairing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Lander Long Strut',
            values: { colorway: 'orbital_titanium', accentColor: '#FF9E2C', strutHeight: 2.20, retractRatio: 0.0, hasAeroFairing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Retracting Telemetry',
            values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', strutHeight: 1.95, retractRatio: 0.40, hasAeroFairing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Exposed Service Frame',
            values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', strutHeight: 1.75, retractRatio: 0.15, hasAeroFairing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_docking_clamp', 'hydraulics_pump_skid', 'lunar_lander_thruster_pod', 'cargo_bay_gantry_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCurvedPatch, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'hazard_industrial', 'stealth_carbon'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const strutHeight = clamp(options.strutHeight, 1.55, 2.20, 1.85);
    const retractRatio = clamp(options.retractRatio, 0.0, 0.85, 0.0);
    const hasAeroFairing = options.hasAeroFairing !== undefined ? Boolean(options.hasAeroFairing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, strutHeight, retractRatio, hasAeroFairing, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_titanium: {
            bulkhead: '#CFD8E3', frame: '#3A424E', chrome: '#DCE6F0',
            gear: '#D4A24C', rubber: '#262B32', stripe: '#E07A2F', glow: '#00E5FF'
        },
        hazard_industrial: {
            bulkhead: '#E2A832', frame: '#333A44', chrome: '#CED8E2',
            gear: '#B8C4D0', rubber: '#23272E', stripe: '#C93B4B', glow: '#FF9E2C'
        },
        stealth_carbon: {
            bulkhead: '#454D5A', frame: '#262B34', chrome: '#B8C4D0',
            gear: '#C89B46', rubber: '#1E2229', stripe: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = strutHeight * S;
    const padH = 0.16 * S;
    const bulkheadH = 0.28 * S;
    const trunnionY = totalH - bulkheadH * 0.55;
    const columnSpan = trunnionY - padH;
    const upperLen = columnSpan * 0.56;
    const lowerLen = columnSpan * 0.44;
    const oleoStroke = lowerLen * 0.36;

    const L = strictLayout({
        S,
        totalH,
        padH,
        bulkheadW: 0.78 * S,
        bulkheadH,
        bulkheadD: 0.86 * S,
        trunnionY,
        upperLen,
        lowerLen,
        oleoStroke,
        compressY: retractRatio * oleoStroke * 0.65,
        retractRad: retractRatio * (68 * Math.PI / 180),
        rOuterCyl: 0.115 * S,
        rChromeRod: 0.068 * S,
        rGear: 0.175 * S,
        rPad: 0.34 * S,
        rTank: 0.088 * S,
        rGauge: 0.072 * S,
        gearX: 0.43 * S,
        braceZ: 0.34 * S,
        braceFwdZ: 0.32 * S,
        braceSideX: 0.22 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBulkhead = makeMat('mat_strut_bulkhead', 'primary_surface', {
        color: pal.bulkhead, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_strut_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.80,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matChrome = makeMat('mat_strut_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_strut_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_strut_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matStripe = makeMat('mat_strut_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.42, metalness: 0.14
    });
    const matGlass = makeMat('mat_strut_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_strut_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_strut_bulkhead) matByName.mat_strut_bulkhead.color.set(p.bulkhead);
        if (matByName.mat_strut_frame) matByName.mat_strut_frame.color.set(p.frame);
        if (matByName.mat_strut_chrome) matByName.mat_strut_chrome.color.set(p.chrome);
        if (matByName.mat_strut_gear) matByName.mat_strut_gear.color.set(p.gear);
        if (matByName.mat_strut_rubber) matByName.mat_strut_rubber.color.set(p.rubber);
        if (matByName.mat_strut_stripe) matByName.mat_strut_stripe.color.set(p.stripe);
        if (matByName.mat_strut_beacon) {
            matByName.mat_strut_beacon.color.set(g);
            setDayEmissive(matByName.mat_strut_beacon, g, 0.28);
            setNightEmissive(matByName.mat_strut_beacon, g, 1.55);
        }
    });

    // --- 1. Upper Fuselage Trunnion Bulkhead (Static Host on animGroup) ---
    const bulkheadY = L.trunnionY + L.bulkheadH * 0.35;
    const bulkheadMain = markNamedPart(makeMesh(
        'strut_bulkhead_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bulkheadW, L.bulkheadH, L.bulkheadD, 0.032 * S, 2, L.smooth)),
        matBulkhead
    ));
    bulkheadMain.position.set(0, bulkheadY, 0);
    animGroup.add(bulkheadMain);

    const topRecess = makeMesh(
        'strut_bulkhead_top_recess',
        makeRecessedPanel(L.bulkheadW * 0.68, 0.045 * S, L.bulkheadD * 0.68, 0.055 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }),
        matFrame
    );
    topRecess.position.set(0, bulkheadY + L.bulkheadH * 0.5 + 0.014 * S, 0);
    animGroup.add(topRecess);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.024 * S, 0.030 * S], [0, 0.030 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 0, 1]) {
            const bolt = makeMesh(`strut_mount_bolt_${sx > 0 ? 'l' : 'r'}_${sz + 1}`, boltGeo, matChrome);
            bolt.position.set(sx * L.bulkheadW * 0.41, bulkheadY + L.bulkheadH * 0.5 - 0.004 * S, sz * L.bulkheadD * 0.36);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const lugPts = [
        [-0.14 * S, 0.14 * S], [0.14 * S, 0.14 * S],
        [0.11 * S, -0.06 * S], [0.07 * S, -0.11 * S],
        [-0.07 * S, -0.11 * S], [-0.11 * S, -0.06 * S]
    ];
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.055 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`strut_trunnion_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matFrame);
        lug.position.set(sx * (L.rOuterCyl + 0.045 * S), L.trunnionY, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const axleGeo = makeLatheProfile([
        [0, -0.26 * S], [0.048 * S, -0.26 * S], [0.056 * S, -0.24 * S],
        [0.056 * S, 0.24 * S], [0.048 * S, 0.26 * S], [0, 0.26 * S]
    ], 14);
    axleGeo.rotateZ(-Math.PI * 0.5);
    const trunnionAxle = makeMesh('strut_trunnion_axle', axleGeo, matChrome);
    trunnionAxle.position.set(0, L.trunnionY, 0);
    animGroup.add(trunnionAxle);
    axleGeo.dispose();

    // Rear Hydraulic Quick-Disconnect Flanges (port_a, port_b) & Stencil
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.025 * S], [0.048 * S, 0.025 * S],
        [0.048 * S, 0.11 * S], [0.062 * S, 0.11 * S], [0.062 * S, 0.13 * S], [0, 0.13 * S]
    ], 12);
    flangeGeo.rotateX(-Math.PI * 0.5);
    for (const [idx, sx] of [-1, 1].entries()) {
        const port = makeMesh(`strut_port_flange_${idx === 0 ? 'a' : 'b'}`, flangeGeo, matFrame);
        port.position.set(sx * 0.19 * S, bulkheadY, -L.bulkheadD * 0.5 + 0.01 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const matStencil = makeCanvasDecal('mat_strut_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -h; i < w + h; i += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 18, 0);
            ctx2d.lineTo(i - 18, h * 0.24); ctx2d.lineTo(i - 36, h * 0.24);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8EFF7';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LG-04 HYD', w * 0.5, h * 0.62, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('3200 PSI MAX', w * 0.5, h * 0.86, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.55 });
    mountSurfaceDecal('strut_hazard_stencil', bulkheadMain, matStencil, [0.30 * S, 0.15 * S], {
        face: '-z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Asymmetric -X Nitrogen Accumulator Reservoir + Circular Pressure Gauge
    const tankGeo = makeLatheProfile([
        [0, -0.20 * S], [L.rTank * 0.72, -0.185 * S], [L.rTank, -0.14 * S],
        [L.rTank, 0.14 * S], [L.rTank * 0.72, 0.185 * S], [0.032 * S, 0.205 * S],
        [0.032 * S, 0.24 * S], [0, 0.24 * S]
    ], 14);
    const accumTank = markNamedPart(makeMesh('strut_accumulator_tank', tankGeo, matStripe));
    accumTank.position.set(-L.bulkheadW * 0.5 - L.rTank * 0.82, bulkheadY - 0.02 * S, -0.06 * S);
    animGroup.add(accumTank);
    tankGeo.dispose();

    const tankClamp = makeMesh('strut_accumulator_clamp', makeRoundedBox(0.14 * S, 0.06 * S, 0.20 * S, 0.012 * S, 1, 2.5), matFrame);
    tankClamp.position.set(-L.bulkheadW * 0.5 - 0.03 * S, bulkheadY, -0.06 * S);
    animGroup.add(tankClamp);

    const hoseGeo = makeTaperedTube([
        [-L.bulkheadW * 0.5 - L.rTank * 0.82, bulkheadY + 0.20 * S, -0.06 * S],
        [-L.bulkheadW * 0.5 - L.rTank * 0.78, bulkheadY + 0.27 * S, -0.14 * S],
        [-L.bulkheadW * 0.42, bulkheadY + 0.14 * S, -0.24 * S],
        [-0.22 * S, bulkheadY + 0.04 * S, -0.26 * S]
    ], 0.018 * S, 12, 8);
    animGroup.add(makeMesh('strut_hydraulic_hose', hoseGeo, matRubber));
    hoseGeo.dispose();

    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.045 * S], [L.rGauge * 0.92, 0.052 * S], [0, 0.052 * S]
    ], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('strut_gauge_housing', gaugeGeo, matFrame);
    gaugeBody.position.set(-L.bulkheadW * 0.5 - 0.02 * S, bulkheadY + 0.02 * S, 0.18 * S);
    gaugeBody.rotation.y = -Math.PI * 0.5;
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_strut_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE6F0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.22); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#E8EFF7';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const dialDiam = L.rGauge * 1.72;
    mountSurfaceDecal('strut_gauge_dial', gaugeBody, matGaugeDial, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.009 * S, 8, 16);
    const gaugeBezel = makeMesh('strut_gauge_bezel', gaugeBezelGeo, matGear);
    gaugeBezel.position.set(-L.bulkheadW * 0.5 - 0.072 * S, bulkheadY + 0.02 * S, 0.18 * S);
    gaugeBezel.rotation.y = -Math.PI * 0.5;
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    // Asymmetric +X Rotary Retraction Gearbox & Drive Cog (rotary_mechanism core pivot)
    const gearbox = makeMesh('strut_gearbox_casing', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.34 * S, 0.024 * S, 2, 2.5)), matFrame);
    gearbox.position.set(L.bulkheadW * 0.5 + 0.02 * S, L.trunnionY + 0.04 * S, 0);
    animGroup.add(gearbox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX + 0.055 * S, L.trunnionY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.058 * S, 0.009 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('strut_drive_cog', cogGeo, matGear)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.046 * S], [0.068 * S, -0.046 * S], [0.068 * S, 0.046 * S], [0, 0.046 * S]
    ], 12);
    hubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('strut_drive_hub', hubGeo, matFrame));
    hubGeo.dispose();

    const beaconBase = makeMesh('strut_lock_beacon_base', makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.024 * S], [0.032 * S, 0.034 * S], [0, 0.034 * S]
    ], 10), matFrame);
    beaconBase.position.set(L.bulkheadW * 0.34, bulkheadY + L.bulkheadH * 0.5 - 0.005 * S, L.bulkheadD * 0.32);
    const beaconBulb = makeMesh('strut_lock_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(L.bulkheadW * 0.34, bulkheadY + L.bulkheadH * 0.5 + 0.042 * S, L.bulkheadD * 0.32);
    animGroup.add(beaconBase, beaconBulb);

    // --- 2. Articulated Retracting Main Strut Column ---
    const strutRetractPivot = markNamedPart(mountPivotAtLocal('strut_retract_pivot', animGroup, [0, L.trunnionY, 0], {
        role: 'landing_strut_hinge', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 5] }
    }));
    const strutRetractOffset = makeOffsetGroup(strutRetractPivot, 'strut_retract_offset', { rot: [-L.retractRad, 0, 0] });

    const upperCylGeo = makeLatheProfile([
        [0, 0.075 * S], [L.rOuterCyl * 0.96, 0.075 * S], [L.rOuterCyl * 1.12, 0.02 * S],
        [L.rOuterCyl * 1.05, -0.09 * S], [L.rOuterCyl, -0.14 * S],
        [L.rOuterCyl, -L.upperLen * 0.46], [L.rOuterCyl * 1.14, -L.upperLen * 0.49],
        [L.rOuterCyl * 1.14, -L.upperLen * 0.56], [L.rOuterCyl * 0.98, -L.upperLen * 0.60],
        [L.rOuterCyl * 0.98, -L.upperLen * 0.92], [L.rOuterCyl * 1.12, -L.upperLen * 0.95],
        [L.rOuterCyl * 1.12, -L.upperLen], [0, -L.upperLen]
    ], 18);
    const upperBarrel = markNamedPart(makeMesh('strut_oleo_upper_barrel', upperCylGeo, matBulkhead));
    strutRetractOffset.add(upperBarrel);
    upperCylGeo.dispose();

    const collarStripeGeo = makeLatheProfile([
        [0, -0.035 * S], [L.rOuterCyl * 1.08, -0.035 * S], [L.rOuterCyl * 1.08, 0.035 * S], [0, 0.035 * S]
    ], 16);
    const collarStripe = makeMesh('strut_oleo_collar_band', collarStripeGeo, matStripe);
    collarStripe.position.set(0, -L.upperLen * 0.30, 0);
    strutRetractOffset.add(collarStripe);
    collarStripeGeo.dispose();

    const clevisBridge = makeMesh('strut_trunnion_yoke', bakeConvexEdgeHighlight(makeRoundedBox(L.rOuterCyl * 2.25, 0.14 * S, 0.18 * S, 0.022 * S, 2, 2.5)), matFrame);
    clevisBridge.position.set(0, 0.01 * S, 0);
    strutRetractOffset.add(clevisBridge);

    // Optional Aerodynamic Gear-Bay Fairing Shield (Structure Knob)
    if (hasAeroFairing) {
        const fairingH = L.upperLen * 0.88;
        const fairingGeo = makeCurvedPatch(0.38 * S, fairingH, 0.032 * S, 1.35, 0.25, { segX: 10, segY: 8, oval: 0.35 });
        const fairing = markNamedPart(makeMesh('strut_aero_fairing', fairingGeo, matBulkhead));
        fairing.position.set(0, -L.upperLen * 0.50, L.rOuterCyl + 0.055 * S);
        strutRetractOffset.add(fairing);
        fairingGeo.dispose();

        const fairingTrimGeo = makeRoundedBox(0.065 * S, fairingH * 0.78, 0.022 * S, 0.008 * S, 1, 2.5);
        const fairingSpine = makeMesh('strut_fairing_spine', fairingTrimGeo, matStripe);
        fairingSpine.position.set(0, -L.upperLen * 0.50, L.rOuterCyl + 0.078 * S);
        strutRetractOffset.add(fairingSpine);
        fairingTrimGeo.dispose();

        const clampGeo = makeRoundedBox(0.16 * S, 0.048 * S, 0.11 * S, 0.010 * S, 1, 2.5);
        for (const [idx, frac] of [0.24, 0.76].entries()) {
            const fClamp = makeMesh(`strut_fairing_clamp_${idx + 1}`, clampGeo, matFrame);
            fClamp.position.set(0, -L.upperLen * frac, L.rOuterCyl + 0.015 * S);
            strutRetractOffset.add(fClamp);
        }
        clampGeo.dispose();
    }

    // Telescoping Hydraulic Retraction Actuator & Forward Drag-Brace Damper (look_at_pair)
    buildTelescopingPiston(
        'retract_actuator',
        animGroup, [0, bulkheadY - L.bulkheadH * 0.38, -L.braceZ],
        strutRetractOffset, [0, -L.upperLen * 0.58, -L.rOuterCyl * 0.94],
        [0.054 * S, 0.032 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.025 * S, maxStrokeRatio: 0.78 }
    );

    buildTelescopingPiston(
        'drag_brace_damper',
        animGroup, [L.braceSideX, bulkheadY - L.bulkheadH * 0.38, L.braceFwdZ],
        strutRetractOffset, [L.rOuterCyl * 0.85, -L.upperLen * 0.74, L.rOuterCyl * 0.45],
        [0.038 * S, 0.023 * S],
        { cylinder: matBulkhead, rod: matChrome },
        { embed: 0.022 * S, maxStrokeRatio: 0.78 }
    );

    // --- 3. Lower Oleo Suspension Slide (Prismatic Slide) ---
    const oleoSlidePivot = markNamedPart(mountPivotAtLocal('oleo_slide_pivot', strutRetractOffset, [0, -L.upperLen, 0], {
        role: 'oleo_suspension', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.oleoStroke] }, defaultOpenRatio: 0
    }));
    const oleoSlideOffset = makeOffsetGroup(oleoSlidePivot, 'oleo_slide_offset', { pos: [0, L.compressY, 0] });

    const chromeRodGeo = makeLatheProfile([
        [0, 0.24 * S], [L.rChromeRod, 0.24 * S],
        [L.rChromeRod, -L.lowerLen * 0.86],
        [L.rChromeRod * 1.24, -L.lowerLen * 0.88],
        [L.rChromeRod * 1.24, -L.lowerLen], [0, -L.lowerLen]
    ], 16);
    const chromeRod = markNamedPart(makeMesh('strut_oleo_chrome_rod', chromeRodGeo, matChrome));
    oleoSlideOffset.add(chromeRod);
    chromeRodGeo.dispose();

    const bellowsGeo = makeLatheProfile([
        [0, 0.015 * S], [L.rChromeRod * 1.38, 0.015 * S],
        [L.rChromeRod * 1.22, -0.025 * S], [L.rChromeRod * 1.40, -0.065 * S],
        [L.rChromeRod * 1.22, -0.105 * S], [L.rChromeRod * 1.38, -0.145 * S],
        [L.rChromeRod * 1.15, -0.175 * S], [0, -0.175 * S]
    ], 16);
    const dustBellows = makeMesh('strut_rubber_bellows', bellowsGeo, matRubber);
    oleoSlideOffset.add(dustBellows);
    bellowsGeo.dispose();

    // Torque Scissor Links (Mounted on -Z aft of oleo column)
    const linkPts = [
        [-0.032 * S, 0.02 * S], [0.032 * S, 0.02 * S],
        [0.024 * S, -0.24 * S], [-0.024 * S, -0.24 * S]
    ];
    const linkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(linkPts, 0.044 * S, 0.007 * S, { axis: 'x', bevelSegments: 1 }));
    const scissorUpper = makeMesh('strut_scissor_upper', linkGeo, matFrame);
    scissorUpper.position.set(0, -L.upperLen * 0.90, -L.rOuterCyl * 0.96);
    scissorUpper.rotation.x = 0.62;
    strutRetractOffset.add(scissorUpper);

    const scissorLower = makeMesh('strut_scissor_lower', linkGeo, matFrame);
    scissorLower.position.set(0, -L.lowerLen * 0.78, -L.rChromeRod * 1.18);
    scissorLower.rotation.x = Math.PI - 0.62;
    oleoSlideOffset.add(scissorLower);
    linkGeo.dispose();

    const scissorPinGeo = makeLatheProfile([
        [0, -0.048 * S], [0.022 * S, -0.048 * S], [0.022 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    scissorPinGeo.rotateZ(-Math.PI * 0.5);
    const scissorPin = makeMesh('strut_scissor_pin', scissorPinGeo, matGear);
    scissorPin.position.set(0, -L.lowerLen * 0.36, -L.rOuterCyl * 1.85);
    oleoSlideOffset.add(scissorPin);
    scissorPinGeo.dispose();

    const ankleYoke = makeMesh('strut_ankle_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.18 * S, 0.022 * S, 2, 2.5)), matFrame);
    ankleYoke.position.set(0, -L.lowerLen + 0.015 * S, 0);
    oleoSlideOffset.add(ankleYoke);

    // --- 4. Articulated Heavy Landing Footpad (Gimbal Pivot) ---
    const footpadPivot = markNamedPart(mountPivotAtLocal('footpad_pivot', oleoSlideOffset, [0, -L.lowerLen, 0], {
        role: 'footpad_gimbal', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-22, 22], z: [-22, 22] }
    }));
    const footpadOffset = makeOffsetGroup(footpadPivot, 'footpad_offset', { rot: [L.retractRad * 0.85, 0, 0] });

    const dishGeo = makeLatheProfile([
        [0, -L.padH + 0.026 * S],
        [L.rPad * 0.86, -L.padH + 0.026 * S],
        [L.rPad, -L.padH + 0.062 * S],
        [L.rPad * 0.94, -L.padH + 0.115 * S],
        [L.rPad * 0.54, -0.020 * S],
        [L.rPad * 0.36, 0.018 * S],
        [0, 0.018 * S]
    ], 16);
    const footDish = markNamedPart(makeMesh('strut_footpad_dish', dishGeo, matBulkhead));
    footpadOffset.add(footDish);
    dishGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.088 * S, L.rPad * 0.62, 0.009 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const gusset = makeMesh(`strut_footpad_gusset_${i + 1}`, gussetGeo, matFrame);
        gusset.position.set(Math.sin(ang) * L.rPad * 0.48, -L.padH * 0.42, Math.cos(ang) * L.rPad * 0.48);
        gusset.rotation.y = ang;
        gusset.rotation.x = 0.22;
        footpadOffset.add(gusset);
    }
    gussetGeo.dispose();

    const treadGeo = makeRoundedBox(0.14 * S, 0.036 * S, 0.14 * S, 0.010 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const tread = makeMesh(`strut_footpad_tread_${i + 1}`, treadGeo, matRubber);
        tread.position.set(Math.sin(ang) * L.rPad * 0.56, -L.padH + 0.018 * S, Math.cos(ang) * L.rPad * 0.56);
        tread.rotation.y = ang;
        footpadOffset.add(tread);
    }
    treadGeo.dispose();

    // Localized Touchdown Proximity Beacons & Forward Optical Rangefinder
    const podGeo = makeRoundedBox(0.068 * S, 0.046 * S, 0.062 * S, 0.010 * S, 1, 2.5);
    const ledGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const pod = makeMesh(`strut_beacon_pod_${sx > 0 ? 'l' : 'r'}`, podGeo, matFrame);
        pod.position.set(sx * L.rPad * 0.84, -L.padH + 0.088 * S, 0);
        const led = makeMesh(`strut_touchdown_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
        led.position.set(sx * L.rPad * 0.90, -L.padH + 0.092 * S, 0);
        footpadOffset.add(pod, led);
    }
    podGeo.dispose();
    ledGeo.dispose();

    const sensorBody = makeMesh('strut_rangefinder_body', makeRoundedBox(0.11 * S, 0.056 * S, 0.075 * S, 0.012 * S, 1, 2.5), matFrame);
    sensorBody.position.set(0, -L.padH + 0.095 * S, L.rPad * 0.78);
    const sensorLens = makeMesh('strut_rangefinder_lens', makeRoundedBox(0.072 * S, 0.030 * S, 0.016 * S, 0.005 * S, 1, 2.4), matGlass, false);
    sensorLens.position.set(0, -L.padH + 0.095 * S, L.rPad * 0.78 + 0.036 * S);
    footpadOffset.add(sensorBody, sensorLens);

    // --- 5. Sockets & Analytical Colliders ---
    addSocket('port_a', animGroup, [-0.19 * S, bulkheadY, -L.bulkheadD * 0.5 - 0.12 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.19 * S, bulkheadY, -L.bulkheadD * 0.5 - 0.12 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', footpadOffset, [0, -L.padH, 0], [0, 0, 0], { accepts: ['vfx_impact', 'prop_small'] });

    addAutoCollider([bulkheadMain, accumTank, gearbox], { name: 'col_strut_bulkhead', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([upperBarrel, chromeRod], { name: 'col_strut_column', type: 'capsule', axis: 'y', parentNode: strutRetractOffset, layer: 'mechanism' });
    addAutoCollider(footpadOffset, { name: 'col_strut_footpad', type: 'box', parentNode: footpadOffset, layer: 'mechanism' });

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
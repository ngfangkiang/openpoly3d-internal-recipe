// Asset: orbital_laser_satellite | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'orbital_laser_satellite',
    name: 'Orbital Laser Satellite',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'orbital_weapon', 'pipe_ports'],
    sceneTags: ['satellite', 'orbital', 'laser', 'space', 'scifi', 'turret', 'solar'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_gold', options: ['orbital_gold', 'stealth_obsidian', 'deep_space_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        solarPanelPairs: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCommsArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Gold Standard', values: { colorway: 'orbital_gold', accentColor: '', solarPanelPairs: 2, hasCommsArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Recon Sat', values: { colorway: 'stealth_obsidian', accentColor: '', solarPanelPairs: 1, hasCommsArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Array Platform', values: { colorway: 'deep_space_white', accentColor: '', solarPanelPairs: 3, hasCommsArray: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Orbital Strike Active', values: { colorway: 'orbital_gold', accentColor: '#00E5FF', solarPanelPairs: 2, hasCommsArray: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stealth Wide-Wing', values: { colorway: 'stealth_obsidian', accentColor: '#FF3B6B', solarPanelPairs: 3, hasCommsArray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_comms_relay', 'space_docking_collar', 'deep_space_ion_probe', 'planetary_defense_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_gold', 'stealth_obsidian', 'deep_space_white'], 'orbital_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const solarPanelPairs = clampInt(options.solarPanelPairs, 1, 3, 2);
    const hasCommsArray = options.hasCommsArray !== undefined ? Boolean(options.hasCommsArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, solarPanelPairs, hasCommsArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_gold: { hull: '#DCE4EC', foil: '#D4A24C', frame: '#3A414A', machined: '#B8C4D0', solar: '#1E3A6E', radiator: '#252A32', glow: '#00E5FF' },
        stealth_obsidian: { hull: '#2E3440', foil: '#525B6B', frame: '#1E222A', machined: '#7A8494', solar: '#162844', radiator: '#1A1E24', glow: '#FF3B6B' },
        deep_space_white: { hull: '#EEF5FB', foil: '#C98E3A', frame: '#4A5260', machined: '#C8D2DC', solar: '#224888', radiator: '#2A303A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        solarPanelPairs,
        hasCommsArray,
        busCenterY: 1.05 * S,
        busW: 0.92 * S,
        busH: 0.78 * S,
        busD: 1.38 * S,
        rFoilCollar: 0.56 * S,
        ringZ: 0.16 * S,
        rRingOuter: 0.72 * S,
        rRingInner: 0.58 * S,
        turretBaseY: 0.62 * S,
        turretZ: 0.44 * S,
        trunnionDropY: 0.24 * S,
        barrelLen: 0.76 * S,
        rBarrel: 0.13 * S,
        recoilStroke: 0.12 * S,
        solarMountX: 0.49 * S,
        solarMountZ: -0.24 * S,
        panelLen: 0.62 * S,
        panelW: 0.52 * S,
        panelGap: 0.055 * S,
        rThruster: 0.26 * S,
        rDish: 0.30 * S
    });

    const matHull = makeMat('mat_sat_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFoil = makeMat('mat_sat_foil', 'secondary_trim', {
        color: pal.foil, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
        microKind: 'cloth_fold'
    });
    const matFrame = makeMat('mat_sat_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'panel_lines'
    });
    const matMachined = makeMat('mat_sat_machined', 'metal_hardware', {
        color: pal.machined, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matSolarFrame = makeMat('mat_sat_solar_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matSolarCell = makeMat('mat_sat_solar_cell', 'secondary_trim', {
        color: pal.solar, roughness: 0.14, metalness: 0.42, hdrMetalness: 0.68,
        aoAxis: 'radial_x', microKind: 'carbon_weave'
    });
    const matRadiator = makeMat('mat_sat_radiator', 'stone_mineral', {
        color: pal.radiator, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matLens = makeMat('mat_sat_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sat_laser_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_sat_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = pal.foil;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(42, 48, 84, 22);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('OLS-09', 42, 134, w - 84);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('ORBITAL BEAM', 42, 178, w - 84);
        ctx2d.fillStyle = pal.foil;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(42 + i * 38, 200, 22, 16);
        }
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });

    const matDial = makeCanvasDecal('mat_sat_telemetry_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, -Math.PI * 0.75, Math.PI * 0.25); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PWR 98%', w * 0.5, h * 0.58, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sat_hull) matByName.mat_sat_hull.color.set(p.hull);
        if (matByName.mat_sat_foil) matByName.mat_sat_foil.color.set(p.foil);
        if (matByName.mat_sat_frame) matByName.mat_sat_frame.color.set(p.frame);
        if (matByName.mat_sat_machined) matByName.mat_sat_machined.color.set(p.machined);
        if (matByName.mat_sat_solar_frame) matByName.mat_sat_solar_frame.color.set(p.frame);
        if (matByName.mat_sat_solar_cell) matByName.mat_sat_solar_cell.color.set(p.solar);
        if (matByName.mat_sat_radiator) matByName.mat_sat_radiator.color.set(p.radiator);
        if (matByName.mat_sat_laser_core) {
            matByName.mat_sat_laser_core.color.set(g);
            setDayEmissive(matByName.mat_sat_laser_core, g, 0.35);
            setNightEmissive(matByName.mat_sat_laser_core, g, 1.75);
        }
        if (matByName.mat_sat_telemetry_dial) {
            setDayEmissive(matByName.mat_sat_telemetry_dial, g, 0.22);
            setNightEmissive(matByName.mat_sat_telemetry_dial, g, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'orbital_chassis', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.04 * S, bobHz: 0.55 }
    }));

    // 1. Primary Spacecraft Bus & Thermal Foil Core
    const busMain = markNamedPart(makeMesh(
        'sat_main_bus',
        bakeConvexEdgeHighlight(makeRoundedBox(L.busW, L.busH, L.busD, 0.065 * S, 2, 2.45)),
        matHull
    ));
    busMain.position.set(0, L.busCenterY, -0.06 * S);
    chassisPivot.add(busMain);

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(ang) * L.rFoilCollar, Math.sin(ang) * (L.rFoilCollar * 0.88)]);
    }
    const foilBandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.44 * S, 0.022 * S, { axis: 'z', bevelSegments: 2 }));
    const foilBand = markNamedPart(makeMesh('sat_thermal_foil_band', foilBandGeo, matFoil));
    foilBand.position.set(0, L.busCenterY, -0.26 * S);
    chassisPivot.add(foilBand);
    foilBandGeo.dispose();

    // Forward armored nose cap
    const noseCap = markNamedPart(makeMesh(
        'sat_forward_nose_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.busW * 0.82, L.busH * 0.72, 0.34 * S, 0.05 * S, 2, 2.4)),
        matFrame
    ));
    noseCap.position.set(0, L.busCenterY + 0.04 * S, 0.64 * S);
    chassisPivot.add(noseCap);

    // Forward sensor recessed bay
    const noseBay = makeMesh(
        'sat_nose_sensor_bay',
        makeRecessedPanel(0.42 * S, 0.24 * S, 0.06 * S, 0.04 * S, 0.03 * S, 0.01 * S, { upAxis: '+z' }),
        matHull
    );
    noseBay.position.set(0, L.busCenterY + 0.06 * S, 0.81 * S);
    chassisPivot.add(noseBay);

    const noseOptic = makeMesh('sat_nose_optic_lens', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.025 * S], [0.05 * S, 0.04 * S], [0, 0.045 * S]], lodSeg(12, 8)), matLens);
    noseOptic.rotation.x = Math.PI * 0.5;
    noseOptic.position.set(0, L.busCenterY + 0.06 * S, 0.815 * S);
    chassisPivot.add(noseOptic);

    // Dorsal equipment deck & telemetry stencil
    const topDeck = markNamedPart(makeMesh(
        'sat_dorsal_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.busW * 0.78, 0.10 * S, 0.96 * S, 0.025 * S, 2, 2.5)),
        matHull
    ));
    topDeck.position.set(0, L.busCenterY + L.busH * 0.5 + 0.04 * S, -0.14 * S);
    chassisPivot.add(topDeck);

    mountSurfaceDecal('sat_dorsal_stencil', topDeck, matStencil, [0.46 * S, 0.23 * S], {
        face: '+y', offsetUV: [0, 0.14 * S], surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    // Aft cooling radiator fins (back-3/4 & top-down detail)
    const radSpine = makeMesh('sat_radiator_spine', makeRoundedBox(0.56 * S, 0.07 * S, 0.42 * S, 0.015 * S, 1, 2.5), matFrame);
    radSpine.position.set(0, L.busCenterY + L.busH * 0.5 + 0.09 * S, -0.52 * S);
    chassisPivot.add(radSpine);

    const radFinGeo = makeRoundedBox(0.032 * S, 0.16 * S, 0.36 * S, 0.007 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const fx = (-0.22 + i * 0.11) * S;
        const fin = makeMesh(`sat_radiator_fin_${i + 1}`, radFinGeo, matRadiator);
        fin.position.set(fx, L.busCenterY + L.busH * 0.5 + 0.18 * S, -0.52 * S);
        chassisPivot.add(fin);
    }
    radFinGeo.dispose();

    // Rear service bulkhead, ion thruster bell & circular telemetry gauge
    const aftBulkhead = markNamedPart(makeMesh(
        'sat_aft_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.busW * 0.84, L.busH * 0.82, 0.24 * S, 0.04 * S, 2, 2.4)),
        matFrame
    ));
    aftBulkhead.position.set(0, L.busCenterY, -0.78 * S);
    chassisPivot.add(aftBulkhead);

    const thrusterBellGeo = makeLatheProfile([
        [0, 0], [L.rThruster * 0.52, 0], [L.rThruster * 0.62, 0.08 * S],
        [L.rThruster * 0.88, 0.22 * S], [L.rThruster, 0.32 * S],
        [L.rThruster * 0.86, 0.32 * S], [L.rThruster * 0.50, 0.10 * S], [0, 0.10 * S]
    ], lodSeg(16, 10));
    const thrusterBell = markNamedPart(makeMesh('sat_ion_thruster_bell', thrusterBellGeo, matRadiator));
    thrusterBell.rotation.x = -Math.PI * 0.5;
    thrusterBell.position.set(0, L.busCenterY - 0.06 * S, -0.88 * S);
    chassisPivot.add(thrusterBell);
    thrusterBellGeo.dispose();

    const thrusterGlowGeo = makeLatheProfile([[0, 0], [L.rThruster * 0.44, 0], [L.rThruster * 0.38, 0.05 * S], [0, 0.05 * S]], lodSeg(12, 8));
    const thrusterGlow = makeMesh('sat_ion_thruster_core', thrusterGlowGeo, matGlow, false);
    thrusterGlow.rotation.x = -Math.PI * 0.5;
    thrusterGlow.position.set(0, L.busCenterY - 0.06 * S, -0.95 * S);
    chassisPivot.add(thrusterGlow);
    thrusterGlowGeo.dispose();

    // Circular rear telemetry dial housing (watertight flat cap + clipCircle decal)
    const dialBezelGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.045 * S], [0.115 * S, 0.055 * S], [0, 0.055 * S]], lodSeg(16, 10));
    const dialBezel = makeMesh('sat_aft_dial_housing', dialBezelGeo, matMachined);
    dialBezel.rotation.x = -Math.PI * 0.5;
    dialBezel.position.set(0.24 * S, L.busCenterY + 0.18 * S, -0.89 * S);
    chassisPivot.add(dialBezel);
    dialBezelGeo.dispose();

    mountSurfaceDecal('sat_aft_telemetry_dial', dialBezel, matDial, [0.19 * S, 0.19 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    // 4 Corner RCS attitude thruster pods
    const rcsGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rcs = makeMesh(`sat_rcs_pod_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rcsGeo, matFoil);
            rcs.position.set(sx * (L.busW * 0.44), L.busCenterY + sy * (L.busH * 0.40), -0.74 * S);
            chassisPivot.add(rcs);
        }
    }
    rcsGeo.dispose();

    // Starboard (-X) Star-Tracker optical pod + whip antenna (asymmetric balance)
    const starTracker = makeMesh('sat_star_tracker_pod', makeRoundedBox(0.18 * S, 0.16 * S, 0.24 * S, 0.025 * S, 1, 2.5), matFrame);
    starTracker.position.set(-0.32 * S, L.busCenterY + L.busH * 0.5 + 0.13 * S, 0.16 * S);
    chassisPivot.add(starTracker);
    const starLens = makeMesh('sat_star_tracker_lens', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.04 * S], [0, 0.045 * S]], 10), matLens);
    starLens.rotation.x = Math.PI * 0.5;
    starLens.position.set(-0.32 * S, L.busCenterY + L.busH * 0.5 + 0.13 * S, 0.27 * S);
    chassisPivot.add(starLens);

    const whipMast = makeStrutBetween(
        'sat_telemetry_whip',
        [-0.36 * S, L.busCenterY + L.busH * 0.5 + 0.06 * S, -0.58 * S],
        [-0.44 * S, L.busCenterY + L.busH * 0.5 + 0.52 * S, -0.68 * S],
        [0.018 * S, 0.008 * S], matMachined, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot }
    );
    const whipTip = makeMesh('sat_telemetry_beacon', makeLatheProfile([[0, 0], [0.026 * S, 0.015 * S], [0.026 * S, 0.04 * S], [0, 0.055 * S]], 8), matGlow, false);
    whipTip.position.set(-0.44 * S, L.busCenterY + L.busH * 0.5 + 0.51 * S, -0.68 * S);
    chassisPivot.add(whipTip);
    void whipMast;

    // 2. Continuous Rotary Cooling / Gyro Ring (centered strictly at [0, 0, 0], radial_z AO)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', chassisPivot, [0, L.busCenterY, L.ringZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringTorGeo = new THREE.TorusGeometry((L.rRingOuter + L.rRingInner) * 0.5, (L.rRingOuter - L.rRingInner) * 0.42, 8, lodSeg(24, 16));
    ringPivot.add(markNamedPart(makeMesh('sat_gyro_ring_main', ringTorGeo, matMachined)));
    ringTorGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.20 * S, 0.13 * S, 0.018 * S, 1, 2.5));
    const capGlowGeo = makeRoundedBox(0.055 * S, 0.08 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rMid = (L.rRingOuter + L.rRingInner) * 0.5;
        const vane = makeMesh(`sat_gyro_vane_${k + 1}`, vaneGeo, matFoil);
        vane.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
        vane.rotation.z = ang - Math.PI * 0.5;
        ringPivot.add(vane);

        const capNode = makeMesh(`sat_gyro_capacitor_${k + 1}`, capGlowGeo, matGlow, false);
        capNode.position.set(Math.cos(ang) * (L.rRingOuter + 0.01 * S), Math.sin(ang) * (L.rRingOuter + 0.01 * S), 0);
        capNode.rotation.z = ang - Math.PI * 0.5;
        ringPivot.add(capNode);
    }
    vaneGeo.dispose();
    capGlowGeo.dispose();

    // 3. Ventral Orbital Laser Turret (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + core_pivot)
    const turretPedestal = markNamedPart(makeMesh(
        'sat_turret_slew_collar',
        makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.28 * S, 0.08 * S],
            [0.24 * S, 0.14 * S], [0, 0.14 * S]
        ], lodSeg(16, 10)),
        matFrame
    ));
    turretPedestal.position.set(0, L.turretBaseY - 0.02 * S, L.turretZ);
    chassisPivot.add(turretPedestal);

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const yokeBase = makeMesh('sat_turret_yoke_base', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.10 * S, 0.36 * S, 0.025 * S, 2, 2.5)), matHull);
    yokeBase.position.set(0, -0.05 * S, 0);
    turretYawPivot.add(yokeBase);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.trunnionDropY + 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`sat_turret_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * 0.20 * S, -L.trunnionDropY * 0.5 - 0.04 * S, 0);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, -L.trunnionDropY, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));

    const laserReceiver = markNamedPart(makeMesh(
        'sat_laser_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.24 * S, 0.44 * S, 0.035 * S, 2, 2.45)),
        matHull
    ));
    laserReceiver.position.set(0, 0, 0.06 * S);
    barrelPitchPivot.add(laserReceiver);

    // Side heat-sink rails on receiver
    const railGeo = makeRoundedBox(0.045 * S, 0.06 * S, 0.38 * S, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`sat_laser_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFoil);
        rail.position.set(sgn * 0.16 * S, 0.04 * S, 0.08 * S);
        barrelPitchPivot.add(rail);
    }
    railGeo.dispose();

    // Standard Energy Core Node (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitchPivot, [0, 0, 0.26 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = makeLatheProfile([
        [0, -0.09 * S], [0.065 * S, -0.05 * S], [0.085 * S, 0], [0.065 * S, 0.05 * S], [0, 0.09 * S]
    ], lodSeg(12, 8));
    coreCrystalGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('sat_laser_plasma_core', coreCrystalGeo, matGlow, false)));
    coreCrystalGeo.dispose();

    // Prismatic Recoil Barrel Assembly
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.26 * S], {
        role: 'turret_recoil', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelTubeGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rBarrel, -0.06 * S], [L.rBarrel, 0.18 * S],
        [L.rBarrel * 0.84, 0.22 * S], [L.rBarrel * 0.84, L.barrelLen * 0.62],
        [L.rBarrel * 1.06, L.barrelLen * 0.66], [L.rBarrel * 1.06, L.barrelLen * 0.76],
        [L.rBarrel * 0.78, L.barrelLen * 0.80], [0, L.barrelLen * 0.80]
    ], lodSeg(16, 10));
    barrelTubeGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('sat_laser_barrel_tube', barrelTubeGeo, matFrame)));
    barrelTubeGeo.dispose();

    // 3 Focusing emitter petals around muzzle
    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.032 * S, 0.28 * S, 0.008 * S, 1, 2.5));
    for (let p = 0; p < 3; p++) {
        const pang = (p / 3) * Math.PI * 2 + Math.PI * 0.5;
        const petal = makeMesh(`sat_emitter_petal_${p + 1}`, petalGeo, matFoil);
        petal.position.set(Math.cos(pang) * (L.rBarrel * 0.94), Math.sin(pang) * (L.rBarrel * 0.94), L.barrelLen * 0.54);
        petal.rotation.z = pang - Math.PI * 0.5;
        recoilPivot.add(petal);
    }
    petalGeo.dispose();

    // Focusing collimator crystal lens & emitter glow ring
    const lensGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.72, 0], [L.rBarrel * 0.68, 0.04 * S], [0, 0.065 * S]
    ], lodSeg(14, 8));
    lensGeo.rotateX(Math.PI * 0.5);
    const muzzleLens = makeMesh('sat_laser_collimator_lens', lensGeo, matLens, false);
    muzzleLens.position.set(0, 0, L.barrelLen * 0.78);
    recoilPivot.add(muzzleLens);
    lensGeo.dispose();

    const muzzleRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.78, 0.016 * S, 8, lodSeg(16, 10));
    const muzzleRing = makeMesh('sat_laser_muzzle_ring', muzzleRingGeo, matGlow, false);
    muzzleRing.position.set(0, 0, L.barrelLen * 0.81);
    recoilPivot.add(muzzleRing);
    muzzleRingGeo.dispose();

    // 4. Articulated Twin Solar Array Wings (solar_l_pivot & solar_r_pivot)
    const panelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelLen, 0.034 * S, L.panelW, 0.009 * S, 1, 2.5));
    const panelCellGeo = makeRoundedBox(L.panelLen * 0.88, 0.042 * S, L.panelW * 0.86, 0.006 * S, 1, 2.6);
    const solarPivots = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(mountPivotAtLocal(`solar_${side}_pivot`, chassisPivot, [sgn * L.solarMountX, L.busCenterY, L.solarMountZ], {
            role: 'solar_wing_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 65] }
        }));
        solarPivots[side] = wingPivot;

        // Slight visual pitch offset via offset group (keeping pivot strictly zeroed)
        const wingOffset = makeOffsetGroup(wingPivot, `solar_${side}_offset`, { rot: [0.22, 0, 0] });

        // Mechanical drive shaft embedded into main bus
        makeStrutBetween(
            `sat_solar_drive_shaft_${side}`,
            [-sgn * 0.06 * S, 0, 0],
            [sgn * 0.24 * S, 0, 0],
            0.045 * S, matSolarFrame, { embed: 0.02 * S, radialSeg: 10, parent: wingOffset }
        );

        const yokeGeo = makeRoundedBox(0.08 * S, 0.09 * S, 0.24 * S, 0.015 * S, 1, 2.5);
        const yoke = makeMesh(`sat_solar_yoke_${side}`, yokeGeo, matFoil);
        yoke.position.set(sgn * 0.14 * S, 0, 0);
        wingOffset.add(yoke);
        yokeGeo.dispose();

        // Build 1..3 modular solar panel segments along ±X
        for (let seg = 0; seg < L.solarPanelPairs; seg++) {
            const xCenter = sgn * (0.24 * S + L.panelLen * 0.5 + seg * (L.panelLen + L.panelGap));
            const pFrame = makeMesh(`sat_solar_frame_${side}_${seg + 1}`, panelFrameGeo, matSolarFrame);
            pFrame.position.set(xCenter, 0, 0);
            wingOffset.add(pFrame);

            const pCell = makeMesh(`sat_solar_cell_${side}_${seg + 1}`, panelCellGeo, matSolarCell);
            pCell.position.set(xCenter, 0, 0);
            wingOffset.add(pCell);

            // Hinge coupler struts between segments
            const xStart = seg === 0 ? sgn * 0.16 * S : xCenter - sgn * (L.panelLen * 0.5 + L.panelGap);
            const xEnd = xCenter - sgn * (L.panelLen * 0.48);
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `sat_solar_hinge_${side}_${seg + 1}_${sz > 0 ? 'f' : 'b'}`,
                    [xStart, 0, sz * (L.panelW * 0.30)],
                    [xEnd, 0, sz * (L.panelW * 0.30)],
                    0.016 * S, matMachined, { embed: 0.015 * S, radialSeg: 8, parent: wingOffset }
                );
            }
        }
    }
    panelFrameGeo.dispose();
    panelCellGeo.dispose();

    // 5. Optional Asymmetric High-Gain Parabolic Comms Dish (hasCommsArray)
    if (L.hasCommsArray) {
        const dishMastBase = makeMesh('sat_comms_mast_base', makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.025 * S, 1, 2.5), matFrame);
        dishMastBase.position.set(0.28 * S, L.busCenterY + L.busH * 0.5 + 0.10 * S, -0.34 * S);
        chassisPivot.add(dishMastBase);

        const dishPivot = markNamedPart(mountPivotAtLocal('dish_pivot', chassisPivot, [0.28 * S, L.busCenterY + L.busH * 0.5 + 0.22 * S, -0.34 * S], {
            role: 'comms_dish_gimbal', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-45, 45] }
        }));
        const dishOffset = makeOffsetGroup(dishPivot, 'dish_aim_offset', { rot: [-0.36, 0.32, 0] });

        const dishGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0.01 * S], [L.rDish * 0.58, 0.055 * S], [L.rDish, 0.14 * S],
            [L.rDish * 0.94, 0.148 * S], [L.rDish * 0.54, 0.072 * S], [0, 0.032 * S]
        ], lodSeg(18, 12));
        dishGeo.rotateX(Math.PI * 0.5);
        dishOffset.add(markNamedPart(makeMesh('sat_comms_parabolic_dish', dishGeo, matHull)));
        dishGeo.dispose();

        const feedTipPos = [0, 0, 0.26 * S];
        const feedHead = makeMesh('sat_comms_feed_horn', makeLatheProfile([[0, 0], [0.038 * S, 0], [0.028 * S, 0.06 * S], [0, 0.06 * S]], 10), matFoil);
        feedHead.rotation.x = Math.PI * 0.5;
        feedHead.position.set(0, 0, 0.24 * S);
        dishOffset.add(feedHead);

        for (let s = 0; s < 3; s++) {
            const sang = (s / 3) * Math.PI * 2;
            makeStrutBetween(
                `sat_comms_tripod_${s + 1}`,
                [Math.cos(sang) * (L.rDish * 0.72), Math.sin(sang) * (L.rDish * 0.72), 0.08 * S],
                feedTipPos,
                0.011 * S, matFrame, { embed: 0.015 * S, radialSeg: 6, parent: dishOffset }
            );
        }
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen * 0.84], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', chassisPivot, [0, L.busCenterY + 0.18 * S, -0.92 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [0, L.busCenterY + L.busH * 0.5 + 0.10 * S, 0.12 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', chassisPivot, [0, L.busCenterY - 0.06 * S, -1.20 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([busMain, foilBand, noseCap, aftBulkhead], { name: 'col_satellite_bus', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_laser_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(solarPivots.l, { name: 'col_solar_wing_l', type: 'box', parentNode: solarPivots.l, layer: 'mechanism' });
    addAutoCollider(solarPivots.r, { name: 'col_solar_wing_r', type: 'box', parentNode: solarPivots.r, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
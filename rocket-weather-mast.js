// Asset: rocket_weather_mast | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Launchpad meteorological & telemetry mast with spinning cup anemometer, wind vane, Stevenson shield, and avionics bay.

export const meta = {
    id: 'rocket_weather_mast',
    name: 'Rocket Weather Mast',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'telemetry_beacon'],
    sceneTags: ['rocket', 'weather', 'mast', 'anemometer', 'launchpad', 'spaceport', 'telemetry', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'launch_white', options: ['launch_white', 'hazard_orange', 'orbital_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupCount: { type: 'number', group: 'proportion', default: 3, min: 3, max: 4, step: 1 },
        hasSolarWing: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryDish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Launchpad White Mast', values: { colorway: 'launch_white', accentColor: '', cupCount: 3, hasSolarWing: true, hasTelemetryDish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Core Mast', values: { colorway: 'orbital_slate', accentColor: '', cupCount: 3, hasSolarWing: false, hasTelemetryDish: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 4-Cup Array', values: { colorway: 'hazard_orange', accentColor: '', cupCount: 4, hasSolarWing: true, hasTelemetryDish: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Countdown Mode', values: { colorway: 'launch_white', accentColor: '#00E5FF', cupCount: 4, hasSolarWing: true, hasTelemetryDish: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dish Telemetry Rig', values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', cupCount: 3, hasSolarWing: false, hasTelemetryDish: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['launch_umbilical_tower', 'cryo_fuel_tank_skid', 'launchpad_radar_dish', 'orbital_booster_stage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['launch_white', 'hazard_orange', 'orbital_slate'], 'launch_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupCount = clampInt(options.cupCount, 3, 4, 3);
    const hasSolarWing = options.hasSolarWing !== undefined ? Boolean(options.hasSolarWing) : true;
    const hasTelemetryDish = options.hasTelemetryDish !== undefined ? Boolean(options.hasTelemetryDish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cupCount, hasSolarWing, hasTelemetryDish, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        launch_white: { primary: '#E8EDF2', trim: '#E55B2B', frame: '#3B434F', rotor: '#CFD8E3', base: '#69717D', glow: '#FF453A' },
        hazard_orange: { primary: '#E06224', trim: '#F2C14E', frame: '#2E343E', rotor: '#D8E0E8', base: '#5E6672', glow: '#00E5FF' },
        orbital_slate: { primary: '#4D5A6B', trim: '#D4A24C', frame: '#262C35', rotor: '#C8D2DE', base: '#525964', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.launch_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.08 * S,
        plinthH: 0.16 * S,
        plinthD: 1.02 * S,
        cabW: 0.66 * S,
        cabH: 0.56 * S,
        cabD: 0.54 * S,
        cabY: 0.44 * S,
        portY: 0.46 * S,
        mastBaseY: 0.72 * S,
        mastTopY: 2.38 * S,
        rShaftBot: 0.088 * S,
        rShaftTop: 0.056 * S,
        boomY: 2.18 * S,
        boomHalfW: 0.56 * S,
        anemometerY: 2.54 * S,
        rAnemArm: 0.24 * S,
        rAnemCup: 0.056 * S,
        vaneY: 2.40 * S,
        beaconY: 2.39 * S,
        rBeacon: 0.062 * S,
        solarY: 1.48 * S,
        dishY: 1.62 * S,
        rDish: 0.23 * S
    });

    const matConcrete = makeMat('mat_mast_plinth', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matPrimary = makeMat('mat_mast_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_mast_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.40, metalness: 0.10
    });
    const matFrame = makeMat('mat_mast_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matRotor = makeMat('mat_mast_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_mast_rubber', 'secondary_trim', {
        color: '#252A32', roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mast_glass', 'glass_clear', {
        color: '#A8E2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_mast_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.launch_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mast_primary) matByName.mat_mast_primary.color.set(p.primary);
        if (matByName.mat_mast_trim) matByName.mat_mast_trim.color.set(p.trim);
        if (matByName.mat_mast_frame) matByName.mat_mast_frame.color.set(p.frame);
        if (matByName.mat_mast_rotor) matByName.mat_mast_rotor.color.set(p.rotor);
        if (matByName.mat_mast_plinth) matByName.mat_mast_plinth.color.set(p.base);
        if (matByName.mat_mast_beacon) {
            matByName.mat_mast_beacon.color.set(g);
            setDayEmissive(matByName.mat_mast_beacon, g, 0.35);
            setNightEmissive(matByName.mat_mast_beacon, g, 1.65);
        }
    });

    // 1. Concrete Plinth & Anchor Hardware
    const plinth = markNamedPart(makeMesh(
        'mast_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, 2.45)),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const bumperTrim = makeMesh(
        'mast_plinth_bumper',
        makeRoundedBox(L.plinthW + 0.024 * S, 0.036 * S, L.plinthD + 0.024 * S, 0.012 * S, 1, 2.5),
        matTrim
    );
    bumperTrim.position.set(0, L.plinthH * 0.48, 0);
    animGroup.add(bumperTrim);

    const padGeo = makeRoundedBox(0.16 * S, 0.034 * S, 0.16 * S, 0.010 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.028 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`mast_anchor_pad_${tag}`, padGeo, matFrame);
            pad.position.set(sx * (L.plinthW * 0.39), L.plinthH + 0.012 * S, sz * (L.plinthD * 0.38));
            const bolt = makeMesh(`mast_anchor_bolt_${tag}`, boltGeo, matRotor);
            bolt.position.set(sx * (L.plinthW * 0.39), L.plinthH + 0.025 * S, sz * (L.plinthD * 0.38));
            animGroup.add(pad, bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Avionics & Telemetry Junction Cabinet
    const cabinet = markNamedPart(makeMesh(
        'mast_avionics_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.036 * S, 2, 2.5)),
        matPrimary
    ));
    cabinet.position.set(0, L.cabY, 0);
    animGroup.add(cabinet);

    const cabCap = makeMesh(
        'mast_cabinet_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, 0.048 * S, L.cabD + 0.036 * S, 0.014 * S, 1, 2.5)),
        matFrame
    );
    cabCap.position.set(0, L.mastBaseY, 0);
    animGroup.add(cabCap);

    // Front recessed telemetry console + screen + barometric dial
    const frontBay = markNamedPart(makeMesh(
        'mast_front_bay',
        makeRecessedPanel(0.48 * S, 0.36 * S, 0.056 * S, 0.034 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    ));
    frontBay.position.set(0, L.cabY + 0.02 * S, L.cabD * 0.5 + 0.016 * S);
    animGroup.add(frontBay);

    const screenBackplate = makeMesh(
        'mast_screen_backplate',
        makeRoundedBox(0.24 * S, 0.24 * S, 0.016 * S, 0.004 * S, 1, 2.5),
        matRubber
    );
    screenBackplate.position.set(-0.085 * S, L.cabY + 0.02 * S, L.cabD * 0.5 + 0.020 * S);
    animGroup.add(screenBackplate);

    const matScreenDecal = makeCanvasDecal('mat_mast_screen_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A4365';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#38BDF8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('MET-04 LAUNCH', 24, 58, w - 48);
        ctx2d.fillStyle = '#4ADE80';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('WIND 14.2 KT', 24, 122, w - 48);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('BARO 1013 hPa', 24, 176, w - 48);
        ctx2d.fillStyle = '#FBBF24';
        ctx2d.fillRect(24, 202, w - 48, 32);
        ctx2d.fillStyle = '#111827';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('RANGE STATUS: GO', 34, 226, w - 68);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.32,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('mast_telemetry_screen', screenBackplate, matScreenDecal, [0.22 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const dialCapGeo = makeLatheProfile([[0, 0], [0.086 * S, 0], [0.086 * S, 0.022 * S], [0.074 * S, 0.028 * S], [0, 0.028 * S]], 16);
    dialCapGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('mast_baro_bezel', dialCapGeo, matRotor);
    dialBezel.position.set(0.118 * S, L.cabY + 0.04 * S, L.cabD * 0.5 + 0.012 * S);
    animGroup.add(dialBezel);
    dialCapGeo.dispose();

    const matBaroDecal = makeCanvasDecal('mat_mast_baro_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#161C26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E2E8F0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#38BDF8';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.34, Math.PI * 0.8, Math.PI * 2.1); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5A36';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.22,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('mast_baro_gauge', dialBezel, matBaroDecal, [0.135 * S, 0.135 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const statusLed = makeMesh('mast_cabinet_led', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
    statusLed.position.set(0.118 * S, L.cabY - 0.08 * S, L.cabD * 0.5 + 0.028 * S);
    animGroup.add(statusLed);

    // Side hazard stencil decal on +X cabinet face
    const matHazardDecal = makeCanvasDecal('mat_mast_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F59E0B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C24';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 40, h); ctx2d.lineTo(i - 62, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(14, h * 0.26, w - 28, h * 0.48);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PAD-39A MET', w * 0.5, h * 0.60, w - 40);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('mast_hazard_stencil', cabinet, matHazardDecal, [0.34 * S, 0.16 * S], {
        face: '+x', offsetUV: [0, 0.12 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear cooling fins & umbilical conduit cable for back_34 richness
    const finGeo = makeRoundedBox(0.46 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`mast_rear_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, L.plinthH + 0.14 * S + i * 0.11 * S, -L.cabD * 0.5 - 0.02 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const cableGeo = makeTaperedTube([
        [-0.22 * S, L.plinthH + 0.02 * S, -0.34 * S],
        [-0.24 * S, L.plinthH + 0.22 * S, -0.36 * S],
        [-0.18 * S, L.mastBaseY + 0.12 * S, -0.18 * S],
        [-0.08 * S, L.mastBaseY + 0.38 * S, -0.09 * S]
    ], [0.024 * S, 0.022 * S, 0.020 * S, 0.018 * S], 14, 8);
    animGroup.add(makeMesh('mast_umbilical_conduit', cableGeo, matRubber));
    cableGeo.dispose();

    // Standard Left/Right Flanged Umbilical Pipe Ports
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.032 * S], [0.082 * S, 0.032 * S],
        [0.082 * S, 0.12 * S], [0.096 * S, 0.12 * S], [0.096 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`mast_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.cabW * 0.5 - 0.015 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 3. Tapered Aerospace Mast Column & Structural Lattice
    const mastShaftGeo = makeLatheProfile([
        [0, L.mastBaseY - 0.02 * S],
        [L.rShaftBot * 1.48, L.mastBaseY - 0.02 * S],
        [L.rShaftBot * 1.48, L.mastBaseY + 0.05 * S],
        [L.rShaftBot, L.mastBaseY + 0.08 * S],
        [L.rShaftBot * 0.84, L.mastBaseY + 0.62 * S],
        [L.rShaftTop * 1.12, L.mastBaseY + 1.18 * S],
        [L.rShaftTop, L.mastTopY],
        [L.rShaftTop * 1.25, L.mastTopY + 0.04 * S],
        [0, L.mastTopY + 0.04 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('mast_main_column', mastShaftGeo, matPrimary)));
    mastShaftGeo.dispose();

    // High-visibility aerospace collar bands along mast
    const collarYs = [1.08 * S, 1.54 * S, 1.98 * S];
    collarYs.forEach((cy, idx) => {
        const t = (cy - L.mastBaseY) / (L.mastTopY - L.mastBaseY);
        const rCol = (L.rShaftBot * (1 - t) + L.rShaftTop * t) * 1.24;
        const cGeo = makeLatheProfile([
            [0, -0.032 * S], [rCol, -0.032 * S], [rCol * 1.06, 0], [rCol, 0.032 * S], [0, 0.032 * S]
        ], 14);
        const collar = makeMesh(`mast_band_collar_${idx + 1}`, cGeo, idx === 1 ? matTrim : matFrame);
        collar.position.set(0, cy, 0);
        animGroup.add(collar);
        cGeo.dispose();
    });

    // 4 Corner Lattice Diagonal Braces from cabinet cap up to mid-mast collar
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pBot = [sx * (L.cabW * 0.40), L.mastBaseY + 0.01 * S, sz * (L.cabD * 0.38)];
            const pTop = [sx * (L.rShaftBot * 0.95), 1.54 * S, sz * (L.rShaftBot * 0.95)];
            animGroup.add(makeStrutBetween(`mast_lattice_leg_${tag}`, pBot, pTop, [0.022 * S, 0.018 * S], matFrame, { embed: 0.02 * S }));
        }
    }

    // Rear vertical cable raceway / service ladder rungs on -Z
    const railZ = -L.rShaftBot * 1.42;
    animGroup.add(makeStrutBetween('mast_rear_rail_l', [0.055 * S, L.mastBaseY, railZ], [0.048 * S, 2.02 * S, railZ * 0.78], 0.013 * S, matFrame, { embed: 0.02 * S }));
    animGroup.add(makeStrutBetween('mast_rear_rail_r', [-0.055 * S, L.mastBaseY, railZ], [-0.048 * S, 2.02 * S, railZ * 0.78], 0.013 * S, matFrame, { embed: 0.02 * S }));
    for (let r = 0; r < 5; r++) {
        const u = (r + 0.5) / 5;
        const ry = L.mastBaseY + 0.14 * S + r * 0.24 * S;
        const rz = railZ * (1 - 0.22 * u);
        animGroup.add(makeStrutBetween(`mast_ladder_rung_${r + 1}`, [-0.052 * S, ry, rz], [0.052 * S, ry, rz], 0.010 * S, matRotor, { embed: 0.014 * S }));
    }

    // 4. Optional Mid-Mast Solar Telemetry Wing (-X asymmetric focal)
    if (hasSolarWing) {
        const solarPivot = makeGroup('mast_solar_assembly');
        animGroup.add(solarPivot);

        solarPivot.add(makeStrutBetween('mast_solar_arm_top', [-0.05 * S, L.solarY + 0.04 * S, 0], [-0.36 * S, L.solarY + 0.06 * S, 0], 0.020 * S, matFrame, { embed: 0.02 * S }));
        solarPivot.add(makeStrutBetween('mast_solar_arm_brace', [-0.05 * S, L.solarY - 0.18 * S, 0], [-0.32 * S, L.solarY + 0.02 * S, 0], 0.016 * S, matFrame, { embed: 0.02 * S }));

        const solarPanel = markNamedPart(makeMesh(
            'mast_solar_panel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.036 * S, 0.34 * S, 0.010 * S, 1, 2.5)),
            matFrame
        ));
        solarPanel.position.set(-0.46 * S, L.solarY + 0.07 * S, 0);
        solarPanel.rotation.z = 0.36;
        solarPivot.add(solarPanel);

        const matSolarDecal = makeCanvasDecal('mat_mast_solar_cells', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#14294A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#60A5FA';
            ctx2d.lineWidth = 4;
            for (let gx = 1; gx < 6; gx++) {
                ctx2d.beginPath(); ctx2d.moveTo((w / 6) * gx, 8); ctx2d.lineTo((w / 6) * gx, h - 8); ctx2d.stroke();
            }
            for (let gy = 1; gy < 4; gy++) {
                ctx2d.beginPath(); ctx2d.moveTo(8, (h / 4) * gy); ctx2d.lineTo(w - 8, (h / 4) * gy); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#CBD5E1';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(4, 4, w - 8, h - 8);
        }, { width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.35 });
        mountSurfaceDecal('mast_solar_cells_decal', solarPanel, matSolarDecal, [0.40 * S, 0.28 * S], {
            face: '+y', surfaceOffset: 0.0045 * S, parent: solarPivot
        });
    }

    // 5. Optional Mid-Mast Parabolic Telemetry Dish (+X asymmetric focal)
    if (hasTelemetryDish) {
        const dishGroup = makeGroup('mast_telemetry_dish_assembly');
        animGroup.add(dishGroup);

        dishGroup.add(makeStrutBetween('mast_dish_arm', [0.05 * S, L.dishY, 0], [0.28 * S, L.dishY + 0.05 * S, 0.06 * S], 0.022 * S, matFrame, { embed: 0.02 * S }));
        dishGroup.add(makeStrutBetween('mast_dish_brace', [0.05 * S, L.dishY - 0.16 * S, 0], [0.24 * S, L.dishY + 0.02 * S, 0.05 * S], 0.015 * S, matFrame, { embed: 0.02 * S }));

        const dishHub = makeGroup('mast_dish_head');
        dishHub.position.set(0.32 * S, L.dishY + 0.07 * S, 0.07 * S);
        dishHub.rotation.set(-0.32, 0.45, -0.58);
        dishGroup.add(dishHub);

        const dishGeo = makeLatheProfile([
            [0, -0.028 * S],
            [0.075 * S, -0.026 * S],
            [0.145 * S, -0.002 * S],
            [L.rDish, 0.068 * S],
            [L.rDish * 0.96, 0.078 * S],
            [0.135 * S, 0.018 * S],
            [0.045 * S, 0.004 * S],
            [0, 0.004 * S]
        ], 18);
        dishHub.add(markNamedPart(makeMesh('mast_parabolic_dish', dishGeo, matPrimary)));
        dishGeo.dispose();

        const feedGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.014 * S, 0.14 * S], [0.036 * S, 0.155 * S], [0.028 * S, 0.19 * S], [0, 0.19 * S]
        ], 10);
        dishHub.add(makeMesh('mast_dish_feed_horn', feedGeo, matTrim));
        feedGeo.dispose();
    }

    // 6. Upper Meteorological Sensor Cross-Arm, Stevenson Shield & Obstruction Beacon
    const crossArm = markNamedPart(makeMesh(
        'mast_sensor_crossarm',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boomHalfW * 2.08, 0.058 * S, 0.066 * S, 0.014 * S, 1, 2.5)),
        matFrame
    ));
    crossArm.position.set(0, L.boomY, 0);
    animGroup.add(crossArm);

    animGroup.add(makeStrutBetween('mast_boom_brace_l', [0.04 * S, L.boomY - 0.24 * S, 0], [0.36 * S, L.boomY - 0.01 * S, 0], 0.016 * S, matFrame, { embed: 0.02 * S }));
    animGroup.add(makeStrutBetween('mast_boom_brace_r', [-0.04 * S, L.boomY - 0.24 * S, 0], [-0.36 * S, L.boomY - 0.01 * S, 0], 0.016 * S, matFrame, { embed: 0.02 * S }));

    // Stevenson Radiation-Shielded Temperature/Humidity Louver Stack (suspended below +X boom)
    const stevensonGeo = makeLatheProfile([
        [0, -0.22 * S], [0.072 * S, -0.22 * S], [0.088 * S, -0.19 * S], [0.068 * S, -0.17 * S],
        [0.090 * S, -0.14 * S], [0.068 * S, -0.12 * S], [0.090 * S, -0.09 * S], [0.068 * S, -0.07 * S],
        [0.092 * S, -0.04 * S], [0.076 * S, -0.01 * S], [0, -0.01 * S]
    ], 14);
    const stevenson = markNamedPart(makeMesh('mast_stevenson_shield', stevensonGeo, matPrimary));
    stevenson.position.set(0.32 * S, L.boomY - 0.01 * S, 0);
    animGroup.add(stevenson);
    stevensonGeo.dispose();

    // Aviation Obstruction Beacon on +X Cross-Arm Tip (clear of anemometer & wind vane)
    const beaconPedestalGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.052 * S, 0.11 * S], [0.076 * S, 0.13 * S], [0.076 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    const beaconPedestal = makeMesh('mast_beacon_pedestal', beaconPedestalGeo, matFrame);
    beaconPedestal.position.set(L.boomHalfW, L.boomY + 0.01 * S, 0);
    animGroup.add(beaconPedestal);
    beaconPedestalGeo.dispose();

    const beaconCore = markNamedPart(makeMesh('mast_aviation_beacon_core', new THREE.SphereGeometry(L.rBeacon * 0.68, 10, 8), matGlow, false));
    beaconCore.position.set(L.boomHalfW, L.beaconY, 0);
    const beaconDome = makeMesh('mast_aviation_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlass, false);
    beaconDome.position.set(L.boomHalfW, L.beaconY, 0);
    const guardGeo = new THREE.TorusGeometry(L.rBeacon * 1.18, 0.008 * S, 6, 14);
    guardGeo.rotateX(Math.PI * 0.5);
    const beaconGuard = makeMesh('mast_beacon_guard', guardGeo, matTrim);
    beaconGuard.position.set(L.boomHalfW, L.beaconY, 0);
    animGroup.add(beaconCore, beaconDome, beaconGuard);
    guardGeo.dispose();

    // 7. Primary Rotary Mechanism 1: Pinnacle Cup Anemometer (rotor_pivot, radial_y AO)
    const spindleGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.032 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    const anemSpindle = makeMesh('mast_anemometer_spindle', spindleGeo, matFrame);
    anemSpindle.position.set(0, L.mastTopY + 0.02 * S, 0);
    animGroup.add(anemSpindle);
    spindleGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.anemometerY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorHubGeo = makeLatheProfile([
        [0, -0.042 * S], [0.056 * S, -0.042 * S], [0.062 * S, 0], [0.044 * S, 0.046 * S], [0, 0.058 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('mast_anemometer_hub', rotorHubGeo, matRotor)));
    rotorHubGeo.dispose();

    const cupGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rAnemCup * 0.65, -0.008 * S],
        [L.rAnemCup, 0.022 * S],
        [L.rAnemCup, 0.048 * S],
        [L.rAnemCup * 0.84, 0.048 * S],
        [L.rAnemCup * 0.78, 0.018 * S],
        [0, 0.006 * S]
    ], 12);
    for (let i = 0; i < cupCount; i++) {
        const ang = (i / cupCount) * Math.PI * 2;
        const tipX = Math.cos(ang) * L.rAnemArm;
        const tipZ = Math.sin(ang) * L.rAnemArm;
        rotorPivot.add(makeStrutBetween(`mast_anem_arm_${i + 1}`, [0, 0, 0], [tipX, 0, tipZ], 0.012 * S, matRotor, { embed: 0.012 * S }));

        const cupHolder = makeGroup(`mast_anem_cup_holder_${i + 1}`);
        cupHolder.position.set(tipX, 0, tipZ);
        cupHolder.rotation.y = -ang;
        const cupMesh = makeMesh(`mast_anem_cup_${i + 1}`, cupGeo, i === 0 ? matTrim : matRotor);
        cupMesh.rotation.x = Math.PI * 0.5;
        cupHolder.add(cupMesh);
        rotorPivot.add(cupHolder);
    }
    cupGeo.dispose();

    // 8. Secondary Rotary Mechanism 2: Balanced Aerodynamic Wind Vane (turret_yaw_pivot)
    const vaneStandGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.032 * S, 0.21 * S], [0, 0.21 * S]
    ], 10);
    const vaneStand = makeMesh('mast_vane_stand', vaneStandGeo, matFrame);
    vaneStand.position.set(-L.boomHalfW, L.boomY + 0.01 * S, 0);
    animGroup.add(vaneStand);
    vaneStandGeo.dispose();

    const vanePivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [-L.boomHalfW, L.vaneY, 0], {
        role: 'wind_vane', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const vaneHubGeo = makeLatheProfile([[0, -0.032 * S], [0.036 * S, -0.032 * S], [0.036 * S, 0.032 * S], [0, 0.032 * S]], 10);
    vanePivot.add(makeMesh('mast_vane_hub', vaneHubGeo, matRotor));
    vaneHubGeo.dispose();

    const vaneRod = makeMesh('mast_vane_rod', makeRoundedBox(0.020 * S, 0.020 * S, 0.42 * S, 0.006 * S, 1, 2.5), matRotor);
    vanePivot.add(vaneRod);

    const dartGeo = makeLatheProfile([
        [0, -0.04 * S], [0.034 * S, -0.04 * S], [0.026 * S, 0.02 * S], [0, 0.095 * S]
    ], 10);
    dartGeo.rotateX(Math.PI * 0.5);
    const vaneDart = makeMesh('mast_vane_dart', dartGeo, matTrim);
    vaneDart.position.set(0, 0, 0.19 * S);
    vanePivot.add(vaneDart);
    dartGeo.dispose();

    const finGeo2D = [
        [-0.22 * S, -0.055 * S],
        [-0.08 * S, -0.022 * S],
        [-0.08 * S, 0.022 * S],
        [-0.22 * S, 0.095 * S],
        [-0.24 * S, 0.085 * S],
        [-0.24 * S, -0.045 * S]
    ];
    const vaneFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finGeo2D, 0.016 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
    vanePivot.add(markNamedPart(makeMesh('mast_vane_tail_fin', vaneFinGeo, matTrim)));
    vaneFinGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.cabW * 0.5 + 0.125 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [(L.cabW * 0.5 + 0.125 * S), L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, cabinet, frontBay], { name: 'col_mast_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([crossArm, rotorPivot, vanePivot], { name: 'col_mast_crown', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
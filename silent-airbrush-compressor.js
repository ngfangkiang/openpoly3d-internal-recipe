// Asset: silent_airbrush_compressor | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Oil-free silent airbrush piston compressor with receiver tank, finned head, shrouded cooling fan, PSI gauge & moisture trap.

export const meta = {
    id: 'silent_airbrush_compressor',
    name: 'Silent Airbrush Compressor',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'pressure_gauge', 'workshop_tool'],
    sceneTags: ['compressor', 'airbrush', 'silent', 'pneumatic', 'workshop', 'studio', 'machinery', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_slate', options: ['studio_slate', 'atelier_cobalt', 'workshop_olive', 'cream_vintage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasAirTank: { type: 'boolean', group: 'structure', default: true },
        hasMoistureTrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Studio Silent Pro',
            values: { colorway: 'studio_slate', accentColor: '', finCount: 6, hasAirTank: true, hasMoistureTrap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tankless Mini Unit',
            values: { colorway: 'atelier_cobalt', accentColor: '', finCount: 4, hasAirTank: false, hasMoistureTrap: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Fin Workshop',
            values: { colorway: 'workshop_olive', accentColor: '', finCount: 8, hasAirTank: true, hasMoistureTrap: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Studio Active',
            values: { colorway: 'studio_slate', accentColor: '#00E5FF', finCount: 7, hasAirTank: true, hasMoistureTrap: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Vintage Cream Tank',
            values: { colorway: 'cream_vintage', accentColor: '#FF9E2C', finCount: 5, hasAirTank: true, hasMoistureTrap: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['airbrush_spray_booth', 'precision_airbrush_stand', 'braided_air_hose_reel', 'pneumatic_filter_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_slate', 'atelier_cobalt', 'workshop_olive', 'cream_vintage'], 'studio_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 4, 8, 6);
    const hasAirTank = options.hasAirTank !== undefined ? Boolean(options.hasAirTank) : true;
    const hasMoistureTrap = options.hasMoistureTrap !== undefined ? Boolean(options.hasMoistureTrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasAirTank, hasMoistureTrap, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        studio_slate: { tank: '#2F3640', steel: '#232830', alum: '#C4CDD6', brass: '#D4A24C', copper: '#C87846', rubber: '#1D2026', glow: '#38E58D' },
        atelier_cobalt: { tank: '#2B5B9E', steel: '#252B36', alum: '#CFD7E0', brass: '#D8AA54', copper: '#CC7D4A', rubber: '#1C2026', glow: '#00E5FF' },
        workshop_olive: { tank: '#4A5D44', steel: '#2B302A', alum: '#BFC6CC', brass: '#CFA048', copper: '#B86E3E', rubber: '#1E211D', glow: '#FF9E2C' },
        cream_vintage: { tank: '#DDD4C2', steel: '#3B3A36', alum: '#C8CED4', brass: '#D9A64C', copper: '#C97644', rubber: '#262320', glow: '#FF5252' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = 0.056 * S;
    const rTank = 0.132 * S;
    const tankY = footH + 0.020 * S + rTank;
    const deckY = hasAirTank ? (tankY + rTank + 0.022 * S) : (footH + 0.018 * S);
    const deckH = 0.030 * S;
    const rMotor = 0.088 * S;
    const motorY = deckY + deckH * 0.5 + 0.026 * S + rMotor;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        footH,
        rFoot: 0.036 * S,
        footX: 0.22 * S,
        footZ: 0.125 * S,
        rTank,
        tankLen: 0.56 * S,
        tankY,
        deckW: 0.52 * S,
        deckH,
        deckD: 0.25 * S,
        deckY,
        rMotor,
        motorLen: 0.25 * S,
        motorX: -0.07 * S,
        motorY,
        motorZ: -0.01 * S,
        fanX: -0.215 * S,
        rFan: 0.074 * S,
        cylX: 0.085 * S,
        cylBaseY: motorY + 0.015 * S,
        cylH: (0.125 + finCount * 0.012) * S,
        finCount,
        regX: 0.255 * S,
        regY: motorY + 0.035 * S,
        regZ: 0.055 * S,
        rGauge: 0.048 * S,
        rBowl: 0.032 * S,
        rKnob: 0.028 * S,
        regKnobY: motorY + 0.035 * S + 0.052 * S,
        handleTopY: motorY + 0.015 * S + (0.125 + finCount * 0.012) * S + 0.088 * S,
        portAX: 0.315 * S,
        portBX: hasAirTank ? -0.355 * S : -0.280 * S,
        portBY: hasAirTank ? tankY : deckY,
        portBZ: 0
    });

    const matTank = makeMat('mat_comp_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
        weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'cool'
    });
    const matDarkSteel = makeMat('mat_comp_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matCastAlum = makeMat('mat_comp_alum', 'metal_hardware', {
        color: pal.alum, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_comp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCopper = makeMat('mat_comp_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_comp_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matKnurl = makeMat('mat_comp_knurl', 'secondary_trim', {
        color: pal.steel, roughness: 0.62, metalness: 0.16, microKind: 'knurled_grip'
    });
    const matFanRotor = makeMat('mat_comp_fan', 'metal_hardware', {
        color: pal.alum, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_comp_glass', 'glass_clear', {
        color: '#D8F0FA', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_comp_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_comp_gauge_face', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F6F4EC';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#1E242B';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#D9383A';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, -Math.PI * 0.18, Math.PI * 0.25);
        ctx.stroke();

        for (let i = 0; i <= 12; i++) {
            const ang = Math.PI * 0.75 + (i / 12) * Math.PI * 1.5;
            const isMajor = i % 2 === 0;
            const rIn = r * (isMajor ? 0.68 : 0.76);
            const rOut = r * 0.87;
            ctx.strokeStyle = i >= 9 ? '#D9383A' : '#1B2028';
            ctx.lineWidth = isMajor ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
            ctx.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
            ctx.stroke();
        }

        ctx.fillStyle = '#1B2028';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PSI', cx, cy + r * 0.34, w * 0.42);
        ctx.font = 'bold 17px sans-serif';
        ctx.fillStyle = '#52606D';
        ctx.fillText('BAR · 42dB', cx, cy + r * 0.56, w * 0.54);

        const needleAng = Math.PI * 0.75 + 0.42 * Math.PI * 1.5;
        ctx.strokeStyle = '#C9302C';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx - Math.cos(needleAng) * r * 0.18, cy - Math.sin(needleAng) * r * 0.18);
        ctx.lineTo(cx + Math.cos(needleAng) * r * 0.70, cy + Math.sin(needleAng) * r * 0.70);
        ctx.stroke();

        ctx.fillStyle = '#252B33';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05,
        dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    const matSpecPlate = makeCanvasDecal('mat_comp_spec_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1A1F26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SILENT-PRO 42dB', w * 0.5, h * 0.36, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('OIL-FREE · 4.0 BAR MAX', w * 0.5, h * 0.70, w - 40);
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_comp_tank) matByName.mat_comp_tank.color.set(p.tank);
        if (matByName.mat_comp_steel) matByName.mat_comp_steel.color.set(p.steel);
        if (matByName.mat_comp_alum) matByName.mat_comp_alum.color.set(p.alum);
        if (matByName.mat_comp_brass) matByName.mat_comp_brass.color.set(p.brass);
        if (matByName.mat_comp_copper) matByName.mat_comp_copper.color.set(p.copper);
        if (matByName.mat_comp_rubber) matByName.mat_comp_rubber.color.set(p.rubber);
        if (matByName.mat_comp_knurl) matByName.mat_comp_knurl.color.set(p.steel);
        if (matByName.mat_comp_fan) matByName.mat_comp_fan.color.set(p.alum);
        if (matByName.mat_comp_led) {
            matByName.mat_comp_led.color.set(g);
            setDayEmissive(matByName.mat_comp_led, g, 0.32);
            setNightEmissive(matByName.mat_comp_led, g, 1.55);
        }
        if (matByName.mat_comp_gauge_face) {
            setDayEmissive(matByName.mat_comp_gauge_face, '#FFF4DC', 0.08);
            setNightEmissive(matByName.mat_comp_gauge_face, g, 0.75);
        }
    });

    // 1. Vibration-Damping Rubber Feet (4x, grounded at y = 0)
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.28],
        [L.rFoot * 0.72, L.footH * 0.58], [L.rFoot * 0.64, L.footH * 0.85],
        [L.rFoot * 0.74, L.footH], [0, L.footH]
    ], lodSeg(14, 10));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`comp_rubber_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * L.footX, 0, sz * L.footZ);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Lower Air Receiver Tank (Optional Structure Knob) or Tankless Chassis Plate
    if (hasAirTank) {
        const halfCyl = L.tankLen * 0.5 - L.rTank * 0.55;
        const tankPts = [
            [0, -L.tankLen * 0.5],
            [L.rTank * 0.42, -L.tankLen * 0.48],
            [L.rTank * 0.78, -L.tankLen * 0.43],
            [L.rTank * 0.96, -halfCyl - 0.02 * S],
            [L.rTank, -halfCyl],
            [L.rTank, halfCyl],
            [L.rTank * 0.96, halfCyl + 0.02 * S],
            [L.rTank * 0.78, L.tankLen * 0.43],
            [L.rTank * 0.42, L.tankLen * 0.48],
            [0, L.tankLen * 0.5]
        ];
        const tankGeo = makeLatheProfile(tankPts, lodSeg(22, 14));
        tankGeo.rotateZ(-Math.PI * 0.5);
        const airTank = markNamedPart(makeMesh('comp_air_tank', tankGeo, matTank));
        airTank.position.set(0, L.tankY, 0);
        animGroup.add(airTank);

        const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, L.footZ * 2.24, 0.012 * S, 2, L.smooth));
        for (const sx of [-1, 1]) {
            const saddle = makeMesh(`comp_tank_saddle_${sx > 0 ? 'r' : 'l'}`, saddleGeo, matDarkSteel);
            saddle.position.set(sx * L.footX, L.footH + 0.018 * S, 0);
            animGroup.add(saddle);

            const upperRiser = makeMesh(`comp_deck_riser_${sx > 0 ? 'r' : 'l'}`, makeRoundedBox(0.064 * S, 0.048 * S, 0.16 * S, 0.010 * S, 1, L.smooth), matDarkSteel);
            upperRiser.position.set(sx * 0.165 * S, L.deckY - 0.026 * S, 0);
            animGroup.add(upperRiser);
        }
        saddleGeo.dispose();

        const weldBandGeo = new THREE.TorusGeometry(L.rTank + 0.004 * S, 0.006 * S, 6, lodSeg(22, 14));
        weldBandGeo.rotateY(Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const band = makeMesh(`comp_tank_weld_${sx > 0 ? 'r' : 'l'}`, weldBandGeo, matDarkSteel);
            band.position.set(sx * halfCyl, L.tankY, 0);
            animGroup.add(band);
        }
        weldBandGeo.dispose();

        const drainGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S],
            [0.014 * S, 0.020 * S], [0.014 * S, 0.048 * S], [0, 0.048 * S]
        ], 10);
        drainGeo.rotateZ(Math.PI * 0.5);
        const drainPort = markNamedPart(makeMesh('comp_tank_drain_port', drainGeo, matBrass));
        drainPort.position.set(-L.tankLen * 0.48, L.tankY, 0);
        animGroup.add(drainPort);

        const reliefValve = makeMesh('comp_safety_relief_valve', makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.015 * S, 0.036 * S], [0.010 * S, 0.042 * S], [0, 0.042 * S]
        ], 10), matBrass);
        reliefValve.rotation.x = -Math.PI * 0.42;
        reliefValve.position.set(0.04 * S, L.tankY + L.rTank * 0.25, -L.rTank * 0.88);
        animGroup.add(reliefValve);

        const pullRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0035 * S, 6, 12);
        const pullRing = makeMesh('comp_safety_pull_ring', pullRingGeo, matCastAlum);
        pullRing.position.set(0.04 * S, L.tankY + L.rTank * 0.30, -L.rTank * 1.18);
        animGroup.add(pullRing);
        pullRingGeo.dispose();
    }

    // 3. Motor Mounting Deck / Chassis Plate
    const deck = markNamedPart(makeMesh('comp_motor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.014 * S, 2, L.smooth)), matDarkSteel));
    deck.position.set(0, L.deckY, 0);
    animGroup.add(deck);

    // 4. Silent Electric Motor Barrel & Shrouded Cooling Fan
    const motorCradleGeo = makeRoundedBox(0.046 * S, 0.056 * S, 0.145 * S, 0.008 * S, 1, L.smooth);
    for (const dx of [-0.14 * S, 0.01 * S]) {
        const cradle = makeMesh(`comp_motor_cradle_${dx < 0 ? 'l' : 'r'}`, motorCradleGeo, matDarkSteel);
        cradle.position.set(dx, L.deckY + L.deckH * 0.5 + 0.016 * S, L.motorZ);
        animGroup.add(cradle);
    }
    motorCradleGeo.dispose();

    const motorGeo = makeLatheProfile([
        [0, -L.motorLen * 0.5], [L.rMotor * 0.86, -L.motorLen * 0.5],
        [L.rMotor, -L.motorLen * 0.42], [L.rMotor, L.motorLen * 0.42],
        [L.rMotor * 0.88, L.motorLen * 0.5], [0, L.motorLen * 0.5]
    ], lodSeg(20, 14));
    motorGeo.rotateZ(-Math.PI * 0.5);
    const motorBarrel = markNamedPart(makeMesh('comp_motor_barrel', motorGeo, matCastAlum));
    motorBarrel.position.set(L.motorX, L.motorY, L.motorZ);
    animGroup.add(motorBarrel);

    const motorRibGeo = makeRoundedBox(L.motorLen * 0.72, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5);
    for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2 + 0.3;
        const rib = makeMesh(`comp_motor_rib_${r + 1}`, motorRibGeo, matCastAlum);
        rib.position.set(L.motorX, L.motorY + Math.cos(ang) * (L.rMotor - 0.003 * S), L.motorZ + Math.sin(ang) * (L.rMotor - 0.003 * S));
        rib.rotation.x = ang;
        animGroup.add(rib);
    }
    motorRibGeo.dispose();

    // Shrouded Fan Cage on -X End of Motor
    const shroudGeo = makeLatheProfile([
        [L.rMotor * 0.88, 0], [L.rMotor * 1.03, 0],
        [L.rMotor * 1.03, 0.068 * S], [L.rMotor * 0.90, 0.078 * S],
        [L.rMotor * 0.74, 0.078 * S], [L.rMotor * 0.74, 0.064 * S],
        [L.rMotor * 0.88, 0.060 * S], [L.rMotor * 0.88, 0]
    ], lodSeg(18, 12));
    shroudGeo.rotateZ(Math.PI * 0.5);
    const fanShroud = markNamedPart(makeMesh('comp_fan_shroud', shroudGeo, matDarkSteel));
    fanShroud.position.set(L.motorX - L.motorLen * 0.44, L.motorY, L.motorZ);
    animGroup.add(fanShroud);

    const guardBarGeo = makeRoundedBox(0.010 * S, L.rMotor * 1.66, 0.012 * S, 0.003 * S, 1, 2.5);
    for (let g = 0; g < 3; g++) {
        const bar = makeMesh(`comp_fan_guard_${g + 1}`, guardBarGeo, matDarkSteel);
        bar.position.set(L.motorX - L.motorLen * 0.44 - 0.072 * S, L.motorY, L.motorZ);
        bar.rotation.x = (g / 3) * Math.PI;
        animGroup.add(bar);
    }
    guardBarGeo.dispose();

    // Primary Rotary Mechanism: Cooling Fan Rotor (Concentric at [0, 0, 0], aoAxis: 'radial_x')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.fanX, L.motorY, L.motorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([
        [0, -0.022 * S], [0.024 * S, -0.022 * S], [0.024 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    fanHubGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('comp_fan_hub', fanHubGeo, matFanRotor)));

    const bladeGeo = makeRoundedBox(0.014 * S, L.rFan * 0.72, 0.028 * S, 0.003 * S, 1, 2.4);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`comp_fan_blade_${b + 1}`, bladeGeo, matFanRotor);
        blade.position.set(0, Math.cos(ang) * (L.rFan * 0.52), Math.sin(ang) * (L.rFan * 0.52));
        blade.rotation.set(ang, 0.38, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 5. Cast-Aluminum Piston Cylinder Head & Cooling Fins
    const crankcase = markNamedPart(makeMesh('comp_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.145 * S, 0.155 * S, 0.022 * S, 2, L.smooth)), matCastAlum));
    crankcase.position.set(L.cylX, L.motorY, L.motorZ);
    animGroup.add(crankcase);

    const cylCore = makeMesh('comp_cylinder_core', makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, L.cylH], [0, L.cylH]
    ], 14), matCastAlum);
    cylCore.position.set(L.cylX, L.cylBaseY, L.motorZ);
    animGroup.add(cylCore);

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.148 * S, 0.011 * S, 0.148 * S, 0.012 * S, 1, 2.55));
    const finSpan = L.cylH - 0.036 * S;
    for (let f = 0; f < L.finCount; f++) {
        const frac = L.finCount > 1 ? f / (L.finCount - 1) : 0.5;
        const fin = makeMesh(`comp_cooling_fin_${f + 1}`, finGeo, matCastAlum);
        fin.position.set(L.cylX, L.cylBaseY + 0.024 * S + frac * finSpan, L.motorZ);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const cylCapY = L.cylBaseY + L.cylH + 0.014 * S;
    const cylCap = markNamedPart(makeMesh('comp_cylinder_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.152 * S, 0.032 * S, 0.152 * S, 0.014 * S, 2, L.smooth)), matDarkSteel));
    cylCap.position.set(L.cylX, cylCapY, L.motorZ);
    animGroup.add(cylCap);

    const headBoltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0, 0.014 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`comp_head_bolt_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, headBoltGeo, matBrass);
            bolt.position.set(L.cylX + sx * 0.052 * S, cylCapY + 0.014 * S, L.motorZ + sz * 0.052 * S);
            animGroup.add(bolt);
        }
    }
    headBoltGeo.dispose();

    // Rear Acoustic Intake Muffler Filter (-Z Back Detail)
    const mufflerStem = makeStrutBetween('comp_intake_stem', [L.cylX, cylCapY - 0.010 * S, L.motorZ - 0.055 * S], [L.cylX, cylCapY - 0.010 * S, L.motorZ - 0.125 * S], 0.012 * S, matBrass, { parent: animGroup });
    const mufflerBody = markNamedPart(makeMesh('comp_intake_muffler', makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.036 * S, 0.010 * S], [0.036 * S, 0.058 * S],
        [0.030 * S, 0.068 * S], [0, 0.068 * S]
    ], 14), matRubber));
    mufflerBody.rotation.x = -Math.PI * 0.5;
    mufflerBody.position.set(L.cylX, cylCapY - 0.010 * S, L.motorZ - 0.115 * S);
    animGroup.add(mufflerBody);

    // Copper Braided High-Pressure Transfer Line
    const tubeEndY = hasAirTank ? (L.tankY + L.rTank * 0.62) : (L.deckY + 0.006 * S);
    const transferPts = [
        [L.cylX + 0.062 * S, cylCapY - 0.008 * S, L.motorZ],
        [L.cylX + 0.125 * S, cylCapY - 0.012 * S, L.motorZ - 0.025 * S],
        [L.cylX + 0.135 * S, L.motorY + 0.010 * S, L.motorZ - 0.048 * S],
        [L.cylX + 0.105 * S, tubeEndY + 0.025 * S, L.motorZ - 0.018 * S],
        [L.cylX + 0.095 * S, tubeEndY - 0.012 * S, L.motorZ]
    ];
    const transferTube = markNamedPart(makeMesh('comp_copper_transfer_line', makeTaperedTube(transferPts, 0.010 * S, 18, 10), matCopper));
    animGroup.add(transferTube);

    // 6. Tubular Carry Handle with Soft Rubber Grip
    const handlePts = [
        [-0.17 * S, L.deckY + 0.005 * S, L.motorZ],
        [-0.17 * S, L.handleTopY - 0.035 * S, L.motorZ],
        [-0.13 * S, L.handleTopY, L.motorZ],
        [0.14 * S, L.handleTopY, L.motorZ],
        [0.18 * S, L.handleTopY - 0.035 * S, L.motorZ],
        [0.18 * S, L.deckY + 0.005 * S, L.motorZ]
    ];
    const handleBar = markNamedPart(makeMesh('comp_carry_handle', makeTaperedTube(handlePts, 0.012 * S, 22, 10), matDarkSteel));
    animGroup.add(handleBar);

    const gripGeo = makeLatheProfile([
        [0, -0.095 * S], [0.020 * S, -0.095 * S], [0.023 * S, -0.075 * S],
        [0.023 * S, 0.075 * S], [0.020 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    gripGeo.rotateZ(-Math.PI * 0.5);
    const handleGrip = makeMesh('comp_handle_grip', gripGeo, matRubber);
    handleGrip.position.set(0.005 * S, L.handleTopY, L.motorZ);
    animGroup.add(handleGrip);

    // 7. Front-Left Recessed Control Box, Rocker Switch, Status LED & Spec Nameplate
    const ctrlBox = markNamedPart(makeMesh('comp_control_box', makeRecessedPanel(0.145 * S, 0.105 * S, 0.088 * S, 0.012 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matDarkSteel));
    ctrlBox.position.set(-0.085 * S, L.motorY - 0.010 * S, L.motorZ + L.rMotor + 0.026 * S);
    animGroup.add(ctrlBox);

    const rockerSwitch = markNamedPart(makeMesh('comp_power_switch', makeRoundedBox(0.034 * S, 0.044 * S, 0.022 * S, 0.005 * S, 1, 2.4), matGlow));
    rockerSwitch.position.set(-0.120 * S, L.motorY - 0.008 * S, L.motorZ + L.rMotor + 0.064 * S);
    rockerSwitch.rotation.x = -0.18;
    animGroup.add(rockerSwitch);

    const statusBezel = makeMesh('comp_led_bezel', makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.010 * S], [0, 0.010 * S]], 10), matBrass);
    statusBezel.rotation.x = Math.PI * 0.5;
    statusBezel.position.set(-0.052 * S, L.motorY + 0.014 * S, L.motorZ + L.rMotor + 0.056 * S);
    animGroup.add(statusBezel);

    const statusLed = makeMesh('comp_status_led', new THREE.SphereGeometry(0.009 * S, 10, 8), matGlow, false);
    statusLed.position.set(-0.052 * S, L.motorY + 0.014 * S, L.motorZ + L.rMotor + 0.066 * S);
    animGroup.add(statusLed);

    mountSurfaceDecal('comp_spec_nameplate', deck, matSpecPlate, [0.16 * S, 0.024 * S], {
        face: '+z', offsetUV: [-0.08 * S, 0], surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Rear Power Cord Grommet & Thermal Overload Reset Button
    const cordGrommet = makeMesh('comp_power_grommet', makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.014 * S, 0.036 * S], [0.009 * S, 0.052 * S], [0, 0.052 * S]
    ], 10), matRubber);
    cordGrommet.rotation.x = -Math.PI * 0.5;
    cordGrommet.position.set(-0.12 * S, L.deckY + 0.005 * S, -L.deckD * 0.48);
    animGroup.add(cordGrommet);

    const resetBtn = makeMesh('comp_thermal_reset', makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.016 * S], [0.010 * S, 0.024 * S], [0, 0.024 * S]
    ], 10), matCopper);
    resetBtn.rotation.x = -Math.PI * 0.5;
    resetBtn.position.set(-0.04 * S, L.motorY - 0.010 * S, L.motorZ - L.rMotor + 0.004 * S);
    animGroup.add(resetBtn);

    // 8. Front-Right Pressure Regulator, Rotary Knob, Circular PSI Gauge & Optional Moisture Trap
    const riserBotY = hasAirTank ? (L.tankY + L.rTank * 0.58) : (L.deckY - 0.005 * S);
    makeStrutBetween('comp_reg_riser', [L.regX, riserBotY, L.regZ], [L.regX, L.regY, L.regZ], 0.013 * S, matBrass, { parent: animGroup });
    makeStrutBetween('comp_reg_bridge', [L.cylX + 0.055 * S, L.regY, L.motorZ + 0.02 * S], [L.regX, L.regY, L.regZ], 0.011 * S, matBrass, { parent: animGroup });

    const regManifold = markNamedPart(makeMesh('comp_regulator_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.054 * S, 0.064 * S, 0.010 * S, 2, L.smooth)), matBrass));
    regManifold.position.set(L.regX, L.regY, L.regZ);
    animGroup.add(regManifold);

    // Secondary Rotary Mechanism: Pressure Regulator Knob
    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.regX, L.regKnobY, L.regZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const knobGeo = makeLatheProfile([
        [0, -0.026 * S], [0.014 * S, -0.026 * S], [0.014 * S, 0.004 * S],
        [L.rKnob, 0.008 * S], [L.rKnob, 0.044 * S],
        [L.rKnob * 0.86, 0.050 * S], [0, 0.050 * S]
    ], 14);
    valvePivot.add(markNamedPart(makeMesh('comp_regulator_knob', knobGeo, matKnurl)));

    const knobCap = makeMesh('comp_regulator_cap', makeLatheProfile([
        [0, 0.048 * S], [L.rKnob * 0.62, 0.048 * S], [L.rKnob * 0.62, 0.054 * S], [0, 0.054 * S]
    ], 12), matBrass);
    valvePivot.add(knobCap);

    // Circular PSI/BAR Pressure Gauge Facing +Z
    const gaugeZ = L.regZ + 0.052 * S;
    makeStrutBetween('comp_gauge_stem', [L.regX, L.regY, L.regZ + 0.022 * S], [L.regX, L.regY, gaugeZ], 0.010 * S, matBrass, { parent: animGroup });

    const gaugeGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rGauge * 0.94, -0.018 * S], [L.rGauge, -0.012 * S],
        [L.rGauge, 0.016 * S], [L.rGauge * 0.92, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(20, 14));
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('comp_pressure_gauge', gaugeGeo, matBrass));
    gaugeBody.position.set(L.regX, L.regY, gaugeZ);
    animGroup.add(gaugeBody);

    const dialSize = L.rGauge * 2 * 0.84;
    mountSurfaceDecal('comp_gauge_dial', gaugeBody, matGaugeDecal, [dialSize, dialSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0038 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.0055 * S, 8, lodSeg(20, 14));
    const gaugeRim = makeMesh('comp_gauge_bezel', gaugeRimGeo, matDarkSteel);
    gaugeRim.position.set(L.regX, L.regY, gaugeZ + 0.019 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const gaugeLensGeo = new THREE.SphereGeometry(L.rGauge * 0.86, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.32);
    gaugeLensGeo.rotateX(Math.PI * 0.5);
    const gaugeLens = makeMesh('comp_gauge_lens', gaugeLensGeo, matGlass, false);
    gaugeLens.position.set(L.regX, L.regY, gaugeZ - 0.006 * S);
    animGroup.add(gaugeLens);

    // Quick-Disconnect Air Hose Outlet (+X)
    const outletGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S],
        [0.012 * S, 0.026 * S], [0.012 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    outletGeo.rotateZ(-Math.PI * 0.5);
    const airOutlet = markNamedPart(makeMesh('comp_air_outlet_port', outletGeo, matBrass));
    airOutlet.position.set(L.regX + 0.026 * S, L.regY, L.regZ);
    animGroup.add(airOutlet);

    // Optional Moisture Trap Glass Bowl + Bronze Filter + Protective Cage
    if (hasMoistureTrap) {
        const bowlTopY = L.regY - 0.022 * S;
        const bowlH = 0.095 * S;
        const bowlGeo = makeLatheProfile([
            [0, -bowlH], [L.rBowl * 0.52, -bowlH], [L.rBowl * 0.88, -bowlH * 0.78],
            [L.rBowl, -bowlH * 0.12], [L.rBowl * 0.94, 0], [0, 0]
        ], lodSeg(16, 12));
        const moistureBowl = markNamedPart(makeMesh('comp_moisture_trap_bowl', bowlGeo, matGlass, false));
        moistureBowl.position.set(L.regX, bowlTopY, L.regZ);
        animGroup.add(moistureBowl);

        const filterCore = makeMesh('comp_filter_cartridge', makeLatheProfile([
            [0, -bowlH * 0.62], [L.rBowl * 0.44, -bowlH * 0.62],
            [L.rBowl * 0.48, -0.004 * S], [0, -0.004 * S]
        ], 10), matBrass);
        filterCore.position.set(L.regX, bowlTopY, L.regZ);
        animGroup.add(filterCore);

        const purgePin = makeMesh('comp_moisture_purge_pin', makeLatheProfile([
            [0, -0.026 * S], [0.007 * S, -0.026 * S], [0.010 * S, 0], [0, 0]
        ], 8), matBrass);
        purgePin.position.set(L.regX, bowlTopY - bowlH + 0.004 * S, L.regZ);
        animGroup.add(purgePin);

        const cageRibGeo = makeRoundedBox(0.006 * S, bowlH * 0.92, 0.008 * S, 0.002 * S, 1, 2.4);
        for (let c = 0; c < 3; c++) {
            const ang = (c / 3) * Math.PI * 2 + 0.5;
            const rib = makeMesh(`comp_trap_cage_rib_${c + 1}`, cageRibGeo, matDarkSteel);
            rib.position.set(L.regX + Math.cos(ang) * (L.rBowl + 0.004 * S), bowlTopY - bowlH * 0.48, L.regZ + Math.sin(ang) * (L.rBowl + 0.004 * S));
            rib.rotation.y = -ang;
            animGroup.add(rib);
        }
        cageRibGeo.dispose();

        const holderArm = makeStrutBetween('comp_airbrush_holder_arm', [L.regX + 0.018 * S, L.regY + 0.018 * S, L.regZ - 0.018 * S], [L.regX + 0.056 * S, L.regY + 0.048 * S, L.regZ - 0.056 * S], 0.007 * S, matDarkSteel, { parent: animGroup });
        const holderCradle = makeMesh('comp_airbrush_holder_cradle', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 6, 12, Math.PI * 1.35), matRubber);
        holderCradle.position.set(L.regX + 0.058 * S, L.regY + 0.054 * S, L.regZ - 0.058 * S);
        holderCradle.rotation.set(0.4, 0.6, Math.PI * 0.8);
        animGroup.add(holderCradle);
    }

    // 9. Standard Pipe Ports & Analytical Collider
    addSocket('port_a', animGroup, [L.portAX, L.regY, L.regZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portBX, L.portBY, L.portBZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_compressor_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
// Asset: airbrush_compressor | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Align: bottom-only
// Desktop piston airbrush compressor with receiver tank, cooling fins, moisture trap, rotary fan & PSI gauge.

export const meta = {
    id: 'airbrush_compressor',
    name: 'Airbrush Compressor',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'pressure_regulator', 'tool_holder'],
    sceneTags: ['compressor', 'airbrush', 'workshop', 'factory', 'machinery', 'pneumatic', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_black', options: ['studio_black', 'cobalt_pro', 'crimson_custom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasAirTank: { type: 'boolean', group: 'structure', default: true },
        hasToolCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Studio Pro Tank Unit',
            values: { colorway: 'studio_black', accentColor: '', finCount: 6, hasAirTank: true, hasToolCradle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Tankless Hobby',
            values: { colorway: 'cobalt_pro', accentColor: '', finCount: 4, hasAirTank: false, hasToolCradle: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Fin Workshop',
            values: { colorway: 'crimson_custom', accentColor: '', finCount: 8, hasAirTank: true, hasToolCradle: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Studio Active',
            values: { colorway: 'studio_black', accentColor: '#00E5FF', finCount: 7, hasAirTank: true, hasToolCradle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Cobalt Tank',
            values: { colorway: 'cobalt_pro', accentColor: '#FF9E2C', finCount: 5, hasAirTank: true, hasToolCradle: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['airbrush_spray_booth', 'hobby_paint_rack', 'pneumatic_hose_reel', 'workshop_workbench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_black', 'cobalt_pro', 'crimson_custom'], 'studio_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 4, 8, 6);
    const hasAirTank = options.hasAirTank !== undefined ? Boolean(options.hasAirTank) : true;
    const hasToolCradle = options.hasToolCradle !== undefined ? Boolean(options.hasToolCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasAirTank, hasToolCradle, nightMode, scale: S });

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
        studio_black: { body: '#2C323B', trim: '#C93B4B', alu: '#B8C4D0', brass: '#D4A24C', hose: '#2F6FD6', glow: '#3FB950' },
        cobalt_pro: { body: '#2856A8', trim: '#E2A03F', alu: '#C8D2DC', brass: '#D4A24C', hose: '#1E242C', glow: '#00E5FF' },
        crimson_custom: { body: '#A82E3A', trim: '#252A33', alu: '#C4CED8', brass: '#E0B25A', hose: '#242930', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = 0.052 * S;
    const rTank = 0.132 * S;
    const tankLenX = 0.62 * S;
    const tankY = footH + rTank - 0.012 * S;
    const deckY = hasAirTank ? (tankY + rTank + 0.014 * S) : (footH + 0.054 * S);
    const rMotor = 0.102 * S;
    const motorLenZ = 0.245 * S;
    const motorX = 0.045 * S;
    const motorY = deckY + rMotor + 0.022 * S;
    const cylBaseY = motorY + rMotor - 0.016 * S;
    const cylH = (0.115 + finCount * 0.012) * S;
    const headY = cylBaseY + cylH + 0.016 * S;
    const regX = -0.195 * S;
    const regZ = 0.032 * S;
    const manifoldY = motorY + 0.024 * S;

    const L = strictLayout({
        S,
        finCount,
        hasAirTank,
        hasToolCradle,
        footH,
        rFoot: 0.042 * S,
        footX: 0.21 * S,
        footZ: 0.115 * S,
        rTank,
        tankLenX,
        tankY,
        deckY,
        rMotor,
        motorLenZ,
        motorX,
        motorY,
        fanZ: -motorLenZ * 0.5 - 0.016 * S,
        rFan: rMotor * 0.78,
        cylZ: 0.024 * S,
        cylBaseY,
        cylH,
        rCyl: 0.064 * S,
        headY,
        regX,
        regZ,
        manifoldY,
        rGauge: 0.048 * S,
        rTrap: 0.036 * S,
        trapH: 0.115 * S,
        switchX: 0.205 * S,
        switchZ: 0.068 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_comp_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.56, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_comp_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.32
    });
    const matCastAlu = makeMat('mat_comp_alu', 'metal_hardware', {
        color: pal.alu, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_comp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_comp_rubber', 'secondary_trim', {
        color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matHose = makeMat('mat_comp_hose', 'cloth_accent', {
        color: pal.hose, roughness: 0.72, metalness: 0.04, microKind: 'woven_basket'
    });
    const matFan = makeMat('mat_comp_fan', 'metal_hardware', {
        color: '#464F5C', roughness: 0.34, metalness: 0.44, hdrMetalness: 0.74, aoAxis: 'radial_z'
    });
    const matRegKnob = makeMat('mat_comp_reg_knob', 'secondary_trim', {
        color: '#262B34', roughness: 0.50, metalness: 0.12, microKind: 'knurled_grip', aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_comp_trap_glass', 'glass_clear', {
        color: '#D4F0FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_comp_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_comp_gauge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F7F9FC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#252A33';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, -0.35, 0.55);
        ctx2d.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = (Math.PI * 0.78) + (i / 10) * (Math.PI * 1.44);
            const r0 = w * (i % 2 === 0 ? 0.28 : 0.33);
            const r1 = w * 0.40;
            ctx2d.strokeStyle = i >= 8 ? '#C93B4B' : '#1E242C';
            ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#1E242C';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', cx, cy + 54, w * 0.44);
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillStyle = '#525964';
        ctx2d.fillText('BAR', cx, cy + 78, w * 0.40);
        ctx2d.strokeStyle = '#D9383A';
        ctx2d.lineWidth = 8;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 12, cy + 10);
        ctx2d.lineTo(cx + 58, cy - 48);
        ctx2d.stroke();
        ctx2d.fillStyle = '#252A33';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_comp_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(22, 22, w - 44, 34);
        ctx2d.fillStyle = '#14181F';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PRO AIRBRUSH COMP-186', w * 0.5, 47, w - 60);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 19px sans-serif';
        ctx2d.fillText('MAX 4.0 BAR / 58 PSI · OIL-FREE', w * 0.5, 86, w - 56);
        ctx2d.fillStyle = '#9BA6B2';
        ctx2d.font = '16px sans-serif';
        ctx2d.fillText('AUTO-STOP THERMAL GUARD · 1/5 HP', w * 0.5, 112, w - 56);
    }, { width: 512, height: 128, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_comp_body) matByName.mat_comp_body.color.set(p.body);
        if (matByName.mat_comp_trim) matByName.mat_comp_trim.color.set(p.trim);
        if (matByName.mat_comp_hose) matByName.mat_comp_hose.color.set(p.hose);
        if (matByName.mat_comp_led) {
            matByName.mat_comp_led.color.set(g);
            setDayEmissive(matByName.mat_comp_led, g, 0.32);
            setNightEmissive(matByName.mat_comp_led, g, 1.60);
        }
        if (matByName.mat_comp_gauge_decal) {
            setDayEmissive(matByName.mat_comp_gauge_decal, g, 0.18);
            setNightEmissive(matByName.mat_comp_gauge_decal, g, 1.15);
        }
    });

    // 1. Rubber vibration-damping suction feet (4 corners, y = 0)
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, 0.012 * S], [L.rFoot * 0.64, L.footH * 0.55],
        [L.rFoot * 0.72, L.footH], [0, L.footH]
    ], 14);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`comp_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * L.footX, 0, sz * L.footZ);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Primary Lower Mass: Pressurized Air Tank OR Low-Profile Tankless Cast Plinth
    if (L.hasAirTank) {
        const halfCyl = L.tankLenX * 0.34;
        const tankProfile = [[0, -L.tankLenX * 0.5]];
        for (let i = 1; i <= 5; i++) {
            const a = (i / 5) * (Math.PI * 0.5);
            tankProfile.push([Math.sin(a) * L.rTank, -halfCyl - Math.cos(a) * (L.tankLenX * 0.16)]);
        }
        tankProfile.push([L.rTank, halfCyl]);
        for (let i = 1; i <= 5; i++) {
            const a = (i / 5) * (Math.PI * 0.5);
            tankProfile.push([Math.cos(a) * L.rTank, halfCyl + Math.sin(a) * (L.tankLenX * 0.16)]);
        }
        tankProfile.push([0, L.tankLenX * 0.5]);
        const tankGeo = makeLatheProfile(tankProfile, 22);
        tankGeo.rotateZ(-Math.PI * 0.5);
        const airTank = markNamedPart(makeMesh('comp_air_tank', tankGeo, matBody));
        airTank.position.set(0, L.tankY, 0);
        animGroup.add(airTank);
        tankGeo.dispose();

        // Welded tank seam rings
        const weldGeo = new THREE.TorusGeometry(L.rTank + 0.004 * S, 0.006 * S, 8, 22);
        weldGeo.rotateY(Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const weld = makeMesh(`comp_tank_weld_${sx > 0 ? 'l' : 'r'}`, weldGeo, matBody);
            weld.position.set(sx * halfCyl, L.tankY, 0);
            animGroup.add(weld);
        }
        weldGeo.dispose();

        // Lower steel saddle brackets bridging tank to all 4 rubber feet
        const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, L.footZ * 2.25, 0.012 * S, 2, smooth));
        for (const sx of [-1, 1]) {
            const saddle = makeMesh(`comp_tank_saddle_${sx > 0 ? 'l' : 'r'}`, saddleGeo, matBody);
            saddle.position.set(sx * L.footX, L.footH + 0.032 * S, 0);
            animGroup.add(saddle);
        }
        saddleGeo.dispose();

        // Top welded mounting deck plate on tank
        const topDeck = markNamedPart(makeMesh(
            'comp_top_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.032 * S, 0.21 * S, 0.010 * S, 2, smooth)),
            matBody
        ));
        topDeck.position.set(0, L.deckY - 0.012 * S, 0);
        animGroup.add(topDeck);

        // Front flat spec plate mounted proud of tank belly
        const specHost = makeMesh(
            'comp_spec_plate_host',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.068 * S, 0.024 * S, 0.005 * S, 1, 2.6)),
            matTrim
        );
        specHost.position.set(0.02 * S, L.tankY + 0.012 * S, L.rTank - 0.002 * S);
        animGroup.add(specHost);
        mountSurfaceDecal('comp_spec_decal', specHost, matSpecDecal, [0.22 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
        });

        // Bottom brass moisture drain petcock (strictly above y = 0.014 * S)
        const drainGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0.022 * S, 0.018 * S],
            [0.022 * S, 0.034 * S], [0.015 * S, 0.044 * S], [0, 0.044 * S]
        ], 10);
        const tankDrain = makeMesh('comp_tank_drain', drainGeo, matBrass);
        tankDrain.position.set(0, L.tankY - L.rTank - 0.024 * S, 0);
        animGroup.add(tankDrain);
        drainGeo.dispose();

        // Side brass safety pressure-relief valve (+X tank end)
        const reliefGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.022 * S, 0.035 * S], [0.015 * S, 0.035 * S],
            [0.015 * S, 0.062 * S], [0.008 * S, 0.068 * S], [0, 0.068 * S]
        ], 12);
        reliefGeo.rotateZ(-Math.PI * 0.5);
        const reliefValve = makeMesh('comp_tank_relief_valve', reliefGeo, matBrass);
        reliefValve.position.set(L.tankLenX * 0.5 - 0.012 * S, L.tankY + 0.02 * S, 0);
        animGroup.add(reliefValve);
        reliefGeo.dispose();

        const pullRingGeo = new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12);
        pullRingGeo.rotateY(Math.PI * 0.5);
        const pullRing = makeMesh('comp_relief_pull_ring', pullRingGeo, matCastAlu);
        pullRing.position.set(L.tankLenX * 0.5 + 0.062 * S, L.tankY + 0.02 * S, 0);
        animGroup.add(pullRing);
        pullRingGeo.dispose();
    } else {
        const plinth = markNamedPart(makeMesh(
            'comp_tankless_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.068 * S, 0.285 * S, 0.016 * S, 2, smooth)),
            matBody
        ));
        plinth.position.set(0, L.footH + 0.026 * S, 0);
        animGroup.add(plinth);
        mountSurfaceDecal('comp_spec_decal', plinth, matSpecDecal, [0.22 * S, 0.054 * S], {
            face: '+z', offsetUV: [0.02 * S, 0], surfaceOffset: 0.004 * S, parent: animGroup
        });
    }

    // 3. Motor Housing Barrel, Stanchions, Front End-Bell & Rear Fan Shroud
    const motorStandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.052 * S, 0.044 * S, 0.008 * S, 1, 2.5));
    for (const sz of [-0.068 * S, 0.068 * S]) {
        const stand = makeMesh(`comp_motor_stand_${sz > 0 ? 'f' : 'b'}`, motorStandGeo, matBody);
        stand.position.set(L.motorX, L.deckY + 0.018 * S, sz);
        animGroup.add(stand);
    }
    motorStandGeo.dispose();

    const motorBarrelGeo = makeLatheProfile([
        [0, -L.motorLenZ * 0.5], [L.rMotor * 0.94, -L.motorLenZ * 0.5],
        [L.rMotor, -L.motorLenZ * 0.44], [L.rMotor, L.motorLenZ * 0.44],
        [L.rMotor * 0.92, L.motorLenZ * 0.5], [0, L.motorLenZ * 0.5]
    ], 20);
    motorBarrelGeo.rotateX(Math.PI * 0.5);
    const motorBarrel = markNamedPart(makeMesh('comp_motor_barrel', motorBarrelGeo, matBody));
    motorBarrel.position.set(L.motorX, L.motorY, 0);
    animGroup.add(motorBarrel);
    motorBarrelGeo.dispose();

    // Front dome end-bell (+Z)
    const frontBellGeo = makeLatheProfile([
        [0, 0], [L.rMotor * 0.94, 0], [L.rMotor * 0.90, 0.026 * S],
        [L.rMotor * 0.68, 0.048 * S], [L.rMotor * 0.34, 0.056 * S], [0, 0.056 * S]
    ], 18);
    frontBellGeo.rotateX(Math.PI * 0.5);
    const frontBell = makeMesh('comp_motor_front_bell', frontBellGeo, matCastAlu);
    frontBell.position.set(L.motorX, L.motorY, L.motorLenZ * 0.5 - 0.008 * S);
    animGroup.add(frontBell);
    frontBellGeo.dispose();

    // Accent trim band around motor belly
    const motorBandGeo = new THREE.TorusGeometry(L.rMotor + 0.003 * S, 0.008 * S, 8, 22);
    const motorBand = makeMesh('comp_motor_trim_band', motorBandGeo, matTrim);
    motorBand.position.set(L.motorX, L.motorY, 0.018 * S);
    animGroup.add(motorBand);
    motorBandGeo.dispose();

    // Rear open fan shroud cowl (-Z) + protective guard ring
    const shroudGeo = makeLatheProfile([
        [L.rMotor * 0.86, 0], [L.rMotor * 1.03, 0], [L.rMotor * 1.03, 0.046 * S],
        [L.rMotor * 0.92, 0.054 * S], [L.rMotor * 0.86, 0.046 * S]
    ], 20);
    shroudGeo.rotateX(-Math.PI * 0.5);
    const rearShroud = markNamedPart(makeMesh('comp_rear_fan_shroud', shroudGeo, matBody));
    rearShroud.position.set(L.motorX, L.motorY, -L.motorLenZ * 0.5 + 0.012 * S);
    animGroup.add(rearShroud);
    shroudGeo.dispose();

    const guardRingGeo = new THREE.TorusGeometry(L.rMotor * 0.88, 0.008 * S, 8, 20);
    const guardRing = makeMesh('comp_fan_guard_ring', guardRingGeo, matCastAlu);
    guardRing.position.set(L.motorX, L.motorY, L.fanZ - 0.022 * S);
    animGroup.add(guardRing);
    guardRingGeo.dispose();

    const guardBarGeo = makeRoundedBox(L.rMotor * 1.72, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5);
    const guardBarH = makeMesh('comp_fan_guard_h', guardBarGeo, matCastAlu);
    guardBarH.position.set(L.motorX, L.motorY, L.fanZ - 0.024 * S);
    const guardBarV = makeMesh('comp_fan_guard_v', guardBarGeo, matCastAlu);
    guardBarV.rotation.z = Math.PI * 0.5;
    guardBarV.position.set(L.motorX, L.motorY, L.fanZ - 0.024 * S);
    animGroup.add(guardBarH, guardBarV);
    guardBarGeo.dispose();

    // 4. Articulated Rear Cooling Fan (`rotor_pivot` — Z-axis continuous spin, radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.motorX, L.motorY, L.fanZ], {
        role: 'cooling_fan', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 90, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([
        [0, -0.016 * S], [0.028 * S, -0.016 * S], [0.026 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    fanHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('comp_fan_hub', fanHubGeo, matFan));
    fanHubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rFan * 0.72, 0.024 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    for (let b = 0; b < 5; b++) {
        const ang = (b / 5) * Math.PI * 2;
        const bladeWrap = new THREE.Group();
        bladeWrap.rotation.z = ang;
        const blade = makeMesh(`comp_fan_blade_${b + 1}`, bladeGeo, matFan);
        blade.position.set(L.rFan * 0.52, 0, 0);
        blade.rotation.x = 0.34;
        bladeWrap.add(blade);
        rotorPivot.add(bladeWrap);
    }
    bladeGeo.dispose();

    // 5. Vertical Reciprocating Piston Cylinder, Cast Cooling Fins, Cylinder Head & Carry Handle
    const cylGeo = makeLatheProfile([
        [0, 0], [L.rCyl * 1.12, 0], [L.rCyl, 0.02 * S], [L.rCyl, L.cylH], [0, L.cylH]
    ], 16);
    const pistonCyl = markNamedPart(makeMesh('comp_piston_cylinder', cylGeo, matCastAlu));
    pistonCyl.position.set(L.motorX, L.cylBaseY, L.cylZ);
    animGroup.add(pistonCyl);
    cylGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.184 * S, 0.011 * S, 0.168 * S, 0.004 * S, 1, 2.55));
    const finSpan = L.cylH - 0.028 * S;
    for (let f = 0; f < L.finCount; f++) {
        const t = L.finCount > 1 ? f / (L.finCount - 1) : 0.5;
        const fin = makeMesh(`comp_cooling_fin_${f + 1}`, finGeo, matCastAlu);
        fin.position.set(L.motorX, L.cylBaseY + 0.018 * S + t * finSpan, L.cylZ);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const headCap = markNamedPart(makeMesh(
        'comp_cylinder_head',
        bakeConvexEdgeHighlight(makeRoundedBox(0.168 * S, 0.036 * S, 0.152 * S, 0.010 * S, 2, smooth)),
        matCastAlu
    ));
    headCap.position.set(L.motorX, L.headY, L.cylZ);
    animGroup.add(headCap);

    const headBoltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0, 0.014 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`comp_head_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, headBoltGeo, matBrass);
            bolt.position.set(L.motorX + sx * 0.062 * S, L.headY + 0.016 * S, L.cylZ + sz * 0.054 * S);
            animGroup.add(bolt);
        }
    }
    headBoltGeo.dispose();

    // Top ergonomic carry handle bridging cylinder head
    const handleTopY = L.headY + 0.088 * S;
    const postGeo = makeRoundedBox(0.018 * S, 0.082 * S, 0.026 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const post = makeMesh(`comp_handle_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matBody);
        post.position.set(L.motorX + sx * 0.072 * S, L.headY + 0.048 * S, L.cylZ);
        animGroup.add(post);
    }
    postGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, -0.084 * S], [0.014 * S, -0.084 * S], [0.019 * S, -0.058 * S],
        [0.019 * S, 0.058 * S], [0.014 * S, 0.084 * S], [0, 0.084 * S]
    ], 12);
    gripGeo.rotateZ(-Math.PI * 0.5);
    const handleGrip = markNamedPart(makeMesh('comp_carry_handle', gripGeo, matRubber));
    handleGrip.position.set(L.motorX, handleTopY, L.cylZ);
    animGroup.add(handleGrip);
    gripGeo.dispose();

    // 6. Front Power Switch Console, Rocker Switch & Backlit LED Indicator
    const switchBox = markNamedPart(makeMesh(
        'comp_switch_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.092 * S, 0.076 * S, 0.010 * S, 2, smooth)),
        matBody
    ));
    switchBox.position.set(L.switchX, L.deckY + 0.042 * S, L.switchZ);
    animGroup.add(switchBox);

    const rocker = makeMesh(
        'comp_power_rocker',
        makeRoundedBox(0.028 * S, 0.036 * S, 0.018 * S, 0.004 * S, 1, 2.4),
        matTrim
    );
    rocker.rotation.x = -0.18;
    rocker.position.set(L.switchX - 0.012 * S, L.deckY + 0.046 * S, L.switchZ + 0.038 * S);
    animGroup.add(rocker);

    const ledBezelGeo = new THREE.TorusGeometry(0.012 * S, 0.004 * S, 6, 12);
    const ledBezel = makeMesh('comp_led_bezel', ledBezelGeo, matCastAlu);
    ledBezel.position.set(L.switchX + 0.020 * S, L.deckY + 0.052 * S, L.switchZ + 0.038 * S);
    animGroup.add(ledBezel);
    ledBezelGeo.dispose();

    const ledLens = makeMesh('comp_power_led', new THREE.SphereGeometry(0.010 * S, 10, 8), matGlow, false);
    ledLens.position.set(L.switchX + 0.020 * S, L.deckY + 0.052 * S, L.switchZ + 0.041 * S);
    animGroup.add(ledLens);

    // Rear power cord strain relief boot (+X rear)
    const cordBootGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.014 * S, 0.024 * S], [0.010 * S, 0.046 * S], [0, 0.046 * S]
    ], 10);
    cordBootGeo.rotateX(-Math.PI * 0.5);
    const cordBoot = makeMesh('comp_cord_strain_boot', cordBootGeo, matRubber);
    cordBoot.position.set(L.switchX, L.deckY + 0.032 * S, L.switchZ - 0.036 * S);
    animGroup.add(cordBoot);
    cordBootGeo.dispose();

    // 7. Pressure Regulator Manifold, Moisture Trap Bowl, Analog Gauge & Rotary Knob
    const manifold = markNamedPart(makeMesh(
        'comp_regulator_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.068 * S, 0.010 * S, 2, smooth)),
        matCastAlu
    ));
    manifold.position.set(L.regX, L.manifoldY, L.regZ);
    animGroup.add(manifold);

    // Copper/brass transfer tube from cylinder head to regulator manifold
    const transferPipeGeo = makeTaperedTube([
        [L.motorX - 0.076 * S, L.headY, L.cylZ],
        [L.motorX - 0.135 * S, L.headY - 0.010 * S, L.cylZ],
        [L.regX + 0.022 * S, L.headY - 0.045 * S, L.regZ],
        [L.regX + 0.022 * S, L.manifoldY + 0.012 * S, L.regZ]
    ], 0.012 * S, 16, 10);
    animGroup.add(makeMesh('comp_head_transfer_pipe', transferPipeGeo, matBrass));
    transferPipeGeo.dispose();

    // Vertical brass standpipe anchoring regulator manifold to deck/tank
    makeStrutBetween(
        'comp_manifold_riser',
        [L.regX + 0.014 * S, L.deckY - 0.008 * S, L.regZ - 0.018 * S],
        [L.regX + 0.014 * S, L.manifoldY - 0.020 * S, L.regZ - 0.018 * S],
        0.013 * S,
        matBrass,
        { embed: 0.012 * S, parent: animGroup }
    );

    // Moisture trap assembly below manifold
    const trapCollarGeo = makeLatheProfile([
        [0, 0], [L.rTrap * 1.08, 0], [L.rTrap * 1.08, 0.024 * S], [L.rTrap * 0.92, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const trapCollar = makeMesh('comp_trap_collar', trapCollarGeo, matBody);
    trapCollar.position.set(L.regX, L.manifoldY - 0.056 * S, L.regZ);
    animGroup.add(trapCollar);
    trapCollarGeo.dispose();

    // Inner sintered brass moisture filter (opaque core inside transparent bowl)
    const filterGeo = makeLatheProfile([
        [0, 0], [L.rTrap * 0.44, 0], [L.rTrap * 0.48, L.trapH * 0.56], [L.rTrap * 0.42, L.trapH * 0.62], [0, L.trapH * 0.62]
    ], 12);
    const filterCore = makeMesh('comp_trap_filter_core', filterGeo, matBrass);
    filterCore.position.set(L.regX, L.manifoldY - 0.052 * S - L.trapH * 0.64, L.regZ);
    animGroup.add(filterCore);
    filterGeo.dispose();

    // Clear polycarbonate moisture trap bowl (FrontSide, depthWrite: false)
    const bowlGeo = makeLatheProfile([
        [0, 0], [L.rTrap * 0.56, 0.006 * S], [L.rTrap * 0.96, 0.026 * S],
        [L.rTrap, L.trapH * 0.88], [L.rTrap * 0.94, L.trapH], [0, L.trapH]
    ], 18);
    const trapBowl = markNamedPart(makeMesh('comp_moisture_trap_bowl', bowlGeo, matGlass, false));
    trapBowl.position.set(L.regX, L.manifoldY - 0.050 * S - L.trapH, L.regZ);
    animGroup.add(trapBowl);
    bowlGeo.dispose();

    // Bottom brass purge pin on moisture trap
    const pinGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0], [0.007 * S, 0.020 * S], [0.013 * S, 0.022 * S], [0.013 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const purgePin = makeMesh('comp_trap_purge_pin', pinGeo, matBrass);
    purgePin.position.set(L.regX, L.manifoldY - 0.050 * S - L.trapH - 0.024 * S, L.regZ);
    animGroup.add(purgePin);
    pinGeo.dispose();

    // Rotary pressure regulator dial (`regulator_pivot` — Y-axis rotation, radial_y AO)
    const regPivot = markNamedPart(mountPivotAtLocal('regulator_pivot', animGroup, [L.regX, L.manifoldY + 0.034 * S, L.regZ], {
        role: 'pressure_regulator', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const regStemGeo = makeLatheProfile([[0, -0.008 * S], [0.018 * S, -0.008 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]], 12);
    regPivot.add(makeMesh('comp_regulator_stem', regStemGeo, matBrass));
    regStemGeo.dispose();

    const regKnobGeo = makeLatheProfile([
        [0, 0.022 * S], [0.032 * S, 0.022 * S], [0.036 * S, 0.032 * S],
        [0.036 * S, 0.064 * S], [0.028 * S, 0.072 * S], [0, 0.072 * S]
    ], 14);
    regPivot.add(markNamedPart(makeMesh('comp_regulator_knob', regKnobGeo, matRegKnob)));
    regKnobGeo.dispose();

    const regCapGeo = makeLatheProfile([[0, 0.070 * S], [0.018 * S, 0.070 * S], [0.016 * S, 0.078 * S], [0, 0.078 * S]], 12);
    regPivot.add(makeMesh('comp_regulator_cap', regCapGeo, matTrim));
    regCapGeo.dispose();

    // Analog PSI/BAR pressure gauge (+Z face of manifold)
    const gaugeStemGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.028 * S], [0, 0.028 * S]], 10);
    gaugeStemGeo.rotateX(Math.PI * 0.5);
    const gaugeStem = makeMesh('comp_gauge_stem', gaugeStemGeo, matBrass);
    gaugeStem.position.set(L.regX, L.manifoldY, L.regZ + 0.026 * S);
    animGroup.add(gaugeStem);
    gaugeStemGeo.dispose();

    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 0.94, 0], [L.rGauge, 0.008 * S],
        [L.rGauge, 0.032 * S], [L.rGauge * 0.94, 0.036 * S], [0, 0.036 * S]
    ], 20);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('comp_pressure_gauge', gaugeBodyGeo, matBody));
    gaugeBody.position.set(L.regX, L.manifoldY, L.regZ + 0.044 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.95, 0.006 * S, 8, 20);
    const gaugeBezel = makeMesh('comp_gauge_bezel', gaugeBezelGeo, matBrass);
    gaugeBezel.position.set(L.regX, L.manifoldY, L.regZ + 0.080 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('comp_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Brass quick-disconnect air outlet fitting (-X face of manifold)
    const outletGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0.012 * S, 0.026 * S],
        [0.012 * S, 0.048 * S], [0.009 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    outletGeo.rotateZ(Math.PI * 0.5);
    const outletFitting = markNamedPart(makeMesh('comp_air_outlet_fitting', outletGeo, matBrass));
    outletFitting.position.set(L.regX - 0.032 * S, L.manifoldY, L.regZ);
    animGroup.add(outletFitting);
    outletGeo.dispose();

    // 8. Optional Side Airbrush Tool Cradle & Coiled Air Hose (`hasToolCradle`)
    if (L.hasToolCradle) {
        const cradleX = L.regX - 0.088 * S;
        const cradleY = L.manifoldY + 0.038 * S;
        const cradleZ = L.regZ - 0.068 * S;

        makeStrutBetween(
            'comp_cradle_arm',
            [L.regX - 0.018 * S, L.manifoldY - 0.006 * S, L.regZ - 0.022 * S],
            [cradleX, cradleY - 0.016 * S, cradleZ],
            0.010 * S,
            matCastAlu,
            { embed: 0.010 * S, parent: animGroup }
        );

        const cradleHub = markNamedPart(makeMesh(
            'comp_tool_cradle_hub',
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.092 * S, 0.006 * S, 1, 2.5)),
            matBody
        ));
        cradleHub.position.set(cradleX, cradleY - 0.014 * S, cradleZ);
        animGroup.add(cradleHub);

        const yokeGeo = makeTaperedTube([
            [-0.020 * S, 0.028 * S, 0],
            [-0.014 * S, 0.004 * S, 0],
            [0, 0, 0],
            [0.014 * S, 0.004 * S, 0],
            [0.020 * S, 0.028 * S, 0]
        ], 0.007 * S, 12, 8);
        for (const sz of [-0.028 * S, 0.028 * S]) {
            const yoke = makeMesh(`comp_cradle_yoke_${sz > 0 ? 'f' : 'b'}`, yokeGeo, matRubber);
            yoke.position.set(cradleX, cradleY - 0.004 * S, cradleZ + sz);
            animGroup.add(yoke);
        }
        yokeGeo.dispose();

        // Coiled braided air hose looping cleanly from outlet fitting toward cradle side
        const hosePts = [
            [L.regX - 0.080 * S, L.manifoldY, L.regZ],
            [L.regX - 0.125 * S, L.manifoldY - 0.028 * S, L.regZ + 0.020 * S],
            [L.regX - 0.132 * S, L.manifoldY - 0.088 * S, L.regZ - 0.024 * S],
            [L.regX - 0.105 * S, L.manifoldY - 0.112 * S, L.regZ - 0.072 * S],
            [cradleX, cradleY - 0.038 * S, cradleZ - 0.028 * S],
            [cradleX, cradleY - 0.018 * S, cradleZ]
        ];
        const hoseGeo = makeTaperedTube(hosePts, 0.0095 * S, 24, 10);
        animGroup.add(markNamedPart(makeMesh('comp_braided_air_hose', hoseGeo, matHose)));
        hoseGeo.dispose();

        addSocket('tool_holder', animGroup, [cradleX, cradleY + 0.018 * S, cradleZ], [0, 0, 0], { accepts: ['tool'] });
    }

    // 9. Standard Machinery Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.regX - 0.090 * S, L.manifoldY, L.regZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.switchX + 0.048 * S, L.deckY + 0.036 * S, L.switchZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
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
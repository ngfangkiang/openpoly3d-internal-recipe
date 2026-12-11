// Asset: orbital_planetary_mining_drill | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Tripod Orbital Auger Rig

export const meta = {
    id: 'orbital_planetary_mining_drill',
    name: 'Orbital Planetary Mining Drill',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'orbital_drop_rig'],
    sceneTags: ['space', 'orbital', 'mining', 'drill', 'machinery', 'scifi', 'industrial', 'extraction'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_amber', options: ['orbital_amber', 'lunar_ceramic', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drillFlutes: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasTelemetryMast: { type: 'boolean', group: 'structure', default: true },
        hasOreHopper: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Amber Rig',
            values: { colorway: 'orbital_amber', accentColor: '', drillFlutes: 4, hasTelemetryMast: true, hasOreHopper: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Bore',
            values: { colorway: 'lunar_ceramic', accentColor: '', drillFlutes: 3, hasTelemetryMast: false, hasOreHopper: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Core Rig',
            values: { colorway: 'deep_cobalt', accentColor: '', drillFlutes: 6, hasTelemetryMast: true, hasOreHopper: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Bore',
            values: { colorway: 'orbital_amber', accentColor: '#00E5FF', drillFlutes: 5, hasTelemetryMast: true, hasOreHopper: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Lunar Survey Mast',
            values: { colorway: 'lunar_ceramic', accentColor: '#FF9E2C', drillFlutes: 4, hasTelemetryMast: true, hasOreHopper: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'orbital_ore_cargo_pod',
        'planetary_survey_rover',
        'exoplanet_solar_relay',
        'orbital_drop_beacon'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_amber', 'lunar_ceramic', 'deep_cobalt'], 'orbital_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drillFlutes = clampInt(options.drillFlutes, 3, 6, 4);
    const hasTelemetryMast = options.hasTelemetryMast !== undefined ? Boolean(options.hasTelemetryMast) : true;
    const hasOreHopper = options.hasOreHopper !== undefined ? Boolean(options.hasOreHopper) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drillFlutes, hasTelemetryMast, hasOreHopper, nightMode, scale: S });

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
        orbital_amber: { hull: '#D88A2C', frame: '#383F4B', drill: '#B8C4D0', brass: '#D4A24C', pad: '#262B33', glow: '#00E5FF' },
        lunar_ceramic: { hull: '#DCE4EC', frame: '#3D4554', drill: '#A8B6C4', brass: '#C9963E', pad: '#282D36', glow: '#FF9E2C' },
        deep_cobalt: { hull: '#2F6FD6', frame: '#323A46', drill: '#C2CDD8', brass: '#D4A24C', pad: '#232830', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        drillFlutes,
        padH: 0.11 * S,
        rFoot: 1.08 * S,
        rCollarOuter: 0.42 * S,
        rCollarInner: 0.24 * S,
        collarH: 0.12 * S,
        deckY: 1.18 * S,
        hullH: 0.92 * S,
        hullMidY: 1.64 * S,
        topDeckY: 2.10 * S,
        capTopY: 2.46 * S,
        rDeck: 0.72 * S,
        rHull: 0.62 * S,
        rGyro: 0.46 * S,
        ringY: 1.02 * S,
        drillTopY: 1.24 * S,
        drillLen: 1.18 * S,
        rDrillTop: 0.22 * S,
        rDrillTip: 0.035 * S,
        coreY: 2.28 * S,
        rGauge: 0.095 * S,
        rHopper: 0.21 * S,
        rDish: 0.26 * S
    });

    const smooth = roleProfile.smoothness || 2.35;
    const bevSeg = roleProfile.bevelSegments || 2;

    const matHull = makeMat('mat_drill_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.46,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drill_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matDrill = makeMat('mat_drill_auger', 'metal_hardware', {
        color: pal.drill, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_drill_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matPad = makeMat('mat_drill_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drill_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_drill_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true, aoAxis: 'radial_y'
    });

    const matHud = makeCanvasDecal('mat_drill_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('BORE DEPTH: 412m', 28, 62, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('RPM: 360  TORQUE: 94%', 28, 108, w - 56);
        for (let b = 0; b < 8; b++) {
            const barH = 26 + ((b * 19 + 31) % 68);
            ctx2d.fillStyle = b > 5 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(28 + b * 56, h - 26 - barH, 38, barH);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_drill_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161C26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 7 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.42);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_drill_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#222832';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 - 16, h * 0.28);
            ctx2d.lineTo(i * 64 - 48, h * 0.28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ORBITAL RIG-09', w * 0.5, h * 0.68, w - 36);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('CAUTION: HIGH TORQUE', w * 0.5, h * 0.90, w - 36);
    }, { width: 512, height: 192, transparent: false, roughness: 0.52, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drill_hull) matByName.mat_drill_hull.color.set(p.hull);
        if (matByName.mat_drill_frame) matByName.mat_drill_frame.color.set(p.frame);
        if (matByName.mat_drill_auger) matByName.mat_drill_auger.color.set(p.drill);
        if (matByName.mat_drill_brass) matByName.mat_drill_brass.color.set(p.brass);
        if (matByName.mat_drill_pad) matByName.mat_drill_pad.color.set(p.pad);
        if (matByName.mat_drill_glow) {
            matByName.mat_drill_glow.color.set(g);
            setDayEmissive(matByName.mat_drill_glow, g, 0.32);
            setNightEmissive(matByName.mat_drill_glow, g, 1.55);
        }
        if (matByName.mat_drill_hud) {
            setDayEmissive(matByName.mat_drill_hud, g, 0.28);
            setNightEmissive(matByName.mat_drill_hud, g, 1.20);
        }
        if (matByName.mat_drill_gauge) {
            setDayEmissive(matByName.mat_drill_gauge, g, 0.22);
            setNightEmissive(matByName.mat_drill_gauge, g, 1.15);
        }
    });

    const chassisGroup = makeGroup('drill_chassis_group');
    animGroup.add(chassisGroup);

    // 1. Ground Borehole Containment Collar & Tripod Landing Legs
    const collarProfile = [
        [L.rCollarInner, 0],
        [L.rCollarOuter, 0],
        [L.rCollarOuter, L.collarH * 0.55],
        [L.rCollarOuter - 0.045 * S, L.collarH],
        [L.rCollarInner + 0.025 * S, L.collarH],
        [L.rCollarInner, L.collarH * 0.72],
        [L.rCollarInner, 0]
    ];
    const baseCollar = markNamedPart(makeMesh('drill_borehole_collar', makeLatheProfile(collarProfile, lodSeg(18, 12)), matPad));
    chassisGroup.add(baseCollar);

    const collarRingGeo = new THREE.TorusGeometry((L.rCollarInner + L.rCollarOuter) * 0.48, 0.018 * S, 8, lodSeg(20, 12));
    collarRingGeo.rotateX(Math.PI * 0.5);
    const collarRim = makeMesh('drill_collar_rim', collarRingGeo, matBrass);
    collarRim.position.set(0, L.collarH + 0.008 * S, 0);
    chassisGroup.add(collarRim);
    collarRingGeo.dispose();

    const legAnglesDeg = [58, 180, 302];
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.padH, 0.34 * S, 0.03 * S, bevSeg, smooth));
    const ankleGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.05 * S], [0.085 * S, 0.12 * S], [0, 0.12 * S]
    ], lodSeg(12, 8));
    const hipBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.28 * S, 0.028 * S, bevSeg, smooth));
    const boltGeo = makeRoundedBox(0.055 * S, 0.035 * S, 0.055 * S, 0.01 * S, 1, 2.5);

    for (let i = 0; i < legAnglesDeg.length; i++) {
        const ang = (legAnglesDeg[i] * Math.PI) / 180;
        const sx = Math.sin(ang);
        const sz = Math.cos(ang);
        const tag = i === 0 ? 'fl' : (i === 1 ? 'rear' : 'fr');

        const footX = sx * L.rFoot;
        const footZ = sz * L.rFoot;
        const hipX = sx * (L.rDeck - 0.04 * S);
        const hipZ = sz * (L.rDeck - 0.04 * S);
        const hipY = L.deckY + 0.14 * S;

        const pad = markNamedPart(makeMesh(`drill_footpad_${tag}`, footPadGeo, matPad));
        pad.position.set(footX, L.padH * 0.5, footZ);
        pad.rotation.y = ang;
        chassisGroup.add(pad);

        const ankle = makeMesh(`drill_ankle_${tag}`, ankleGeo, matFrame);
        ankle.position.set(footX, L.padH - 0.015 * S, footZ);
        chassisGroup.add(ankle);

        const hip = makeMesh(`drill_hip_clevis_${tag}`, hipBracketGeo, matFrame);
        hip.position.set(hipX, hipY, hipZ);
        hip.rotation.y = ang;
        chassisGroup.add(hip);

        makeStrutBetween(
            `drill_leg_boom_${tag}`,
            [hipX, hipY, hipZ],
            [footX, L.padH + 0.06 * S, footZ],
            [0.072 * S, 0.058 * S],
            matHull,
            { embed: 0.04 * S, radialSeg: lodSeg(10, 6), parent: chassisGroup }
        );

        const midX = hipX * 0.48 + footX * 0.52;
        const midY = hipY * 0.48 + (L.padH + 0.06 * S) * 0.52;
        const midZ = hipZ * 0.48 + footZ * 0.52;
        makeStrutBetween(
            `drill_leg_damper_${tag}`,
            [sx * (L.rDeck * 0.82), L.deckY - 0.04 * S, sz * (L.rDeck * 0.82)],
            [midX, midY, midZ],
            [0.036 * S, 0.032 * S],
            matBrass,
            { embed: 0.035 * S, radialSeg: lodSeg(8, 6), parent: chassisGroup }
        );

        makeStrutBetween(
            `drill_ground_anchor_${tag}`,
            [sx * (L.rCollarOuter - 0.03 * S), L.collarH * 0.42, sz * (L.rCollarOuter - 0.03 * S)],
            [footX - sx * 0.10 * S, L.padH * 0.45, footZ - sz * 0.10 * S],
            0.026 * S,
            matFrame,
            { embed: 0.025 * S, radialSeg: lodSeg(8, 6), parent: chassisGroup }
        );

        const footBolt = makeMesh(`drill_foot_bolt_${tag}`, boltGeo, matBrass);
        footBolt.position.set(footX + sx * 0.11 * S, L.padH + 0.012 * S, footZ + sz * 0.11 * S);
        footBolt.rotation.y = ang;
        chassisGroup.add(footBolt);
    }
    footPadGeo.dispose();
    ankleGeo.dispose();
    hipBracketGeo.dispose();
    boltGeo.dispose();

    // 2. Main Orbital Chassis Deck, Armored Hull & Top Heat-Shield Cap
    const deckRingGeo = makeLatheProfile([
        [0, L.deckY - 0.09 * S],
        [L.rDeck, L.deckY - 0.09 * S],
        [L.rDeck + 0.03 * S, L.deckY],
        [L.rDeck, L.deckY + 0.14 * S],
        [0, L.deckY + 0.14 * S]
    ], lodSeg(18, 12));
    const lowerDeck = markNamedPart(makeMesh('drill_lower_deck', deckRingGeo, matFrame));
    chassisGroup.add(lowerDeck);

    const hullBody = markNamedPart(makeMesh(
        'drill_main_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rHull * 1.92, L.hullH, L.rHull * 1.88, 0.09 * S, bevSeg, smooth, 0.92)),
        matHull
    ));
    hullBody.position.set(0, L.hullMidY, 0);
    chassisGroup.add(hullBody);

    const upperDeckCap = markNamedPart(makeMesh(
        'drill_upper_heatshield',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rHull * 1.66, 0.14 * S, L.rHull * 1.62, 0.04 * S, bevSeg, smooth)),
        matFrame
    ));
    upperDeckCap.position.set(0, L.topDeckY + 0.05 * S, 0);
    chassisGroup.add(upperDeckCap);

    // Core containment glass housing on top deck
    const coreCageGeo = makeLatheProfile([
        [0, L.topDeckY + 0.10 * S],
        [0.26 * S, L.topDeckY + 0.10 * S],
        [0.26 * S, L.topDeckY + 0.16 * S],
        [0.21 * S, L.topDeckY + 0.16 * S],
        [0.21 * S, L.topDeckY + 0.36 * S],
        [0.25 * S, L.topDeckY + 0.36 * S],
        [0.22 * S, L.capTopY + 0.06 * S],
        [0, L.capTopY + 0.06 * S]
    ], lodSeg(14, 10));
    const coreCrown = markNamedPart(makeMesh('drill_core_housing', coreCageGeo, matFrame));
    chassisGroup.add(coreCrown);

    const coreGlassGeo = makeLatheProfile([
        [0.19 * S, L.topDeckY + 0.15 * S],
        [0.23 * S, L.topDeckY + 0.15 * S],
        [0.23 * S, L.topDeckY + 0.37 * S],
        [0.19 * S, L.topDeckY + 0.37 * S],
        [0.19 * S, L.topDeckY + 0.15 * S]
    ], lodSeg(14, 10));
    const coreGlass = makeMesh('drill_core_glass', coreGlassGeo, matGlass, false);
    chassisGroup.add(coreGlass);

    // Top retro-braking vernier thrusters (4 corners for top-down polish)
    const thrusterGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.065 * S, 0.07 * S], [0.095 * S, 0.16 * S],
        [0.072 * S, 0.16 * S], [0.048 * S, 0.06 * S], [0, 0.06 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const nozzle = makeMesh(`drill_retro_thruster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, thrusterGeo, matFrame);
            nozzle.position.set(sx * 0.42 * S, L.topDeckY + 0.10 * S, sz * 0.40 * S);
            nozzle.rotation.z = -sx * 0.22;
            nozzle.rotation.x = sz * 0.22;
            chassisGroup.add(nozzle);
        }
    }
    thrusterGeo.dispose();

    // 3. Front Telemetry Console & Pressure Gauge (+Z Hero Face)
    const consoleBay = markNamedPart(makeMesh(
        'drill_console_bay',
        makeRecessedPanel(0.56 * S, 0.34 * S, 0.12 * S, 0.042 * S, 0.028 * S, 0.012 * S, { face: '+z' }),
        matFrame
    ));
    consoleBay.position.set(-0.08 * S, L.hullMidY + 0.08 * S, L.rHull * 0.94 + 0.03 * S);
    chassisGroup.add(consoleBay);

    const hudBacking = makeMesh(
        'drill_hud_backing',
        makeRoundedBox(0.46 * S, 0.24 * S, 0.02 * S, 0.006 * S, 1, 2.4),
        matPad
    );
    hudBacking.position.set(-0.08 * S, L.hullMidY + 0.08 * S, L.rHull * 0.94 + 0.072 * S);
    chassisGroup.add(hudBacking);
    mountSurfaceDecal('drill_hud_screen', hudBacking, matHud, [0.44 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: chassisGroup
    });

    const gaugeCylGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rGauge, -0.045 * S], [L.rGauge, 0.045 * S], [0, 0.045 * S]
    ], lodSeg(14, 10));
    gaugeCylGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('drill_gauge_body', gaugeCylGeo, matFrame));
    gaugeBody.position.set(0.36 * S, L.hullMidY + 0.10 * S, L.rHull * 0.94 + 0.035 * S);
    chassisGroup.add(gaugeBody);
    mountSurfaceDecal('drill_pressure_gauge', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisGroup
    });

    const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.012 * S, 8, lodSeg(16, 10));
    const gaugeBezel = makeMesh('drill_gauge_bezel', gaugeBezelGeo, matBrass);
    gaugeBezel.position.set(0.36 * S, L.hullMidY + 0.10 * S, L.rHull * 0.94 + 0.080 * S);
    chassisGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const stencilPlate = makeMesh(
        'drill_hazard_plate',
        makeRoundedBox(0.68 * S, 0.22 * S, 0.03 * S, 0.008 * S, 1, 2.4),
        matFrame
    );
    stencilPlate.position.set(0, L.hullMidY - 0.26 * S, L.rHull * 0.94 + 0.025 * S);
    chassisGroup.add(stencilPlate);
    mountSurfaceDecal('drill_hazard_stencil', stencilPlate, matStencil, [0.64 * S, 0.19 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: chassisGroup
    });

    // 4. Back Heat-Exchanger Radiator Bank (-Z Back-3/4 Polish)
    const finGeo = makeRoundedBox(0.76 * S, 0.038 * S, 0.09 * S, 0.01 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`drill_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.deckY + 0.22 * S + f * 0.145 * S, -(L.rHull * 0.94 + 0.03 * S));
        chassisGroup.add(fin);
    }
    finGeo.dispose();

    const rearManifoldGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.68 * S], [0, 0.68 * S]
    ], lodSeg(10, 6));
    for (const sx of [-1, 1]) {
        const pipe = makeMesh(`drill_rear_manifold_${sx > 0 ? 'l' : 'r'}`, rearManifoldGeo, matBrass);
        pipe.position.set(sx * 0.34 * S, L.deckY + 0.18 * S, -(L.rHull * 0.94 + 0.04 * S));
        chassisGroup.add(pipe);
    }
    rearManifoldGeo.dispose();

    // 5. Side Flanged Pipe Ports (port_a -X, port_b +X)
    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.155 * S, 0], [0.155 * S, 0.04 * S],
        [0.12 * S, 0.04 * S], [0.12 * S, 0.16 * S], [0.08 * S, 0.16 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`drill_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rHull * 0.94), L.hullMidY, 0);
        chassisGroup.add(port);
    }
    flangeGeo.dispose();

    // 6. Primary Spinning Auger Assembly (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drillTopY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const augerCoreGeo = makeLatheProfile([
        [0, -L.drillLen],
        [L.rDrillTip, -L.drillLen + 0.07 * S],
        [L.rDrillTop * 0.56, -L.drillLen * 0.52],
        [L.rDrillTop * 0.88, -0.22 * S],
        [L.rDrillTop, -0.06 * S],
        [L.rDrillTop * 1.15, 0],
        [0, 0]
    ], lodSeg(16, 10));
    rotorPivot.add(markNamedPart(makeMesh('drill_auger_core', augerCoreGeo, matDrill)));

    const chuckGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(12, L.rDrillTop * 1.38, L.rDrillTop * 1.12, 0.45), 0.11 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 })
    );
    const chuckGear = markNamedPart(makeMesh('drill_chuck_gear', chuckGearGeo, matBrass));
    chuckGear.position.set(0, -0.10 * S, 0);
    rotorPivot.add(chuckGear);

    const boreGlowGeo = new THREE.TorusGeometry(L.rDrillTop * 1.04, 0.020 * S, 8, lodSeg(18, 12));
    boreGlowGeo.rotateX(Math.PI * 0.5);
    const boreGlowRing = makeMesh('drill_plasma_ring', boreGlowGeo, matGlow, false);
    boreGlowRing.position.set(0, -0.22 * S, 0);
    rotorPivot.add(boreGlowRing);
    boreGlowGeo.dispose();

    const fluteSegs = lodSeg(12, 8);
    const fluteRadSeg = lodSeg(6, 5);
    for (let f = 0; f < drillFlutes; f++) {
        const baseAng = (f / drillFlutes) * Math.PI * 2;
        const pts = [];
        const rads = [];
        const samples = 11;
        for (let k = 0; k <= samples; k++) {
            const t = k / samples;
            const yVal = -0.14 * S - t * (L.drillLen - 0.24 * S);
            const rCore = (1 - t) * (L.rDrillTop * 0.94) + t * (L.rDrillTip * 1.45);
            const ang = baseAng + t * Math.PI * 2 * 1.25;
            pts.push([Math.cos(ang) * rCore, yVal, Math.sin(ang) * rCore]);
            rads.push((0.044 - t * 0.022) * S);
        }
        const fluteGeo = makeTaperedTube(pts, rads, fluteSegs, fluteRadSeg, { profile: 'd_trim', aspect: 1.35 });
        rotorPivot.add(makeMesh(`drill_auger_flute_${f + 1}`, fluteGeo, matDrill));
    }

    const toothGeo = makeFaceted(makeRoundedBox(0.055 * S, 0.12 * S, 0.045 * S, 0.008 * S, 1, 2.2));
    for (let f = 0; f < drillFlutes; f++) {
        const a = (f / drillFlutes) * Math.PI * 2 + Math.PI / drillFlutes;
        const tooth = makeMesh(`drill_carbide_tooth_${f + 1}`, toothGeo, matBrass);
        tooth.position.set(Math.cos(a) * (L.rDrillTop * 0.62), -L.drillLen * 0.68, Math.sin(a) * (L.rDrillTop * 0.62));
        tooth.rotation.y = -a;
        tooth.rotation.z = 0.28;
        rotorPivot.add(tooth);
    }
    toothGeo.dispose();

    // 7. Counter-Rotating Stabilizer Flywheel Ring (ring_outer_pivot)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const gyroTorusGeo = new THREE.TorusGeometry(L.rGyro, 0.044 * S, 10, lodSeg(24, 14));
    gyroTorusGeo.rotateX(Math.PI * 0.5);
    ringPivot.add(markNamedPart(makeMesh('drill_stabilizer_ring', gyroTorusGeo, matBrass)));
    gyroTorusGeo.dispose();

    const vaneGeo = makeRoundedBox(0.14 * S, 0.06 * S, 0.035 * S, 0.008 * S, 1, 2.4);
    for (let v = 0; v < 6; v++) {
        const a = (v / 6) * Math.PI * 2;
        const vane = makeMesh(`drill_gyro_vane_${v + 1}`, vaneGeo, matDrill);
        vane.position.set(Math.cos(a) * (L.rGyro - 0.09 * S), 0, Math.sin(a) * (L.rGyro - 0.09 * S));
        vane.rotation.y = -a;
        ringPivot.add(vane);
    }
    vaneGeo.dispose();

    // 8. Fusion Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, -0.10 * S], [0.095 * S, 0], [0, 0.10 * S]
    ], 6));
    corePivot.add(markNamedPart(makeMesh('drill_fusion_core', crystalGeo, matGlow, false)));

    // 9. Optional Asymmetric Pressurized Ore Hopper Pod (Right Flank -X)
    if (hasOreHopper) {
        const hopperX = -(L.rHull * 1.24);
        const hopperY = L.hullMidY - 0.04 * S;
        const hopperZ = -0.16 * S;
        const tankGeo = makeLatheProfile([
            [0, -0.34 * S], [L.rHopper * 0.85, -0.34 * S], [L.rHopper, -0.26 * S],
            [L.rHopper, 0.26 * S], [L.rHopper * 0.82, 0.35 * S], [0, 0.35 * S]
        ], lodSeg(14, 10));
        const hopperTank = markNamedPart(makeMesh('drill_ore_hopper_tank', tankGeo, matHull));
        hopperTank.position.set(hopperX, hopperY, hopperZ);
        chassisGroup.add(hopperTank);

        const bandGeo = new THREE.TorusGeometry(L.rHopper + 0.008 * S, 0.018 * S, 8, lodSeg(16, 10));
        bandGeo.rotateX(Math.PI * 0.5);
        for (const by of [-0.16 * S, 0.16 * S]) {
            const band = makeMesh(`drill_hopper_band_${by > 0 ? 'top' : 'bot'}`, bandGeo, matBrass);
            band.position.set(hopperX, hopperY + by, hopperZ);
            chassisGroup.add(band);
        }
        bandGeo.dispose();

        makeStrutBetween(
            'drill_hopper_mount_top',
            [-(L.rHull * 0.88), hopperY + 0.16 * S, hopperZ],
            [hopperX + L.rHopper * 0.72, hopperY + 0.16 * S, hopperZ],
            0.034 * S,
            matFrame,
            { embed: 0.03 * S, radialSeg: 8, parent: chassisGroup }
        );
        makeStrutBetween(
            'drill_hopper_mount_bot',
            [-(L.rHull * 0.88), hopperY - 0.16 * S, hopperZ],
            [hopperX + L.rHopper * 0.72, hopperY - 0.16 * S, hopperZ],
            0.034 * S,
            matFrame,
            { embed: 0.03 * S, radialSeg: 8, parent: chassisGroup }
        );

        const conduitGeo = makeTaperedTube([
            [hopperX, hopperY - 0.32 * S, hopperZ],
            [hopperX + 0.08 * S, L.deckY - 0.12 * S, hopperZ + 0.06 * S],
            [-L.rCollarOuter * 0.86, L.collarH + 0.18 * S, -0.08 * S],
            [-L.rCollarOuter * 0.78, L.collarH * 0.65, -0.05 * S]
        ], 0.042 * S, lodSeg(12, 8), lodSeg(8, 6));
        chassisGroup.add(makeMesh('drill_ore_conduit', conduitGeo, matFrame));
    }

    // 10. Optional Asymmetric Orbital Telemetry Mast & Dish (Left-Rear +X, -Z)
    if (hasTelemetryMast) {
        const mastX = 0.34 * S;
        const mastZ = -0.32 * S;
        const mastBaseY = L.topDeckY + 0.10 * S;
        const mastTopY = L.topDeckY + 0.92 * S;

        const mastFoot = makeMesh(
            'drill_mast_base',
            makeLatheProfile([[0, 0], [0.095 * S, 0], [0.08 * S, 0.08 * S], [0, 0.08 * S]], 10),
            matFrame
        );
        mastFoot.position.set(mastX, mastBaseY, mastZ);
        chassisGroup.add(mastFoot);

        makeStrutBetween(
            'drill_telemetry_mast',
            [mastX, mastBaseY + 0.04 * S, mastZ],
            [mastX, mastTopY, mastZ],
            [0.034 * S, 0.026 * S],
            matFrame,
            { embed: 0.03 * S, radialSeg: 8, parent: chassisGroup }
        );

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.52, 0.025 * S], [L.rDish, 0.095 * S],
            [L.rDish * 0.96, 0.108 * S], [L.rDish * 0.48, 0.045 * S], [0, 0.022 * S]
        ], lodSeg(16, 10));
        const dish = markNamedPart(makeMesh('drill_comms_dish', dishGeo, matHull));
        dish.position.set(mastX, mastTopY - 0.12 * S, mastZ + 0.04 * S);
        dish.rotation.x = 1.15;
        dish.rotation.z = -0.35;
        chassisGroup.add(dish);

        const beaconBulb = makeMesh('drill_mast_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
        beaconBulb.position.set(mastX, mastTopY + 0.035 * S, mastZ);
        chassisGroup.add(beaconBulb);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rHull * 0.94 + 0.16 * S), L.hullMidY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rHull * 0.94 + 0.16 * S, L.hullMidY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_bore_impact', animGroup, [0, 0.05 * S, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider(hullBody, { name: 'col_drill_hull', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_drill_auger', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });
    addAutoCollider(baseCollar, { name: 'col_drill_collar', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
// Asset: tripod_onion_spaceship | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Bulbous onion-dome retro-scifi lander with 3 articulated tripod legs, telescoping knee pistons,
// rotating crown scanner spire, ventral ion thruster core, and openable front boarding hatch.

export const meta = {
    id: 'tripod_onion_spaceship',
    name: 'Tripod Onion Spaceship',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['spacecraft_lander', 'articulated_walker', 'rotating_scanner', 'openable_hatch'],
    sceneTags: ['spaceship', 'lander', 'tripod', 'onion', 'scifi', 'space', 'walker'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_onion', options: ['crimson_onion', 'ivory_lander', 'emerald_sprout'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSensorPods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Onion Lander', values: { colorway: 'crimson_onion', accentColor: '', legSpread: 1.0, hasSensorPods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout Bulb', values: { colorway: 'ivory_lander', accentColor: '', legSpread: 0.85, hasSensorPods: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Expedition Open', values: { colorway: 'crimson_onion', accentColor: '', legSpread: 1.2, hasSensorPods: true, openAmount: 0.8, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Orbital Beacon', values: { colorway: 'emerald_sprout', accentColor: '#00E5FF', legSpread: 1.05, hasSensorPods: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ivory Wide Stance', values: { colorway: 'ivory_lander', accentColor: '#FF9E2C', legSpread: 1.15, hasSensorPods: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_landing_pad', 'lunar_rover_mk2', 'astro_vinyl_explorer', 'plasma_beacon_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_onion', 'ivory_lander', 'emerald_sprout'], 'crimson_onion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const hasSensorPods = options.hasSensorPods !== undefined ? Boolean(options.hasSensorPods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, hasSensorPods, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_onion: { hull: '#C93B4B', rib: '#EEF5FB', trim: '#2A303B', frame: '#3A414A', brass: '#D4A24C', glow: '#00E5FF' },
        ivory_lander: { hull: '#EEF5FB', rib: '#D4A24C', trim: '#282E38', frame: '#3E4652', brass: '#C93B4B', glow: '#FF9E2C' },
        emerald_sprout: { hull: '#3B8C5A', rib: '#FFF6E5', trim: '#242B34', frame: '#363E48', brass: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_onion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 1.46 * S,
        rHull: 0.88 * S,
        hullBotY: -0.36 * S,
        crownY: 1.22 * S,
        rCoxa: 0.72 * S,
        rKnee: 1.34 * S * legSpread,
        rFoot: 1.56 * S * legSpread,
        rViewport: 0.30 * S,
        rFootPad: 0.24 * S,
        thrusterBotY: -0.76 * S
    });

    const matHull = makeMat('mat_onion_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.24, metalness: 0.16, hdrClearcoat: 0.76, microKind: 'panel_lines'
    });
    const matRib = makeMat('mat_onion_rib', 'primary_surface', {
        color: pal.rib, roughness: 0.30, metalness: 0.12, hdrClearcoat: 0.55
    });
    const matTrim = makeMat('mat_onion_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_onion_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_onion_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_onion_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matChrome = makeMat('mat_onion_chrome', 'metal_hardware', {
        color: '#CFD9E3', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRotorMetal = makeMat('mat_onion_rotor', 'metal_hardware', {
        color: pal.rib, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_onion_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_onion_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matThruster = makeMat('mat_onion_thruster', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_onion_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.045;
        ctx.strokeStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.quadraticCurveTo(cx + r * 0.42, cy - r * 0.04, cx, cy + r * 0.46);
        ctx.quadraticCurveTo(cx - r * 0.42, cy - r * 0.04, cx, cy - r * 0.56);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ONION-03', cx, cy + r * 0.62, w * 0.62);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_onion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_onion_hull) matByName.mat_onion_hull.color.set(p.hull);
        if (matByName.mat_onion_rib) matByName.mat_onion_rib.color.set(p.rib);
        if (matByName.mat_onion_brass) matByName.mat_onion_brass.color.set(p.brass);
        if (matByName.mat_onion_rotor) matByName.mat_onion_rotor.color.set(p.rib);
        if (matByName.mat_onion_glow) {
            matByName.mat_onion_glow.color.set(g);
            setDayEmissive(matByName.mat_onion_glow, g, 0.35);
            setNightEmissive(matByName.mat_onion_glow, g, 1.55);
        }
        if (matByName.mat_onion_thruster) {
            matByName.mat_onion_thruster.color.set(g);
            setDayEmissive(matByName.mat_onion_thruster, g, 0.45);
            setNightEmissive(matByName.mat_onion_thruster, g, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-12, 12] }
    }));

    // Primary bulbous onion-dome pressure hull (closed watertight lathe)
    const hullProfile = [
        [0, L.hullBotY],
        [0.44 * S, L.hullBotY],
        [0.64 * S, -0.26 * S],
        [0.82 * S, -0.10 * S],
        [L.rHull, 0.12 * S],
        [0.84 * S, 0.38 * S],
        [0.70 * S, 0.64 * S],
        [0.50 * S, 0.88 * S],
        [0.34 * S, 1.06 * S],
        [0.26 * S, 1.18 * S],
        [0.24 * S, L.crownY],
        [0, L.crownY]
    ];
    const hullGeo = makeLatheProfile(hullProfile, 24);
    const hullMesh = markNamedPart(makeMesh('onion_pressure_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Equatorial structural docking ring + chunky rivets
    const eqRingGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rHull + 0.01 * S, -0.05 * S], [L.rHull + 0.045 * S, -0.02 * S],
        [L.rHull + 0.045 * S, 0.08 * S], [L.rHull + 0.01 * S, 0.11 * S], [0, 0.11 * S]
    ], 24);
    chassisPivot.add(markNamedPart(makeMesh('equatorial_docking_ring', eqRingGeo, matTrim)));
    eqRingGeo.dispose();

    const rivetGeo = makeRoundedBox(0.052 * S, 0.048 * S, 0.042 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + Math.PI / 12;
        const rv = makeMesh(`eq_rivet_${i}`, rivetGeo, matBrass);
        rv.position.set(Math.sin(ang) * (L.rHull + 0.042 * S), 0.03 * S, Math.cos(ang) * (L.rHull + 0.042 * S));
        rv.rotation.y = ang;
        chassisPivot.add(rv);
    }
    rivetGeo.dispose();

    // 6 sculpted meridian onion ribs framing viewport and rear engineering bay
    const ribAnglesDeg = [34, 90, 146, -34, -90, -146];
    const ribSamples = [
        [0.64 * S, -0.24 * S], [0.83 * S, -0.06 * S], [0.895 * S, 0.14 * S],
        [0.85 * S, 0.38 * S], [0.71 * S, 0.64 * S], [0.51 * S, 0.88 * S], [0.29 * S, 1.14 * S]
    ];
    for (const [idx, deg] of ribAnglesDeg.entries()) {
        const rad = (deg * Math.PI) / 180;
        const sx = Math.sin(rad), cz = Math.cos(rad);
        const pts = ribSamples.map(([r, y]) => [sx * r, y, cz * r]);
        const radii = [0.036 * S, 0.044 * S, 0.046 * S, 0.042 * S, 0.036 * S, 0.030 * S, 0.022 * S];
        const ribGeo = makeTaperedTube(pts, radii, 14, 6, { profile: 'd_trim', normalHint: [sx, 0.25, cz] });
        chassisPivot.add(makeMesh(`onion_meridian_rib_${idx}`, ribGeo, matRib));
        ribGeo.dispose();
    }

    // Crown neck collar
    const crownCollarGeo = makeLatheProfile([
        [0, 1.12 * S], [0.33 * S, 1.12 * S], [0.35 * S, 1.18 * S],
        [0.31 * S, 1.24 * S], [0, 1.24 * S]
    ], 20);
    chassisPivot.add(markNamedPart(makeMesh('crown_neck_collar', crownCollarGeo, matBrass)));
    crownCollarGeo.dispose();

    // Forward panoramic dome viewport (+Z)
    const vpPos = [0, 0.44 * S, 0.72 * S];
    const vpTiltX = -0.34;
    const vpGroup = makeOffsetGroup(chassisPivot, 'viewport_assembly', { pos: vpPos, rot: [vpTiltX, 0, 0] });
    const vpBezelGeo = makeLatheProfile([
        [0, -0.08 * S], [L.rViewport + 0.055 * S, -0.08 * S], [L.rViewport + 0.055 * S, 0.04 * S],
        [L.rViewport + 0.018 * S, 0.085 * S], [L.rViewport - 0.02 * S, 0.045 * S], [0, 0.045 * S]
    ], 20);
    vpBezelGeo.rotateX(Math.PI * 0.5);
    vpGroup.add(markNamedPart(makeMesh('viewport_bezel', vpBezelGeo, matBrass)));
    vpBezelGeo.dispose();

    const vpInnerGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rViewport - 0.025 * S, -0.04 * S], [L.rViewport - 0.025 * S, 0.02 * S], [0, 0.02 * S]
    ], 18);
    vpInnerGeo.rotateX(Math.PI * 0.5);
    vpGroup.add(makeMesh('viewport_cockpit_bay', vpInnerGeo, matTrim));
    vpInnerGeo.dispose();

    const vpConsole = makeMesh('viewport_hud_console', makeRoundedBox(0.24 * S, 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
    vpConsole.position.set(0, -0.08 * S, 0.03 * S);
    vpGroup.add(vpConsole);

    const vpDomeGeo = makeLatheProfile([
        [0, 0.02 * S], [L.rViewport - 0.015 * S, 0.02 * S], [L.rViewport - 0.03 * S, 0.09 * S],
        [L.rViewport * 0.62, 0.145 * S], [0, 0.17 * S]
    ], 20);
    vpDomeGeo.rotateX(Math.PI * 0.5);
    vpGroup.add(markNamedPart(makeMesh('viewport_dome_glass', vpDomeGeo, matGlass, false)));
    vpDomeGeo.dispose();

    // Recessed forward boarding airlock + articulated boarding hatch (hatch_pivot)
    const airlockRecess = makeMesh('front_airlock_bay', makeRecessedPanel(0.46 * S, 0.34 * S, 0.20 * S, 0.045 * S, 0.14 * S, 0.012 * S), matTrim);
    airlockRecess.position.set(0, -0.10 * S, 0.72 * S);
    airlockRecess.rotation.x = 0.24;
    chassisPivot.add(airlockRecess);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, -0.24 * S, 0.78 * S], {
        role: 'boarding_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 75] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [openAmount * 1.05, 0, 0] });
    const hatchDoor = markNamedPart(makeMesh('boarding_hatch_door', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.30 * S, 0.055 * S, 0.016 * S, 2, 2.55)), matRib));
    hatchDoor.position.set(0, 0.15 * S, 0.025 * S);
    const hatchHandle = makeMesh('boarding_hatch_handle', makeRoundedBox(0.14 * S, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.4), matBrass);
    hatchHandle.position.set(0, 0.25 * S, 0.058 * S);
    hatchOffset.add(hatchDoor, hatchHandle);
    mountSurfaceDecal('hatch_mission_badge', hatchDoor, badgeDecalMat, [0.22 * S, 0.22 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S], parent: hatchOffset
    });

    // Back-3/4 engineering detail: cooling louver bay, twin cryo-propellant tanks, junction box
    const rearLouver = makeMesh('rear_cooling_bay', makeRecessedPanel(0.52 * S, 0.34 * S, 0.14 * S, 0.035 * S, 0.07 * S, 0.010 * S), matFrame);
    rearLouver.rotation.y = Math.PI;
    rearLouver.position.set(0, 0.28 * S, -0.82 * S);
    chassisPivot.add(rearLouver);

    const tankGeo = makeLatheProfile([
        [0, -0.22 * S], [0.09 * S, -0.20 * S], [0.115 * S, -0.14 * S],
        [0.115 * S, 0.14 * S], [0.09 * S, 0.20 * S], [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tank = makeMesh(`rear_cryo_tank_${tag}`, tankGeo, matRib);
        tank.position.set(sgn * 0.34 * S, 0.26 * S, -0.84 * S);
        tank.rotation.x = 0.22;
        chassisPivot.add(tank);
        makeStrutBetween(`tank_bracket_top_${tag}`, [sgn * 0.24 * S, 0.36 * S, -0.68 * S], [sgn * 0.34 * S, 0.36 * S, -0.84 * S], 0.024 * S, matBrass, { parent: chassisPivot });
        makeStrutBetween(`tank_bracket_bot_${tag}`, [sgn * 0.26 * S, 0.16 * S, -0.72 * S], [sgn * 0.34 * S, 0.16 * S, -0.84 * S], 0.024 * S, matBrass, { parent: chassisPivot });
    }
    tankGeo.dispose();

    const rearJunction = makeMesh('rear_umbilical_box', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matTrim);
    rearJunction.position.set(0, -0.10 * S, -0.80 * S);
    const rearStrip = makeMesh('rear_status_strip', makeRoundedBox(0.18 * S, 0.036 * S, 0.03 * S, 0.008 * S, 1, 2.6), matGlow, false);
    rearStrip.position.set(0, -0.10 * S, -0.855 * S);
    chassisPivot.add(rearJunction, rearStrip);

    // Hero asymmetry: left-shoulder external data conduit + whip antenna; right-shoulder EVA locker
    const conduitPts = [
        [0.54 * S, 0.72 * S, 0.22 * S], [0.68 * S, 0.56 * S, 0.28 * S],
        [0.78 * S, 0.34 * S, 0.24 * S], [0.76 * S, 0.10 * S, 0.16 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.026 * S, 12, 6);
    chassisPivot.add(makeMesh('asym_data_conduit', conduitGeo, matBrass));
    conduitGeo.dispose();

    const sideMast = makeMesh('asym_shoulder_antenna', makeRoundedBox(0.026 * S, 0.34 * S, 0.026 * S, 0.006 * S, 1, 2.4), matChrome);
    sideMast.position.set(0.56 * S, 0.88 * S, 0.18 * S);
    sideMast.rotation.z = -0.26;
    chassisPivot.add(sideMast);

    const evaLocker = makeMesh('asym_eva_locker', makeRecessedPanel(0.10 * S, 0.24 * S, 0.30 * S, 0.024 * S, 0.04 * S, 0.008 * S, { upAxis: '-x' }), matFrame);
    evaLocker.position.set(-0.76 * S, 0.38 * S, 0.16 * S);
    evaLocker.rotation.z = 0.26;
    const evaLatch = makeMesh('asym_eva_latch', makeRoundedBox(0.032 * S, 0.065 * S, 0.08 * S, 0.008 * S, 1, 2.4), matBrass);
    evaLatch.position.set(-0.81 * S, 0.38 * S, 0.16 * S);
    chassisPivot.add(evaLocker, evaLatch);

    // Ventral main ion thruster bell + energy core pivot
    const bellGeo = makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.36 * S, -0.10 * S],
        [0.24 * S, -0.18 * S], [0.38 * S, -0.40 * S], [0.32 * S, -0.40 * S], [0, -0.22 * S]
    ], 20);
    const bellMesh = markNamedPart(makeMesh('ventral_thruster_bell', bellGeo, matFrame));
    bellMesh.position.set(0, L.hullBotY + 0.02 * S, 0);
    chassisPivot.add(bellMesh);
    bellGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i * 120 * Math.PI) / 180;
        const vane = makeMesh(`thruster_vane_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.26 * S, 0.14 * S, 0.01 * S, 2, 2.5)), matBrass);
        vane.position.set(Math.sin(ang) * 0.33 * S, L.hullBotY - 0.18 * S, Math.cos(ang) * 0.33 * S);
        vane.rotation.y = ang;
        chassisPivot.add(vane);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, L.thrusterBotY + 0.12 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const coreRingGeo = makeLatheProfile([
        [0, -0.02 * S], [0.24 * S, -0.02 * S], [0.28 * S, 0.02 * S], [0.22 * S, 0.05 * S], [0, 0.05 * S]
    ], 16);
    corePivot.add(makeMesh('thruster_plasma_ring', coreRingGeo, matChrome));
    coreRingGeo.dispose();
    const coreOrbGeo = makeLatheProfile([
        [0, -0.08 * S], [0.16 * S, -0.04 * S], [0.19 * S, 0.02 * S], [0.14 * S, 0.08 * S], [0, 0.10 * S]
    ], 16);
    corePivot.add(markNamedPart(makeMesh('thruster_plasma_core', coreOrbGeo, matThruster, false)));
    coreOrbGeo.dispose();

    // Rotating crown scanner spire (rotor_pivot)
    const slewRingGeo = makeLatheProfile([
        [0, 0], [0.26 * S, 0], [0.26 * S, 0.05 * S], [0.22 * S, 0.08 * S], [0, 0.08 * S]
    ], 18);
    const slewRing = makeMesh('crown_slew_ring', slewRingGeo, matFrame);
    slewRing.position.set(0, L.crownY - 0.01 * S, 0);
    chassisPivot.add(slewRing);
    slewRingGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, L.crownY + 0.07 * S, 0], {
        role: 'scanner_rotor', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, 0], [0.21 * S, 0], [0.19 * S, 0.10 * S], [0.12 * S, 0.18 * S], [0, 0.19 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('crown_scanner_hub', rotorHubGeo, matRotorMetal)));
    rotorHubGeo.dispose();

    const spireGeo = makeLatheProfile([
        [0, 0.14 * S], [0.065 * S, 0.14 * S], [0.048 * S, 0.42 * S],
        [0.028 * S, 0.72 * S], [0.046 * S, 0.76 * S], [0, 0.80 * S]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('onion_crown_spire', spireGeo, matRotorMetal)));
    spireGeo.dispose();

    const beaconGeo = makeLatheProfile([
        [0, 0.76 * S], [0.068 * S, 0.80 * S], [0.068 * S, 0.88 * S], [0, 0.93 * S]
    ], 12);
    rotorPivot.add(makeMesh('crown_nav_beacon', beaconGeo, matGlow, false));
    beaconGeo.dispose();

    makeStrutBetween('radar_dish_arm', [0.06 * S, 0.28 * S, 0], [0.26 * S, 0.36 * S, 0.06 * S], 0.022 * S, matFrame, { parent: rotorPivot });
    const dishGeo = makeLatheProfile([
        [0, 0], [0.05 * S, 0.01 * S], [0.16 * S, 0.045 * S], [0.20 * S, 0.095 * S], [0.17 * S, 0.10 * S], [0, 0.03 * S]
    ], 16);
    dishGeo.rotateX(Math.PI * 0.42);
    const dishMesh = makeMesh('crown_radar_dish', dishGeo, matRotorMetal);
    dishMesh.position.set(0.28 * S, 0.38 * S, 0.08 * S);
    rotorPivot.add(dishMesh);
    dishGeo.dispose();

    const rangePod = makeMesh('crown_laser_pod', makeRecessedPanel(0.11 * S, 0.11 * S, 0.18 * S, 0.018 * S, 0.04 * S, 0.008 * S), matTrim);
    rangePod.position.set(-0.20 * S, 0.26 * S, 0.02 * S);
    rotorPivot.add(rangePod);

    // Optional outboard sensor pods + upper collar stabilizer fins (structure toggle)
    if (hasSensorPods) {
        const podShellGeo = makeLatheProfile([
            [0, -0.24 * S], [0.11 * S, -0.20 * S], [0.15 * S, -0.06 * S],
            [0.15 * S, 0.14 * S], [0.10 * S, 0.24 * S], [0, 0.26 * S]
        ], 14);
        podShellGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * 1.06 * S, py = 0.22 * S, pz = -0.34 * S;
            makeStrutBetween(`sensor_pylon_${tag}`, [sgn * 0.72 * S, 0.20 * S, -0.24 * S], [px, py, pz], 0.042 * S, matFrame, { parent: chassisPivot });
            const pod = makeMesh(`sensor_pod_${tag}`, podShellGeo, matHull);
            pod.position.set(px, py, pz);
            const optic = makeMesh(`sensor_optic_${tag}`, makeRoundedBox(0.12 * S, 0.10 * S, 0.04 * S, 0.015 * S, 1, 2.5), matGlow, false);
            optic.position.set(px, py, pz + 0.24 * S);
            const vernier = makeMesh(`sensor_vernier_${tag}`, makeRoundedBox(0.10 * S, 0.10 * S, 0.08 * S, 0.018 * S, 1, 2.5), matChrome);
            vernier.position.set(px, py, pz - 0.24 * S);
            chassisPivot.add(pod, optic, vernier);
        }
        podShellGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = ((i * 120 + 60) * Math.PI) / 180;
            const fin = makeMesh(`collar_solar_fin_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.28 * S, 0.22 * S, 0.01 * S, 2, 2.5)), matBrass);
            fin.position.set(Math.sin(ang) * 0.42 * S, 0.96 * S, Math.cos(ang) * 0.42 * S);
            fin.rotation.y = ang;
            chassisPivot.add(fin);
        }
    }

    // 3 articulated tripod landing legs (front-left +58°, front-right -58°, rear 180°)
    let sampleLegLen = 1.45;
    const footPadGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rFootPad, -0.05 * S], [L.rFootPad + 0.02 * S, -0.01 * S],
        [L.rFootPad * 0.76, 0.05 * S], [0.10 * S, 0.09 * S], [0, 0.09 * S]
    ], 16);
    const kneeDrumGeo = makeLatheProfile([
        [0, -0.10 * S], [0.11 * S, -0.10 * S], [0.11 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    kneeDrumGeo.rotateZ(Math.PI * 0.5);

    const tripodSpec = [['l1', 58], ['r1', -58], ['b1', 180]];
    for (const [legTag, degA] of tripodSpec) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad), cz = Math.cos(rad);
        const leg = buildMechanicalLeg(`leg_${legTag}`, chassisPivot, {
            coxaPos: [sx * L.rCoxa, -0.14 * S, cz * L.rCoxa],
            kneePos: [sx * L.rKnee, 0.16 * S, cz * L.rKnee],
            footPos: [sx * L.rFoot, -L.hipY + 0.05 * S, cz * L.rFoot]
        });
        sampleLegLen = leg.legLength;

        const coxaHousing = makeMesh(`coxa_housing_${legTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.26 * S, 0.04 * S, 2, 2.55)), matFrame);
        const coxaCap = makeMesh(`coxa_cap_${legTag}`, makeRoundedBox(0.27 * S, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.5), matBrass);
        leg.coxaPivot.add(coxaHousing, coxaCap);

        makeStrutBetween(`femur_strut_${legTag}`, [0, 0, 0], leg.femurEndLocal, [0.092 * S, 0.076 * S], matFrame, { parent: leg.femurHost });
        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurArmor = makeMesh(`femur_armor_${legTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.16 * S, leg.femurLength * 0.72, 0.034 * S, 2, 2.55)), matHull);
        femurArmor.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.045 * S, leg.femurEndLocal[2] * 0.5);
        femurArmor.rotation.x = femurPitch;
        leg.femurHost.add(femurArmor);

        const kneeDrum = makeMesh(`knee_drum_${legTag}`, kneeDrumGeo, matBrass);
        const kneeArmor = makeMesh(`knee_armor_${legTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.55)), matRib);
        kneeArmor.position.set(0, 0.045 * S, 0.045 * S);
        leg.kneePivot.add(kneeDrum, kneeArmor);

        makeStrutBetween(`tibia_strut_${legTag}`, [0, 0, 0], leg.footEndLocal, [0.078 * S, 0.056 * S], matFrame, { parent: leg.kneePivot });
        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaArmor = makeMesh(`tibia_armor_${legTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, leg.tibiaLength * 0.54, 0.16 * S, 0.028 * S, 2, 2.55)), matHull);
        tibiaArmor.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.5 + 0.04 * S, leg.footEndLocal[2] * 0.5 + 0.045 * S);
        tibiaArmor.rotation.x = -tibiaTilt;

        const footPad = makeMesh(`foot_pad_${legTag}`, footPadGeo, matRubber);
        footPad.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);
        leg.kneePivot.add(tibiaArmor, footPad);

        for (let c = 0; c < 3; c++) {
            const cAng = (c * 120 * Math.PI) / 180;
            const claw = makeMesh(`foot_claw_${legTag}_${c}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.065 * S, 0.14 * S, 0.016 * S, 2, 2.5)), matBrass);
            claw.position.set(
                leg.footEndLocal[0] + Math.sin(cAng) * (L.rFootPad - 0.02 * S),
                leg.footEndLocal[1] - 0.012 * S,
                leg.footEndLocal[2] + Math.cos(cAng) * (L.rFootPad - 0.02 * S)
            );
            claw.rotation.y = cAng;
            leg.kneePivot.add(claw);
        }

        buildTelescopingPiston(
            `knee_piston_${legTag}`,
            leg.femurHost, [0, leg.femurEndLocal[1] * 0.45 - 0.085 * S, leg.femurEndLocal[2] * 0.45],
            leg.kneePivot, [0, leg.footEndLocal[1] * 0.36, leg.footEndLocal[2] * 0.36],
            [0.038 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }
    footPadGeo.dispose();
    kneeDrumGeo.dispose();

    // Standard blind-plug sockets & analytical colliders
    addSocket('driver_seat', chassisPivot, [0, 0.24 * S, 0.18 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', corePivot, [0, -0.10 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('beacon_fx', rotorPivot, [0, 0.94 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(hullMesh, { name: 'col_onion_hull', type: 'sphere', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(rotorPivot, { name: 'col_crown_spire', type: 'capsule', parentNode: rotorPivot, layer: 'mechanism' });
    addAutoCollider(chassisPivot, { name: 'col_tripod_envelope', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(sampleLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            stridePhaseCount: 3
        }
    });
}
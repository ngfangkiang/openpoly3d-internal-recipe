// Asset: rocket_capsule_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rocket_capsule_pod',
    name: 'Rocket Capsule Pod',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'openable_hatch'],
    sceneTags: ['rocket', 'capsule', 'space_pod', 'spacecraft', 'orbital', 'lander', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_white', options: ['apollo_white', 'orbital_orange', 'stealth_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 4, step: 1 },
        hasDockingRadar: { type: 'boolean', group: 'structure', default: true },
        hatchOpen: { type: 'number', group: 'state', default: 0.15, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apollo Orbital Pod', values: { colorway: 'apollo_white', accentColor: '', legCount: 4, hasDockingRadar: true, hatchOpen: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Escape Pod', values: { colorway: 'stealth_titanium', accentColor: '', legCount: 3, hasDockingRadar: false, hatchOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Crew Lander', values: { colorway: 'orbital_orange', accentColor: '', legCount: 4, hasDockingRadar: true, hatchOpen: 0.25, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Orbital Beacon', values: { colorway: 'apollo_white', accentColor: '#00E5FF', legCount: 4, hasDockingRadar: true, hatchOpen: 0.65, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tripod Recon Capsule', values: { colorway: 'orbital_orange', accentColor: '#FF9E2C', legCount: 3, hasDockingRadar: true, hatchOpen: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_docking_ring', 'lunar_rover_buggy', 'space_station_solar_array', 'astronaut_eva_explorer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_white', 'orbital_orange', 'stealth_titanium'], 'apollo_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legCount = clampInt(options.legCount, 3, 4, 4);
    const hasDockingRadar = options.hasDockingRadar !== undefined ? Boolean(options.hasDockingRadar) : true;
    const hatchOpen = clamp(options.hatchOpen, 0, 1, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legCount, hasDockingRadar, hatchOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apollo_white: { hull: '#EEF5FB', trim: '#C93B4B', darkMetal: '#3A414A', brightMetal: '#B8C4D0', shield: '#2E333B', tank: '#D4A24C', glow: '#00E5FF' },
        orbital_orange: { hull: '#E86A33', trim: '#EEF5FB', darkMetal: '#323842', brightMetal: '#DCE4EC', shield: '#252932', tank: '#B8C4D0', glow: '#FF9E2C' },
        stealth_titanium: { hull: '#525964', trim: '#D4A24C', darkMetal: '#262B33', brightMetal: '#9BA7B4', shield: '#1E2229', tank: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const yHullBot = 0.44 * S;
    const yHullTop = 1.98 * S;
    const rBase = 0.96 * S;
    const rTop = 0.44 * S;
    const slopeAngle = Math.atan2(rBase - rTop, yHullTop - yHullBot);

    const L = strictLayout({
        S, legCount, hasDockingRadar,
        yShieldBot: 0.24 * S,
        yHullBot,
        yHullTop,
        yDockBase: 1.98 * S,
        yDockTop: 2.24 * S,
        rBase,
        rTop,
        rDock: 0.42 * S,
        rFoot: 1.28 * S,
        rPad: 0.19 * S,
        padH: 0.065 * S,
        slopeAngle,
        yHatch: 1.12 * S,
        rHatch: rBase - (rBase - rTop) * ((1.12 * S - yHullBot) / (yHullTop - yHullBot)),
        hatchW: 0.62 * S,
        hatchH: 0.74 * S,
        yPort: 1.38 * S,
        rPort: rBase - (rBase - rTop) * ((1.38 * S - yHullBot) / (yHullTop - yHullBot)),
        rWindow: 0.145 * S,
        yUmbilical: 0.96 * S,
        rUmbilical: rBase - (rBase - rTop) * ((0.96 * S - yHullBot) / (yHullTop - yHullBot)),
        smoothness: roleProfile.smoothness || 2.4
    });

    const evalHullRadiusAtY = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.yHullBot) / (L.yHullTop - L.yHullBot)));
        return L.rBase * (1 - t) + L.rTop * t;
    };

    const matHull = makeMat('mat_pod_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, hdrMetalness: 0.24,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.14, hdrMetalness: 0.34, weathering: 'subtle'
    });
    const matDarkMetal = makeMat('mat_pod_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matBrightMetal = makeMat('mat_pod_bright_metal', 'metal_hardware', {
        color: pal.brightMetal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorMetal = makeMat('mat_pod_rotor_metal', 'metal_hardware', {
        color: pal.brightMetal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotorTrim = makeMat('mat_pod_rotor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.16, aoAxis: 'radial_y'
    });
    const matShield = makeMat('mat_pod_heat_shield', 'stone_mineral', {
        color: pal.shield, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matTank = makeMat('mat_pod_tank', 'metal_hardware', {
        color: pal.tank, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_rotor_trim) matByName.mat_pod_rotor_trim.color.set(p.trim);
        if (matByName.mat_pod_dark_metal) matByName.mat_pod_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_pod_bright_metal) matByName.mat_pod_bright_metal.color.set(p.brightMetal);
        if (matByName.mat_pod_rotor_metal) matByName.mat_pod_rotor_metal.color.set(p.brightMetal);
        if (matByName.mat_pod_heat_shield) matByName.mat_pod_heat_shield.color.set(p.shield);
        if (matByName.mat_pod_tank) matByName.mat_pod_tank.color.set(p.tank);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(g);
            setDayEmissive(matByName.mat_pod_glow, g, 0.32);
            setNightEmissive(matByName.mat_pod_glow, g, 1.60);
        }
    });

    const segBody = lodSeg(28, 16);
    const segSmall = lodSeg(14, 10);

    // 1. Primary Massing: Ablative Heat Shield, Conical Pressure Hull & Base Thermal Skirt
    const shieldGeo = makeLatheProfile([
        [0, L.yShieldBot],
        [0.42 * S, L.yShieldBot + 0.02 * S],
        [0.78 * S, L.yShieldBot + 0.08 * S],
        [L.rBase + 0.03 * S, L.yHullBot - 0.02 * S],
        [L.rBase + 0.02 * S, L.yHullBot + 0.03 * S],
        [0, L.yHullBot + 0.03 * S]
    ], segBody);
    const heatShield = markNamedPart(makeMesh('pod_heat_shield', shieldGeo, matShield));
    animGroup.add(heatShield);
    shieldGeo.dispose();

    const retroNozzleGeo = makeLatheProfile([
        [0, L.yShieldBot - 0.03 * S],
        [0.14 * S, L.yShieldBot - 0.03 * S],
        [0.20 * S, L.yShieldBot + 0.02 * S],
        [0.16 * S, L.yShieldBot + 0.06 * S],
        [0, L.yShieldBot + 0.06 * S]
    ], segSmall);
    animGroup.add(makeMesh('pod_retro_thruster', retroNozzleGeo, matDarkMetal));
    retroNozzleGeo.dispose();

    const hullGeo = makeLatheProfile([
        [0, L.yHullBot - 0.02 * S],
        [L.rBase, L.yHullBot],
        [L.rBase + 0.012 * S, L.yHullBot + 0.08 * S],
        [evalHullRadiusAtY(1.10 * S), 1.10 * S],
        [evalHullRadiusAtY(1.72 * S), 1.72 * S],
        [L.rTop + 0.03 * S, L.yHullTop - 0.06 * S],
        [L.rTop, L.yHullTop],
        [0, L.yHullTop]
    ], segBody);
    const mainHull = markNamedPart(makeMesh('pod_main_hull', hullGeo, matHull));
    animGroup.add(mainHull);
    hullGeo.dispose();

    const baseSkirtGeo = makeLatheProfile([
        [0, L.yHullBot - 0.01 * S],
        [L.rBase + 0.048 * S, L.yHullBot + 0.01 * S],
        [L.rBase + 0.054 * S, L.yHullBot + 0.11 * S],
        [L.rBase + 0.018 * S, L.yHullBot + 0.16 * S],
        [0, L.yHullBot + 0.16 * S]
    ], segBody);
    animGroup.add(markNamedPart(makeMesh('pod_base_skirt', baseSkirtGeo, matDarkMetal)));
    baseSkirtGeo.dispose();

    const stripeY0 = 1.66 * S;
    const stripeY1 = 1.82 * S;
    const bandGeo = makeLatheProfile([
        [0, stripeY0],
        [evalHullRadiusAtY(stripeY0) + 0.014 * S, stripeY0 + 0.01 * S],
        [evalHullRadiusAtY(stripeY1) + 0.014 * S, stripeY1 - 0.01 * S],
        [0, stripeY1]
    ], segBody);
    animGroup.add(markNamedPart(makeMesh('pod_upper_accent_band', bandGeo, matTrim)));
    bandGeo.dispose();

    const dockNeckGeo = makeLatheProfile([
        [0, L.yDockBase - 0.03 * S],
        [L.rTop + 0.03 * S, L.yDockBase],
        [L.rTop + 0.04 * S, L.yDockBase + 0.10 * S],
        [L.rDock - 0.02 * S, L.yDockBase + 0.14 * S],
        [L.rDock + 0.02 * S, L.yDockTop - 0.04 * S],
        [L.rDock, L.yDockTop],
        [0, L.yDockTop]
    ], segBody);
    animGroup.add(markNamedPart(makeMesh('pod_docking_neck', dockNeckGeo, matDarkMetal)));
    dockNeckGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.07 * S, 0.06 * S, 0.014 * S, 1, 2.5));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const clampMesh = makeMesh(`pod_skirt_clamp_${i + 1}`, clampGeo, matBrightMetal);
        clampMesh.position.set(Math.sin(ang) * (L.rBase + 0.045 * S), L.yHullBot + 0.06 * S, Math.cos(ang) * (L.rBase + 0.045 * S));
        clampMesh.rotation.y = ang;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // 2. Articulated Front Crew Airlock & Hinged Hatch (+Z)
    const airlockMount = makeGroup('pod_airlock_mount');
    airlockMount.position.set(0, L.yHatch, L.rHatch - 0.045 * S);
    airlockMount.rotation.x = -L.slopeAngle;
    animGroup.add(airlockMount);

    const airlockFrame = markNamedPart(makeMesh(
        'pod_airlock_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.hatchW + 0.12 * S, L.hatchH + 0.12 * S, 0.16 * S, 0.072 * S, 0.10 * S, 0.018 * S, { upAxis: '+z' })),
        matDarkMetal
    ));
    airlockMount.add(airlockFrame);

    const interiorLight = makeMesh('pod_airlock_interior_strip', makeRoundedBox(L.hatchW * 0.62, 0.055 * S, 0.02 * S, 0.01 * S, 1, 2.4), matGlow, false);
    interiorLight.position.set(0, L.hatchH * 0.30, -0.012 * S);
    airlockMount.add(interiorLight);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', airlockMount, [L.hatchW * 0.5, 0, 0.075 * S], {
        role: 'airlock_hatch', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 0] }, defaultOpenRatio: hatchOpen
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [0, -hatchOpen * 1.15, 0] });

    const hatchDoor = markNamedPart(makeMesh(
        'pod_hatch_door',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, 0.068 * S, 0.022 * S, 2, L.smoothness)),
        matHull
    ));
    hatchDoor.position.set(-L.hatchW * 0.5, 0, 0.018 * S);
    hatchOffset.add(hatchDoor);

    const hatchWindowRim = makeMesh('pod_hatch_window_rim', new THREE.TorusGeometry(0.115 * S, 0.022 * S, 8, segSmall), matBrightMetal);
    hatchWindowRim.position.set(-L.hatchW * 0.5, 0.13 * S, 0.052 * S);
    const hatchWindowBack = makeMesh('pod_hatch_window_core', makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, 0.018 * S], [0, 0.018 * S]], segSmall), matGlow, false);
    hatchWindowBack.rotation.x = Math.PI * 0.5;
    hatchWindowBack.position.set(-L.hatchW * 0.5, 0.13 * S, 0.036 * S);
    const hatchGlassGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.095 * S, 0.024 * S], [0.05 * S, 0.036 * S], [0, 0.040 * S]], segSmall);
    hatchGlassGeo.rotateX(Math.PI * 0.5);
    const hatchGlass = makeMesh('pod_hatch_window_glass', hatchGlassGeo, matGlass, false);
    hatchGlass.position.set(-L.hatchW * 0.5, 0.13 * S, 0.044 * S);
    hatchOffset.add(hatchWindowRim, hatchWindowBack, hatchGlass);
    hatchGlassGeo.dispose();

    const wheelRim = makeMesh('pod_hatch_lock_wheel', new THREE.TorusGeometry(0.088 * S, 0.014 * S, 8, 14), matTrim);
    wheelRim.position.set(-L.hatchW * 0.5, -0.15 * S, 0.072 * S);
    const wheelHub = makeMesh('pod_hatch_lock_hub', makeRoundedBox(0.05 * S, 0.05 * S, 0.05 * S, 0.012 * S, 1, 2.4), matDarkMetal);
    wheelHub.position.set(-L.hatchW * 0.5, -0.15 * S, 0.058 * S);
    const wheelSpokeGeo = makeRoundedBox(0.165 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.4);
    const wheelSpokeA = makeMesh('pod_hatch_wheel_spoke_a', wheelSpokeGeo, matBrightMetal);
    wheelSpokeA.position.set(-L.hatchW * 0.5, -0.15 * S, 0.072 * S);
    const wheelSpokeB = makeMesh('pod_hatch_wheel_spoke_b', wheelSpokeGeo, matBrightMetal);
    wheelSpokeB.position.set(-L.hatchW * 0.5, -0.15 * S, 0.072 * S);
    wheelSpokeB.rotation.z = Math.PI * 0.5;
    hatchOffset.add(wheelRim, wheelHub, wheelSpokeA, wheelSpokeB);
    wheelSpokeGeo.dispose();

    const hingeGeo = makeRoundedBox(0.046 * S, 0.085 * S, 0.052 * S, 0.012 * S, 1, 2.5);
    for (const sy of [-1, 1]) {
        const hinge = makeMesh(`pod_hatch_hinge_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrightMetal);
        hinge.position.set(L.hatchW * 0.5 + 0.018 * S, sy * 0.22 * S, 0.075 * S);
        airlockMount.add(hinge);
    }
    hingeGeo.dispose();

    // 3. Side Porthole Windows (+X / -X) & Mission Livery Plaques
    const portRimGeo = makeLatheProfile([[0.11 * S, 0], [L.rWindow + 0.035 * S, 0], [L.rWindow + 0.03 * S, 0.055 * S], [0.11 * S, 0.062 * S]], segSmall);
    portRimGeo.rotateX(Math.PI * 0.5);
    const portBackGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.02 * S], [0, 0.02 * S]], segSmall);
    portBackGeo.rotateX(Math.PI * 0.5);
    const portDomeGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.102 * S, 0.028 * S], [0.055 * S, 0.045 * S], [0, 0.050 * S]], segSmall);
    portDomeGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const portGroup = makeGroup(`pod_porthole_${sideTag}`);
        portGroup.position.set(sgn * (L.rPort - 0.025 * S), L.yPort, 0.08 * S);
        portGroup.rotation.y = sgn * Math.PI * 0.5;
        portGroup.rotation.x = -L.slopeAngle;
        portGroup.add(
            makeMesh(`pod_porthole_rim_${sideTag}`, portRimGeo, matBrightMetal),
            makeMesh(`pod_porthole_glow_${sideTag}`, portBackGeo, matGlow, false),
            makeMesh(`pod_porthole_glass_${sideTag}`, portDomeGeo, matGlass, false)
        );
        animGroup.add(portGroup);
    }
    portRimGeo.dispose();
    portBackGeo.dispose();
    portDomeGeo.dispose();

    const matLiveryDecal = makeCanvasDecal('mat_pod_livery_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h * 0.20);
        ctx2d.fillStyle = '#F5B82E';
        for (let x = -40; x < w + 40; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h * 0.80);
            ctx2d.lineTo(x + 24, h * 0.80);
            ctx2d.lineTo(x + 8, h);
            ctx2d.lineTo(x - 16, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 104px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP-01', w * 0.5, h * 0.50, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08 });

    const plaqueY = 1.02 * S;
    const plaqueR = evalHullRadiusAtY(plaqueY);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const plaqueHost = makeGroup(`pod_livery_mount_${sideTag}`);
        plaqueHost.position.set(sgn * (plaqueR - 0.02 * S), plaqueY, 0.06 * S);
        plaqueHost.rotation.y = sgn * Math.PI * 0.5;
        plaqueHost.rotation.x = -L.slopeAngle;
        const plaqueBox = makeMesh(`pod_livery_plaque_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.06 * S, 0.012 * S, 1, 2.5)), matDarkMetal);
        plaqueHost.add(plaqueBox);
        mountSurfaceDecal(`pod_livery_badge_${sideTag}`, plaqueBox, matLiveryDecal, [0.40 * S, 0.20 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: plaqueHost });
        animGroup.add(plaqueHost);
    }

    // 4. Landing Strut Assemblies (3 or 4 Legs, Clear of +Z Hatch, Pads Flush at y = 0)
    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rPad, 0],
        [L.rPad * 0.96, L.padH * 0.55],
        [L.rPad * 0.62, L.padH],
        [0, L.padH]
    ], segSmall);
    const legBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.18 * S, 0.024 * S, 2, 2.4));
    const knuckleGeo = makeRoundedBox(0.11 * S, 0.10 * S, 0.11 * S, 0.022 * S, 1, 2.4);

    for (let i = 0; i < L.legCount; i++) {
        const ang = L.legCount === 4
            ? (Math.PI * 0.25 + i * Math.PI * 0.5)
            : (Math.PI / 3 + i * (Math.PI * 2 / 3));
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);

        const pad = markNamedPart(makeMesh(`pod_landing_pad_${i + 1}`, padGeo, matShield));
        pad.position.set(sinA * L.rFoot, 0, cosA * L.rFoot);
        animGroup.add(pad);

        const knucklePos = [sinA * L.rFoot, L.padH + 0.03 * S, cosA * L.rFoot];
        const knuckle = makeMesh(`pod_leg_knuckle_${i + 1}`, knuckleGeo, matBrightMetal);
        knuckle.position.set(knucklePos[0], knucklePos[1], knucklePos[2]);
        knuckle.rotation.y = ang;
        animGroup.add(knuckle);

        const upperAnchorY = L.yHullBot + 0.34 * S;
        const upperAnchorR = evalHullRadiusAtY(upperAnchorY) - 0.02 * S;
        const upperAnchor = [sinA * upperAnchorR, upperAnchorY, cosA * upperAnchorR];
        const bracket = makeMesh(`pod_leg_bracket_${i + 1}`, legBracketGeo, matDarkMetal);
        bracket.position.set(upperAnchor[0], upperAnchor[1], upperAnchor[2]);
        bracket.rotation.y = ang;
        animGroup.add(bracket);

        const lowerAnchor = [sinA * (L.rBase - 0.04 * S), L.yHullBot - 0.01 * S, cosA * (L.rBase - 0.04 * S)];
        makeStrutBetween(`pod_leg_main_strut_${i + 1}`, upperAnchor, knucklePos, [0.052 * S, 0.040 * S], matBrightMetal, { embed: 0.028 * S, radialSeg: 10, parent: animGroup });
        makeStrutBetween(`pod_leg_lower_brace_${i + 1}`, lowerAnchor, knucklePos, [0.034 * S, 0.030 * S], matDarkMetal, { embed: 0.026 * S, radialSeg: 8, parent: animGroup });
    }
    padGeo.dispose();
    legBracketGeo.dispose();
    knuckleGeo.dispose();

    // 5. RCS Thruster Pods (4 Equator Clusters)
    const rcsFairingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.14 * S, 0.028 * S, 2, 2.35));
    const rcsBellGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.044 * S, 0.075 * S],
        [0.034 * S, 0.082 * S],
        [0, 0.065 * S]
    ], 10);
    const rcsY = 0.72 * S;
    const rcsR = evalHullRadiusAtY(rcsY);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const rcsGroup = makeGroup(`pod_rcs_cluster_${i + 1}`);
        rcsGroup.position.set(Math.sin(ang) * (rcsR - 0.025 * S), rcsY, Math.cos(ang) * (rcsR - 0.025 * S));
        rcsGroup.rotation.y = ang;
        rcsGroup.rotation.x = -L.slopeAngle;
        rcsGroup.add(makeMesh(`pod_rcs_fairing_${i + 1}`, rcsFairingGeo, matDarkMetal));
        const nozUp = makeMesh(`pod_rcs_nozzle_up_${i + 1}`, rcsBellGeo, matBrightMetal);
        nozUp.position.set(0, 0.08 * S, 0.04 * S);
        nozUp.rotation.x = -0.35;
        const nozDn = makeMesh(`pod_rcs_nozzle_dn_${i + 1}`, rcsBellGeo, matBrightMetal);
        nozDn.position.set(0, -0.08 * S, 0.04 * S);
        nozDn.rotation.x = Math.PI + 0.35;
        rcsGroup.add(nozUp, nozDn);
        animGroup.add(rcsGroup);
    }
    rcsFairingGeo.dispose();
    rcsBellGeo.dispose();

    // 6. Back-3/4 Detail & Hero Asymmetry: Umbilical Manifold (-Z), Cryo Tank (-X Rear), Telemetry Whip (+X Rear)
    const umbMount = makeGroup('pod_umbilical_mount');
    umbMount.position.set(0, L.yUmbilical, -(L.rUmbilical - 0.035 * S));
    umbMount.rotation.y = Math.PI;
    umbMount.rotation.x = -L.slopeAngle;
    animGroup.add(umbMount);

    const umbBox = markNamedPart(makeMesh(
        'pod_umbilical_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.54 * S, 0.42 * S, 0.16 * S, 0.055 * S, 0.085 * S, 0.016 * S, { upAxis: '+z' })),
        matDarkMetal
    ));
    umbMount.add(umbBox);

    const portFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.085 * S, 0],
        [0.085 * S, 0.032 * S],
        [0.062 * S, 0.032 * S],
        [0.062 * S, 0.11 * S],
        [0, 0.11 * S]
    ], 12);
    portFlangeGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const flange = makeMesh(`pod_umbilical_port_${sx > 0 ? 'l' : 'r'}`, portFlangeGeo, matBrightMetal);
        flange.position.set(sx * 0.13 * S, -0.05 * S, -0.01 * S);
        umbMount.add(flange);
    }
    portFlangeGeo.dispose();

    const dialBaseGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0, 0.045 * S]], 14);
    dialBaseGeo.rotateX(Math.PI * 0.5);
    const dialBase = makeMesh('pod_pressure_dial_body', dialBaseGeo, matBrightMetal);
    dialBase.position.set(0, 0.095 * S, 0.01 * S);
    umbMount.add(dialBase);
    dialBaseGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_pod_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.28);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('pod_pressure_dial_face', dialBase, matDialDecal, [0.16 * S, 0.16 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: umbMount });

    const hoseGeo = makeTaperedTube([
        [-0.13 * S, L.yUmbilical - 0.06 * S, -(L.rUmbilical + 0.06 * S)],
        [-0.36 * S, L.yUmbilical - 0.18 * S, -(L.rUmbilical + 0.11 * S)],
        [-0.50 * S, L.yHullBot + 0.14 * S, -(L.rBase * 0.82)]
    ], [0.032 * S, 0.030 * S, 0.032 * S], 12, 8);
    animGroup.add(makeMesh('pod_umbilical_hose', hoseGeo, matTrim));
    hoseGeo.dispose();

    // Asymmetric Starboard-Rear Pressurized Cryo-Tank
    const tankAng = -Math.PI * 0.72;
    const tankY = 1.24 * S;
    const tankR = evalHullRadiusAtY(tankY) + 0.075 * S;
    const tankGroup = makeGroup('pod_cryo_tank_group');
    tankGroup.position.set(Math.sin(tankAng) * tankR, tankY, Math.cos(tankAng) * tankR);
    tankGroup.rotation.y = tankAng;
    tankGroup.rotation.x = -L.slopeAngle;
    const tankGeo = makeLatheProfile([
        [0, -0.26 * S],
        [0.095 * S, -0.23 * S],
        [0.125 * S, -0.16 * S],
        [0.125 * S, 0.16 * S],
        [0.095 * S, 0.23 * S],
        [0, 0.26 * S]
    ], segSmall);
    tankGroup.add(markNamedPart(makeMesh('pod_cryo_tank', tankGeo, matTank)));
    tankGeo.dispose();
    const strapGeo = makeRoundedBox(0.28 * S, 0.042 * S, 0.26 * S, 0.012 * S, 1, 2.4);
    for (const sy of [-0.11 * S, 0.11 * S]) {
        const strap = makeMesh(`pod_tank_strap_${sy > 0 ? 'top' : 'bot'}`, strapGeo, matDarkMetal);
        strap.position.set(0, sy, -0.05 * S);
        tankGroup.add(strap);
    }
    strapGeo.dispose();
    animGroup.add(tankGroup);

    // Asymmetric Port-Rear Whip Telemetry Antenna (Strictly Outside Rotor Sweep Cylinder)
    const antBase = [0.46 * S, 1.66 * S, -0.34 * S];
    const antTip = [0.76 * S, 2.08 * S, -0.54 * S];
    const antFoot = makeMesh('pod_antenna_base', makeRoundedBox(0.11 * S, 0.09 * S, 0.11 * S, 0.02 * S, 1, 2.4), matDarkMetal);
    antFoot.position.set(antBase[0], antBase[1], antBase[2]);
    animGroup.add(antFoot);
    makeStrutBetween('pod_telemetry_whip', antBase, antTip, [0.018 * S, 0.008 * S], matBrightMetal, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    const antBeacon = makeMesh('pod_antenna_tip', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    antBeacon.position.set(antTip[0], antTip[1], antTip[2]);
    animGroup.add(antBeacon);

    // 7. Mandatory Rotary Mechanism (`rotor_pivot`): Docking Capture Ring & Optional Orbital Radar
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.yDockTop, 0], {
        role: 'docking_scanner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const captureRingGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rDock - 0.01 * S, -0.02 * S],
        [L.rDock + 0.025 * S, 0.04 * S],
        [L.rDock + 0.01 * S, 0.11 * S],
        [L.rDock - 0.09 * S, 0.12 * S],
        [L.rDock - 0.10 * S, 0.05 * S],
        [0, 0.05 * S]
    ], segBody);
    rotorPivot.add(markNamedPart(makeMesh('pod_docking_capture_ring', captureRingGeo, matRotorMetal)));
    captureRingGeo.dispose();

    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.11 * S, 0.045 * S, 0.012 * S, 1, 2.4));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const petal = makeMesh(`pod_docking_petal_${i + 1}`, petalGeo, matRotorTrim);
        petal.position.set(Math.sin(ang) * (L.rDock - 0.04 * S), 0.13 * S, Math.cos(ang) * (L.rDock - 0.04 * S));
        petal.rotation.y = ang;
        petal.rotation.x = 0.28;
        rotorPivot.add(petal);
    }
    petalGeo.dispose();

    const coreBeacon = makeMesh('pod_docking_core_glow', new THREE.SphereGeometry(0.085 * S, 12, 8), matGlow, false);
    coreBeacon.position.set(0, 0.08 * S, 0);
    rotorPivot.add(coreBeacon);

    if (L.hasDockingRadar) {
        const mastGeo = makeLatheProfile([
            [0, 0.04 * S],
            [0.12 * S, 0.04 * S],
            [0.095 * S, 0.26 * S],
            [0.065 * S, 0.34 * S],
            [0, 0.34 * S]
        ], segSmall);
        rotorPivot.add(markNamedPart(makeMesh('pod_radar_mast', mastGeo, matRotorMetal)));
        mastGeo.dispose();

        const dishGroup = makeGroup('pod_radar_dish_assembly');
        dishGroup.position.set(0, 0.36 * S, 0.08 * S);
        dishGroup.rotation.x = 0.72;
        const dishGeo = makeLatheProfile([
            [0, -0.02 * S],
            [0.12 * S, -0.01 * S],
            [0.24 * S, 0.045 * S],
            [0.28 * S, 0.095 * S],
            [0.25 * S, 0.105 * S],
            [0.10 * S, 0.032 * S],
            [0, 0.022 * S]
        ], segSmall);
        dishGroup.add(markNamedPart(makeMesh('pod_radar_dish', dishGeo, matRotorMetal)));
        dishGeo.dispose();
        const feedHorn = makeMesh('pod_radar_feed_horn', makeLatheProfile([[0, 0.01 * S], [0.022 * S, 0.01 * S], [0.016 * S, 0.15 * S], [0.036 * S, 0.18 * S], [0, 0.19 * S]], 10), matRotorTrim);
        dishGroup.add(feedHorn);
        rotorPivot.add(dishGroup);

        const counterFin = makeMesh('pod_radar_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.16 * S, 0.22 * S, 0.018 * S, 1, 2.4)), matRotorTrim);
        counterFin.position.set(0, 0.28 * S, -0.14 * S);
        rotorPivot.add(counterFin);

        const strobe = makeMesh('pod_top_strobe_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
        strobe.position.set(0, 0.54 * S, -0.06 * S);
        makeStrutBetween('pod_strobe_stalk', [0, 0.30 * S, -0.06 * S], [0, 0.54 * S, -0.06 * S], [0.018 * S, 0.014 * S], matRotorMetal, { embed: 0.02 * S, radialSeg: 8, parent: rotorPivot });
        rotorPivot.add(strobe);
    }

    // 8. Strongly-Bound Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.13 * S, L.yUmbilical - 0.05 * S, -(L.rUmbilical + 0.11 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.13 * S, L.yUmbilical - 0.05 * S, -(L.rUmbilical + 0.11 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.yShieldBot - 0.04 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(mainHull, { name: 'col_pod_hull', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(heatShield, { name: 'col_pod_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_pod_docking_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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
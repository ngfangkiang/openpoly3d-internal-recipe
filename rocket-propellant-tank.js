// Asset: rocket_propellant_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Cryogenic aerospace propellant storage vessel with rotary boil-off turbine, valve manifold, pressurant sphere & flanged ports.

export const meta = {
    id: 'rocket_propellant_tank',
    name: 'Rocket Propellant Tank',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'cryo_storage'],
    sceneTags: ['rocket', 'propellant', 'tank', 'cryogenic', 'space', 'launchpad', 'machinery', 'aerospace'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_cryo_white', options: ['nasa_cryo_white', 'orange_foam_et', 'orbital_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        ringBandCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'LOX Cryo White', values: { colorway: 'nasa_cryo_white', accentColor: '', tankHeightRatio: 1.0, ringBandCount: 3, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Orbital Pod', values: { colorway: 'orbital_graphite', accentColor: '', tankHeightRatio: 0.85, ringBandCount: 2, hasValveWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy ET Foam Tank', values: { colorway: 'orange_foam_et', accentColor: '', tankHeightRatio: 1.25, ringBandCount: 4, hasValveWheel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Launch Ready', values: { colorway: 'nasa_cryo_white', accentColor: '#00E5FF', tankHeightRatio: 1.05, ringBandCount: 3, hasValveWheel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Booster Cell', values: { colorway: 'orange_foam_et', accentColor: '#FF9E2C', tankHeightRatio: 0.90, ringBandCount: 4, hasValveWheel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['launchpad_umbilical_tower', 'cryo_transfer_pump', 'orbital_booster_nozzle', 'space_cargo_rover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_cryo_white', 'orange_foam_et', 'orbital_graphite'], 'nasa_cryo_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankHeightRatio = clamp(options.tankHeightRatio, 0.85, 1.25, 1.0);
    const ringBandCount = clampInt(options.ringBandCount, 2, 4, 3);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tankHeightRatio, ringBandCount, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nasa_cryo_white: { hull: '#E8EEF4', frame: '#3A414A', steel: '#B8C4D0', accent: '#C93B4B', base: '#282D36', glow: '#00E5FF' },
        orange_foam_et: { hull: '#C86432', frame: '#363C45', steel: '#DCE4EC', accent: '#D4A24C', base: '#262A32', glow: '#FF9E2C' },
        orbital_graphite: { hull: '#46505E', frame: '#282E38', steel: '#B8C4D0', accent: '#2F6FD6', base: '#1F242C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_cryo_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.16 * S;
    const domeH = 0.34 * S;
    const tankBotY = baseH + 0.38 * S;
    const tankCylH = 1.12 * tankHeightRatio * S;
    const tankTopY = tankBotY + domeH * 2 + tankCylH;

    const L = strictLayout({
        S,
        baseW: 1.44 * S,
        baseH,
        baseD: 1.36 * S,
        rTank: 0.48 * S,
        domeH,
        tankBotY,
        tankCylH,
        tankMidY: tankBotY + domeH + tankCylH * 0.5,
        tankTopY,
        axleY: baseH + 0.36 * S,
        rPort: 0.125 * S,
        rBottle: 0.135 * S,
        rGauge: 0.085 * S,
        rWheel: 0.145 * S,
        rRotor: 0.175 * S,
        ringBandCount,
        hasValveWheel
    });

    const matHull = makeMat('mat_tank_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, hdrMetalness: 0.16,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_tank_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_tank_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_tank_valve', 'cloth_accent', {
        color: pal.accent, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.78, aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_tank_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_tank_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_cryo_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tank_hull) matByName.mat_tank_hull.color.set(p.hull);
        if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
        if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
        if (matByName.mat_tank_rotor) matByName.mat_tank_rotor.color.set(p.steel);
        if (matByName.mat_tank_valve) matByName.mat_tank_valve.color.set(p.accent);
        if (matByName.mat_tank_base) matByName.mat_tank_base.color.set(p.base);
        if (matByName.mat_tank_glow) {
            matByName.mat_tank_glow.color.set(g);
            setDayEmissive(matByName.mat_tank_glow, g, 0.30);
            setNightEmissive(matByName.mat_tank_glow, g, 1.55);
        }
    });

    // 1. Launchpad Plinth, Subplate & Anchor Hardware
    const plinth = markNamedPart(makeMesh('tank_concrete_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5), matBase));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const subplate = markNamedPart(makeMesh('tank_steel_subplate', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.048 * S, L.baseD - 0.14 * S, 0.014 * S, 2, 2.55)), matFrame));
    subplate.position.set(0, L.baseH + 0.016 * S, 0);
    animGroup.add(subplate);

    const anchorBoltGeo = makeRoundedBox(0.062 * S, 0.038 * S, 0.062 * S, 0.010 * S, 1, 2.6);
    const footPadGeo = makeRoundedBox(0.19 * S, 0.055 * S, 0.19 * S, 0.014 * S, 2, 2.5);
    const legTopY = L.tankBotY + L.domeH + 0.08 * S;
    const legBotPts = [];
    const legMidPts = [];
    const legTopPts = [];

    for (const [idx, [sx, sz]] of [[-1, -1], [1, -1], [1, 1], [-1, 1]].entries()) {
        const bolt = makeMesh(`tank_anchor_bolt_${idx + 1}`, anchorBoltGeo, matSteel);
        bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.016 * S, sz * (L.baseD * 0.42));
        animGroup.add(bolt);

        const footX = sx * 0.46 * S;
        const footZ = sz * 0.44 * S;
        const footPad = makeMesh(`tank_leg_foot_${idx + 1}`, footPadGeo, matFrame);
        footPad.position.set(footX, L.baseH + 0.045 * S, footZ);
        animGroup.add(footPad);

        const pBot = [footX, L.baseH + 0.04 * S, footZ];
        const pTop = [sx * (L.rTank * 0.72), legTopY, sz * (L.rTank * 0.72)];
        const pMid = [(pBot[0] + pTop[0]) * 0.5, (pBot[1] + pTop[1]) * 0.5, (pBot[2] + pTop[2]) * 0.5];
        legBotPts.push(pBot);
        legMidPts.push(pMid);
        legTopPts.push(pTop);

        const leg = makeStrutBetween(`tank_cradle_leg_${idx + 1}`, pBot, pTop, [0.052 * S, 0.044 * S], matFrame, { embed: 0.025 * S, radialSeg: 10, parent: animGroup });
        if (idx === 0) markNamedPart(leg);
    }
    anchorBoltGeo.dispose();
    footPadGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const next = (i + 1) % 4;
        makeStrutBetween(`tank_cross_brace_${i + 1}`, legMidPts[i], legMidPts[next], 0.024 * S, matSteel, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
    }

    // 2. Main Cryogenic Pressure Vessel (Watertight Lathe)
    const hullPts = [[0, L.tankBotY]];
    const domeSteps = 6;
    for (let i = 1; i <= domeSteps; i++) {
        const t = i / domeSteps;
        const ang = (Math.PI * 0.5) * t;
        hullPts.push([Math.sin(ang) * L.rTank, L.tankBotY + L.domeH * (1 - Math.cos(ang))]);
    }
    hullPts.push([L.rTank, L.tankBotY + L.domeH + L.tankCylH]);
    for (let i = 1; i < domeSteps; i++) {
        const t = i / domeSteps;
        const ang = (Math.PI * 0.5) * t;
        hullPts.push([Math.cos(ang) * L.rTank, L.tankBotY + L.domeH + L.tankCylH + L.domeH * Math.sin(ang)]);
    }
    hullPts.push([0, L.tankTopY]);

    const vesselGeo = bakeConvexEdgeHighlight(makeLatheProfile(hullPts, 24));
    const vessel = markNamedPart(makeMesh('tank_pressure_vessel', vesselGeo, matHull));
    animGroup.add(vessel);
    vesselGeo.dispose();

    // Lower Discharge Sump bridging tank belly to launchpad subplate
    const sumpGeo = makeLatheProfile([
        [0, L.baseH + 0.02 * S],
        [0.24 * S, L.baseH + 0.02 * S],
        [0.24 * S, L.baseH + 0.09 * S],
        [0.18 * S, L.baseH + 0.13 * S],
        [0.18 * S, L.axleY + 0.12 * S],
        [0.22 * S, L.tankBotY + 0.08 * S],
        [0, L.tankBotY + 0.08 * S]
    ], 16);
    const lowerSump = markNamedPart(makeMesh('tank_lower_sump', sumpGeo, matFrame));
    animGroup.add(lowerSump);
    sumpGeo.dispose();

    // Structural Reinforcement Weld Bands
    const bandGeo = makeLatheProfile([
        [L.rTank - 0.018 * S, -0.028 * S],
        [L.rTank + 0.024 * S, -0.024 * S],
        [L.rTank + 0.028 * S, 0],
        [L.rTank + 0.024 * S, 0.024 * S],
        [L.rTank - 0.018 * S, 0.028 * S]
    ], 24);
    const bandStartY = L.tankBotY + L.domeH + 0.09 * S;
    const bandSpan = Math.max(0.18 * S, L.tankCylH - 0.18 * S);
    for (let b = 0; b < L.ringBandCount; b++) {
        const frac = L.ringBandCount === 1 ? 0.5 : b / (L.ringBandCount - 1);
        const band = makeMesh(`tank_weld_band_${b + 1}`, bandGeo, b === 0 || b === L.ringBandCount - 1 ? matFrame : matSteel);
        band.position.set(0, bandStartY + frac * bandSpan, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    // Hull Stencils (Front +Z and Back -Z)
    const matStencilFront = makeCanvasDecal('mat_tank_stencil_front', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#F2B705';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(16 + i * 52, 16);
            ctx2d.lineTo(42 + i * 52, 16);
            ctx2d.lineTo(24 + i * 52, 50);
            ctx2d.lineTo(-2 + i * 52, 50);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LOX-04', w * 0.5, 138, w - 64);
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('CRYO PROPELLANT', w * 0.5, 198, w - 64);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('tank_hull_stencil_front', vessel, matStencilFront, [0.46 * S, 0.23 * S], {
        face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    const matStencilBack = makeCanvasDecal('mat_tank_stencil_back', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#F2B705';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 36);
        ctx2d.lineTo(w * 0.68, 110);
        ctx2d.lineTo(w * 0.32, 110);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#1D222B';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('!', w * 0.5, 100, 48);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 32px sans-serif';
        ctx2d.fillText('MAX 4.2 MPa', w * 0.5, 168, w - 48);
        ctx2d.fillStyle = '#9BA7B4';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('VENT CLEAR', w * 0.5, 212, w - 48);
    }, { width: 256, height: 256, roughness: 0.46, metalness: 0.08 });
    mountSurfaceDecal('tank_hull_stencil_back', vessel, matStencilBack, [0.28 * S, 0.28 * S], {
        face: '-z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Top Boil-Off Vent Collar & Spinning Cryo-Turbine (rotor_pivot)
    const collarGeo = makeLatheProfile([
        [0, L.tankTopY - 0.05 * S],
        [0.24 * S, L.tankTopY - 0.05 * S],
        [0.24 * S, L.tankTopY + 0.05 * S],
        [0.20 * S, L.tankTopY + 0.09 * S],
        [0.20 * S, L.tankTopY + 0.14 * S],
        [0, L.tankTopY + 0.14 * S]
    ], 18);
    const topCollar = markNamedPart(makeMesh('tank_top_collar', collarGeo, matFrame));
    animGroup.add(topCollar);
    collarGeo.dispose();

    const ventRingGeo = new THREE.TorusGeometry(0.215 * S, 0.022 * S, 8, 20);
    ventRingGeo.rotateX(Math.PI * 0.5);
    const ventShroud = markNamedPart(makeMesh('tank_vent_shroud', ventRingGeo, matSteel));
    ventShroud.position.set(0, L.tankTopY + 0.21 * S, 0);
    animGroup.add(ventShroud);
    ventRingGeo.dispose();

    for (let s = 0; s < 4; s++) {
        const a = (s * Math.PI * 0.5) + Math.PI * 0.25;
        makeStrutBetween(
            `tank_vent_stanchion_${s + 1}`,
            [Math.cos(a) * 0.19 * S, L.tankTopY + 0.08 * S, Math.sin(a) * 0.19 * S],
            [Math.cos(a) * 0.21 * S, L.tankTopY + 0.21 * S, Math.sin(a) * 0.21 * S],
            0.016 * S, matFrame, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.tankTopY + 0.175 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.045 * S], [0.062 * S, -0.045 * S], [0.062 * S, 0.025 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('tank_rotor_hub', rotorHubGeo, matRotor)));
    rotorHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.115 * S, 0.016 * S, 0.046 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const blade = makeMesh(`tank_rotor_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * 0.105 * S, 0.005 * S, Math.sin(ang) * 0.105 * S);
        blade.rotation.set(0.38, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Asymmetric Top-Right Telemetry Beacon Mast (strictly outside rotor sweep r = 0.215*S)
    const beaconX = 0.34 * S;
    const beaconY = L.tankTopY + 0.08 * S;
    const beaconZ = -0.14 * S;
    makeStrutBetween('tank_beacon_mast', [0.22 * S, L.tankTopY - 0.12 * S, -0.10 * S], [beaconX, beaconY, beaconZ], 0.022 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    const beaconCollar = makeMesh('tank_beacon_collar', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.035 * S], [0.042 * S, 0.05 * S], [0, 0.05 * S]], 10), matFrame);
    beaconCollar.position.set(beaconX, beaconY - 0.01 * S, beaconZ);
    const beaconBulb = markNamedPart(makeMesh('tank_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false));
    beaconBulb.position.set(beaconX, beaconY + 0.055 * S, beaconZ);
    const beaconLens = makeMesh('tank_beacon_lens', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlass, false);
    beaconLens.position.copy(beaconBulb.position);
    animGroup.add(beaconCollar, beaconBulb, beaconLens);

    // 4. Front Cryogenic Valve Manifold, Pressure Gauge & Rotary Valve Wheel
    const manifoldZ = L.rTank + 0.11 * S;
    const manifoldY = L.axleY + 0.11 * S;
    const manifoldBox = markNamedPart(makeMesh('tank_manifold_box', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.24 * S, 0.026 * S, 2, 2.55)), matFrame));
    manifoldBox.position.set(0, manifoldY, manifoldZ);
    animGroup.add(manifoldBox);

    // Bridge manifold box solidly into lower sump and plinth
    makeStrutBetween('tank_manifold_support_l', [-0.14 * S, L.baseH + 0.02 * S, manifoldZ], [-0.14 * S, manifoldY - 0.14 * S, manifoldZ], 0.032 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('tank_manifold_support_r', [0.14 * S, L.baseH + 0.02 * S, manifoldZ], [0.14 * S, manifoldY - 0.14 * S, manifoldZ], 0.032 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    const sumpFeedPipe = makeMesh('tank_sump_feed_pipe', makeTaperedTube([
        [0, L.axleY, 0.10 * S], [0, L.axleY, manifoldZ - 0.06 * S]
    ], 0.068 * S, 8, 10), matSteel);
    animGroup.add(sumpFeedPipe);

    // Circular Analog Pressure Gauge
    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge + 0.015 * S, 0], [L.rGauge + 0.015 * S, 0.032 * S], [L.rGauge, 0.038 * S], [0, 0.038 * S]
    ], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = markNamedPart(makeMesh('tank_gauge_bezel', gaugeBezelGeo, matSteel));
    gaugeBezel.position.set(-0.11 * S, manifoldY + 0.03 * S, manifoldZ + 0.115 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_tank_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MPa', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('tank_pressure_gauge_dial', gaugeBezel, matGauge, [L.rGauge * 1.78, L.rGauge * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Manifold Status LED Bar
    const ledBar = makeMesh('tank_manifold_led', makeRoundedBox(0.14 * S, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.5), matGlow, false);
    ledBar.position.set(0.11 * S, manifoldY + 0.10 * S, manifoldZ + 0.118 * S);
    animGroup.add(ledBar);

    // Articulated Front Rotary Valve Wheel (gear_pivot)
    if (L.hasValveWheel) {
        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.11 * S, manifoldY - 0.03 * S, manifoldZ + 0.18 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const stemGeo = makeLatheProfile([[0, -0.08 * S], [0.032 * S, -0.08 * S], [0.032 * S, 0.03 * S], [0, 0.03 * S]], 10);
        stemGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('tank_valve_stem', stemGeo, matSteel));
        stemGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.022 * S, 8, 18);
        valvePivot.add(markNamedPart(makeMesh('tank_valve_wheel_rim', rimGeo, matValve)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('tank_valve_spoke_1', spokeGeo, matValve);
        const sp2 = makeMesh('tank_valve_spoke_2', spokeGeo, matValve);
        sp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // 5. Left & Right Flanged Cryo Pipe Ports (port_a / port_b)
    const portGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.44 * S],
        [L.rPort + 0.032 * S, 0.44 * S], [L.rPort + 0.032 * S, 0.49 * S],
        [0.085 * S, 0.49 * S], [0.085 * S, 0.50 * S], [0, 0.50 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`tank_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, portGeo, matSteel));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.18 * S, L.axleY, 0);
        animGroup.add(portMesh);
    }
    portGeo.dispose();

    // 6. Macro Asymmetric Secondary Details: Pressurant Bottle (-X) + Downcomer & Ladder (+X)
    const bottleX = -(L.rTank + L.rBottle + 0.04 * S);
    const bottleBotY = L.tankMidY - 0.30 * S;
    const bottleTopY = L.tankMidY + 0.30 * S;
    const bottlePts = [
        [0, bottleBotY],
        [L.rBottle * 0.72, bottleBotY + 0.04 * S],
        [L.rBottle, bottleBotY + 0.11 * S],
        [L.rBottle, bottleTopY - 0.11 * S],
        [L.rBottle * 0.72, bottleTopY - 0.04 * S],
        [0.038 * S, bottleTopY],
        [0.038 * S, bottleTopY + 0.05 * S],
        [0, bottleTopY + 0.05 * S]
    ];
    const bottleGeo = bakeConvexEdgeHighlight(makeLatheProfile(bottlePts, 16));
    const bottle = markNamedPart(makeMesh('tank_helium_bottle', bottleGeo, matValve));
    bottle.position.set(bottleX, 0, -0.05 * S);
    animGroup.add(bottle);
    bottleGeo.dispose();

    const clampGeo = makeRoundedBox(0.24 * S, 0.042 * S, 0.085 * S, 0.010 * S, 1, 2.5);
    for (const [idx, cy] of [L.tankMidY - 0.14 * S, L.tankMidY + 0.14 * S].entries()) {
        const clampBar = makeMesh(`tank_bottle_clamp_${idx + 1}`, clampGeo, matFrame);
        clampBar.position.set(-(L.rTank + 0.06 * S), cy, -0.05 * S);
        animGroup.add(clampBar);
    }
    clampGeo.dispose();

    const heliumLine = makeMesh('tank_helium_transfer_pipe', makeTaperedTube([
        [bottleX, bottleTopY + 0.03 * S, -0.05 * S],
        [bottleX, L.tankTopY - 0.12 * S, -0.05 * S],
        [-(L.rTank * 0.65), L.tankTopY - 0.06 * S, -0.05 * S],
        [-0.14 * S, L.tankTopY - 0.06 * S, -0.05 * S]
    ], 0.026 * S, 16, 8), matSteel);
    animGroup.add(heliumLine);

    // External Downcomer Pipe on +X
    const downX = L.rTank + 0.075 * S;
    const downcomer = markNamedPart(makeMesh('tank_downcomer_pipe', makeTaperedTube([
        [0.14 * S, L.tankTopY - 0.08 * S, -0.06 * S],
        [downX, L.tankTopY - 0.14 * S, -0.06 * S],
        [downX, L.axleY + 0.06 * S, -0.06 * S],
        [0.16 * S, L.axleY, -0.04 * S]
    ], 0.038 * S, 18, 10), matSteel));
    animGroup.add(downcomer);

    const hangerGeo = makeRoundedBox(0.12 * S, 0.038 * S, 0.065 * S, 0.008 * S, 1, 2.5);
    for (let h = 0; h < 3; h++) {
        const hy = L.tankBotY + L.domeH + (0.2 + h * 0.3) * L.tankCylH;
        const hanger = makeMesh(`tank_pipe_hanger_${h + 1}`, hangerGeo, matFrame);
        hanger.position.set(L.rTank + 0.035 * S, hy, -0.06 * S);
        animGroup.add(hanger);
    }
    hangerGeo.dispose();

    // Service Inspection Ladder on Back-Left (+X, -Z) when hasValveWheel is active
    if (L.hasValveWheel) {
        const ladBotY = L.baseH + 0.02 * S;
        const ladTopY = L.tankBotY + L.domeH + L.tankCylH - 0.06 * S;
        const ladX1 = 0.28 * S;
        const ladZ1 = -(L.rTank + 0.06 * S);
        const ladX2 = 0.46 * S;
        const ladZ2 = -(L.rTank - 0.06 * S);
        makeStrutBetween('tank_ladder_rail_l', [ladX1, ladBotY, ladZ1], [ladX1, ladTopY, ladZ1], 0.016 * S, matSteel, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween('tank_ladder_rail_r', [ladX2, ladBotY, ladZ2], [ladX2, ladTopY, ladZ2], 0.016 * S, matSteel, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });
        for (let r = 0; r < 5; r++) {
            const ry = ladBotY + 0.16 * S + r * ((ladTopY - ladBotY - 0.28 * S) / 4);
            makeStrutBetween(`tank_ladder_rung_${r + 1}`, [ladX1, ry, ladZ1], [ladX2, ry, ladZ2], 0.012 * S, matSteel, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });
        }
        makeStrutBetween('tank_ladder_tie_top', [ladX1, ladTopY - 0.04 * S, ladZ1], [0.22 * S, ladTopY - 0.04 * S, -(L.rTank * 0.72)], 0.016 * S, matFrame, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });
    }

    // 7. Standard Hardware Sockets & Colliders
    addSocket('port_a', animGroup, [-0.68 * S, L.axleY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.68 * S, L.axleY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0, L.tankTopY + 0.24 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_tank_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(vessel, { name: 'col_tank_vessel', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(manifoldBox, { name: 'col_tank_manifold', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
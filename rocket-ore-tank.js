// Asset: rocket_ore_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Rocket-grade pressurized ore storage vessel with rotary pressure valve, optional intake turbine & telemetry manifold

export const meta = {
    id: 'rocket_ore_tank',
    name: 'Rocket Ore Tank',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'resource_storage', 'night_beacon'],
    sceneTags: ['rocket', 'ore', 'tank', 'space', 'mining', 'silo', 'machinery', 'industrial', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_amber', 'titanium_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ribCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasIntakeTurbine: { type: 'boolean', group: 'structure', default: true },
        hasSideManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Mining Tank',
            values: { colorway: 'orbital_white', accentColor: '', ribCount: 4, hasIntakeTurbine: true, hasSideManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 3-Rib Canister',
            values: { colorway: 'titanium_slate', accentColor: '', ribCount: 3, hasIntakeTurbine: false, hasSideManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Rib Hazard Silo',
            values: { colorway: 'hazard_amber', accentColor: '', ribCount: 6, hasIntakeTurbine: true, hasSideManifold: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Ionized Tank',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', ribCount: 5, hasIntakeTurbine: true, hasSideManifold: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Streamlined Turbine Tank',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', ribCount: 4, hasIntakeTurbine: true, hasSideManifold: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['rocket_fuel_refinery', 'orbital_ore_crusher', 'space_cargo_lander', 'cryo_pipe_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_amber', 'titanium_slate'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ribCount = clampInt(options.ribCount, 3, 6, 4);
    const hasIntakeTurbine = options.hasIntakeTurbine !== undefined ? Boolean(options.hasIntakeTurbine) : true;
    const hasSideManifold = options.hasSideManifold !== undefined ? Boolean(options.hasSideManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ribCount, hasIntakeTurbine, hasSideManifold, nightMode, scale: S });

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
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', hardware: '#D4A24C', base: '#252932', glow: '#00E5FF' },
        hazard_amber: { hull: '#D98C2B', frame: '#2E343E', hardware: '#B8C4D0', base: '#20242C', glow: '#FF9E2C' },
        titanium_slate: { hull: '#586474', frame: '#2B313B', hardware: '#D4A24C', base: '#1E222A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.28 * S,
        baseH: 0.16 * S,
        baseD: 1.28 * S,
        rTank: 0.54 * S,
        tankBotY: 0.28 * S,
        tankTopY: 1.84 * S,
        tankMidY: 1.06 * S,
        collarBotY: 0.52 * S,
        collarTopY: 1.56 * S,
        portY: 0.34 * S,
        portX: 0.72 * S,
        rPort: 0.125 * S,
        valveY: 0.34 * S,
        valveZ: 0.68 * S,
        rValve: 0.16 * S,
        rRotor: 0.24 * S,
        rotorY: 1.98 * S,
        rCanister: 0.095 * S,
        rGauge: 0.11 * S,
        topSocketY: hasIntakeTurbine ? 2.18 * S : 1.96 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_tank_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matHull = makeMat('mat_tank_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_tank_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_tank_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_tank_rotor', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_tank_valve', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matOreCore = makeMat('mat_tank_ore_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_tank_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 14, 34);
            ctx2d.lineTo(i - 36, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 44, w - 20, h - 54);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ORE-09', w * 0.5, 118, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('PRESSURIZED', w * 0.5, 166, w - 48);
    }, {
        width: 256, height: 210, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_tank_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tank_hull) matByName.mat_tank_hull.color.set(p.hull);
        if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
        if (matByName.mat_tank_hardware) matByName.mat_tank_hardware.color.set(p.hardware);
        if (matByName.mat_tank_rotor) matByName.mat_tank_rotor.color.set(p.hardware);
        if (matByName.mat_tank_valve) matByName.mat_tank_valve.color.set(p.hardware);
        if (matByName.mat_tank_base) matByName.mat_tank_base.color.set(p.base);
        if (matByName.mat_tank_ore_core) {
            matByName.mat_tank_ore_core.color.set(g);
            setDayEmissive(matByName.mat_tank_ore_core, g, 0.35);
            setNightEmissive(matByName.mat_tank_ore_core, g, 1.60);
        }
        if (matByName.mat_tank_stencil) {
            setDayEmissive(matByName.mat_tank_stencil, g, 0.12);
            setNightEmissive(matByName.mat_tank_stencil, g, 0.85);
        }
        if (matByName.mat_tank_gauge) {
            setDayEmissive(matByName.mat_tank_gauge, g, 0.20);
            setNightEmissive(matByName.mat_tank_gauge, g, 1.25);
        }
    });

    // 1. Base Plinth, Landing Pads & Lower Transfer Manifold
    const basePlinth = markNamedPart(makeMesh(
        'tank_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, smooth)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.10 * S, 0.24 * S, 0.02 * S, 2, smooth));
    const boltGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`tank_foot_pad_${tag}`, footPadGeo, matFrame);
            pad.position.set(sx * (L.baseW * 0.43), 0.055 * S, sz * (L.baseD * 0.43));
            animGroup.add(pad);
            const bolt = makeMesh(`tank_anchor_bolt_${tag}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.43), 0.118 * S, sz * (L.baseD * 0.43));
            animGroup.add(bolt);
        }
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const lowerSkirtGeo = makeLatheProfile([
        [0, 0],
        [0.58 * S, 0],
        [0.58 * S, 0.06 * S],
        [0.52 * S, 0.18 * S],
        [0.48 * S, 0.24 * S],
        [0, 0.24 * S]
    ], 20);
    const lowerSkirt = markNamedPart(makeMesh('tank_lower_skirt', lowerSkirtGeo, matFrame));
    lowerSkirt.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(lowerSkirt);
    lowerSkirtGeo.dispose();

    const manifoldBlock = markNamedPart(makeMesh(
        'tank_lower_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.22 * S, 1.12 * S, 0.03 * S, 2, smooth)),
        matFrame
    ));
    manifoldBlock.position.set(0, L.portY, 0);
    animGroup.add(manifoldBlock);

    // 2. Main Pressurized Rocket Ore Vessel & Machined Collar Rings
    const vesselGeo = makeLatheProfile([
        [0, 0],
        [0.42 * S, 0],
        [0.50 * S, 0.10 * S],
        [L.rTank, 0.24 * S],
        [L.rTank, 0.72 * S],
        [L.rTank - 0.012 * S, 0.75 * S],
        [L.rTank - 0.012 * S, 0.81 * S],
        [L.rTank, 0.84 * S],
        [L.rTank, 1.28 * S],
        [0.48 * S, 1.42 * S],
        [0.36 * S, 1.52 * S],
        [0.24 * S, 1.56 * S],
        [0, 1.56 * S]
    ], 24);
    const mainVessel = markNamedPart(makeMesh('tank_main_vessel', vesselGeo, matHull));
    mainVessel.position.set(0, L.tankBotY, 0);
    animGroup.add(mainVessel);
    vesselGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rTank + 0.045 * S, -0.055 * S],
        [L.rTank + 0.055 * S, -0.035 * S],
        [L.rTank + 0.055 * S, 0.035 * S],
        [L.rTank + 0.045 * S, 0.055 * S],
        [0, 0.055 * S]
    ], 24);
    const collarBot = markNamedPart(makeMesh('tank_collar_bot', collarGeo, matFrame));
    collarBot.position.set(0, L.collarBotY, 0);
    const collarTop = markNamedPart(makeMesh('tank_collar_top', collarGeo, matFrame));
    collarTop.position.set(0, L.collarTopY, 0);
    animGroup.add(collarBot, collarTop);
    collarGeo.dispose();

    // 3. Pipe Flange Ports (+/-X on Lower Transfer Manifold)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.16 * S, 0],
        [0.16 * S, 0.045 * S],
        [L.rPort, 0.045 * S],
        [L.rPort, 0.16 * S],
        [0.095 * S, 0.16 * S],
        [0.095 * S, 0.19 * S],
        [0, 0.19 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`tank_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.54 * S, L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 4. Front Rotary Pressure Valve (Z-axis gear_pivot — always active)
    const valveStemGeo = makeLatheProfile([
        [0, 0],
        [0.08 * S, 0],
        [0.08 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 12);
    valveStemGeo.rotateX(Math.PI * 0.5);
    const valveStem = makeMesh('tank_valve_stem', valveStemGeo, matFrame);
    valveStem.position.set(0, L.valveY, 0.54 * S);
    animGroup.add(valveStem);
    valveStemGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.valveY, L.valveZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const valveGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(8, L.rValve * 0.68, L.rValve * 0.52, 0.45), 0.05 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 })
    );
    gearPivot.add(markNamedPart(makeMesh('tank_valve_gear', valveGearGeo, matValve)));
    valveGearGeo.dispose();
    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 18);
    gearPivot.add(makeMesh('tank_valve_rim', valveRimGeo, matValve));
    valveRimGeo.dispose();
    const valveSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    const vSpoke1 = makeMesh('tank_valve_spoke_1', valveSpokeGeo, matFrame);
    const vSpoke2 = makeMesh('tank_valve_spoke_2', valveSpokeGeo, matFrame);
    vSpoke2.rotation.z = Math.PI * 0.5;
    gearPivot.add(vSpoke1, vSpoke2);
    valveSpokeGeo.dispose();

    // 5. Front Armored Ore Sightglass Bay (+Z Hero Focal Point)
    const sightBay = markNamedPart(makeMesh(
        'tank_sightglass_bay',
        makeRecessedPanel(0.36 * S, 0.64 * S, 0.14 * S, 0.045 * S, 0.08 * S, 0.012 * S, { upAxis: '+z' }),
        matFrame
    ));
    sightBay.position.set(0, L.tankMidY, L.rTank - 0.02 * S);
    animGroup.add(sightBay);

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.085 * S, 0)));
    const crystalOffsets = [
        [-0.065 * S, -0.17 * S, 0.01 * S, 0.95, 0.35],
        [0.068 * S, -0.14 * S, 0.005 * S, 0.85, -0.45],
        [-0.045 * S, 0.01 * S, 0.012 * S, 1.05, 0.85],
        [0.055 * S, 0.14 * S, 0.008 * S, 0.88, -0.25]
    ];
    for (let i = 0; i < crystalOffsets.length; i++) {
        const [cx, cy, cz, sc, rotZ] = crystalOffsets[i];
        const ore = makeMesh(`tank_ore_crystal_${i + 1}`, crystalGeo, matOreCore, false);
        ore.position.set(cx, L.tankMidY + cy, L.rTank + cz);
        ore.scale.set(sc, sc * 1.18, sc * 0.72);
        ore.rotation.set(0.25 * i, 0.4 * i, rotZ);
        animGroup.add(ore);
    }
    crystalGeo.dispose();

    const sightGlass = markNamedPart(makeMesh(
        'tank_sightglass_pane',
        makeRoundedBox(0.26 * S, 0.53 * S, 0.018 * S, 0.006 * S, 1, 2.4),
        matGlass,
        false
    ));
    sightGlass.position.set(0, L.tankMidY, L.rTank + 0.062 * S);
    animGroup.add(sightGlass);

    const guardBarGeo = makeRoundedBox(0.32 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    for (let b = 0; b < 2; b++) {
        const bar = makeMesh(`tank_sight_guard_${b + 1}`, guardBarGeo, matHardware);
        bar.position.set(0, L.tankMidY + (b === 0 ? -0.11 : 0.11) * S, L.rTank + 0.088 * S);
        animGroup.add(bar);
    }
    guardBarGeo.dispose();

    // 6. Parametric Structural Exoskeleton Ribs (ribCount = 3..6)
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 1.08 * S, 0.075 * S, 0.014 * S, 2, smooth));
    const gussetGeo = makeRoundedBox(0.082 * S, 0.085 * S, 0.11 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < ribCount; i++) {
        const ang = (Math.PI / ribCount) + (i * Math.PI * 2) / ribCount;
        const rRib = L.rTank + 0.022 * S;
        const rx = Math.sin(ang) * rRib;
        const rz = Math.cos(ang) * rRib;
        const rib = makeMesh(`tank_exo_rib_${i + 1}`, ribGeo, matFrame);
        rib.position.set(rx, (L.collarBotY + L.collarTopY) * 0.5, rz);
        rib.rotation.y = ang;
        animGroup.add(rib);

        const gTop = makeMesh(`tank_rib_clamp_top_${i + 1}`, gussetGeo, matHardware);
        gTop.position.set(rx, L.collarTopY, rz);
        gTop.rotation.y = ang;
        const gBot = makeMesh(`tank_rib_clamp_bot_${i + 1}`, gussetGeo, matHardware);
        gBot.position.set(rx, L.collarBotY, rz);
        gBot.rotation.y = ang;
        animGroup.add(gTop, gBot);
    }
    ribGeo.dispose();
    gussetGeo.dispose();

    // 7. Top Rotary Ore-Intake Separator Turbine (rotor_pivot) OR Bolted Pressure Hatch
    if (hasIntakeTurbine) {
        const hopperGeo = makeLatheProfile([
            [0, 0],
            [0.34 * S, 0],
            [0.34 * S, 0.06 * S],
            [0.30 * S, 0.16 * S],
            [0.24 * S, 0.16 * S],
            [0.24 * S, 0.06 * S],
            [0, 0.06 * S]
        ], 18);
        const hopper = markNamedPart(makeMesh('tank_intake_hopper', hopperGeo, matFrame));
        hopper.position.set(0, L.tankTopY - 0.04 * S, 0);
        animGroup.add(hopper);
        hopperGeo.dispose();

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const rotorHubGeo = makeLatheProfile([
            [0, -0.05 * S],
            [0.095 * S, -0.05 * S],
            [0.085 * S, 0.05 * S],
            [0.045 * S, 0.09 * S],
            [0, 0.09 * S]
        ], 14);
        rotorPivot.add(markNamedPart(makeMesh('tank_rotor_hub', rotorHubGeo, matRotor)));
        rotorHubGeo.dispose();

        const bladeGeo = makeRoundedBox(0.045 * S, 0.022 * S, L.rRotor * 0.84, 0.006 * S, 1, 2.5);
        for (let b = 0; b < 6; b++) {
            const bAng = (b * Math.PI * 2) / 6;
            const blade = makeMesh(`tank_rotor_blade_${b + 1}`, bladeGeo, matRotor);
            blade.position.set(Math.sin(bAng) * (L.rRotor * 0.52), 0.01 * S, Math.cos(bAng) * (L.rRotor * 0.52));
            blade.rotation.set(0, bAng, 0.32);
            rotorPivot.add(blade);
        }
        bladeGeo.dispose();

        const shroudRingGeo = new THREE.TorusGeometry(L.rRotor + 0.065 * S, 0.022 * S, 8, 22);
        shroudRingGeo.rotateX(Math.PI * 0.5);
        const shroudRing = markNamedPart(makeMesh('tank_turbine_shroud', shroudRingGeo, matFrame));
        shroudRing.position.set(0, L.rotorY + 0.02 * S, 0);
        animGroup.add(shroudRing);
        shroudRingGeo.dispose();

        for (let s = 0; s < 3; s++) {
            const sAng = (s * Math.PI * 2) / 3 + Math.PI / 6;
            const pA = [Math.sin(sAng) * 0.30 * S, L.tankTopY - 0.01 * S, Math.cos(sAng) * 0.30 * S];
            const pB = [Math.sin(sAng) * (L.rRotor + 0.065 * S), L.rotorY + 0.02 * S, Math.cos(sAng) * (L.rRotor + 0.065 * S)];
            makeStrutBetween(`tank_shroud_strut_${s + 1}`, pA, pB, 0.022 * S, matHardware, { embed: 0.02 * S, parent: animGroup });
        }
    } else {
        const capGeo = makeLatheProfile([
            [0, 0],
            [0.28 * S, 0],
            [0.28 * S, 0.05 * S],
            [0.22 * S, 0.11 * S],
            [0, 0.11 * S]
        ], 18);
        const hatchCap = markNamedPart(makeMesh('tank_top_hatch_cap', capGeo, matFrame));
        hatchCap.position.set(0, L.tankTopY - 0.02 * S, 0);
        animGroup.add(hatchCap);
        capGeo.dispose();
    }

    // Status Beacon on Upper Front-Right Shoulder (Strictly outside top rotor sweep cylinder)
    const beaconX = 0.36 * S;
    const beaconZ = 0.24 * S;
    const beaconBase = makeMesh(
        'tank_beacon_base',
        makeLatheProfile([[0, 0], [0.07 * S, 0], [0.065 * S, 0.05 * S], [0.05 * S, 0.075 * S], [0, 0.075 * S]], 12),
        matFrame
    );
    beaconBase.position.set(beaconX, L.collarTopY + 0.045 * S, beaconZ);
    const beaconDome = makeMesh('tank_status_beacon', new THREE.SphereGeometry(0.055 * S, 12, 10), matOreCore, false);
    beaconDome.position.set(beaconX, L.collarTopY + 0.125 * S, beaconZ);
    animGroup.add(beaconBase, beaconDome);

    // 8. Asymmetric Side Telemetry Console, Pressure Gauge & Cryo Pipe (-X, controlled by hasSideManifold)
    if (hasSideManifold) {
        const consoleX = -(L.rTank + 0.13 * S);
        const consoleBox = markNamedPart(makeMesh(
            'tank_side_telemetry_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.34 * S, 0.24 * S, 0.022 * S, 2, smooth)),
            matFrame
        ));
        consoleBox.position.set(consoleX, L.tankMidY + 0.04 * S, 0.06 * S);
        animGroup.add(consoleBox);

        makeStrutBetween('tank_console_brace_top', [consoleX + 0.06 * S, L.tankMidY + 0.14 * S, 0.06 * S], [-(L.rTank - 0.02 * S), L.tankMidY + 0.14 * S, 0.06 * S], 0.022 * S, matHardware, { embed: 0.02 * S, parent: animGroup });
        makeStrutBetween('tank_console_brace_bot', [consoleX + 0.06 * S, L.tankMidY - 0.06 * S, 0.06 * S], [-(L.rTank - 0.02 * S), L.tankMidY - 0.06 * S, 0.06 * S], 0.022 * S, matHardware, { embed: 0.02 * S, parent: animGroup });

        const gaugeHousingGeo = makeLatheProfile([
            [0, 0],
            [L.rGauge, 0],
            [L.rGauge, 0.05 * S],
            [L.rGauge * 0.88, 0.065 * S],
            [0, 0.065 * S]
        ], 18);
        gaugeHousingGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = markNamedPart(makeMesh('tank_pressure_gauge_housing', gaugeHousingGeo, matHardware));
        gaugeHousing.position.set(consoleX, L.tankMidY + 0.06 * S, 0.165 * S);
        animGroup.add(gaugeHousing);
        gaugeHousingGeo.dispose();

        mountSurfaceDecal('tank_pressure_gauge_dial', gaugeHousing, matGauge, [L.rGauge * 1.62, L.rGauge * 1.62], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const cryoPipeGeo = makeTaperedTube([
            [-(L.rTank - 0.02 * S), L.collarTopY - 0.04 * S, -0.08 * S],
            [-(L.rTank + 0.16 * S), L.collarTopY - 0.12 * S, -0.08 * S],
            [-(L.rTank + 0.16 * S), L.portY + 0.12 * S, -0.08 * S],
            [-0.48 * S, L.portY + 0.04 * S, -0.08 * S]
        ], 0.036 * S, 18, 10);
        animGroup.add(markNamedPart(makeMesh('tank_cryo_conduit', cryoPipeGeo, matHardware)));
        cryoPipeGeo.dispose();
    }

    // 9. Opposite Side Hazard Stencil Plate (+X)
    const plateHost = markNamedPart(makeMesh(
        'tank_stencil_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.28 * S, 0.34 * S, 0.01 * S, 1, 2.5)),
        matFrame
    ));
    plateHost.position.set(L.rTank + 0.018 * S, L.tankMidY, 0);
    animGroup.add(plateHost);
    mountSurfaceDecal('tank_hazard_stencil', plateHost, matStencil, [0.30 * S, 0.24 * S], {
        face: '+x', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 10. Back-3/4 Detail: Thermal Radiator Spine, Cooling Fins & Twin Nitrogen Canisters (-Z)
    const rearSpine = markNamedPart(makeMesh(
        'tank_rear_radiator_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.92 * S, 0.12 * S, 0.02 * S, 2, smooth)),
        matFrame
    ));
    rearSpine.position.set(0, L.tankMidY, -(L.rTank - 0.01 * S));
    animGroup.add(rearSpine);

    const finGeo = makeRoundedBox(0.42 * S, 0.028 * S, 0.08 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`tank_rear_cooling_fin_${f + 1}`, finGeo, matHardware);
        fin.position.set(0, L.tankMidY - 0.24 * S + f * 0.16 * S, -(L.rTank + 0.055 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const canisterGeo = makeLatheProfile([
        [0, 0],
        [L.rCanister * 0.78, 0],
        [L.rCanister, 0.05 * S],
        [L.rCanister, 0.42 * S],
        [L.rCanister * 0.72, 0.48 * S],
        [0.035 * S, 0.51 * S],
        [0, 0.51 * S]
    ], 14);
    const bandGeo = new THREE.TorusGeometry(L.rCanister + 0.008 * S, 0.012 * S, 6, 14);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * 0.34 * S;
        const cz = -(L.rTank - 0.03 * S);
        const canister = makeMesh(`tank_n2_canister_${tag}`, canisterGeo, matHull);
        canister.position.set(cx, L.collarBotY + 0.10 * S, cz);
        animGroup.add(canister);
        const band = makeMesh(`tank_n2_band_${tag}`, bandGeo, matFrame);
        band.position.set(cx, L.collarBotY + 0.34 * S, cz);
        animGroup.add(band);
    }
    canisterGeo.dispose();
    bandGeo.dispose();

    // 11. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_ore_tank_main', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });
    addAutoCollider(basePlinth, { name: 'col_ore_tank_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
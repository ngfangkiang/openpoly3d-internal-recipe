// Asset: rocket_refinery_unit | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Cryogenic rocket fuel refinery with distillation column, LOX tank, rotary cryo-fan & flare stack

export const meta = {
    id: 'rocket_refinery_unit',
    name: 'Rocket Refinery Unit',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'fuel_refinery'],
    sceneTags: ['rocket', 'refinery', 'fuel', 'cryogenic', 'spaceport', 'machinery', 'scifi', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'cryo_cobalt', 'mars_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasFlareStack: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Launch Refinery', values: { colorway: 'orbital_white', accentColor: '', bladeCount: 6, hasFlareStack: true, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Skimmer', values: { colorway: 'cryo_cobalt', accentColor: '', bladeCount: 4, hasFlareStack: false, hasValveWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Mars Cracking Rig', values: { colorway: 'mars_ochre', accentColor: '', bladeCount: 8, hasFlareStack: true, hasValveWheel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Cryo Active Mode', values: { colorway: 'orbital_white', accentColor: '#00E5FF', bladeCount: 6, hasFlareStack: true, hasValveWheel: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Profile Cobalt Unit', values: { colorway: 'cryo_cobalt', accentColor: '#FF9E2C', bladeCount: 8, hasFlareStack: false, hasValveWheel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cryo_propellant_tank', 'launch_pad_umbilical_tower', 'orbital_fuel_transfer_pipe', 'spaceport_cargo_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'cryo_cobalt', 'mars_ochre'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasFlareStack = options.hasFlareStack !== undefined ? Boolean(options.hasFlareStack) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasFlareStack, hasValveWheel, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', trim: '#D96B27', base: '#2B303A', steel: '#B8C4D0', rotor: '#D4A24C', glow: '#00E5FF' },
        cryo_cobalt: { hull: '#2F6FD6', frame: '#2E3642', trim: '#E5B84B', base: '#222730', steel: '#C4D0DC', rotor: '#DCE4EC', glow: '#48F0FF' },
        mars_ochre: { hull: '#C86D3B', frame: '#3B3634', trim: '#E6B84C', base: '#2E2826', steel: '#B6BFC8', rotor: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.92 * S,
        baseH: 0.20 * S,
        baseD: 1.44 * S,
        houseW: 0.94 * S,
        houseH: 0.92 * S,
        houseD: 0.68 * S,
        houseZ: -0.18 * S,
        colX: -0.60 * S,
        colZ: -0.04 * S,
        colH: 1.44 * S,
        rColumn: 0.23 * S,
        tankX: 0.60 * S,
        tankZ: 0.08 * S,
        tankH: 0.92 * S,
        rTank: 0.22 * S,
        rotorY: 0.68 * S,
        rotorZ: 0.25 * S,
        rRotor: 0.24 * S,
        rShroud: 0.29 * S,
        portY: 0.56 * S,
        rFlange: 0.13 * S,
        rGauge: 0.105 * S,
        rValve: 0.15 * S,
        stackX: -0.60 * S,
        stackZ: -0.38 * S,
        stackH: 1.88 * S,
        hasFlareStack,
        hasValveWheel
    });

    const matBase = makeMat('mat_ref_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matFrame = makeMat('mat_ref_frame', 'metal_hardware', { color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matHull = makeMat('mat_ref_hull', 'primary_surface', { color: pal.hull, roughness: 0.40, metalness: 0.14, hdrMetalness: 0.24, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_ref_trim', 'secondary_trim', { color: pal.trim, roughness: 0.48, metalness: 0.10 });
    const matSteel = makeMat('mat_ref_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matRotor = makeMat('mat_ref_rotor', 'metal_hardware', { color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matValve = makeMat('mat_ref_valve', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matGlass = makeMat('mat_ref_glass', 'glass_clear', { color: '#9EE2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false });
    const matCore = makeMat('mat_ref_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ref_hull) matByName.mat_ref_hull.color.set(p.hull);
        if (matByName.mat_ref_frame) matByName.mat_ref_frame.color.set(p.frame);
        if (matByName.mat_ref_trim) matByName.mat_ref_trim.color.set(p.trim);
        if (matByName.mat_ref_base) matByName.mat_ref_base.color.set(p.base);
        if (matByName.mat_ref_steel) matByName.mat_ref_steel.color.set(p.steel);
        if (matByName.mat_ref_rotor) matByName.mat_ref_rotor.color.set(p.rotor);
        if (matByName.mat_ref_valve) matByName.mat_ref_valve.color.set(p.trim);
        if (matByName.mat_ref_core) {
            matByName.mat_ref_core.color.set(g);
            setDayEmissive(matByName.mat_ref_core, g, 0.32);
            setNightEmissive(matByName.mat_ref_core, g, 1.55);
        }
    });

    // 1. Concrete & Steel Skid Plinth + Anchor Bolts
    const baseSlab = markNamedPart(makeMesh('ref_skid_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const skidRailGeo = makeRoundedBox(L.baseW - 0.12 * S, 0.055 * S, 0.14 * S, 0.012 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`ref_skid_rail_${sz > 0 ? 'f' : 'b'}`, skidRailGeo, matFrame);
        rail.position.set(0, L.baseH + 0.02 * S, sz * (L.baseD * 0.42));
        animGroup.add(rail);
    }
    skidRailGeo.dispose();

    const boltGeo = makeRoundedBox(0.07 * S, 0.045 * S, 0.07 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`ref_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.04 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const matStencil = makeCanvasDecal('mat_ref_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 10, h);
            ctx2d.lineTo(i * 48 - 34, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.18, h * 0.16, w * 0.64, h * 0.68);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RP-1 / LOX REFINERY', w * 0.5, h * 0.52, w * 0.58);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('ref_hazard_stencil', baseSlab, matStencil, [0.84 * S, 0.13 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // 2. Main Reactor Core Housing + Back-3/4 & Top-Down Detail
    const housing = markNamedPart(makeMesh('ref_reactor_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.houseW, L.houseH, L.houseD, 0.045 * S, 2, 2.5)), matHull));
    housing.position.set(0, L.baseH + L.houseH * 0.5 - 0.015 * S, L.houseZ);
    animGroup.add(housing);

    const trimBand = makeMesh('ref_housing_trim_band', makeRoundedBox(L.houseW + 0.025 * S, 0.11 * S, L.houseD + 0.025 * S, 0.018 * S, 1, 2.5), matTrim);
    trimBand.position.set(0, L.baseH + L.houseH * 0.80, L.houseZ);
    animGroup.add(trimBand);

    const roofHatch = markNamedPart(makeMesh('ref_roof_hatch', makeRoundedBox(0.54 * S, 0.06 * S, 0.42 * S, 0.016 * S, 2, 2.5), matFrame));
    roofHatch.position.set(-0.12 * S, L.baseH + L.houseH + 0.01 * S, L.houseZ);
    animGroup.add(roofHatch);

    const finGeo = makeRoundedBox(0.72 * S, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`ref_rear_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.18 * S + f * 0.16 * S, L.houseZ - L.houseD * 0.5 - 0.025 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearBay = makeMesh('ref_rear_service_bay', makeRecessedPanel(0.32 * S, 0.24 * S, 0.05 * S, 0.026 * S, 0.022 * S, 0.007 * S, { upAxis: '-z' }), matFrame);
    rearBay.position.set(0, L.baseH + 0.78 * S, L.houseZ - L.houseD * 0.5 - 0.012 * S);
    animGroup.add(rearBay);

    // 3. Front Telemetry Recessed Bay + Screen
    const consoleBay = markNamedPart(makeMesh('ref_telemetry_bay', makeRecessedPanel(0.28 * S, 0.24 * S, 0.07 * S, 0.026 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' }), matFrame));
    consoleBay.position.set(0.29 * S, L.baseH + 0.22 * S, L.houseZ + L.houseD * 0.5 + 0.018 * S);
    animGroup.add(consoleBay);

    const matScreen = makeCanvasDecal('mat_ref_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CRYO FLOW', 24, 52, w - 48);
        const bars = [0.78, 0.92, 0.64, 0.85];
        for (let i = 0; i < bars.length; i++) {
            ctx2d.fillStyle = '#1E3348';
            ctx2d.fillRect(24, 74 + i * 38, w - 48, 22);
            ctx2d.fillStyle = i === 1 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(24, 74 + i * 38, (w - 48) * bars[i], 22);
        }
    }, { width: 256, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('ref_telemetry_screen', consoleBay, matScreen, [0.20 * S, 0.16 * S], { face: '+z', insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.004 * S, parent: animGroup });

    // 4. Front Rotary Cryo-Compressor Intake Fan (rotor_pivot + shroud)
    const shroudGeo = makeLatheProfile([
        [0, 0], [L.rShroud + 0.04 * S, 0], [L.rShroud + 0.04 * S, 0.045 * S],
        [L.rShroud, 0.055 * S], [L.rShroud, 0.20 * S], [L.rShroud - 0.035 * S, 0.20 * S],
        [L.rShroud - 0.035 * S, 0.05 * S], [0, 0.05 * S]
    ], 20);
    shroudGeo.rotateX(Math.PI * 0.5);
    const fanShroud = markNamedPart(makeMesh('ref_compressor_shroud', shroudGeo, matFrame));
    fanShroud.position.set(-0.08 * S, L.rotorY, L.houseZ + L.houseD * 0.5 - 0.02 * S);
    animGroup.add(fanShroud);
    shroudGeo.dispose();

    const shroudLipGeo = new THREE.TorusGeometry(L.rShroud - 0.015 * S, 0.022 * S, 8, 20);
    const shroudLip = makeMesh('ref_compressor_lip', shroudLipGeo, matTrim);
    shroudLip.position.set(-0.08 * S, L.rotorY, L.houseZ + L.houseD * 0.5 + 0.18 * S);
    animGroup.add(shroudLip);
    shroudLipGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-0.08 * S, L.rotorY, L.rotorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spinnerGeo = makeLatheProfile([[0, -0.04 * S], [0.075 * S, -0.04 * S], [0.068 * S, 0.04 * S], [0.032 * S, 0.095 * S], [0, 0.115 * S]], 14);
    spinnerGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('ref_rotor_spinner', spinnerGeo, matSteel)));
    spinnerGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.rRotor * 0.84, 0.018 * S, 0.005 * S, 1, 2.4));
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.name = `ref_blade_slot_${b + 1}`;
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`ref_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rRotor * 0.48, 0);
        blade.rotation.y = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 5. Left Tall Cryogenic Distillation Column + Sight Glass + Energy Core Pivot
    const colBaseGeo = makeLatheProfile([
        [0, 0], [L.rColumn * 1.18, 0], [L.rColumn * 1.18, 0.09 * S],
        [L.rColumn, 0.14 * S], [L.rColumn, 0.56 * S], [L.rColumn * 1.09, 0.58 * S],
        [L.rColumn * 1.09, 0.64 * S], [0, 0.64 * S]
    ], 18);
    const distColumn = markNamedPart(makeMesh('ref_distillation_lower', colBaseGeo, matHull));
    distColumn.position.set(L.colX, L.baseH - 0.015 * S, L.colZ);
    animGroup.add(distColumn);
    colBaseGeo.dispose();

    const colTopGeo = makeLatheProfile([
        [0, 0], [L.rColumn * 1.09, 0], [L.rColumn * 1.09, 0.06 * S],
        [L.rColumn, 0.08 * S], [L.rColumn, 0.34 * S], [L.rColumn * 0.86, 0.45 * S],
        [L.rColumn * 0.45, 0.52 * S], [0, 0.54 * S]
    ], 18);
    const distCap = markNamedPart(makeMesh('ref_distillation_upper', colTopGeo, matHull));
    distCap.position.set(L.colX, L.baseH + 0.94 * S, L.colZ);
    animGroup.add(distCap);
    colTopGeo.dispose();

    const sightGlassGeo = new THREE.CylinderGeometry(L.rColumn * 0.94, L.rColumn * 0.94, 0.34 * S, 18, 1, false);
    const sightGlass = markNamedPart(makeMesh('ref_cryo_sight_glass', sightGlassGeo, matGlass, false));
    sightGlass.position.set(L.colX, L.baseH + 0.78 * S, L.colZ);
    animGroup.add(sightGlass);
    sightGlassGeo.dispose();

    for (let r = 0; r < 3; r++) {
        const ribAng = (r / 3) * Math.PI * 2 + 0.4;
        const rib = makeMesh(`ref_sight_guard_${r + 1}`, makeRoundedBox(0.028 * S, 0.38 * S, 0.028 * S, 0.006 * S, 1, 2.5), matFrame);
        rib.position.set(L.colX + Math.cos(ribAng) * L.rColumn * 1.01, L.baseH + 0.78 * S, L.colZ + Math.sin(ribAng) * L.rColumn * 1.01);
        animGroup.add(rib);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.colX, L.baseH + 0.78 * S, L.colZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fuelCoreGeo = makeLatheProfile([[0, -0.15 * S], [0.11 * S, -0.15 * S], [0.13 * S, 0], [0.11 * S, 0.15 * S], [0, 0.15 * S]], 14);
    corePivot.add(markNamedPart(makeMesh('ref_refined_fuel_core', fuelCoreGeo, matCore, false)));
    fuelCoreGeo.dispose();

    // 6. Right Pressurized LOX Buffer Tank + Circular Pressure Gauge
    const loxTankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 1.12, 0], [L.rTank * 1.12, 0.08 * S],
        [L.rTank * 0.96, 0.12 * S], [L.rTank, 0.20 * S], [L.rTank, 0.68 * S],
        [L.rTank * 0.88, 0.80 * S], [L.rTank * 0.48, 0.88 * S], [0, 0.90 * S]
    ], 18);
    const loxTank = markNamedPart(makeMesh('ref_lox_buffer_tank', loxTankGeo, matHull));
    loxTank.position.set(L.tankX, L.baseH - 0.015 * S, L.tankZ);
    animGroup.add(loxTank);
    loxTankGeo.dispose();

    const tankBandGeo = new THREE.TorusGeometry(L.rTank + 0.012 * S, 0.018 * S, 8, 18);
    tankBandGeo.rotateX(Math.PI * 0.5);
    for (const bandY of [0.34, 0.60]) {
        const band = makeMesh(`ref_lox_band_${bandY > 0.5 ? 'top' : 'bot'}`, tankBandGeo, matTrim);
        band.position.set(L.tankX, L.baseH + bandY * S, L.tankZ);
        animGroup.add(band);
    }
    tankBandGeo.dispose();

    const gaugeGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.045 * S], [L.rGauge * 0.90, 0.055 * S], [0, 0.055 * S]], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('ref_pressure_gauge_body', gaugeGeo, matSteel));
    gaugeBody.position.set(L.tankX, L.baseH + 0.48 * S, L.tankZ + L.rTank - 0.01 * S);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const matGauge = makeCanvasDecal('mat_ref_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 1.85, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('ref_pressure_gauge_face', gaugeBody, matGauge, [0.16 * S, 0.16 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 7. Interconnecting Cryo-Pipes + External Flanged Pipe Ports
    const pipeLeftGeo = makeTaperedTube([
        [L.colX, L.baseH + 1.42 * S, L.colZ],
        [L.colX, L.baseH + 1.56 * S, L.colZ],
        [-0.24 * S, L.baseH + 1.56 * S, L.houseZ],
        [-0.24 * S, L.baseH + L.houseH - 0.04 * S, L.houseZ]
    ], 0.044 * S, 18, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('ref_overhead_pipe_l', pipeLeftGeo, matSteel)));
    pipeLeftGeo.dispose();

    const pipeRightGeo = makeTaperedTube([
        [0.24 * S, L.baseH + L.houseH - 0.04 * S, L.houseZ],
        [0.24 * S, L.baseH + 1.22 * S, L.houseZ],
        [L.tankX, L.baseH + 1.22 * S, L.tankZ],
        [L.tankX, L.baseH + 0.85 * S, L.tankZ]
    ], 0.044 * S, 18, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('ref_overhead_pipe_r', pipeRightGeo, matSteel)));
    pipeRightGeo.dispose();

    const pipeRearGeo = makeTaperedTube([
        [L.colX, L.baseH + 0.36 * S, L.colZ - L.rColumn + 0.02 * S],
        [L.colX, L.baseH + 0.36 * S, -0.58 * S],
        [L.tankX, L.baseH + 0.36 * S, -0.58 * S],
        [L.tankX, L.baseH + 0.36 * S, L.tankZ - L.rTank + 0.02 * S]
    ], 0.038 * S, 16, 10, { capEnds: true });
    animGroup.add(makeMesh('ref_rear_bypass_pipe', pipeRearGeo, matSteel));
    pipeRearGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange, 0], [L.rFlange, 0.04 * S],
        [L.rFlange * 0.78, 0.045 * S], [L.rFlange * 0.78, 0.16 * S],
        [L.rFlange * 1.05, 0.16 * S], [L.rFlange * 1.05, 0.20 * S], [0, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`ref_pipe_port_${sgn < 0 ? 'a' : 'b'}`, flangeGeo, matSteel));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.76 * S, L.portY, L.houseZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 8. Top Status Beacon
    const beaconBase = makeMesh('ref_beacon_base', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.04 * S], [0.052 * S, 0.065 * S], [0, 0.065 * S]], 10), matFrame);
    beaconBase.position.set(0.34 * S, L.baseH + L.houseH - 0.015 * S, L.houseZ + 0.18 * S);
    const beaconDome = makeMesh('ref_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matCore, false);
    beaconDome.position.set(0.34 * S, L.baseH + L.houseH + 0.065 * S, L.houseZ + 0.18 * S);
    animGroup.add(beaconBase, beaconDome);

    // 9. Optional Asymmetric Exhaust Flare Stack (hasFlareStack structure knob)
    let flareStackMesh = null;
    if (L.hasFlareStack) {
        const stackGeo = makeLatheProfile([
            [0, 0], [0.135 * S, 0], [0.125 * S, 0.12 * S],
            [0.095 * S, 0.45 * S], [0.082 * S, 1.38 * S],
            [0.115 * S, 1.44 * S], [0.115 * S, 1.54 * S],
            [0.092 * S, 1.60 * S], [0, 1.60 * S]
        ], 16);
        flareStackMesh = markNamedPart(makeMesh('ref_exhaust_flare_stack', stackGeo, matFrame));
        flareStackMesh.position.set(L.stackX, L.baseH - 0.015 * S, L.stackZ);
        animGroup.add(flareStackMesh);
        stackGeo.dispose();

        const igniterGeo = new THREE.TorusGeometry(0.098 * S, 0.022 * S, 8, 16);
        igniterGeo.rotateX(Math.PI * 0.5);
        const igniterRing = makeMesh('ref_flare_igniter_ring', igniterGeo, matCore, false);
        igniterRing.position.set(L.stackX, L.baseH + 1.56 * S, L.stackZ);
        animGroup.add(igniterRing);
        igniterGeo.dispose();

        makeStrutBetween('ref_stack_brace_col', [L.stackX, L.baseH + 1.08 * S, L.stackZ], [L.colX, L.baseH + 1.08 * S, L.colZ], 0.024 * S, matSteel, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('ref_stack_brace_house', [L.stackX, L.baseH + 0.72 * S, L.stackZ], [-0.42 * S, L.baseH + 0.72 * S, L.houseZ], 0.024 * S, matSteel, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
    }

    // 10. Optional Articulated Manifold Valve Wheel (hasValveWheel structure knob)
    if (L.hasValveWheel) {
        const valveStem = makeMesh('ref_valve_stem', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.042 * S, 0.04 * S], [0.026 * S, 0.16 * S], [0, 0.16 * S]], 10), matSteel);
        valveStem.position.set(0.18 * S, L.baseH + L.houseH - 0.02 * S, L.houseZ - 0.08 * S);
        animGroup.add(valveStem);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0.18 * S, L.baseH + L.houseH + 0.14 * S, L.houseZ - 0.08 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 16);
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('ref_valve_wheel_rim', rimGeo, matValve)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.9, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('ref_valve_spoke_1', spokeGeo, matSteel);
        const sp2 = makeMesh('ref_valve_spoke_2', spokeGeo, matSteel);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.96 * S, L.portY, L.houseZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.96 * S, L.portY, L.houseZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket(
        'thruster_fx',
        animGroup,
        L.hasFlareStack ? [L.stackX, L.baseH + 1.62 * S, L.stackZ] : [L.colX, L.baseH + 1.50 * S, L.colZ],
        [-Math.PI * 0.5, 0, 0],
        { accepts: ['vfx_thruster'] }
    );

    addAutoCollider(baseSlab, { name: 'col_refinery_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([housing, distColumn, distCap, loxTank], { name: 'col_refinery_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (flareStackMesh) {
        addAutoCollider(flareStackMesh, { name: 'col_refinery_stack', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    }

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
// Asset: lander_command_can | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal pressurized lunar lander command can with rotating docking capture ring, articulated EVA airlock hatch, twin forward viewports, optional S-band comms dish & corner RCS quads.

export const meta = {
    id: 'lander_command_can',
    name: 'Lander Command Can',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'spacecraft_module', 'eva_hatch'],
    sceneTags: ['space', 'lander', 'command_can', 'capsule', 'spacecraft', 'lunar', 'sci_fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'gold_foil', 'orbital_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cabinHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.30, max: 1.85, step: 0.05 },
        hasCommsDish: { type: 'boolean', group: 'structure', default: true },
        hasRcsQuads: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar White Mk-II', values: { colorway: 'lunar_white', accentColor: '', cabinHeight: 1.55, hasCommsDish: true, hasRcsQuads: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ascent Can', values: { colorway: 'orbital_slate', accentColor: '', cabinHeight: 1.30, hasCommsDish: false, hasRcsQuads: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Space Hab Can', values: { colorway: 'gold_foil', accentColor: '', cabinHeight: 1.85, hasCommsDish: true, hasRcsQuads: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Orbital Ops', values: { colorway: 'lunar_white', accentColor: '#00E5FF', cabinHeight: 1.60, hasCommsDish: true, hasRcsQuads: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Strip-Hull Cargo Can', values: { colorway: 'gold_foil', accentColor: '#FF9E2C', cabinHeight: 1.45, hasCommsDish: false, hasRcsQuads: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['lunar_landing_strut', 'orbital_docking_node', 'eva_supply_locker', 'solar_array_wing'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'gold_foil', 'orbital_slate'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cabinHeight = clamp(options.cabinHeight, 1.30, 1.85, 1.55);
    const hasCommsDish = options.hasCommsDish !== undefined ? Boolean(options.hasCommsDish) : true;
    const hasRcsQuads = options.hasRcsQuads !== undefined ? Boolean(options.hasRcsQuads) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cabinHeight, hasCommsDish, hasRcsQuads, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lunar_white: { hull: '#E6ECF2', foil: '#D4A24C', frame: '#3A414A', rotor: '#B8C4D0', rail: '#FF9E2C', rubber: '#252932', glass: '#8FD3F4', glow: '#00E5FF' },
        gold_foil: { hull: '#D8DEE6', foil: '#DDA53B', frame: '#2E343E', rotor: '#C8D2DC', rail: '#E65C3A', rubber: '#22262E', glass: '#7CC6EB', glow: '#FF9E2C' },
        orbital_slate: { hull: '#687484', foil: '#B8C4D0', frame: '#2E333B', rotor: '#D4A24C', rail: '#FF9E2C', rubber: '#1E2228', glass: '#8FD3F4', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rHullFlat = 0.86 * S;
    const rHullCorner = rHullFlat / Math.cos(Math.PI / 8);
    const hullH = cabinHeight * S;
    const baseH = 0.22 * S;
    const deckY = baseH;
    const crownY = deckY + hullH;
    const crownStepH = 0.14 * S;
    const dockTopY = crownY + crownStepH;

    const L = strictLayout({
        S,
        baseH,
        deckY,
        hullH,
        crownY,
        crownStepH,
        dockTopY,
        rHullFlat,
        rHullCorner,
        rBaseFlange: 0.98 * S,
        rDockOuter: 0.46 * S,
        rDockInner: 0.34 * S,
        dockRingY: dockTopY + 0.08 * S,
        portY: deckY + hullH * 0.46,
        hatchH: Math.min(0.76 * S, hullH * 0.48),
        hatchW: 0.48 * S,
        viewportY: deckY + hullH * 0.74,
        rcsY: deckY + hullH * 0.62,
        rTank: 0.13 * S,
        rGauge: 0.095 * S,
        rDish: 0.23 * S,
        dishBaseX: -0.58 * S,
        dishBaseZ: -0.48 * S,
        dishPivotY: dockTopY + 0.24 * S
    });

    const matHull = makeMat('mat_lander_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFoil = makeMat('mat_lander_foil', 'secondary_trim', {
        color: pal.foil, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'cloth_fold', weathering: 'none'
    });
    const matFrame = makeMat('mat_lander_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matRotor = makeMat('mat_lander_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_lander_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04,
        microKind: 'rubber'
    });
    const matRail = makeMat('mat_lander_rail', 'cloth_accent', {
        color: pal.rail, roughness: 0.42, metalness: 0.12
    });
    const matGlass = makeMat('mat_lander_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.25,
        transparent: true, opacity: 0.60, depthWrite: false
    });
    const matGlow = makeMat('mat_lander_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matAmberGlow = makeMat('mat_lander_amber_glow', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.08,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.40
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lander_hull) matByName.mat_lander_hull.color.set(p.hull);
        if (matByName.mat_lander_foil) matByName.mat_lander_foil.color.set(p.foil);
        if (matByName.mat_lander_frame) matByName.mat_lander_frame.color.set(p.frame);
        if (matByName.mat_lander_rotor) matByName.mat_lander_rotor.color.set(p.rotor);
        if (matByName.mat_lander_rail) matByName.mat_lander_rail.color.set(p.rail);
        if (matByName.mat_lander_glow) {
            matByName.mat_lander_glow.color.set(g);
            setDayEmissive(matByName.mat_lander_glow, g, 0.28);
            setNightEmissive(matByName.mat_lander_glow, g, 1.55);
        }
    });

    // 1. Lower Adapter Skirt, Gasket & Structural Mount Lugs
    const skirtGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBaseFlange, 0],
        [L.rBaseFlange, 0.06 * S],
        [L.rHullFlat * 1.05, 0.09 * S],
        [L.rHullFlat * 1.01, L.baseH],
        [0, L.baseH]
    ], 16));
    const baseSkirt = markNamedPart(makeMesh('lander_base_skirt', skirtGeo, matFrame));
    animGroup.add(baseSkirt);
    skirtGeo.dispose();

    const gasketGeo = new THREE.TorusGeometry(L.rHullFlat * 1.02, 0.024 * S, 8, 24);
    gasketGeo.rotateX(Math.PI * 0.5);
    const baseGasket = makeMesh('lander_base_gasket', gasketGeo, matRubber);
    baseGasket.position.set(0, L.baseH + 0.008 * S, 0);
    animGroup.add(baseGasket);
    gasketGeo.dispose();

    const lugGeo = makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.022 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const lug = makeMesh(`lander_mount_lug_${i + 1}`, lugGeo, matFoil);
        lug.position.set(Math.cos(ang) * (L.rBaseFlange - 0.04 * S), 0.09 * S, Math.sin(ang) * (L.rBaseFlange - 0.04 * S));
        lug.rotation.y = -ang + Math.PI * 0.25;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const boltGeo = makeRoundedBox(0.042 * S, 0.028 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    for (let b = 0; b < 8; b++) {
        const ang = b * (Math.PI * 0.25);
        const bolt = makeMesh(`lander_skirt_bolt_${b + 1}`, boltGeo, matRotor);
        bolt.position.set(Math.cos(ang) * (L.rBaseFlange - 0.05 * S), 0.068 * S, Math.sin(ang) * (L.rBaseFlange - 0.05 * S));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 2. Main Pressurized Octagonal Command Hull
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = i * (Math.PI * 0.25) + Math.PI * 0.125;
        octPts.push([Math.cos(ang) * L.rHullCorner, Math.sin(ang) * L.rHullCorner]);
    }
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.hullH + 0.02 * S, 0.048 * S, {
        axis: 'y', cornerRadius: 0.075 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const mainHull = markNamedPart(makeMesh('lander_main_hull', hullGeo, matHull));
    mainHull.position.set(0, L.deckY + L.hullH * 0.5 - 0.01 * S, 0);
    animGroup.add(mainHull);
    hullGeo.dispose();

    // Molded Thermal Foil Belly Band around mid-lower perimeter
    const bandPts = octPts.map(([px, pz]) => [px * 1.028, pz * 1.028]);
    const bandGeo = makeBeveledExtrude(bandPts, 0.16 * S, 0.016 * S, {
        axis: 'y', cornerRadius: 0.065 * S, cornerSegments: 2, bevelSegments: 1
    });
    const foilBand = makeMesh('lander_thermal_band', bandGeo, matFoil);
    foilBand.position.set(0, L.deckY + 0.16 * S, 0);
    animGroup.add(foilBand);
    bandGeo.dispose();

    // 3. Upper Tapered Bulkhead Crown & Docking Neck
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rHullFlat * 0.94, 0],
        [L.rHullFlat * 0.86, 0.04 * S],
        [L.rDockOuter * 1.18, L.crownStepH],
        [0, L.crownStepH]
    ], 16));
    const upperCrown = markNamedPart(makeMesh('lander_upper_crown', crownGeo, matFrame));
    upperCrown.position.set(0, L.crownY - 0.01 * S, 0);
    animGroup.add(upperCrown);
    crownGeo.dispose();

    const dockNeckGeo = makeLatheProfile([
        [0, 0],
        [L.rDockOuter * 0.92, 0],
        [L.rDockOuter * 0.92, 0.09 * S],
        [L.rDockInner, 0.09 * S],
        [L.rDockInner, 0.04 * S],
        [0, 0.04 * S]
    ], 16);
    const dockNeck = markNamedPart(makeMesh('lander_dock_neck', dockNeckGeo, matRubber));
    dockNeck.position.set(0, L.dockTopY - 0.01 * S, 0);
    animGroup.add(dockNeck);
    dockNeckGeo.dispose();

    // 4. Rotary Docking Capture Ring (ring_outer_pivot — Mandatory Rotary Mechanism)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.dockRingY, 0], {
        role: 'docking_ring', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const captureRingGeo = new THREE.TorusGeometry(L.rDockOuter * 0.92, 0.042 * S, 10, 24);
    captureRingGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('lander_dock_capture_ring', captureRingGeo, matRotor)));
    captureRingGeo.dispose();

    const petalGeo = makeRoundedBox(0.16 * S, 0.11 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (let p = 0; p < 3; p++) {
        const ang = p * (Math.PI * 2 / 3);
        const petal = makeMesh(`lander_dock_petal_${p + 1}`, petalGeo, matRotor);
        petal.position.set(Math.sin(ang) * (L.rDockOuter * 0.90), 0.06 * S, Math.cos(ang) * (L.rDockOuter * 0.90));
        petal.rotation.y = ang;
        petal.rotation.x = 0.42;
        ringOuterPivot.add(petal);
    }
    petalGeo.dispose();

    const latchGeo = makeRoundedBox(0.048 * S, 0.052 * S, 0.058 * S, 0.008 * S, 1, 2.5);
    for (let l = 0; l < 6; l++) {
        const ang = l * (Math.PI / 3) + Math.PI / 6;
        const latch = makeMesh(`lander_dock_latch_${l + 1}`, latchGeo, matFoil);
        latch.position.set(Math.sin(ang) * (L.rDockOuter * 0.95), 0.025 * S, Math.cos(ang) * (L.rDockOuter * 0.95));
        latch.rotation.y = ang;
        ringOuterPivot.add(latch);
    }
    latchGeo.dispose();

    // 5. Forward (+Z) Twin Observation Viewport Pod & Floodlights
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.34 * S, 0.18 * S, 0.032 * S, 2, 2.45));
    const viewportBrow = markNamedPart(makeMesh('lander_viewport_brow', browGeo, matFrame));
    viewportBrow.position.set(0, L.viewportY, L.rHullFlat + 0.04 * S);
    animGroup.add(viewportBrow);
    browGeo.dispose();

    const vpRecessGeo = makeRecessedPanel(0.58 * S, 0.24 * S, 0.06 * S, 0.032 * S, 0.042 * S, 0.010 * S, { upAxis: '+z' });
    const vpRecess = makeMesh('lander_viewport_recess', vpRecessGeo, matRubber);
    vpRecess.position.set(0, L.viewportY, L.rHullFlat + 0.125 * S);
    animGroup.add(vpRecess);
    vpRecessGeo.dispose();

    const cabinGlowMesh = makeMesh('lander_cabin_glow', makeRoundedBox(0.48 * S, 0.15 * S, 0.018 * S, 0.004 * S, 1, 2.4), matGlow, false);
    cabinGlowMesh.position.set(0, L.viewportY, L.rHullFlat + 0.118 * S);
    animGroup.add(cabinGlowMesh);

    const vpGlassGeo = makeRoundedBox(0.22 * S, 0.16 * S, 0.018 * S, 0.006 * S, 1, 2.4);
    const vpFrameGeo = makeRoundedBox(0.038 * S, 0.21 * S, 0.036 * S, 0.006 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const glass = markNamedPart(makeMesh(`lander_viewport_glass_${sgn > 0 ? 'l' : 'r'}`, vpGlassGeo, matGlass, false));
        glass.position.set(sgn * 0.135 * S, L.viewportY, L.rHullFlat + 0.145 * S);
        glass.rotation.y = sgn * 0.08;
        animGroup.add(glass);
    }
    const centerMullion = makeMesh('lander_viewport_mullion', vpFrameGeo, matFrame);
    centerMullion.position.set(0, L.viewportY, L.rHullFlat + 0.148 * S);
    animGroup.add(centerMullion);
    vpGlassGeo.dispose();
    vpFrameGeo.dispose();

    const floodGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.052 * S, 0.04 * S], [0.038 * S, 0.065 * S], [0, 0.065 * S]], 10);
    floodGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const fl = makeMesh(`lander_floodlight_${sgn > 0 ? 'l' : 'r'}`, floodGeo, matFrame);
        fl.position.set(sgn * 0.36 * S, L.viewportY + 0.11 * S, L.rHullFlat + 0.04 * S);
        const lens = makeMesh(`lander_flood_lens_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.032 * S, 8, 8), matGlow, false);
        lens.position.set(sgn * 0.36 * S, L.viewportY + 0.11 * S, L.rHullFlat + 0.105 * S);
        animGroup.add(fl, lens);
    }
    floodGeo.dispose();

    // Forward Livery Plate & 512px Mission Decal
    const nosePlateY = L.viewportY - 0.24 * S;
    const nosePlate = makeMesh('lander_front_nose_plate', makeRoundedBox(0.54 * S, 0.13 * S, 0.032 * S, 0.008 * S, 1, 2.5), matHull);
    nosePlate.position.set(0, nosePlateY, L.rHullFlat + 0.016 * S);
    animGroup.add(nosePlate);

    const matLivery = makeCanvasDecal('mat_lander_livery', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(0, 0, w, h * 0.18);
        ctx2d.fillRect(0, h * 0.82, w, h * 0.18);
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-II LANDER', w * 0.5, h * 0.5, w * 0.86);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.06, transparent: false });
    mountSurfaceDecal('lander_front_livery', nosePlate, matLivery, [0.46 * S, 0.10 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Articulated EVA Airlock Hatch (Lower +Z Front, Recessed Jamb + Swing Door)
    const hatchCenterY = L.deckY + L.hatchH * 0.5 + 0.06 * S;
    const hatchJambGeo = makeRecessedPanel(L.hatchW + 0.08 * S, L.hatchH + 0.08 * S, 0.12 * S, 0.045 * S, 0.085 * S, 0.014 * S, { upAxis: '+z' });
    const hatchJamb = markNamedPart(makeMesh('lander_hatch_jamb', hatchJambGeo, matFrame));
    hatchJamb.position.set(0, hatchCenterY, L.rHullFlat + 0.042 * S);
    animGroup.add(hatchJamb);
    hatchJambGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', animGroup, [-L.hatchW * 0.5, hatchCenterY, L.rHullFlat + 0.095 * S], {
        role: 'eva_hatch', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-110, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_door_offset', { rot: [0, 0, 0] });
    const hatchDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, 0.052 * S, 0.020 * S, 2, 2.5));
    const hatchDoor = markNamedPart(makeMesh('lander_hatch_door', hatchDoorGeo, matHull));
    hatchDoor.position.set(L.hatchW * 0.5, 0, 0.012 * S);
    hatchOffset.add(hatchDoor);
    hatchDoorGeo.dispose();

    const hatchPortGeo = new THREE.TorusGeometry(0.085 * S, 0.016 * S, 8, 16);
    const hatchPortRim = makeMesh('lander_hatch_porthole_rim', hatchPortGeo, matFrame);
    hatchPortRim.position.set(L.hatchW * 0.5, L.hatchH * 0.16, 0.040 * S);
    const hatchPortGlass = makeMesh('lander_hatch_porthole_glass', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.012 * S], [0, 0.012 * S]], 12), matGlass, false);
    hatchPortGlass.rotation.x = Math.PI * 0.5;
    hatchPortGlass.position.set(L.hatchW * 0.5, L.hatchH * 0.16, 0.036 * S);
    hatchOffset.add(hatchPortRim, hatchPortGlass);
    hatchPortGeo.dispose();

    const hatchHandle = makeMesh('lander_hatch_handle', makeRoundedBox(0.11 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.4), matRail);
    hatchHandle.position.set(L.hatchW * 0.78, -0.04 * S, 0.048 * S);
    hatchOffset.add(hatchHandle);

    // EVA Porch Step & Flanking Grab Handrails
    const evaPorch = makeMesh('lander_eva_porch', makeRoundedBox(L.hatchW + 0.14 * S, 0.044 * S, 0.22 * S, 0.010 * S, 1, 2.5), matFrame);
    evaPorch.position.set(0, L.deckY + 0.025 * S, L.rHullFlat + 0.12 * S);
    animGroup.add(evaPorch);

    for (const sgn of [-1, 1]) {
        const railGeo = makeTaperedTube([
            [sgn * (L.hatchW * 0.5 + 0.09 * S), hatchCenterY - L.hatchH * 0.34, L.rHullFlat - 0.01 * S],
            [sgn * (L.hatchW * 0.5 + 0.09 * S), hatchCenterY - L.hatchH * 0.34, L.rHullFlat + 0.085 * S],
            [sgn * (L.hatchW * 0.5 + 0.09 * S), hatchCenterY + L.hatchH * 0.34, L.rHullFlat + 0.085 * S],
            [sgn * (L.hatchW * 0.5 + 0.09 * S), hatchCenterY + L.hatchH * 0.34, L.rHullFlat - 0.01 * S]
        ], 0.016 * S, 12, 8);
        animGroup.add(makeMesh(`lander_eva_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matRail));
        railGeo.dispose();
    }

    // 7. Rear (-Z) Life-Support Avionics Bay, Propellant Tanks & Cooling Fins
    const rearBayGeo = makeRecessedPanel(0.62 * S, L.hullH * 0.56, 0.10 * S, 0.042 * S, 0.065 * S, 0.014 * S, { upAxis: '-z' });
    const rearBay = markNamedPart(makeMesh('lander_rear_bay', rearBayGeo, matFrame));
    rearBay.position.set(0, L.deckY + L.hullH * 0.52, -L.rHullFlat - 0.036 * S);
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const tankH = L.hullH * 0.44;
    const tankGeo = makeLatheProfile([
        [0, -tankH * 0.5],
        [L.rTank * 0.65, -tankH * 0.46],
        [L.rTank, -tankH * 0.32],
        [L.rTank, tankH * 0.32],
        [L.rTank * 0.65, tankH * 0.46],
        [0, tankH * 0.5]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tank = markNamedPart(makeMesh(`lander_rear_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matFoil));
        tank.position.set(sgn * 0.16 * S, L.deckY + L.hullH * 0.50, -L.rHullFlat - 0.065 * S);
        animGroup.add(tank);
    }
    tankGeo.dispose();

    const rearConsole = makeMesh('lander_rear_console', makeRoundedBox(0.28 * S, 0.18 * S, 0.048 * S, 0.010 * S, 1, 2.5), matFrame);
    rearConsole.position.set(0, L.deckY + L.hullH * 0.84, -L.rHullFlat - 0.028 * S);
    animGroup.add(rearConsole);

    const matTelemetry = makeCanvasDecal('mat_lander_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('O2  98%', 28, 66, w - 56);
        ctx2d.fillText('RCS 94%', 28, 118, w - 56);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillText('BUS OK', 28, 174, w - 56);
    }, {
        width: 256, height: 224, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('lander_rear_telemetry', rearConsole, matTelemetry, [0.22 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(0.56 * S, 0.026 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`lander_radiator_fin_${f + 1}`, finGeo, matRotor);
        fin.position.set(0, L.deckY + 0.11 * S + f * 0.075 * S, -L.rHullFlat - 0.032 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 8. Side Umbilical Coupling Flanges (-X port_a, +X port_b) & Asymmetric Flank Hardware
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.038 * S],
        [0.115 * S, 0.038 * S],
        [0.115 * S, 0.14 * S],
        [0.082 * S, 0.14 * S],
        [0.082 * S, 0.09 * S],
        [0, 0.09 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`lander_port_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rHullFlat - 0.02 * S), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Right Flank (-X) Asymmetry: External Oxygen Manifold + Circular Pressure Gauge
    const oxManifold = markNamedPart(makeMesh('lander_ox_manifold', makeRoundedBox(0.11 * S, 0.36 * S, 0.28 * S, 0.022 * S, 2, 2.45), matFrame));
    oxManifold.position.set(-L.rHullFlat - 0.038 * S, L.portY + 0.30 * S, -0.14 * S);
    animGroup.add(oxManifold);

    const gaugeBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.055 * S],
        [L.rGauge * 0.90, 0.068 * S],
        [0, 0.068 * S]
    ], 16);
    const gaugeBody = makeMesh('lander_gauge_body', gaugeBodyGeo, matRotor);
    gaugeBody.rotation.z = Math.PI * 0.5;
    gaugeBody.position.set(-L.rHullFlat - 0.075 * S, L.portY + 0.35 * S, -0.14 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_lander_ox_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.10
    });
    mountSurfaceDecal('lander_ox_gauge_face', gaugeBody, matGauge, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Left Flank (+X) Asymmetry: External Fuel-Cell Pack & Stowed EVA Ladder
    const batPack = markNamedPart(makeMesh('lander_battery_pack', makeRoundedBox(0.12 * S, 0.42 * S, 0.30 * S, 0.024 * S, 2, 2.45), matFoil));
    batPack.position.set(L.rHullFlat + 0.042 * S, L.portY + 0.28 * S, -0.14 * S);
    animGroup.add(batPack);

    const batLed = makeMesh('lander_battery_led', makeRoundedBox(0.022 * S, 0.16 * S, 0.042 * S, 0.005 * S, 1, 2.4), matGlow, false);
    batLed.position.set(L.rHullFlat + 0.102 * S, L.portY + 0.28 * S, -0.14 * S);
    animGroup.add(batLed);

    const ladRailGeo = makeRoundedBox(0.032 * S, 0.54 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`lander_ladder_rail_${sz > 0 ? 'f' : 'b'}`, ladRailGeo, matRail);
        rail.position.set(L.rHullFlat + 0.045 * S, L.deckY + 0.32 * S, 0.12 * S + sz * 0.11 * S);
        animGroup.add(rail);
    }
    ladRailGeo.dispose();

    const rungGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.22 * S, 0.006 * S, 1, 2.5);
    for (let r = 0; r < 3; r++) {
        const rung = makeMesh(`lander_ladder_rung_${r + 1}`, rungGeo, matRotor);
        rung.position.set(L.rHullFlat + 0.048 * S, L.deckY + 0.18 * S + r * 0.14 * S, 0.12 * S);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // 9. Top Navigation Strobe Beacons
    const strobeBaseGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.032 * S], [0.038 * S, 0.052 * S], [0, 0.052 * S]], 10);
    for (const sgn of [-1, 1]) {
        const sBase = makeMesh(`lander_strobe_base_${sgn > 0 ? 'l' : 'r'}`, strobeBaseGeo, matFrame);
        sBase.position.set(sgn * 0.62 * S, L.crownY - 0.005 * S, 0.42 * S);
        const sBulb = makeMesh(`lander_strobe_bulb_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.042 * S, 10, 8), sgn > 0 ? matGlow : matAmberGlow, false);
        sBulb.position.set(sgn * 0.62 * S, L.crownY + 0.068 * S, 0.42 * S);
        animGroup.add(sBase, sBulb);
    }
    strobeBaseGeo.dispose();

    // 10. Optional High-Gain S-Band Comms Dish (hasCommsDish — turret_yaw_pivot)
    let dishYawPivot = null;
    if (hasCommsDish) {
        const mast = makeStrutBetween('lander_comms_mast',
            [L.dishBaseX, L.crownY - 0.02 * S, L.dishBaseZ],
            [L.dishBaseX, L.dishPivotY + 0.02 * S, L.dishBaseZ],
            [0.048 * S, 0.036 * S], matFrame, { embed: 0.015 * S, parent: animGroup }
        );
        markNamedPart(mast);

        const mastFoot = makeMesh('lander_comms_mast_foot', makeRoundedBox(0.16 * S, 0.055 * S, 0.16 * S, 0.014 * S, 1, 2.5), matFoil);
        mastFoot.position.set(L.dishBaseX, L.crownY + 0.012 * S, L.dishBaseZ);
        animGroup.add(mastFoot);

        dishYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [L.dishBaseX, L.dishPivotY, L.dishBaseZ], {
            role: 'comms_radar', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 9, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const yoke = makeMesh('lander_dish_yoke', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.018 * S, 1, 2.5), matFrame);
        dishYawPivot.add(yoke);

        const dishGeo = makeLatheProfile([
            [0, -0.02 * S],
            [L.rDish * 0.42, -0.012 * S],
            [L.rDish * 0.82, 0.038 * S],
            [L.rDish, 0.095 * S],
            [L.rDish * 0.94, 0.105 * S],
            [L.rDish * 0.76, 0.052 * S],
            [L.rDish * 0.36, 0.008 * S],
            [0, 0.004 * S]
        ], 18);
        const dishHost = makeOffsetGroup(dishYawPivot, 'dish_tilt_offset', { rot: [0.95, 0, 0], pos: [0, 0.06 * S, 0.04 * S] });
        const dishMesh = markNamedPart(makeMesh('lander_comms_dish', dishGeo, matRotor));
        dishHost.add(dishMesh);
        dishGeo.dispose();

        const feedHorn = makeMesh('lander_dish_feed_horn', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.032 * S, 0.14 * S], [0.014 * S, 0.17 * S], [0, 0.17 * S]], 10), matFoil);
        feedHorn.position.set(0, 0.004 * S, 0);
        dishHost.add(feedHorn);

        const feedTip = makeMesh('lander_dish_tip_led', new THREE.SphereGeometry(0.020 * S, 8, 8), matGlow, false);
        feedTip.position.set(0, 0.18 * S, 0);
        dishHost.add(feedTip);
    }

    // 11. Optional 4x Corner RCS Vernier Thruster Quads (hasRcsQuads)
    if (hasRcsQuads) {
        const rcsPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.16 * S, 0.024 * S, 2, 2.45));
        const nozzleGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.026 * S, 0.035 * S],
            [0.044 * S, 0.088 * S],
            [0.036 * S, 0.088 * S],
            [0.018 * S, 0.038 * S],
            [0, 0.038 * S]
        ], 10);

        for (let q = 0; q < 4; q++) {
            const ang = q * (Math.PI * 0.5) + Math.PI * 0.25;
            const px = Math.cos(ang) * (L.rHullFlat + 0.032 * S);
            const pz = Math.sin(ang) * (L.rHullFlat + 0.032 * S);
            const pod = makeMesh(`lander_rcs_pod_${q + 1}`, rcsPodGeo, matFrame);
            pod.position.set(px, L.rcsY, pz);
            pod.rotation.y = -ang + Math.PI * 0.25;
            animGroup.add(pod);

            const nozUp = makeMesh(`lander_rcs_noz_u_${q + 1}`, nozzleGeo, matRotor);
            nozUp.position.set(px, L.rcsY + 0.075 * S, pz);
            const nozDn = makeMesh(`lander_rcs_noz_d_${q + 1}`, nozzleGeo, matRotor);
            nozDn.rotation.x = Math.PI;
            nozDn.position.set(px, L.rcsY - 0.075 * S, pz);

            const nozOut = makeMesh(`lander_rcs_noz_o_${q + 1}`, nozzleGeo, matRotor);
            nozOut.position.set(px + Math.cos(ang) * 0.065 * S, L.rcsY, pz + Math.sin(ang) * 0.065 * S);
            nozOut.rotation.z = -Math.PI * 0.5;
            nozOut.rotation.y = -ang;

            animGroup.add(nozUp, nozDn, nozOut);
            addSocket(`thruster_fx_${q + 1}`, animGroup,
                [px + Math.cos(ang) * 0.15 * S, L.rcsY, pz + Math.sin(ang) * 0.15 * S],
                [0, -ang + Math.PI * 0.5, 0],
                { accepts: ['vfx_thruster'] }
            );
        }
        rcsPodGeo.dispose();
        nozzleGeo.dispose();
    }

    // 12. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.rHullFlat - 0.12 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rHullFlat + 0.12 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.dockRingY + 0.09 * S, 0], [0, 0, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider([baseSkirt, mainHull, upperCrown], { name: 'col_lander_hull', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(ringOuterPivot, { name: 'col_lander_dock', type: 'box', parentNode: ringOuterPivot, layer: 'mechanism' });
    if (dishYawPivot) {
        addAutoCollider(dishYawPivot, { name: 'col_lander_dish', type: 'sphere', parentNode: dishYawPivot, layer: 'mechanism' });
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
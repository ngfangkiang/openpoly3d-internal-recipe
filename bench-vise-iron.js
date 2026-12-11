// Asset: bench_vise_iron | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery)
// Rig: rotary_mechanism (with prismatic sliding jaw slide_pivot)

export const meta = {
    id: 'bench_vise_iron',
    name: 'Heavy Bench Vise Iron',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['clamping_device', 'rotary_machinery'],
    sceneTags: ['vise', 'bench_vise', 'tool', 'machinery', 'workshop', 'industrial', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cast_iron', options: ['cast_iron', 'hazard_steel', 'steampunk_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        jawWidth: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.44, step: 0.04 },
        clampingSize: { type: 'number', group: 'structure', default: 0.50, min: 0.00, max: 1.00, step: 0.10 }, // Slide travel preview
        hasAnvilHorn: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cast Iron Workshop Vise', values: { colorway: 'cast_iron', accentColor: '', jawWidth: 0.32, clampingSize: 0.50, hasAnvilHorn: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Precision Clamp', values: { colorway: 'hazard_steel', accentColor: '', jawWidth: 0.24, clampingSize: 0.10, hasAnvilHorn: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Duty Forge Vise', values: { colorway: 'steampunk_brass', accentColor: '', jawWidth: 0.44, clampingSize: 0.90, hasAnvilHorn: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Active Thermal Vise', values: { colorway: 'cast_iron', accentColor: '#FF3B6B', jawWidth: 0.32, clampingSize: 0.40, hasAnvilHorn: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Industrial Steel Vise', values: { colorway: 'hazard_steel', accentColor: '#00E5FF', jawWidth: 0.38, clampingSize: 0.70, hasAnvilHorn: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_steam_turbine_gear', 'golden_spider_mech', 'golden_dungeon_arch_wall', 'golden_patrol_cruiser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cast_iron', 'hazard_steel', 'steampunk_brass'], 'cast_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const jawWidthKnob = clamp(options.jawWidth, 0.24, 0.44, 0.32);
    const clampingSize = clamp(options.clampingSize, 0.0, 1.0, 0.50);
    const hasAnvilHorn = options.hasAnvilHorn !== undefined ? Boolean(options.hasAnvilHorn) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, jawWidth: jawWidthKnob, clampingSize, hasAnvilHorn, nightMode, scale: S });

    const PALETTES = {
        cast_iron: { body: '#3A414A', bright: '#B8C4D0', trim: '#2E333B', glow: '#FF9E2C' },
        hazard_steel: { body: '#4A5260', bright: '#DCE4EC', trim: '#EEB902', glow: '#00E5FF' },
        steampunk_brass: { body: '#6E4726', bright: '#D4A24C', trim: '#242A2E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.cast_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Layout configuration scaled by S
    const L = strictLayout({
        S,
        baseW: 0.42 * S,
        baseH: 0.08 * S,
        baseD: 0.46 * S,
        jawW: jawWidthKnob * S,
        jawH: 0.16 * S,
        jawD: 0.12 * S,
        mainH: 0.24 * S,
        mainD: 0.56 * S,
        slideMaxTravel: 0.20 * S,
        anvilW: 0.18 * S,
        anvilD: 0.16 * S,
        rHandle: 0.016 * S,
        handleL: 0.32 * S
    });

    // PBR Materials (Enforcing >= 0.24 roughness spread)
    const matBody = makeMat('mat_vise_body', 'metal_hardware', { color: pal.body, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.80, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_vise_steel', 'metal_hardware', { color: pal.bright, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matBase = makeMat('mat_vise_base', 'stone_mineral', { color: pal.trim, roughness: 0.86, metalness: 0.04 });
    const matGlow = makeMat('mat_vise_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vise_body) matByName.mat_vise_body.color.set(p.body);
        if (matByName.mat_vise_steel) matByName.mat_vise_steel.color.set(p.bright);
        if (matByName.mat_vise_base) matByName.mat_vise_base.color.set(p.trim);
        if (matByName.mat_vise_glow) {
            matByName.mat_vise_glow.color.set(g);
            setDayEmissive(matByName.mat_vise_glow, g, 0.25);
            setNightEmissive(matByName.mat_vise_glow, g, 1.60);
        }
    });

    // 1. Swivel Base Slab
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.02 * S, 2, 2.5));
    const baseSlab = markNamedPart(makeMesh('vise_swivel_base', baseGeo, matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);
    baseGeo.dispose();

    // Side mounting ears/braces with bolt recesses
    const boltColGeo = makeRoundedBox(0.08 * S, 0.04 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const brace = makeMesh(`vise_base_brace_${sx > 0 ? 'l' : 'r'}`, boltColGeo, matBody);
        brace.position.set(sx * (L.baseW * 0.52), L.baseH * 0.45, 0);
        animGroup.add(brace);

        // Steel mounting anchor bolts
        const boltGeo = makeRoundedBox(0.03 * S, 0.04 * S, 0.03 * S, 0.008 * S, 1, 2.6);
        const bolt = makeMesh(`vise_base_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
        bolt.position.set(sx * (L.baseW * 0.52), L.baseH + 0.01 * S, 0);
        animGroup.add(bolt);
        boltGeo.dispose();
    }
    boltColGeo.dispose();

    // 2. Main Station Body
    const stationBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.anvilW * 1.1, L.mainH, L.mainD * 0.55, 0.03 * S, 2, 2.55));
    const stationBody = markNamedPart(makeMesh('vise_station_body', stationBodyGeo, matBody));
    stationBody.position.set(0, L.baseH + L.mainH * 0.5, -0.06 * S);
    animGroup.add(stationBody);
    stationBodyGeo.dispose();

    // 3. Static Jaw Piece (Rear jaw facing forward +Z, sitting proud of body)
    const rearJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jawW, L.jawH, L.jawD, 0.016 * S, 2, 2.55));
    const rearJawBody = makeMesh('vise_rear_jaw_body', rearJawGeo, matBody);
    rearJawBody.position.set(0, L.baseH + L.mainH + L.jawH * 0.5, -0.04 * S);
    animGroup.add(rearJawBody);
    rearJawGeo.dispose();

    // Static Jaw Face Plate (Toothed/Grooved plate on jaw inner surface)
    const jawPlateGeo = makeRoundedBox(L.jawW * 0.94, L.jawH * 0.75, 0.018 * S, 0.004 * S, 1, 2.6);
    const rearJawPlate = makeMesh('vise_rear_jaw_plate', jawPlateGeo, matSteel);
    rearJawPlate.position.set(0, L.baseH + L.mainH + L.jawH * 0.5, 0.015 * S);
    animGroup.add(rearJawPlate);

    // 4. Anvil and Horn elements
    const anvilPlateGeo = makeRoundedBox(L.anvilW, 0.024 * S, L.anvilD, 0.008 * S, 1, 2.5);
    const anvilPlate = makeMesh('vise_anvil_plate', anvilPlateGeo, matSteel);
    anvilPlate.position.set(0, L.baseH + L.mainH + 0.012 * S, -0.16 * S);
    animGroup.add(anvilPlate);
    anvilPlateGeo.dispose();

    if (hasAnvilHorn) {
        // Conical anvil horn pointing backward (-Z)
        const hornGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.045 * S, -0.08 * S], [0.02 * S, -0.16 * S], [0, -0.18 * S]], 12);
        hornGeo.rotateX(-Math.PI * 0.5); // Point backwards
        const horn = makeMesh('vise_anvil_horn', hornGeo, matSteel);
        horn.position.set(0, L.baseH + L.mainH, -0.24 * S);
        animGroup.add(horn);
        hornGeo.dispose();
    }

    // 5. Sliding Jaw (Moving prismatic slide assembly along Z axis)
    // Travel calculated smoothly according to user-selected clamping size knob (0 = closed, 1 = fully open)
    const currentSlideTravel = clampingSize * L.slideMaxTravel;

    const slidePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.baseH + L.mainH * 0.45, 0.08 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.slideMaxTravel] }, defaultOpenRatio: clampingSize
    }));

    // Slide offset group holding the physical co-moving meshes shifted along Z
    const slideOffset = makeOffsetGroup(slidePivot, 'slide_offset', { rot: [0, 0, 0], pos: [0, 0, currentSlideTravel] });

    // Strong heavy sliding square channel bar running through the center housing
    const slideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.13 * S, L.mainD * 0.95, 0.014 * S, 2, 2.6));
    const slideBar = makeMesh('vise_slide_guide_bar', slideBarGeo, matSteel);
    slideBar.position.set(0, 0, -0.12 * S);
    slideOffset.add(slideBar);
    slideBarGeo.dispose();

    // Front Sliding Jaw Head (Mounts front jaw face plate facing rear jaw -Z)
    const frontJawBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jawW, L.jawH + 0.08 * S, L.jawD * 1.35, 0.018 * S, 2, 2.55));
    const frontJawBody = makeMesh('vise_front_jaw_body', frontJawBodyGeo, matBody);
    frontJawBody.position.set(0, L.mainH * 0.55 + L.jawH * 0.45, 0.18 * S);
    slideOffset.add(frontJawBody);
    frontJawBodyGeo.dispose();

    // Front Jaw Face Plate matching rear jaw plate
    const frontJawPlate = makeMesh('vise_front_jaw_plate', jawPlateGeo, matSteel);
    frontJawPlate.position.set(0, L.mainH * 0.55 + L.jawH * 0.45, 0.18 * S - L.jawD * 0.68 - 0.009 * S);
    slideOffset.add(frontJawPlate);
    jawPlateGeo.dispose();

    // Status / Emissive Gauge Decal on front jaw outer collar face
    const matGauge = makeCanvasDecal('mat_vise_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A1D24';
        ctx2d.fillRect(0, 0, w, h);
        // Clean high-contrast ring
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0.75 * Math.PI, 2.25 * Math.PI); ctx2d.stroke();
        // Emissive active sector needle
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.82, h * 0.36); ctx2d.stroke();
    }, { width: 256, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('vise_clamping_meter', frontJawBody, matGauge, [0.11 * S, 0.11 * S], { face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.006 * S, parent: slideOffset });

    // Status visual light beacon
    const beaconBase = makeMesh('vise_beacon_base', makeLatheProfile([[0.04 * S, 0], [0.04 * S, 0.02 * S], [0.03 * S, 0.03 * S], [0, 0.03 * S]], 10), matBody);
    beaconBase.position.set(0, L.baseH + L.mainH + L.jawH + 0.015 * S, -0.04 * S);
    const beacon = makeMesh('vise_status_beacon', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
    beacon.position.set(0, L.baseH + L.mainH + L.jawH + 0.045 * S, -0.04 * S);
    animGroup.add(beaconBase, beacon);

    // 6. Sliding Feed Screw Handle (Located on front slide collar, rotated along Z roll axle)
    const handlePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', slideOffset, [0, L.mainH * 0.55, 0.28 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Large main circular screw hub collar
    const screwHubGeo = makeLatheProfile([[0, -0.05 * S], [0.05 * S, -0.05 * S], [0.05 * S, 0.05 * S], [0, 0.05 * S]], 12);
    screwHubGeo.rotateX(Math.PI * 0.5);
    handlePivot.add(makeMesh('vise_screw_collar', screwHubGeo, matSteel));
    screwHubGeo.dispose();

    // Long handle rod sliding through the hub collar (A-Symmetrical ends with safety caps)
    const rodGeo = makeRoundedBox(L.handleL, L.rHandle * 2, L.rHandle * 2, L.rHandle * 0.85, 2, 2.6);
    const handleRod = makeMesh('vise_handle_rod', rodGeo, matSteel);
    handlePivot.add(handleRod);
    rodGeo.dispose();

    // Heavy cast ball caps on both handle ends
    const capBallGeo = new THREE.SphereGeometry(L.rHandle * 2.2, 10, 8);
    for (const sgn of [-1, 1]) {
        const ball = makeMesh(`vise_handle_cap_${sgn > 0 ? 'r' : 'l'}`, capBallGeo, matBody);
        ball.position.set(sgn * L.handleL * 0.5, 0, 0);
        handlePivot.add(ball);
    }
    capBallGeo.dispose();

    addSocket('port_a', animGroup, [0, L.baseH + 0.02 * S, L.baseD * 0.52], [0, 0, 0], { accepts: ['tool'] });
    addAutoCollider(animGroup, { name: 'col_vise_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
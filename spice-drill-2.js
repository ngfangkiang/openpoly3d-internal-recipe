// Asset: spice_drill | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Industrial sci-fi desert spice extraction rig with concentric Y-axis helical auger, Z-axis brass drive gear, asymmetric pressurized spice silo, and telemetry console.

export const meta = {
    id: 'spice_drill',
    name: 'Spice Drill',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'resource_extractor'],
    sceneTags: ['spice', 'drill', 'extractor', 'harvester', 'mining', 'scifi', 'desert', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arrakis_ochre', options: ['arrakis_ochre', 'imperial_steel', 'dune_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fluteCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasSpiceSilo: { type: 'boolean', group: 'structure', default: true },
        hasDustShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arrakis Ochre Extractor',
            values: { colorway: 'arrakis_ochre', accentColor: '', fluteCount: 3, hasSpiceSilo: true, hasDustShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Bore',
            values: { colorway: 'imperial_steel', accentColor: '', fluteCount: 2, hasSpiceSilo: false, hasDustShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 4-Flute Rig',
            values: { colorway: 'dune_cobalt', accentColor: '', fluteCount: 4, hasSpiceSilo: true, hasDustShield: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Spice Shift',
            values: { colorway: 'arrakis_ochre', accentColor: '#FF6B00', fluteCount: 3, hasSpiceSilo: true, hasDustShield: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Shielded Steel Auger',
            values: { colorway: 'imperial_steel', accentColor: '#00E5FF', fluteCount: 2, hasSpiceSilo: false, hasDustShield: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['spice_storage_silo', 'desert_pipeline_junction', 'ore_crusher_press', 'orbital_cargo_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arrakis_ochre', 'imperial_steel', 'dune_cobalt'], 'arrakis_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fluteCount = clampInt(options.fluteCount, 2, 4, 3);
    const hasSpiceSilo = options.hasSpiceSilo !== undefined ? Boolean(options.hasSpiceSilo) : true;
    const hasDustShield = options.hasDustShield !== undefined ? Boolean(options.hasDustShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fluteCount, hasSpiceSilo, hasDustShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arrakis_ochre: { hull: '#C68B3C', frame: '#3A414A', auger: '#B8C4D0', brass: '#D4A24C', base: '#2B2D33', glow: '#FF8C1A' },
        imperial_steel: { hull: '#5A6573', frame: '#2E343D', auger: '#CBD5E1', brass: '#C9973E', base: '#23262C', glow: '#FF5E3A' },
        dune_cobalt: { hull: '#2F629E', frame: '#323A46', auger: '#D4DEE8', brass: '#DFB054', base: '#252932', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.arrakis_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fluteCount,
        hasSpiceSilo,
        hasDustShield,
        baseH: 0.16 * S,
        rBaseOuter: 0.66 * S,
        rBoreInner: 0.25 * S,
        rFootRing: 0.88 * S,
        colX: 0.46 * S,
        colW: 0.18 * S,
        colD: 0.24 * S,
        colH: 1.50 * S,
        crownY: 1.62 * S,
        crownW: 1.14 * S,
        crownH: 0.44 * S,
        crownD: 0.62 * S,
        drillPivotY: 0.78 * S,
        rGear: 0.17 * S,
        gearZ: 0.35 * S,
        siloX: 0.78 * S,
        siloZ: -0.05 * S,
        rSilo: 0.19 * S,
        portX: 0.68 * S
    });

    const matHull = makeMat('mat_drill_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.56,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drill_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matAuger = makeMat('mat_drill_auger', 'metal_hardware', {
        color: pal.auger, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matGear = makeMat('mat_drill_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_drill_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBase = makeMat('mat_drill_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drill_glass', 'glass_clear', {
        color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matSpice = makeMat('mat_drill_spice_core', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arrakis_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drill_hull) matByName.mat_drill_hull.color.set(p.hull);
        if (matByName.mat_drill_frame) matByName.mat_drill_frame.color.set(p.frame);
        if (matByName.mat_drill_auger) matByName.mat_drill_auger.color.set(p.auger);
        if (matByName.mat_drill_gear) matByName.mat_drill_gear.color.set(p.brass);
        if (matByName.mat_drill_brass) matByName.mat_drill_brass.color.set(p.brass);
        if (matByName.mat_drill_base) matByName.mat_drill_base.color.set(p.base);
        if (matByName.mat_drill_spice_core) {
            matByName.mat_drill_spice_core.color.set(g);
            setDayEmissive(matByName.mat_drill_spice_core, g, 0.35);
            setNightEmissive(matByName.mat_drill_spice_core, g, 1.55);
        }
    });

    // ---- 1. Base Plinth, Bore Collar & 4 Stabilizer Outriggers ----
    const baseParts = [];
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rBaseOuter, 0], [L.rBaseOuter, 0.06 * S], [L.rBaseOuter * 0.92, L.baseH],
        [L.rBoreInner + 0.14 * S, L.baseH], [L.rBoreInner + 0.10 * S, L.baseH + 0.08 * S],
        [L.rBoreInner, L.baseH + 0.08 * S], [L.rBoreInner * 0.88, 0.07 * S], [0, 0.07 * S]
    ], 16);
    const basePlinth = markNamedPart(makeMesh('drill_base_plinth', plinthGeo, matBase));
    animGroup.add(basePlinth);
    baseParts.push(basePlinth);

    const boreRingGeo = new THREE.TorusGeometry(L.rBoreInner + 0.05 * S, 0.028 * S, 8, 20);
    boreRingGeo.rotateX(Math.PI * 0.5);
    const boreRing = makeMesh('drill_bore_collar_ring', boreRingGeo, matBrass);
    boreRing.position.set(0, L.baseH + 0.08 * S, 0);
    animGroup.add(boreRing);
    boreRingGeo.dispose();

    const footPadGeo = makeRoundedBox(0.28 * S, 0.09 * S, 0.28 * S, 0.022 * S, 2, 2.5);
    const anchorCapGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.035 * S, 0.05 * S], [0, 0.05 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const fx = cx * L.rFootRing;
        const fz = cz * L.rFootRing;
        const pad = makeMesh(`drill_outrigger_pad_${i + 1}`, footPadGeo, matBase);
        pad.position.set(fx, 0.045 * S, fz);
        pad.rotation.y = -ang;
        animGroup.add(pad);
        baseParts.push(pad);

        const cap = makeMesh(`drill_outrigger_anchor_${i + 1}`, anchorCapGeo, matBrass);
        cap.position.set(cx * (L.rFootRing + 0.05 * S), 0.085 * S, cz * (L.rFootRing + 0.05 * S));
        animGroup.add(cap);

        const leg = makeStrutBetween(
            `drill_outrigger_leg_${i + 1}`,
            [fx, 0.06 * S, fz],
            [cx * 0.44 * S, 0.46 * S, cz * 0.44 * S],
            [0.062 * S, 0.052 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        baseParts.push(leg);
    }
    footPadGeo.dispose();
    anchorCapGeo.dispose();

    // ---- 2. Twin Gantry Tower Columns & Gearbox Crown ----
    const towerParts = [];
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.026 * S, 2, 2.55));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const col = markNamedPart(makeMesh(`drill_gantry_col_${tag}`, colGeo, matFrame));
        col.position.set(sx * L.colX, 0.10 * S + L.colH * 0.5, 0);
        animGroup.add(col);
        towerParts.push(col);

        const bayGeo = makeRecessedPanel(0.05 * S, 0.52 * S, 0.16 * S, 0.024 * S, 0.018 * S, 0.008 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const bay = makeMesh(`drill_col_bay_${tag}`, bayGeo, matHull);
        bay.position.set(sx * (L.colX + L.colW * 0.5 + 0.015 * S), 0.86 * S, 0);
        animGroup.add(bay);
        bayGeo.dispose();
    }
    colGeo.dispose();

    const rearBrace = makeMesh('drill_rear_crossbrace', makeRoundedBox(L.colX * 2 + 0.08 * S, 0.18 * S, 0.12 * S, 0.02 * S, 2, 2.5), matFrame);
    rearBrace.position.set(0, 0.86 * S, -0.32 * S);
    animGroup.add(rearBrace);
    towerParts.push(rearBrace);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `drill_rear_gusset_${tag}`,
            [sx * L.colX, 0.86 * S, -0.08 * S],
            [sx * L.colX, 0.86 * S, -0.32 * S],
            0.048 * S,
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const gearbox = markNamedPart(makeMesh('drill_gearbox_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.045 * S, 2, 2.55)), matHull));
    gearbox.position.set(0, L.crownY, 0);
    animGroup.add(gearbox);
    towerParts.push(gearbox);

    const topCap = makeMesh('drill_gearbox_cap', makeRoundedBox(L.crownW - 0.16 * S, 0.10 * S, L.crownD - 0.14 * S, 0.024 * S, 2, 2.5), matFrame);
    topCap.position.set(0, L.crownY + L.crownH * 0.5 + 0.04 * S, 0);
    animGroup.add(topCap);
    towerParts.push(topCap);

    const lugGeo = new THREE.TorusGeometry(0.055 * S, 0.016 * S, 8, 14, Math.PI);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`drill_lift_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
        lug.position.set(sx * 0.34 * S, L.crownY + L.crownH * 0.5 + 0.085 * S, -0.08 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const finGeo = makeRoundedBox(0.76 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`drill_rear_cooling_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.crownY - 0.12 * S + f * 0.08 * S, -L.crownD * 0.5 - 0.03 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matHazard = makeCanvasDecal('mat_drill_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let i = -4; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 18, h);
            ctx2d.lineTo(i * 44 - 40, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.16, h * 0.26, w * 0.68, h * 0.48);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION AUGER', w * 0.5, h * 0.5, w * 0.62);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('drill_rear_hazard_plate', rearBrace, matHazard, [0.52 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 3. Side Pipe Flanges & Top Status Beacon ----
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.038 * S], [0.115 * S, 0.038 * S],
        [0.115 * S, 0.13 * S], [0.08 * S, 0.13 * S], [0, 0.13 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`drill_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.crownW * 0.5 - 0.02 * S), L.crownY, -0.06 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const beaconBase = makeMesh('drill_beacon_base', makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.075 * S, 0.04 * S], [0.055 * S, 0.065 * S], [0, 0.065 * S]
    ], 10), matFrame);
    beaconBase.position.set(-0.32 * S, L.crownY + L.crownH * 0.5 + 0.08 * S, 0.10 * S);
    const beaconDome = makeMesh('drill_status_beacon', new THREE.SphereGeometry(0.062 * S, 12, 10), matSpice, false);
    beaconDome.position.set(-0.32 * S, L.crownY + L.crownH * 0.5 + 0.15 * S, 0.10 * S);
    animGroup.add(beaconBase, beaconDome);

    // ---- 4. Pressure Gauge (Circular Lathe Cap + Circular Decal) ----
    const gaugeCap = makeMesh('drill_pressure_gauge_body', makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.042 * S], [0, 0.042 * S]
    ], 16), matFrame);
    gaugeCap.rotation.x = Math.PI * 0.5;
    gaugeCap.position.set(0.35 * S, L.crownY + 0.03 * S, L.crownD * 0.5 - 0.01 * S);
    animGroup.add(gaugeCap);

    const gaugeRimGeo = new THREE.TorusGeometry(0.102 * S, 0.014 * S, 8, 18);
    const gaugeRim = makeMesh('drill_gauge_bezel', gaugeRimGeo, matBrass);
    gaugeRim.position.set(0.35 * S, L.crownY + 0.03 * S, L.crownD * 0.5 + 0.034 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGauge = makeCanvasDecal('mat_drill_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E5A924';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.75, Math.PI * 2.05);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.26);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2
    });
    mountSurfaceDecal('drill_gauge_face', gaugeCap, matGauge, [0.18 * S, 0.18 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 5. Right-Side Control Telemetry Console ----
    const consoleBox = markNamedPart(makeMesh('drill_telemetry_console', makeRoundedBox(0.24 * S, 0.34 * S, 0.26 * S, 0.022 * S, 2, 2.5), matFrame));
    consoleBox.position.set(-L.colX - 0.19 * S, 1.04 * S, 0.08 * S);
    animGroup.add(consoleBox);

    const matScreen = makeCanvasDecal('mat_drill_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SPICE-09', 24, 48, w - 48);
        const bars = [0.68, 0.85, 0.54, 0.92, 0.76];
        for (let b = 0; b < bars.length; b++) {
            const bh = bars[b] * 110;
            ctx2d.fillStyle = b === 3 ? glowHex : '#38BDF8';
            ctx2d.fillRect(28 + b * 40, h - 34 - bh, 26, bh);
        }
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('drill_telemetry_display', consoleBox, matScreen, [0.18 * S, 0.24 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 6. Primary Rotary Mechanism: Vertical Helical Auger (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drillPivotY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const augerCoreGeo = makeLatheProfile([
        [0, -0.71 * S], [0.036 * S, -0.64 * S], [0.095 * S, -0.36 * S],
        [0.118 * S, 0.36 * S], [0.148 * S, 0.44 * S], [0.148 * S, 0.66 * S], [0, 0.66 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('drill_auger_core', augerCoreGeo, matAuger)));
    augerCoreGeo.dispose();

    const tipCollarGeo = makeLatheProfile([
        [0, -0.60 * S], [0.082 * S, -0.56 * S], [0.092 * S, -0.51 * S], [0, -0.50 * S]
    ], 10);
    rotorPivot.add(makeMesh('drill_carbide_tip_collar', tipCollarGeo, matBrass));
    tipCollarGeo.dispose();

    const chuckCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.21 * S, 0.17 * S, 0.46), 0.075 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const chuckCog = makeMesh('drill_chuck_drive_ring', chuckCogGeo, matAuger);
    chuckCog.position.set(0, 0.50 * S, 0);
    rotorPivot.add(chuckCog);
    chuckCogGeo.dispose();

    for (let f = 0; f < fluteCount; f++) {
        const fluteGeo = wrapRibbonOnSurface(
            (y, t) => (0.048 + 0.072 * Math.min(1, t * 1.45)) * S,
            -0.58 * S,
            0.34 * S,
            {
                turns: 2.1,
                samples: 30,
                thickness: 0.022 * S,
                width: 0.088 * S,
                embed: 0.018 * S,
                startDeg: (f * 360) / fluteCount,
                profile: 'strap'
            }
        );
        rotorPivot.add(makeMesh(`drill_auger_flute_${f + 1}`, fluteGeo, matAuger));
        fluteGeo.dispose();
    }

    // ---- 7. Secondary Rotary Mechanism: Front Gearbox Brass Cog (gear_pivot) ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.crownY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const frontCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.48), 0.068 * S, 0.009 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('drill_front_drive_gear', frontCogGeo, matGear)));
    frontCogGeo.dispose();

    const frontHubGeo = makeLatheProfile([[0, -0.06 * S], [0.072 * S, -0.06 * S], [0.072 * S, 0.052 * S], [0, 0.052 * S]], 12);
    frontHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('drill_front_gear_hub', frontHubGeo, matFrame));
    frontHubGeo.dispose();

    // ---- 8. Structure Knob A: Asymmetric Pressurized Spice Silo (+X) ----
    if (hasSpiceSilo) {
        const siloBotCap = markNamedPart(makeMesh('drill_silo_cap_bot', makeLatheProfile([
            [0, 0], [L.rSilo * 0.76, 0], [L.rSilo, 0.05 * S], [L.rSilo, 0.14 * S], [0, 0.14 * S]
        ], 14), matFrame));
        siloBotCap.position.set(L.siloX, 0.44 * S, L.siloZ);
        animGroup.add(siloBotCap);

        const siloTopCap = makeMesh('drill_silo_cap_top', makeLatheProfile([
            [0, 0], [L.rSilo, 0], [L.rSilo, 0.09 * S], [L.rSilo * 0.70, 0.16 * S], [0, 0.16 * S]
        ], 14), matFrame);
        siloTopCap.position.set(L.siloX, 1.24 * S, L.siloZ);
        animGroup.add(siloTopCap);

        const spiceCoreGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 0.74, 0], [L.rSilo * 0.74, 0.72 * S], [0, 0.72 * S]
        ], 14);
        const spiceCore = markNamedPart(makeMesh('drill_spice_silo_core', spiceCoreGeo, matSpice, false));
        spiceCore.position.set(L.siloX, 0.55 * S, L.siloZ);
        animGroup.add(spiceCore);
        spiceCoreGeo.dispose();

        const sightGlassGeo = new THREE.CylinderGeometry(L.rSilo * 0.90, L.rSilo * 0.90, 0.70 * S, 16, 1, false);
        const sightGlass = makeMesh('drill_spice_sight_glass', sightGlassGeo, matGlass, false);
        sightGlass.position.set(L.siloX, 0.91 * S, L.siloZ);
        animGroup.add(sightGlass);
        sightGlassGeo.dispose();

        for (let r = 0; r < 3; r++) {
            const rAng = (r * 2 * Math.PI) / 3 + 0.35;
            const rx = L.siloX + Math.cos(rAng) * (L.rSilo * 0.97);
            const rz = L.siloZ + Math.sin(rAng) * (L.rSilo * 0.97);
            makeStrutBetween(`drill_silo_cage_rib_${r + 1}`, [rx, 0.54 * S, rz], [rx, 1.28 * S, rz], 0.014 * S, matBrass, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });
        }

        makeStrutBetween('drill_silo_bracket_bot', [L.colX, 0.50 * S, L.siloZ], [L.siloX, 0.50 * S, L.siloZ], 0.044 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('drill_silo_bracket_top', [L.colX, 1.28 * S, L.siloZ], [L.siloX, 1.28 * S, L.siloZ], 0.040 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

        const feedPipeGeo = makeTaperedTube([
            [0.30 * S, 0.20 * S, L.siloZ],
            [0.54 * S, 0.22 * S, L.siloZ],
            [0.72 * S, 0.30 * S, L.siloZ],
            [L.siloX, 0.48 * S, L.siloZ]
        ], 0.042 * S, 14, 10);
        animGroup.add(makeMesh('drill_spice_feed_pipe', feedPipeGeo, matBrass));
        feedPipeGeo.dispose();

        const valveGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 14);
        valveGeo.rotateX(Math.PI * 0.5);
        const siloValve = makeMesh('drill_silo_relief_valve', valveGeo, matBrass);
        siloValve.position.set(L.siloX, 1.43 * S, L.siloZ);
        animGroup.add(siloValve);
        valveGeo.dispose();
    }

    // ---- 9. Structure Knob B: Lower Sand/Spice Dust Shield Baffles ----
    if (hasDustShield) {
        const baffleAngles = [Math.PI * 0.28, Math.PI * 0.72, Math.PI * 1.5];
        const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.036 * S, 0.010 * S, 2, 2.5));
        for (let b = 0; b < baffleAngles.length; b++) {
            const bAng = baffleAngles[b];
            const bx = Math.cos(bAng) * 0.36 * S;
            const bz = Math.sin(bAng) * 0.36 * S;
            const baffle = makeMesh(`drill_dust_baffle_${b + 1}`, baffleGeo, matHull);
            baffle.position.set(bx, 0.29 * S, bz);
            baffle.rotation.y = Math.atan2(bx, bz);
            baffle.rotation.x = -0.26;
            animGroup.add(baffle);

            makeStrutBetween(
                `drill_baffle_strut_${b + 1}`,
                [Math.cos(bAng) * 0.32 * S, 0.16 * S, Math.sin(bAng) * 0.32 * S],
                [bx, 0.28 * S, bz],
                0.022 * S,
                matFrame,
                { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
            );
        }
        baffleGeo.dispose();
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.crownY, -0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.crownY, -0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(baseParts, { name: 'col_drill_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerParts, { name: 'col_drill_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_drill_auger', type: 'capsule', axis: 'y', parentNode: rotorPivot, layer: 'mechanism' });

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
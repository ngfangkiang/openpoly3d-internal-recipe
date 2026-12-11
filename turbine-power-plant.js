// Asset: turbine_power_plant | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Primary: Stepped turbine hall + horizontal steam turbine barrel + spinning intake rotor + hyperbolic cooling tower & transformer yard
export const meta = {
    id: 'turbine_power_plant',
    name: 'Turbine Power Plant',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'power_generation'],
    sceneTags: ['turbine', 'power_plant', 'generator', 'factory', 'industrial', 'machinery', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_slate', options: ['industrial_slate', 'clean_hydro', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        hasCoolingTower: { type: 'boolean', group: 'structure', default: true },
        hasTransformerYard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Slate Plant',
            values: { colorway: 'industrial_slate', accentColor: '', bladeCount: 10, hasCoolingTower: true, hasTransformerYard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Core Generator',
            values: { colorway: 'clean_hydro', accentColor: '', bladeCount: 6, hasCoolingTower: false, hasTransformerYard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Output Complex',
            values: { colorway: 'hazard_amber', accentColor: '', bladeCount: 14, hasCoolingTower: true, hasTransformerYard: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Peak Load',
            values: { colorway: 'industrial_slate', accentColor: '#00E5FF', bladeCount: 12, hasCoolingTower: true, hasTransformerYard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Hydro Station',
            values: { colorway: 'clean_hydro', accentColor: '#3FB950', bladeCount: 8, hasCoolingTower: true, hasTransformerYard: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wind_turbine_tower', 'high_voltage_substation', 'industrial_cooling_tower', 'geothermal_steam_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_slate', 'clean_hydro', 'hazard_amber'], 'industrial_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 6, 14, 10);
    const hasCoolingTower = options.hasCoolingTower !== undefined ? Boolean(options.hasCoolingTower) : true;
    const hasTransformerYard = options.hasTransformerYard !== undefined ? Boolean(options.hasTransformerYard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasCoolingTower, hasTransformerYard, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        industrial_slate: {
            hall: '#4E5B6B',
            iron: '#343B44',
            metal: '#B8C4D0',
            rotor: '#D4A24C',
            concrete: '#7D858F',
            plinth: '#3C424B',
            hazard: '#E5A024',
            glow: '#00E5FF'
        },
        clean_hydro: {
            hall: '#DCE4EC',
            iron: '#3A4856',
            metal: '#C4D0DC',
            rotor: '#2F6FD6',
            concrete: '#8A939E',
            plinth: '#454F59',
            hazard: '#3B8C5A',
            glow: '#3FB950'
        },
        hazard_amber: {
            hall: '#545B64',
            iron: '#2B3038',
            metal: '#C8CFD8',
            rotor: '#E09A2E',
            concrete: '#747A82',
            plinth: '#2E333B',
            hazard: '#D9532F',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeCount,
        hasCoolingTower,
        hasTransformerYard,
        baseW: 3.10 * S,
        baseH: 0.14 * S,
        baseD: 2.30 * S,
        deckW: 2.94 * S,
        deckH: 0.08 * S,
        deckD: 2.14 * S,
        deckTopY: 0.22 * S,
        hallX: 0.12 * S,
        hallZ: -0.18 * S,
        hallW: 1.56 * S,
        hallH: 0.96 * S,
        hallD: 1.18 * S,
        turbineX: -0.12 * S,
        axleY: 0.72 * S,
        barrelZ: 0.56 * S,
        barrelLen: 0.72 * S,
        rBarrel: 0.36 * S,
        rRotor: 0.29 * S,
        rotorZ: 0.90 * S,
        ctrlX: 0.54 * S,
        ctrlZ: 0.58 * S,
        ctrlW: 0.64 * S,
        ctrlH: 0.62 * S,
        ctrlD: 0.52 * S,
        towerX: -0.96 * S,
        towerZ: -0.42 * S,
        towerH: 1.52 * S,
        rTowerBase: 0.44 * S,
        rTowerThroat: 0.30 * S,
        rTowerTop: 0.36 * S,
        rFan: 0.21 * S,
        fanY: 0.22 * S + 1.12 * S,
        xfmrX: 1.14 * S,
        xfmrZ: 0.18 * S,
        rPipe: 0.075 * S,
        rStack: 0.11 * S
    });

    const matConcrete = makeMat('mat_plant_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
    });
    const matPlinth = makeMat('mat_plant_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.05, weathering: 'subtle'
    });
    const matHall = makeMat('mat_plant_hall', 'primary_surface', {
        color: pal.hall, roughness: 0.54, metalness: 0.20, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_plant_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_plant_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotorZ = makeMat('mat_plant_rotor_z', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matFanY = makeMat('mat_plant_fan_y', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matHazard = makeMat('mat_plant_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.48, metalness: 0.08
    });
    const matGlass = makeMat('mat_plant_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.56, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matGlow = makeMat('mat_plant_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plant_concrete) matByName.mat_plant_concrete.color.set(p.concrete);
        if (matByName.mat_plant_plinth) matByName.mat_plant_plinth.color.set(p.plinth);
        if (matByName.mat_plant_hall) matByName.mat_plant_hall.color.set(p.hall);
        if (matByName.mat_plant_iron) matByName.mat_plant_iron.color.set(p.iron);
        if (matByName.mat_plant_metal) matByName.mat_plant_metal.color.set(p.metal);
        if (matByName.mat_plant_rotor_z) matByName.mat_plant_rotor_z.color.set(p.rotor);
        if (matByName.mat_plant_fan_y) matByName.mat_plant_fan_y.color.set(p.metal);
        if (matByName.mat_plant_hazard) matByName.mat_plant_hazard.color.set(p.hazard);
        if (matByName.mat_plant_glass) {
            setDayEmissive(matByName.mat_plant_glass, g, 0.08);
            setNightEmissive(matByName.mat_plant_glass, g, 0.55);
        }
        if (matByName.mat_plant_beacon) {
            matByName.mat_plant_beacon.color.set(g);
            setDayEmissive(matByName.mat_plant_beacon, g, 0.28);
            setNightEmissive(matByName.mat_plant_beacon, g, 1.60);
        }
    });

    // ---- 1. Stepped Foundation Plinth & Anchor Hardware ----
    const baseSlab = markNamedPart(makeMesh(
        'plant_foundation_base',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, roleProfile.smoothness),
        matPlinth
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const deckSlab = markNamedPart(makeMesh(
        'plant_plinth_deck',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.024 * S, 2, roleProfile.smoothness),
        matConcrete
    ));
    deckSlab.position.set(0, L.baseH + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const boltGeo = makeRoundedBox(0.08 * S, 0.045 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`plant_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.baseW * 0.455), L.baseH + 0.015 * S, sz * (L.baseD * 0.44));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const curbGeo = makeRoundedBox(L.deckW * 0.72, 0.032 * S, 0.06 * S, 0.008 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
        const curb = makeMesh(`plant_hazard_curb_${sz > 0 ? 'f' : 'b'}`, curbGeo, matHazard);
        curb.position.set(0, L.deckTopY + 0.012 * S, sz * (L.deckD * 0.47));
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // ---- 2. Main Turbine Hall, Roof Ribs & Side Intake Louvers ----
    const hallCenterY = L.deckTopY + L.hallH * 0.5 - 0.01 * S;
    const turbineHall = markNamedPart(makeMesh(
        'plant_turbine_hall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.045 * S, 2, 2.5)),
        matHall
    ));
    turbineHall.position.set(L.hallX, hallCenterY, L.hallZ);
    animGroup.add(turbineHall);

    const roofCap = markNamedPart(makeMesh(
        'plant_hall_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hallW + 0.08 * S, 0.09 * S, L.hallD + 0.08 * S, 0.025 * S, 2, 2.5)),
        matIron
    ));
    roofCap.position.set(L.hallX, L.deckTopY + L.hallH + 0.03 * S, L.hallZ);
    animGroup.add(roofCap);

    const roofRibGeo = makeRoundedBox(L.hallW * 0.86, 0.07 * S, 0.09 * S, 0.016 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`plant_roof_rib_${i + 1}`, roofRibGeo, matMetal);
        rib.position.set(L.hallX, L.deckTopY + L.hallH + 0.095 * S, L.hallZ + (i - 1) * 0.34 * S);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    for (const sx of [-1, 1]) {
        const louverGeo = makeRecessedPanel(0.08 * S, 0.42 * S, 0.72 * S, 0.042 * S, 0.038 * S, 0.01 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const louver = makeMesh(`plant_side_louver_${sx > 0 ? 'l' : 'r'}`, louverGeo, matIron);
        louver.position.set(L.hallX + sx * (L.hallW * 0.5 + 0.014 * S), hallCenterY + 0.04 * S, L.hallZ);
        animGroup.add(louver);
        louverGeo.dispose();
    }

    const finGeo = makeRoundedBox(1.16 * S, 0.042 * S, 0.085 * S, 0.01 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`plant_rear_radiator_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(L.hallX, L.deckTopY + 0.16 * S + f * 0.14 * S, L.hallZ - L.hallD * 0.5 - 0.03 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // ---- 3. Horizontal Steam Turbine Barrel & Spinning Rotor ----
    const barrelPts = [
        [0, -0.36 * S],
        [L.rBarrel * 0.94, -0.36 * S],
        [L.rBarrel * 1.06, -0.30 * S],
        [L.rBarrel * 1.06, -0.22 * S],
        [L.rBarrel * 0.98, -0.18 * S],
        [L.rBarrel * 1.05, -0.06 * S],
        [L.rBarrel * 1.05, 0.06 * S],
        [L.rBarrel * 0.96, 0.12 * S],
        [L.rBarrel * 1.02, 0.24 * S],
        [L.rBarrel * 1.02, 0.34 * S],
        [L.rBarrel * 0.92, 0.34 * S],
        [L.rBarrel * 0.88, 0.24 * S],
        [0, 0.22 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelPts, 24);
    barrelGeo.rotateX(Math.PI * 0.5);
    const turbineBarrel = markNamedPart(makeMesh('plant_turbine_barrel', barrelGeo, matIron));
    turbineBarrel.position.set(L.turbineX, L.axleY, L.barrelZ);
    animGroup.add(turbineBarrel);
    barrelGeo.dispose();

    const shroudRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.96, 0.038 * S, 10, 24);
    const intakeShroud = markNamedPart(makeMesh('plant_intake_shroud', shroudRingGeo, matMetal));
    intakeShroud.position.set(L.turbineX, L.axleY, L.rotorZ + 0.01 * S);
    animGroup.add(intakeShroud);
    shroudRingGeo.dispose();

    const cradleGeo = makeRoundedBox(L.rBarrel * 1.65, L.axleY - L.deckTopY - L.rBarrel * 0.62, 0.14 * S, 0.02 * S, 2, 2.5);
    for (const [idx, zOff] of [-0.18 * S, 0.18 * S].entries()) {
        const cradle = makeMesh(`plant_barrel_cradle_${idx + 1}`, cradleGeo, matIron);
        cradle.position.set(L.turbineX, L.deckTopY + (L.axleY - L.deckTopY - L.rBarrel * 0.62) * 0.5 - 0.01 * S, L.barrelZ + zOff);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.turbineX, L.axleY, L.rotorZ], {
        role: 'turbine_rotor',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coneGeo = makeLatheProfile([
        [0, -0.08 * S],
        [0.105 * S, -0.08 * S],
        [0.105 * S, 0.02 * S],
        [0.082 * S, 0.09 * S],
        [0.032 * S, 0.14 * S],
        [0, 0.155 * S]
    ], 16);
    coneGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('plant_rotor_nose_cone', coneGeo, matRotorZ)));
    coneGeo.dispose();

    const hubRingGeo = makeLatheProfile([
        [0, -0.065 * S],
        [0.13 * S, -0.065 * S],
        [0.13 * S, 0.045 * S],
        [0, 0.045 * S]
    ], 16);
    hubRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('plant_rotor_hub_collar', hubRingGeo, matMetal));
    hubRingGeo.dispose();

    const bladeLen = L.rRotor - 0.085 * S;
    const bladeGeo = makeRoundedBox(0.056 * S, bladeLen, 0.022 * S, 0.008 * S, 1, 2.3);
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`plant_rotor_blade_${b + 1}`, bladeGeo, matRotorZ);
        blade.position.set(0, 0.095 * S + bladeLen * 0.45, 0);
        blade.rotation.y = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // ---- 4. Front Control Bay, Glass Window & Canvas Telemetry Decals ----
    const ctrlBay = markNamedPart(makeMesh(
        'plant_control_bay',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.032 * S, 2, 2.5)),
        matHall
    ));
    ctrlBay.position.set(L.ctrlX, L.deckTopY + L.ctrlH * 0.5 - 0.01 * S, L.ctrlZ);
    animGroup.add(ctrlBay);

    const ctrlRoof = makeMesh(
        'plant_control_roof',
        makeRoundedBox(L.ctrlW + 0.06 * S, 0.065 * S, L.ctrlD + 0.06 * S, 0.018 * S, 1, 2.5),
        matIron
    );
    ctrlRoof.position.set(L.ctrlX, L.deckTopY + L.ctrlH + 0.018 * S, L.ctrlZ);
    animGroup.add(ctrlRoof);

    const ctrlWindowFrame = makeMesh(
        'plant_control_window_frame',
        makeRecessedPanel(L.ctrlW * 0.78, 0.22 * S, 0.06 * S, 0.028 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' }),
        matIron
    );
    ctrlWindowFrame.position.set(L.ctrlX, L.deckTopY + L.ctrlH * 0.72, L.ctrlZ + L.ctrlD * 0.5 + 0.006 * S);
    animGroup.add(ctrlWindowFrame);

    const ctrlWindowGlass = makeMesh(
        'plant_control_window_glass',
        makeRoundedBox(L.ctrlW * 0.68, 0.155 * S, 0.02 * S, 0.006 * S, 1, 2.2),
        matGlass,
        false
    );
    ctrlWindowGlass.position.set(L.ctrlX, L.deckTopY + L.ctrlH * 0.72, L.ctrlZ + L.ctrlD * 0.5 + 0.018 * S);
    animGroup.add(ctrlWindowGlass);

    const matTelemetry = makeCanvasDecal('mat_plant_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#384658';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E5A024';
        ctx2d.fillRect(18, 18, w - 36, 42);
        ctx2d.fillStyle = '#141922';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TURBINE UNIT 01', w * 0.5, 48, w - 56);
        const bars = [0.76, 0.88, 0.64, 0.92, 0.72];
        bars.forEach((v, idx) => {
            const bx = 34 + idx * 90;
            ctx2d.fillStyle = '#253040';
            ctx2d.fillRect(bx, 82, 62, 118);
            ctx2d.fillStyle = idx === 3 ? '#E5A024' : glowHex;
            const bh = Math.round(112 * v);
            ctx2d.fillRect(bx + 4, 196 - bh, 54, bh);
        });
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('OUTPUT 420 MW', 32, 232, w - 64);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('plant_status_panel', ctrlBay, matTelemetry, [0.44 * S, 0.21 * S], {
        face: '+z', offsetUV: [0, -0.11 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const matGauge = makeCanvasDecal('mat_plant_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E5A024';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.35, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('plant_pressure_gauge', turbineHall, matGauge, [0.22 * S, 0.22 * S], {
        face: '+z', shape: 'circle', offsetUV: [0.46 * S, 0.24 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(0.118 * S, 0.015 * S, 8, 20);
    const gaugeRim = makeMesh('plant_gauge_rim', gaugeRimGeo, matMetal);
    gaugeRim.position.set(L.hallX + 0.46 * S, hallCenterY + 0.24 * S, L.hallZ + L.hallD * 0.5 + 0.008 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matRearStencil = makeCanvasDecal('mat_plant_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A024';
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillRect(0, h - 34, w, 34);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH PRESSURE STEAM', w * 0.5, h * 0.52, w - 40);
        ctx2d.fillStyle = '#E5A024';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('SECTOR 04 - KEEP CLEAR', w * 0.5, h * 0.74, w - 40);
    }, { width: 512, height: 192, transparent: false });
    mountSurfaceDecal('plant_rear_stencil', turbineHall, matRearStencil, [0.78 * S, 0.28 * S], {
        face: '-z', offsetUV: [0, 0.24 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 5. Twin Exhaust Stacks, Steam Pipes, Flanges & Status Beacon ----
    const stackGeo = makeLatheProfile([
        [0, 0],
        [L.rStack * 1.24, 0],
        [L.rStack * 1.24, 0.08 * S],
        [L.rStack * 1.05, 0.14 * S],
        [L.rStack * 0.92, 0.74 * S],
        [L.rStack * 1.12, 0.78 * S],
        [L.rStack * 1.12, 0.84 * S],
        [L.rStack * 0.84, 0.84 * S],
        [L.rStack * 0.80, 0.72 * S],
        [0, 0.72 * S]
    ], 16);
    const stackTopY = L.deckTopY + L.hallH + 0.05 * S;
    for (const [idx, sx] of [-0.34 * S, 0.34 * S].entries()) {
        const stack = markNamedPart(makeMesh(`plant_exhaust_stack_${idx + 1}`, stackGeo, matIron));
        stack.position.set(L.hallX + sx, stackTopY, L.hallZ - 0.28 * S);
        animGroup.add(stack);

        const collar = makeMesh(`plant_stack_collar_${idx + 1}`, new THREE.TorusGeometry(L.rStack * 1.06, 0.022 * S, 8, 16), matHazard);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(L.hallX + sx, stackTopY + 0.62 * S, L.hallZ - 0.28 * S);
        animGroup.add(collar);
    }
    stackGeo.dispose();

    const beaconBase = makeMesh(
        'plant_beacon_base',
        makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.045 * S], [0.06 * S, 0.075 * S], [0, 0.075 * S]], 12),
        matIron
    );
    beaconBase.position.set(L.ctrlX + 0.18 * S, L.deckTopY + L.ctrlH + 0.045 * S, L.ctrlZ);
    const beaconDome = markNamedPart(makeMesh('plant_status_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlow, false));
    beaconDome.position.set(L.ctrlX + 0.18 * S, L.deckTopY + L.ctrlH + 0.135 * S, L.ctrlZ);
    animGroup.add(beaconBase, beaconDome);

    const steamPipeA = makeMesh(
        'plant_steam_manifold_a',
        makeTaperedTube([
            [L.turbineX, L.axleY + L.rBarrel * 0.75, L.barrelZ - 0.10 * S],
            [L.turbineX, L.axleY + L.rBarrel * 0.75 + 0.22 * S, L.barrelZ - 0.10 * S],
            [L.turbineX, L.axleY + L.rBarrel * 0.75 + 0.22 * S, L.hallZ + L.hallD * 0.32]
        ], L.rPipe, 14, 10),
        matMetal
    );
    const steamPipeB = makeMesh(
        'plant_steam_manifold_b',
        makeTaperedTube([
            [L.hallX - L.hallW * 0.46, L.axleY, L.hallZ + 0.16 * S],
            [L.hallX - L.hallW * 0.62, L.axleY, L.hallZ + 0.16 * S]
        ], L.rPipe * 1.15, 8, 10),
        matMetal
    );
    animGroup.add(steamPipeA, steamPipeB);

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.042 * S],
        [0.10 * S, 0.042 * S],
        [0.10 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 14);
    const portL = markNamedPart(makeMesh('plant_pipe_flange_a', flangeGeo, matMetal));
    portL.rotation.z = Math.PI * 0.5;
    portL.position.set(L.hallX - L.hallW * 0.5 - 0.14 * S, L.axleY, L.hallZ + 0.16 * S);
    const portR = markNamedPart(makeMesh('plant_pipe_flange_b', flangeGeo, matMetal));
    portR.rotation.z = -Math.PI * 0.5;
    portR.position.set(L.hallX + L.hallW * 0.5 + 0.14 * S, L.axleY, L.hallZ - 0.16 * S);
    animGroup.add(portL, portR);
    flangeGeo.dispose();

    // ---- 6. Optional Hyperbolic Cooling Tower + Spinning Fan ----
    let towerMesh = null;
    if (L.hasCoolingTower) {
        const towerBaseY = L.deckTopY + 0.14 * S;
        const shellH = L.towerH - 0.14 * S;
        const towerPts = [
            [0, 0],
            [L.rTowerBase * 0.88, 0],
            [L.rTowerBase, 0.06 * S],
            [L.rTowerBase * 0.90, shellH * 0.24],
            [L.rTowerThroat * 1.06, shellH * 0.54],
            [L.rTowerThroat, shellH * 0.72],
            [L.rTowerTop, shellH],
            [L.rTowerTop - 0.048 * S, shellH],
            [L.rTowerThroat - 0.045 * S, shellH * 0.72],
            [L.rTowerThroat * 0.88, shellH * 0.52],
            [0, shellH * 0.50]
        ];
        const towerGeo = makeLatheProfile(towerPts, 24);
        towerMesh = markNamedPart(makeMesh('plant_cooling_tower', towerGeo, matConcrete));
        towerMesh.position.set(L.towerX, towerBaseY, L.towerZ);
        animGroup.add(towerMesh);
        towerGeo.dispose();

        const towerRim = makeMesh('plant_tower_top_rim', new THREE.TorusGeometry(L.rTowerTop - 0.02 * S, 0.026 * S, 8, 24), matHazard);
        towerRim.rotation.x = Math.PI * 0.5;
        towerRim.position.set(L.towerX, towerBaseY + shellH, L.towerZ);
        animGroup.add(towerRim);

        const basinRing = makeMesh(
            'plant_tower_basin_ring',
            makeLatheProfile([[0, 0], [L.rTowerBase * 1.04, 0], [L.rTowerBase * 1.04, 0.08 * S], [0, 0.08 * S]], 20),
            matIron
        );
        basinRing.position.set(L.towerX, L.deckTopY - 0.01 * S, L.towerZ);
        animGroup.add(basinRing);

        for (let s = 0; s < 6; s++) {
            const a0 = (s / 6) * Math.PI * 2;
            const a1 = a0 + 0.32;
            const pBot = [L.towerX + Math.cos(a0) * L.rTowerBase * 0.92, L.deckTopY + 0.04 * S, L.towerZ + Math.sin(a0) * L.rTowerBase * 0.92];
            const pTop = [L.towerX + Math.cos(a1) * L.rTowerBase * 0.94, towerBaseY + 0.06 * S, L.towerZ + Math.sin(a1) * L.rTowerBase * 0.94];
            makeStrutBetween(`plant_tower_strut_${s + 1}`, pBot, pTop, 0.026 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        }

        const condenserPipe = makeMesh(
            'plant_condenser_pipe',
            makeTaperedTube([
                [L.hallX - L.hallW * 0.45, L.deckTopY + 0.24 * S, L.hallZ - 0.18 * S],
                [L.towerX + L.rTowerBase * 0.65, L.deckTopY + 0.24 * S, L.towerZ + 0.12 * S],
                [L.towerX + L.rTowerBase * 0.40, L.deckTopY + 0.34 * S, L.towerZ + 0.06 * S]
            ], L.rPipe * 1.1, 12, 10),
            matMetal
        );
        animGroup.add(condenserPipe);

        const fanPivot = markNamedPart(mountPivotAtLocal('cooling_fan_pivot', animGroup, [L.towerX, L.fanY, L.towerZ], {
            role: 'cooling_fan',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const fanHub = makeMesh(
            'plant_fan_hub',
            makeLatheProfile([[0, -0.04 * S], [0.065 * S, -0.04 * S], [0.065 * S, 0.04 * S], [0, 0.055 * S]], 12),
            matIron
        );
        fanPivot.add(fanHub);
        const fanBladeGeo = makeRoundedBox(L.rFan, 0.018 * S, 0.062 * S, 0.006 * S, 1, 2.3);
        for (let fb = 0; fb < 5; fb++) {
            const ang = (fb / 5) * Math.PI * 2;
            const holder = new THREE.Group();
            holder.rotation.y = ang;
            const fBlade = makeMesh(`plant_fan_blade_${fb + 1}`, fanBladeGeo, matFanY);
            fBlade.position.set(0.055 * S + L.rFan * 0.44, 0, 0);
            fBlade.rotation.x = 0.32;
            holder.add(fBlade);
            fanPivot.add(holder);
        }
        fanBladeGeo.dispose();
    }

    // ---- 7. Optional High-Voltage Transformer Yard ----
    let xfmrBody = null;
    if (L.hasTransformerYard) {
        xfmrBody = markNamedPart(makeMesh(
            'plant_transformer_core',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.46 * S, 0.62 * S, 0.03 * S, 2, 2.5)),
            matIron
        ));
        xfmrBody.position.set(L.xfmrX, L.deckTopY + 0.22 * S, L.xfmrZ);
        animGroup.add(xfmrBody);

        const bushGeo = makeLatheProfile([
            [0, 0],
            [0.042 * S, 0],
            [0.042 * S, 0.04 * S],
            [0.028 * S, 0.06 * S],
            [0.044 * S, 0.09 * S],
            [0.026 * S, 0.12 * S],
            [0.042 * S, 0.15 * S],
            [0.024 * S, 0.19 * S],
            [0.036 * S, 0.23 * S],
            [0, 0.245 * S]
        ], 12);
        for (let i = 0; i < 3; i++) {
            const bz = L.xfmrZ + (i - 1) * 0.18 * S;
            const bushing = makeMesh(`plant_hv_bushing_${i + 1}`, bushGeo, matHazard);
            bushing.position.set(L.xfmrX, L.deckTopY + 0.44 * S, bz);
            animGroup.add(bushing);

            makeStrutBetween(
                `plant_busbar_lead_${i + 1}`,
                [L.xfmrX, L.deckTopY + 0.66 * S, bz],
                [L.hallX + L.hallW * 0.48, L.deckTopY + 0.72 * S, bz],
                0.014 * S,
                matMetal,
                { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
            );
        }
        bushGeo.dispose();

        const xfmrGlow = makeMesh('plant_transformer_indicator', makeRoundedBox(0.05 * S, 0.14 * S, 0.05 * S, 0.01 * S, 1, 2.3), matGlow, false);
        xfmrGlow.position.set(L.xfmrX, L.deckTopY + 0.34 * S, L.xfmrZ + 0.315 * S);
        animGroup.add(xfmrGlow);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [L.hallX - L.hallW * 0.5 - 0.18 * S, L.axleY, L.hallZ + 0.16 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.hallX + L.hallW * 0.5 + 0.18 * S, L.axleY, L.hallZ - 0.16 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust_1', animGroup, [L.hallX - 0.34 * S, stackTopY + 0.84 * S, L.hallZ - 0.28 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseSlab, turbineHall, turbineBarrel, ctrlBay], { name: 'col_plant_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (towerMesh) {
        addAutoCollider(towerMesh, { name: 'col_cooling_tower', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    }
    if (xfmrBody) {
        addAutoCollider(xfmrBody, { name: 'col_transformer_yard', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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
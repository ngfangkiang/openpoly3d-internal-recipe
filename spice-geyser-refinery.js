// Asset: spice_geyser_refinery | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'spice_geyser_refinery',
    name: 'Spice Geyser Refinery',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['spice', 'geyser', 'refinery', 'extractor', 'machinery', 'scifi', 'industrial', 'desert'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dune_ochre', options: ['dune_ochre', 'imperial_steel', 'volcanic_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        siloTier: { type: 'select', group: 'structure', default: 'dual', options: ['single', 'dual'] },
        hasTelemetryMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dune Ochre Dual Refinery', values: { colorway: 'dune_ochre', accentColor: '', bladeCount: 6, siloTier: 'dual', hasTelemetryMast: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Tap', values: { colorway: 'imperial_steel', accentColor: '', bladeCount: 4, siloTier: 'single', hasTelemetryMast: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Blade Complex', values: { colorway: 'volcanic_obsidian', accentColor: '', bladeCount: 8, siloTier: 'dual', hasTelemetryMast: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Extraction', values: { colorway: 'dune_ochre', accentColor: '#00E5FF', bladeCount: 6, siloTier: 'dual', hasTelemetryMast: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Imperial Single-Silo Rig', values: { colorway: 'imperial_steel', accentColor: '#FF9E2C', bladeCount: 8, siloTier: 'single', hasTelemetryMast: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['spice_harvester_crawler', 'desert_vapor_condenser', 'modular_spice_pipeline', 'exoplanet_comms_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dune_ochre', 'imperial_steel', 'volcanic_obsidian'], 'dune_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const siloTier = pick(options.siloTier, ['single', 'dual'], 'dual');
    const hasTelemetryMast = options.hasTelemetryMast !== undefined ? Boolean(options.hasTelemetryMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, siloTier, hasTelemetryMast, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        dune_ochre: { hull: '#C68B49', iron: '#3A4048', rotor: '#D4A24C', gear: '#B8C4D0', rock: '#6B5644', glow: '#FF9E2C' },
        imperial_steel: { hull: '#58677A', iron: '#2B313B', rotor: '#DCE4EC', gear: '#D4A24C', rock: '#5A5E66', glow: '#00E5FF' },
        volcanic_obsidian: { hull: '#3C3F4A', iron: '#22262E', rotor: '#C87842', gear: '#9AA8B8', rock: '#3B3230', glow: '#FF5E2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.dune_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeCount,
        isDualSilo: siloTier === 'dual',
        hasTelemetryMast,
        plinthW: 1.92 * S,
        plinthH: 0.22 * S,
        plinthD: 1.56 * S,
        deckY: 0.56 * S,
        deckW: 1.12 * S,
        deckH: 0.44 * S,
        deckD: 0.96 * S,
        coreZ: -0.06 * S,
        rDrum: 0.34 * S,
        drumBaseY: 0.78 * S,
        drumTopY: 1.38 * S,
        rotorY: 1.50 * S,
        rRotor: 0.40 * S,
        rGear: 0.20 * S,
        gearY: 0.80 * S,
        gearZ: 0.48 * S,
        rSilo: 0.23 * S,
        siloBaseY: 0.22 * S,
        siloH: 1.06 * S,
        siloLeftX: -0.68 * S,
        siloRightX: 0.68 * S,
        rGeyser: 0.34 * S,
        rGaugeCap: 0.115 * S,
        portY: 0.68 * S
    });

    const matRock = makeMat('mat_ref_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_ref_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_ref_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_ref_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matRotor = makeMat('mat_ref_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matGear = makeMat('mat_ref_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_ref_glass', 'glass_clear', {
        color: '#B8E6F8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false
    });
    const matSpice = makeMat('mat_ref_spice', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dune_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ref_hull) matByName.mat_ref_hull.color.set(p.hull);
        if (matByName.mat_ref_iron) matByName.mat_ref_iron.color.set(p.iron);
        if (matByName.mat_ref_rotor) matByName.mat_ref_rotor.color.set(p.rotor);
        if (matByName.mat_ref_gear) matByName.mat_ref_gear.color.set(p.gear);
        if (matByName.mat_ref_rock) matByName.mat_ref_rock.color.set(p.rock);
        if (matByName.mat_ref_spice) {
            matByName.mat_ref_spice.color.set(g);
            setDayEmissive(matByName.mat_ref_spice, g, 0.34);
            setNightEmissive(matByName.mat_ref_spice, g, 1.50);
        }
    });

    // 1. Grounded Basalt Plinth & Spice Geyser Crater
    const plinth = markNamedPart(makeMesh(
        'ref_basalt_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, 2.45)),
        matRock
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronPad = makeMesh(
        'ref_steel_apron',
        makeRoundedBox(L.plinthW - 0.16 * S, 0.045 * S, L.plinthD - 0.16 * S, 0.015 * S, 2, 2.55),
        matIron
    );
    apronPad.position.set(0, L.plinthH + 0.016 * S, 0);
    animGroup.add(apronPad);

    const craterGeo = makeLatheProfile([
        [0, 0],
        [L.rGeyser * 1.18, 0],
        [L.rGeyser * 1.06, 0.08 * S],
        [L.rGeyser * 0.88, 0.16 * S],
        [L.rGeyser * 0.62, 0.15 * S],
        [L.rGeyser * 0.56, 0.06 * S],
        [0, 0.06 * S]
    ], 16);
    const geyserCrater = markNamedPart(makeMesh('ref_geyser_crater', craterGeo, matRock));
    geyserCrater.position.set(0, L.plinthH - 0.01 * S, L.coreZ);
    animGroup.add(geyserCrater);
    craterGeo.dispose();

    const geyserCoreGeo = makeSmoothBlob(L.rGeyser * 0.52, { wSeg: 14, hSeg: 10, amp: 0.12, freq: 3.1, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 17 });
    const geyserCore = markNamedPart(makeMesh('ref_spice_geyser_core', geyserCoreGeo, matSpice, false));
    geyserCore.position.set(0, L.plinthH + 0.12 * S, L.coreZ);
    animGroup.add(geyserCore);
    geyserCoreGeo.dispose();

    const ventRingGeo = makeLatheProfile([
        [L.rGeyser * 0.64, 0],
        [L.rGeyser * 0.84, 0],
        [L.rGeyser * 0.84, 0.06 * S],
        [L.rGeyser * 0.64, 0.06 * S]
    ], 16);
    const ventRing = makeMesh('ref_thermal_collar', ventRingGeo, matIron);
    ventRing.position.set(0, L.plinthH + 0.13 * S, L.coreZ);
    animGroup.add(ventRing);
    ventRingGeo.dispose();

    const boltGeo = makeRoundedBox(0.06 * S, 0.036 * S, 0.06 * S, 0.010 * S, 1, 2.5);
    const anchorGeo = makeRoundedBox(0.18 * S, 0.08 * S, 0.18 * S, 0.018 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ax = sx * (L.plinthW * 0.39);
            const az = sz * (L.plinthD * 0.36);
            const anchor = makeMesh(`ref_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matIron);
            anchor.position.set(ax, L.plinthH + 0.055 * S, az);
            animGroup.add(anchor);

            const bolt = makeMesh(`ref_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matRotor);
            bolt.position.set(ax, L.plinthH + 0.105 * S, az);
            animGroup.add(bolt);

            makeStrutBetween(
                `ref_support_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [ax * 0.94, L.plinthH + 0.06 * S, az * 0.94],
                [sx * (L.deckW * 0.42), L.deckY + 0.06 * S, L.coreZ + sz * (L.deckD * 0.36)],
                [0.062 * S, 0.052 * S],
                matIron,
                { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
            );
        }
    }
    boltGeo.dispose();
    anchorGeo.dispose();

    // 2. Elevated Armored Extraction Deck & Separator Drum
    const mainDeck = markNamedPart(makeMesh(
        'ref_main_chamber',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.048 * S, 2, 2.5)),
        matHull
    ));
    mainDeck.position.set(0, L.deckY + L.deckH * 0.5, L.coreZ);
    animGroup.add(mainDeck);

    const intakeFunnelGeo = makeLatheProfile([
        [0, 0],
        [L.rGeyser * 0.72, 0],
        [L.rGeyser * 0.54, 0.12 * S],
        [L.rGeyser * 0.44, 0.28 * S],
        [0, 0.28 * S]
    ], 14);
    const intakeFunnel = makeMesh('ref_geyser_intake_bell', intakeFunnelGeo, matIron);
    intakeFunnel.position.set(0, L.plinthH + 0.30 * S, L.coreZ);
    animGroup.add(intakeFunnel);
    intakeFunnelGeo.dispose();

    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rDrum * 1.12, 0],
        [L.rDrum * 1.12, 0.06 * S],
        [L.rDrum, 0.08 * S],
        [L.rDrum, 0.26 * S],
        [L.rDrum * 1.08, 0.28 * S],
        [L.rDrum * 1.08, 0.34 * S],
        [L.rDrum * 0.94, 0.36 * S],
        [L.rDrum * 0.94, 0.58 * S],
        [L.rDrum * 1.06, 0.60 * S],
        [L.rDrum * 1.06, 0.65 * S],
        [0, 0.65 * S]
    ], 16);
    const separatorDrum = markNamedPart(makeMesh('ref_separator_drum', bakeConvexEdgeHighlight(drumGeo), matHull));
    separatorDrum.position.set(0, L.drumBaseY, L.coreZ);
    animGroup.add(separatorDrum);
    drumGeo.dispose();

    const drumBandGeo = makeLatheProfile([
        [L.rDrum * 0.96, 0],
        [L.rDrum * 1.04, 0],
        [L.rDrum * 1.04, 0.055 * S],
        [L.rDrum * 0.96, 0.055 * S]
    ], 16);
    const drumBand = makeMesh('ref_drum_gasket', drumBandGeo, matRubber);
    drumBand.position.set(0, L.drumBaseY + 0.43 * S, L.coreZ);
    animGroup.add(drumBand);
    drumBandGeo.dispose();

    // Front Recessed Telemetry Bay + Circular Pressure Gauge + Hazard Stencil
    const frontBay = makeMesh(
        'ref_front_bay',
        makeRecessedPanel(0.42 * S, 0.30 * S, 0.075 * S, 0.036 * S, 0.032 * S, 0.010 * S, { upAxis: '+z' }),
        matIron
    );
    frontBay.position.set(-0.24 * S, L.deckY + 0.23 * S, L.coreZ + L.deckD * 0.5 + 0.025 * S);
    animGroup.add(frontBay);

    const gaugeHousingGeo = makeLatheProfile([
        [0, 0],
        [L.rGaugeCap * 1.18, 0],
        [L.rGaugeCap * 1.18, 0.042 * S],
        [L.rGaugeCap, 0.054 * S],
        [0, 0.054 * S]
    ], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('ref_gauge_bezel', gaugeHousingGeo, matRotor));
    gaugeHousing.position.set(-0.24 * S, L.deckY + 0.23 * S, L.coreZ + L.deckD * 0.5 + 0.040 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_ref_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14181F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5E2B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, -Math.PI * 0.2, Math.PI * 0.35);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.74, w * 0.52);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.27);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('ref_pressure_gauge', gaugeHousing, matGauge, [L.rGaugeCap * 1.72, L.rGaugeCap * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matStencil = makeCanvasDecal('mat_ref_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A838';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 + 10, 44);
            ctx2d.lineTo(i * 64 - 22, 44);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2EFE6';
        ctx2d.font = 'bold 48px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SPICE-09', w * 0.5, h * 0.74, w * 0.86);
    }, { width: 512, height: 160, roughness: 0.65, metalness: 0.10 });
    mountSurfaceDecal('ref_front_stencil', plinth, matStencil, [0.52 * S, 0.15 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Rotary Mechanism #1: Y-Axis Centrifugal Spice Extractor Turbine (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.coreZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.10 * S],
        [0.14 * S, -0.10 * S],
        [0.16 * S, -0.02 * S],
        [0.15 * S, 0.10 * S],
        [0.09 * S, 0.19 * S],
        [0, 0.22 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('ref_turbine_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const shroudGeo = makeLatheProfile([
        [L.rRotor * 0.86, -0.036 * S],
        [L.rRotor, -0.036 * S],
        [L.rRotor, 0.036 * S],
        [L.rRotor * 0.86, 0.036 * S]
    ], 18);
    rotorPivot.add(makeMesh('ref_turbine_shroud', shroudGeo, matRotor));
    shroudGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rRotor * 0.74, 0.085 * S, 0.028 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const bladeHold = new THREE.Group();
        bladeHold.rotation.y = ang;
        const blade = makeMesh(`ref_turbine_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(L.rRotor * 0.50, 0, 0);
        blade.rotation.x = 0.38;
        bladeHold.add(blade);
        rotorPivot.add(bladeHold);
    }
    bladeGeo.dispose();

    const rotorCap = makeMesh('ref_turbine_cap_glow', makeLatheProfile([
        [0, 0], [0.06 * S, 0], [0.05 * S, 0.04 * S], [0, 0.05 * S]
    ], 12), matSpice, false);
    rotorCap.position.set(0, 0.20 * S, 0);
    rotorPivot.add(rotorCap);

    // 4. Rotary Mechanism #2: Z-Axis Front Intake Drive Gear (gear_pivot)
    const driveShaft = makeMesh(
        'ref_gear_shaft',
        makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.14 * S], [0, 0.14 * S]], 12),
        matIron
    );
    driveShaft.rotation.x = Math.PI * 0.5;
    driveShaft.position.set(0.24 * S, L.gearY, L.gearZ - 0.12 * S);
    animGroup.add(driveShaft);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.24 * S, L.gearY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
        0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('ref_intake_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearBossGeo = makeLatheProfile([[0, -0.055 * S], [0.072 * S, -0.055 * S], [0.072 * S, 0.055 * S], [0, 0.055 * S]], 12);
    gearBossGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('ref_gear_boss', gearBossGeo, matIron));
    gearBossGeo.dispose();

    // 5. Pressurized Spice Separator Silos (Single or Dual)
    const buildSilo = (sideTag, xPos, heightScale) => {
        const hSilo = L.siloH * heightScale;
        const rS = L.rSilo * (sideTag === 'l' ? 1.0 : 0.90);
        const zPos = L.coreZ - 0.02 * S;

        const baseCollarGeo = makeLatheProfile([
            [0, 0], [rS * 1.18, 0], [rS * 1.18, 0.06 * S], [rS * 1.05, 0.09 * S], [0, 0.09 * S]
        ], 16);
        const baseCollar = makeMesh(`ref_silo_base_${sideTag}`, baseCollarGeo, matRubber);
        baseCollar.position.set(xPos, L.siloBaseY + 0.01 * S, zPos);
        animGroup.add(baseCollar);
        baseCollarGeo.dispose();

        const tankGeo = makeLatheProfile([
            [0, 0],
            [rS, 0],
            [rS, hSilo * 0.78],
            [rS * 0.88, hSilo * 0.90],
            [rS * 0.48, hSilo * 0.98],
            [0, hSilo]
        ], 16);
        const tank = markNamedPart(makeMesh(`ref_spice_silo_${sideTag}`, bakeConvexEdgeHighlight(tankGeo), matHull));
        tank.position.set(xPos, L.siloBaseY + 0.07 * S, zPos);
        animGroup.add(tank);
        tankGeo.dispose();

        const bandGeo = makeLatheProfile([
            [rS * 0.98, 0], [rS * 1.08, 0], [rS * 1.08, 0.055 * S], [rS * 0.98, 0.055 * S]
        ], 16);
        for (const frac of [0.24, 0.62]) {
            const band = makeMesh(`ref_silo_band_${sideTag}_${frac > 0.5 ? 'top' : 'bot'}`, bandGeo, matIron);
            band.position.set(xPos, L.siloBaseY + 0.07 * S + hSilo * frac, zPos);
            animGroup.add(band);
        }
        bandGeo.dispose();

        // Sight-glass tube & glowing inner spice column on front face
        const sgZ = zPos + rS + 0.035 * S;
        const sgH = hSilo * 0.46;
        const sgY = L.siloBaseY + 0.07 * S + hSilo * 0.22;
        const liquidGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, sgH * 0.78], [0, sgH * 0.78]], 10);
        const liquid = makeMesh(`ref_silo_spice_col_${sideTag}`, liquidGeo, matSpice, false);
        liquid.position.set(xPos, sgY + 0.02 * S, sgZ);
        animGroup.add(liquid);
        liquidGeo.dispose();

        const glassGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, sgH], [0, sgH]], 12);
        const glass = makeMesh(`ref_silo_sightglass_${sideTag}`, glassGeo, matGlass, false);
        glass.position.set(xPos, sgY, sgZ);
        animGroup.add(glass);
        glassGeo.dispose();

        const capGeo = makeRoundedBox(0.08 * S, 0.045 * S, 0.11 * S, 0.010 * S, 1, 2.5);
        for (const dy of [0, sgH]) {
            const cap = makeMesh(`ref_sight_bracket_${sideTag}_${dy > 0 ? 'top' : 'bot'}`, capGeo, matIron);
            cap.position.set(xPos, sgY + dy, sgZ - 0.03 * S);
            animGroup.add(cap);
        }
        capGeo.dispose();

        // Overhead arched transfer pipe into central separator drum
        const sgn = xPos < 0 ? -1 : 1;
        const pipeTopY = L.siloBaseY + 0.07 * S + hSilo;
        const archPts = [
            [xPos, pipeTopY - 0.04 * S, zPos],
            [xPos, pipeTopY + 0.11 * S, zPos],
            [sgn * (Math.abs(xPos) * 0.56), pipeTopY + 0.14 * S, L.coreZ],
            [sgn * (L.rDrum * 0.88), L.drumBaseY + 0.36 * S, L.coreZ]
        ];
        const archPipe = makeMesh(
            `ref_transfer_pipe_${sideTag}`,
            makeTaperedTube(archPts, 0.048 * S, 14, 10, { capEnds: true }),
            matIron
        );
        animGroup.add(archPipe);
    };

    buildSilo('l', L.siloLeftX, 1.0);
    if (L.isDualSilo) {
        buildSilo('r', L.siloRightX, 0.88);
    } else {
        // Compact right-side condenser manifold box when single silo is chosen
        const manifold = makeMesh(
            'ref_compact_manifold',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, 0.38 * S, 0.03 * S, 2, 2.5)),
            matIron
        );
        manifold.position.set(0.66 * S, L.plinthH + 0.24 * S, L.coreZ);
        animGroup.add(manifold);
    }

    // 6. Asymmetric Telemetry Mast, Beacon & Manual Valve Wheel
    if (L.hasTelemetryMast) {
        const mastX = -0.80 * S;
        const mastZ = -0.48 * S;
        const mastTopY = 1.72 * S;

        makeStrutBetween(
            'ref_telemetry_mast',
            [mastX, L.plinthH + 0.02 * S, mastZ],
            [mastX, mastTopY, mastZ],
            [0.042 * S, 0.032 * S],
            matIron,
            { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
        );
        makeStrutBetween(
            'ref_mast_brace',
            [mastX, L.plinthH + 0.92 * S, mastZ],
            [L.siloLeftX, L.plinthH + 0.72 * S, L.coreZ - 0.14 * S],
            0.024 * S,
            matIron,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );

        const dishGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0.01 * S], [0.16 * S, 0.055 * S], [0.19 * S, 0.08 * S], [0.17 * S, 0.095 * S], [0, 0.03 * S]
        ], 14);
        const dish = markNamedPart(makeMesh('ref_comms_dish', dishGeo, matHull));
        dish.position.set(mastX + 0.04 * S, mastTopY - 0.16 * S, mastZ + 0.05 * S);
        dish.rotation.set(0.95, 0.45, 0);
        animGroup.add(dish);
        dishGeo.dispose();

        const beaconCollar = makeMesh(
            'ref_beacon_collar',
            makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.045 * S], [0.048 * S, 0.065 * S], [0, 0.065 * S]], 10),
            matIron
        );
        beaconCollar.position.set(mastX, mastTopY - 0.01 * S, mastZ);
        const beaconDome = makeMesh(
            'ref_status_beacon',
            makeLatheProfile([[0, 0], [0.052 * S, 0], [0.056 * S, 0.05 * S], [0.038 * S, 0.095 * S], [0, 0.11 * S]], 12),
            matSpice,
            false
        );
        beaconDome.position.set(mastX, mastTopY + 0.045 * S, mastZ);
        animGroup.add(beaconCollar, beaconDome);

        // Manual pressure valve wheel on front-right manifold
        const valveStem = makeMesh(
            'ref_valve_stem',
            makeLatheProfile([[0, 0], [0.04 * S, 0], [0.04 * S, 0.16 * S], [0, 0.16 * S]], 10),
            matIron
        );
        valveStem.position.set(0.46 * S, L.deckY + L.deckH - 0.02 * S, 0.24 * S);
        animGroup.add(valveStem);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0.46 * S, L.deckY + L.deckH + 0.14 * S, 0.24 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(0.13 * S, 0.020 * S, 8, 16);
        vRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('ref_valve_rim', vRimGeo, matRotor));
        vRimGeo.dispose();
        const vSpokeGeo = makeRoundedBox(0.24 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('ref_valve_spoke_1', vSpokeGeo, matIron);
        const sp2 = makeMesh('ref_valve_spoke_2', vSpokeGeo, matIron);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        vSpokeGeo.dispose();
    }

    // 7. Back-3/4 Detail: Radiator Fins, Exhaust Stacks, Rear Hatch & Pipe Ports
    const finGeo = makeRoundedBox(0.76 * S, 0.028 * S, 0.08 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`ref_rear_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(0, L.deckY + 0.09 * S + f * 0.072 * S, L.coreZ - L.deckD * 0.5 - 0.032 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const stackGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.52 * S], [0.085 * S, 0.56 * S], [0.085 * S, 0.62 * S], [0.055 * S, 0.62 * S], [0.055 * S, 0.52 * S], [0, 0.52 * S]
    ], 12);
    for (const sx of [-0.26, 0.26]) {
        const stack = makeMesh(`ref_exhaust_stack_${sx > 0 ? 'l' : 'r'}`, stackGeo, matIron);
        stack.position.set(sx * S, L.deckY + L.deckH - 0.04 * S, L.coreZ - L.deckD * 0.42);
        stack.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(stack);
    }
    stackGeo.dispose();

    const rearStep = makeMesh(
        'ref_rear_catwalk',
        makeRoundedBox(0.72 * S, 0.045 * S, 0.24 * S, 0.010 * S, 1, 2.5),
        matIron
    );
    rearStep.position.set(0, L.plinthH + 0.14 * S, -L.plinthD * 0.44);
    animGroup.add(rearStep);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.045 * S], [0.115 * S, 0.045 * S], [0.115 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`ref_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.80 * S, L.portY, L.coreZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 8. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.98 * S, L.portY, L.coreZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.98 * S, L.portY, L.coreZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinth, { name: 'col_refinery_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([mainDeck, separatorDrum], { name: 'col_refinery_core', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_refinery_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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
// Asset: steampunk_titan_boiler | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Vertical riveted brass-and-iron titan furnace boiler with rotary gear drive, top valve wheel, and asymmetric chimney/condenser.

export const meta = {
    id: 'steampunk_titan_boiler',
    name: 'Steampunk Titan Boiler',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'furnace_heat'],
    sceneTags: ['steampunk', 'boiler', 'furnace', 'machinery', 'brass', 'industrial', 'steam'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'copper_brass', options: ['copper_brass', 'cast_iron', 'verdigris_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        hasAuxTank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Copper Titan Boiler', values: { colorway: 'copper_brass', accentColor: '', teethCount: 12, hasValveWheel: true, hasAuxTank: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Iron Unit', values: { colorway: 'cast_iron', accentColor: '', teethCount: 8, hasValveWheel: false, hasAuxTank: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Verdigris Rig', values: { colorway: 'verdigris_bronze', accentColor: '', teethCount: 16, hasValveWheel: true, hasAuxTank: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Stoked Furnace', values: { colorway: 'copper_brass', accentColor: '#FF6B1A', teethCount: 12, hasValveWheel: true, hasAuxTank: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Industrial Iron Condenser', values: { colorway: 'cast_iron', accentColor: '#00E5FF', teethCount: 14, hasValveWheel: false, hasAuxTank: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steampunk_pressure_manifold', 'steampunk_clockwork_turbine', 'steampunk_coal_conveyor', 'steampunk_airship_dock_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['copper_brass', 'cast_iron', 'verdigris_bronze'], 'copper_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const hasAuxTank = options.hasAuxTank !== undefined ? Boolean(options.hasAuxTank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasValveWheel, hasAuxTank, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        copper_brass: { drum: '#B5633F', iron: '#363C44', brass: '#D4A24C', base: '#272B33', valve: '#9E322C', glow: '#FF8C24' },
        cast_iron: { drum: '#4A525E', iron: '#2B3038', brass: '#C8A45D', base: '#1E2229', valve: '#B84A27', glow: '#FF9E2C' },
        verdigris_bronze: { drum: '#4E8275', iron: '#353C42', brass: '#CFA052', base: '#252B2E', valve: '#8C3B2B', glow: '#38E0B4' }
    };
    const pal = PALETTES[colorway] || PALETTES.copper_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.18 * S;
    const fireboxH = 0.58 * S;
    const fireboxTopY = baseH + fireboxH - 0.01 * S;
    const drumBotY = fireboxTopY - 0.04 * S;
    const drumH = 1.02 * S;
    const domeH = 0.30 * S;
    const drumTopY = drumBotY + drumH;
    const domeTopY = drumTopY + domeH;

    const L = strictLayout({
        S,
        baseW: 1.56 * S,
        baseH,
        baseD: 1.24 * S,
        fireboxW: 1.12 * S,
        fireboxH,
        fireboxD: 0.94 * S,
        fireboxTopY,
        drumBotY,
        drumH,
        domeH,
        drumTopY,
        domeTopY,
        rDrum: 0.48 * S,
        rSteamDome: 0.20 * S,
        rGear: 0.27 * S,
        rGauge: 0.125 * S,
        rValve: 0.20 * S,
        rAux: 0.175 * S,
        rChimney: 0.125 * S,
        axleY: drumBotY + 0.44 * S,
        portY: baseH + 0.30 * S,
        portZ: 0.16 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_boiler_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matIron = makeMat('mat_boiler_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matCopper = makeMat('mat_boiler_drum', 'primary_surface', {
        color: pal.drum, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_boiler_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_boiler_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_boiler_rotor', 'metal_hardware', {
        color: pal.valve, roughness: 0.32, metalness: 0.48, hdrMetalness: 0.80, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_boiler_glass', 'glass_clear', {
        color: '#9BD6EE', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42,
        depthWrite: false, side: THREE.FrontSide
    });
    const matEmber = makeMat('mat_boiler_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.copper_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boiler_base) matByName.mat_boiler_base.color.set(p.base);
        if (matByName.mat_boiler_iron) matByName.mat_boiler_iron.color.set(p.iron);
        if (matByName.mat_boiler_drum) matByName.mat_boiler_drum.color.set(p.drum);
        if (matByName.mat_boiler_brass) matByName.mat_boiler_brass.color.set(p.brass);
        if (matByName.mat_boiler_gear) matByName.mat_boiler_gear.color.set(p.brass);
        if (matByName.mat_boiler_rotor) matByName.mat_boiler_rotor.color.set(p.valve);
        if (matByName.mat_boiler_ember) {
            matByName.mat_boiler_ember.color.set(g);
            setDayEmissive(matByName.mat_boiler_ember, g, 0.45);
            setNightEmissive(matByName.mat_boiler_ember, g, 1.75);
        }
    });

    // 1. Foundation plinth, corner anchor bolts & iron floor cleats
    const plinth = markNamedPart(makeMesh(
        'boiler_foundation_base',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth),
        matBase
    ));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const boltGeo = makeRoundedBox(0.065 * S, 0.042 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`boiler_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.015 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Lower cast-iron firebox & recessed glowing ember grate
    const firebox = markNamedPart(makeMesh(
        'boiler_firebox_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.fireboxW, L.fireboxH, L.fireboxD, 0.042 * S, 2, L.smooth)),
        matIron
    ));
    firebox.position.set(0, L.baseH + L.fireboxH * 0.5 - 0.01 * S, 0);
    animGroup.add(firebox);

    const fireboxCollar = makeMesh(
        'boiler_firebox_collar',
        makeRoundedBox(L.fireboxW + 0.08 * S, 0.065 * S, L.fireboxD + 0.08 * S, 0.02 * S, 2, 2.5),
        matBrass
    );
    fireboxCollar.position.set(0, L.fireboxTopY - 0.025 * S, 0);
    animGroup.add(fireboxCollar);

    const grateFrame = markNamedPart(makeMesh(
        'boiler_firebox_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.56 * S, 0.34 * S, 0.11 * S, 0.055 * S, 0.048 * S, 0.012 * S, { upAxis: '+z' })),
        matIron
    ));
    grateFrame.position.set(0, L.baseH + 0.25 * S, L.fireboxD * 0.5 + 0.015 * S);
    animGroup.add(grateFrame);

    const emberCore = markNamedPart(makeMesh(
        'boiler_firebox_embers',
        makeRoundedBox(0.43 * S, 0.21 * S, 0.036 * S, 0.008 * S, 1, 2.4),
        matEmber,
        false
    ));
    emberCore.position.set(0, L.baseH + 0.25 * S, L.fireboxD * 0.5 + 0.032 * S);
    animGroup.add(emberCore);

    const barGeo = makeRoundedBox(0.026 * S, 0.23 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (let i = -1; i <= 1; i++) {
        const bar = makeMesh(`boiler_grate_bar_${i + 2}`, barGeo, matIron);
        bar.position.set(i * 0.11 * S, L.baseH + 0.25 * S, L.fireboxD * 0.5 + 0.058 * S);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_boiler_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2218';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2D28B';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TITAN MK-IV', w * 0.5, h * 0.40, w - 40);
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillText('MAX 420 PSI', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 128, roughness: 0.26, metalness: 0.52 });
    mountSurfaceDecal('boiler_nameplate_decal', firebox, matPlaque, [0.42 * S, 0.11 * S], {
        face: '+z', offsetUV: [0, 0.195 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Main vertical riveted pressure drum & hemispherical dome
    const drumPts = [
        [0, 0],
        [L.rDrum * 0.96, 0],
        [L.rDrum, 0.04 * S],
        [L.rDrum, L.drumH],
        [L.rDrum * 0.95, L.drumH + L.domeH * 0.34],
        [L.rDrum * 0.78, L.drumH + L.domeH * 0.68],
        [L.rDrum * 0.48, L.drumH + L.domeH * 0.90],
        [L.rDrum * 0.20, L.drumH + L.domeH * 0.98],
        [0, L.drumH + L.domeH]
    ];
    const pressureDrum = markNamedPart(makeMesh(
        'boiler_pressure_drum',
        bakeConvexEdgeHighlight(makeLatheProfile(drumPts, 24)),
        matCopper
    ));
    pressureDrum.position.set(0, L.drumBotY, 0);
    animGroup.add(pressureDrum);

    const bandGeo = makeLatheProfile([
        [L.rDrum - 0.012 * S, -0.042 * S],
        [L.rDrum + 0.026 * S, -0.036 * S],
        [L.rDrum + 0.028 * S, 0.036 * S],
        [L.rDrum - 0.012 * S, 0.042 * S]
    ], 24);
    const rivetGeo = new THREE.SphereGeometry(0.018 * S, 6, 5);
    const bandOffsets = [0.16 * S, 0.52 * S, 0.88 * S];
    for (let b = 0; b < bandOffsets.length; b++) {
        const yBand = L.drumBotY + bandOffsets[b];
        const band = makeMesh(`boiler_band_${b + 1}`, bandGeo, b === 1 ? matBrass : matIron);
        band.position.set(0, yBand, 0);
        animGroup.add(band);
        for (let r = 0; r < 6; r++) {
            const ang = (r / 6) * Math.PI * 2 + Math.PI / 6;
            const rv = makeMesh(`boiler_rivet_${b + 1}_${r + 1}`, rivetGeo, matBrass);
            rv.position.set(Math.sin(ang) * (L.rDrum + 0.026 * S), yBand, Math.cos(ang) * (L.rDrum + 0.026 * S));
            animGroup.add(rv);
        }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    // 4. Top steam collector dome & brass pressure whistle
    const steamDome = markNamedPart(makeMesh(
        'boiler_steam_dome',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSteamDome * 1.12, 0],
            [L.rSteamDome * 1.12, 0.045 * S],
            [L.rSteamDome, 0.055 * S],
            [L.rSteamDome, 0.21 * S],
            [L.rSteamDome * 0.72, 0.27 * S],
            [0, 0.29 * S]
        ], 18)),
        matBrass
    ));
    steamDome.position.set(0, L.domeTopY - 0.045 * S, 0);
    animGroup.add(steamDome);

    const whistle = makeMesh(
        'boiler_steam_whistle',
        makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.036 * S, 0.08 * S], [0.055 * S, 0.10 * S],
            [0.055 * S, 0.24 * S], [0.040 * S, 0.28 * S], [0, 0.29 * S]
        ], 12),
        matBrass
    );
    whistle.position.set(0.25 * S, L.drumTopY + 0.16 * S, -0.14 * S);
    animGroup.add(whistle);

    // 5. Primary rotary drive gear (Z-axis spin, radial_z AO)
    const gearBoss = makeMesh(
        'boiler_gear_boss',
        makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.18 * S], [0.075 * S, 0.22 * S], [0, 0.22 * S]
        ], 14),
        matIron
    );
    gearBoss.rotation.x = Math.PI * 0.5;
    gearBoss.position.set(0.23 * S, L.axleY, L.rDrum - 0.04 * S);
    animGroup.add(gearBoss);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.23 * S, L.axleY, L.rDrum + 0.16 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rGear, L.rGear * 0.78, 0.46),
        0.095 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('boiler_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.075 * S], [0.095 * S, -0.075 * S], [0.095 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('boiler_gear_hub', hubGeo, matIron));
    hubGeo.dispose();

    // 6. Optional top rotary steam valve wheel (Y-axis spin, radial_y AO)
    if (hasValveWheel) {
        const stem = makeMesh(
            'boiler_valve_stem',
            makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.16 * S], [0, 0.16 * S]], 10),
            matIron
        );
        stem.position.set(0, L.domeTopY + 0.20 * S, 0);
        animGroup.add(stem);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.domeTopY + 0.35 * S, 0], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.026 * S, 8, 18);
        rimGeo.rotateX(Math.PI * 0.5);
        rotorPivot.add(markNamedPart(makeMesh('boiler_valve_rim', rimGeo, matRotor)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('boiler_valve_spoke_1', spokeGeo, matBrass);
        const sp2 = makeMesh('boiler_valve_spoke_2', spokeGeo, matBrass);
        sp2.rotation.y = Math.PI * 0.5;
        const cap = makeMesh('boiler_valve_cap', new THREE.SphereGeometry(0.042 * S, 10, 8), matBrass);
        rotorPivot.add(sp1, sp2, cap);
        spokeGeo.dispose();
    }

    // 7. Front-left brass circular pressure gauge & glass sight tube
    const gaugeNeck = makeMesh(
        'boiler_gauge_neck',
        makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.14 * S], [0, 0.14 * S]], 10),
        matBrass
    );
    gaugeNeck.rotation.x = Math.PI * 0.5;
    gaugeNeck.position.set(-0.27 * S, L.drumBotY + 0.72 * S, L.rDrum - 0.05 * S);
    animGroup.add(gaugeNeck);

    const gaugeHousingGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rGauge, -0.045 * S], [L.rGauge, 0.045 * S], [0, 0.045 * S]
    ], 18);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('boiler_gauge_housing', gaugeHousingGeo, matBrass));
    gaugeHousing.position.set(-0.27 * S, L.drumBotY + 0.72 * S, L.rDrum + 0.095 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_boiler_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B2218';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.25); ctx2d.stroke();
        ctx2d.fillStyle = '#2B2218';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.74, w * 0.5);
        ctx2d.strokeStyle = '#1E2229';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('boiler_pressure_gauge', gaugeHousing, matGauge, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const sightTopY = L.drumBotY + 0.50 * S;
    const sightBotY = L.drumBotY + 0.16 * S;
    const sightX = -0.32 * S;
    const sightZ = L.rDrum + 0.055 * S;
    const sightGlass = makeMesh(
        'boiler_sight_glass',
        makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, sightTopY - sightBotY], [0, sightTopY - sightBotY]], 12),
        matGlass,
        false
    );
    sightGlass.position.set(sightX, sightBotY, sightZ);
    const sightFluid = makeMesh(
        'boiler_sight_fluid',
        makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, (sightTopY - sightBotY) * 0.68], [0, (sightTopY - sightBotY) * 0.68]], 10),
        matEmber,
        false
    );
    sightFluid.position.set(sightX, sightBotY + 0.02 * S, sightZ);
    animGroup.add(sightGlass, sightFluid);
    makeStrutBetween('boiler_sight_cap_top', [sightX * 0.75, sightTopY, L.rDrum - 0.06 * S], [sightX, sightTopY, sightZ], 0.038 * S, matBrass, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('boiler_sight_cap_bot', [sightX * 0.75, sightBotY, L.rDrum - 0.06 * S], [sightX, sightBotY, sightZ], 0.038 * S, matBrass, { embed: 0.02 * S, parent: animGroup });

    // 8. Asymmetric tall smokestack chimney (-X rear-left)
    const chimX = -0.58 * S;
    const chimZ = -0.26 * S;
    const chimBaseY = L.drumTopY - 0.22 * S;
    const chimH = 1.04 * S;
    const chimney = markNamedPart(makeMesh(
        'boiler_chimney_stack',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rChimney * 1.15, 0],
            [L.rChimney, 0.08 * S],
            [L.rChimney * 0.90, chimH * 0.78],
            [L.rChimney * 1.32, chimH * 0.92],
            [L.rChimney * 1.24, chimH],
            [0, chimH]
        ], 16)),
        matIron
    ));
    chimney.position.set(chimX, chimBaseY, chimZ);
    animGroup.add(chimney);

    const chimBand = makeMesh(
        'boiler_chimney_band',
        makeLatheProfile([[L.rChimney * 0.88, 0], [L.rChimney * 1.14, 0], [L.rChimney * 1.14, 0.075 * S], [L.rChimney * 0.88, 0.075 * S]], 16),
        matBrass
    );
    chimBand.position.set(chimX, chimBaseY + chimH * 0.62, chimZ);
    animGroup.add(chimBand);

    const flueGeo = makeTaperedTube([
        [-0.30 * S, L.drumTopY - 0.14 * S, -0.18 * S],
        [-0.50 * S, L.drumTopY - 0.14 * S, -0.24 * S],
        [chimX, chimBaseY + 0.10 * S, chimZ]
    ], [0.115 * S, 0.11 * S, 0.11 * S], 10, 12);
    animGroup.add(makeMesh('boiler_flue_elbow', flueGeo, matIron));
    flueGeo.dispose();

    makeStrutBetween(
        'boiler_chimney_brace',
        [-L.fireboxW * 0.44, L.fireboxTopY - 0.06 * S, chimZ],
        [chimX, chimBaseY + 0.08 * S, chimZ],
        0.036 * S, matIron, { embed: 0.025 * S, parent: animGroup }
    );

    // 9. Optional asymmetric side auxiliary condenser tank (+X rear-right)
    if (hasAuxTank) {
        const auxX = 0.68 * S;
        const auxZ = -0.18 * S;
        const auxBaseH = 0.14 * S;
        const auxPed = makeMesh('boiler_aux_pedestal', makeRoundedBox(0.28 * S, auxBaseH, 0.28 * S, 0.02 * S, 1, 2.4), matIron);
        auxPed.position.set(auxX, L.baseH + auxBaseH * 0.5 - 0.01 * S, auxZ);
        animGroup.add(auxPed);

        const auxTank = markNamedPart(makeMesh(
            'boiler_aux_condenser',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0],
                [L.rAux * 0.88, 0.02 * S],
                [L.rAux, 0.08 * S],
                [L.rAux, 0.78 * S],
                [L.rAux * 0.85, 0.88 * S],
                [L.rAux * 0.45, 0.94 * S],
                [0, 0.96 * S]
            ], 16)),
            matCopper
        ));
        auxTank.position.set(auxX, L.baseH + auxBaseH - 0.02 * S, auxZ);
        animGroup.add(auxTank);

        const auxBand = makeMesh(
            'boiler_aux_band',
            makeLatheProfile([[L.rAux - 0.008 * S, -0.032 * S], [L.rAux + 0.018 * S, -0.028 * S], [L.rAux + 0.018 * S, 0.028 * S], [L.rAux - 0.008 * S, 0.032 * S]], 16),
            matBrass
        );
        auxBand.position.set(auxX, L.baseH + auxBaseH + 0.42 * S, auxZ);
        animGroup.add(auxBand);

        const pipeGeo = makeTaperedTube([
            [auxX, L.baseH + auxBaseH + 0.90 * S, auxZ],
            [auxX, L.drumTopY - 0.02 * S, auxZ],
            [0.36 * S, L.drumTopY - 0.08 * S, -0.10 * S]
        ], 0.044 * S, 12, 10);
        animGroup.add(makeMesh('boiler_aux_crossover_pipe', pipeGeo, matBrass));
        pipeGeo.dispose();

        makeStrutBetween('boiler_aux_tie_1', [0.40 * S, L.drumBotY + 0.24 * S, -0.14 * S], [auxX, L.drumBotY + 0.24 * S, auxZ], 0.028 * S, matIron, { embed: 0.025 * S, parent: animGroup });
        makeStrutBetween('boiler_aux_tie_2', [0.40 * S, L.drumBotY + 0.56 * S, -0.14 * S], [auxX, L.drumBotY + 0.56 * S, auxZ], 0.028 * S, matIron, { embed: 0.025 * S, parent: animGroup });
    }

    // 10. Twin flanged standard pipe ports (-X / +X) & front-right status beacon
    const flangeGeo = makeLatheProfile([
        [0.085 * S, 0], [0.15 * S, 0], [0.15 * S, 0.042 * S],
        [0.125 * S, 0.042 * S], [0.125 * S, 0.18 * S], [0.085 * S, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`boiler_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.fireboxW * 0.5 - 0.02 * S), L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const beaconBase = makeMesh(
        'boiler_beacon_base',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.050 * S, 0.06 * S], [0, 0.06 * S]], 10),
        matBrass
    );
    beaconBase.position.set(0.42 * S, L.fireboxTopY - 0.005 * S, 0.34 * S);
    const beacon = makeMesh('boiler_status_beacon', new THREE.SphereGeometry(0.056 * S, 10, 8), matEmber, false);
    beacon.position.set(0.42 * S, L.fireboxTopY + 0.072 * S, 0.34 * S);
    animGroup.add(beaconBase, beacon);

    // 11. Back-3/4 details: rear maintenance hatch & cooling heat-exchanger fins
    const rearHatch = markNamedPart(makeMesh(
        'boiler_rear_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.075 * S, 0.018 * S, 2, 2.5)),
        matBrass
    ));
    rearHatch.position.set(0, L.baseH + 0.29 * S, -L.fireboxD * 0.5 - 0.025 * S);
    animGroup.add(rearHatch);

    const finGeo = makeRoundedBox(0.54 * S, 0.032 * S, 0.075 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`boiler_rear_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(0, L.drumBotY + 0.24 * S + f * 0.18 * S, -(L.rDrum + 0.022 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 12. Standard pipe-port sockets & analytical mechanism collider
    addSocket('port_a', animGroup, [-(L.fireboxW * 0.5 + 0.16 * S), L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [+(L.fireboxW * 0.5 + 0.16 * S), L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_boiler_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
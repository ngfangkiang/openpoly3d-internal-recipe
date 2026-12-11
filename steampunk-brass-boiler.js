// Asset: steampunk_brass_boiler | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'steampunk_brass_boiler',
    name: 'Steampunk Brass Boiler',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'steam_furnace'],
    sceneTags: ['steampunk', 'boiler', 'brass', 'furnace', 'machinery', 'industrial', 'steam'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_brass', options: ['aged_brass', 'copper_foundry', 'aether_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flywheelSpokes: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasChimneyStack: { type: 'boolean', group: 'structure', default: true },
        hasSideManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aged Brass Foundry',
            values: { colorway: 'aged_brass', accentColor: '', flywheelSpokes: 6, hasChimneyStack: true, hasSideManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Aether Core',
            values: { colorway: 'aether_iron', accentColor: '', flywheelSpokes: 4, hasChimneyStack: false, hasSideManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Copper Furnace',
            values: { colorway: 'copper_foundry', accentColor: '', flywheelSpokes: 8, hasChimneyStack: true, hasSideManifold: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Overpressure',
            values: { colorway: 'aged_brass', accentColor: '#FF9E2C', flywheelSpokes: 6, hasChimneyStack: true, hasSideManifold: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Low-Deck Copper Unit',
            values: { colorway: 'copper_foundry', accentColor: '#00E5FF', flywheelSpokes: 8, hasChimneyStack: false, hasSideManifold: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['steampunk_clockwork_orrery', 'steampunk_steam_pipe_junction', 'steampunk_airship_dock_crane', 'steampunk_brass_pressure_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_brass', 'copper_foundry', 'aether_iron'], 'aged_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flywheelSpokes = clampInt(options.flywheelSpokes, 4, 8, 6);
    const hasChimneyStack = options.hasChimneyStack !== undefined ? Boolean(options.hasChimneyStack) : true;
    const hasSideManifold = options.hasSideManifold !== undefined ? Boolean(options.hasSideManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, flywheelSpokes, hasChimneyStack, hasSideManifold, nightMode, scale: S });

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
        aged_brass: { brass: '#D4A24C', copper: '#B86B43', iron: '#3A414A', plinth: '#2A2F38', valve: '#C93B4B', glow: '#FF9E2C' },
        copper_foundry: { brass: '#C77A4A', copper: '#D99B52', iron: '#323842', plinth: '#252930', valve: '#2F6FD6', glow: '#FF7A2F' },
        aether_iron: { brass: '#B8C4D0', copper: '#8E9AA8', iron: '#2E3440', plinth: '#20242C', valve: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.38 * S,
        plinthH: 0.16 * S,
        plinthD: 1.24 * S,
        rDrum: 0.46 * S,
        drumBaseY: 0.15 * S,
        drumCylH: 1.04 * S,
        drumDomeH: 0.24 * S,
        drumTopY: 1.43 * S,
        axleY: 0.72 * S,
        rFlywheel: 0.38 * S,
        flywheelX: -0.64 * S,
        rGauge: 0.145 * S,
        gaugeY: 1.04 * S,
        rValve: 0.17 * S,
        valveY: 1.63 * S,
        rChimney: 0.115 * S,
        chimneyX: -0.24 * S,
        chimneyZ: -0.25 * S,
        chimneyTopY: 2.18 * S,
        condenserX: 0.64 * S,
        condenserY: 0.68 * S,
        condenserZ: 0.04 * S,
        rCondenser: 0.14 * S,
        portY: 0.56 * S,
        portZ: -0.24 * S
    });

    const matBrass = makeMat('mat_boiler_brass', 'primary_surface', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matCopper = makeMat('mat_boiler_copper', 'metal_hardware', {
        color: pal.copper,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matIron = makeMat('mat_boiler_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matPlinth = makeMat('mat_boiler_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matFlywheel = makeMat('mat_boiler_flywheel', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.21,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matValve = makeMat('mat_boiler_valve', 'cloth_accent', {
        color: pal.valve,
        roughness: 0.36,
        metalness: 0.22,
        hdrMetalness: 0.55,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_boiler_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.30,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matEmber = makeMat('mat_boiler_ember', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_boiler_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#3A414A';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.76, -Math.PI * 0.18, Math.PI * 0.22);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#2A2F38';
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
            const r0 = rad * (i % 2 === 0 ? 0.64 : 0.72);
            const r1 = rad * 0.84;
            ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#2A2F38';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', cx, cy + rad * 0.46, w * 0.44);

        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - rad * 0.14, cy + rad * 0.10);
        ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.34);
        ctx2d.stroke();

        ctx2d.fillStyle = '#3A414A';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.26,
        metalness: 0.08,
        dayEmissive: '#FFF2CC',
        dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFD699',
        nightEmissiveIntensity: 0.85
    });

    const matSerialDecal = makeCanvasDecal('mat_boiler_serial_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2F38';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BOILER MK-IV', w * 0.5, h * 0.44, w * 0.82);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('MAX 240 PSI', w * 0.5, h * 0.76, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boiler_brass) matByName.mat_boiler_brass.color.set(p.brass);
        if (matByName.mat_boiler_copper) matByName.mat_boiler_copper.color.set(p.copper);
        if (matByName.mat_boiler_iron) matByName.mat_boiler_iron.color.set(p.iron);
        if (matByName.mat_boiler_plinth) matByName.mat_boiler_plinth.color.set(p.plinth);
        if (matByName.mat_boiler_flywheel) matByName.mat_boiler_flywheel.color.set(p.brass);
        if (matByName.mat_boiler_valve) matByName.mat_boiler_valve.color.set(p.valve);
        if (matByName.mat_boiler_ember) {
            matByName.mat_boiler_ember.color.set(g);
            setDayEmissive(matByName.mat_boiler_ember, g, 0.45);
            setNightEmissive(matByName.mat_boiler_ember, g, 1.65);
        }
    });

    // ---- 1. Stepped Foundation Plinth & Anchor Feet ----
    const plinth = markNamedPart(makeMesh(
        'boiler_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, 2.4)),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.09 * S, 0.98 * S, 0.022 * S, 2, 2.4));
    const cradle = markNamedPart(makeMesh('boiler_iron_cradle', cradleGeo, matIron));
    cradle.position.set(0, L.plinthH + 0.035 * S, 0);
    animGroup.add(cradle);

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.025 * S], [0.034 * S, 0.032 * S], [0.034 * S, 0.062 * S], [0, 0.062 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`boiler_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
            bolt.position.set(sx * (L.plinthW * 0.42), L.plinthH - 0.008 * S, sz * (L.plinthD * 0.40));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // ---- 2. Primary Vertical Brass Boiler Drum + Reinforcing Bands & Rivets ----
    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rDrum * 0.94, 0],
        [L.rDrum, 0.06 * S],
        [L.rDrum, L.drumCylH],
        [L.rDrum * 0.96, L.drumCylH + 0.07 * S],
        [L.rDrum * 0.80, L.drumCylH + 0.16 * S],
        [L.rDrum * 0.52, L.drumCylH + 0.22 * S],
        [0, L.drumCylH + L.drumDomeH]
    ], 22);
    const boilerDrum = markNamedPart(makeMesh('boiler_main_drum', drumGeo, matBrass));
    boilerDrum.position.set(0, L.drumBaseY, 0);
    animGroup.add(boilerDrum);

    const rBand = L.rDrum + 0.018 * S;
    const bandGeo = makeLatheProfile([
        [L.rDrum - 0.01 * S, -0.034 * S],
        [rBand, -0.030 * S],
        [rBand, 0.030 * S],
        [L.rDrum - 0.01 * S, 0.034 * S]
    ], 22);
    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 6, 5);
    const bandHeights = [L.drumBaseY + 0.14 * S, L.drumBaseY + 0.62 * S, L.drumBaseY + 0.99 * S];
    for (let b = 0; b < bandHeights.length; b++) {
        const bandY = bandHeights[b];
        const band = makeMesh(`boiler_iron_band_${b + 1}`, bandGeo, matIron);
        band.position.set(0, bandY, 0);
        animGroup.add(band);
        for (let r = 0; r < 10; r++) {
            const ang = (r / 10) * Math.PI * 2 + 0.18;
            const rivet = makeMesh(`boiler_band_${b + 1}_rivet_${r + 1}`, rivetGeo, matCopper);
            rivet.position.set(Math.cos(ang) * (rBand + 0.005 * S), bandY, Math.sin(ang) * (rBand + 0.005 * S));
            animGroup.add(rivet);
        }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    // ---- 3. Front Recessed Firebox Hearth (+Z Lower Drum) ----
    const fireboxW = 0.44 * S;
    const fireboxH = 0.36 * S;
    const fireboxD = 0.16 * S;
    const fireboxY = L.drumBaseY + 0.36 * S;
    const fireboxZ = L.rDrum + 0.02 * S;

    const fireboxFrame = markNamedPart(makeMesh(
        'boiler_firebox_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(fireboxW, fireboxH, fireboxD, 0.055 * S, 0.075 * S, 0.014 * S, { upAxis: '+z' })),
        matIron
    ));
    fireboxFrame.position.set(0, fireboxY, fireboxZ);
    animGroup.add(fireboxFrame);

    const emberCore = markNamedPart(makeMesh(
        'boiler_firebox_ember_core',
        makeRoundedBox(fireboxW - 0.115 * S, fireboxH - 0.115 * S, 0.04 * S, 0.01 * S, 1, 2.4),
        matEmber,
        false
    ));
    emberCore.position.set(0, fireboxY, fireboxZ + 0.022 * S);
    animGroup.add(emberCore);

    const grateBarGeo = makeRoundedBox(fireboxW - 0.095 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    for (let g = -1; g <= 1; g++) {
        const bar = makeMesh(`boiler_firebox_grate_${g + 2}`, grateBarGeo, matIron);
        bar.position.set(0, fireboxY + g * 0.068 * S, fireboxZ + 0.058 * S);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    const latchMesh = makeMesh('boiler_firebox_latch', makeRoundedBox(0.036 * S, 0.12 * S, 0.036 * S, 0.008 * S, 1, 2.4), matBrass);
    latchMesh.position.set(fireboxW * 0.44, fireboxY, fireboxZ + 0.076 * S);
    animGroup.add(latchMesh);

    const ashTray = makeMesh('boiler_ash_tray', makeRoundedBox(0.46 * S, 0.06 * S, 0.18 * S, 0.014 * S, 2, 2.4), matIron);
    ashTray.position.set(0, L.plinthH + 0.04 * S, L.rDrum + 0.05 * S);
    animGroup.add(ashTray);

    // ---- 4. Hero Circular Pressure Gauge (+Z Upper Drum) ----
    const gaugeNeck = makeMesh(
        'boiler_gauge_neck',
        makeLatheProfile([[0, 0], [0.06 * S, 0], [0.06 * S, 0.14 * S], [0, 0.14 * S]], 10),
        matCopper
    );
    gaugeNeck.rotation.x = Math.PI * 0.5;
    gaugeNeck.position.set(0, L.gaugeY, L.rDrum - 0.04 * S);
    animGroup.add(gaugeNeck);

    const gaugeHousingGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge + 0.016 * S, 0.024 * S],
        [L.rGauge + 0.016 * S, 0.082 * S],
        [L.rGauge * 0.92, 0.095 * S],
        [0, 0.095 * S]
    ], 18);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('boiler_pressure_gauge_body', gaugeHousingGeo, matBrass));
    gaugeHousing.position.set(0, L.gaugeY, L.rDrum + 0.06 * S);
    animGroup.add(gaugeHousing);

    const dialDiam = L.rGauge * 1.66;
    mountSurfaceDecal('boiler_pressure_gauge_face', gaugeHousing, matGaugeDecal, [dialDiam, dialDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const gaugeGlassGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 0.86, 0],
        [L.rGauge * 0.80, 0.016 * S],
        [0, 0.022 * S]
    ], 16);
    gaugeGlassGeo.rotateX(Math.PI * 0.5);
    const gaugeGlass = makeMesh('boiler_gauge_lens', gaugeGlassGeo, matGlass, false);
    gaugeGlass.position.set(0, L.gaugeY, L.rDrum + 0.158 * S);
    animGroup.add(gaugeGlass);

    // ---- 5. Spinning Side Brass Flywheel & Drive Shaft (gear_pivot, X-axis) ----
    const shaftHousingGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.05 * S],
        [0.105 * S, 0.07 * S],
        [0.105 * S, 0.24 * S],
        [0, 0.24 * S]
    ], 14);
    const shaftHousing = markNamedPart(makeMesh('boiler_drive_shaft_housing', shaftHousingGeo, matIron));
    shaftHousing.rotation.z = Math.PI * 0.5;
    shaftHousing.position.set(-L.rDrum + 0.04 * S, L.axleY, 0);
    animGroup.add(shaftHousing);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.flywheelX, L.axleY, 0], {
        role: 'flywheel_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const flywheelRimGeo = new THREE.TorusGeometry(L.rFlywheel, 0.042 * S, 10, 24);
    flywheelRimGeo.rotateY(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('boiler_flywheel_rim', flywheelRimGeo, matFlywheel)));
    flywheelRimGeo.dispose();

    const innerCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(14, L.rFlywheel * 0.54, L.rFlywheel * 0.42, 0.46),
        0.056 * S,
        0.010 * S,
        { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(makeMesh('boiler_flywheel_inner_cog', innerCogGeo, matFlywheel));
    innerCogGeo.dispose();

    const spokeGeo = makeRoundedBox(0.036 * S, L.rFlywheel * 1.92, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let s = 0; s < flywheelSpokes / 2; s++) {
        const spoke = makeMesh(`boiler_flywheel_spoke_${s + 1}`, spokeGeo, matFlywheel);
        spoke.rotation.x = (s / (flywheelSpokes / 2)) * Math.PI;
        gearPivot.add(spoke);
    }
    spokeGeo.dispose();

    const hubCapGeo = makeLatheProfile([
        [0, -0.065 * S], [0.095 * S, -0.065 * S], [0.095 * S, 0.055 * S], [0.065 * S, 0.082 * S], [0, 0.082 * S]
    ], 12);
    hubCapGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('boiler_flywheel_hub', hubCapGeo, matIron));
    hubCapGeo.dispose();

    // ---- 6. Top Steam Dome & Spinning Safety Valve Wheel (rotor_pivot, Y-axis) ----
    const topCapGeo = makeLatheProfile([
        [0, 0], [0.19 * S, 0], [0.19 * S, 0.04 * S], [0.14 * S, 0.05 * S], [0.14 * S, 0.14 * S], [0.075 * S, 0.16 * S], [0.075 * S, 0.24 * S], [0, 0.24 * S]
    ], 14);
    const topCap = markNamedPart(makeMesh('boiler_steam_dome_cap', topCapGeo, matIron));
    topCap.position.set(0, L.drumTopY - 0.03 * S, 0);
    animGroup.add(topCap);

    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, 0], {
        role: 'valve_wheel',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 18);
    valveRimGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(markNamedPart(makeMesh('boiler_top_valve_rim', valveRimGeo, matValve)));
    valveRimGeo.dispose();

    const valveSpokeGeo = makeRoundedBox(L.rValve * 1.94, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const vSpoke1 = makeMesh('boiler_top_valve_spoke_1', valveSpokeGeo, matValve);
    const vSpoke2 = makeMesh('boiler_top_valve_spoke_2', valveSpokeGeo, matValve);
    vSpoke2.rotation.y = Math.PI * 0.5;
    valvePivot.add(vSpoke1, vSpoke2);
    valveSpokeGeo.dispose();

    const valveNut = makeMesh('boiler_top_valve_nut', makeLatheProfile([[0, -0.025 * S], [0.04 * S, -0.025 * S], [0.04 * S, 0.032 * S], [0, 0.038 * S]], 6), matBrass);
    valvePivot.add(valveNut);

    // ---- 7. Optional Asymmetric Flanged Chimney Stack ----
    let chimneyGroup = null;
    if (hasChimneyStack) {
        const stackBaseY = L.drumBaseY + L.drumCylH - 0.02 * S;
        const stackH = L.chimneyTopY - stackBaseY;
        const stackGeo = makeLatheProfile([
            [0, 0],
            [L.rChimney * 1.38, 0],
            [L.rChimney * 1.38, 0.05 * S],
            [L.rChimney, 0.07 * S],
            [L.rChimney * 0.94, stackH * 0.45],
            [L.rChimney * 1.24, stackH * 0.47],
            [L.rChimney * 1.24, stackH * 0.52],
            [L.rChimney * 0.90, stackH * 0.54],
            [L.rChimney * 0.86, stackH - 0.12 * S],
            [L.rChimney * 1.32, stackH - 0.05 * S],
            [L.rChimney * 1.32, stackH],
            [0, stackH]
        ], 16);
        chimneyGroup = markNamedPart(makeMesh('boiler_chimney_stack', stackGeo, matIron));
        chimneyGroup.position.set(L.chimneyX, stackBaseY, L.chimneyZ);
        animGroup.add(chimneyGroup);

        const damperCap = makeMesh(
            'boiler_chimney_damper',
            makeLatheProfile([[0, 0], [L.rChimney * 1.18, 0], [L.rChimney * 1.05, 0.035 * S], [0, 0.045 * S]], 12),
            matCopper
        );
        damperCap.position.set(L.chimneyX + 0.03 * S, L.chimneyTopY + 0.04 * S, L.chimneyZ);
        damperCap.rotation.z = -0.28;
        animGroup.add(damperCap);

        makeStrutBetween(
            'boiler_chimney_brace',
            [L.chimneyX + 0.05 * S, stackBaseY + stackH * 0.48, L.chimneyZ + 0.05 * S],
            [0, L.drumTopY - 0.02 * S, 0],
            0.022 * S,
            matBrass,
            { embed: 0.02 * S, parent: animGroup }
        );
    }

    // ---- 8. Optional Asymmetric Side Copper Manifold & Water Sight Glass (+X) ----
    if (hasSideManifold) {
        const condenserGeo = makeLatheProfile([
            [0, -0.28 * S],
            [L.rCondenser * 0.72, -0.26 * S],
            [L.rCondenser, -0.20 * S],
            [L.rCondenser, 0.20 * S],
            [L.rCondenser * 0.72, 0.26 * S],
            [0, 0.28 * S]
        ], 16);
        const condenser = markNamedPart(makeMesh('boiler_side_condenser', condenserGeo, matCopper));
        condenser.position.set(L.condenserX, L.condenserY, L.condenserZ);
        animGroup.add(condenser);

        makeStrutBetween(
            'boiler_condenser_bracket_bot',
            [L.rDrum - 0.04 * S, L.condenserY - 0.14 * S, L.condenserZ],
            [L.condenserX, L.condenserY - 0.14 * S, L.condenserZ],
            0.028 * S,
            matIron,
            { embed: 0.02 * S, parent: animGroup }
        );
        makeStrutBetween(
            'boiler_condenser_bracket_top',
            [L.rDrum - 0.04 * S, L.condenserY + 0.14 * S, L.condenserZ],
            [L.condenserX, L.condenserY + 0.14 * S, L.condenserZ],
            0.028 * S,
            matIron,
            { embed: 0.02 * S, parent: animGroup }
        );

        const steamPipeGeo = makeTaperedTube([
            [L.rDrum * 0.56, L.drumTopY - 0.14 * S, L.condenserZ],
            [L.condenserX + 0.02 * S, L.drumTopY - 0.08 * S, L.condenserZ],
            [L.condenserX, L.condenserY + 0.22 * S, L.condenserZ]
        ], 0.042 * S, 16, 10);
        animGroup.add(markNamedPart(makeMesh('boiler_upper_steam_pipe', steamPipeGeo, matCopper)));

        const sightGlassOuter = makeMesh(
            'boiler_sight_glass_tube',
            makeLatheProfile([[0, -0.15 * S], [0.036 * S, -0.15 * S], [0.036 * S, 0.15 * S], [0, 0.15 * S]], 12),
            matGlass,
            false
        );
        sightGlassOuter.position.set(L.condenserX + 0.11 * S, L.condenserY, L.condenserZ + 0.09 * S);
        animGroup.add(sightGlassOuter);

        const sightLiquid = makeMesh(
            'boiler_sight_glass_core',
            makeLatheProfile([[0, -0.11 * S], [0.022 * S, -0.11 * S], [0.022 * S, 0.07 * S], [0, 0.07 * S]], 10),
            matEmber,
            false
        );
        sightLiquid.position.set(L.condenserX + 0.11 * S, L.condenserY - 0.02 * S, L.condenserZ + 0.09 * S);
        animGroup.add(sightLiquid);

        for (const sy of [-1, 1]) {
            const cap = makeMesh(
                `boiler_sight_cap_${sy > 0 ? 'top' : 'bot'}`,
                makeLatheProfile([[0, -0.02 * S], [0.046 * S, -0.02 * S], [0.046 * S, 0.02 * S], [0, 0.02 * S]], 10),
                matBrass
            );
            cap.position.set(L.condenserX + 0.11 * S, L.condenserY + sy * 0.15 * S, L.condenserZ + 0.09 * S);
            animGroup.add(cap);
            makeStrutBetween(
                `boiler_sight_feed_${sy > 0 ? 'top' : 'bot'}`,
                [L.condenserX, L.condenserY + sy * 0.15 * S, L.condenserZ],
                [L.condenserX + 0.11 * S, L.condenserY + sy * 0.15 * S, L.condenserZ + 0.09 * S],
                0.018 * S,
                matBrass,
                { embed: 0.015 * S, parent: animGroup }
            );
        }

        const whistle = makeMesh(
            'boiler_steam_whistle',
            makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.14 * S], [0.044 * S, 0.16 * S], [0, 0.19 * S]], 10),
            matBrass
        );
        whistle.position.set(L.condenserX, L.condenserY + 0.26 * S, L.condenserZ + 0.09 * S);
        animGroup.add(whistle);
    }

    // ---- 9. Back 3/4 Polish: Rear Inspection Hatch, Cooling Fins & Serial Plate ----
    const rearHatch = markNamedPart(makeMesh(
        'boiler_rear_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.14 * S, 0.020 * S, 2, 2.4)),
        matIron
    ));
    rearHatch.position.set(0, L.drumBaseY + 0.52 * S, -L.rDrum - 0.02 * S);
    animGroup.add(rearHatch);

    mountSurfaceDecal('boiler_rear_serial_plate', rearHatch, matSerialDecal, [0.34 * S, 0.17 * S], {
        face: '-z',
        offsetUV: [0, 0.06 * S],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const finGeo = makeRoundedBox(0.38 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`boiler_rear_fin_${f + 1}`, finGeo, matBrass);
        fin.position.set(0, L.drumBaseY + 0.22 * S + f * 0.075 * S, -L.rDrum - 0.08 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // ---- 10. Standard Flanged Pipe Ports (OD = 0.25m) & Sockets ----
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.165 * S, 0],
        [0.165 * S, 0.042 * S],
        [0.125 * S, 0.042 * S],
        [0.125 * S, 0.20 * S],
        [0, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`boiler_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rDrum - 0.04 * S), L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    addSocket('port_a', animGroup, [-(L.rDrum + 0.16 * S), L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rDrum + 0.16 * S, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket(
        'vfx_exhaust',
        animGroup,
        hasChimneyStack ? [L.chimneyX, L.chimneyTopY + 0.05 * S, L.chimneyZ] : [0, L.valveY + 0.08 * S, 0],
        [0, 0, 0],
        { accepts: ['vfx_status'] }
    );

    // ---- 11. Analytical Colliders ----
    addAutoCollider(plinth, { name: 'col_boiler_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([boilerDrum, fireboxFrame, rearHatch], { name: 'col_boiler_drum', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    if (chimneyGroup) {
        addAutoCollider(chimneyGroup, { name: 'col_boiler_chimney', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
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
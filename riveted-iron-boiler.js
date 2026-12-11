// Asset: riveted_iron_boiler | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Vertical riveted cast-iron steam boiler with spinning centrifugal governor, firebox, pressure gauge & optional side condenser.

export const meta = {
    id: 'riveted_iron_boiler',
    name: 'Riveted Iron Boiler',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'furnace_heat'],
    sceneTags: ['boiler', 'riveted', 'iron', 'steam', 'furnace', 'factory', 'machinery', 'steampunk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cast_iron', options: ['cast_iron', 'verdigris_copper', 'foundry_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drumHeight: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.75, step: 0.1 },
        hasSideCondenser: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cast Iron Foundry',
            values: { colorway: 'cast_iron', accentColor: '', drumHeight: 1.45, hasSideCondenser: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Auxiliary Boiler',
            values: { colorway: 'foundry_ochre', accentColor: '', drumHeight: 1.15, hasSideCondenser: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Verdigris Vessel',
            values: { colorway: 'verdigris_copper', accentColor: '', drumHeight: 1.75, hasSideCondenser: true, hasValveWheel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Stoked Furnace',
            values: { colorway: 'cast_iron', accentColor: '#FF6B2B', drumHeight: 1.55, hasSideCondenser: true, hasValveWheel: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Trimmed Copper Vessel',
            values: { colorway: 'verdigris_copper', accentColor: '#00E5FF', drumHeight: 1.35, hasSideCondenser: false, hasValveWheel: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['brass_pressure_manifold', 'cast_iron_steam_condenser', 'industrial_coal_hopper', 'factory_pipe_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cast_iron', 'verdigris_copper', 'foundry_ochre'], 'cast_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drumHeight = clamp(options.drumHeight, 1.15, 1.75, 1.45);
    const hasSideCondenser = options.hasSideCondenser !== undefined ? Boolean(options.hasSideCondenser) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drumHeight, hasSideCondenser, hasValveWheel, nightMode, scale: S });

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
        cast_iron: { iron: '#3B424C', band: '#262B33', brass: '#D4A24C', valve: '#B83838', plinth: '#2D323A', glow: '#FF7B29', gaugeBg: '#F6EEDB' },
        verdigris_copper: { iron: '#3F635E', band: '#273D3B', brass: '#D99B52', valve: '#C44536', plinth: '#31363D', glow: '#FF9E2C', gaugeBg: '#F4EFE2' },
        foundry_ochre: { iron: '#5B4638', band: '#322923', brass: '#CFA052', valve: '#386FA4', plinth: '#2C2F36', glow: '#FF6B2B', gaugeBg: '#F5EAD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.cast_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.44 * S,
        plinthH: 0.16 * S,
        plinthD: 1.36 * S,
        footH: 0.14 * S,
        rDrum: 0.48 * S,
        drumBaseY: 0.28 * S,
        drumH: drumHeight * S,
        domeH: 0.24 * S,
        bandThick: 0.022 * S,
        bandH: 0.085 * S,
        rRivet: 0.018 * S,
        rStack: 0.125 * S,
        stackH: 0.92 * S,
        stackX: -0.32 * S,
        stackZ: -0.24 * S,
        govX: 0.14 * S,
        govZ: 0.06 * S,
        rGovSweep: 0.22 * S,
        rGauge: 0.135 * S,
        rValveWheel: 0.145 * S,
        portY: 0.66 * S,
        rFlange: 0.145 * S,
        condX: 0.66 * S,
        condZ: 0.04 * S,
        rCond: 0.13 * S
    });

    const drumTopY = L.drumBaseY + L.drumH;
    const domePeakY = drumTopY + L.domeH;

    const matPlinth = makeMat('mat_boiler_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_boiler_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBand = makeMat('mat_boiler_band', 'secondary_trim', {
        color: pal.band, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78
    });
    const matBrass = makeMat('mat_boiler_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorBrass = makeMat('mat_boiler_rotor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_boiler_valve', 'cloth_accent', {
        color: pal.valve, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.35, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_boiler_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matEmber = makeMat('mat_boiler_ember', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boiler_plinth) matByName.mat_boiler_plinth.color.set(p.plinth);
        if (matByName.mat_boiler_iron) matByName.mat_boiler_iron.color.set(p.iron);
        if (matByName.mat_boiler_band) matByName.mat_boiler_band.color.set(p.band);
        if (matByName.mat_boiler_brass) matByName.mat_boiler_brass.color.set(p.brass);
        if (matByName.mat_boiler_rotor_brass) matByName.mat_boiler_rotor_brass.color.set(p.brass);
        if (matByName.mat_boiler_valve) matByName.mat_boiler_valve.color.set(p.valve);
        if (matByName.mat_boiler_ember) {
            matByName.mat_boiler_ember.color.set(g);
            setDayEmissive(matByName.mat_boiler_ember, g, 0.38);
            setNightEmissive(matByName.mat_boiler_ember, g, 1.65);
        }
    });

    // 1. Concrete Foundation Plinth, Corner Anchor Bolts & Cast-Iron Saddle Feet
    const plinth = markNamedPart(makeMesh(
        'boiler_foundation_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, 2.5)),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const anchorGeo = makeRoundedBox(0.068 * S, 0.038 * S, 0.068 * S, 0.010 * S, 1, 2.5);
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, L.footH + 0.06 * S, 0.22 * S, 0.024 * S, 2, 2.4, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`boiler_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matBrass);
            bolt.position.set(sx * (L.plinthW * 0.42), L.plinthH + 0.015 * S, sz * (L.plinthD * 0.41));
            animGroup.add(bolt);

            const foot = makeMesh(`boiler_saddle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBand);
            foot.position.set(sx * (L.rDrum * 0.72), L.plinthH + (L.footH + 0.04 * S) * 0.5 - 0.015 * S, sz * (L.rDrum * 0.68));
            foot.rotation.y = Math.atan2(sx, sz);
            animGroup.add(foot);
        }
    }
    anchorGeo.dispose();
    footGeo.dispose();

    // 2. Primary Vertical Riveted Pressure Drum (Watertight Lathe)
    const drumPts = [
        [0, L.drumBaseY],
        [L.rDrum * 0.96, L.drumBaseY],
        [L.rDrum * 1.03, L.drumBaseY + 0.03 * S],
        [L.rDrum * 1.03, L.drumBaseY + 0.08 * S],
        [L.rDrum, L.drumBaseY + 0.11 * S],
        [L.rDrum, drumTopY - 0.06 * S],
        [L.rDrum * 1.04, drumTopY - 0.03 * S],
        [L.rDrum * 1.04, drumTopY + 0.03 * S],
        [L.rDrum * 0.96, drumTopY + 0.055 * S],
        [L.rDrum * 0.80, drumTopY + L.domeH * 0.52],
        [L.rDrum * 0.52, drumTopY + L.domeH * 0.84],
        [L.rDrum * 0.22, domePeakY - 0.012 * S],
        [0, domePeakY]
    ];
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumPts, lodSeg(20, 14)));
    const drumMesh = markNamedPart(makeMesh('boiler_pressure_drum', drumGeo, matIron));
    animGroup.add(drumMesh);
    drumGeo.dispose();

    // 3. Forged Iron Girth Bands, Vertical Lap Seam & Chunky 1.5x Rivets
    const bandFracs = [0.22, 0.56, 0.88];
    const bandProfile = [
        [0, -L.bandH * 0.5],
        [L.rDrum + L.bandThick, -L.bandH * 0.5],
        [L.rDrum + L.bandThick, L.bandH * 0.5],
        [0, L.bandH * 0.5]
    ];
    const bandGeo = makeLatheProfile(bandProfile, lodSeg(20, 14));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 6, 5);
    const rivetCount = 12;

    for (let b = 0; b < bandFracs.length; b++) {
        const yBand = L.drumBaseY + L.drumH * bandFracs[b];
        const band = markNamedPart(makeMesh(`boiler_girth_band_${b + 1}`, bandGeo, matBand));
        band.position.set(0, yBand, 0);
        animGroup.add(band);

        for (let i = 0; i < rivetCount; i++) {
            const ang = (i / rivetCount) * Math.PI * 2 + (b % 2) * (Math.PI / rivetCount);
            if (b === 0 && Math.cos(ang) > 0.72) continue;
            const rPos = L.rDrum + L.bandThick + L.rRivet * 0.35;
            const rv = makeMesh(`boiler_rivet_b${b + 1}_${i + 1}`, rivetGeo, matBrass);
            rv.position.set(Math.sin(ang) * rPos, yBand, Math.cos(ang) * rPos);
            animGroup.add(rv);
        }
    }
    bandGeo.dispose();

    const seamAng = -Math.PI * 0.72;
    const seamStrip = makeMesh('boiler_vertical_lap_seam', makeRoundedBox(0.08 * S, L.drumH * 0.84, 0.024 * S, 0.006 * S, 1, 2.5), matBand);
    seamStrip.position.set(Math.sin(seamAng) * (L.rDrum + 0.008 * S), L.drumBaseY + L.drumH * 0.52, Math.cos(seamAng) * (L.rDrum + 0.008 * S));
    seamStrip.rotation.y = seamAng;
    animGroup.add(seamStrip);
    for (let s = 0; s < 5; s++) {
        const ry = L.drumBaseY + L.drumH * (0.28 + s * 0.13);
        const srv = makeMesh(`boiler_seam_rivet_${s + 1}`, rivetGeo, matBrass);
        srv.position.set(Math.sin(seamAng) * (L.rDrum + 0.024 * S), ry, Math.cos(seamAng) * (L.rDrum + 0.024 * S));
        animGroup.add(srv);
    }
    rivetGeo.dispose();

    // 4. Front Firebox Alcove, Ember Grate & Ash Pan (+Z Lower Drum)
    const fireboxY = L.drumBaseY + 0.30 * S;
    const fireboxZ = L.rDrum - 0.02 * S;
    const fireboxHousing = markNamedPart(makeMesh(
        'boiler_firebox_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.38 * S, 0.16 * S, 0.055 * S, 0.065 * S, 0.014 * S, { upAxis: '+z' })),
        matBand
    ));
    fireboxHousing.position.set(0, fireboxY, fireboxZ);
    animGroup.add(fireboxHousing);

    const emberCore = markNamedPart(makeMesh(
        'boiler_firebox_embers',
        makeRoundedBox(0.32 * S, 0.24 * S, 0.04 * S, 0.012 * S, 1, 2.4),
        matEmber,
        false
    ));
    emberCore.position.set(0, fireboxY, fireboxZ + 0.022 * S);
    animGroup.add(emberCore);

    const grateGeo = makeRoundedBox(0.024 * S, 0.27 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    for (let g = 0; g < 4; g++) {
        const gx = (-0.115 + g * 0.076) * S;
        const bar = makeMesh(`boiler_firebox_grate_${g + 1}`, grateGeo, matIron);
        bar.position.set(gx, fireboxY, fireboxZ + 0.065 * S);
        animGroup.add(bar);
    }
    grateGeo.dispose();

    const ashTray = makeMesh('boiler_ash_pan_lip', makeRoundedBox(0.42 * S, 0.042 * S, 0.14 * S, 0.010 * S, 1, 2.5), matIron);
    ashTray.position.set(0, fireboxY - 0.19 * S, fireboxZ + 0.06 * S);
    animGroup.add(ashTray);

    const latchGeo = makeRoundedBox(0.042 * S, 0.085 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const latch = makeMesh(`boiler_firebox_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matBrass);
        latch.position.set(sx * 0.215 * S, fireboxY + 0.02 * S, fireboxZ + 0.075 * S);
        animGroup.add(latch);
    }
    latchGeo.dispose();

    // 5. Front Pressure Gauge Dial (+Z Upper Drum, Circular Clipped Decal)
    const gaugeY = L.drumBaseY + L.drumH * 0.72;
    const gaugeZ = L.rDrum + 0.06 * S;
    const gaugeStem = makeMesh('boiler_gauge_stem', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.14 * S], [0, 0.14 * S]], 10), matBrass);
    gaugeStem.rotation.x = Math.PI * 0.5;
    gaugeStem.position.set(0, gaugeY, L.rDrum - 0.06 * S);
    animGroup.add(gaugeStem);

    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.048 * S],
        [L.rGauge, -0.048 * S],
        [L.rGauge * 1.06, -0.024 * S],
        [L.rGauge * 1.06, 0.042 * S],
        [L.rGauge * 0.96, 0.052 * S],
        [0, 0.052 * S]
    ], lodSeg(18, 12));
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('boiler_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(0, gaugeY, gaugeZ);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_boiler_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.45;
        ctx2d.fillStyle = pal.gaugeBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.22);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#242933';
        ctx2d.lineWidth = 5;
        for (let t = 0; t <= 10; t++) {
            const a = Math.PI * 0.78 + (t / 10) * Math.PI * 1.44;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
            ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#242933';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', cx, cy + rad * 0.48, w * 0.55);

        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + rad * 0.62, cy - rad * 0.34);
        ctx2d.stroke();

        ctx2d.fillStyle = '#242933';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: pal.gaugeBg, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85
    });

    const dialDia = L.rGauge * 1.72;
    mountSurfaceDecal('boiler_pressure_gauge_face', gaugeBody, matGaugeDial, [dialDia, dialDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.015 * S, 8, 18);
    const gaugeBezel = makeMesh('boiler_gauge_bezel', bezelGeo, matBand);
    gaugeBezel.position.set(0, gaugeY, gaugeZ + 0.056 * S);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.90, L.rGauge * 0.90, 0.008 * S, 16);
    lensGeo.rotateX(Math.PI * 0.5);
    const gaugeLens = makeMesh('boiler_gauge_lens', lensGeo, matGlass, false);
    gaugeLens.position.set(0, gaugeY, gaugeZ + 0.064 * S);
    animGroup.add(gaugeLens);
    lensGeo.dispose();

    // 6. Top Spinning Centrifugal Steam Governor (Mandatory rotary_mechanism: rotor_pivot)
    const govBaseY = drumTopY + L.domeH * 0.62;
    const govPedestal = makeMesh(
        'boiler_governor_pedestal',
        makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.068 * S, 0.14 * S], [0.068 * S, 0.24 * S], [0, 0.24 * S]], 12),
        matBand
    );
    govPedestal.position.set(L.govX, govBaseY - 0.04 * S, L.govZ);
    animGroup.add(govPedestal);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.govX, govBaseY + 0.22 * S, L.govZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spindleGeo = makeLatheProfile([
        [0, -0.05 * S],
        [0.046 * S, -0.05 * S],
        [0.046 * S, 0.22 * S],
        [0.064 * S, 0.25 * S],
        [0.042 * S, 0.30 * S],
        [0, 0.31 * S]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('boiler_governor_spindle', spindleGeo, matRotorBrass)));
    spindleGeo.dispose();

    const flyballGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);
    const vaneGeo = makeRoundedBox(0.14 * S, 0.024 * S, 0.048 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 2; i++) {
        const sgn = i === 0 ? 1 : -1;
        makeStrutBetween(
            `boiler_governor_arm_${sgn > 0 ? 'l' : 'r'}`,
            [0, 0.24 * S, 0],
            [sgn * 0.155 * S, 0.06 * S, 0],
            0.015 * S,
            matRotorBrass,
            { parent: rotorPivot, embed: 0.015 * S }
        );
        makeStrutBetween(
            `boiler_governor_link_${sgn > 0 ? 'l' : 'r'}`,
            [0, 0.02 * S, 0],
            [sgn * 0.135 * S, 0.06 * S, 0],
            0.012 * S,
            matBand,
            { parent: rotorPivot, embed: 0.012 * S }
        );
        const ball = makeMesh(`boiler_governor_flyball_${sgn > 0 ? 'l' : 'r'}`, flyballGeo, matRotorBrass);
        ball.position.set(sgn * 0.16 * S, 0.06 * S, 0);
        rotorPivot.add(ball);
    }
    for (let v = 0; v < 4; v++) {
        const ang = (v / 4) * Math.PI * 2;
        const vane = makeMesh(`boiler_governor_vane_${v + 1}`, vaneGeo, matRotorBrass);
        vane.position.set(Math.cos(ang) * 0.095 * S, -0.01 * S, Math.sin(ang) * 0.095 * S);
        vane.rotation.y = -ang;
        vane.rotation.x = 0.35;
        rotorPivot.add(vane);
    }
    flyballGeo.dispose();
    vaneGeo.dispose();

    // 7. Asymmetric Smokestack Flue (Strictly Outside Governor Sweep Cylinder)
    const stackBaseY = drumTopY + L.domeH * 0.16;
    const stackPts = [
        [0, 0],
        [L.rStack * 1.38, 0],
        [L.rStack * 1.38, 0.08 * S],
        [L.rStack * 1.12, 0.14 * S],
        [L.rStack * 1.04, L.stackH * 0.72],
        [L.rStack * 1.24, L.stackH * 0.80],
        [L.rStack * 1.24, L.stackH * 0.88],
        [L.rStack * 1.06, L.stackH * 0.94],
        [L.rStack * 0.90, L.stackH],
        [0, L.stackH]
    ];
    const stackGeo = bakeConvexEdgeHighlight(makeLatheProfile(stackPts, lodSeg(16, 12)));
    const stackMesh = markNamedPart(makeMesh('boiler_smokestack', stackGeo, matBand));
    stackMesh.position.set(L.stackX, stackBaseY, L.stackZ);
    animGroup.add(stackMesh);
    stackGeo.dispose();

    const rainCapY = stackBaseY + L.stackH + 0.11 * S;
    const rainCapGeo = makeLatheProfile([
        [0, 0],
        [L.rStack * 1.48, 0],
        [L.rStack * 1.48, 0.028 * S],
        [L.rStack * 0.35, 0.11 * S],
        [0, 0.125 * S]
    ], 14);
    const rainCap = markNamedPart(makeMesh('boiler_smokestack_cap', rainCapGeo, matIron));
    rainCap.position.set(L.stackX, rainCapY, L.stackZ);
    animGroup.add(rainCap);
    rainCapGeo.dispose();

    for (let st = 0; st < 3; st++) {
        const ang = (st / 3) * Math.PI * 2;
        makeStrutBetween(
            `boiler_cap_strut_${st + 1}`,
            [L.stackX + Math.cos(ang) * L.rStack * 0.88, stackBaseY + L.stackH - 0.03 * S, L.stackZ + Math.sin(ang) * L.rStack * 0.88],
            [L.stackX + Math.cos(ang) * L.rStack * 1.05, rainCapY + 0.02 * S, L.stackZ + Math.sin(ang) * L.rStack * 1.05],
            0.012 * S,
            matBrass,
            { parent: animGroup, embed: 0.012 * S }
        );
    }

    // 8. Rear Cleanout Hatch, Spec Nameplate Decal & Side Flanged Pipe Ports (-Z & +/-X)
    const hatchY = L.drumBaseY + L.drumH * 0.44;
    const rearHatch = markNamedPart(makeMesh(
        'boiler_rear_cleanout_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.09 * S, 0.022 * S, 2, 2.5)),
        matBand
    ));
    rearHatch.position.set(0, hatchY, -L.rDrum - 0.01 * S);
    animGroup.add(rearHatch);

    const matSpecPlate = makeCanvasDecal('mat_boiler_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2218';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F2D398';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BOILER NO.04', w * 0.5, h * 0.44, w - 44);
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('MAX 180 PSI', w * 0.5, h * 0.74, w - 44);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('boiler_rear_spec_plate', rearHatch, matSpecPlate, [0.26 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange * 0.68, 0],
        [L.rFlange * 0.68, 0.15 * S],
        [L.rFlange, 0.15 * S],
        [L.rFlange, 0.20 * S],
        [0, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`boiler_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rDrum - 0.03 * S), L.portY, -0.14 * S);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 9. Optional Side Steam Condenser & Sight Glass (Structure Knob: hasSideCondenser)
    if (hasSideCondenser) {
        const condBotY = L.plinthH + 0.14 * S;
        const condTopY = L.drumBaseY + L.drumH * 0.72;
        const condPts = [
            [0, condBotY],
            [L.rCond * 1.15, condBotY],
            [L.rCond * 1.15, condBotY + 0.05 * S],
            [L.rCond, condBotY + 0.07 * S],
            [L.rCond, condTopY - 0.07 * S],
            [L.rCond * 1.15, condTopY - 0.05 * S],
            [L.rCond * 1.15, condTopY],
            [0, condTopY + 0.04 * S]
        ];
        const condGeo = bakeConvexEdgeHighlight(makeLatheProfile(condPts, 14));
        const condMesh = markNamedPart(makeMesh('boiler_side_condenser', condGeo, matIron));
        condMesh.position.set(L.condX, 0, L.condZ);
        animGroup.add(condMesh);
        condGeo.dispose();

        makeStrutBetween(
            'boiler_condenser_stand',
            [L.condX, L.plinthH - 0.01 * S, L.condZ],
            [L.condX, condBotY + 0.03 * S, L.condZ],
            0.055 * S,
            matBand,
            { parent: animGroup, embed: 0.015 * S }
        );

        const pipePts = [
            [L.rDrum * 0.76, L.drumBaseY + L.drumH * 0.82, L.condZ],
            [L.condX, L.drumBaseY + L.drumH * 0.86, L.condZ],
            [L.condX, condTopY - 0.02 * S, L.condZ]
        ];
        const steamPipe = markNamedPart(makeMesh('boiler_condenser_feed_pipe', makeTaperedTube(pipePts, 0.045 * S, 12, 10), matBrass));
        animGroup.add(steamPipe);

        makeStrutBetween(
            'boiler_condenser_return_pipe',
            [L.rDrum * 0.85, condBotY + 0.14 * S, L.condZ],
            [L.condX - L.rCond * 0.75, condBotY + 0.14 * S, L.condZ],
            0.038 * S,
            matBrass,
            { parent: animGroup, embed: 0.02 * S }
        );

        const sightGlassY = (condBotY + condTopY) * 0.5;
        const sightGlassH = (condTopY - condBotY) * 0.52;
        const sightTube = makeMesh('boiler_sight_glass_tube', new THREE.CylinderGeometry(0.030 * S, 0.030 * S, sightGlassH, 10), matGlass, false);
        sightTube.position.set(L.condX + L.rCond + 0.045 * S, sightGlassY, L.condZ + 0.03 * S);
        const sightLiquid = makeMesh('boiler_sight_glass_level', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, sightGlassH * 0.58, 8), matEmber, false);
        sightLiquid.position.set(L.condX + L.rCond + 0.045 * S, sightGlassY - sightGlassH * 0.18, L.condZ + 0.03 * S);
        animGroup.add(sightTube, sightLiquid);

        for (const sy of [-1, 1]) {
            makeStrutBetween(
                `boiler_sight_bracket_${sy > 0 ? 'top' : 'bot'}`,
                [L.condX + L.rCond * 0.75, sightGlassY + sy * sightGlassH * 0.48, L.condZ + 0.02 * S],
                [L.condX + L.rCond + 0.05 * S, sightGlassY + sy * sightGlassH * 0.48, L.condZ + 0.03 * S],
                0.018 * S,
                matBrass,
                { parent: animGroup, embed: 0.012 * S }
            );
        }
    }

    // 10. Optional Front-Left Steam Cutoff Valve Wheel (Structure Knob: hasValveWheel)
    if (hasValveWheel) {
        const valveX = -0.34 * S;
        const valveY = L.drumBaseY + L.drumH * 0.56;
        const valveZ = L.rDrum * 0.96;

        const valveStem = makeMesh('boiler_valve_stem', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.22 * S], [0, 0.22 * S]], 10), matBrass);
        valveStem.rotation.x = Math.PI * 0.5;
        valveStem.position.set(valveX, valveY, valveZ - 0.12 * S);
        animGroup.add(valveStem);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [valveX, valveY, valveZ + 0.10 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const wheelRimGeo = new THREE.TorusGeometry(L.rValveWheel, 0.022 * S, 8, 16);
        valvePivot.add(markNamedPart(makeMesh('boiler_valve_wheel_rim', wheelRimGeo, matValve)));
        wheelRimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValveWheel * 1.9, 0.024 * S, 0.020 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('boiler_valve_spoke_1', spokeGeo, matValve);
        const sp2 = makeMesh('boiler_valve_spoke_2', spokeGeo, matValve);
        sp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        const nutGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.034 * S, 6);
        nutGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('boiler_valve_hub_nut', nutGeo, matBrass));
        nutGeo.dispose();
    }

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rDrum + 0.17 * S), L.portY, -0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rDrum + 0.17 * S, L.portY, -0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [L.stackX, stackBaseY + L.stackH + 0.06 * S, L.stackZ], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([plinth, drumMesh], { name: 'col_boiler_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([stackMesh, rainCap], { name: 'col_boiler_stack', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });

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
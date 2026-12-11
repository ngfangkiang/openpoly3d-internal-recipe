// Asset: steam_boiler | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Vertical riveted steam boiler with articulated firebox door, spinning governor gear, valve wheel, chimney & copper manifold.

export const meta = {
    id: 'steam_boiler',
    name: 'Industrial Steam Boiler',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hearth_door', 'exhaust_stack'],
    sceneTags: ['boiler', 'steam', 'steampunk', 'factory', 'machinery', 'furnace', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'copper_iron', options: ['copper_iron', 'factory_slate', 'emerald_enamel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boilerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasChimneyStack: { type: 'boolean', group: 'structure', default: true },
        hasSideManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Copper & Cast Iron Hero',
            values: { colorway: 'copper_iron', accentColor: '', boilerHeight: 1.0, hasChimneyStack: true, hasSideManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Auxiliary Boiler',
            values: { colorway: 'factory_slate', accentColor: '', boilerHeight: 0.85, hasChimneyStack: false, hasSideManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Enamel Furnace',
            values: { colorway: 'emerald_enamel', accentColor: '', boilerHeight: 1.2, hasChimneyStack: true, hasSideManifold: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Stoked Hearth',
            values: { colorway: 'copper_iron', accentColor: '#FF6B1A', boilerHeight: 1.05, hasChimneyStack: true, hasSideManifold: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Stack Industrial',
            values: { colorway: 'factory_slate', accentColor: '#00E5FF', boilerHeight: 0.95, hasChimneyStack: true, hasSideManifold: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['brass_pressure_manifold', 'coal_hopper_cart', 'steampunk_generator_turbine', 'factory_pipe_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['copper_iron', 'factory_slate', 'emerald_enamel'], 'copper_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boilerHeight = clamp(options.boilerHeight, 0.85, 1.2, 1.0);
    const hasChimneyStack = options.hasChimneyStack !== undefined ? Boolean(options.hasChimneyStack) : true;
    const hasSideManifold = options.hasSideManifold !== undefined ? Boolean(options.hasSideManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boilerHeight, hasChimneyStack, hasSideManifold, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        copper_iron: { iron: '#3A414A', brass: '#D4A24C', copper: '#B86B43', valve: '#C93B4B', base: '#525964', glow: '#FF8C24', water: '#2F8FD6' },
        factory_slate: { iron: '#46505C', brass: '#B8C4D0', copper: '#8E9AA8', valve: '#D97724', base: '#3C424B', glow: '#FF5E3A', water: '#38A3A5' },
        emerald_enamel: { iron: '#27594A', brass: '#D9AE54', copper: '#C27948', valve: '#C93B4B', base: '#464C54', glow: '#FF9E2C', water: '#3FA7D6' }
    };
    const pal = PALETTES[colorway] || PALETTES.copper_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.18 * S;
    const drumBaseY = baseH - 0.015 * S;
    const drumH = 1.44 * S * boilerHeight;
    const drumTopY = drumBaseY + drumH;
    const domeTopY = drumTopY + 0.25 * S;
    const rDrum = 0.48 * S;

    const L = strictLayout({
        S,
        baseW: 1.46 * S,
        baseH,
        baseD: 1.34 * S,
        drumBaseY,
        drumH,
        drumTopY,
        domeTopY,
        rDrum,
        rDome: 0.22 * S,
        rGear: 0.175 * S,
        rValve: 0.165 * S,
        rGauge: 0.135 * S,
        rStack: 0.115 * S,
        rPipe: 0.036 * S,
        portY: drumBaseY + 0.24 * S,
        fireboxY: drumBaseY + 0.34 * S,
        gaugeY: drumBaseY + drumH * 0.67,
        gearY: drumBaseY + drumH * 0.50,
        stackTopY: drumTopY + 0.84 * S,
        hasChimneyStack,
        hasSideManifold
    });

    const matBase = makeMat('mat_boiler_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matIron = makeMat('mat_boiler_iron', 'primary_surface', {
        color: pal.iron, roughness: Math.max(0.42, roleProfile.roughnessLadder.innerFrame), metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matDarkIron = makeMat('mat_boiler_dark_iron', 'secondary_trim', {
        color: '#2A3038', roughness: 0.50, metalness: 0.42, hdrMetalness: 0.72
    });
    const matBrass = makeMat('mat_boiler_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCopper = makeMat('mat_boiler_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGear = makeMat('mat_boiler_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_boiler_valve', 'secondary_trim', {
        color: pal.valve, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.46, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_boiler_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matWater = makeMat('mat_boiler_water', 'cloth_accent', {
        color: pal.water, roughness: 0.14, metalness: 0.10
    });
    const matEmber = makeMat('mat_boiler_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.copper_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boiler_iron) matByName.mat_boiler_iron.color.set(p.iron);
        if (matByName.mat_boiler_brass) matByName.mat_boiler_brass.color.set(p.brass);
        if (matByName.mat_boiler_copper) matByName.mat_boiler_copper.color.set(p.copper);
        if (matByName.mat_boiler_gear) matByName.mat_boiler_gear.color.set(p.brass);
        if (matByName.mat_boiler_valve) matByName.mat_boiler_valve.color.set(p.valve);
        if (matByName.mat_boiler_base) matByName.mat_boiler_base.color.set(p.base);
        if (matByName.mat_boiler_water) matByName.mat_boiler_water.color.set(p.water);
        if (matByName.mat_boiler_ember) {
            matByName.mat_boiler_ember.color.set(g);
            setDayEmissive(matByName.mat_boiler_ember, g, 0.55);
            setNightEmissive(matByName.mat_boiler_ember, g, 1.75);
        }
    });

    // 1. Concrete Hearth Plinth & Corner Anchor Hardware
    const plinth = markNamedPart(makeMesh(
        'boiler_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const boltGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    const saddleGeo = makeRoundedBox(0.18 * S, 0.08 * S, 0.16 * S, 0.018 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bolt = makeMesh(`boiler_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.016 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);

            const saddle = makeMesh(`boiler_foot_saddle_${tag}`, saddleGeo, matDarkIron);
            saddle.position.set(sx * (L.rDrum * 0.78), L.baseH + 0.025 * S, sz * (L.rDrum * 0.78));
            saddle.rotation.y = Math.atan2(sx, sz);
            animGroup.add(saddle);
        }
    }
    boltGeo.dispose();
    saddleGeo.dispose();

    // 2. Primary Vertical Riveted Boiler Drum & Top Steam Dome
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDrum * 1.09, 0],
        [L.rDrum * 1.09, 0.11 * S],
        [L.rDrum * 1.03, 0.15 * S],
        [L.rDrum, 0.20 * S],
        [L.rDrum, L.drumH * 0.78],
        [L.rDrum * 0.96, L.drumH * 0.85],
        [L.rDrum * 0.82, L.drumH * 0.93],
        [L.rDrum * 0.56, L.drumH * 0.98],
        [0, L.drumH]
    ], 24, null, 38));
    const boilerDrum = markNamedPart(makeMesh('boiler_pressure_drum', drumGeo, matIron));
    boilerDrum.position.set(0, L.drumBaseY, 0);
    animGroup.add(boilerDrum);

    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDome * 1.14, 0],
        [L.rDome * 1.14, 0.055 * S],
        [L.rDome, 0.075 * S],
        [L.rDome, 0.20 * S],
        [L.rDome * 0.84, 0.26 * S],
        [L.rDome * 0.52, 0.29 * S],
        [0, 0.30 * S]
    ], 18, null, 35));
    const steamDome = markNamedPart(makeMesh('boiler_steam_dome', domeGeo, matCopper));
    steamDome.position.set(0, L.drumTopY - 0.045 * S, 0);
    animGroup.add(steamDome);

    // 3. Brass Girth Bands & Chunky 1.5x Rivets (360-degree detailing)
    const bandGeo = makeLatheProfile([
        [0, -0.028 * S],
        [L.rDrum + 0.016 * S, -0.028 * S],
        [L.rDrum + 0.022 * S, -0.018 * S],
        [L.rDrum + 0.022 * S, 0.018 * S],
        [L.rDrum + 0.016 * S, 0.028 * S],
        [0, 0.028 * S]
    ], 24);
    const bandFracs = [0.24, 0.52, 0.76];
    const rivetGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.012 * S], [0.012 * S, 0.018 * S], [0, 0.020 * S]], 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (let b = 0; b < bandFracs.length; b++) {
        const yBand = L.drumBaseY + L.drumH * bandFracs[b];
        const band = makeMesh(`boiler_girth_band_${b + 1}`, bandGeo, matBrass);
        band.position.set(0, yBand, 0);
        animGroup.add(band);

        if (b === 0 || b === 2) {
            const count = 8;
            for (let r = 0; r < count; r++) {
                const ang = (r / count) * Math.PI * 2 + Math.PI / 8;
                const rivet = makeMesh(`boiler_rivet_b${b + 1}_${r + 1}`, rivetGeo, matCopper);
                const rr = L.rDrum + 0.018 * S;
                rivet.position.set(Math.sin(ang) * rr, yBand, Math.cos(ang) * rr);
                rivet.rotation.y = ang;
                animGroup.add(rivet);
            }
        }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    // 4. Recessed Front Firebox Hearth, Glowing Grate & Articulated Door
    const fireboxFrame = markNamedPart(makeMesh(
        'boiler_firebox_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.40 * S, 0.16 * S, 0.048 * S, 0.075 * S, 0.012 * S, { upAxis: '+z' })),
        matDarkIron
    ));
    fireboxFrame.position.set(0, L.fireboxY, L.rDrum - 0.015 * S);
    animGroup.add(fireboxFrame);

    const emberBed = markNamedPart(makeMesh(
        'boiler_firebox_embers',
        makeRoundedBox(0.35 * S, 0.29 * S, 0.032 * S, 0.008 * S, 1, 2.4),
        matEmber,
        false
    ));
    emberBed.position.set(0, L.fireboxY, L.rDrum + 0.002 * S);
    animGroup.add(emberBed);

    const grateGeo = makeRoundedBox(0.024 * S, 0.29 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let g = -1; g <= 1; g++) {
        const bar = makeMesh(`boiler_grate_bar_${g + 2}`, grateGeo, matDarkIron);
        bar.position.set(g * 0.095 * S, L.fireboxY, L.rDrum + 0.026 * S);
        animGroup.add(bar);
    }
    grateGeo.dispose();

    const doorPivot = markNamedPart(mountPivotAtLocal('door_firebox_pivot', animGroup, [-0.205 * S, L.fireboxY, L.rDrum + 0.068 * S], {
        role: 'hatch_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-110, 0] }
    }));
    const doorOffset = makeOffsetGroup(doorPivot, 'door_firebox_offset', { rot: [0, -0.26, 0] });
    const doorSlab = markNamedPart(makeMesh(
        'boiler_firebox_door',
        bakeConvexEdgeHighlight(makeRoundedBox(0.41 * S, 0.34 * S, 0.045 * S, 0.012 * S, 2, 2.5)),
        matIron
    ));
    doorSlab.position.set(0.205 * S, 0, 0.018 * S);
    const doorLatch = makeMesh('boiler_door_latch', makeRoundedBox(0.042 * S, 0.12 * S, 0.048 * S, 0.010 * S, 1, 2.5), matBrass);
    doorLatch.position.set(0.375 * S, 0, 0.048 * S);
    const doorVent = makeMesh('boiler_door_vent_glow', makeRoundedBox(0.18 * S, 0.052 * S, 0.018 * S, 0.006 * S, 1, 2.4), matEmber, false);
    doorVent.position.set(0.205 * S, 0.04 * S, 0.044 * S);
    const hingeGeo = makeLatheProfile([[0, -0.04 * S], [0.024 * S, -0.04 * S], [0.024 * S, 0.04 * S], [0, 0.04 * S]], 10);
    const hingeTop = makeMesh('boiler_door_hinge_top', hingeGeo, matBrass);
    hingeTop.position.set(0, 0.10 * S, 0.004 * S);
    const hingeBot = makeMesh('boiler_door_hinge_bot', hingeGeo, matBrass);
    hingeBot.position.set(0, -0.10 * S, 0.004 * S);
    hingeGeo.dispose();
    doorOffset.add(doorSlab, doorLatch, doorVent, hingeTop, hingeBot);

    // 5. Front Circular Pressure Gauge + Builder Nameplate Decals
    const gaugeNeckGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.11 * S], [0, 0.11 * S]], 12);
    gaugeNeckGeo.rotateX(Math.PI * 0.5);
    const gaugeNeck = makeMesh('boiler_gauge_neck', gaugeNeckGeo, matCopper);
    gaugeNeck.position.set(0, L.gaugeY, L.rDrum - 0.03 * S);
    animGroup.add(gaugeNeck);
    gaugeNeckGeo.dispose();

    const gaugeCaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.038 * S],
        [L.rGauge * 0.96, -0.038 * S],
        [L.rGauge * 1.04, -0.018 * S],
        [L.rGauge * 1.04, 0.028 * S],
        [L.rGauge * 0.94, 0.038 * S],
        [0, 0.038 * S]
    ], 20));
    gaugeCaseGeo.rotateX(Math.PI * 0.5);
    const gaugeCase = markNamedPart(makeMesh('boiler_pressure_gauge_case', gaugeCaseGeo, matBrass));
    gaugeCase.position.set(0, L.gaugeY, L.rDrum + 0.092 * S);
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_boiler_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx2d.fillStyle = '#F7F0DE';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2A3038';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.22);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#1E242B';
        ctx2d.lineWidth = 6;
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
            ctx2d.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2A3038';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('STEAM PSI', cx, cy + rad * 0.52, w * 0.58);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + rad * 0.62, cy - rad * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2A3038';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('boiler_pressure_gauge_dial', gaugeCase, matGaugeDecal, [L.rGauge * 1.68, L.rGauge * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const nameplateHost = makeMesh('boiler_nameplate_backing', makeRoundedBox(0.36 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.5), matBrass);
    nameplateHost.position.set(0, L.baseH * 0.52, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(nameplateHost);

    const matNameplate = makeCanvasDecal('mat_boiler_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2D28B';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BOILER NO. 04', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 512, height: 128, transparent: false });
    mountSurfaceDecal('boiler_nameplate_decal', nameplateHost, matNameplate, [0.32 * S, 0.075 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Spinning Front-Left Governor Flywheel Gear (rotary_mechanism idleMotion)
    const gearBracket = makeMesh(
        'boiler_gear_bracket',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.28 * S, 0.022 * S, 2, 2.5)),
        matDarkIron
    );
    gearBracket.position.set(0.33 * S, L.gearY, L.rDrum * 0.88);
    animGroup.add(gearBracket);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.33 * S, L.gearY, L.rDrum + 0.135 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.48), 0.062 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('boiler_governor_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.075 * S], [0.062 * S, -0.075 * S], [0.062 * S, 0.052 * S], [0, 0.052 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('boiler_governor_hub', hubGeo, matDarkIron));
    hubGeo.dispose();

    // Status pressure beacon perched above gear bracket
    const beaconBase = makeMesh('boiler_beacon_collar', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.042 * S, 0.036 * S], [0, 0.036 * S]], 10), matBrass);
    beaconBase.position.set(0.33 * S, L.gearY + 0.105 * S, L.rDrum * 0.94);
    const beaconLamp = makeMesh('boiler_status_beacon', new THREE.SphereGeometry(0.040 * S, 10, 8), matEmber, false);
    beaconLamp.position.set(0.33 * S, L.gearY + 0.155 * S, L.rDrum * 0.94);
    animGroup.add(beaconBase, beaconLamp);

    // 7. Top Steam Valve Handwheel (rotor_pivot, Y-axis radial AO)
    const stemGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.036 * S, 0.04 * S], [0.028 * S, 0.14 * S], [0, 0.14 * S]], 12);
    const valveStem = makeMesh('boiler_valve_stem', stemGeo, matBrass);
    valveStem.position.set(0, L.domeTopY - 0.02 * S, 0);
    animGroup.add(valveStem);
    stemGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.domeTopY + 0.115 * S, 0], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const rimGeo = new THREE.TorusGeometry(L.rValve, 0.024 * S, 10, 20);
    rimGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(markNamedPart(makeMesh('boiler_valve_wheel_rim', rimGeo, matValve)));
    rimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    const sp1 = makeMesh('boiler_valve_spoke_1', spokeGeo, matValve);
    const sp2 = makeMesh('boiler_valve_spoke_2', spokeGeo, matValve);
    sp2.rotation.y = Math.PI * 0.5;
    const valveCap = makeMesh('boiler_valve_hub', makeLatheProfile([[0, -0.022 * S], [0.044 * S, -0.022 * S], [0.044 * S, 0.028 * S], [0, 0.036 * S]], 10), matBrass);
    valvePivot.add(sp1, sp2, valveCap);
    spokeGeo.dispose();

    // 8. Left & Right Standard Flanged Pipe Ports (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.12 * S, 0],
        [0.12 * S, 0.13 * S],
        [0.155 * S, 0.13 * S],
        [0.155 * S, 0.175 * S],
        [0, 0.175 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`boiler_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matDarkIron));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rDrum - 0.02 * S), L.portY, -0.06 * S);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 9. Rear Maintenance Inspection Hatch (back_34 detail)
    const rearHatch = markNamedPart(makeMesh(
        'boiler_rear_hatch',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.36 * S, 0.14 * S, 0.045 * S, 0.045 * S, 0.012 * S, { upAxis: '-z' })),
        matDarkIron
    ));
    rearHatch.position.set(0, L.drumBaseY + L.drumH * 0.44, -(L.rDrum - 0.015 * S));
    animGroup.add(rearHatch);

    const lugGeo = makeRoundedBox(0.048 * S, 0.048 * S, 0.042 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const lug = makeMesh(`boiler_rear_lug_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, lugGeo, matBrass);
            lug.position.set(sx * 0.15 * S, L.drumBaseY + L.drumH * 0.44 + sy * 0.12 * S, -(L.rDrum + 0.062 * S));
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    // 10. Structural Knob 1: Asymmetric Tall Chimney Stack (back-left hero asymmetry)
    const stackMeshes = [];
    if (L.hasChimneyStack) {
        const stackX = -0.34 * S;
        const stackZ = -0.34 * S;
        const stackBaseY = L.drumBaseY + L.drumH * 0.70;
        const stackH = L.stackTopY - stackBaseY;

        const breechPipe = makeMesh(
            'boiler_chimney_breech',
            makeTaperedTube([
                [-0.14 * S, stackBaseY - 0.02 * S, -0.14 * S],
                [stackX * 0.85, stackBaseY + 0.02 * S, stackZ * 0.85],
                [stackX, stackBaseY + 0.12 * S, stackZ]
            ], [L.rStack * 1.15, L.rStack * 1.10, L.rStack * 1.04], 12, 14),
            matDarkIron
        );
        animGroup.add(breechPipe);
        stackMeshes.push(breechPipe);

        const flueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rStack * 1.18, 0],
            [L.rStack * 1.18, 0.06 * S],
            [L.rStack * 1.04, 0.08 * S],
            [L.rStack * 0.90, stackH * 0.86],
            [L.rStack * 1.14, stackH * 0.92],
            [L.rStack * 1.14, stackH],
            [0, stackH]
        ], 16));
        const chimneyFlue = markNamedPart(makeMesh('boiler_chimney_stack', flueGeo, matDarkIron));
        chimneyFlue.position.set(stackX, stackBaseY + 0.06 * S, stackZ);
        animGroup.add(chimneyFlue);
        stackMeshes.push(chimneyFlue);
        flueGeo.dispose();

        const damperRing = makeMesh(
            'boiler_chimney_damper',
            makeLatheProfile([[0, -0.026 * S], [L.rStack * 1.14, -0.026 * S], [L.rStack * 1.14, 0.026 * S], [0, 0.026 * S]], 16),
            matBrass
        );
        damperRing.position.set(stackX, stackBaseY + stackH * 0.48, stackZ);
        animGroup.add(damperRing);

        const capGeo = makeLatheProfile([[0, 0], [L.rStack * 1.55, 0], [L.rStack * 1.48, 0.03 * S], [0.02 * S, 0.14 * S], [0, 0.15 * S]], 16);
        const rainCap = makeMesh('boiler_chimney_cap', capGeo, matCopper);
        rainCap.position.set(stackX, L.stackTopY + 0.14 * S, stackZ);
        animGroup.add(rainCap);
        stackMeshes.push(rainCap);
        capGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const px = stackX + Math.cos(a) * L.rStack * 0.92;
            const pz = stackZ + Math.sin(a) * L.rStack * 0.92;
            makeStrutBetween(`boiler_cap_strut_${i + 1}`, [px, L.stackTopY + 0.03 * S, pz], [px, L.stackTopY + 0.16 * S, pz], 0.014 * S, matBrass, { embed: 0.015 * S, parent: animGroup });
        }

        makeStrutBetween(
            'boiler_chimney_tie_strut',
            [stackX, L.drumTopY + 0.14 * S, stackZ],
            [-0.12 * S, L.drumTopY + 0.14 * S, -0.12 * S],
            0.022 * S,
            matBrass,
            { embed: 0.025 * S, parent: animGroup }
        );
    }

    // 11. Structural Knob 2: Side Copper Steam Manifold, Sight-Glass & Whistle
    if (L.hasSideManifold) {
        const manX = L.rDrum + 0.15 * S;
        const yLow = L.drumBaseY + L.drumH * 0.34;
        const yHigh = L.drumBaseY + L.drumH * 0.70;

        const feedPipe = markNamedPart(makeMesh(
            'boiler_copper_steam_pipe',
            makeTaperedTube([
                [L.rDrum * 0.85, yLow, 0.08 * S],
                [manX, yLow, 0.08 * S],
                [manX, yHigh, 0.08 * S],
                [manX * 0.92, L.drumTopY + 0.08 * S, 0.06 * S],
                [0.12 * S, L.drumTopY + 0.12 * S, 0.04 * S]
            ], L.rPipe, 20, 12),
            matCopper
        ));
        animGroup.add(feedPipe);

        const collarGeo = makeLatheProfile([[0, -0.024 * S], [L.rPipe * 1.55, -0.024 * S], [L.rPipe * 1.55, 0.024 * S], [0, 0.024 * S]], 12);
        const colTop = makeMesh('boiler_manifold_collar_top', collarGeo, matBrass);
        colTop.position.set(manX, yHigh, 0.08 * S);
        const colBot = makeMesh('boiler_manifold_collar_bot', collarGeo, matBrass);
        colBot.position.set(manX, yLow, 0.08 * S);
        animGroup.add(colTop, colBot);
        collarGeo.dispose();

        // Water level sight glass tube alongside manifold
        const sightX = L.rDrum + 0.14 * S;
        const sightZ = 0.24 * S;
        makeStrutBetween('boiler_sight_arm_top', [L.rDrum * 0.82, yHigh - 0.04 * S, 0.18 * S], [sightX, yHigh - 0.04 * S, sightZ], 0.022 * S, matBrass, { embed: 0.02 * S, parent: animGroup });
        makeStrutBetween('boiler_sight_arm_bot', [L.rDrum * 0.82, yLow + 0.04 * S, 0.18 * S], [sightX, yLow + 0.04 * S, sightZ], 0.022 * S, matBrass, { embed: 0.02 * S, parent: animGroup });

        const sightH = (yHigh - yLow) - 0.08 * S;
        const waterCol = makeMesh(
            'boiler_sight_water',
            makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, sightH * 0.62], [0, sightH * 0.62]], 10),
            matWater
        );
        waterCol.position.set(sightX, yLow + 0.04 * S, sightZ);
        const glassTube = markNamedPart(makeMesh(
            'boiler_sight_glass',
            makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, sightH], [0, sightH]], 12),
            matGlass,
            false
        ));
        glassTube.position.set(sightX, yLow + 0.04 * S, sightZ);
        animGroup.add(waterCol, glassTube);

        // Brass steam whistle perched on upper elbow
        const whistleGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.026 * S, 0.05 * S], [0.044 * S, 0.065 * S],
            [0.044 * S, 0.20 * S], [0.028 * S, 0.23 * S], [0, 0.24 * S]
        ], 12);
        const whistle = markNamedPart(makeMesh('boiler_steam_whistle', whistleGeo, matBrass));
        whistle.position.set(manX, yHigh + 0.02 * S, 0.08 * S);
        animGroup.add(whistle);
        whistleGeo.dispose();
    }

    // 12. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rDrum + 0.155 * S), L.portY, -0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rDrum + 0.155 * S, L.portY, -0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    if (L.hasChimneyStack) {
        addSocket('vfx_exhaust', animGroup, [-0.34 * S, L.stackTopY + 0.10 * S, -0.34 * S], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });
    } else {
        addSocket('vfx_exhaust', animGroup, [0, L.domeTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });
    }

    addAutoCollider([plinth, boilerDrum, steamDome, fireboxFrame], { name: 'col_boiler_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (stackMeshes.length > 0) {
        addAutoCollider(stackMeshes, { name: 'col_boiler_chimney', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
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
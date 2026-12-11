// Asset: brass_gear_orrery | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Stepped walnut-and-iron plinth, concentric meshing brass gears, articulated planetary arms, glowing solar core, optional armillary rings.

export const meta = {
    id: 'brass_gear_orrery',
    name: 'Brass Gear Orrery',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'celestial_orrery'],
    sceneTags: ['orrery', 'brass', 'gear', 'steampunk', 'clockwork', 'astronomy', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'antique_brass', options: ['antique_brass', 'oxidized_copper', 'obsidian_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 16, min: 12, max: 24, step: 4 },
        planetCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasArmillaryRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Antique Brass Orrery', values: { colorway: 'antique_brass', accentColor: '', teethCount: 16, planetCount: 3, hasArmillaryRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desk Orrery', values: { colorway: 'oxidized_copper', accentColor: '', teethCount: 12, planetCount: 2, hasArmillaryRings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 4-Planet Observatory', values: { colorway: 'obsidian_gilt', accentColor: '', teethCount: 24, planetCount: 4, hasArmillaryRings: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Aether Illumination', values: { colorway: 'antique_brass', accentColor: '#00E5FF', teethCount: 16, planetCount: 4, hasArmillaryRings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Copper Clockwork', values: { colorway: 'oxidized_copper', accentColor: '#FF9E2C', teethCount: 20, planetCount: 3, hasArmillaryRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steampunk_steam_pressure_boiler', 'brass_clockwork_astrolabe', 'aether_dynamo_generator', 'clockwork_pendulum_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['antique_brass', 'oxidized_copper', 'obsidian_gilt'], 'antique_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 12, 24, 16);
    const planetCount = clampInt(options.planetCount, 2, 4, 3);
    const hasArmillaryRings = options.hasArmillaryRings !== undefined ? Boolean(options.hasArmillaryRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, planetCount, hasArmillaryRings, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        antique_brass: {
            wood: '#6E4726', iron: '#343A42', brass: '#D4A24C', copper: '#B86E3E',
            slate: '#2A2F36', planetA: '#2F6FD6', planetB: '#C95B42', glow: '#FF9E2C'
        },
        oxidized_copper: {
            wood: '#5A3A22', iron: '#2F383C', brass: '#C78A52', copper: '#4A8B7C',
            slate: '#252B2E', planetA: '#3B8C5A', planetB: '#D4A24C', glow: '#00E5FF'
        },
        obsidian_gilt: {
            wood: '#3A2E2A', iron: '#22262E', brass: '#E2B857', copper: '#9C6B3F',
            slate: '#1C2028', planetA: '#6E4BC9', planetB: '#3A9BD6', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.antique_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, teethCount, planetCount, hasArmillaryRings,
        footH: 0.045 * S,
        plinthBotY: 0.045 * S,
        plinthH: 0.16 * S,
        plinthTopY: 0.205 * S,
        rPlinthBot: 0.54 * S,
        rPlinthTop: 0.45 * S,
        deckY: 0.46 * S,
        deckThick: 0.048 * S,
        rDeck: 0.48 * S,
        portY: 0.33 * S,
        gear1Y: 0.56 * S,
        gear2Y: 0.68 * S,
        gear3Y: 0.80 * S,
        rMainGear: 0.33 * S,
        rMidGear: 0.25 * S,
        rTopGear: 0.19 * S,
        sunY: 1.02 * S,
        rSun: 0.125 * S,
        rArmillary: 0.64 * S,
        crankY: 0.33 * S,
        crankZ: 0.42 * S,
        rCrankGear: 0.12 * S
    });

    const matSlate = makeMat('mat_orrery_slate', 'stone_mineral', { color: pal.slate, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matWood = makeMat('mat_orrery_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.04, microKind: 'wood' });
    const matIron = makeMat('mat_orrery_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_orrery_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrassGearY = makeMat('mat_orrery_gear_y', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matCopperGearZ = makeMat('mat_orrery_gear_z', 'metal_hardware', { color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z' });
    const matCopper = makeMat('mat_orrery_copper', 'metal_hardware', { color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matPlanetA = makeMat('mat_orrery_planet_a', 'primary_surface', { color: pal.planetA, roughness: 0.34, metalness: 0.14 });
    const matPlanetB = makeMat('mat_orrery_planet_b', 'secondary_trim', { color: pal.planetB, roughness: 0.38, metalness: 0.12 });
    const matGlass = makeMat('mat_orrery_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matSunCore = makeMat('mat_orrery_sun_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orrery_slate) matByName.mat_orrery_slate.color.set(p.slate);
        if (matByName.mat_orrery_wood) matByName.mat_orrery_wood.color.set(p.wood);
        if (matByName.mat_orrery_iron) matByName.mat_orrery_iron.color.set(p.iron);
        if (matByName.mat_orrery_brass) matByName.mat_orrery_brass.color.set(p.brass);
        if (matByName.mat_orrery_gear_y) matByName.mat_orrery_gear_y.color.set(p.brass);
        if (matByName.mat_orrery_gear_z) matByName.mat_orrery_gear_z.color.set(p.copper);
        if (matByName.mat_orrery_copper) matByName.mat_orrery_copper.color.set(p.copper);
        if (matByName.mat_orrery_planet_a) matByName.mat_orrery_planet_a.color.set(p.planetA);
        if (matByName.mat_orrery_planet_b) matByName.mat_orrery_planet_b.color.set(p.planetB);
        if (matByName.mat_orrery_sun_core) {
            matByName.mat_orrery_sun_core.color.set(g);
            setDayEmissive(matByName.mat_orrery_sun_core, g, 0.38);
            setNightEmissive(matByName.mat_orrery_sun_core, g, 1.65);
        }
    });

    // 1. Stepped Walnut & Slate Plinth with 4 Sculpted Claw Feet
    const footPadGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.092 * S, 0.022 * S], [0.072 * S, L.footH], [0, L.footH]
    ], 12);
    const clawGeo = makeRoundedBox(0.08 * S, 0.095 * S, 0.14 * S, 0.018 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const fx = Math.cos(ang) * (L.rPlinthBot * 0.86);
        const fz = Math.sin(ang) * (L.rPlinthBot * 0.86);
        const foot = makeMesh(`orrery_foot_pad_${i + 1}`, footPadGeo, matSlate);
        foot.position.set(fx, 0, fz);
        animGroup.add(foot);

        const claw = makeMesh(`orrery_claw_bracket_${i + 1}`, clawGeo, matIron);
        claw.position.set(Math.cos(ang) * (L.rPlinthBot * 0.78), L.plinthBotY + 0.025 * S, Math.sin(ang) * (L.rPlinthBot * 0.78));
        claw.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(claw);
    }
    footPadGeo.dispose();
    clawGeo.dispose();

    const plinthGeo = makeLatheProfile([
        [0, L.plinthBotY],
        [L.rPlinthBot, L.plinthBotY],
        [L.rPlinthBot, L.plinthBotY + 0.045 * S],
        [L.rPlinthBot * 0.91, L.plinthBotY + 0.085 * S],
        [L.rPlinthTop * 1.04, L.plinthTopY - 0.03 * S],
        [L.rPlinthTop, L.plinthTopY],
        [0, L.plinthTopY]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('orrery_walnut_plinth', plinthGeo, matWood));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthRimGeo = new THREE.TorusGeometry(L.rPlinthTop * 0.98, 0.016 * S, 8, 28);
    plinthRimGeo.rotateX(Math.PI * 0.5);
    const plinthRim = makeMesh('orrery_plinth_brass_rim', plinthRimGeo, matBrass);
    plinthRim.position.y = L.plinthTopY + 0.004 * S;
    animGroup.add(plinthRim);
    plinthRimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rv = makeMesh(`orrery_plinth_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(Math.cos(ang) * (L.rPlinthBot * 0.92), L.plinthBotY + 0.068 * S, Math.sin(ang) * (L.rPlinthBot * 0.92));
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // 2. Central Clockwork Gearbox Drum, 4 Brass Pillars & Upper Ecliptic Deck
    const drumGeo = makeLatheProfile([
        [0, L.plinthTopY - 0.015 * S],
        [0.24 * S, L.plinthTopY - 0.015 * S],
        [0.25 * S, L.plinthTopY + 0.04 * S],
        [0.21 * S, L.portY],
        [0.24 * S, L.deckY - 0.03 * S],
        [0.22 * S, L.deckY + 0.015 * S],
        [0, L.deckY + 0.015 * S]
    ], 20);
    const gearboxDrum = markNamedPart(makeMesh('orrery_gearbox_drum', drumGeo, matIron));
    animGroup.add(gearboxDrum);
    drumGeo.dispose();

    const pillarGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.035 * S],
        [0.028 * S, 0.055 * S], [0.034 * S, 0.14 * S],
        [0.028 * S, 0.22 * S], [0.044 * S, 0.245 * S],
        [0.044 * S, 0.28 * S], [0, 0.28 * S]
    ], 12);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const pillar = makeMesh(`orrery_brass_pillar_${i + 1}`, pillarGeo, matBrass);
        pillar.position.set(Math.cos(ang) * (L.rPlinthTop * 0.80), L.plinthTopY - 0.012 * S, Math.sin(ang) * (L.rPlinthTop * 0.80));
        animGroup.add(pillar);
    }
    pillarGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, L.deckY],
        [L.rDeck, L.deckY],
        [L.rDeck, L.deckY + L.deckThick],
        [L.rDeck * 0.94, L.deckY + L.deckThick + 0.012 * S],
        [0, L.deckY + L.deckThick + 0.012 * S]
    ], 28);
    const eclipticDeck = markNamedPart(makeMesh('orrery_ecliptic_deck', deckGeo, matSlate));
    animGroup.add(eclipticDeck);
    deckGeo.dispose();

    const deckRimGeo = new THREE.TorusGeometry(L.rDeck * 0.99, 0.018 * S, 8, 32);
    deckRimGeo.rotateX(Math.PI * 0.5);
    const deckRim = makeMesh('orrery_deck_brass_bezel', deckRimGeo, matBrass);
    deckRim.position.y = L.deckY + L.deckThick + 0.008 * S;
    animGroup.add(deckRim);
    deckRimGeo.dispose();

    // 512px Circular Zodiac & Degree Dial Decal mounted on Upper Ecliptic Deck (+Y)
    const matZodiacDecal = makeCanvasDecal('mat_orrery_zodiac_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        ctx2d.fillStyle = '#1D222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rMax * 0.94, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.lineWidth = 3;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rMax * 0.74, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rMax * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t < 36; t++) {
            const a = (t / 36) * Math.PI * 2;
            const rIn = (t % 3 === 0) ? rMax * 0.74 : rMax * 0.85;
            ctx2d.lineWidth = (t % 3 === 0) ? 4 : 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
            ctx2d.lineTo(cx + Math.cos(a) * rMax * 0.94, cy + Math.sin(a) * rMax * 0.94);
            ctx2d.stroke();
        }
        const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
        ctx2d.fillStyle = '#F2D388';
        ctx2d.font = 'bold 26px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2 - Math.PI * 0.5;
            const nx = cx + Math.cos(a) * (rMax * 0.84);
            const ny = cy + Math.sin(a) * (rMax * 0.84);
            ctx2d.fillText(numerals[k], nx, ny, 38);
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.45, metalness: 0.25 });
    const dialDia = L.rDeck * 1.72;
    mountSurfaceDecal('orrery_zodiac_dial_decal', eclipticDeck, matZodiacDecal, [dialDia, dialDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Twin Side Flanged Aether/Steam Ports (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.075 * S, 0.14 * S],
        [0.105 * S, 0.14 * S], [0.105 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`orrery_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.21 * S, L.portY, 0);
        animGroup.add(portMesh);
        const collar = makeMesh(`orrery_pipe_collar_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.088 * S, 0.012 * S, 8, 16), matBrass);
        collar.rotation.y = Math.PI * 0.5;
        collar.position.set(sgn * 0.35 * S, L.portY, 0);
        animGroup.add(collar);
    }
    flangeGeo.dispose();

    // 4. Asymmetric Hero Details: Rear-Left Pressure Gauge Pod + Front Crank Drive Gear (Z-axis)
    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.055 * S], [0.086 * S, 0.068 * S], [0, 0.068 * S]
    ], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('orrery_pressure_gauge_pod', gaugeHousingGeo, matBrass));
    gaugePod.position.set(-0.23 * S, L.portY + 0.02 * S, -0.26 * S);
    gaugePod.rotation.y = Math.PI * 0.78;
    animGroup.add(gaugePod);
    gaugeHousingGeo.dispose();

    animGroup.add(makeStrutBetween('orrery_gauge_conduit', [-0.14 * S, L.portY, -0.14 * S], [-0.22 * S, L.portY + 0.02 * S, -0.25 * S], 0.022 * S, matCopper, { embed: 0.02 * S }));

    const matPressureGauge = makeCanvasDecal('mat_orrery_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4EBD6';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A2F36';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#2A2F36';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.74, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('orrery_pressure_gauge_face', gaugePod, matPressureGauge, [0.145 * S, 0.145 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: gaugePod
    });

    // Front Z-axis Crank Drive Shaft & Gear (radial_z AO)
    animGroup.add(makeStrutBetween('orrery_crank_axle_housing', [0, L.crankY, 0.18 * S], [0, L.crankY, L.crankZ - 0.02 * S], 0.036 * S, matIron, { embed: 0.02 * S }));
    const crankGearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.crankY, L.crankZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crankCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rCrankGear, L.rCrankGear * 0.76, 0.46), 0.042 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    crankGearPivot.add(markNamedPart(makeMesh('orrery_crank_gear', crankCogGeo, matCopperGearZ)));
    crankCogGeo.dispose();
    const crankHubGeo = makeLatheProfile([[0, -0.036 * S], [0.042 * S, -0.036 * S], [0.042 * S, 0.036 * S], [0, 0.036 * S]], 10);
    crankHubGeo.rotateX(Math.PI * 0.5);
    crankGearPivot.add(makeMesh('orrery_crank_hub', crankHubGeo, matBrass));
    crankHubGeo.dispose();

    // 5. Central Vertical Spindle & Glowing Solar Core (core_pivot)
    const spindleGeo = makeLatheProfile([
        [0, L.deckY + L.deckThick],
        [0.088 * S, L.deckY + L.deckThick],
        [0.072 * S, L.gear1Y],
        [0.062 * S, L.gear2Y],
        [0.050 * S, L.gear3Y],
        [0.036 * S, L.sunY - L.rSun - 0.02 * S],
        [0.075 * S, L.sunY - L.rSun + 0.01 * S],
        [0, L.sunY - L.rSun + 0.01 * S]
    ], 16);
    const centralSpindle = markNamedPart(makeMesh('orrery_central_spindle', spindleGeo, matBrass));
    animGroup.add(centralSpindle);
    spindleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.sunY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sunSphere = markNamedPart(makeMesh('orrery_solar_orb', new THREE.SphereGeometry(L.rSun, 18, 14), matSunCore, false));
    corePivot.add(sunSphere);
    const sunHaloRing = makeMesh('orrery_solar_equator_ring', new THREE.TorusGeometry(L.rSun * 1.24, 0.011 * S, 8, 24), matBrass);
    sunHaloRing.rotation.x = Math.PI * 0.5;
    corePivot.add(sunHaloRing);
    const sunGlassDome = makeMesh('orrery_solar_glass_shell', new THREE.SphereGeometry(L.rSun * 1.12, 16, 12), matGlass, false);
    corePivot.add(sunGlassDome);

    // 6. Concentric Y-Axis Meshing Gear Train & Balanced Planetary Arms
    // Tier 1: rotor_pivot (Main Brass Cog + Planet 1 + Opposite Counterweight Finial)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.gear1Y, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(L.teethCount, L.rMainGear, L.rMainGear * 0.82, 0.46), 0.046 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('orrery_main_brass_gear', mainCogGeo, matBrassGearY)));
    mainCogGeo.dispose();

    const p1OrbitR = 0.26 * S;
    const p1LiftY = 0.28 * S;
    const arm1Geo = makeTaperedTube([[0.06 * S, 0, 0], [p1OrbitR * 0.65, 0.03 * S, 0], [p1OrbitR, 0.08 * S, 0], [p1OrbitR, p1LiftY, 0]], [0.018 * S, 0.015 * S, 0.013 * S, 0.011 * S], 14, 8);
    rotorPivot.add(makeMesh('orrery_planet1_arm', arm1Geo, matBrass));
    arm1Geo.dispose();
    const p1Sphere = markNamedPart(makeMesh('orrery_planet1_orb', new THREE.SphereGeometry(0.052 * S, 14, 10), matPlanetB));
    p1Sphere.position.set(p1OrbitR, p1LiftY + 0.036 * S, 0);
    rotorPivot.add(p1Sphere);

    const cw1Geo = makeTaperedTube([[-0.06 * S, 0, 0], [-p1OrbitR * 0.72, 0.02 * S, 0], [-p1OrbitR * 0.92, 0.06 * S, 0]], [0.016 * S, 0.013 * S, 0.010 * S], 10, 8);
    rotorPivot.add(makeMesh('orrery_tier1_counterweight_arm', cw1Geo, matCopper));
    cw1Geo.dispose();
    const cw1Bulb = makeMesh('orrery_tier1_counterweight_finial', new THREE.SphereGeometry(0.034 * S, 10, 8), matBrass);
    cw1Bulb.position.set(-p1OrbitR * 0.92, 0.075 * S, 0);
    rotorPivot.add(cw1Bulb);

    // Tier 2: ring_inner_pivot (Counter-Rotating Gear + Planet 2 Ringed World + Optional Planet 3)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.gear2Y, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -7.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const midTeeth = Math.max(8, L.teethCount - 4);
    const midCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(midTeeth, L.rMidGear, L.rMidGear * 0.80, 0.46), 0.042 * S, 0.007 * S, { axis: 'y', bevelSegments: 1 }));
    ringInnerPivot.add(markNamedPart(makeMesh('orrery_mid_brass_gear', midCogGeo, matBrassGearY)));
    midCogGeo.dispose();

    const p2OrbitR = 0.38 * S;
    const p2LiftY = 0.26 * S;
    const arm2Geo = makeTaperedTube([[0, 0, 0.05 * S], [0, 0.03 * S, p2OrbitR * 0.65], [0, 0.09 * S, p2OrbitR], [0, p2LiftY, p2OrbitR]], [0.017 * S, 0.014 * S, 0.012 * S, 0.010 * S], 14, 8);
    ringInnerPivot.add(makeMesh('orrery_planet2_arm', arm2Geo, matBrass));
    arm2Geo.dispose();
    const p2Sphere = markNamedPart(makeMesh('orrery_planet2_orb', new THREE.SphereGeometry(0.068 * S, 14, 10), matPlanetA));
    p2Sphere.position.set(0, p2LiftY + 0.048 * S, p2OrbitR);
    ringInnerPivot.add(p2Sphere);
    const p2RingGeo = new THREE.TorusGeometry(0.108 * S, 0.011 * S, 8, 22);
    p2RingGeo.rotateX(Math.PI * 0.5);
    const p2Ring = makeMesh('orrery_planet2_saturn_ring', p2RingGeo, matBrass);
    p2Ring.position.copy(p2Sphere.position);
    p2Ring.rotation.z = 0.32;
    ringInnerPivot.add(p2Ring);
    p2RingGeo.dispose();

    if (L.planetCount >= 3) {
        const p3OrbitR = 0.35 * S;
        const p3LiftY = 0.22 * S;
        const arm3Geo = makeTaperedTube([[0, 0, -0.05 * S], [0, 0.02 * S, -p3OrbitR * 0.65], [0, 0.08 * S, -p3OrbitR], [0, p3LiftY, -p3OrbitR]], [0.016 * S, 0.013 * S, 0.011 * S, 0.010 * S], 14, 8);
        ringInnerPivot.add(makeMesh('orrery_planet3_arm', arm3Geo, matCopper));
        arm3Geo.dispose();
        const p3Sphere = markNamedPart(makeMesh('orrery_planet3_orb', new THREE.SphereGeometry(0.056 * S, 14, 10), matPlanetB));
        p3Sphere.position.set(0, p3LiftY + 0.042 * S, -p3OrbitR);
        ringInnerPivot.add(p3Sphere);
        const moonStrut = makeStrutBetween('orrery_planet3_moon_arm', [0, p3LiftY + 0.042 * S, -p3OrbitR], [0.095 * S, p3LiftY + 0.088 * S, -p3OrbitR], 0.007 * S, matBrass, { embed: 0.01 * S });
        ringInnerPivot.add(moonStrut);
        const moonOrb = makeMesh('orrery_planet3_moon', new THREE.SphereGeometry(0.022 * S, 10, 8), matBrass);
        moonOrb.position.set(0.095 * S, p3LiftY + 0.088 * S, -p3OrbitR);
        ringInnerPivot.add(moonOrb);
    } else {
        const cw2Geo = makeTaperedTube([[0, 0, -0.05 * S], [0, 0.03 * S, -p2OrbitR * 0.78]], [0.015 * S, 0.011 * S], 10, 8);
        ringInnerPivot.add(makeMesh('orrery_tier2_counterweight_arm', cw2Geo, matCopper));
        cw2Geo.dispose();
        const cw2Bulb = makeMesh('orrery_tier2_counterweight_finial', new THREE.SphereGeometry(0.036 * S, 10, 8), matBrass);
        cw2Bulb.position.set(0, 0.035 * S, -p2OrbitR * 0.78);
        ringInnerPivot.add(cw2Bulb);
    }

    // Tier 3: ring_outer_pivot (Upper Gear + Optional Planet 4 & Counterweight)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.gear3Y, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const topTeeth = Math.max(8, L.teethCount - 6);
    const topCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(topTeeth, L.rTopGear, L.rTopGear * 0.78, 0.46), 0.038 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 }));
    ringOuterPivot.add(markNamedPart(makeMesh('orrery_top_brass_gear', topCogGeo, matBrassGearY)));
    topCogGeo.dispose();

    if (L.planetCount >= 4) {
        const p4OrbitR = 0.45 * S;
        const p4LiftY = 0.24 * S;
        const arm4Geo = makeTaperedTube([[-0.04 * S, 0, 0], [-p4OrbitR * 0.65, 0.04 * S, 0], [-p4OrbitR, 0.11 * S, 0], [-p4OrbitR, p4LiftY, 0]], [0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S], 14, 8);
        ringOuterPivot.add(makeMesh('orrery_planet4_arm', arm4Geo, matBrass));
        arm4Geo.dispose();
        const p4Sphere = markNamedPart(makeMesh('orrery_planet4_orb', new THREE.SphereGeometry(0.060 * S, 14, 10), matPlanetA));
        p4Sphere.position.set(-p4OrbitR, p4LiftY + 0.044 * S, 0);
        ringOuterPivot.add(p4Sphere);

        const cw4Geo = makeTaperedTube([[0.04 * S, 0, 0], [p4OrbitR * 0.72, 0.05 * S, 0], [p4OrbitR * 0.90, 0.10 * S, 0]], [0.014 * S, 0.011 * S, 0.009 * S], 10, 8);
        ringOuterPivot.add(makeMesh('orrery_tier3_counterweight_arm', cw4Geo, matCopper));
        cw4Geo.dispose();
        const cw4Pointer = makeMesh('orrery_tier3_pointer_finial', new THREE.SphereGeometry(0.032 * S, 10, 8), matBrass);
        cw4Pointer.position.set(p4OrbitR * 0.90, 0.115 * S, 0);
        ringOuterPivot.add(cw4Pointer);
    } else {
        const collarCapGeo = makeLatheProfile([[0, -0.025 * S], [0.075 * S, -0.025 * S], [0.068 * S, 0.025 * S], [0, 0.025 * S]], 12);
        ringOuterPivot.add(makeMesh('orrery_top_gear_collar', collarCapGeo, matCopper));
        collarCapGeo.dispose();
    }

    // 7. Optional Outer Armillary Meridian & Ecliptic Cage (Strictly Outside Planetary Sweep)
    if (L.hasArmillaryRings) {
        const meridianGeo = new THREE.TorusGeometry(L.rArmillary, 0.020 * S, 10, 36);
        const meridianRing = markNamedPart(makeMesh('orrery_meridian_ring', meridianGeo, matBrass));
        meridianRing.position.set(0, L.sunY, 0);
        animGroup.add(meridianRing);

        const eclipticRingGeo = new THREE.TorusGeometry(L.rArmillary * 0.96, 0.016 * S, 8, 36);
        eclipticRingGeo.rotateX(Math.PI * 0.5);
        const eclipticBand = markNamedPart(makeMesh('orrery_ecliptic_band', eclipticRingGeo, matCopper));
        eclipticBand.position.set(0, L.sunY, 0);
        eclipticBand.rotation.z = 0.41;
        animGroup.add(eclipticBand);

        meridianGeo.dispose();
        eclipticRingGeo.dispose();

        // Twin curved support cradles anchoring the meridian ring cleanly to the ecliptic deck
        for (const sgn of [-1, 1]) {
            const cradle = makeTaperedTube([
                [sgn * (L.rDeck * 0.92), L.deckY + L.deckThick * 0.5, 0],
                [sgn * (L.rArmillary * 0.96), L.deckY + 0.18 * S, 0],
                [sgn * (L.rArmillary * 0.99), L.sunY - 0.14 * S, 0]
            ], [0.028 * S, 0.022 * S, 0.018 * S], 12, 8);
            animGroup.add(makeMesh(`orrery_armillary_cradle_${sgn > 0 ? 'l' : 'r'}`, cradle, matIron));
            cradle.dispose();
        }

        // Sculpted Brass Zenith Finial at Crown
        const finialGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.036 * S, 0.04 * S],
            [0.052 * S, 0.08 * S], [0.024 * S, 0.13 * S],
            [0.008 * S, 0.20 * S], [0, 0.21 * S]
        ], 12);
        const zenithFinial = markNamedPart(makeMesh('orrery_zenith_finial', finialGeo, matBrass));
        zenithFinial.position.set(0, L.sunY + L.rArmillary - 0.012 * S, 0);
        animGroup.add(zenithFinial);
        finialGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.39 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.39 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_solar_core', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, gearboxDrum, eclipticDeck], { name: 'col_orrery_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_orrery_envelope', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
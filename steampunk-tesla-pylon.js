// Asset: steampunk_tesla_pylon | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'steampunk_tesla_pylon',
    name: 'Steampunk Tesla Pylon',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_emitter'],
    sceneTags: ['steampunk', 'tesla', 'pylon', 'coil', 'generator', 'brass', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_brass', options: ['victorian_brass', 'aether_copper', 'iron_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilTiers: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasArcCage: { type: 'boolean', group: 'structure', default: true },
        hasCondenserTank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Victorian Brass Pylon',
            values: { colorway: 'victorian_brass', accentColor: '', coilTiers: 3, hasArcCage: true, hasCondenserTank: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Coil',
            values: { colorway: 'iron_foundry', accentColor: '', coilTiers: 2, hasArcCage: false, hasCondenserTank: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Aether Spire',
            values: { colorway: 'aether_copper', accentColor: '', coilTiers: 4, hasArcCage: true, hasCondenserTank: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overcharged Night Arc',
            values: { colorway: 'victorian_brass', accentColor: '#00E5FF', coilTiers: 3, hasArcCage: true, hasCondenserTank: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Foundry Bare Spire',
            values: { colorway: 'iron_foundry', accentColor: '#FF9E2C', coilTiers: 4, hasArcCage: false, hasCondenserTank: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['steampunk_aether_airship', 'steampunk_clockwork_automaton', 'steampunk_boiler_furnace', 'steampunk_brass_telegraph'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_brass', 'aether_copper', 'iron_foundry'], 'victorian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilTiers = clampInt(options.coilTiers, 2, 4, 3);
    const hasArcCage = options.hasArcCage !== undefined ? Boolean(options.hasArcCage) : true;
    const hasCondenserTank = options.hasCondenserTank !== undefined ? Boolean(options.hasCondenserTank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilTiers, hasArcCage, hasCondenserTank, nightMode, scale: S });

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
        victorian_brass: {
            iron: '#363C45',
            brass: '#D4A24C',
            copper: '#B8653A',
            ceramic: '#DCE2E8',
            base: '#282D34',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        aether_copper: {
            iron: '#2E3B3F',
            brass: '#C99646',
            copper: '#CC7142',
            ceramic: '#E5DFD2',
            base: '#232A2E',
            glass: '#9BE8E0',
            glow: '#FF9E2C'
        },
        iron_foundry: {
            iron: '#3E444D',
            brass: '#B69A64',
            copper: '#9E5838',
            ceramic: '#C8CFD6',
            base: '#22262C',
            glass: '#8BBCE0',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierStepH = 0.34 * S;
    const plinthH = 0.24 * S;
    const housingH = 0.66 * S;
    const housingTopY = plinthH + housingH;
    const coilStartY = housingTopY + 0.14 * S;
    const coilStackH = coilTiers * tierStepH;
    const rotorY = coilStartY + tierStepH * 0.52;
    const outerRingY = coilStartY + coilStackH - tierStepH * 0.42;
    const neckTopY = coilStartY + coilStackH + 0.18 * S;
    const crownY = neckTopY + 0.14 * S;
    const orbY = crownY + 0.28 * S;

    const L = strictLayout({
        S,
        coilTiers,
        plinthH,
        rPlinthBot: 0.92 * S,
        rPlinthTop: 0.78 * S,
        housingW: 0.96 * S,
        housingH,
        housingD: 0.88 * S,
        housingTopY,
        coilStartY,
        tierStepH,
        coilStackH,
        rColumn: 0.18 * S,
        rCoil: 0.31 * S,
        rInsulator: 0.37 * S,
        rotorY,
        rRotor: 0.46 * S,
        outerRingY,
        rOuterRing: 0.56 * S,
        rCage: 0.68 * S,
        neckTopY,
        crownY,
        rCrownMajor: 0.38 * S,
        rCrownTube: 0.11 * S,
        orbY,
        rOrb: 0.17 * S,
        portX: 0.64 * S,
        portY: plinthH + 0.34 * S,
        gearY: plinthH + 0.32 * S,
        gearZ: 0.54 * S,
        rGear: 0.17 * S,
        rTank: 0.17 * S,
        tankH: 0.68 * S,
        tankX: -0.62 * S,
        tankZ: -0.32 * S
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matBase = makeMat('mat_pylon_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_pylon_iron', 'primary_surface', {
        color: pal.iron,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matCeramic = makeMat('mat_pylon_ceramic', 'secondary_trim', {
        color: pal.ceramic,
        roughness: 0.42,
        metalness: 0.06,
        surfaceFinish: 'satin'
    });
    const matBrass = makeMat('mat_pylon_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matBrassSpinY = makeMat('mat_pylon_brass_spin_y', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matBrassSpinZ = makeMat('mat_pylon_brass_spin_z', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_pylon_copper', 'metal_hardware', {
        color: pal.copper,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_pylon_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        side: THREE.FrontSide,
        depthWrite: false,
        renderOrder: 12
    });
    const matGlow = makeMat('mat_pylon_plasma', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pylon_base) matByName.mat_pylon_base.color.set(p.base);
        if (matByName.mat_pylon_iron) matByName.mat_pylon_iron.color.set(p.iron);
        if (matByName.mat_pylon_ceramic) matByName.mat_pylon_ceramic.color.set(p.ceramic);
        if (matByName.mat_pylon_brass) matByName.mat_pylon_brass.color.set(p.brass);
        if (matByName.mat_pylon_brass_spin_y) matByName.mat_pylon_brass_spin_y.color.set(p.brass);
        if (matByName.mat_pylon_brass_spin_z) matByName.mat_pylon_brass_spin_z.color.set(p.brass);
        if (matByName.mat_pylon_copper) matByName.mat_pylon_copper.color.set(p.copper);
        if (matByName.mat_pylon_glass) matByName.mat_pylon_glass.color.set(p.glass);
        if (matByName.mat_pylon_plasma) {
            matByName.mat_pylon_plasma.color.set(g);
            setDayEmissive(matByName.mat_pylon_plasma, g, 0.38);
            setNightEmissive(matByName.mat_pylon_plasma, g, 1.65);
        }
    });

    const baseGroup = new THREE.Group();
    const towerGroup = new THREE.Group();
    animGroup.add(baseGroup, towerGroup);

    // 1. Stepped Octagonal Foundation Plinth & Anchor Feet
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.48],
        [L.rPlinthTop + 0.04 * S, L.plinthH * 0.56],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('pylon_foundation_plinth', plinthGeo, matBase));
    baseGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.025 * S, 2, smooth));
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.045 * S], [0.024 * S, 0.055 * S], [0, 0.055 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fx = Math.cos(ang) * (L.rPlinthBot - 0.10 * S);
        const fz = Math.sin(ang) * (L.rPlinthBot - 0.10 * S);
        const foot = makeMesh(`pylon_anchor_foot_${i + 1}`, footGeo, matIron);
        foot.position.set(fx, 0.07 * S, fz);
        foot.rotation.y = -ang;
        baseGroup.add(foot);
        const bolt = makeMesh(`pylon_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(fx, 0.135 * S, fz);
        baseGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 2. Main Generator Housing Pedestal
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.045 * S, 2, smooth, 0.92));
    const housingMesh = markNamedPart(makeMesh('pylon_generator_housing', housingGeo, matIron));
    housingMesh.position.set(0, L.plinthH + L.housingH * 0.5 - 0.015 * S, 0);
    baseGroup.add(housingMesh);
    housingGeo.dispose();

    const collarDeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.48 * S, 0],
        [0.48 * S, 0.08 * S],
        [0.42 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 12));
    const collarDeck = markNamedPart(makeMesh('pylon_upper_collar_deck', collarDeckGeo, matBrass));
    collarDeck.position.set(0, L.housingTopY - 0.02 * S, 0);
    baseGroup.add(collarDeck);
    collarDeckGeo.dispose();

    // Front Recessed Control Box + Circular Pressure Gauge (+Z)
    const consoleGeo = makeRecessedPanel(0.56 * S, 0.34 * S, 0.12 * S, 0.05 * S, 0.04 * S, 0.012 * S, { upAxis: '+z' });
    const consoleMesh = markNamedPart(makeMesh('pylon_front_console', consoleGeo, matIron));
    consoleMesh.position.set(-0.14 * S, L.plinthH + 0.36 * S, L.housingD * 0.5 + 0.025 * S);
    baseGroup.add(consoleMesh);
    consoleGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, 0],
        [0.12 * S, 0],
        [0.12 * S, 0.036 * S],
        [0.105 * S, 0.045 * S],
        [0, 0.045 * S]
    ], 16);
    bezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = markNamedPart(makeMesh('pylon_gauge_bezel', bezelGeo, matBrass));
    gaugeBezel.position.set(-0.24 * S, L.plinthH + 0.37 * S, L.housingD * 0.5 + 0.045 * S);
    baseGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_pylon_voltage_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F3EAD8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B241E';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#2B241E';
            ctx2d.lineWidth = t % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B241E';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', w * 0.5, h * 0.78, w * 0.4);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: '#FFF6E5',
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });
    mountSurfaceDecal('pylon_voltage_gauge', gaugeBezel, matGauge, [0.17 * S, 0.17 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: baseGroup
    });

    // Status Lamp on Front Console
    const lampCapGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.042 * S, 0.045 * S], [0, 0.045 * S]], 10);
    const lampBase = makeMesh('pylon_status_lamp_base', lampCapGeo, matBrass);
    lampBase.position.set(0.03 * S, L.plinthH + 0.54 * S, L.housingD * 0.5 + 0.02 * S);
    lampBase.rotation.x = Math.PI * 0.5;
    const lampBulb = makeMesh('pylon_status_lamp_bulb', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    lampBulb.position.set(0.03 * S, L.plinthH + 0.54 * S, L.housingD * 0.5 + 0.07 * S);
    baseGroup.add(lampBase, lampBulb);
    lampCapGeo.dispose();

    // Front Auxiliary Brass Drive Gear (Z-Axis Rotary)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.24 * S, L.gearY, L.gearZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const frontCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.46), 0.065 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('pylon_front_drive_gear', frontCogGeo, matBrassSpinZ)));
    frontCogGeo.dispose();
    const frontHubGeo = makeLatheProfile([[0, -0.09 * S], [0.065 * S, -0.09 * S], [0.065 * S, 0.055 * S], [0.045 * S, 0.075 * S], [0, 0.075 * S]], 10);
    frontHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('pylon_front_gear_hub', frontHubGeo, matIron));
    frontHubGeo.dispose();

    // Rear Cooling Louvers & Hazard Nameplate (-Z Back-3/4 Polish)
    const finGeo = makeRoundedBox(0.64 * S, 0.038 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`pylon_rear_cooling_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(0, L.plinthH + 0.14 * S + f * 0.095 * S, -L.housingD * 0.5 - 0.015 * S);
        baseGroup.add(fin);
    }
    finGeo.dispose();

    const matPlate = makeCanvasDecal('mat_pylon_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH AETHER', w * 0.5, h * 0.48, w * 0.84);
        ctx2d.fillStyle = '#E8C57B';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('MK-IV PYLON', w * 0.5, h * 0.78, w * 0.84);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('pylon_rear_nameplate', housingMesh, matPlate, [0.38 * S, 0.16 * S], {
        face: '-z',
        offsetUV: [0, 0.20 * S],
        surfaceOffset: 0.005 * S,
        parent: baseGroup
    });

    // Side Flanged Steam/Conduit Pipe Ports (+X / -X)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.16 * S, 0],
        [0.16 * S, 0.045 * S],
        [0.125 * S, 0.045 * S],
        [0.125 * S, 0.17 * S],
        [0.155 * S, 0.17 * S],
        [0.155 * S, 0.21 * S],
        [0, 0.21 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`pylon_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.housingW * 0.5 - 0.03 * S), L.portY, 0);
        baseGroup.add(port);
    }
    flangeGeo.dispose();

    // Asymmetric Copper Steam Condenser Tank (-X, -Z, strictly below rotor sweep)
    if (hasCondenserTank) {
        const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rTank * 0.88, 0],
            [L.rTank, 0.06 * S],
            [L.rTank, L.tankH - 0.10 * S],
            [L.rTank * 0.86, L.tankH - 0.02 * S],
            [L.rTank * 0.36, L.tankH + 0.04 * S],
            [L.rTank * 0.36, L.tankH + 0.11 * S],
            [0, L.tankH + 0.11 * S]
        ], lodSeg(16, 12)));
        const tankMesh = markNamedPart(makeMesh('pylon_condenser_tank', tankGeo, matCopper));
        tankMesh.position.set(L.tankX, L.plinthH - 0.02 * S, L.tankZ);
        baseGroup.add(tankMesh);
        tankGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.016 * S, 8, 16);
        bandGeo.rotateX(Math.PI * 0.5);
        for (const by of [0.18 * S, 0.44 * S]) {
            const band = makeMesh(`pylon_tank_band_${by > 0.3 * S ? 'top' : 'bot'}`, bandGeo, matBrass);
            band.position.set(L.tankX, L.plinthH + by, L.tankZ);
            baseGroup.add(band);
        }
        bandGeo.dispose();

        const conduitGeo = makeTaperedTube([
            [L.tankX, L.plinthH + L.tankH + 0.04 * S, L.tankZ],
            [L.tankX * 0.72, L.plinthH + L.tankH + 0.16 * S, L.tankZ * 0.68],
            [-0.28 * S, L.housingTopY + 0.02 * S, -0.18 * S]
        ], 0.036 * S, 12, 8);
        baseGroup.add(makeMesh('pylon_tank_conduit', conduitGeo, matCopper));
        conduitGeo.dispose();
    }

    // 3. Central Pylon Column, Ceramic Insulators & Copper Coil Tiers
    const colGeo = makeLatheProfile([
        [0, L.housingTopY - 0.04 * S],
        [L.rColumn * 1.18, L.housingTopY - 0.04 * S],
        [L.rColumn, L.coilStartY],
        [L.rColumn * 0.86, L.neckTopY + 0.06 * S],
        [0, L.neckTopY + 0.06 * S]
    ], lodSeg(14, 10));
    towerGroup.add(markNamedPart(makeMesh('pylon_central_column', colGeo, matIron)));
    colGeo.dispose();

    const coilGeo = makeLatheProfile([
        [0, -0.095 * S],
        [L.rCoil * 0.92, -0.095 * S],
        [L.rCoil, -0.06 * S],
        [L.rCoil, 0.06 * S],
        [L.rCoil * 0.92, 0.095 * S],
        [0, 0.095 * S]
    ], lodSeg(18, 12));
    const insulGeo = makeLatheProfile([
        [0, -0.042 * S],
        [L.rInsulator * 0.82, -0.042 * S],
        [L.rInsulator, -0.015 * S],
        [L.rInsulator, 0.015 * S],
        [L.rInsulator * 0.82, 0.042 * S],
        [0, 0.042 * S]
    ], lodSeg(18, 12));
    for (let t = 0; t < L.coilTiers; t++) {
        const ty = L.coilStartY + t * L.tierStepH + 0.14 * S;
        const shrink = 1.0 - t * 0.06;
        const coil = makeMesh(`pylon_copper_coil_${t + 1}`, coilGeo, matCopper);
        coil.position.set(0, ty, 0);
        coil.scale.set(shrink, 1, shrink);
        towerGroup.add(coil);

        const insul = makeMesh(`pylon_ceramic_insulator_${t + 1}`, insulGeo, matCeramic);
        insul.position.set(0, ty + 0.15 * S, 0);
        insul.scale.set(shrink, 1, shrink);
        towerGroup.add(insul);
    }
    coilGeo.dispose();
    insulGeo.dispose();

    // 4 Angled Buttress Struts from Plinth to Upper Collar
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const pA = [Math.cos(ang) * 0.66 * S, L.plinthH - 0.02 * S, Math.sin(ang) * 0.66 * S];
        const pB = [Math.cos(ang) * 0.36 * S, L.housingTopY + 0.04 * S, Math.sin(ang) * 0.36 * S];
        makeStrutBetween(`pylon_buttress_strut_${i + 1}`, pA, pB, [0.042 * S, 0.032 * S], matIron, { embed: 0.02 * S, radialSeg: 8, parent: baseGroup });
    }

    // 4. Primary Y-Axis Rotating Brass Dynamo Rotor (Centered at [0, rotorY, 0], aoAxis: 'radial_y')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(14, L.rRotor, L.rRotor * 0.84, 0.44), 0.065 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('pylon_dynamo_rotor_gear', rotorCogGeo, matBrassSpinY)));
    rotorCogGeo.dispose();

    const paddleGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.045 * S, 0.012 * S, 1, 2.5);
    for (let p = 0; p < 4; p++) {
        const a = p * Math.PI * 0.5;
        const pad = makeMesh(`pylon_rotor_electrode_${p + 1}`, paddleGeo, matBrassSpinY);
        pad.position.set(Math.cos(a) * (L.rRotor - 0.04 * S), 0.045 * S, Math.sin(a) * (L.rRotor - 0.04 * S));
        pad.rotation.y = -a;
        rotorPivot.add(pad);
    }
    paddleGeo.dispose();

    // 5. Optional Counter-Rotating Induction Ring, Arrester Cage & Plasma Arcs
    if (hasArcCage) {
        const outerRingPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.outerRingY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const outerTorGeo = new THREE.TorusGeometry(L.rOuterRing, 0.028 * S, 8, lodSeg(24, 16));
        outerTorGeo.rotateX(Math.PI * 0.5);
        outerRingPivot.add(markNamedPart(makeMesh('pylon_induction_ring', outerTorGeo, matBrassSpinY)));
        outerTorGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rOuterRing * 1.92, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.5);
        const spA = makeMesh('pylon_ring_spoke_a', spokeGeo, matBrassSpinY);
        const spB = makeMesh('pylon_ring_spoke_b', spokeGeo, matBrassSpinY);
        spB.rotation.y = Math.PI * 0.5;
        outerRingPivot.add(spA, spB);
        spokeGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
        for (let n = 0; n < 4; n++) {
            const a = n * Math.PI * 0.5 + Math.PI * 0.25;
            const node = makeMesh(`pylon_ring_emitter_${n + 1}`, nodeGeo, matGlow, false);
            node.position.set(Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing);
            outerRingPivot.add(node);
        }
        nodeGeo.dispose();

        // 3 Arrester Cage Ribs strictly outside rOuterRing sweep (rCage = 0.68 * S)
        for (let r = 0; r < 3; r++) {
            const a = r * ((Math.PI * 2) / 3) + Math.PI / 6;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const ribPts = [
                [ca * 0.44 * S, L.housingTopY + 0.02 * S, sa * 0.44 * S],
                [ca * L.rCage, L.rotorY, sa * L.rCage],
                [ca * L.rCage, L.outerRingY, sa * L.rCage],
                [ca * (L.rCrownMajor + 0.04 * S), L.crownY - 0.02 * S, sa * (L.rCrownMajor + 0.04 * S)]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.034 * S, 0.030 * S, 0.026 * S, 0.024 * S], 14, 8);
            towerGroup.add(makeMesh(`pylon_arrester_rib_${r + 1}`, ribGeo, matIron));
            ribGeo.dispose();
        }
    }

    // 6. Spun-Brass Toroidal Capacitor Crown & Core Pivot Plasma Emitter
    const neckCapGeo = makeLatheProfile([
        [0, L.neckTopY - 0.04 * S],
        [0.24 * S, L.neckTopY - 0.04 * S],
        [0.28 * S, L.neckTopY + 0.06 * S],
        [0.22 * S, L.crownY],
        [0, L.crownY]
    ], 14);
    towerGroup.add(makeMesh('pylon_crown_neck', neckCapGeo, matBrass));
    neckCapGeo.dispose();

    const crownTorusGeo = new THREE.TorusGeometry(L.rCrownMajor, L.rCrownTube, 12, lodSeg(26, 18));
    crownTorusGeo.rotateX(Math.PI * 0.5);
    const crownTorus = markNamedPart(makeMesh('pylon_capacitor_torus', crownTorusGeo, matBrass));
    crownTorus.position.set(0, L.crownY, 0);
    towerGroup.add(crownTorus);
    crownTorusGeo.dispose();

    const crownDomeGeo = makeLatheProfile([
        [0, 0],
        [L.rCrownMajor - 0.04 * S, 0],
        [L.rCrownMajor - 0.06 * S, 0.07 * S],
        [0.16 * S, 0.14 * S],
        [0, 0.16 * S]
    ], 16);
    const crownDome = makeMesh('pylon_crown_cap_dome', crownDomeGeo, matCopper);
    crownDome.position.set(0, L.crownY - 0.03 * S, 0);
    towerGroup.add(crownDome);
    crownDomeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const orbCore = markNamedPart(makeMesh('pylon_plasma_core', new THREE.SphereGeometry(L.rOrb * 0.66, 14, 12), matGlow, false));
    const orbGlass = markNamedPart(makeMesh('pylon_plasma_glass_dome', new THREE.SphereGeometry(L.rOrb, 16, 12), matGlass, false));
    corePivot.add(orbCore, orbGlass);

    // 4 Brass Discharge Prongs curving from Crown toward Plasma Core
    for (let k = 0; k < 4; k++) {
        const a = k * Math.PI * 0.5;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const prongPts = [
            [ca * (L.rCrownMajor * 0.86), L.crownY + 0.05 * S, sa * (L.rCrownMajor * 0.86)],
            [ca * (L.rCrownMajor * 0.96), L.orbY - 0.04 * S, sa * (L.rCrownMajor * 0.96)],
            [ca * (L.rOrb + 0.08 * S), L.orbY + 0.06 * S, sa * (L.rOrb + 0.08 * S)]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.028 * S, 0.022 * S, 0.012 * S], 10, 7);
        towerGroup.add(makeMesh(`pylon_discharge_prong_${k + 1}`, prongGeo, matBrass));
        prongGeo.dispose();

        if (hasArcCage) {
            const boltGeoArc = makeLightningBoltGeo(
                [ca * (L.rOrb + 0.07 * S), L.orbY + 0.055 * S, sa * (L.rOrb + 0.07 * S)],
                [ca * (L.rOrb * 0.55), L.orbY + 0.01 * S, sa * (L.rOrb * 0.55)],
                { segments: 6, jaggedness: 0.025 * S, radius: 0.008 * S, branches: 0, seed: 101 + k * 17 }
            );
            const arcMesh = makeMesh(`pylon_plasma_arc_${k + 1}`, boltGeoArc, matGlow, false);
            arcMesh.userData.allowFloat = true;
            towerGroup.add(arcMesh);
            boltGeoArc.dispose();
        }
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', corePivot, [0, L.rOrb + 0.05 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_pylon_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerGroup, { name: 'col_pylon_spire', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });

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
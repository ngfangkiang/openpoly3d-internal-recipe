// Asset: ion_thruster_grid | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Sculpted electrostatic ion thruster with rotating Z-axis accelerator grid, magnetic coils, PPU & neutralizer cathode.

export const meta = {
    id: 'ion_thruster_grid',
    name: 'Ion Thruster Grid',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['ion_thruster', 'propulsion', 'space', 'sci_fi', 'machinery', 'grid', 'plasma'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'deep_space_gold', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gridRings: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasGimbalFins: { type: 'boolean', group: 'structure', default: true },
        hasNeutralizerCathode: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Titanium Grid',
            values: { colorway: 'orbital_titanium', accentColor: '', gridRings: 3, hasGimbalFins: true, hasNeutralizerCathode: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Slate Thruster',
            values: { colorway: 'industrial_slate', accentColor: '', gridRings: 2, hasGimbalFins: false, hasNeutralizerCathode: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Space Array',
            values: { colorway: 'deep_space_gold', accentColor: '', gridRings: 4, hasGimbalFins: true, hasNeutralizerCathode: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Active Ion Burn (Night)',
            values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', gridRings: 3, hasGimbalFins: true, hasNeutralizerCathode: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Shroudless Gold Emitter',
            values: { colorway: 'deep_space_gold', accentColor: '#FF9E2C', gridRings: 4, hasGimbalFins: false, hasNeutralizerCathode: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['xenon_propellant_tank', 'orbital_solar_wing_array', 'magnetic_plasma_conduit', 'deep_space_telemetry_dish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'deep_space_gold', 'industrial_slate'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gridRings = clampInt(options.gridRings, 2, 4, 3);
    const hasGimbalFins = options.hasGimbalFins !== undefined ? Boolean(options.hasGimbalFins) : true;
    const hasNeutralizerCathode = options.hasNeutralizerCathode !== undefined ? Boolean(options.hasNeutralizerCathode) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gridRings, hasGimbalFins, hasNeutralizerCathode, nightMode, scale: S });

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
        orbital_titanium: { housing: '#C8D2DC', frame: '#3A424E', grid: '#9AA8B8', coil: '#D4A24C', base: '#252932', glow: '#00E5FF' },
        deep_space_gold: { housing: '#3B424D', frame: '#262B34', grid: '#D4A24C', coil: '#E6B85C', base: '#22262E', glow: '#FF9E2C' },
        industrial_slate: { housing: '#56606E', frame: '#2F3640', grid: '#B8C4D0', coil: '#C97B4B', base: '#20242C', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gridRings,
        hasGimbalFins,
        hasNeutralizerCathode,
        baseW: 1.38 * S,
        baseH: 0.16 * S,
        baseD: 1.18 * S,
        axleY: 0.82 * S,
        rChamber: 0.44 * S,
        rCollar: 0.50 * S,
        rGridOuter: 0.42 * S,
        rHub: 0.11 * S,
        chamberRearZ: -0.34 * S,
        chamberFrontZ: 0.34 * S,
        gridZ: 0.38 * S,
        ppuW: 0.68 * S,
        ppuH: 0.56 * S,
        ppuD: 0.34 * S,
        ppuZ: -0.42 * S,
        rDial: 0.105 * S
    });

    const matBase = makeMat('mat_ion_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber',
        weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_ion_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.44,
        metalness: 0.36,
        hdrMetalness: 0.72,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_ion_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.56,
        metalness: 0.32,
        hdrMetalness: 0.65,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matGrid = makeMat('mat_ion_grid', 'metal_hardware', {
        color: pal.grid,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matCoil = makeMat('mat_ion_coil', 'metal_hardware', {
        color: pal.coil,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_ion_plasma', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ion_base) matByName.mat_ion_base.color.set(p.base);
        if (matByName.mat_ion_housing) matByName.mat_ion_housing.color.set(p.housing);
        if (matByName.mat_ion_frame) matByName.mat_ion_frame.color.set(p.frame);
        if (matByName.mat_ion_grid) matByName.mat_ion_grid.color.set(p.grid);
        if (matByName.mat_ion_coil) matByName.mat_ion_coil.color.set(p.coil);
        if (matByName.mat_ion_plasma) {
            matByName.mat_ion_plasma.color.set(g);
            setDayEmissive(matByName.mat_ion_plasma, g, 0.34);
            setNightEmissive(matByName.mat_ion_plasma, g, 1.55);
        }
    });

    // 1. Primary Structural Base Plinth & Isolation Pads
    const basePlinth = markNamedPart(makeMesh(
        'ion_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, -0.04 * S);
    animGroup.add(basePlinth);

    const deckPlate = makeMesh(
        'ion_base_deck_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.045 * S, L.baseD - 0.14 * S, 0.014 * S, 2, 2.55)),
        matFrame
    );
    deckPlate.position.set(0, L.baseH + 0.015 * S, -0.04 * S);
    animGroup.add(deckPlate);

    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`ion_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matCoil);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.004 * S, -0.04 * S + sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Twin Trunnion Cradle Stanchions & Brace Struts
    const stanchionProfile = [
        [-0.14 * S, 0],
        [0.14 * S, 0],
        [0.095 * S, L.axleY - L.baseH + 0.02 * S],
        [-0.095 * S, L.axleY - L.baseH + 0.02 * S]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionProfile, 0.12 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([[0, -0.04 * S], [0.11 * S, -0.04 * S], [0.11 * S, 0.04 * S], [0.075 * S, 0.055 * S], [0, 0.055 * S]], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stanchion = markNamedPart(makeMesh(`ion_cradle_stanchion_${tag}`, stanchionGeo, matFrame));
        stanchion.position.set(sx * (L.rChamber + 0.06 * S), L.baseH - 0.01 * S, 0.02 * S);
        animGroup.add(stanchion);

        const cap = makeMesh(`ion_trunnion_cap_${tag}`, trunnionCapGeo, matCoil);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * (L.rChamber + 0.11 * S), L.axleY, 0.02 * S);
        animGroup.add(cap);

        makeStrutBetween(
            `ion_cradle_brace_${tag}`,
            [sx * (L.rChamber + 0.06 * S), L.axleY - 0.22 * S, 0.02 * S],
            [sx * (L.rChamber + 0.06 * S), L.baseH + 0.02 * S, 0.36 * S],
            0.032 * S,
            matFrame,
            { embed: 0.02 * S, parent: animGroup }
        );
    }
    stanchionGeo.dispose();
    trunnionCapGeo.dispose();

    // 3. Main Ion Discharge Chamber Barrel (Watertight Lathe aligned along +Z)
    const barrelProfile = [
        [0, L.chamberRearZ],
        [L.rChamber * 0.84, L.chamberRearZ],
        [L.rChamber, L.chamberRearZ + 0.08 * S],
        [L.rChamber, L.chamberFrontZ - 0.10 * S],
        [L.rCollar, L.chamberFrontZ - 0.04 * S],
        [L.rCollar, L.chamberFrontZ + 0.04 * S],
        [L.rGridOuter + 0.025 * S, L.chamberFrontZ + 0.04 * S],
        [L.rGridOuter + 0.025 * S, L.chamberFrontZ - 0.08 * S],
        [0, L.chamberFrontZ - 0.08 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 24));
    barrelGeo.rotateX(Math.PI * 0.5);
    const dischargeChamber = markNamedPart(makeMesh('ion_discharge_chamber', barrelGeo, matHousing));
    dischargeChamber.position.set(0, L.axleY, 0);
    animGroup.add(dischargeChamber);

    // Three Magnetic Containment Coils wrapped around the outer chamber
    const coilGeo = new THREE.TorusGeometry(L.rChamber + 0.024 * S, 0.030 * S, 10, 24);
    for (let c = 0; c < 3; c++) {
        const cz = -0.18 * S + c * 0.16 * S;
        const coil = markNamedPart(makeMesh(`ion_magnetic_coil_${c + 1}`, coilGeo, matCoil));
        coil.position.set(0, L.axleY, cz);
        animGroup.add(coil);
    }
    coilGeo.dispose();

    // 4. Recessed Ion Plasma Core (core_pivot -> standard energy_core joint)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axleY, L.chamberFrontZ - 0.07 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const plasmaDishGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rGridOuter * 0.84, -0.02 * S],
        [L.rGridOuter * 0.80, 0.02 * S],
        [0, 0.032 * S]
    ], 20);
    plasmaDishGeo.rotateX(Math.PI * 0.5);
    const plasmaDish = markNamedPart(makeMesh('ion_plasma_core_dish', plasmaDishGeo, matGlow, false));
    corePivot.add(plasmaDish);

    // 5. Rotating Electrostatic Accelerator Grid Assembly (rotor_pivot, centered at [0,0,0], aoAxis: 'radial_z')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.gridZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerLockPts = makeCogPoints(16, L.rGridOuter, L.rGridOuter * 0.91, 0.44);
    const outerLockRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerLockPts, 0.055 * S, 0.010 * S, {
        axis: 'z',
        bevelSegments: 1,
        holes: [
            Array.from({ length: 24 }, (_, idx) => {
                const a = (idx / 24) * Math.PI * 2;
                return [Math.cos(a) * L.rGridOuter * 0.82, Math.sin(a) * L.rGridOuter * 0.82];
            })
        ]
    }));
    const outerLockRing = markNamedPart(makeMesh('ion_grid_lock_ring', outerLockRingGeo, matGrid));
    rotorPivot.add(outerLockRing);

    for (let r = 0; r < L.gridRings; r++) {
        const frac = (r + 1) / (L.gridRings + 1);
        const rRing = L.rHub + (L.rGridOuter * 0.80 - L.rHub) * frac;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.016 * S, 8, 24);
        const ringMesh = makeMesh(`ion_accelerator_ring_${r + 1}`, ringGeo, matGrid);
        ringMesh.position.set(0, 0, 0.008 * S);
        rotorPivot.add(ringMesh);
        ringGeo.dispose();
    }

    const spokeCount = L.gridRings >= 4 ? 8 : 6;
    const spokeLen = L.rGridOuter * 0.84 - L.rHub * 0.6;
    const spokeGeo = makeRoundedBox(spokeLen, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.5);
    for (let s = 0; s < spokeCount; s++) {
        const ang = (s / spokeCount) * Math.PI * 2;
        const spoke = makeMesh(`ion_grid_spoke_${s + 1}`, spokeGeo, matGrid);
        const rMid = L.rHub * 0.6 + spokeLen * 0.5;
        spoke.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0.006 * S);
        spoke.rotation.z = ang;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rHub, -0.04 * S],
        [L.rHub * 0.92, 0.032 * S],
        [L.rHub * 0.45, 0.068 * S],
        [0, 0.075 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    const hubCap = markNamedPart(makeMesh('ion_grid_cathode_hub', hubGeo, matGrid));
    rotorPivot.add(hubCap);

    // 6. Rear Power Processing Unit (PPU) & Back-3/4 / Top-Down Detail
    const ppuBox = markNamedPart(makeMesh(
        'ion_ppu_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ppuW, L.ppuH, L.ppuD, 0.03 * S, 2, 2.5)),
        matFrame
    ));
    ppuBox.position.set(0, L.baseH + L.ppuH * 0.5 + 0.04 * S, L.ppuZ);
    animGroup.add(ppuBox);

    const rearBay = makeMesh(
        'ion_ppu_rear_recess',
        makeRecessedPanel(L.ppuW * 0.76, L.ppuH * 0.70, 0.06 * S, 0.04 * S, 0.035 * S, 0.008 * S, { upAxis: '-z' }),
        matHousing
    );
    rearBay.position.set(0, L.baseH + L.ppuH * 0.5 + 0.04 * S, L.ppuZ - L.ppuD * 0.5 - 0.015 * S);
    animGroup.add(rearBay);

    const heatFinGeo = makeRoundedBox(L.ppuW * 0.64, 0.024 * S, 0.048 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`ion_ppu_heatfin_${f + 1}`, heatFinGeo, matCoil);
        fin.position.set(0, L.baseH + 0.16 * S + f * 0.095 * S, L.ppuZ - L.ppuD * 0.5 - 0.032 * S);
        animGroup.add(fin);
    }
    heatFinGeo.dispose();

    // Dual Rear Xenon Feed Conduits bridging PPU to Discharge Chamber
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const conduitGeo = makeTaperedTube([
            [sx * 0.20 * S, L.baseH + L.ppuH - 0.04 * S, L.ppuZ + 0.04 * S],
            [sx * 0.24 * S, L.axleY - 0.02 * S, L.ppuZ + 0.02 * S],
            [sx * 0.22 * S, L.axleY + 0.04 * S, L.chamberRearZ + 0.04 * S]
        ], 0.028 * S, 12, 8);
        animGroup.add(makeMesh(`ion_rear_conduit_${tag}`, conduitGeo, matCoil));
    }

    // Top Telemetry Junction Box, Status Beacon & Circular Voltage Dial
    const topJunction = markNamedPart(makeMesh(
        'ion_top_telemetry_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.14 * S, 0.28 * S, 0.02 * S, 2, 2.5)),
        matFrame
    ));
    topJunction.position.set(0, L.axleY + L.rChamber + 0.04 * S, -0.06 * S);
    animGroup.add(topJunction);

    const beaconBase = makeMesh(
        'ion_beacon_collar',
        makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.042 * S, 0.045 * S], [0, 0.045 * S]], 10),
        matHousing
    );
    beaconBase.position.set(0.11 * S, L.axleY + L.rChamber + 0.105 * S, -0.06 * S);
    const beaconBulb = makeMesh('ion_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(0.11 * S, L.axleY + L.rChamber + 0.155 * S, -0.06 * S);
    animGroup.add(beaconBase, beaconBulb);

    const dialBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rDial, 0],
        [L.rDial, 0.036 * S],
        [L.rDial * 0.90, 0.042 * S],
        [0, 0.042 * S]
    ], 16);
    const dialBezel = markNamedPart(makeMesh('ion_voltage_dial_bezel', dialBezelGeo, matCoil));
    dialBezel.position.set(-0.08 * S, L.axleY + L.rChamber + 0.10 * S, -0.06 * S);
    animGroup.add(dialBezel);

    const matDialDecal = makeCanvasDecal('mat_ion_voltage_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV ION', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.2
    });
    const dialDiameter = L.rDial * 1.80 * 0.90;
    mountSurfaceDecal('ion_voltage_dial_face', dialBezel, matDialDecal, [dialDiameter, dialDiameter], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const matStencil = makeCanvasDecal('mat_ion_ppu_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillStyle = '#141922';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV ION GRID', w * 0.5, h * 0.16, w * 0.88);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('XE-131 FEED', w * 0.5, h * 0.56, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.12, h * 0.72, w * 0.76, h * 0.12);
    }, {
        width: 256,
        height: 256,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('ion_ppu_side_stencil', ppuBox, matStencil, [0.22 * S, 0.22 * S], {
        face: '+x',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // 7. Side Propellant Manifold Flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.13 * S, 0],
        [0.13 * S, 0.036 * S],
        [0.095 * S, 0.036 * S],
        [0.095 * S, 0.16 * S],
        [0.12 * S, 0.16 * S],
        [0.12 * S, 0.19 * S],
        [0, 0.19 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const port = markNamedPart(makeMesh(`ion_propellant_flange_${tag}`, flangeGeo, matHousing));
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.rChamber - 0.02 * S), L.axleY, -0.18 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 8. Structure Knob 1: External Radial Magnetic Radiator Fins (outside rotor sweep)
    if (L.hasGimbalFins) {
        const finProfile = [
            [0, -0.22 * S],
            [0.18 * S, -0.16 * S],
            [0.21 * S, 0.12 * S],
            [0.08 * S, 0.22 * S],
            [0, 0.22 * S]
        ];
        const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finProfile, 0.032 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
        const finAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        for (let i = 0; i < finAngles.length; i++) {
            const ang = finAngles[i];
            const fin = markNamedPart(makeMesh(`ion_radiator_fin_${i + 1}`, vaneGeo, matHousing));
            const rMount = L.rChamber - 0.02 * S;
            fin.position.set(Math.cos(ang) * rMount, L.axleY + Math.sin(ang) * rMount, 0.02 * S);
            fin.rotation.z = ang;
            animGroup.add(fin);
        }
        vaneGeo.dispose();
    }

    // 9. Structure Knob 2: Asymmetric Electron Neutralizer Cathode Assembly (-X, +Y focal accent)
    if (L.hasNeutralizerCathode) {
        const cathAng = Math.PI * 0.78;
        const rCath = L.rCollar + 0.095 * S;
        const cathX = Math.cos(cathAng) * rCath;
        const cathY = L.axleY + Math.sin(cathAng) * rCath;

        makeStrutBetween(
            'ion_neutralizer_pylon',
            [Math.cos(cathAng) * (L.rChamber - 0.02 * S), L.axleY + Math.sin(cathAng) * (L.rChamber - 0.02 * S), 0.16 * S],
            [cathX, cathY, 0.22 * S],
            0.028 * S,
            matFrame,
            { embed: 0.02 * S, parent: animGroup }
        );

        const cathodeBodyGeo = makeLatheProfile([
            [0, -0.14 * S],
            [0.055 * S, -0.14 * S],
            [0.068 * S, -0.06 * S],
            [0.068 * S, 0.10 * S],
            [0.044 * S, 0.16 * S],
            [0, 0.16 * S]
        ], 12);
        cathodeBodyGeo.rotateX(Math.PI * 0.5);
        const cathodePod = markNamedPart(makeMesh('ion_neutralizer_cathode', cathodeBodyGeo, matFrame));
        cathodePod.position.set(cathX, cathY, 0.24 * S);
        animGroup.add(cathodePod);

        const cathodeTip = makeMesh('ion_neutralizer_emitter_tip', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
        cathodeTip.position.set(cathX, cathY, 0.40 * S);
        animGroup.add(cathodeTip);

        const cathLineGeo = makeTaperedTube([
            [cathX, cathY, 0.12 * S],
            [cathX - 0.04 * S, cathY - 0.06 * S, -0.18 * S],
            [-L.ppuW * 0.36, L.baseH + L.ppuH - 0.06 * S, L.ppuZ + 0.04 * S]
        ], 0.018 * S, 12, 8);
        animGroup.add(makeMesh('ion_neutralizer_feed_line', cathLineGeo, matCoil));
    }

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rChamber + 0.17 * S), L.axleY, -0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rChamber + 0.17 * S, L.axleY, -0.18 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.axleY, L.gridZ + 0.09 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(basePlinth, { name: 'col_ion_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([dischargeChamber, ppuBox, rotorPivot], { name: 'col_ion_thruster_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
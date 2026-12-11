// Asset: nuclear_thermal_reactor | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'nuclear_thermal_reactor',
    name: 'Nuclear Thermal Reactor',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['nuclear', 'reactor', 'thermal', 'space', 'machinery', 'industrial', 'generator'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'hazard_industrial', 'crimson_fusion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radiatorFins: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasControlRodArray: { type: 'boolean', group: 'structure', default: true },
        hasCoolantLoop: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Titanium Core',
            values: { colorway: 'orbital_titanium', accentColor: '', radiatorFins: 6, hasControlRodArray: true, hasCoolantLoop: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Reactor',
            values: { colorway: 'hazard_industrial', accentColor: '', radiatorFins: 4, hasControlRodArray: false, hasCoolantLoop: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Fin Fusion Core',
            values: { colorway: 'crimson_fusion', accentColor: '', radiatorFins: 8, hasControlRodArray: true, hasCoolantLoop: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Cherenkov Active',
            values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', radiatorFins: 6, hasControlRodArray: true, hasCoolantLoop: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Industrial Low-Crown Unit',
            values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', radiatorFins: 8, hasControlRodArray: false, hasCoolantLoop: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['cryo_hydrogen_propellant_tank', 'radiator_heat_exchanger_panel', 'reactor_telemetry_console', 'orbital_coolant_pump_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'hazard_industrial', 'crimson_fusion'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radiatorFins = clampInt(options.radiatorFins, 4, 8, 6);
    const hasControlRodArray = options.hasControlRodArray !== undefined ? Boolean(options.hasControlRodArray) : true;
    const hasCoolantLoop = options.hasCoolantLoop !== undefined ? Boolean(options.hasCoolantLoop) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, radiatorFins, hasControlRodArray, hasCoolantLoop, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_titanium: { vessel: '#C8D2DC', frame: '#3A424E', rotor: '#D4A24C', pipe: '#A8B6C4', base: '#252A33', glow: '#00E5FF', beacon: '#FF9E2C' },
        hazard_industrial: { vessel: '#5A6370', frame: '#2E343D', rotor: '#E0A43B', pipe: '#B8C4D0', base: '#20242B', glow: '#FF9E2C', beacon: '#FF3B6B' },
        crimson_fusion: { vessel: '#8E3540', frame: '#323842', rotor: '#D4A24C', pipe: '#C2CCD6', base: '#22262E', glow: '#FF3B6B', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = pal.beacon;

    const baseH = 0.16 * S;
    const vesselBotY = baseH;
    const coreY = baseH + 0.74 * S;
    const vesselTopY = baseH + 1.38 * S;
    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 1.54 * S,
        baseH,
        baseD: 1.34 * S,
        vesselBotY,
        coreY,
        vesselTopY,
        rVessel: 0.36 * S,
        rCore: 0.16 * S,
        rRotor: 0.42 * S,
        rFinInner: 0.49 * S,
        rFinOuter: 0.63 * S,
        pumpY: baseH + 0.25 * S,
        pumpZ: 0.48 * S,
        rPumpGear: 0.15 * S,
        portY: baseH + 0.28 * S,
        portX: 0.68 * S,
        tankX: 0.56 * S,
        tankZ: -0.44 * S,
        rTank: 0.155 * S,
        tankH: 0.92 * S,
        consoleX: -0.54 * S,
        consoleZ: 0.40 * S,
        rDial: 0.082 * S,
        radiatorFins,
        hasControlRodArray,
        hasCoolantLoop
    });

    const matBase = makeMat('mat_reactor_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matVessel = makeMat('mat_reactor_vessel', 'primary_surface', {
        color: pal.vessel, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_reactor_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.60, microKind: 'metal'
    });
    const matRotor = makeMat('mat_reactor_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGear = makeMat('mat_reactor_gear', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matPipe = makeMat('mat_reactor_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_reactor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_reactor_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_reactor_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.50
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reactor_vessel) matByName.mat_reactor_vessel.color.set(p.vessel);
        if (matByName.mat_reactor_frame) matByName.mat_reactor_frame.color.set(p.frame);
        if (matByName.mat_reactor_rotor) matByName.mat_reactor_rotor.color.set(p.rotor);
        if (matByName.mat_reactor_gear) matByName.mat_reactor_gear.color.set(p.rotor);
        if (matByName.mat_reactor_pipe) matByName.mat_reactor_pipe.color.set(p.pipe);
        if (matByName.mat_reactor_base) matByName.mat_reactor_base.color.set(p.base);
        if (matByName.mat_reactor_core) {
            matByName.mat_reactor_core.color.set(g);
            setDayEmissive(matByName.mat_reactor_core, g, 0.45);
            setNightEmissive(matByName.mat_reactor_core, g, 1.65);
        }
        if (matByName.mat_reactor_beacon) {
            matByName.mat_reactor_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_reactor_beacon, p.beacon, 0.30);
            setNightEmissive(matByName.mat_reactor_beacon, p.beacon, 1.50);
        }
    });

    // 1. Reinforced Containment Plinth & Corner Anchor Feet
    const baseSlab = markNamedPart(makeMesh(
        'reactor_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const upperDeck = makeMesh(
        'reactor_plinth_deck',
        makeRoundedBox(L.baseW * 0.86, 0.045 * S, L.baseD * 0.84, 0.016 * S, 2, L.smooth),
        matFrame
    );
    upperDeck.position.set(0, L.baseH + 0.015 * S, 0);
    animGroup.add(upperDeck);

    const boltGeo = makeRoundedBox(0.058 * S, 0.038 * S, 0.058 * S, 0.010 * S, 1, 2.5);
    const padGeo = makeRoundedBox(0.20 * S, 0.055 * S, 0.20 * S, 0.015 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`reactor_anchor_pad_${tag}`, padGeo, matFrame);
            pad.position.set(sx * (L.baseW * 0.43), L.baseH * 0.62, sz * (L.baseD * 0.42));
            animGroup.add(pad);
            const bolt = makeMesh(`reactor_anchor_bolt_${tag}`, boltGeo, matPipe);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.012 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();
    padGeo.dispose();

    // 2. Main Nuclear Pressure Vessel (Lower Plenum + Upper Containment Dome)
    const lowerPlenumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.43 * S, 0],
        [0.44 * S, 0.06 * S],
        [0.39 * S, 0.12 * S],
        [L.rVessel, 0.16 * S],
        [L.rVessel, 0.40 * S],
        [0.39 * S, 0.43 * S],
        [0.39 * S, 0.48 * S],
        [0.24 * S, 0.50 * S],
        [0, 0.50 * S]
    ], 24));
    const lowerPlenum = markNamedPart(makeMesh('reactor_lower_plenum', lowerPlenumGeo, matVessel));
    lowerPlenum.position.set(0, L.vesselBotY + 0.02 * S, 0);
    animGroup.add(lowerPlenum);

    const upperDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.39 * S, 0.02 * S],
        [0.39 * S, 0.07 * S],
        [L.rVessel, 0.10 * S],
        [L.rVessel, 0.25 * S],
        [0.34 * S, 0.34 * S],
        [0.26 * S, 0.41 * S],
        [0.16 * S, 0.45 * S],
        [0, 0.45 * S]
    ], 24));
    const upperDome = markNamedPart(makeMesh('reactor_upper_dome', upperDomeGeo, matVessel));
    upperDome.position.set(0, L.coreY + 0.21 * S, 0);
    animGroup.add(upperDome);

    // 3. Armored Quartz Core Shroud & 4 Containment Cage Ribs
    const glassGeo = makeLatheProfile([
        [0.275 * S, -0.23 * S],
        [0.285 * S, -0.21 * S],
        [0.285 * S, 0.21 * S],
        [0.275 * S, 0.23 * S]
    ], 22);
    const coreGlass = markNamedPart(makeMesh('reactor_core_shroud_glass', glassGeo, matGlass, false));
    coreGlass.position.set(0, L.coreY, 0);
    coreGlass.renderOrder = 4;
    animGroup.add(coreGlass);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rx = Math.cos(ang) * 0.32 * S;
        const rz = Math.sin(ang) * 0.32 * S;
        const rib = makeStrutBetween(
            `reactor_cage_rib_${i + 1}`,
            [rx, L.coreY - 0.25 * S, rz],
            [rx, L.coreY + 0.25 * S, rz],
            [0.026 * S, 0.026 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        rib.castShadow = true;
    }

    // 4. Inner Cherenkov Fuel Core Assembly (core_pivot, role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreColumnGeo = makeLatheProfile([
        [0, -0.22 * S],
        [0.095 * S, -0.22 * S],
        [0.115 * S, -0.15 * S],
        [0.10 * S, 0],
        [0.115 * S, 0.15 * S],
        [0.095 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 16);
    corePivot.add(markNamedPart(makeMesh('reactor_cherenkov_core', coreColumnGeo, matCore, false)));

    const rodGeo = makeLatheProfile([
        [0, -0.20 * S],
        [0.022 * S, -0.20 * S],
        [0.022 * S, 0.20 * S],
        [0, 0.20 * S]
    ], 8);
    for (let r = 0; r < 6; r++) {
        const a = (r / 6) * Math.PI * 2;
        const rod = makeMesh(`reactor_fuel_rod_${r + 1}`, rodGeo, matCore, false);
        rod.position.set(Math.cos(a) * L.rCore, 0, Math.sin(a) * L.rCore);
        corePivot.add(rod);
    }
    rodGeo.dispose();

    // 5. Spinning Magnetic Thermal Containment Ring (rotor_pivot, Y-axis, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor - 0.03 * S, 0.034 * S, 10, 28);
    rotorRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('reactor_containment_ring', rotorRingGeo, matRotor)));
    rotorRingGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.14 * S, 0.075 * S, 0.012 * S, 1, 2.5));
    for (let v = 0; v < 4; v++) {
        const a = (v / 4) * Math.PI * 2;
        const vane = makeMesh(`reactor_flux_coil_${v + 1}`, vaneGeo, matRotor);
        vane.position.set(Math.cos(a) * (L.rRotor - 0.01 * S), 0, Math.sin(a) * (L.rRotor - 0.01 * S));
        vane.rotation.y = -a;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // 6. Radial Thermal Radiator Fin Banks (Outside 360° Rotor Sweep Envelope)
    const finBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 1.06 * S, 0.038 * S, 0.009 * S, 1, 2.5));
    const finBracketGeo = makeRoundedBox(0.19 * S, 0.062 * S, 0.056 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < L.radiatorFins; i++) {
        const ang = (i / L.radiatorFins) * Math.PI * 2 + Math.PI / L.radiatorFins;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const rMid = (L.rFinInner + L.rFinOuter) * 0.5;

        const fin = makeMesh(`reactor_radiator_fin_${i + 1}`, finBladeGeo, matFrame);
        fin.position.set(cosA * rMid, L.coreY, sinA * rMid);
        fin.rotation.y = -ang;
        animGroup.add(fin);

        for (const [bIdx, by] of [[1, L.vesselBotY + 0.28 * S], [2, L.coreY + 0.34 * S]]) {
            const brk = makeMesh(`reactor_fin_bracket_${i + 1}_${bIdx}`, finBracketGeo, matPipe);
            brk.position.set(cosA * (L.rVessel + 0.08 * S), by, sinA * (L.rVessel + 0.08 * S));
            brk.rotation.y = -ang;
            animGroup.add(brk);
        }
    }
    finBladeGeo.dispose();
    finBracketGeo.dispose();

    // 7. Front Coolant Pump Housing, Spinning Z-Axis Drive Gear (gear_pivot) & Circular Pressure Dial
    const pumpBox = markNamedPart(makeMesh(
        'reactor_pump_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.32 * S, 0.26 * S, 0.028 * S, 2, L.smooth)),
        matFrame
    ));
    pumpBox.position.set(0, L.pumpY, L.pumpZ - 0.14 * S);
    animGroup.add(pumpBox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.pumpY, L.pumpZ + 0.03 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rPumpGear, L.rPumpGear * 0.78, 0.46),
        0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('reactor_pump_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([
        [0, -0.045 * S], [0.055 * S, -0.045 * S], [0.055 * S, 0.045 * S], [0, 0.045 * S]
    ], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('reactor_pump_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    // Circular Pressure Gauge Bezel mounted on front-right pump manifold
    const dialBodyGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.048 * S], [L.rDial * 0.88, 0.055 * S], [0, 0.055 * S]
    ], 18);
    dialBodyGeo.rotateX(Math.PI * 0.5);
    const dialBody = makeMesh('reactor_pressure_dial_body', dialBodyGeo, matPipe);
    dialBody.position.set(0.24 * S, L.pumpY + 0.10 * S, L.pumpZ - 0.06 * S);
    animGroup.add(dialBody);

    const matGaugeDecal = makeCanvasDecal('mat_reactor_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.25, Math.PI * 0.22); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MPa', cx, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('reactor_pressure_gauge_face', dialBody, matGaugeDecal, [L.rDial * 1.62, L.rDial * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Radiation Hazard Stencil Plate on Front-Upper Vessel Collar
    const hazardPlate = makeMesh(
        'reactor_hazard_plate',
        makeRoundedBox(0.24 * S, 0.14 * S, 0.032 * S, 0.008 * S, 1, 2.5),
        matFrame
    );
    hazardPlate.position.set(0, L.coreY + 0.36 * S, L.rVessel + 0.014 * S);
    animGroup.add(hazardPlate);

    const matStencil = makeCanvasDecal('mat_reactor_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#181C24';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#181C24';
        const rx = w * 0.27;
        const ry = h * 0.50;
        for (let k = 0; k < 3; k++) {
            const a0 = k * (Math.PI * 2 / 3) - Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.moveTo(rx, ry);
            ctx2d.arc(rx, ry, h * 0.28, a0, a0 + Math.PI * 0.34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.beginPath(); ctx2d.arc(rx, ry, h * 0.09, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath(); ctx2d.arc(rx, ry, h * 0.05, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('NTR-04', w * 0.47, h * 0.46, w * 0.44);
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('THERMAL', w * 0.47, h * 0.72, w * 0.44);
    }, { width: 256, height: 148, transparent: true });
    mountSurfaceDecal('reactor_hazard_stencil', hazardPlate, matStencil, [0.21 * S, 0.12 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Asymmetric Front-Right Telemetry Monitor Console + Warning Beacon
    const consolePedestal = makeMesh(
        'reactor_console_pedestal',
        makeRoundedBox(0.16 * S, 0.54 * S, 0.16 * S, 0.02 * S, 1, 2.5),
        matFrame
    );
    consolePedestal.position.set(L.consoleX, L.baseH + 0.26 * S, L.consoleZ);
    animGroup.add(consolePedestal);

    const consoleHead = markNamedPart(makeMesh(
        'reactor_telemetry_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.32 * S, 0.24 * S, 0.16 * S, 0.028 * S, 0.022 * S, 0.012 * S, { face: '+z' })),
        matVessel
    ));
    consoleHead.position.set(L.consoleX, L.baseH + 0.62 * S, L.consoleZ + 0.02 * S);
    animGroup.add(consoleHead);

    const matScreen = makeCanvasDecal('mat_reactor_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 40px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CORE 2840K', 36, 80, w - 72);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('FLUX: 94.2% NOMINAL', 36, 126, w - 72);
        for (let b = 0; b < 8; b++) {
            const bh = 46 + ((b * 29) % 86);
            ctx2d.fillStyle = b > 5 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(38 + b * 54, h - 42 - bh, 36, bh);
        }
    }, {
        width: 512, height: 320, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('reactor_telemetry_screen', consoleHead, matScreen, [0.25 * S, 0.17 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const beaconBase = makeMesh(
        'reactor_beacon_base',
        makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.03 * S], [0.038 * S, 0.048 * S], [0, 0.048 * S]], 12),
        matFrame
    );
    beaconBase.position.set(L.consoleX, L.baseH + 0.73 * S, L.consoleZ + 0.02 * S);
    const beaconBulb = markNamedPart(makeMesh('reactor_status_beacon', new THREE.SphereGeometry(0.044 * S, 12, 10), matBeacon, false));
    beaconBulb.position.set(L.consoleX, L.baseH + 0.79 * S, L.consoleZ + 0.02 * S);
    animGroup.add(beaconBase, beaconBulb);

    // 9. Standard Left/Right Flanged Pipe Ports (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.042 * S],
        [0.125 * S, 0.042 * S], [0.125 * S, 0.24 * S],
        [0.155 * S, 0.24 * S], [0.155 * S, 0.28 * S], [0, 0.28 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`reactor_pipe_port_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matPipe));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rVessel + 0.04 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 10. Optional Upper Control Rod Drive Crown Array (hasControlRodArray)
    if (L.hasControlRodArray) {
        const crownRingGeo = new THREE.TorusGeometry(0.24 * S, 0.028 * S, 10, 24);
        crownRingGeo.rotateX(Math.PI * 0.5);
        const crownRing = markNamedPart(makeMesh('reactor_scram_crown_ring', crownRingGeo, matPipe));
        crownRing.position.set(0, L.vesselTopY + 0.34 * S, 0);
        animGroup.add(crownRing);
        crownRingGeo.dispose();

        const driveGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.052 * S, 0.08 * S],
            [0.036 * S, 0.10 * S], [0.036 * S, 0.30 * S],
            [0.048 * S, 0.32 * S], [0.048 * S, 0.39 * S],
            [0.028 * S, 0.43 * S], [0, 0.43 * S]
        ], 12);
        const centerDrive = markNamedPart(makeMesh('reactor_control_drive_center', driveGeo, matFrame));
        centerDrive.position.set(0, L.vesselTopY + 0.10 * S, 0);
        animGroup.add(centerDrive);

        for (let c = 0; c < 4; c++) {
            const a = (c / 4) * Math.PI * 2;
            const drive = makeMesh(`reactor_control_drive_${c + 1}`, driveGeo, matFrame);
            drive.position.set(Math.cos(a) * 0.16 * S, L.vesselTopY + 0.04 * S, Math.sin(a) * 0.16 * S);
            animGroup.add(drive);
        }
        driveGeo.dispose();

        const antennaMast = makeStrutBetween(
            'reactor_telemetry_antenna',
            [0.24 * S, L.vesselTopY + 0.34 * S, -0.02 * S],
            [0.34 * S, L.vesselTopY + 0.66 * S, -0.06 * S],
            [0.016 * S, 0.008 * S],
            matPipe,
            { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );
        antennaMast.castShadow = true;
    }

    // 11. Optional Asymmetric Rear-Left Cryo-Thermal Coolant Loop & Buffer Tank (hasCoolantLoop)
    let tankMesh = null;
    if (L.hasCoolantLoop) {
        const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rTank * 0.85, 0],
            [L.rTank, 0.08 * S],
            [L.rTank, L.tankH - 0.12 * S],
            [L.rTank * 0.72, L.tankH - 0.03 * S],
            [0.055 * S, L.tankH],
            [0.055 * S, L.tankH + 0.06 * S],
            [0, L.tankH + 0.06 * S]
        ], 18));
        tankMesh = markNamedPart(makeMesh('reactor_coolant_buffer_tank', tankGeo, matVessel));
        tankMesh.position.set(L.tankX, L.baseH + 0.03 * S, L.tankZ);
        animGroup.add(tankMesh);

        const strapGeo = new THREE.TorusGeometry(L.rTank + 0.006 * S, 0.015 * S, 8, 18);
        strapGeo.rotateX(Math.PI * 0.5);
        for (const [sIdx, sy] of [[1, 0.24 * S], [2, 0.66 * S]]) {
            const strap = makeMesh(`reactor_tank_band_${sIdx}`, strapGeo, matFrame);
            strap.position.set(L.tankX, L.baseH + sy, L.tankZ);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        const upperPipeGeo = makeTaperedTube([
            [L.tankX, L.baseH + L.tankH + 0.03 * S, L.tankZ],
            [L.tankX * 0.92, L.vesselTopY - 0.02 * S, L.tankZ * 0.88],
            [L.rVessel * 0.72, L.vesselTopY - 0.08 * S, -L.rVessel * 0.55]
        ], 0.042 * S, 14, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('reactor_coolant_pipe_upper', upperPipeGeo, matPipe)));

        const lowerPipeGeo = makeTaperedTube([
            [L.tankX - 0.06 * S, L.baseH + 0.24 * S, L.tankZ + 0.04 * S],
            [L.tankX * 0.64, L.baseH + 0.24 * S, L.tankZ * 0.62],
            [L.rVessel * 0.66, L.baseH + 0.28 * S, -L.rVessel * 0.52]
        ], 0.046 * S, 12, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('reactor_coolant_pipe_lower', lowerPipeGeo, matPipe)));
    }

    // 12. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_vent_fx', animGroup, [0, L.hasControlRodArray ? L.vesselTopY + 0.54 * S : L.vesselTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseSlab, { name: 'col_reactor_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([lowerPlenum, upperDome, coreGlass], { name: 'col_reactor_vessel', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    if (tankMesh) {
        addAutoCollider(tankMesh, { name: 'col_coolant_tank', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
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
// Asset: rocket_rcs_block | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Spacecraft Quad-Thruster Reaction Control System (RCS) Module with Cryo-Turbopump Rotor & Gimbaled De Laval Nozzles
// Rig: rotary_mechanism | Align: bottom-only | 4-View Industrial Aerospace Polish

export const meta = {
    id: 'rocket_rcs_block',
    name: 'Rocket RCS Block',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['rocket', 'rcs', 'thruster', 'spacecraft', 'space', 'aerospace', 'propulsion', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_proto', 'gold_foil_apollo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nozzleSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasProtectiveCage: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Quad-Pod',
            values: { colorway: 'orbital_white', accentColor: '', nozzleSize: 1.0, hasProtectiveCage: true, hasTelemetryPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Thruster',
            values: { colorway: 'titanium_proto', accentColor: '', nozzleSize: 0.80, hasProtectiveCage: false, hasTelemetryPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Apollo Heavy Block',
            values: { colorway: 'gold_foil_apollo', accentColor: '', nozzleSize: 1.25, hasProtectiveCage: true, hasTelemetryPod: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Ignition Ready',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', nozzleSize: 1.05, hasProtectiveCage: true, hasTelemetryPod: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Uncaged Proto Block',
            values: { colorway: 'titanium_proto', accentColor: '#FF9E2C', nozzleSize: 1.15, hasProtectiveCage: false, hasTelemetryPod: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_fuel_tank', 'spacecraft_docking_ring', 'lunar_lander_leg', 'satellite_solar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_proto', 'gold_foil_apollo'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nozzleSize = clamp(options.nozzleSize, 0.80, 1.25, 1.0);
    const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
    const hasTelemetryPod = options.hasTelemetryPod !== undefined ? Boolean(options.hasTelemetryPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, nozzleSize, hasProtectiveCage, hasTelemetryPod, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#E8EDF2',
            frame: '#3A414A',
            nozzle: '#5A6472',
            rotor: '#D4A24C',
            hardware: '#B8C4D0',
            base: '#252932',
            glow: '#00E5FF',
            hullRough: 0.44,
            hullMetal: 0.08,
            hullHdrMetal: 0.16
        },
        titanium_proto: {
            hull: '#687382',
            frame: '#2E343D',
            nozzle: '#8C98A8',
            rotor: '#D4A24C',
            hardware: '#C6D0DC',
            base: '#20242C',
            glow: '#FF9E2C',
            hullRough: 0.34,
            hullMetal: 0.50,
            hullHdrMetal: 0.84
        },
        gold_foil_apollo: {
            hull: '#D4A24C',
            frame: '#363C46',
            nozzle: '#4D5562',
            rotor: '#DCE4EC',
            hardware: '#B8C4D0',
            base: '#23272F',
            glow: '#FF9E2C',
            hullRough: 0.30,
            hullMetal: 0.54,
            hullHdrMetal: 0.88
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.04 * S,
        baseH: 0.09 * S,
        baseD: 1.04 * S,
        flangeW: 0.92 * S,
        flangeH: 0.08 * S,
        housingW: 0.72 * S,
        housingH: 0.58 * S,
        housingD: 0.72 * S,
        housingY: 0.45 * S,
        housingTopY: 0.74 * S,
        portY: 0.21 * S,
        rPortFlange: 0.085 * S,
        nozzleY: 0.50 * S,
        nozzleMountDist: 0.365 * S,
        nozzleLen: 0.34 * S * nozzleSize,
        rNozzleMount: 0.086 * S * nozzleSize,
        rNozzleThroat: 0.044 * S * nozzleSize,
        rNozzleExit: 0.112 * S * nozzleSize,
        rotorY: 0.86 * S,
        rRotor: 0.195 * S,
        rShroudOuter: 0.265 * S,
        rShroudInner: 0.215 * S,
        coreY: 0.50 * S,
        rGauge: 0.082 * S,
        hasProtectiveCage,
        hasTelemetryPod
    });

    const matBase = makeMat('mat_rcs_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matHull = makeMat('mat_rcs_hull', 'primary_surface', {
        color: pal.hull, roughness: pal.hullRough, metalness: pal.hullMetal, hdrMetalness: pal.hullHdrMetal, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_rcs_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matNozzle = makeMat('mat_rcs_nozzle', 'metal_hardware', {
        color: pal.nozzle, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_rcs_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matHardware = makeMat('mat_rcs_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_rcs_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_rcs_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rcs_hull) {
            matByName.mat_rcs_hull.color.set(p.hull);
            setBasePbr(matByName.mat_rcs_hull, { roughness: p.hullRough, metalness: p.hullMetal, hdrMetalness: p.hullHdrMetal });
        }
        if (matByName.mat_rcs_frame) matByName.mat_rcs_frame.color.set(p.frame);
        if (matByName.mat_rcs_nozzle) matByName.mat_rcs_nozzle.color.set(p.nozzle);
        if (matByName.mat_rcs_rotor) matByName.mat_rcs_rotor.color.set(p.rotor);
        if (matByName.mat_rcs_hardware) matByName.mat_rcs_hardware.color.set(p.hardware);
        if (matByName.mat_rcs_base) matByName.mat_rcs_base.color.set(p.base);
        if (matByName.mat_rcs_glow) {
            matByName.mat_rcs_glow.color.set(g);
            setDayEmissive(matByName.mat_rcs_glow, g, 0.28);
            setNightEmissive(matByName.mat_rcs_glow, g, 1.55);
        }
    });

    // 1. Primary Base Pad & Octagonal Hull Mounting Flange
    const basePad = markNamedPart(makeMesh(
        'rcs_base_pad',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.45),
        matBase
    ));
    basePad.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePad);

    const octR = L.flangeW * 0.54;
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(ang) * octR, Math.sin(ang) * octR]);
    }
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.flangeH, 0.014 * S, { axis: 'y', bevelSegments: 2 }));
    const mountFlange = markNamedPart(makeMesh('rcs_mount_flange', flangeGeo, matFrame));
    mountFlange.position.set(0, L.baseH + L.flangeH * 0.45, 0);
    animGroup.add(mountFlange);
    flangeGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.020 * S], [0.020 * S, 0.026 * S], [0, 0.026 * S]
    ], 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        const bolt = makeMesh(`rcs_base_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(Math.cos(ang) * (octR * 0.84), L.baseH + L.flangeH * 0.88, Math.sin(ang) * (octR * 0.84));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 2. Main Sculpted Tapered RCS Manifold Housing
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.048 * S, {
        segments: 2, smoothness: 2.50, taper: 0.86, taperAnchor: 'bottom'
    }));
    const mainHousing = markNamedPart(makeMesh('rcs_main_housing', housingGeo, matHull));
    mainHousing.position.set(0, L.housingY, 0);
    animGroup.add(mainHousing);
    housingGeo.dispose();

    // Structural belly band & upper shoulder collar
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.30 * S, 0], [0.30 * S, 0.045 * S], [0.275 * S, 0.075 * S], [0, 0.075 * S]
    ], 16));
    const upperCollar = markNamedPart(makeMesh('rcs_upper_collar', collarGeo, matFrame));
    upperCollar.position.set(0, L.housingTopY - 0.015 * S, 0);
    animGroup.add(upperCollar);
    collarGeo.dispose();

    // 3. Top Recessed Stator Shroud & Concentric Cryo-Turbopump Rotor (rotor_pivot)
    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShroudOuter, 0],
        [L.rShroudOuter, 0.105 * S],
        [L.rShroudOuter - 0.018 * S, 0.120 * S],
        [L.rShroudInner, 0.120 * S],
        [L.rShroudInner, 0.025 * S],
        [0, 0.025 * S]
    ], 20));
    const topShroud = markNamedPart(makeMesh('rcs_top_shroud', shroudGeo, matFrame));
    topShroud.position.set(0, L.housingTopY + 0.052 * S, 0);
    animGroup.add(topShroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'cryo_turbopump',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.045 * S], [0.068 * S, -0.045 * S], [0.068 * S, 0.042 * S],
        [0.046 * S, 0.062 * S], [0, 0.062 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('rcs_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor - 0.014 * S, 0.013 * S, 8, 20);
    rotorRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('rcs_rotor_ring', rotorRingGeo, matRotor));
    rotorRingGeo.dispose();

    const bladeGeo = makeRoundedBox(0.024 * S, 0.044 * S, L.rRotor - 0.055 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const blade = makeMesh(`rcs_rotor_blade_${i + 1}`, bladeGeo, matRotor);
        const rMid = 0.055 * S + (L.rRotor - 0.055 * S) * 0.46;
        blade.position.set(Math.sin(ang) * rMid, 0.004 * S, Math.cos(ang) * rMid);
        blade.rotation.set(0, ang, 0.28);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 4. Core Reaction Chamber Pivot (core_pivot) & Recessed Viewport Slits
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const coreOrb = makeMesh('rcs_core_orb', new THREE.SphereGeometry(0.085 * S, 12, 10), matGlow, false);
    corePivot.add(coreOrb);

    // Front-lower telemetry & pressure gauge cluster (proud of tapered housing wall)
    const frontBay = markNamedPart(makeMesh(
        'rcs_front_bay',
        makeRecessedPanel(0.32 * S, 0.14 * S, 0.055 * S, 0.024 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    ));
    frontBay.position.set(0, 0.255 * S, 0.355 * S);
    animGroup.add(frontBay);

    const matPlacard = makeCanvasDecal('mat_rcs_placard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 + 6, 36);
            ctx2d.lineTo(i * 44 - 16, 36);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('RCS-04 QUAD', 24, 106, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('N2O4 / MMH  320 PSI', 24, 152, w - 48);
        ctx2d.fillStyle = '#2B3544';
        ctx2d.fillRect(24, 178, w - 48, 22);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 178, (w - 48) * 0.74, 22);
    }, {
        width: 512, height: 224, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('rcs_front_placard', frontBay, matPlacard, [0.255 * S, 0.088 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.020 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Dedicated circular pressure gauge housing on front-left shoulder
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.048 * S], [L.rGauge * 0.88, 0.056 * S], [0, 0.056 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('rcs_pressure_gauge_housing', gaugeBodyGeo, matFrame));
    gaugeHousing.position.set(-0.22 * S, 0.63 * S, 0.312 * S);
    animGroup.add(gaugeHousing);
    gaugeBodyGeo.dispose();

    const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.90, 0.010 * S, 8, 18);
    const gaugeBezel = makeMesh('rcs_gauge_bezel', gaugeBezelGeo, matHardware);
    gaugeBezel.position.set(-0.22 * S, 0.63 * S, 0.368 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_rcs_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 7 ? '#FF3B6B' : '#B8C4D0';
            ctx2d.lineWidth = 7;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.77, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    const dialDiam = L.rGauge * 2 * 0.84;
    mountSurfaceDecal('rcs_gauge_dial', gaugeHousing, matGaugeDial, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeGlassGeo = new THREE.CylinderGeometry(L.rGauge * 0.86, L.rGauge * 0.86, 0.008 * S, 16);
    gaugeGlassGeo.rotateX(Math.PI * 0.5);
    const gaugeGlass = makeMesh('rcs_gauge_glass', gaugeGlassGeo, matGlass, false);
    gaugeGlass.position.set(-0.22 * S, 0.63 * S, 0.378 * S);
    animGroup.add(gaugeGlass);
    gaugeGlassGeo.dispose();

    // Front-right status beacon
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.022 * S], [0.032 * S, 0.036 * S], [0, 0.036 * S]], 10);
    beaconBaseGeo.rotateX(Math.PI * 0.5);
    const beaconBase = makeMesh('rcs_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(0.22 * S, 0.63 * S, 0.312 * S);
    const beaconLens = makeMesh('rcs_beacon_lens', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    beaconLens.position.set(0.22 * S, 0.63 * S, 0.354 * S);
    animGroup.add(beaconBase, beaconLens);
    beaconBaseGeo.dispose();

    // Rear (-Z) Heat-Exchanger Radiator & Umbilical Panel (back_34 polish)
    const rearRadiator = markNamedPart(makeMesh(
        'rcs_rear_radiator',
        makeRoundedBox(0.36 * S, 0.16 * S, 0.06 * S, 0.012 * S, 1, 2.5),
        matFrame
    ));
    rearRadiator.position.set(0, 0.26 * S, -0.355 * S);
    animGroup.add(rearRadiator);

    const finGeo = makeRoundedBox(0.30 * S, 0.016 * S, 0.042 * S, 0.004 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rcs_radiator_fin_${f + 1}`, finGeo, matHardware);
        fin.position.set(0, 0.215 * S + f * 0.030 * S, -0.392 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 5. Four Articulated De Laval Bell Thruster Nozzles (+Z, -Z, +X, -X)
    const nLen = L.nozzleLen;
    const rM = L.rNozzleMount;
    const rT = L.rNozzleThroat;
    const rE = L.rNozzleExit;
    const wallT = 0.012 * S * nozzleSize;
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.04 * S],
        [rM, -0.04 * S],
        [rM * 0.96, 0.02 * S],
        [rT, 0.06 * S],
        [rT + (rE - rT) * 0.34, nLen * 0.35],
        [rT + (rE - rT) * 0.72, nLen * 0.68],
        [rE, nLen * 0.96],
        [rE, nLen],
        [rE - wallT, nLen],
        [rT + (rE - rT) * 0.64 - wallT, nLen * 0.66],
        [rT * 0.78, 0.075 * S],
        [0, 0.075 * S]
    ], 18));

    const collarGimbalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.04 * S], [rM * 1.24, -0.04 * S], [rM * 1.24, 0.038 * S], [rM * 1.08, 0.056 * S], [0, 0.056 * S]
    ], 14));

    const glowRingGeo = new THREE.TorusGeometry(rT * 0.86, 0.010 * S * nozzleSize, 8, 14);
    glowRingGeo.rotateX(Math.PI * 0.5);

    const nozzleDefs = [
        { key: 'f', idx: 1, pos: [0, L.nozzleY, L.nozzleMountDist], rot: [Math.PI * 0.5, 0, 0], dir: [0, 0, 1], limits: { x: [-12, 12], y: [-12, 12] } },
        { key: 'b', idx: 2, pos: [0, L.nozzleY, -L.nozzleMountDist], rot: [-Math.PI * 0.5, 0, 0], dir: [0, 0, -1], limits: { x: [-12, 12], y: [-12, 12] } },
        { key: 'l', idx: 3, pos: [L.nozzleMountDist, L.nozzleY, 0], rot: [0, 0, -Math.PI * 0.5], dir: [1, 0, 0], limits: { y: [-12, 12], z: [-12, 12] } },
        { key: 'r', idx: 4, pos: [-L.nozzleMountDist, L.nozzleY, 0], rot: [0, 0, Math.PI * 0.5], dir: [-1, 0, 0], limits: { y: [-12, 12], z: [-12, 12] } }
    ];

    for (const nd of nozzleDefs) {
        const gimbalCollar = makeMesh(`rcs_gimbal_collar_${nd.key}`, collarGimbalGeo, matFrame);
        gimbalCollar.position.set(nd.dir[0] * (L.nozzleMountDist - 0.038 * S), L.nozzleY, nd.dir[2] * (L.nozzleMountDist - 0.038 * S));
        gimbalCollar.rotation.set(nd.rot[0], nd.rot[1], nd.rot[2]);
        animGroup.add(gimbalCollar);

        const nPivot = markNamedPart(mountPivotAtLocal(`thruster_${nd.key}_pivot`, animGroup, nd.pos, {
            role: 'thruster_gimbal',
            order: 'XYZ',
            axes: Object.keys(nd.limits),
            limitsDeg: nd.limits
        }));
        const nOffset = makeOffsetGroup(nPivot, `thruster_${nd.key}_offset`, { rot: nd.rot });
        nOffset.add(markNamedPart(makeMesh(`rcs_nozzle_bell_${nd.key}`, bellGeo, matNozzle)));

        const throatGlow = makeMesh(`rcs_throat_glow_${nd.key}`, glowRingGeo, matGlow, false);
        throatGlow.position.set(0, 0.095 * S, 0);
        nOffset.add(throatGlow);

        // External stiffening rib band on bell exterior
        const ribBandGeo = new THREE.TorusGeometry(rT + (rE - rT) * 0.56, 0.008 * S * nozzleSize, 6, 16);
        ribBandGeo.rotateX(Math.PI * 0.5);
        const ribBand = makeMesh(`rcs_nozzle_rib_${nd.key}`, ribBandGeo, matHardware);
        ribBand.position.set(0, nLen * 0.52, 0);
        nOffset.add(ribBand);
        ribBandGeo.dispose();

        // Propellant feed line curving from top manifold down into gimbal collar
        const feedPts = [
            [nd.dir[0] * 0.21 * S, L.housingTopY + 0.03 * S, nd.dir[2] * 0.21 * S],
            [nd.dir[0] * 0.33 * S, L.housingTopY - 0.02 * S, nd.dir[2] * 0.33 * S],
            [nd.dir[0] * 0.35 * S, L.nozzleY + 0.08 * S, nd.dir[2] * 0.35 * S],
            [nd.dir[0] * 0.33 * S, L.nozzleY + 0.01 * S, nd.dir[2] * 0.33 * S]
        ];
        const feedGeo = makeTaperedTube(feedPts, 0.018 * S, 10, 8, { profile: 'round' });
        animGroup.add(makeMesh(`rcs_feed_line_${nd.key}`, feedGeo, matHardware));
        feedGeo.dispose();

        // Thruster exhaust VFX socket on moving offset (+Y along bell exit)
        addSocket(`thruster_fx_${nd.idx}`, nOffset, [0, nLen + 0.01 * S, 0], [-Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }
    bellGeo.dispose();
    collarGimbalGeo.dispose();
    glowRingGeo.dispose();

    // 6. Standard Side Propellant Feed Pipe Flanges (port_a, port_b)
    const pipeFlangeGeo = makeLatheProfile([
        [0, 0], [L.rPortFlange, 0], [L.rPortFlange, 0.032 * S],
        [L.rPortFlange * 0.72, 0.032 * S], [L.rPortFlange * 0.72, 0.125 * S],
        [L.rPortFlange * 0.52, 0.125 * S], [0, 0.125 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`rcs_pipe_port_${sgn > 0 ? 'b' : 'a'}`, pipeFlangeGeo, matFrame);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.345 * S, L.portY, 0);
        animGroup.add(portMesh);
    }
    pipeFlangeGeo.dispose();

    // 7. Structure Knob A: Diagonal Protective Roll-Cage Bumper (hasProtectiveCage)
    if (L.hasProtectiveCage) {
        const cornerSigns = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
        for (let i = 0; i < cornerSigns.length; i++) {
            const [sx, sz] = cornerSigns[i];
            const hoopPts = [
                [sx * 0.38 * S, L.baseH + 0.04 * S, sz * 0.38 * S],
                [sx * 0.45 * S, 0.32 * S, sz * 0.45 * S],
                [sx * 0.41 * S, 0.62 * S, sz * 0.41 * S],
                [sx * 0.25 * S, L.housingTopY + 0.02 * S, sz * 0.25 * S]
            ];
            const hoopGeo = makeTaperedTube(hoopPts, 0.022 * S, 12, 8, { profile: 'round' });
            const hoop = makeMesh(`rcs_cage_hoop_${i + 1}`, hoopGeo, matFrame);
            if (i === 0) markNamedPart(hoop);
            animGroup.add(hoop);
            hoopGeo.dispose();

            const clampGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.068 * S, 0.010 * S, 1, 2.5);
            const clampPad = makeMesh(`rcs_cage_anchor_${i + 1}`, clampGeo, matHardware);
            clampPad.position.set(sx * 0.38 * S, L.baseH + 0.065 * S, sz * 0.38 * S);
            clampPad.rotation.y = Math.PI * 0.25;
            animGroup.add(clampPad);
            clampGeo.dispose();
        }
    }

    // 8. Structure Knob B: Asymmetric Helium Pressurant Tank & Telemetry Pod (hasTelemetryPod)
    if (L.hasTelemetryPod) {
        const podX = 0.34 * S;
        const podZ = -0.34 * S;
        const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.17 * S],
            [0.055 * S, -0.155 * S],
            [0.088 * S, -0.105 * S],
            [0.092 * S, 0.0],
            [0.088 * S, 0.105 * S],
            [0.055 * S, 0.155 * S],
            [0, 0.17 * S]
        ], 14));
        const heliumTank = markNamedPart(makeMesh('rcs_helium_tank', tankGeo, matHull));
        heliumTank.position.set(podX, 0.42 * S, podZ);
        animGroup.add(heliumTank);
        tankGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(0.094 * S, 0.011 * S, 8, 16);
        bandGeo.rotateX(Math.PI * 0.5);
        for (const dy of [-0.07 * S, 0.07 * S]) {
            const band = makeMesh(`rcs_tank_band_${dy > 0 ? 'top' : 'bot'}`, bandGeo, matFrame);
            band.position.set(podX, 0.42 * S + dy, podZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        // Mounting bracket connecting tank into main housing (zero float)
        const bracketGeo = makeRoundedBox(0.16 * S, 0.18 * S, 0.075 * S, 0.012 * S, 1, 2.5);
        const bracket = makeMesh('rcs_tank_bracket', bracketGeo, matFrame);
        bracket.position.set(podX * 0.72, 0.42 * S, podZ * 0.72);
        bracket.rotation.y = Math.PI * 0.25;
        animGroup.add(bracket);
        bracketGeo.dispose();

        // Curved regulator feed pipe + compact telemetry antenna
        const regPipeGeo = makeTaperedTube([
            [podX, 0.57 * S, podZ],
            [podX * 0.92, 0.68 * S, podZ * 0.92],
            [podX * 0.58, 0.73 * S, podZ * 0.58]
        ], 0.015 * S, 8, 8, { profile: 'round' });
        animGroup.add(makeMesh('rcs_tank_regulator_pipe', regPipeGeo, matHardware));
        regPipeGeo.dispose();

        const antGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.012 * S, 0.16 * S], [0.022 * S, 0.18 * S], [0, 0.195 * S]], 8);
        const antenna = makeMesh('rcs_telemetry_antenna', antGeo, matHardware);
        antenna.position.set(podX + 0.04 * S, 0.54 * S, podZ - 0.04 * S);
        animGroup.add(antenna);
        antGeo.dispose();
    }

    // 9. Standard Machinery Sockets & Colliders
    addSocket('port_a', animGroup, [-0.47 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.47 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePad, mountFlange, mainHousing], { name: 'col_rcs_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([topShroud, rotorPivot], { name: 'col_rcs_rotor_shroud', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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
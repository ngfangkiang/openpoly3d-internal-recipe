// Asset: giant_ice_chisel_tip | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Blueprint: Heavy industrial arctic ice-breaker chisel head on a reinforced mounting plinth with rotary indexing gear, cryo-accumulator valve, and frost-encrusted faceted tungsten chisel tip.

export const meta = {
    id: 'giant_ice_chisel_tip',
    name: 'Giant Ice Chisel Tip',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'cryo_breaker'],
    sceneTags: ['ice', 'chisel', 'arctic', 'industrial', 'machinery', 'cryo', 'breaker', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_steel', options: ['arctic_steel', 'glacier_cobalt', 'hazard_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chiselLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasFrostGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arctic Cryo Chisel',
            values: { colorway: 'arctic_steel', accentColor: '', chiselLength: 1.0, teethCount: 12, hasFrostGuard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Breaker',
            values: { colorway: 'hazard_brass', accentColor: '', chiselLength: 0.85, teethCount: 8, hasFrostGuard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Glacier Titan Chisel',
            values: { colorway: 'glacier_cobalt', accentColor: '', chiselLength: 1.25, teethCount: 16, hasFrostGuard: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Cryo Active',
            values: { colorway: 'arctic_steel', accentColor: '#00E5FF', chiselLength: 1.05, teethCount: 12, hasFrostGuard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Forge Tip',
            values: { colorway: 'hazard_brass', accentColor: '#FF9E2C', chiselLength: 1.15, teethCount: 14, hasFrostGuard: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arctic_ice_drill_rig', 'cryo_hydraulic_press', 'glacier_breaker_claw', 'arctic_coolant_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_steel', 'glacier_cobalt', 'hazard_brass'], 'arctic_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chiselLength = clamp(options.chiselLength, 0.8, 1.25, 1.0);
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasFrostGuard = options.hasFrostGuard !== undefined ? Boolean(options.hasFrostGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chiselLength, teethCount, hasFrostGuard, nightMode, scale: S });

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
        arctic_steel: {
            housing: '#3E4856',
            chisel: '#C4D4E4',
            gear: '#D4A24C',
            trim: '#2F6FD6',
            base: '#282E38',
            ice: '#9CE4FA',
            glow: '#00E5FF'
        },
        glacier_cobalt: {
            housing: '#2B425B',
            chisel: '#D4E4F2',
            gear: '#B8C4D0',
            trim: '#4EA2E8',
            base: '#222832',
            ice: '#B2F0FF',
            glow: '#38E8FF'
        },
        hazard_brass: {
            housing: '#3A414A',
            chisel: '#BCC8D4',
            gear: '#D4A24C',
            trim: '#D98A2B',
            base: '#252932',
            ice: '#8FD3F4',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        chiselLength,
        baseW: 1.32 * S,
        baseH: 0.16 * S,
        baseD: 1.08 * S,
        deckY: 0.23 * S,
        housingW: 0.94 * S,
        housingH: 0.66 * S,
        housingD: 0.58 * S,
        housingCenterY: 0.54 * S,
        housingTopY: 0.87 * S,
        collarTopY: 1.11 * S,
        axleY: 0.50 * S,
        gearZ: 0.37 * S,
        rGear: 0.22 * S,
        rTank: 0.11 * S,
        tankX: -0.33 * S,
        tankZ: -0.35 * S,
        valveY: 0.92 * S,
        rValve: 0.13 * S,
        bladeBaseY: 0.30 * S,
        chiselTipLocalY: (0.30 + 1.08 * chiselLength) * S,
        slideStroke: 0.12 * S
    });

    const matBase = makeMat('mat_chisel_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_chisel_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matChisel = makeMat('mat_chisel_blade', 'metal_hardware', {
        color: pal.chisel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matGear = makeMat('mat_chisel_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_chisel_valve', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_chisel_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.14, microKind: 'rubber'
    });
    const matIce = makeMat('mat_chisel_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_chisel_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chisel_base) matByName.mat_chisel_base.color.set(p.base);
        if (matByName.mat_chisel_housing) matByName.mat_chisel_housing.color.set(p.housing);
        if (matByName.mat_chisel_blade) matByName.mat_chisel_blade.color.set(p.chisel);
        if (matByName.mat_chisel_gear) matByName.mat_chisel_gear.color.set(p.gear);
        if (matByName.mat_chisel_valve) matByName.mat_chisel_valve.color.set(p.gear);
        if (matByName.mat_chisel_trim) matByName.mat_chisel_trim.color.set(p.trim);
        if (matByName.mat_chisel_ice) matByName.mat_chisel_ice.color.set(p.ice);
        if (matByName.mat_chisel_glow) {
            matByName.mat_chisel_glow.color.set(g);
            setDayEmissive(matByName.mat_chisel_glow, g, 0.28);
            setNightEmissive(matByName.mat_chisel_glow, g, 1.55);
        }
    });

    // 1. Heavy Mounting Plinth & Stepped Deck
    const baseSlab = markNamedPart(makeMesh('mach_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const baseStep = markNamedPart(makeMesh('mach_base_step', makeRoundedBox(1.12 * S, 0.08 * S, 0.90 * S, 0.02 * S, 2, 2.55), matHousing));
    baseStep.position.set(0, L.baseH + 0.03 * S, 0);
    animGroup.add(baseStep);

    const boltGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.026 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`mach_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matGear);
            bolt.position.set(sx * 0.57 * S, L.baseH - 0.004 * S, sz * 0.45 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Main Hydraulic Percussion Housing & Top Collar
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.04 * S, 2, 2.55));
    const housing = markNamedPart(makeMesh('mach_main_housing', housingGeo, matHousing));
    housing.position.set(0, L.housingCenterY, 0);
    animGroup.add(housing);
    housingGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.04 * S], [0.27 * S, -0.04 * S], [0.27 * S, 0.07 * S],
        [0.24 * S, 0.10 * S], [0.24 * S, 0.19 * S], [0.21 * S, 0.24 * S], [0, 0.24 * S]
    ], 16);
    const collarRing = markNamedPart(makeMesh('mach_collar_ring', bakeConvexEdgeHighlight(collarGeo), matHousing));
    collarRing.position.set(0, L.housingTopY, 0);
    animGroup.add(collarRing);
    collarGeo.dispose();

    const lugGeo = makeRoundedBox(0.07 * S, 0.14 * S, 0.09 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const lug = makeMesh(`mach_collar_lug_${i + 1}`, lugGeo, matTrim);
        lug.position.set(Math.cos(ang) * 0.24 * S, L.housingTopY + 0.11 * S, Math.sin(ang) * 0.24 * S);
        lug.rotation.y = -ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 3. Flanged Cryo Pipe Ports (+X / -X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.036 * S],
        [0.095 * S, 0.036 * S], [0.095 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`mach_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHousing);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.housingW * 0.5 - 0.02 * S), L.axleY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 4. Front Circular Pressure Gauge & Rear Industrial Stencil Decals
    const matGauge = makeCanvasDecal('mat_cryo_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B26';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#4EA2E8';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.75, Math.PI * 1.9);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2
    });
    mountSurfaceDecal('mach_cryo_gauge', housing, matGauge, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', offsetUV: [-0.31 * S, 0.18 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(0.084 * S, 0.012 * S, 8, 16);
    const gaugeRim = makeMesh('mach_gauge_rim', gaugeRimGeo, matGear);
    gaugeRim.position.set(-0.31 * S, L.housingCenterY + 0.18 * S, L.housingD * 0.5 + 0.006 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matStencil = makeCanvasDecal('mat_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CRYO-09', w * 0.5, h * 0.52, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('ICE CHISEL', w * 0.5, h * 0.78, w * 0.86);
    }, { width: 256, height: 144, transparent: false });
    mountSurfaceDecal('mach_rear_stencil', housing, matStencil, [0.34 * S, 0.18 * S], {
        face: '-z', offsetUV: [0, 0.18 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Rear Cooling Fins, Asymmetric Cryo Tank & Rotary Valve Wheel (rotor_pivot)
    const finGeo = makeRoundedBox(0.46 * S, 0.032 * S, 0.065 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`mach_cooling_fin_${f + 1}`, finGeo, matHousing);
        fin.position.set(0.14 * S, L.deckY + 0.10 * S + f * 0.11 * S, -L.housingD * 0.5 - 0.02 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank, 0], [L.rTank, 0.54 * S],
        [L.rTank * 0.72, 0.60 * S], [L.rTank * 0.36, 0.62 * S], [0, 0.62 * S]
    ], 14);
    const cryoTank = markNamedPart(makeMesh('mach_cryo_tank', tankGeo, matTrim));
    cryoTank.position.set(L.tankX, L.deckY - 0.01 * S, L.tankZ);
    animGroup.add(cryoTank);
    tankGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.012 * S, 8, 16);
    bandGeo.rotateX(Math.PI * 0.5);
    for (let b = 0; b < 2; b++) {
        const band = makeMesh(`mach_tank_band_${b + 1}`, bandGeo, matHousing);
        band.position.set(L.tankX, L.deckY + 0.14 * S + b * 0.28 * S, L.tankZ);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const valveStemGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.12 * S], [0, 0.12 * S]], 10);
    const valveStem = makeMesh('mach_valve_stem', valveStemGeo, matHousing);
    valveStem.position.set(L.tankX, L.deckY + 0.59 * S, L.tankZ);
    animGroup.add(valveStem);
    valveStemGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.tankX, L.valveY, L.tankZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, 16);
    vRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('mach_valve_rim', vRimGeo, matValve));
    vRimGeo.dispose();
    const vSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.018 * S, 0.02 * S, 0.005 * S, 1, 2.5);
    const vSpoke1 = makeMesh('mach_valve_spoke_1', vSpokeGeo, matValve);
    const vSpoke2 = makeMesh('mach_valve_spoke_2', vSpokeGeo, matValve);
    vSpoke2.rotation.y = Math.PI * 0.5;
    rotorPivot.add(vSpoke1, vSpoke2);
    vSpokeGeo.dispose();

    // 6. Asymmetric Top Status Beacon
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.05 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const beaconBase = makeMesh('mach_beacon_base', beaconBaseGeo, matHousing);
    beaconBase.position.set(0.34 * S, L.housingTopY - 0.01 * S, 0.14 * S);
    const beaconDome = makeMesh('mach_status_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.34 * S, L.housingTopY + 0.055 * S, 0.14 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // 7. Front Rotary Percussion Indexing Gear (gear_pivot)
    const shaftGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.14 * S], [0, 0.14 * S]], 12);
    shaftGeo.rotateX(Math.PI * 0.5);
    const gearShaft = makeMesh('mach_gear_shaft', shaftGeo, matHousing);
    gearShaft.position.set(0, L.axleY, L.housingD * 0.5 - 0.04 * S);
    animGroup.add(gearShaft);
    shaftGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rGear, L.rGear * 0.78, 0.46),
        0.08 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('mach_primary_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.055 * S], [0.085 * S, -0.055 * S], [0.085 * S, 0.055 * S], [0, 0.055 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('mach_gear_hub', hubGeo, matHousing));
    hubGeo.dispose();

    // 8. Giant Ice Chisel Tip Assembly (Prismatic Striker Pivot)
    const chiselPivot = markNamedPart(mountPivotAtLocal('chisel_tip_pivot', animGroup, [0, L.collarTopY, 0], {
        role: 'chisel_striker',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.slideStroke] },
        defaultOpenRatio: 0
    }));

    const shankGeo = makeLatheProfile([
        [0, -0.18 * S], [0.15 * S, -0.18 * S], [0.15 * S, 0.18 * S],
        [0.18 * S, 0.24 * S], [0.18 * S, 0.30 * S], [0, 0.30 * S]
    ], 8);
    chiselPivot.add(markNamedPart(makeMesh('chisel_shank', bakeConvexEdgeHighlight(makeFaceted(shankGeo)), matChisel)));
    shankGeo.dispose();

    const shoulderGeo = makeLatheProfile([
        [0, 0.21 * S], [0.215 * S, 0.21 * S], [0.225 * S, 0.26 * S],
        [0.205 * S, 0.33 * S], [0, 0.33 * S]
    ], 8);
    chiselPivot.add(markNamedPart(makeMesh('chisel_shoulder_collar', bakeConvexEdgeHighlight(makeFaceted(shoulderGeo)), matTrim)));
    shoulderGeo.dispose();

    const bladeH = 1.08 * chiselLength * S;
    const bladePts = [
        [-0.20 * S, L.bladeBaseY],
        [0.20 * S, L.bladeBaseY],
        [0.24 * S, L.bladeBaseY + bladeH * 0.30],
        [0.14 * S, L.bladeBaseY + bladeH * 0.72],
        [0.022 * S, L.chiselTipLocalY],
        [-0.022 * S, L.chiselTipLocalY],
        [-0.14 * S, L.bladeBaseY + bladeH * 0.72],
        [-0.24 * S, L.bladeBaseY + bladeH * 0.30]
    ];
    const bladeRaw = makeBeveledExtrude(bladePts, 0.22 * S, 0.028 * S, {
        axis: 'z', bevelSegments: 2, bevelDepth: 0.032 * S
    });
    const bladeGeo = bakeConvexEdgeHighlight(makeFaceted(bladeRaw));
    chiselPivot.add(markNamedPart(makeMesh('chisel_main_blade', bladeGeo, matChisel)));
    bladeGeo.dispose();

    const ribPts = [
        [0, L.bladeBaseY + 0.02 * S],
        [0.075 * S, L.bladeBaseY + bladeH * 0.14],
        [0.055 * S, L.bladeBaseY + bladeH * 0.68],
        [0, L.chiselTipLocalY - 0.06 * S],
        [-0.02 * S, L.bladeBaseY + bladeH * 0.40]
    ];
    const ribRaw = makeBeveledExtrude(ribPts, 0.075 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 });
    const ribGeo = bakeConvexEdgeHighlight(makeFaceted(ribRaw));
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`chisel_spine_rib_${sgn > 0 ? 'f' : 'b'}`, ribGeo, matHousing);
        rib.position.set(0, 0, sgn * 0.105 * S);
        if (sgn < 0) rib.rotation.y = Math.PI;
        chiselPivot.add(rib);
    }
    ribGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, bladeH * 0.34, 0.16 * S, 0.012 * S, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`chisel_edge_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matGear);
        cheek.position.set(sgn * 0.215 * S, L.bladeBaseY + bladeH * 0.24, 0);
        cheek.rotation.z = sgn * 0.12;
        chiselPivot.add(cheek);
    }
    cheekGeo.dispose();

    // Sculpted Crystalline Frost Shards Clinging to Chisel Shoulders & Flanks
    const shardSpecs = [
        { name: 'chisel_ice_shard_1', pos: [0.16 * S, L.bladeBaseY + 0.08 * S, 0.11 * S], rot: [0.22, 0.3, -0.35], r: 0.085 * S, sy: 1.9 },
        { name: 'chisel_ice_shard_2', pos: [-0.17 * S, L.bladeBaseY + 0.16 * S, -0.09 * S], rot: [-0.18, -0.4, 0.32], r: 0.078 * S, sy: 1.75 },
        { name: 'chisel_ice_shard_3', pos: [0.11 * S, L.bladeBaseY + bladeH * 0.42, -0.10 * S], rot: [-0.25, 0.2, -0.22], r: 0.062 * S, sy: 1.85 }
    ];
    for (let i = 0; i < shardSpecs.length; i++) {
        const sp = shardSpecs[i];
        const shardGeo = makeFaceted(makeSmoothBlob(sp.r, { wSeg: 6, hSeg: 5, amp: 0.22, freq: 2.6, scaleX: 0.72, scaleY: sp.sy, scaleZ: 0.68, seed: 41 + i * 17 }));
        const shard = makeMesh(sp.name, shardGeo, matIce, false);
        shard.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        shard.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        chiselPivot.add(shard);
        shardGeo.dispose();
    }

    // 9. Optional Frost Guard Bumper Hoops, Cryo Hoses & Vent Cores (Structure Knob)
    if (hasFrostGuard) {
        for (const sgn of [-1, 1]) {
            const guardGeo = makeTaperedTube([
                [sgn * 0.44 * S, L.housingTopY - 0.04 * S, 0.18 * S],
                [sgn * 0.56 * S, L.housingTopY + 0.14 * S, 0.12 * S],
                [sgn * 0.52 * S, L.collarTopY + 0.16 * S, 0],
                [sgn * 0.56 * S, L.housingTopY + 0.14 * S, -0.12 * S],
                [sgn * 0.44 * S, L.housingTopY - 0.04 * S, -0.18 * S]
            ], 0.028 * S, 16, 8);
            animGroup.add(markNamedPart(makeMesh(`mach_frost_guard_${sgn > 0 ? 'l' : 'r'}`, guardGeo, matTrim)));
            guardGeo.dispose();

            const hoseGeo = makeTaperedTube([
                [sgn * 0.42 * S, L.housingCenterY + 0.14 * S, -0.22 * S],
                [sgn * 0.50 * S, L.housingTopY + 0.02 * S, -0.16 * S],
                [sgn * 0.24 * S, L.housingTopY + 0.16 * S, -0.06 * S]
            ], 0.022 * S, 12, 8);
            animGroup.add(makeMesh(`mach_cryo_hose_${sgn > 0 ? 'l' : 'r'}`, hoseGeo, matBase));
            hoseGeo.dispose();

            const coreGeo = makeRoundedBox(0.05 * S, 0.09 * S, 0.08 * S, 0.01 * S, 1, 2.4);
            const core = makeMesh(`mach_cryo_core_${sgn > 0 ? 'l' : 'r'}`, coreGeo, matGlow, false);
            core.position.set(sgn * 0.25 * S, L.housingTopY + 0.14 * S, 0);
            animGroup.add(core);
            coreGeo.dispose();
        }
    }

    // 10. Hardware Sockets & Analytical Physics Colliders
    addSocket('port_a', animGroup, [-(L.housingW * 0.5 + 0.14 * S), L.axleY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.14 * S, L.axleY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('chisel_tip', chiselPivot, [0, L.chiselTipLocalY, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider([baseSlab, housing, collarRing], { name: 'col_machinery_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(chiselPivot, { name: 'col_chisel_blade', type: 'capsule', parentNode: chiselPivot, axis: 'y', layer: 'mechanism' });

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
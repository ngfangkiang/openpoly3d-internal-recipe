// Asset: meshed_brass_gear | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'meshed_brass_gear',
    name: 'Meshed Brass Gear',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['gear', 'brass', 'steampunk', 'clockwork', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'antique_brass', options: ['antique_brass', 'factory_steel', 'oxidized_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 10, max: 16, step: 2 },
        spokeCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasGuardCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Antique Brass Drive',
            values: { colorway: 'antique_brass', accentColor: '', teethCount: 12, spokeCount: 5, hasGuardCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 10-Tooth Open',
            values: { colorway: 'factory_steel', accentColor: '', teethCount: 10, spokeCount: 4, hasGuardCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 16-Tooth Guarded',
            values: { colorway: 'oxidized_bronze', accentColor: '', teethCount: 16, spokeCount: 6, hasGuardCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Clockwork',
            values: { colorway: 'antique_brass', accentColor: '#00E5FF', teethCount: 12, spokeCount: 5, hasGuardCage: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Exposed Steel Gear Train',
            values: { colorway: 'factory_steel', accentColor: '#FF9E2C', teethCount: 14, spokeCount: 6, hasGuardCage: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['steampunk_pressure_boiler', 'brass_conduit_manifold', 'clockwork_pendulum_escapement', 'industrial_steam_valve'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['antique_brass', 'factory_steel', 'oxidized_bronze'], 'antique_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 16, 12);
    const spokeCount = clampInt(options.spokeCount, 4, 6, 5);
    const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, spokeCount, hasGuardCage, nightMode, scale: S });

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
        antique_brass: { brass: '#D4A24C', pinion: '#C5903E', iron: '#3A414A', steel: '#B8C4D0', base: '#2B3038', rubber: '#22252B', glow: '#FF9E2C' },
        factory_steel: { brass: '#B8C4D0', pinion: '#D4A24C', iron: '#323842', steel: '#D8E0E8', base: '#242830', rubber: '#1E2127', glow: '#00E5FF' },
        oxidized_bronze: { brass: '#B87A44', pinion: '#588B7E', iron: '#2F363B', steel: '#9AA8B2', base: '#262B2E', rubber: '#1F2326', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.antique_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pinionTeeth = 8;
    const mod = 0.064 * S;
    const rPrimaryPitch = 0.5 * mod * teethCount;
    const rPrimaryOuter = rPrimaryPitch + 0.85 * mod;
    const rPrimaryInner = rPrimaryPitch - 1.02 * mod;
    const rPinionPitch = 0.5 * mod * pinionTeeth;
    const rPinionOuter = rPinionPitch + 0.85 * mod;
    const rPinionInner = rPinionPitch - 1.02 * mod;
    const meshDist = rPrimaryPitch + rPinionPitch + 0.004 * S;
    const meshAngle = 0.22;
    const primaryX = -meshDist * 0.36;
    const primaryY = 0.20 * S + rPrimaryOuter + 0.08 * S;
    const pinionX = primaryX + Math.cos(meshAngle) * meshDist;
    const pinionY = primaryY + Math.sin(meshAngle) * meshDist;
    const pinionPhaseRad = meshAngle + Math.PI + (Math.PI / pinionTeeth) - (meshAngle * (teethCount / pinionTeeth));
    const totalSpanW = (pinionX + rPinionOuter) - (primaryX - rPrimaryOuter);

    const L = strictLayout({
        S,
        teethCount,
        pinionTeeth,
        spokeCount,
        hasGuardCage: hasGuardCage ? 1 : 0,
        mod,
        rPrimaryPitch,
        rPrimaryOuter,
        rPrimaryInner,
        rPinionPitch,
        rPinionOuter,
        rPinionInner,
        meshDist,
        meshAngle,
        primaryX,
        primaryY,
        pinionX,
        pinionY,
        pinionPhaseRad,
        baseW: Math.max(1.48 * S, totalSpanW + 0.24 * S),
        baseH: 0.16 * S,
        baseD: 0.88 * S,
        housingW: Math.max(1.18 * S, meshDist + 0.42 * S),
        housingH: Math.max(0.74 * S, pinionY - 0.08 * S),
        housingD: 0.46 * S,
        housingZ: -0.14 * S,
        gearZ: 0.24 * S,
        gearThick: 0.11 * S,
        rGauge: 0.11 * S,
        primaryRpm: 16,
        pinionRpm: -16 * (teethCount / pinionTeeth)
    });

    const matBrassSpin = makeMat('mat_gear_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z', weathering: roleProfile.weatheringPreset
    });
    const matPinionSpin = makeMat('mat_gear_pinion', 'metal_hardware', {
        color: pal.pinion, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_z', weathering: roleProfile.weatheringPreset
    });
    const matBrassStatic = makeMat('mat_gear_brass_static', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
    });
    const matSteelSpin = makeMat('mat_gear_steel_spin', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matIron = makeMat('mat_gear_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBase = makeMat('mat_gear_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_gear_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_gear_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gear_brass) matByName.mat_gear_brass.color.set(p.brass);
        if (matByName.mat_gear_pinion) matByName.mat_gear_pinion.color.set(p.pinion);
        if (matByName.mat_gear_brass_static) matByName.mat_gear_brass_static.color.set(p.brass);
        if (matByName.mat_gear_steel_spin) matByName.mat_gear_steel_spin.color.set(p.steel);
        if (matByName.mat_gear_iron) matByName.mat_gear_iron.color.set(p.iron);
        if (matByName.mat_gear_base) matByName.mat_gear_base.color.set(p.base);
        if (matByName.mat_gear_rubber) matByName.mat_gear_rubber.color.set(p.rubber);
        if (matByName.mat_gear_beacon) {
            matByName.mat_gear_beacon.color.set(g);
            setDayEmissive(matByName.mat_gear_beacon, g, 0.28);
            setNightEmissive(matByName.mat_gear_beacon, g, 1.50);
        }
    });

    // 1. Stepped Plinth, Vibration Damper Pads & Anchor Bolts
    const baseSlab = markNamedPart(makeMesh('gear_stone_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.45), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const ironBedplate = markNamedPart(makeMesh('gear_iron_bedplate', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.065 * S, L.baseD - 0.14 * S, 0.016 * S, 2, 2.5)), matIron));
    ironBedplate.position.set(0, L.baseH + 0.025 * S, -0.02 * S);
    animGroup.add(ironBedplate);

    const padGeo = makeRoundedBox(0.16 * S, 0.04 * S, 0.16 * S, 0.012 * S, 1, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.032 * S], [0.024 * S, 0.046 * S], [0, 0.046 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`gear_damper_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.42), L.baseH + 0.012 * S, sz * (L.baseD * 0.37));
            animGroup.add(pad);
            const bolt = makeMesh(`gear_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrassStatic);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.026 * S, sz * (L.baseD * 0.37));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Cast-Iron Gearbox Housing, Recessed Sump, Bearing Pillow Blocks & Rear Cooling Fins
    const housingCenterY = L.baseH + 0.05 * S + L.housingH * 0.5;
    const housing = markNamedPart(makeMesh('gear_housing_body', bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.042 * S, 2, 2.5)), matIron));
    housing.position.set(0.06 * S, housingCenterY, L.housingZ);
    animGroup.add(housing);

    const sumpPanel = makeMesh('gear_front_sump_panel', makeRecessedPanel(L.housingW * 0.72, L.housingH * 0.42, 0.055 * S, 0.04 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' }), matIron);
    sumpPanel.position.set(0.06 * S, L.baseH + 0.05 * S + L.housingH * 0.28, L.housingZ + L.housingD * 0.5 + 0.006 * S);
    animGroup.add(sumpPanel);

    const bearingGeo = makeLatheProfile([[0, 0], [0.135 * S, 0], [0.135 * S, 0.05 * S], [0.105 * S, 0.065 * S], [0.105 * S, 0.14 * S], [0, 0.14 * S]], lodSeg(14, 10));
    bearingGeo.rotateX(Math.PI * 0.5);
    const primaryBearing = markNamedPart(makeMesh('gear_primary_bearing', bearingGeo, matIron));
    primaryBearing.position.set(L.primaryX, L.primaryY, L.housingZ + L.housingD * 0.5 - 0.02 * S);
    const pinionBearing = markNamedPart(makeMesh('gear_pinion_bearing', bearingGeo, matIron));
    pinionBearing.position.set(L.pinionX, L.pinionY, L.housingZ + L.housingD * 0.5 - 0.02 * S);
    animGroup.add(primaryBearing, pinionBearing);
    bearingGeo.dispose();

    const finGeo = makeRoundedBox(L.housingW * 0.76, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`gear_rear_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(0.06 * S, L.baseH + 0.18 * S + f * 0.135 * S, L.housingZ - L.housingD * 0.5 - 0.02 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_gear_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#241B12';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2D08A';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BRASS GEAR TRAIN', w * 0.5, h * 0.44, w - 44);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText(`RATIO ${teethCount}:${pinionTeeth} | M64`, w * 0.5, h * 0.74, w - 44);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.45 });
    mountSurfaceDecal('gear_rear_spec_plaque', housing, matPlaque, [0.46 * S, 0.17 * S], {
        face: '-z', offsetUV: [0, 0.24 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Side Flanged Steam/Oil Conduit Ports
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.145 * S, 0.038 * S], [0.112 * S, 0.038 * S],
        [0.112 * S, 0.15 * S], [0.15 * S, 0.15 * S], [0.15 * S, 0.185 * S], [0, 0.185 * S]
    ], lodSeg(14, 10));
    const gasketGeo = makeLatheProfile([[0, 0], [0.148 * S, 0], [0.148 * S, 0.018 * S], [0, 0.018 * S]], lodSeg(14, 10));
    const portY = L.baseH + 0.38 * S;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const portX = 0.06 * S + sgn * (L.housingW * 0.5 - 0.02 * S);
        const flange = markNamedPart(makeMesh(`gear_pipe_flange_${sideTag}`, flangeGeo, matIron));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(portX, portY, L.housingZ);
        const gasket = makeMesh(`gear_pipe_gasket_${sideTag}`, gasketGeo, matRubber);
        gasket.rotation.z = -sgn * Math.PI * 0.5;
        gasket.position.set(portX + sgn * 0.182 * S, portY, L.housingZ);
        animGroup.add(flange, gasket);
    }
    flangeGeo.dispose();
    gasketGeo.dispose();

    // Oil Lubricator Cups on Top of Gearbox
    const cupGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.035 * S], [0.048 * S, 0.055 * S],
        [0.048 * S, 0.105 * S], [0.056 * S, 0.115 * S], [0.035 * S, 0.132 * S], [0, 0.132 * S]
    ], 12);
    const housingTopY = L.baseH + 0.05 * S + L.housingH;
    for (const cx of [L.primaryX, L.pinionX]) {
        const cup = makeMesh(`gear_oil_cup_${cx < 0 ? 'primary' : 'pinion'}`, cupGeo, matBrassStatic);
        cup.position.set(cx, housingTopY - 0.012 * S, L.housingZ + 0.06 * S);
        animGroup.add(cup);
    }
    cupGeo.dispose();

    // 3. Primary Brass Drive Gear (gear_pivot, Z-Axis Continuous Spin, Centered at Local [0, 0, 0])
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.primaryX, L.primaryY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: L.primaryRpm, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rPrimaryRimIn = L.rPrimaryInner * 0.72;
    const primaryHole = [];
    const holeSegs = lodSeg(20, 14);
    for (let i = 0; i < holeSegs; i++) {
        const a = (i / holeSegs) * Math.PI * 2;
        primaryHole.push([Math.cos(a) * rPrimaryRimIn, Math.sin(a) * rPrimaryRimIn]);
    }
    const primaryCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.teethCount, L.rPrimaryOuter, L.rPrimaryInner, 0.47),
        L.gearThick, 0.014 * S, { axis: 'z', bevelSegments: 2, holes: [primaryHole] }
    ));
    gearPivot.add(markNamedPart(makeMesh('gear_primary_rim', primaryCogGeo, matBrassSpin)));
    primaryCogGeo.dispose();

    const innerWebRingGeo = new THREE.TorusGeometry(rPrimaryRimIn + 0.012 * S, 0.018 * S, 8, lodSeg(24, 16));
    gearPivot.add(makeMesh('gear_primary_inner_bead', innerWebRingGeo, matBrassSpin));
    innerWebRingGeo.dispose();

    const spokeLen = rPrimaryRimIn - 0.06 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, spokeLen, L.gearThick * 0.62, 0.012 * S, 1, 2.4));
    const hubRivetGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.017 * S, 0.018 * S], [0.010 * S, 0.026 * S], [0, 0.026 * S]], 8);
    hubRivetGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const spoke = makeMesh(`gear_primary_spoke_${i + 1}`, spokeGeo, matBrassSpin);
        const midR = 0.06 * S + spokeLen * 0.5;
        spoke.position.set(Math.cos(ang) * midR, Math.sin(ang) * midR, 0);
        spoke.rotation.z = ang - Math.PI * 0.5;
        gearPivot.add(spoke);

        const rivet = makeMesh(`gear_primary_rivet_${i + 1}`, hubRivetGeo, matSteelSpin);
        rivet.position.set(Math.cos(ang) * (rPrimaryRimIn + 0.032 * S), Math.sin(ang) * (rPrimaryRimIn + 0.032 * S), L.gearThick * 0.48);
        gearPivot.add(rivet);
    }
    spokeGeo.dispose();
    hubRivetGeo.dispose();

    const primaryHubGeo = makeLatheProfile([
        [0, -0.075 * S], [0.125 * S, -0.075 * S], [0.125 * S, 0.068 * S],
        [0.088 * S, 0.085 * S], [0.052 * S, 0.085 * S], [0.052 * S, 0.115 * S], [0, 0.115 * S]
    ], lodSeg(16, 12));
    primaryHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('gear_primary_hub', primaryHubGeo, matSteelSpin)));
    primaryHubGeo.dispose();

    const shaftLen = (L.gearZ - (L.housingZ + L.housingD * 0.5)) + 0.09 * S;
    const primaryShaftGeo = makeLatheProfile([[0, -shaftLen], [0.052 * S, -shaftLen], [0.052 * S, 0.02 * S], [0, 0.02 * S]], 12);
    primaryShaftGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gear_primary_axle', primaryShaftGeo, matSteelSpin));
    primaryShaftGeo.dispose();

    // 4. Meshed Pinion Brass Gear (rotor_pivot, Counter-Rotating Z-Axis, Phase-Locked Offset)
    const pinionPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.pinionX, L.pinionY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: L.pinionRpm, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionPhaseOffset = makeOffsetGroup(pinionPivot, 'pinion_phase_offset', { rot: [0, 0, L.pinionPhaseRad] });

    const pinionCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.pinionTeeth, L.rPinionOuter, L.rPinionInner, 0.47),
        L.gearThick * 0.96, 0.013 * S, { axis: 'z', bevelSegments: 2 }
    ));
    pinionPhaseOffset.add(markNamedPart(makeMesh('gear_pinion_cog', pinionCogGeo, matPinionSpin)));
    pinionCogGeo.dispose();

    const pinionHubGeo = makeLatheProfile([
        [0, -0.068 * S], [0.105 * S, -0.068 * S], [0.105 * S, 0.064 * S],
        [0.068 * S, 0.082 * S], [0.042 * S, 0.105 * S], [0, 0.105 * S]
    ], lodSeg(14, 10));
    pinionHubGeo.rotateX(Math.PI * 0.5);
    pinionPhaseOffset.add(markNamedPart(makeMesh('gear_pinion_hub', pinionHubGeo, matSteelSpin)));
    pinionHubGeo.dispose();

    const pinionRivetGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.016 * S], [0, 0.022 * S]], 6);
    pinionRivetGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rv = makeMesh(`gear_pinion_rivet_${i + 1}`, pinionRivetGeo, matBrassSpin);
        rv.position.set(Math.cos(a) * (L.rPinionInner * 0.66), Math.sin(a) * (L.rPinionInner * 0.66), L.gearThick * 0.46);
        pinionPhaseOffset.add(rv);
    }
    pinionRivetGeo.dispose();

    const pinionShaftGeo = makeLatheProfile([[0, -shaftLen], [0.044 * S, -shaftLen], [0.044 * S, 0.02 * S], [0, 0.02 * S]], 12);
    pinionShaftGeo.rotateX(Math.PI * 0.5);
    pinionPhaseOffset.add(makeMesh('gear_pinion_axle', pinionShaftGeo, matSteelSpin));
    pinionShaftGeo.dispose();

    // 5. Top Brass Tensioner Valve Wheel (ring_outer_pivot, Y-Axis)
    const valveX = L.primaryX + 0.16 * S;
    const valvePivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [valveX, housingTopY + 0.14 * S, L.housingZ - 0.04 * S], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const spindleGeo = makeLatheProfile([[0, -0.17 * S], [0.032 * S, -0.17 * S], [0.032 * S, 0.025 * S], [0.048 * S, 0.025 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]], 10);
    valvePivot.add(makeMesh('gear_valve_spindle', spindleGeo, matIron));
    spindleGeo.dispose();

    const valveRimGeo = new THREE.TorusGeometry(0.155 * S, 0.021 * S, 8, lodSeg(18, 12));
    valveRimGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(markNamedPart(makeMesh('gear_valve_rim', valveRimGeo, matBrassStatic)));
    valveRimGeo.dispose();

    const valveSpokeGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.155 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const sp = makeMesh(`gear_valve_spoke_${i + 1}`, valveSpokeGeo, matIron);
        sp.position.set(Math.sin(a) * 0.078 * S, 0, Math.cos(a) * 0.078 * S);
        sp.rotation.y = a;
        valvePivot.add(sp);
    }
    valveSpokeGeo.dispose();

    // 6. Side Brass Pressure Gauge (Circular Dial Decal + Bezel + Feed Pipe) & Status Beacon
    const gaugeX = 0.06 * S - L.housingW * 0.5 + 0.14 * S;
    const gaugeY = housingTopY + 0.15 * S;
    const gaugeZ = L.housingZ + 0.11 * S;

    const gaugeBodyGeo = makeLatheProfile([[0, -0.04 * S], [L.rGauge, -0.04 * S], [L.rGauge, 0.04 * S], [0, 0.04 * S]], lodSeg(18, 12));
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('gear_pressure_gauge_body', gaugeBodyGeo, matBrassStatic));
    gaugeBody.position.set(gaugeX, gaugeY, gaugeZ);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.015 * S, 8, lodSeg(18, 12));
    const gaugeRim = makeMesh('gear_pressure_gauge_bezel', gaugeRimGeo, matBrassStatic);
    gaugeRim.position.set(gaugeX, gaugeY, gaugeZ + 0.042 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const gaugeStem = makeStrutBetween('gear_gauge_stem', [gaugeX, housingTopY - 0.02 * S, gaugeZ], [gaugeX, gaugeY - L.rGauge * 0.85, gaugeZ], 0.022 * S, matBrassStatic, { parent: animGroup });

    const matGaugeDial = makeCanvasDecal('mat_gear_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7EED8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B241B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const ang = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#2B241B';
            ctx2d.lineWidth = t % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.40, h * 0.5 + Math.sin(ang) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B241B';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.77, w * 0.48);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#2B241B';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 13, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    const dialDiam = L.rGauge * 1.76;
    mountSurfaceDecal('gear_pressure_gauge_dial', gaugeBody, matGaugeDial, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconX = 0.06 * S + L.housingW * 0.5 - 0.16 * S;
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.038 * S], [0.052 * S, 0.056 * S], [0, 0.056 * S]], 12);
    const beaconBase = makeMesh('gear_beacon_base', beaconBaseGeo, matIron);
    beaconBase.position.set(beaconX, housingTopY - 0.012 * S, L.housingZ - 0.04 * S);
    const beaconLens = markNamedPart(makeMesh('gear_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 10), matGlow, false));
    beaconLens.position.set(beaconX, housingTopY + 0.068 * S, L.housingZ - 0.04 * S);
    animGroup.add(beaconBase, beaconLens);
    beaconBaseGeo.dispose();

    // 7. Optional Brass & Iron Safety Guard Cage Over Meshed Gear Nip Point
    if (hasGuardCage) {
        const archPts = [];
        const guardR = L.rPrimaryOuter + 0.062 * S;
        const guardSamples = 12;
        for (let i = 0; i <= guardSamples; i++) {
            const t = i / guardSamples;
            const ang = Math.PI * 0.92 - t * (Math.PI * 0.72);
            archPts.push([
                L.primaryX + Math.cos(ang) * guardR,
                L.primaryY + Math.sin(ang) * guardR,
                L.gearZ
            ]);
        }
        const guardArchGeo = makeTaperedTube(archPts, 0.028 * S, lodSeg(18, 12), 8, {
            profile: 'strap', aspect: 2.35, normalHint: [0, 0, 1], capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh('gear_safety_guard_arch', guardArchGeo, matBrassStatic)));
        guardArchGeo.dispose();

        const pStart = archPts[0];
        const pEnd = archPts[archPts.length - 1];
        makeStrutBetween('gear_guard_bracket_l', [pStart[0], pStart[1], L.housingZ + L.housingD * 0.42], [pStart[0], pStart[1], L.gearZ], 0.022 * S, matIron, { parent: animGroup });
        makeStrutBetween('gear_guard_bracket_r', [pEnd[0], pEnd[1], L.housingZ + L.housingD * 0.42], [pEnd[0], pEnd[1], L.gearZ], 0.022 * S, matIron, { parent: animGroup });

        const capGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.024 * S], [0, 0.032 * S]], 8);
        capGeo.rotateX(Math.PI * 0.5);
        for (const [idx, pt] of [pStart, pEnd].entries()) {
            const cap = makeMesh(`gear_guard_rivet_${idx + 1}`, capGeo, matBrassStatic);
            cap.position.set(pt[0], pt[1], L.gearZ + 0.045 * S);
            animGroup.add(cap);
        }
        capGeo.dispose();
    }

    // 8. Standard Pipe Sockets & Analytical Colliders
    const socketSpanX = L.housingW * 0.5 + 0.165 * S;
    addSocket('port_a', animGroup, [0.06 * S - socketSpanX, portY, L.housingZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.06 * S + socketSpanX, portY, L.housingZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseSlab, { name: 'col_gear_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_gear_assembly', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
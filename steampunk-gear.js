// Asset: steampunk_gear | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Victorian clockwork gear drive with spoked brass cogwheel, counter-rotating copper pinion, pressure gauge & steam valve.

export const meta = {
    id: 'steampunk_gear',
    name: 'Steampunk Clockwork Gear',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['steampunk', 'gear', 'clockwork', 'brass', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_brass', options: ['victorian_brass', 'oxidized_copper', 'gunmetal_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        spokeCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Victorian Brass Drive',
            values: { colorway: 'victorian_brass', accentColor: '', teethCount: 14, spokeCount: 5, hasValveWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Iron Pinion Unit',
            values: { colorway: 'gunmetal_iron', accentColor: '', teethCount: 10, spokeCount: 4, hasValveWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 18-Tooth Copper Drive',
            values: { colorway: 'oxidized_copper', accentColor: '', teethCount: 18, spokeCount: 6, hasValveWheel: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Aether-Lit Gearwork',
            values: { colorway: 'victorian_brass', accentColor: '#FF9E2C', teethCount: 14, spokeCount: 6, hasValveWheel: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Copper Escapement',
            values: { colorway: 'oxidized_copper', accentColor: '#00E5FF', teethCount: 12, spokeCount: 5, hasValveWheel: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'steampunk_steam_pipe',
        'steampunk_pressure_boiler',
        'steampunk_clockwork_automaton',
        'steampunk_airship_propeller'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_brass', 'oxidized_copper', 'gunmetal_iron'], 'victorian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 18, 14);
    const spokeCount = clampInt(options.spokeCount, 4, 6, 5);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, spokeCount, hasValveWheel, nightMode, scale: S });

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
        victorian_brass: { housing: '#3B4048', gear: '#D4A24C', copper: '#B86B43', darkTrim: '#2A2F38', base: '#252830', glow: '#FF9E2C' },
        oxidized_copper: { housing: '#2F4D4A', gear: '#C8784A', copper: '#D4A24C', darkTrim: '#263438', base: '#23282C', glow: '#00E5FF' },
        gunmetal_iron: { housing: '#4A515E', gear: '#B8C4D0', copper: '#C28A4B', darkTrim: '#2B303A', base: '#1F232A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rGear = 0.42 * S;
    const rPinion = 0.21 * S;
    const meshDist = (rGear + rPinion) * 0.905;
    const pinionAng = (22 * Math.PI) / 180;
    const axleY = 0.66 * S;
    const baseH = 0.18 * S;
    const houseH = 0.76 * S;
    const houseZ = -0.10 * S;
    const houseTopY = baseH + 0.04 * S + houseH;

    const L = strictLayout({
        S,
        baseW: 1.40 * S,
        baseH,
        baseD: 0.96 * S,
        houseW: 1.02 * S,
        houseH,
        houseD: 0.56 * S,
        houseZ,
        houseTopY,
        axleY,
        gearZ: 0.30 * S,
        gearThick: 0.11 * S,
        rGear,
        rHub: 0.135 * S,
        rPinion,
        pinionTeeth: 8,
        pinionX: Math.cos(pinionAng) * meshDist,
        pinionY: axleY + Math.sin(pinionAng) * meshDist,
        rGauge: 0.125 * S,
        gaugeX: -0.35 * S,
        gaugeY: houseTopY + 0.14 * S,
        gaugeZ: -0.02 * S,
        beaconX: 0.36 * S,
        beaconZ: houseZ,
        valveY: houseTopY + 0.17 * S
    });

    const matBase = makeMat('mat_sp_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_sp_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matDarkTrim = makeMat('mat_sp_dark_trim', 'secondary_trim', {
        color: pal.darkTrim,
        roughness: 0.46,
        metalness: 0.46,
        hdrMetalness: 0.78
    });
    const matGearBrass = makeMat('mat_sp_gear_brass', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_sp_copper', 'secondary_trim', {
        color: pal.copper,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matValveBrass = makeMat('mat_sp_valve_brass', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_sp_glass', 'glass_clear', {
        color: '#C8ECFF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sp_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_sp_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#F5E9CE';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#3B2B1A';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = (Math.PI * 0.78) + (i / 10) * (Math.PI * 1.44);
            const r0 = r * (i % 2 === 0 ? 0.68 : 0.76);
            const r1 = r * 0.88;
            ctx2d.strokeStyle = i >= 8 ? '#C93B4B' : '#2C2218';
            ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#3B2B1A';
        ctx2d.font = 'bold 26px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAR', cx, cy + r * 0.46, r * 0.9);
        ctx2d.strokeStyle = '#B83227';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.58, cy - r * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2C2218';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.20,
        metalness: 0.08,
        dayEmissive: '#FFF0D0',
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sp_housing) matByName.mat_sp_housing.color.set(p.housing);
        if (matByName.mat_sp_dark_trim) matByName.mat_sp_dark_trim.color.set(p.darkTrim);
        if (matByName.mat_sp_base) matByName.mat_sp_base.color.set(p.base);
        if (matByName.mat_sp_gear_brass) matByName.mat_sp_gear_brass.color.set(p.gear);
        if (matByName.mat_sp_valve_brass) matByName.mat_sp_valve_brass.color.set(p.gear);
        if (matByName.mat_sp_copper) matByName.mat_sp_copper.color.set(p.copper);
        if (matByName.mat_sp_beacon) {
            matByName.mat_sp_beacon.color.set(g);
            setDayEmissive(matByName.mat_sp_beacon, g, 0.28);
            setNightEmissive(matByName.mat_sp_beacon, g, 1.55);
        }
        if (matByName.mat_sp_gauge) {
            setDayEmissive(matByName.mat_sp_gauge, '#FFF0D0', 0.08);
            setNightEmissive(matByName.mat_sp_gauge, g, 0.65);
        }
    });

    // 1. Stepped Plinth & Bedplate
    const plinthBase = markNamedPart(makeMesh('sp_plinth_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5), matBase));
    plinthBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTrim = markNamedPart(makeMesh('sp_plinth_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.055 * S, L.baseD - 0.14 * S, 0.014 * S, 2, 2.5)), matDarkTrim));
    plinthTrim.position.set(0, L.baseH + 0.02 * S, 0);
    animGroup.add(plinthTrim);

    const boltGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`sp_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matValveBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.016 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Cast-Iron Gearbox Housing, Crown Cap & Side Braces
    const housing = markNamedPart(makeMesh('sp_main_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.houseW, L.houseH, L.houseD, 0.045 * S, 2, 2.55)), matHousing));
    housing.position.set(0, L.baseH + 0.04 * S + L.houseH * 0.5, L.houseZ);
    animGroup.add(housing);

    const crownCap = makeMesh('sp_housing_arch_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.houseW - 0.12 * S, 0.065 * S, L.houseD - 0.10 * S, 0.02 * S, 2, 2.5)), matDarkTrim);
    crownCap.position.set(0, L.houseTopY + 0.015 * S, L.houseZ);
    animGroup.add(crownCap);

    const braceGeo = makeRoundedBox(0.16 * S, 0.24 * S, 0.22 * S, 0.018 * S, 2, 2.5, 0.72);
    for (const sx of [-1, 1]) {
        const brace = makeMesh(`sp_side_brace_${sx > 0 ? 'l' : 'r'}`, braceGeo, matDarkTrim);
        brace.position.set(sx * (L.houseW * 0.5 + 0.045 * S), L.baseH + 0.14 * S, L.houseZ);
        animGroup.add(brace);
    }
    braceGeo.dispose();

    // 3. Dual Flanged Steam Pipe Ports (Watertight Lathe)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.12 * S],
        [0.165 * S, 0.12 * S],
        [0.165 * S, 0.165 * S],
        [0, 0.165 * S]
    ], lodSeg(16, 12));
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`sp_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matCopper));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.houseW * 0.5 - 0.015 * S), L.axleY, L.houseZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 4. Rear Condenser Manifold, Cooling Fins & Copper Return Pipes (Back-3/4 Polish)
    const rearManifold = markNamedPart(makeMesh('sp_rear_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.54 * S, 0.11 * S, 0.022 * S, 2, 2.5)), matDarkTrim));
    rearManifold.position.set(0, L.baseH + 0.42 * S, L.houseZ - L.houseD * 0.5 - 0.035 * S);
    animGroup.add(rearManifold);

    const finGeo = makeRoundedBox(0.68 * S, 0.028 * S, 0.075 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`sp_cooling_fin_${f + 1}`, finGeo, matHousing);
        fin.position.set(0, L.baseH + 0.24 * S + f * 0.12 * S, L.houseZ - L.houseD * 0.5 - 0.095 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sx of [-1, 1]) {
        const pipePts = [
            [sx * 0.26 * S, L.houseTopY - 0.08 * S, L.houseZ - L.houseD * 0.5 + 0.02 * S],
            [sx * 0.26 * S, L.houseTopY - 0.08 * S, L.houseZ - L.houseD * 0.5 - 0.12 * S],
            [sx * 0.26 * S, L.baseH + 0.16 * S, L.houseZ - L.houseD * 0.5 - 0.12 * S],
            [sx * 0.26 * S, L.baseH + 0.16 * S, L.houseZ - L.houseD * 0.5 + 0.02 * S]
        ];
        const pipeGeo = makeTaperedTube(pipePts, 0.032 * S, lodSeg(14, 10), lodSeg(10, 8), { capEnds: true });
        animGroup.add(makeMesh(`sp_rear_pipe_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matCopper));
    }

    // 5. Primary Axle Bearing Bridge (Zero Floating Gap)
    const bearingGeo = makeLatheProfile([
        [0, 0],
        [0.165 * S, 0],
        [0.165 * S, 0.05 * S],
        [0.12 * S, 0.07 * S],
        [0.12 * S, 0.18 * S],
        [0, 0.18 * S]
    ], lodSeg(16, 12));
    bearingGeo.rotateX(Math.PI * 0.5);
    const axleBearing = makeMesh('sp_axle_bearing', bearingGeo, matDarkTrim);
    axleBearing.position.set(0, L.axleY, L.houseZ + L.houseD * 0.5 - 0.02 * S);
    animGroup.add(axleBearing);
    bearingGeo.dispose();

    // 6. Primary Spoked Steampunk Brass Gear (gear_pivot, radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.gearZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const holeSegs = lodSeg(24, 16);
    const rRimInner = L.rGear * 0.64;
    const holePts = [];
    for (let i = 0; i < holeSegs; i++) {
        const a = (i / holeSegs) * Math.PI * 2;
        holePts.push([Math.cos(a) * rRimInner, Math.sin(a) * rRimInner]);
    }
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rGear, L.rGear * 0.81, 0.46),
        L.gearThick,
        0.014 * S,
        { axis: 'z', bevelSegments: 2, holes: [holePts] }
    ));
    gearPivot.add(markNamedPart(makeMesh('sp_primary_gear_rim', cogGeo, matGearBrass)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.075 * S],
        [L.rHub, -0.075 * S],
        [L.rHub, 0.075 * S],
        [L.rHub * 0.72, 0.095 * S],
        [0, 0.095 * S]
    ], lodSeg(16, 12));
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('sp_gear_hub', hubGeo, matDarkTrim)));
    hubGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0.085 * S],
        [0.062 * S, 0.085 * S],
        [0.048 * S, 0.125 * S],
        [0, 0.132 * S]
    ], lodSeg(12, 8));
    capGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('sp_gear_axle_cap', capGeo, matGearBrass));
    capGeo.dispose();

    const spokeLen = (rRimInner + 0.035 * S) - (L.rHub * 0.72);
    const spokeMidR = (L.rHub * 0.72) + spokeLen * 0.5;
    const spokeGeo = makeRoundedBox(spokeLen, 0.046 * S, 0.056 * S, 0.012 * S, 1, 2.5);
    const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const rRivetRing = L.rGear * 0.725;
    for (let i = 0; i < spokeCount; i++) {
        const ang = (i / spokeCount) * Math.PI * 2;
        const sp = makeMesh(`sp_gear_spoke_${i + 1}`, spokeGeo, matGearBrass);
        sp.position.set(Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR, 0);
        sp.rotation.z = ang;
        gearPivot.add(sp);

        const riv = makeMesh(`sp_gear_rivet_${i + 1}`, rivetGeo, matDarkTrim);
        riv.position.set(Math.cos(ang) * rRivetRing, Math.sin(ang) * rRivetRing, L.gearThick * 0.5 + 0.004 * S);
        gearPivot.add(riv);
    }
    spokeGeo.dispose();
    rivetGeo.dispose();

    // 7. Meshing Counter-Rotating Copper Pinion & Support Arm (ring_outer_pivot)
    makeStrutBetween(
        'sp_pinion_arm',
        [L.houseW * 0.32, L.axleY + 0.14 * S, L.houseZ + L.houseD * 0.35],
        [L.pinionX, L.pinionY, L.gearZ - 0.06 * S],
        [0.055 * S, 0.046 * S],
        matDarkTrim,
        { embedA: 0.04 * S, embedB: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    const pinBearGeo = makeLatheProfile([
        [0, -0.075 * S],
        [0.078 * S, -0.075 * S],
        [0.078 * S, 0.02 * S],
        [0, 0.02 * S]
    ], lodSeg(12, 8));
    pinBearGeo.rotateX(Math.PI * 0.5);
    const pinBear = makeMesh('sp_pinion_bearing', pinBearGeo, matDarkTrim);
    pinBear.position.set(L.pinionX, L.pinionY, L.gearZ - 0.02 * S);
    animGroup.add(pinBear);
    pinBearGeo.dispose();

    const pinionRpm = -Math.round(16 * (teethCount / L.pinionTeeth));
    const pinionPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [L.pinionX, L.pinionY, L.gearZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: pinionRpm, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const pinCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.pinionTeeth, L.rPinion, L.rPinion * 0.77, 0.46),
        L.gearThick * 0.88,
        0.012 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    pinionPivot.add(markNamedPart(makeMesh('sp_pinion_gear', pinCogGeo, matCopper)));
    pinCogGeo.dispose();

    const pinHubGeo = makeLatheProfile([
        [0, -0.055 * S],
        [0.068 * S, -0.055 * S],
        [0.068 * S, 0.068 * S],
        [0.045 * S, 0.088 * S],
        [0, 0.088 * S]
    ], lodSeg(12, 8));
    pinHubGeo.rotateX(Math.PI * 0.5);
    pinionPivot.add(makeMesh('sp_pinion_hub', pinHubGeo, matGearBrass));
    pinHubGeo.dispose();

    // 8. Victorian Circular Pressure Gauge (Top-Left Shoulder Pedestal)
    const stalkGeo = makeLatheProfile([
        [0, 0],
        [0.055 * S, 0],
        [0.036 * S, 0.03 * S],
        [0.036 * S, 0.14 * S],
        [0, 0.14 * S]
    ], lodSeg(12, 8));
    const gaugeStalk = makeMesh('sp_gauge_stalk', stalkGeo, matCopper);
    gaugeStalk.position.set(L.gaugeX, L.houseTopY - 0.02 * S, L.gaugeZ);
    animGroup.add(gaugeStalk);
    stalkGeo.dispose();

    const gaugeCaseGeo = makeLatheProfile([
        [0, -0.042 * S],
        [L.rGauge * 0.86, -0.042 * S],
        [L.rGauge, -0.028 * S],
        [L.rGauge, 0.036 * S],
        [L.rGauge * 0.90, 0.042 * S],
        [0, 0.042 * S]
    ], lodSeg(20, 14));
    gaugeCaseGeo.rotateX(Math.PI * 0.5);
    const gaugeCasing = markNamedPart(makeMesh('sp_gauge_casing', gaugeCaseGeo, matValveBrass));
    gaugeCasing.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
    animGroup.add(gaugeCasing);
    gaugeCaseGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.92, 0.015 * S, 8, lodSeg(20, 14));
    const gaugeBezel = makeMesh('sp_gauge_bezel', bezelGeo, matCopper);
    gaugeBezel.position.set(L.gaugeX, L.gaugeY, L.gaugeZ + 0.042 * S);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const gaugeDialSize = L.rGauge * 1.62;
    mountSurfaceDecal('sp_pressure_gauge', gaugeCasing, matGauge, [gaugeDialSize, gaugeDialSize], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 9. Asymmetric Aether-Steam Sight-Glass Beacon (Top-Right Shoulder)
    const bBaseGeo = makeLatheProfile([
        [0, 0],
        [0.082 * S, 0],
        [0.082 * S, 0.04 * S],
        [0.068 * S, 0.055 * S],
        [0, 0.055 * S]
    ], lodSeg(14, 10));
    const beaconBase = makeMesh('sp_beacon_base', bBaseGeo, matDarkTrim);
    beaconBase.position.set(L.beaconX, L.houseTopY - 0.01 * S, L.beaconZ);
    animGroup.add(beaconBase);
    bBaseGeo.dispose();

    const beaconCore = markNamedPart(makeMesh('sp_beacon_core', new THREE.CylinderGeometry(0.042 * S, 0.042 * S, 0.14 * S, lodSeg(12, 8)), matGlow, false));
    beaconCore.position.set(L.beaconX, L.houseTopY + 0.11 * S, L.beaconZ);
    animGroup.add(beaconCore);

    const beaconGlass = makeMesh('sp_beacon_glass', new THREE.CylinderGeometry(0.064 * S, 0.064 * S, 0.155 * S, lodSeg(14, 10)), matGlass, false);
    beaconGlass.position.set(L.beaconX, L.houseTopY + 0.115 * S, L.beaconZ);
    animGroup.add(beaconGlass);

    const bCapGeo = makeLatheProfile([
        [0, 0],
        [0.076 * S, 0],
        [0.068 * S, 0.032 * S],
        [0.025 * S, 0.065 * S],
        [0, 0.072 * S]
    ], lodSeg(14, 10));
    const beaconCap = makeMesh('sp_beacon_cap', bCapGeo, matValveBrass);
    beaconCap.position.set(L.beaconX, L.houseTopY + 0.185 * S, L.beaconZ);
    animGroup.add(beaconCap);
    bCapGeo.dispose();

    // 10. Optional Top Brass Steam Valve Wheel (rotor_pivot, radial_y AO)
    if (hasValveWheel) {
        const stemGeo = makeLatheProfile([
            [0, 0],
            [0.064 * S, 0],
            [0.048 * S, 0.045 * S],
            [0.032 * S, 0.17 * S],
            [0, 0.17 * S]
        ], lodSeg(12, 8));
        const valveStem = makeMesh('sp_valve_stem', stemGeo, matDarkTrim);
        valveStem.position.set(0, L.houseTopY - 0.01 * S, L.houseZ);
        animGroup.add(valveStem);
        stemGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, L.houseZ], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));

        const vRimGeo = new THREE.TorusGeometry(0.175 * S, 0.022 * S, 8, lodSeg(18, 12));
        vRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('sp_valve_rim', vRimGeo, matValveBrass)));
        vRimGeo.dispose();

        const vSpokeGeo = makeRoundedBox(0.33 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6);
        const vSp1 = makeMesh('sp_valve_spoke_1', vSpokeGeo, matDarkTrim);
        const vSp2 = makeMesh('sp_valve_spoke_2', vSpokeGeo, matDarkTrim);
        vSp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(vSp1, vSp2);
        vSpokeGeo.dispose();

        const vNutGeo = makeLatheProfile([
            [0, -0.02 * S],
            [0.042 * S, -0.02 * S],
            [0.036 * S, 0.032 * S],
            [0, 0.038 * S]
        ], lodSeg(10, 6));
        valvePivot.add(makeMesh('sp_valve_nut', vNutGeo, matValveBrass));
        vNutGeo.dispose();
    }

    // 11. Standard Sockets & Colliders
    addSocket('port_a', animGroup, [-(L.houseW * 0.5 + 0.15 * S), L.axleY, L.houseZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.houseW * 0.5 + 0.15 * S, L.axleY, L.houseZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider([plinthBase, housing, rearManifold], { name: 'col_machinery_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gearPivot, { name: 'col_gear_wheel', type: 'box', parentNode: gearPivot, layer: 'mechanism' });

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
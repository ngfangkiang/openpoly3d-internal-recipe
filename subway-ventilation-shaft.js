// Asset: subway_ventilation_shaft | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Subway exhaust shaft with recessed plenum, spinning axial turbine, louvers, control box & beacon

export const meta = {
    id: 'subway_ventilation_shaft',
    name: 'Subway Ventilation Shaft',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'urban_infrastructure'],
    sceneTags: ['subway', 'metro', 'ventilation', 'shaft', 'exhaust', 'fan', 'turbine', 'industrial', 'factory', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_concrete', options: ['metro_concrete', 'hazard_industrial', 'transit_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        hasControlBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Metro Concrete Shaft',
            values: { colorway: 'metro_concrete', accentColor: '', bladeCount: 6, hasSafetyCage: true, hasControlBox: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Plenum',
            values: { colorway: 'hazard_industrial', accentColor: '', bladeCount: 4, hasSafetyCage: false, hasControlBox: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Blade Transit Unit',
            values: { colorway: 'transit_green', accentColor: '', bladeCount: 8, hasSafetyCage: true, hasControlBox: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Exhaust',
            values: { colorway: 'metro_concrete', accentColor: '#FF9E2C', bladeCount: 7, hasSafetyCage: true, hasControlBox: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Low-Profile Exposed Rotor',
            values: { colorway: 'hazard_industrial', accentColor: '#00E5FF', bladeCount: 5, hasSafetyCage: false, hasControlBox: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['metro_tunnel_portal', 'underground_transformer_unit', 'industrial_exhaust_stack', 'subway_emergency_hatch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_concrete', 'hazard_industrial', 'transit_green'], 'metro_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const hasControlBox = options.hasControlBox !== undefined ? Boolean(options.hasControlBox) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSafetyCage, hasControlBox, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_concrete: {
            concrete: '#7C848E',
            plinth: '#5B626C',
            iron: '#363D47',
            steel: '#B6C2CE',
            rotor: '#D49A3A',
            hazard: '#E0A42B',
            glow: '#FF9E2C'
        },
        hazard_industrial: {
            concrete: '#69707A',
            plinth: '#484E57',
            iron: '#2E343D',
            steel: '#C2CCD6',
            rotor: '#D9533F',
            hazard: '#F2B705',
            glow: '#FF3B6B'
        },
        transit_green: {
            concrete: '#6F7B78',
            plinth: '#4D5856',
            iron: '#2C423B',
            steel: '#BDC9C5',
            rotor: '#3B8C5A',
            hazard: '#D4A24C',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 1.96 * S,
        baseH: 0.24 * S,
        baseD: 1.64 * S,
        shaftW: 1.56 * S,
        shaftH: 0.96 * S,
        shaftD: 1.32 * S,
        shaftY: 0.24 * S + 0.48 * S - 0.02 * S,
        shaftTopY: 0.24 * S + 0.96 * S - 0.02 * S,
        recessDepth: 0.34 * S,
        rShroudOut: 0.56 * S,
        rShroudIn: 0.49 * S,
        rBlade: 0.44 * S,
        rHub: 0.13 * S,
        rotorY: 0.24 * S + 0.96 * S - 0.02 * S - 0.15 * S,
        portY: 0.24 * S + 0.26 * S,
        cageH: 0.44 * S,
        rGauge: 0.095 * S,
        rBeacon: 0.068 * S
    });

    const matConcrete = makeMat('mat_vent_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, microKind: 'stone'
    });
    const matPlinth = makeMat('mat_vent_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.03, microKind: 'stone'
    });
    const matIron = makeMat('mat_vent_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_vent_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_vent_rotor', 'primary_surface', {
        color: pal.rotor, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matRotorHub = makeMat('mat_vent_rotor_hub', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matHazard = makeMat('mat_vent_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.42, metalness: 0.08
    });
    const matGlass = makeMat('mat_vent_glass', 'glass_clear', {
        color: '#CFE8F7', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matBeacon = makeMat('mat_vent_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_vent_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 10, 42);
            ctx2d.lineTo(i - 32, 42);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i, h - 42);
            ctx2d.lineTo(i + 22, h - 42);
            ctx2d.lineTo(i - 10, h);
            ctx2d.lineTo(i - 32, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VENT SHAFT 04', w * 0.5, h * 0.44, w * 0.88);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('CAUTION HIGH EXHAUST', w * 0.5, h * 0.68, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08 });

    const matGauge = makeCanvasDecal('mat_vent_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E0A42B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.78, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.95, Math.PI * 2.22);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#F4F7FA';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kPa', w * 0.5, h * 0.76, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_concrete) matByName.mat_vent_concrete.color.set(p.concrete);
        if (matByName.mat_vent_plinth) matByName.mat_vent_plinth.color.set(p.plinth);
        if (matByName.mat_vent_iron) matByName.mat_vent_iron.color.set(p.iron);
        if (matByName.mat_vent_steel) matByName.mat_vent_steel.color.set(p.steel);
        if (matByName.mat_vent_rotor) matByName.mat_vent_rotor.color.set(p.rotor);
        if (matByName.mat_vent_rotor_hub) matByName.mat_vent_rotor_hub.color.set(p.steel);
        if (matByName.mat_vent_hazard) matByName.mat_vent_hazard.color.set(p.hazard);
        if (matByName.mat_vent_beacon) {
            matByName.mat_vent_beacon.color.set(g);
            setDayEmissive(matByName.mat_vent_beacon, g, 0.32);
            setNightEmissive(matByName.mat_vent_beacon, g, 1.65);
        }
        if (matByName.mat_vent_gauge) {
            setDayEmissive(matByName.mat_vent_gauge, g, 0.18);
            setNightEmissive(matByName.mat_vent_gauge, g, 1.05);
        }
    });

    // Primary: Concrete curb plinth & corner anchor brackets
    const plinth = markNamedPart(makeMesh(
        'vent_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, L.smooth)),
        matPlinth
    ));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const anchorPlateGeo = makeRoundedBox(0.22 * S, 0.036 * S, 0.22 * S, 0.008 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const plate = makeMesh(`vent_anchor_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorPlateGeo, matIron);
            plate.position.set(sx * (L.baseW * 0.42), L.baseH + 0.010 * S, sz * (L.baseD * 0.41));
            animGroup.add(plate);
            const bolt = makeMesh(`vent_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.034 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    anchorPlateGeo.dispose();
    boltGeo.dispose();

    // Primary: Main shaft housing with recessed top plenum bay
    const shaftBody = markNamedPart(makeMesh(
        'vent_shaft_housing',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.shaftW, L.shaftH, L.shaftD, 0.16 * S, L.recessDepth, 0.03 * S, { upAxis: '+y' })),
        matConcrete
    ));
    shaftBody.position.set(0, L.shaftY, 0);
    animGroup.add(shaftBody);

    // Secondary: Reinforced steel corner pilasters & upper collar rim
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.shaftH + 0.03 * S, 0.14 * S, 0.022 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pilaster = makeMesh(`vent_corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matIron);
            pilaster.position.set(sx * (L.shaftW * 0.5 - 0.03 * S), L.shaftY + 0.005 * S, sz * (L.shaftD * 0.5 - 0.03 * S));
            animGroup.add(pilaster);
        }
    }
    pilasterGeo.dispose();

    const rimBarFrontBackGeo = makeRoundedBox(L.shaftW + 0.06 * S, 0.068 * S, 0.13 * S, 0.014 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const bar = makeMesh(`vent_rim_trim_${sz > 0 ? 'f' : 'b'}`, rimBarFrontBackGeo, matSteel);
        bar.position.set(0, L.shaftTopY + 0.024 * S, sz * (L.shaftD * 0.5 - 0.03 * S));
        animGroup.add(bar);
    }
    rimBarFrontBackGeo.dispose();

    const rimBarSideGeo = makeRoundedBox(0.12 * S, 0.056 * S, L.shaftD - 0.16 * S, 0.012 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const bar = makeMesh(`vent_rim_trim_${sx > 0 ? 'l' : 'r'}`, rimBarSideGeo, matSteel);
        bar.position.set(sx * (L.shaftW * 0.5 - 0.03 * S), L.shaftTopY + 0.022 * S, 0);
        animGroup.add(bar);
    }
    rimBarSideGeo.dispose();

    // Secondary: Circular bellmouth shroud & central motor pedestal inside top plenum
    const shroudH = L.recessDepth + 0.06 * S;
    const shroudGeo = makeLatheProfile([
        [L.rShroudIn, 0],
        [L.rShroudOut, 0],
        [L.rShroudOut, shroudH - 0.05 * S],
        [L.rShroudOut + 0.035 * S, shroudH],
        [L.rShroudIn - 0.01 * S, shroudH],
        [L.rShroudIn - 0.01 * S, shroudH - 0.03 * S],
        [L.rShroudIn, shroudH - 0.07 * S],
        [L.rShroudIn, 0]
    ], 24);
    const shroud = markNamedPart(makeMesh('vent_fan_shroud', shroudGeo, matIron));
    shroud.position.set(0, L.shaftTopY - L.recessDepth - 0.01 * S, 0);
    animGroup.add(shroud);
    shroudGeo.dispose();

    const motorBaseGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.05 * S], [0.16 * S, 0.07 * S],
        [0.14 * S, 0.19 * S], [0.09 * S, 0.22 * S], [0, 0.22 * S]
    ], 16);
    const motorBase = makeMesh('vent_motor_pedestal', motorBaseGeo, matIron);
    motorBase.position.set(0, L.shaftTopY - L.recessDepth - 0.015 * S, 0);
    animGroup.add(motorBase);
    motorBaseGeo.dispose();

    const spiderStrutGeo = makeRoundedBox(L.rShroudIn * 1.92, 0.038 * S, 0.048 * S, 0.008 * S, 1, 2.5);
    const spider1 = makeMesh('vent_motor_spider_1', spiderStrutGeo, matIron);
    spider1.position.set(0, L.shaftTopY - L.recessDepth + 0.055 * S, 0);
    const spider2 = makeMesh('vent_motor_spider_2', spiderStrutGeo, matIron);
    spider2.rotation.y = Math.PI * 0.5;
    spider2.position.set(0, L.shaftTopY - L.recessDepth + 0.043 * S, 0);
    animGroup.add(spider1, spider2);
    spiderStrutGeo.dispose();

    // Articulated Rotary Mechanism: Spinning Axial Exhaust Fan (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'exhaust_fan', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rHub, -0.06 * S], [L.rHub * 1.06, 0.02 * S],
        [L.rHub * 0.92, 0.075 * S], [L.rHub * 0.45, 0.115 * S], [0, 0.125 * S]
    ], 18);
    rotorPivot.add(markNamedPart(makeMesh('vent_rotor_hub', hubGeo, matRotorHub)));
    hubGeo.dispose();

    const hubCapRingGeo = new THREE.TorusGeometry(L.rHub * 0.78, 0.014 * S, 8, 18);
    hubCapRingGeo.rotateX(Math.PI * 0.5);
    const hubCapRing = makeMesh('vent_rotor_cap_ring', hubCapRingGeo, matRotor);
    hubCapRing.position.set(0, 0.075 * S, 0);
    rotorPivot.add(hubCapRing);
    hubCapRingGeo.dispose();

    const bladePts = [
        [0.0, -0.055 * S],
        [0.14 * S, -0.072 * S],
        [0.31 * S, -0.068 * S],
        [0.33 * S, 0.062 * S],
        [0.14 * S, 0.074 * S],
        [0.0, 0.052 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.022 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 }));
    for (let i = 0; i < bladeCount; i++) {
        const ang = (i / bladeCount) * Math.PI * 2;
        const bladeGroup = new THREE.Group();
        bladeGroup.name = `vent_blade_arm_${i + 1}`;
        bladeGroup.rotation.y = ang;
        const bladeMesh = makeMesh(`vent_fan_blade_${i + 1}`, bladeGeo, matRotor);
        bladeMesh.position.set(L.rHub * 0.78, 0, 0);
        bladeMesh.rotation.x = 0.44;
        bladeGroup.add(bladeMesh);
        rotorPivot.add(bladeGroup);
    }
    bladeGeo.dispose();

    // Front (+Z) Face: Louvered exhaust intake bay + hazard stencil plate
    const frontBay = markNamedPart(makeMesh(
        'vent_front_louver_bay',
        makeRecessedPanel(1.06 * S, 0.46 * S, 0.08 * S, 0.06 * S, 0.05 * S, 0.012 * S, { upAxis: '+z' }),
        matIron
    ));
    frontBay.position.set(0, L.baseH + 0.58 * S, L.shaftD * 0.5 + 0.032 * S);
    animGroup.add(frontBay);

    const louverSlatGeo = makeRoundedBox(0.92 * S, 0.048 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const slat = makeMesh(`vent_front_louver_${i + 1}`, louverSlatGeo, matSteel);
        slat.position.set(0, L.baseH + 0.44 * S + i * 0.072 * S, L.shaftD * 0.5 + 0.048 * S);
        slat.rotation.x = 0.42;
        animGroup.add(slat);
    }
    louverSlatGeo.dispose();

    const frontMullion = makeMesh('vent_front_mullion', makeRoundedBox(0.044 * S, 0.38 * S, 0.026 * S, 0.006 * S, 1, 2.5), matIron);
    frontMullion.position.set(0, L.baseH + 0.58 * S, L.shaftD * 0.5 + 0.076 * S);
    animGroup.add(frontMullion);

    const stencilPlate = makeMesh('vent_stencil_plate', makeRoundedBox(0.76 * S, 0.24 * S, 0.028 * S, 0.008 * S, 1, 2.5), matIron);
    stencilPlate.position.set(0, L.baseH + 0.19 * S, L.shaftD * 0.5 + 0.016 * S);
    animGroup.add(stencilPlate);
    mountSurfaceDecal('vent_hazard_stencil', stencilPlate, matStencil, [0.70 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Back (-Z) Face: Bolted steel maintenance access hatch with hinges & T-handle
    const backHatchFrame = markNamedPart(makeMesh(
        'vent_back_hatch_frame',
        makeRecessedPanel(0.86 * S, 0.66 * S, 0.07 * S, 0.065 * S, 0.04 * S, 0.012 * S, { upAxis: '-z' }),
        matIron
    ));
    backHatchFrame.position.set(0, L.baseH + 0.46 * S, -L.shaftD * 0.5 - 0.028 * S);
    animGroup.add(backHatchFrame);

    const backHatchDoor = makeMesh('vent_back_hatch_door', bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.52 * S, 0.045 * S, 0.012 * S, 2, 2.4)), matSteel);
    backHatchDoor.position.set(0, L.baseH + 0.46 * S, -L.shaftD * 0.5 - 0.044 * S);
    animGroup.add(backHatchDoor);

    const hingeGeo = makeRoundedBox(0.075 * S, 0.055 * S, 0.048 * S, 0.010 * S, 1, 2.5);
    for (const sy of [-1, 1]) {
        const hinge = makeMesh(`vent_back_hinge_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matIron);
        hinge.position.set(0.36 * S, L.baseH + 0.46 * S + sy * 0.16 * S, -L.shaftD * 0.5 - 0.064 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const handleStem = makeMesh('vent_back_handle_stem', makeRoundedBox(0.036 * S, 0.036 * S, 0.058 * S, 0.008 * S, 1, 2.5), matIron);
    handleStem.position.set(-0.24 * S, L.baseH + 0.46 * S, -L.shaftD * 0.5 - 0.078 * S);
    const handleBar = makeMesh('vent_back_handle_bar', makeRoundedBox(0.038 * S, 0.16 * S, 0.028 * S, 0.008 * S, 1, 2.5), matHazard);
    handleBar.position.set(-0.24 * S, L.baseH + 0.46 * S, -L.shaftD * 0.5 - 0.104 * S);
    animGroup.add(handleStem, handleBar);

    // Side Flanged Exhaust / Drainage Pipe Ports (port_a on -X, port_b on +X)
    const flangeGeo = makeLatheProfile([
        [0.095 * S, 0], [0.165 * S, 0], [0.165 * S, 0.042 * S],
        [0.125 * S, 0.042 * S], [0.125 * S, 0.18 * S], [0.095 * S, 0.18 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`vent_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.shaftW * 0.5 - 0.02 * S), L.portY, 0.14 * S);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Hero Asymmetry #1: Service Ladder on -X face & Warning Beacon Mast on rear -X corner
    const railGeo = makeRoundedBox(0.034 * S, 0.86 * S, 0.034 * S, 0.008 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`vent_ladder_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matIron);
        rail.position.set(-L.shaftW * 0.5 - 0.068 * S, L.baseH + 0.46 * S, -0.26 * S + sz * 0.16 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const rungGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.34 * S, 0.007 * S, 1, 2.5);
    for (let r = 0; r < 4; r++) {
        const rung = makeMesh(`vent_ladder_rung_${r + 1}`, rungGeo, matSteel);
        rung.position.set(-L.shaftW * 0.5 - 0.068 * S, L.baseH + 0.16 * S + r * 0.20 * S, -0.26 * S);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    const ladderBracketGeo = makeRoundedBox(0.095 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    for (const sy of [0.22, 0.72]) {
        for (const sz of [-1, 1]) {
            const brk = makeMesh(`vent_ladder_brk_${sy > 0.5 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, ladderBracketGeo, matIron);
            brk.position.set(-L.shaftW * 0.5 - 0.032 * S, L.baseH + sy * S, -0.26 * S + sz * 0.16 * S);
            animGroup.add(brk);
        }
    }
    ladderBracketGeo.dispose();

    const beaconX = -L.shaftW * 0.5 + 0.08 * S;
    const beaconZ = -L.shaftD * 0.5 + 0.08 * S;
    const beaconMastH = (hasSafetyCage ? L.cageH + 0.16 * S : 0.28 * S);
    const beaconMast = makeMesh(
        'vent_beacon_mast',
        makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.065 * S, 0.035 * S], [0.034 * S, 0.05 * S],
            [0.030 * S, beaconMastH], [0.068 * S, beaconMastH], [0.068 * S, beaconMastH + 0.035 * S], [0, beaconMastH + 0.035 * S]
        ], 12),
        matIron
    );
    beaconMast.position.set(beaconX, L.shaftTopY + 0.02 * S, beaconZ);
    animGroup.add(beaconMast);

    const beaconCore = markNamedPart(makeMesh('vent_beacon_core', new THREE.SphereGeometry(L.rBeacon * 0.72, 12, 10), matBeacon, false));
    beaconCore.position.set(beaconX, L.shaftTopY + 0.02 * S + beaconMastH + 0.082 * S, beaconZ);
    const beaconDome = makeMesh('vent_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 14, 10), matGlass, false);
    beaconDome.position.set(beaconX, L.shaftTopY + 0.02 * S + beaconMastH + 0.082 * S, beaconZ);
    const beaconGuard = makeMesh('vent_beacon_guard', new THREE.TorusGeometry(L.rBeacon * 1.18, 0.010 * S, 8, 16), matSteel);
    beaconGuard.rotation.x = Math.PI * 0.5;
    beaconGuard.position.set(beaconX, L.shaftTopY + 0.02 * S + beaconMastH + 0.082 * S, beaconZ);
    animGroup.add(beaconCore, beaconDome, beaconGuard);

    // Hero Asymmetry #2 (Conditional Structure): Side Electrical Control Cabinet (+X face)
    if (hasControlBox) {
        const boxX = L.shaftW * 0.5 + 0.10 * S;
        const boxY = L.baseH + 0.62 * S;
        const boxZ = -0.14 * S;
        const controlBox = markNamedPart(makeMesh(
            'vent_control_cabinet',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.44 * S, 0.36 * S, 0.022 * S, 2, 2.4)),
            matIron
        ));
        controlBox.position.set(boxX, boxY, boxZ);
        animGroup.add(controlBox);

        const gaugeCapGeo = makeLatheProfile([
            [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.032 * S], [L.rGauge * 0.98, 0.038 * S], [0, 0.038 * S]
        ], 18);
        gaugeCapGeo.rotateZ(-Math.PI * 0.5);
        const gaugeCap = makeMesh('vent_pressure_gauge_bezel', gaugeCapGeo, matSteel);
        gaugeCap.position.set(boxX + 0.115 * S, boxY + 0.085 * S, boxZ);
        animGroup.add(gaugeCap);
        gaugeCapGeo.dispose();

        const dialDiameter = L.rGauge * 1.80;
        mountSurfaceDecal('vent_pressure_gauge_dial', gaugeCap, matGauge, [dialDiameter, dialDiameter], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stopBtnBase = makeMesh('vent_estop_base', makeRoundedBox(0.035 * S, 0.075 * S, 0.075 * S, 0.008 * S, 1, 2.5), matHazard);
        stopBtnBase.position.set(boxX + 0.12 * S, boxY - 0.10 * S, boxZ + 0.075 * S);
        const stopBtnCap = makeMesh('vent_estop_button', new THREE.SphereGeometry(0.028 * S, 10, 8), matBeacon, false);
        stopBtnCap.scale.set(0.65, 1.0, 1.0);
        stopBtnCap.position.set(boxX + 0.142 * S, boxY - 0.10 * S, boxZ + 0.075 * S);
        animGroup.add(stopBtnBase, stopBtnCap);

        const conduitGeo = makeTaperedTube([
            [boxX, boxY - 0.19 * S, boxZ - 0.08 * S],
            [boxX, boxY - 0.34 * S, boxZ - 0.08 * S],
            [boxX - 0.06 * S, boxY - 0.39 * S, boxZ - 0.08 * S],
            [L.shaftW * 0.5 - 0.03 * S, boxY - 0.39 * S, boxZ - 0.08 * S]
        ], 0.026 * S, 14, 10, { capEnds: true });
        const conduit = makeMesh('vent_power_conduit', conduitGeo, matSteel);
        animGroup.add(conduit);
        conduitGeo.dispose();
    }

    // Conditional Structure: Elevated Safety Cage & Louvered Rain Canopy
    if (hasSafetyCage) {
        const postGeo = makeRoundedBox(0.068 * S, L.cageH + 0.05 * S, 0.068 * S, 0.012 * S, 1, 2.5);
        const postX = L.shaftW * 0.5 - 0.10 * S;
        const postZ = L.shaftD * 0.5 - 0.10 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`vent_cage_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matIron);
                post.position.set(sx * postX, L.shaftTopY + L.cageH * 0.5, sz * postZ);
                animGroup.add(post);
            }
        }
        postGeo.dispose();

        const guardFrontBackGeo = makeRoundedBox(postX * 2 + 0.02 * S, 0.034 * S, 0.034 * S, 0.007 * S, 1, 2.5);
        const guardSideGeo = makeRoundedBox(0.032 * S, 0.032 * S, postZ * 2 + 0.02 * S, 0.007 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const rail = makeMesh(`vent_cage_rail_${sz > 0 ? 'f' : 'b'}`, guardFrontBackGeo, matHazard);
            rail.position.set(0, L.shaftTopY + L.cageH * 0.52, sz * postZ);
            animGroup.add(rail);
        }
        for (const sx of [-1, 1]) {
            const rail = makeMesh(`vent_cage_rail_${sx > 0 ? 'l' : 'r'}`, guardSideGeo, matHazard);
            rail.position.set(sx * postX, L.shaftTopY + L.cageH * 0.52 - 0.012 * S, 0);
            animGroup.add(rail);
        }
        guardFrontBackGeo.dispose();
        guardSideGeo.dispose();

        const topFrameY = L.shaftTopY + L.cageH;
        const topFrame = markNamedPart(makeMesh(
            'vent_rain_hood_frame',
            bakeConvexEdgeHighlight(makeRecessedPanel(L.shaftW - 0.06 * S, 0.088 * S, L.shaftD - 0.06 * S, 0.11 * S, 0.055 * S, 0.015 * S, { upAxis: '+y' })),
            matIron
        ));
        topFrame.position.set(0, topFrameY, 0);
        animGroup.add(topFrame);

        const topSlatGeo = makeRoundedBox(L.shaftW - 0.24 * S, 0.024 * S, 0.095 * S, 0.006 * S, 1, 2.5);
        for (let i = -2; i <= 2; i++) {
            const slat = makeMesh(`vent_top_rain_slat_${i + 3}`, topSlatGeo, matSteel);
            slat.position.set(0, topFrameY + 0.018 * S, i * 0.19 * S);
            slat.rotation.x = 0.28;
            animGroup.add(slat);
        }
        topSlatGeo.dispose();

        const crossBarGeo = makeRoundedBox(0.036 * S, 0.028 * S, L.shaftD - 0.24 * S, 0.006 * S, 1, 2.5);
        for (const sx of [-0.34, 0.34]) {
            const bar = makeMesh(`vent_top_crossbar_${sx > 0 ? 'l' : 'r'}`, crossBarGeo, matIron);
            bar.position.set(sx * S, topFrameY - 0.012 * S, 0);
            animGroup.add(bar);
        }
        crossBarGeo.dispose();
    }

    // Standard Pipe Port Sockets & Analytical Physics Colliders
    addSocket('port_a', animGroup, [-L.shaftW * 0.5 - 0.16 * S, L.portY, 0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.shaftW * 0.5 + 0.16 * S, L.portY, 0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, shaftBody], { name: 'col_vent_shaft_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
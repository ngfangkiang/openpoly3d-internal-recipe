// Asset: factory_furnace | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Recessed glowing firebox, hinged iron hatch, top rotary exhaust turbine, optional side intake blower & rear ore hopper

export const meta = {
    id: 'factory_furnace',
    name: 'Industrial Factory Furnace',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'interactive_door', 'exhaust_emitter'],
    sceneTags: ['furnace', 'smelter', 'kiln', 'factory', 'machinery', 'industrial', 'forge'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cast_foundry', options: ['cast_foundry', 'hazard_smelter', 'copper_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasBlowerFan: { type: 'boolean', group: 'structure', default: true },
        hasHopperChute: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cast Foundry Furnace', values: { colorway: 'cast_foundry', accentColor: '', stackHeight: 1.0, hasBlowerFan: true, hasHopperChute: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Kiln Unit', values: { colorway: 'hazard_smelter', accentColor: '', stackHeight: 0.75, hasBlowerFan: false, hasHopperChute: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Copper Smelter', values: { colorway: 'copper_forge', accentColor: '', stackHeight: 1.35, hasBlowerFan: true, hasHopperChute: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Active Smelter', values: { colorway: 'cast_foundry', accentColor: '#FF6A00', stackHeight: 1.15, hasBlowerFan: true, hasHopperChute: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazard Hopper Furnace', values: { colorway: 'hazard_smelter', accentColor: '#00E5FF', stackHeight: 0.95, hasBlowerFan: false, hasHopperChute: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['conveyor_belt_drive', 'smelter_slag_cart', 'industrial_boiler_tank', 'factory_overhead_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cast_foundry', 'hazard_smelter', 'copper_forge'], 'cast_foundry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clamp(options.stackHeight, 0.75, 1.35, 1.0);
    const hasBlowerFan = options.hasBlowerFan !== undefined ? Boolean(options.hasBlowerFan) : true;
    const hasHopperChute = options.hasHopperChute !== undefined ? Boolean(options.hasHopperChute) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stackHeight, hasBlowerFan, hasHopperChute, nightMode, scale: S });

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
        cast_foundry: { body: '#3A414A', trim: '#636D7A', brass: '#D4A24C', plinth: '#525964', brick: '#5A3A32', glow: '#FF9E2C', hazard: '#E5A93C' },
        hazard_smelter: { body: '#454C56', trim: '#B8C4D0', brass: '#E09F3E', plinth: '#343942', brick: '#4D3630', glow: '#FF5A2C', hazard: '#F2C14E' },
        copper_forge: { body: '#4E3B36', trim: '#A86442', brass: '#D8A657', plinth: '#474340', brick: '#66382E', glow: '#FF8C24', hazard: '#D89B3C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cast_foundry;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.20 * S;
    const bodyW = 1.22 * S;
    const bodyH = 1.24 * S;
    const bodyD = 1.04 * S;
    const crownBaseY = plinthH + bodyH - 0.02 * S;
    const crownH = 0.28 * S;
    const stackBaseY = crownBaseY + crownH - 0.02 * S;
    const stackH = 0.86 * stackHeight * S;
    const stackTopY = stackBaseY + stackH;

    const L = strictLayout({
        S,
        plinthW: 1.64 * S,
        plinthH,
        plinthD: 1.36 * S,
        bodyW,
        bodyH,
        bodyD,
        bodyCenterY: plinthH + bodyH * 0.5,
        bodyFrontZ: bodyD * 0.5,
        bodyBackZ: -bodyD * 0.5,
        crownBaseY,
        crownH,
        stackBaseY,
        stackH,
        stackTopY,
        rStackBot: 0.23 * S,
        rStackTop: 0.18 * S,
        rRotor: 0.155 * S,
        fireboxW: 0.56 * S,
        fireboxH: 0.48 * S,
        fireboxD: 0.18 * S,
        fireboxY: plinthH + 0.42 * S,
        rGauge: 0.115 * S,
        portY: plinthH + 0.56 * S,
        rBlower: 0.24 * S,
        rValve: 0.14 * S
    });

    const matPlinth = makeMat('mat_furnace_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matBrick = makeMat('mat_furnace_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.84, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matBody = makeMat('mat_furnace_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_furnace_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_furnace_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorY = makeMat('mat_furnace_rotor_y', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotorX = makeMat('mat_furnace_rotor_x', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matEmber = makeMat('mat_furnace_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_furnace_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_furnace_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5A2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.22, Math.PI * 0.22);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = '#E6EDF5';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });

    const matHazardPlate = makeCanvasDecal('mat_furnace_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(10, 10, w - 20, 46);
        ctx2d.fillStyle = '#1A1E24';
        for (let x = -40; x < w; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 10);
            ctx2d.lineTo(x + 24, 10);
            ctx2d.lineTo(x + 4, 56);
            ctx2d.lineTo(x - 20, 56);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FURNACE 01', w * 0.5, 134, w - 40);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('MAX 1400 C', w * 0.5, 198, w - 48);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cast_foundry;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_furnace_body) matByName.mat_furnace_body.color.set(p.body);
        if (matByName.mat_furnace_trim) matByName.mat_furnace_trim.color.set(p.trim);
        if (matByName.mat_furnace_brass) matByName.mat_furnace_brass.color.set(p.brass);
        if (matByName.mat_furnace_plinth) matByName.mat_furnace_plinth.color.set(p.plinth);
        if (matByName.mat_furnace_brick) matByName.mat_furnace_brick.color.set(p.brick);
        if (matByName.mat_furnace_rotor_y) matByName.mat_furnace_rotor_y.color.set(p.trim);
        if (matByName.mat_furnace_rotor_x) matByName.mat_furnace_rotor_x.color.set(p.brass);
        if (matByName.mat_furnace_ember) {
            matByName.mat_furnace_ember.color.set(g);
            setDayEmissive(matByName.mat_furnace_ember, g, 0.45);
            setNightEmissive(matByName.mat_furnace_ember, g, 1.65);
        }
        if (matByName.mat_furnace_beacon) {
            matByName.mat_furnace_beacon.color.set(g);
            setDayEmissive(matByName.mat_furnace_beacon, g, 0.28);
            setNightEmissive(matByName.mat_furnace_beacon, g, 1.55);
        }
        if (matByName.mat_furnace_gauge) {
            setDayEmissive(matByName.mat_furnace_gauge, g, 0.20);
            setNightEmissive(matByName.mat_furnace_gauge, g, 1.15);
        }
    });

    // 1. Primary Plinth & Main Kiln Chamber
    const plinth = markNamedPart(makeMesh('furnace_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, 2.5), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apron = makeMesh('furnace_ash_apron', makeRoundedBox(0.76 * S, 0.06 * S, 0.24 * S, 0.015 * S, 2, 2.5), matTrim);
    apron.position.set(0, L.plinthH + 0.025 * S, L.bodyFrontZ + 0.14 * S);
    animGroup.add(apron);

    const anchorPadGeo = makeRoundedBox(0.18 * S, 0.045 * S, 0.18 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.04 * S, 0.052 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`furnace_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorPadGeo, matTrim);
            pad.position.set(sx * (L.plinthW * 0.41), L.plinthH + 0.018 * S, sz * (L.plinthD * 0.40));
            const bolt = makeMesh(`furnace_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.plinthW * 0.41), L.plinthH + 0.046 * S, sz * (L.plinthD * 0.40));
            animGroup.add(pad, bolt);
        }
    }
    anchorPadGeo.dispose();
    boltGeo.dispose();

    const chamber = markNamedPart(makeMesh('furnace_chamber', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.075 * S, 3, 2.45, 0.94)), matBody));
    chamber.position.set(0, L.bodyCenterY, 0);
    animGroup.add(chamber);

    const lowerBand = makeMesh('furnace_band_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.044 * S, 0.095 * S, L.bodyD + 0.044 * S, 0.024 * S, 2, 2.5)), matTrim);
    lowerBand.position.set(0, L.plinthH + 0.10 * S, 0);
    const upperBand = makeMesh('furnace_band_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.96 + 0.044 * S, 0.085 * S, L.bodyD * 0.96 + 0.044 * S, 0.022 * S, 2, 2.5)), matTrim);
    upperBand.position.set(0, L.plinthH + L.bodyH - 0.10 * S, 0);
    animGroup.add(lowerBand, upperBand);

    const rivetGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (const bandY of [L.plinthH + 0.10 * S, L.plinthH + L.bodyH - 0.10 * S]) {
        const zFace = (bandY > L.bodyCenterY ? L.bodyD * 0.96 : L.bodyD) * 0.5 + 0.022 * S;
        for (const rx of [-0.42 * S, 0, 0.42 * S]) {
            const rvF = makeMesh(`furnace_rivet_f_${Math.round(bandY * 100)}_${Math.round(rx * 100)}`, rivetGeo, matBrass, false);
            rvF.position.set(rx, bandY, zFace);
            const rvB = makeMesh(`furnace_rivet_b_${Math.round(bandY * 100)}_${Math.round(rx * 100)}`, rivetGeo, matBrass, false);
            rvB.position.set(rx, bandY, -zFace);
            animGroup.add(rvF, rvB);
        }
    }
    rivetGeo.dispose();

    // 2. Domed Crown, Tapered Smokestack & Top Rotary Exhaust Turbine (rotor_pivot)
    const stackGroup = makeGroup('furnace_stack_assembly');
    animGroup.add(stackGroup);

    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.54 * S, 0], [0.54 * S, 0.06 * S], [0.46 * S, 0.18 * S], [0.30 * S, L.crownH], [0, L.crownH]
    ], 18));
    const crown = markNamedPart(makeMesh('furnace_crown_dome', crownGeo, matBody));
    crown.position.set(0, L.crownBaseY, 0);
    stackGroup.add(crown);
    crownGeo.dispose();

    const stackGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rStackBot + 0.05 * S, 0],
        [L.rStackBot + 0.05 * S, 0.05 * S],
        [L.rStackBot, 0.05 * S],
        [L.rStackBot * 0.92, L.stackH * 0.48],
        [L.rStackBot * 0.92 + 0.036 * S, L.stackH * 0.48],
        [L.rStackBot * 0.92 + 0.036 * S, L.stackH * 0.53],
        [L.rStackBot * 0.90, L.stackH * 0.53],
        [L.rStackTop, L.stackH - 0.06 * S],
        [L.rStackTop + 0.045 * S, L.stackH - 0.06 * S],
        [L.rStackTop + 0.045 * S, L.stackH],
        [L.rStackTop - 0.025 * S, L.stackH],
        [L.rStackTop - 0.025 * S, L.stackH - 0.12 * S],
        [0, L.stackH - 0.12 * S]
    ], 18));
    const stackMesh = markNamedPart(makeMesh('furnace_smokestack', stackGeo, matBody));
    stackMesh.position.set(0, L.stackBaseY, 0);
    stackGroup.add(stackMesh);
    stackGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', stackGroup, [0, L.stackTopY - 0.04 * S, 0], {
        role: 'exhaust_turbine', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([[0, -0.045 * S], [0.042 * S, -0.045 * S], [0.042 * S, 0.045 * S], [0, 0.045 * S]], 10);
    rotorPivot.add(makeMesh('furnace_exhaust_hub', rotorHubGeo, matRotorY));
    rotorHubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rRotor * 0.92, 0.022 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const bladeHolder = makeGroup(`furnace_exhaust_blade_h_${i + 1}`);
        bladeHolder.rotation.y = ang;
        const blade = makeMesh(`furnace_exhaust_blade_${i + 1}`, bladeGeo, matRotorY);
        blade.position.set(L.rRotor * 0.48, 0, 0);
        blade.rotation.x = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    const capY = L.stackTopY + 0.14 * S;
    const rainCapGeo = makeLatheProfile([[0, 0], [L.rStackTop + 0.09 * S, 0], [L.rStackTop + 0.07 * S, 0.03 * S], [0.04 * S, 0.11 * S], [0, 0.12 * S]], 16);
    const rainCap = markNamedPart(makeMesh('furnace_rain_cap', rainCapGeo, matTrim));
    rainCap.position.set(0, capY, 0);
    stackGroup.add(rainCap);
    rainCapGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rStrut = L.rStackTop + 0.02 * S;
        makeStrutBetween(
            `furnace_cap_strut_${i + 1}`,
            [Math.cos(ang) * rStrut, L.stackTopY - 0.02 * S, Math.sin(ang) * rStrut],
            [Math.cos(ang) * (rStrut + 0.015 * S), capY + 0.015 * S, Math.sin(ang) * (rStrut + 0.015 * S)],
            0.014 * S,
            matTrim,
            { embed: 0.015 * S, radialSeg: 6, parent: stackGroup }
        );
    }

    // 3. Recessed Firebox, Molten Ember Bed & Articulated Cast-Iron Hatch
    const fireboxFrame = markNamedPart(makeMesh(
        'furnace_firebox_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.fireboxW, L.fireboxH, L.fireboxD, 0.065 * S, 0.12 * S, 0.016 * S, { upAxis: '+z' })),
        matTrim
    ));
    fireboxFrame.position.set(0, L.fireboxY, L.bodyFrontZ + 0.07 * S);
    animGroup.add(fireboxFrame);

    const emberBed = markNamedPart(makeMesh(
        'furnace_ember_bed',
        makeSmoothBlob(0.18 * S, { wSeg: 12, hSeg: 10, amp: 0.14, freq: 2.6, scaleX: 1.05, scaleY: 0.72, scaleZ: 0.42, seed: 17 }),
        matEmber,
        false
    ));
    emberBed.position.set(0, L.fireboxY - 0.04 * S, L.bodyFrontZ + 0.07 * S);
    animGroup.add(emberBed);

    const grateGeo = makeRoundedBox(0.024 * S, L.fireboxH - 0.13 * S, 0.024 * S, 0.006 * S, 1, 2.6);
    for (let g = 0; g < 4; g++) {
        const gx = (-0.15 + g * 0.10) * S;
        const bar = makeMesh(`furnace_grate_bar_${g + 1}`, grateGeo, matBody);
        bar.position.set(gx, L.fireboxY, L.bodyFrontZ + 0.115 * S);
        animGroup.add(bar);
    }
    grateGeo.dispose();

    const doorPivot = markNamedPart(mountPivotAtLocal('door_pivot', animGroup, [-L.fireboxW * 0.45, L.fireboxY, L.bodyFrontZ + 0.165 * S], {
        role: 'furnace_hatch', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-110, 0] }
    }));
    const doorOffset = makeOffsetGroup(doorPivot, 'door_offset', { rot: [0, -0.22, 0] });

    const doorPanel = markNamedPart(makeMesh(
        'furnace_hatch_door',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.fireboxW * 0.88, L.fireboxH * 0.86, 0.055 * S, 0.055 * S, 0.024 * S, 0.012 * S, { upAxis: '+z' })),
        matBody
    ));
    doorPanel.position.set(L.fireboxW * 0.45, 0, 0.025 * S);
    doorOffset.add(doorPanel);

    const peepGlow = makeMesh('furnace_hatch_slit', makeRoundedBox(0.20 * S, 0.045 * S, 0.018 * S, 0.006 * S, 1, 2.5), matEmber, false);
    peepGlow.position.set(L.fireboxW * 0.45, 0.05 * S, 0.042 * S);
    const doorHandle = makeMesh('furnace_hatch_handle', makeRoundedBox(0.036 * S, 0.13 * S, 0.045 * S, 0.01 * S, 1, 2.5), matBrass);
    doorHandle.position.set(L.fireboxW * 0.80, 0, 0.068 * S);
    doorOffset.add(peepGlow, doorHandle);

    const hingeGeo = makeLatheProfile([[0, -0.035 * S], [0.026 * S, -0.035 * S], [0.026 * S, 0.035 * S], [0, 0.035 * S]], 8);
    for (const hy of [-0.11 * S, 0.11 * S]) {
        const knuckle = makeMesh(`furnace_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
        knuckle.position.set(-L.fireboxW * 0.45, L.fireboxY + hy, L.bodyFrontZ + 0.165 * S);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    // 4. Front Circular Temperature Gauge & Hazard Nameplate
    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.88, 0.068 * S], [0, 0.068 * S]
    ], 18);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('furnace_temp_gauge_body', gaugeHousingGeo, matBrass));
    gaugeHousing.position.set(-0.33 * S, L.plinthH + 0.90 * S, L.bodyFrontZ - 0.01 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    mountSurfaceDecal('furnace_temp_gauge_dial', gaugeHousing, matGauge, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    mountSurfaceDecal('furnace_hazard_stencils', chamber, matHazardPlate, [0.42 * S, 0.21 * S], {
        face: '+z', shape: 'rect', offsetUV: [0.26 * S, 0.28 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Left (-X) Steam Manifold, Accumulator Tank, Valve Handwheel & Status Beacon
    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.155 * S, 0], [0.155 * S, 0.04 * S], [0.12 * S, 0.04 * S], [0.12 * S, 0.22 * S], [0.08 * S, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`furnace_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.bodyW * 0.5 - 0.01 * S), L.portY, -0.04 * S);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.13 * S, 0.02 * S], [0.15 * S, 0.09 * S], [0.15 * S, 0.50 * S], [0.12 * S, 0.57 * S], [0, 0.59 * S]
    ], 14));
    const sideTank = markNamedPart(makeMesh('furnace_pressure_tank', tankGeo, matTrim));
    sideTank.position.set(-L.bodyW * 0.5 - 0.16 * S, L.plinthH + 0.18 * S, 0.24 * S);
    animGroup.add(sideTank);
    tankGeo.dispose();

    makeStrutBetween('furnace_tank_pipe_top', [-L.bodyW * 0.5 - 0.12 * S, L.plinthH + 0.66 * S, 0.24 * S], [-L.bodyW * 0.44, L.plinthH + 0.66 * S, 0.24 * S], 0.032 * S, matBrass, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('furnace_tank_pipe_bot', [-L.bodyW * 0.5 - 0.12 * S, L.plinthH + 0.28 * S, 0.24 * S], [-L.bodyW * 0.44, L.plinthH + 0.28 * S, 0.24 * S], 0.032 * S, matBrass, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [-L.bodyW * 0.5 - 0.24 * S, L.plinthH + 0.88 * S, -0.04 * S], {
        role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    makeStrutBetween('furnace_valve_stem', [-L.bodyW * 0.47, L.plinthH + 0.88 * S, -0.04 * S], [-L.bodyW * 0.5 - 0.24 * S, L.plinthH + 0.88 * S, -0.04 * S], 0.026 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.02 * S, 8, 16);
    valveRimGeo.rotateY(Math.PI * 0.5);
    valvePivot.add(makeMesh('furnace_valve_rim', valveRimGeo, matBrass));
    valveRimGeo.dispose();
    const spokeGeo = makeRoundedBox(0.022 * S, L.rValve * 1.9, 0.024 * S, 0.006 * S, 1, 2.5);
    const sp1 = makeMesh('furnace_valve_spoke_1', spokeGeo, matTrim);
    const sp2 = makeMesh('furnace_valve_spoke_2', spokeGeo, matTrim);
    sp2.rotation.x = Math.PI * 0.5;
    valvePivot.add(sp1, sp2);
    spokeGeo.dispose();

    const beaconBase = makeMesh('furnace_beacon_base', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.04 * S], [0.055 * S, 0.06 * S], [0, 0.06 * S]], 10), matTrim);
    beaconBase.position.set(-0.44 * S, L.plinthH + L.bodyH - 0.02 * S, 0.34 * S);
    const beaconDome = markNamedPart(makeMesh('furnace_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matBeacon, false));
    beaconDome.position.set(-0.44 * S, L.plinthH + L.bodyH + 0.055 * S, 0.34 * S);
    animGroup.add(beaconBase, beaconDome);

    // 6. Optional (+X) Rotary Intake Blower Fan & Blast Duct (gear_pivot)
    if (hasBlowerFan) {
        const blowerX = L.bodyW * 0.5 + 0.22 * S;
        const blowerY = L.plinthH + 0.92 * S;
        const blowerZ = 0.16 * S;

        const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.09 * S], [L.rBlower, -0.09 * S], [L.rBlower, 0.09 * S], [L.rBlower - 0.035 * S, 0.09 * S],
            [L.rBlower - 0.035 * S, -0.04 * S], [0, -0.04 * S]
        ], 18));
        shroudGeo.rotateZ(-Math.PI * 0.5);
        const blowerShroud = markNamedPart(makeMesh('furnace_blower_shroud', shroudGeo, matBody));
        blowerShroud.position.set(blowerX, blowerY, blowerZ);
        animGroup.add(blowerShroud);
        shroudGeo.dispose();

        const blowerMount = makeMesh('furnace_blower_bracket', makeRoundedBox(0.22 * S, 0.22 * S, 0.22 * S, 0.02 * S, 2, 2.5), matTrim);
        blowerMount.position.set(L.bodyW * 0.5 + 0.06 * S, blowerY, blowerZ);
        animGroup.add(blowerMount);

        const blowerPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [blowerX + 0.02 * S, blowerY, blowerZ], {
            role: 'blower_impeller', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 48, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const impHubGeo = makeLatheProfile([[0, -0.045 * S], [0.055 * S, -0.045 * S], [0.055 * S, 0.045 * S], [0, 0.045 * S]], 10);
        impHubGeo.rotateZ(-Math.PI * 0.5);
        blowerPivot.add(makeMesh('furnace_blower_hub', impHubGeo, matRotorX));
        impHubGeo.dispose();

        const impBladeGeo = makeRoundedBox(0.024 * S, L.rBlower * 0.78, 0.062 * S, 0.006 * S, 1, 2.5);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const holder = makeGroup(`furnace_blower_blade_h_${i + 1}`);
            holder.rotation.x = ang;
            const blade = makeMesh(`furnace_blower_blade_${i + 1}`, impBladeGeo, matRotorX);
            blade.position.set(0, L.rBlower * 0.42, 0);
            blade.rotation.y = 0.36;
            holder.add(blade);
            blowerPivot.add(holder);
        }
        impBladeGeo.dispose();

        const ductGeo = makeTaperedTube([
            [blowerX - 0.04 * S, blowerY - L.rBlower * 0.72, blowerZ],
            [blowerX - 0.04 * S, L.plinthH + 0.44 * S, blowerZ + 0.06 * S],
            [L.bodyW * 0.46, L.plinthH + 0.40 * S, blowerZ + 0.06 * S]
        ], [0.072 * S, 0.066 * S, 0.064 * S], 14, 10, { profile: 'round', capEnds: true });
        animGroup.add(markNamedPart(makeMesh('furnace_blast_duct', ductGeo, matTrim)));
        ductGeo.dispose();
    }

    // 7. Rear (-Z) Heat-Exchanger Fins & Optional Coal/Ore Feed Hopper Chute
    const finGeo = makeRoundedBox(0.76 * S, 0.036 * S, 0.09 * S, 0.009 * S, 1, 2.6);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`furnace_rear_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(0, L.plinthH + 0.24 * S + f * 0.14 * S, L.bodyBackZ - 0.03 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearHatch = makeMesh('furnace_rear_access_plate', makeRoundedBox(0.46 * S, 0.34 * S, 0.05 * S, 0.014 * S, 2, 2.5), matBody);
    rearHatch.position.set(0, L.plinthH + 0.98 * S, L.bodyBackZ - 0.02 * S);
    animGroup.add(rearHatch);

    if (hasHopperChute) {
        const hopZ = L.bodyBackZ - 0.36 * S;
        const hopY = L.plinthH + 0.74 * S;
        const hopperBin = markNamedPart(makeMesh(
            'furnace_ore_hopper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.42 * S, 0.44 * S, 0.032 * S, 2, 2.45, 1.32)),
            matTrim
        ));
        hopperBin.position.set(0, hopY, hopZ);
        animGroup.add(hopperBin);

        const coalPile = makeMesh(
            'furnace_coal_pile',
            makeSmoothBlob(0.20 * S, { wSeg: 12, hSeg: 10, amp: 0.16, freq: 2.8, scaleX: 1.25, scaleY: 0.48, scaleZ: 0.92, seed: 31 }),
            matBrick
        );
        coalPile.position.set(0, hopY + 0.20 * S, hopZ);
        animGroup.add(coalPile);

        const chute = makeMesh('furnace_feed_chute', makeRoundedBox(0.32 * S, 0.22 * S, 0.34 * S, 0.02 * S, 2, 2.5), matBody);
        chute.position.set(0, hopY - 0.16 * S, L.bodyBackZ - 0.14 * S);
        chute.rotation.x = 0.32;
        animGroup.add(chute);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `furnace_hopper_leg_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.24 * S, L.plinthH - 0.02 * S, hopZ - 0.10 * S],
                [sx * 0.24 * S, hopY - 0.16 * S, hopZ - 0.06 * S],
                0.028 * S,
                matBody,
                { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    // 8. Standard Sockets & Colliders
    addSocket('port_a', animGroup, [-L.bodyW * 0.5 - 0.21 * S, L.portY, -0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bodyW * 0.5 + 0.21 * S, L.portY, -0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', stackGroup, [0, L.stackTopY + 0.04 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([plinth, chamber, fireboxFrame], { name: 'col_furnace_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(stackGroup, { name: 'col_furnace_stack', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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
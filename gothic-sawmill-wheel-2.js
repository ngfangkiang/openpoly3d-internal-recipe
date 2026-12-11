// Asset: gothic_sawmill_wheel | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Gothic stone-and-iron sawmill waterwheel with concentric Z-axis rotary hub, side circular saw drive, and hanging gothic lantern.

export const meta = {
    id: 'gothic_sawmill_wheel',
    name: 'Gothic Sawmill Wheel',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'sawmill_drive'],
    sceneTags: ['gothic', 'sawmill', 'waterwheel', 'gear', 'machinery', 'steampunk', 'ironwork'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_brass', options: ['obsidian_brass', 'weathered_iron', 'verdigris_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        paddleCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasSawDrive: { type: 'boolean', group: 'structure', default: true },
        hasGothicLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Brass Sawmill', values: { colorway: 'obsidian_brass', accentColor: '', paddleCount: 12, hasSawDrive: true, hasGothicLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 8-Paddle Wheel', values: { colorway: 'weathered_iron', accentColor: '', paddleCount: 8, hasSawDrive: false, hasGothicLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 16-Paddle Verdigris', values: { colorway: 'verdigris_copper', accentColor: '', paddleCount: 16, hasSawDrive: true, hasGothicLantern: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Lantern Active', values: { colorway: 'obsidian_brass', accentColor: '#FF9E2C', paddleCount: 12, hasSawDrive: true, hasGothicLantern: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Iron Saw-Drive Mill', values: { colorway: 'weathered_iron', accentColor: '#00E5FF', paddleCount: 14, hasSawDrive: true, hasGothicLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_timber_carriage', 'gothic_sluice_gate', 'gothic_boiler_furnace', 'gothic_forge_bellows'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeFlaredRoof, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_brass', 'weathered_iron', 'verdigris_copper'], 'obsidian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const paddleCount = clampInt(options.paddleCount, 8, 16, 12);
    const hasSawDrive = options.hasSawDrive !== undefined ? Boolean(options.hasSawDrive) : true;
    const hasGothicLantern = options.hasGothicLantern !== undefined ? Boolean(options.hasGothicLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, paddleCount, hasSawDrive, hasGothicLantern, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_brass: { stone: '#5A606B', iron: '#343A44', brass: '#D4A24C', wood: '#7A5130', darkWood: '#52341C', steel: '#BCC8D4', water: '#4E8CA3', glow: '#FF9E2C' },
        weathered_iron: { stone: '#68707A', iron: '#434B56', brass: '#B29668', wood: '#6E4C32', darkWood: '#483120', steel: '#CFD9E2', water: '#5894A8', glow: '#00E5FF' },
        verdigris_copper: { stone: '#5E6866', iron: '#354846', brass: '#C88450', wood: '#7C5434', darkWood: '#503622', steel: '#B4C6C4', water: '#468F8A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        paddleCount,
        hasSawDrive,
        hasGothicLantern,
        baseW: 2.16 * S,
        baseH: 0.22 * S,
        baseD: 1.44 * S,
        curbW: 0.44 * S,
        curbH: 0.14 * S,
        curbD: 1.38 * S,
        pierW: 1.14 * S,
        pierH: 1.32 * S,
        pierD: 0.52 * S,
        pierZ: -0.34 * S,
        frontPierZ: 0.52 * S,
        axleY: 1.16 * S,
        wheelZ: 0.22 * S,
        rWheel: 0.84 * S,
        rWheelInner: 0.64 * S,
        rHub: 0.17 * S,
        wheelDepth: 0.32 * S,
        sawX: 0.82 * S,
        sawY: 0.82 * S,
        sawZ: -0.28 * S,
        rSaw: 0.32 * S,
        valveX: -0.72 * S,
        valveY: 0.72 * S,
        rValve: 0.17 * S,
        sm: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_sawmill_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: 'subtle' });
    const matIron = makeMat('mat_sawmill_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_sawmill_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkWood = makeMat('mat_sawmill_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.03 });
    const matWheelWood = makeMat('mat_sawmill_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, aoAxis: 'radial_z' });
    const matWheelIron = makeMat('mat_sawmill_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_z' });
    const matWheelBrass = makeMat('mat_sawmill_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matSawSteel = makeMat('mat_sawmill_saw_steel', 'metal_hardware', { color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matValveIron = makeMat('mat_sawmill_valve_iron', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matWater = makeMat('mat_sawmill_water', 'glass_clear', { color: pal.water, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.72, depthWrite: false });
    const matGlow = makeMat('mat_sawmill_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sawmill_stone) matByName.mat_sawmill_stone.color.set(p.stone);
        if (matByName.mat_sawmill_iron) matByName.mat_sawmill_iron.color.set(p.iron);
        if (matByName.mat_sawmill_brass) matByName.mat_sawmill_brass.color.set(p.brass);
        if (matByName.mat_sawmill_dark_wood) matByName.mat_sawmill_dark_wood.color.set(p.darkWood);
        if (matByName.mat_sawmill_wheel_wood) matByName.mat_sawmill_wheel_wood.color.set(p.wood);
        if (matByName.mat_sawmill_wheel_iron) matByName.mat_sawmill_wheel_iron.color.set(p.iron);
        if (matByName.mat_sawmill_wheel_brass) matByName.mat_sawmill_wheel_brass.color.set(p.brass);
        if (matByName.mat_sawmill_saw_steel) matByName.mat_sawmill_saw_steel.color.set(p.steel);
        if (matByName.mat_sawmill_valve_iron) matByName.mat_sawmill_valve_iron.color.set(p.brass);
        if (matByName.mat_sawmill_water) matByName.mat_sawmill_water.color.set(p.water);
        if (matByName.mat_sawmill_lantern_glow) {
            matByName.mat_sawmill_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_sawmill_lantern_glow, g, 0.35);
            setNightEmissive(matByName.mat_sawmill_lantern_glow, g, 1.65);
        }
    });

    const makeCircleRing = (r, segs, cw = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (cw ? -1 : 1);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    // 1. Stone Foundation Plinth & Millrace Sluice Trough
    const stoneBase = markNamedPart(makeMesh('sawmill_stone_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.sm), matStone));
    stoneBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(stoneBase);

    const curbGeo = makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.022 * S, 2, L.sm);
    for (const sgn of [-1, 1]) {
        const curb = markNamedPart(makeMesh(`sawmill_sluice_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matStone));
        curb.position.set(sgn * (L.baseW * 0.5 - L.curbW * 0.5 - 0.02 * S), L.baseH + L.curbH * 0.5 - 0.012 * S, 0);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const waterBed = makeMesh('sawmill_water_bed', makeRoundedBox(1.16 * S, 0.03 * S, 1.32 * S, 0.008 * S, 1, 2.5), matDarkWood);
    waterBed.position.set(0, L.baseH + 0.012 * S, 0);
    const waterSurf = makeMesh('sawmill_water_surface', makeRoundedBox(1.12 * S, 0.022 * S, 1.28 * S, 0.006 * S, 1, 2.5), matWater, false);
    waterSurf.position.set(0, L.baseH + 0.044 * S, 0);
    waterSurf.receiveShadow = false;
    animGroup.add(waterBed, waterSurf);

    const anchorBoltGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`sawmill_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + L.curbH + 0.004 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // 2. Gothic Rear Mill Pier, Pitched Cap, Finials & Service Bay
    const rearPier = markNamedPart(makeMesh('sawmill_rear_pier', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.038 * S, { segments: 2, smoothness: L.sm, taper: 0.94 })), matStone));
    rearPier.position.set(0, L.baseH + L.pierH * 0.5 - 0.02 * S, L.pierZ);
    animGroup.add(rearPier);

    const roofY = L.baseH + L.pierH - 0.03 * S;
    const gothicRoof = markNamedPart(makeMesh('sawmill_gothic_roof', bakeConvexEdgeHighlight(makeFlaredRoof(L.pierW + 0.14 * S, 0.34 * S, L.pierD + 0.14 * S, 0.055 * S, 0.04 * S, { ridgeAxis: 'x' })), matIron));
    gothicRoof.position.set(0, roofY, L.pierZ);
    animGroup.add(gothicRoof);

    const ridgeBar = makeMesh('sawmill_roof_ridge_bar', makeRoundedBox(L.pierW + 0.04 * S, 0.052 * S, 0.064 * S, 0.014 * S, 1, 2.5), matBrass);
    ridgeBar.position.set(0, roofY + 0.355 * S, L.pierZ);
    animGroup.add(ridgeBar);

    const finialGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.042 * S, 0.05 * S], [0.022 * S, 0.09 * S], [0.044 * S, 0.14 * S], [0.016 * S, 0.24 * S], [0, 0.28 * S]], lodSeg(10, 8));
    for (const [idx, fx] of [-0.46 * S, 0, 0.46 * S].entries()) {
        const finial = makeMesh(`sawmill_roof_finial_${idx + 1}`, finialGeo, matBrass);
        finial.position.set(fx, roofY + 0.37 * S, L.pierZ);
        animGroup.add(finial);
    }
    finialGeo.dispose();

    const frontRecess = makeMesh('sawmill_front_gearbox_bay', makeRecessedPanel(0.76 * S, 0.78 * S, 0.08 * S, 0.068 * S, 0.04 * S, 0.012 * S, { upAxis: '+z' }), matIron);
    frontRecess.position.set(0, L.baseH + 0.72 * S, L.pierZ + L.pierD * 0.5 + 0.015 * S);
    animGroup.add(frontRecess);

    const rearBay = markNamedPart(makeMesh('sawmill_rear_service_bay', makeRecessedPanel(0.74 * S, 0.68 * S, 0.08 * S, 0.065 * S, 0.04 * S, 0.012 * S, { upAxis: '-z' }), matIron));
    rearBay.position.set(0, L.baseH + 0.68 * S, L.pierZ - L.pierD * 0.5 - 0.015 * S);
    animGroup.add(rearBay);

    const rearFinGeo = makeRoundedBox(0.54 * S, 0.028 * S, 0.045 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`sawmill_rear_rib_${f + 1}`, rearFinGeo, matBrass);
        fin.position.set(0, L.baseH + 0.48 * S + f * 0.11 * S, L.pierZ - L.pierD * 0.5 - 0.042 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_sawmill_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B231A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8C678';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MILL NO. IV', w * 0.5, h * 0.46, w - 40);
        ctx2d.font = 'bold 20px Georgia, serif';
        ctx2d.fillText('IRONWORKS', w * 0.5, h * 0.74, w - 40);
    }, { width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.42 });
    mountSurfaceDecal('sawmill_rear_plaque', rearPier, matPlaque, [0.46 * S, 0.22 * S], {
        face: '-z', offsetUV: [0, 0.42 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    const buttressPts = [[-0.02 * S, 0], [0.22 * S, 0], [0.22 * S, 0.16 * S], [0.09 * S, 0.68 * S], [-0.02 * S, 0.76 * S]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.14 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const buttress = makeMesh(`sawmill_buttress_${sgn > 0 ? 'l' : 'r'}`, buttressGeo, matStone);
        buttress.position.set(sgn * (L.pierW * 0.48), L.baseH + 0.12 * S, L.pierZ);
        if (sgn < 0) buttress.rotation.y = Math.PI;
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const flangeGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.036 * S], [0.105 * S, 0.036 * S], [0.105 * S, 0.16 * S], [0, 0.16 * S]], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`sawmill_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.pierW * 0.49), L.baseH + 0.34 * S, L.pierZ - 0.06 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 3. Front Gothic A-Frame Bearing Pedestal & Unobstructed Pressure Gauge
    const frontPadGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const pad = makeMesh(`sawmill_front_pad_${sgn > 0 ? 'l' : 'r'}`, frontPadGeo, matStone);
        pad.position.set(sgn * 0.46 * S, L.baseH + 0.07 * S, L.frontPierZ);
        animGroup.add(pad);
        makeStrutBetween(`sawmill_front_leg_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.46 * S, L.baseH + 0.12 * S, L.frontPierZ], [sgn * 0.14 * S, L.axleY - 0.04 * S, L.frontPierZ], [0.056 * S, 0.044 * S], matIron, { embed: 0.025 * S, parent: animGroup });
    }
    frontPadGeo.dispose();

    const archBrace = makeMesh('sawmill_front_cross_brace', makeRoundedBox(0.62 * S, 0.072 * S, 0.078 * S, 0.016 * S, 1, 2.5), matIron);
    archBrace.position.set(0, L.baseH + 0.48 * S, L.frontPierZ);
    animGroup.add(archBrace);

    const pillowBlock = markNamedPart(makeMesh('sawmill_front_pillow_block', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.22 * S, 0.18 * S, 0.026 * S, 2, L.sm)), matIron));
    pillowBlock.position.set(0, L.axleY, L.frontPierZ);
    animGroup.add(pillowBlock);

    const oilCupGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.04 * S], [0.062 * S, 0.09 * S], [0.036 * S, 0.13 * S], [0, 0.15 * S]], lodSeg(10, 8));
    const oilCup = makeMesh('sawmill_bearing_oil_cup', oilCupGeo, matBrass);
    oilCup.position.set(0, L.axleY + 0.10 * S, L.frontPierZ);
    animGroup.add(oilCup);
    oilCupGeo.dispose();

    const gaugePod = makeMesh('sawmill_gauge_pod', makeRoundedBox(0.24 * S, 0.28 * S, 0.16 * S, 0.022 * S, 2, 2.5), matIron);
    gaugePod.position.set(-0.62 * S, L.baseH + 0.28 * S, L.frontPierZ);
    animGroup.add(gaugePod);

    const gaugeDrumGeo = makeLatheProfile([[0, -0.03 * S], [0.105 * S, -0.03 * S], [0.105 * S, 0.03 * S], [0, 0.03 * S]], lodSeg(16, 12));
    gaugeDrumGeo.rotateX(Math.PI * 0.5);
    const gaugeDrum = makeMesh('sawmill_gauge_drum', gaugeDrumGeo, matBrass);
    gaugeDrum.position.set(-0.62 * S, L.baseH + 0.30 * S, L.frontPierZ + 0.08 * S);
    animGroup.add(gaugeDrum);
    gaugeDrumGeo.dispose();

    const matGauge = makeCanvasDecal('mat_sawmill_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        for (let t = 0; t <= 8; t++) {
            const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#E8C678';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.76, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('sawmill_pressure_gauge', gaugeDrum, matGauge, [0.18 * S, 0.18 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    makeStrutBetween('sawmill_main_drive_shaft', [0, L.axleY, L.pierZ], [0, L.axleY, L.frontPierZ + 0.08 * S], 0.072 * S, matIron, { embed: 0.02 * S, radialSeg: 12, parent: animGroup });

    // 4. Concentric Z-Axis Gothic Sawmill Waterwheel (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([[0, -0.20 * S], [L.rHub, -0.20 * S], [L.rHub * 1.12, -0.14 * S], [L.rHub * 1.12, 0.14 * S], [L.rHub, 0.20 * S], [0, 0.20 * S]], lodSeg(16, 12));
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('sawmill_wheel_hub', hubGeo, matWheelIron)));
    hubGeo.dispose();

    const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, L.rHub * 0.88, L.rHub * 0.68, 0.48), 0.036 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
    const rosette = makeMesh('sawmill_hub_rosette', rosetteGeo, matWheelBrass);
    rosette.position.set(0, 0, 0.195 * S);
    rotorPivot.add(rosette);
    rosetteGeo.dispose();

    const ringSegs = lodSeg(24, 18);
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCircleRing(L.rWheel * 0.94, ringSegs, false), 0.048 * S, 0.009 * S, {
        axis: 'z', bevelSegments: 1, holes: [makeCircleRing(L.rWheelInner, ringSegs, true)]
    }));
    for (const sgn of [-1, 1]) {
        const rim = markNamedPart(makeMesh(`sawmill_wheel_rim_${sgn > 0 ? 'f' : 'b'}`, rimGeo, matWheelWood));
        rim.position.set(0, 0, sgn * (L.wheelDepth * 0.42));
        rotorPivot.add(rim);
    }
    rimGeo.dispose();

    const ironBandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCircleRing(L.rWheel * 0.97, ringSegs, false), 0.032 * S, 0.007 * S, {
        axis: 'z', bevelSegments: 1, holes: [makeCircleRing(L.rWheel * 0.90, ringSegs, true)]
    }));
    for (const sgn of [-1, 1]) {
        const band = makeMesh(`sawmill_wheel_iron_band_${sgn > 0 ? 'f' : 'b'}`, ironBandGeo, matWheelIron);
        band.position.set(0, 0, sgn * (L.wheelDepth * 0.50));
        rotorPivot.add(band);
    }
    ironBandGeo.dispose();

    const innerCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(paddleCount * 2, L.rWheel * 0.63, L.rWheel * 0.56, 0.46), 0.044 * S, 0.007 * S, {
        axis: 'z', bevelSegments: 1, holes: [makeCircleRing(L.rWheel * 0.46, ringSegs, true)]
    }));
    const innerCog = markNamedPart(makeMesh('sawmill_wheel_drive_ring', innerCogGeo, matWheelBrass));
    innerCog.position.set(0, 0, -L.wheelDepth * 0.48);
    rotorPivot.add(innerCog);
    innerCogGeo.dispose();

    const spokeCount = 8;
    const spokeGeo = makeRoundedBox(0.056 * S, L.rWheel * 0.84, 0.052 * S, 0.011 * S, 1, 2.5);
    const traceryGeo = makeRoundedBox(0.034 * S, 0.24 * S, 0.034 * S, 0.007 * S, 1, 2.5);
    for (let i = 0; i < spokeCount; i++) {
        const ang = (i / spokeCount) * Math.PI * 2;
        const spoke = makeMesh(`sawmill_wheel_spoke_${i + 1}`, spokeGeo, matWheelIron);
        spoke.position.set(Math.cos(ang) * (L.rWheel * 0.46), Math.sin(ang) * (L.rWheel * 0.46), 0);
        spoke.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(spoke);

        const midAng = ang + Math.PI / spokeCount;
        const tracery = makeMesh(`sawmill_gothic_tracery_${i + 1}`, traceryGeo, matWheelBrass);
        tracery.position.set(Math.cos(midAng) * (L.rWheel * 0.58), Math.sin(midAng) * (L.rWheel * 0.58), 0.06 * S);
        tracery.rotation.z = midAng;
        rotorPivot.add(tracery);
    }
    spokeGeo.dispose();
    traceryGeo.dispose();

    const paddleGeo = makeRoundedBox(0.048 * S, 0.24 * S, L.wheelDepth * 0.96, 0.009 * S, 1, 2.5);
    const strapGeo = makeRoundedBox(0.062 * S, 0.052 * S, L.wheelDepth * 1.06, 0.009 * S, 1, 2.5);
    for (let i = 0; i < paddleCount; i++) {
        const ang = (i / paddleCount) * Math.PI * 2;
        const rMid = L.rWheel * 0.85;
        const paddle = makeMesh(`sawmill_paddle_${i + 1}`, paddleGeo, matWheelWood);
        paddle.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
        paddle.rotation.z = ang - Math.PI * 0.5 + 0.18;
        rotorPivot.add(paddle);

        const strap = makeMesh(`sawmill_paddle_strap_${i + 1}`, strapGeo, matWheelBrass);
        strap.position.set(Math.cos(ang) * (L.rWheel * 0.94), Math.sin(ang) * (L.rWheel * 0.94), 0);
        strap.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(strap);
    }
    paddleGeo.dispose();
    strapGeo.dispose();

    // 5. Optional Side Gothic Circular Saw Drive (gear_pivot)
    if (hasSawDrive) {
        makeStrutBetween('sawmill_saw_axle', [L.pierW * 0.45, L.sawY, L.sawZ], [L.sawX + 0.04 * S, L.sawY, L.sawZ], 0.044 * S, matIron, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });

        const sawCollarGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.07 * S], [0, 0.07 * S]], lodSeg(12, 8));
        const sawCollar = makeMesh('sawmill_saw_bearing_collar', sawCollarGeo, matBrass);
        sawCollar.rotation.z = -Math.PI * 0.5;
        sawCollar.position.set(L.pierW * 0.49, L.sawY, L.sawZ);
        animGroup.add(sawCollar);
        sawCollarGeo.dispose();

        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.sawX, L.sawY, L.sawZ], {
            role: 'saw_blade_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(18, L.rSaw, L.rSaw * 0.84, 0.36), 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
        gearPivot.add(markNamedPart(makeMesh('sawmill_circular_saw_blade', sawGeo, matSawSteel)));
        sawGeo.dispose();

        const arborGeo = makeLatheProfile([[0, -0.045 * S], [0.092 * S, -0.045 * S], [0.092 * S, 0.045 * S], [0, 0.045 * S]], lodSeg(12, 8));
        arborGeo.rotateX(Math.PI * 0.5);
        gearPivot.add(makeMesh('sawmill_saw_arbor', arborGeo, matWheelBrass));
        arborGeo.dispose();

        const guardPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = (i / 10) * Math.PI;
            guardPts.push([Math.cos(a) * (L.rSaw + 0.08 * S), Math.sin(a) * (L.rSaw + 0.08 * S)]);
        }
        for (let i = 10; i >= 0; i--) {
            const a = (i / 10) * Math.PI;
            guardPts.push([Math.cos(a) * (L.rSaw + 0.03 * S), Math.sin(a) * (L.rSaw + 0.03 * S)]);
        }
        const sawGuard = markNamedPart(makeMesh('sawmill_saw_guard_hood', bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.09 * S, 0.009 * S, { axis: 'z', bevelSegments: 1 })), matIron));
        sawGuard.position.set(L.sawX, L.sawY, L.sawZ);
        animGroup.add(sawGuard);
        makeStrutBetween('sawmill_saw_guard_arm', [L.pierW * 0.46, L.sawY + 0.30 * S, L.sawZ], [L.sawX, L.sawY + L.rSaw + 0.04 * S, L.sawZ], 0.032 * S, matIron, { embed: 0.02 * S, parent: animGroup });

        const logBench = makeMesh('sawmill_log_rest_bench', makeRoundedBox(0.32 * S, 0.075 * S, 0.42 * S, 0.014 * S, 1, 2.5), matDarkWood);
        logBench.position.set(L.sawX, L.baseH + L.curbH + 0.045 * S, L.sawZ);
        animGroup.add(logBench);
    }

    // 6. Optional Asymmetric Gothic Lantern & Sluice Valve Wheel
    if (hasGothicLantern) {
        const armPts = [
            [-L.pierW * 0.46, 1.24 * S, L.pierZ],
            [-0.72 * S, 1.38 * S, L.pierZ],
            [-0.86 * S, 1.56 * S, L.pierZ],
            [-0.86 * S, 1.48 * S, L.pierZ]
        ];
        const lanternArm = makeMesh('sawmill_lantern_bracket', makeTaperedTube(armPts, [0.036 * S, 0.028 * S, 0.024 * S, 0.020 * S], lodSeg(14, 10), 8), matIron);
        animGroup.add(lanternArm);

        const lx = -0.86 * S;
        const ly = 1.32 * S;
        const lz = L.pierZ;
        const capGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.08 * S, 0.055 * S], [0.028 * S, 0.12 * S], [0, 0.16 * S]], lodSeg(8, 6));
        const lCap = markNamedPart(makeMesh('sawmill_lantern_cap', capGeo, matIron));
        lCap.position.set(lx, ly + 0.085 * S, lz);
        const lBase = makeMesh('sawmill_lantern_base', capGeo, matIron);
        lBase.rotation.x = Math.PI;
        lBase.position.set(lx, ly - 0.085 * S, lz);
        capGeo.dispose();

        const coreGeo = makeLatheProfile([[0, -0.075 * S], [0.068 * S, -0.075 * S], [0.078 * S, 0], [0.068 * S, 0.075 * S], [0, 0.075 * S]], lodSeg(10, 8));
        const lCore = markNamedPart(makeMesh('sawmill_lantern_core', coreGeo, matGlow, false));
        lCore.position.set(lx, ly, lz);
        coreGeo.dispose();
        animGroup.add(lCap, lBase, lCore);

        const barGeo = makeRoundedBox(0.016 * S, 0.175 * S, 0.016 * S, 0.004 * S, 1, 2.5);
        for (let b = 0; b < 4; b++) {
            const a = (b / 4) * Math.PI * 2 + Math.PI * 0.25;
            const bar = makeMesh(`sawmill_lantern_bar_${b + 1}`, barGeo, matBrass);
            bar.position.set(lx + Math.cos(a) * 0.084 * S, ly, lz + Math.sin(a) * 0.084 * S);
            animGroup.add(bar);
        }
        barGeo.dispose();

        makeStrutBetween('sawmill_valve_stem', [-L.pierW * 0.45, L.valveY, L.pierZ], [L.valveX, L.valveY, L.pierZ], 0.032 * S, matIron, { embed: 0.02 * S, parent: animGroup });
        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.valveX, L.valveY, L.pierZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, lodSeg(16, 12));
        vRimGeo.rotateY(Math.PI * 0.5);
        valvePivot.add(makeMesh('sawmill_valve_rim', vRimGeo, matValveIron));
        vRimGeo.dispose();
        const vSpokeGeo = makeRoundedBox(0.022 * S, L.rValve * 1.9, 0.022 * S, 0.005 * S, 1, 2.5);
        const vs1 = makeMesh('sawmill_valve_spoke_1', vSpokeGeo, matValveIron);
        const vs2 = makeMesh('sawmill_valve_spoke_2', vSpokeGeo, matValveIron);
        vs2.rotation.x = Math.PI * 0.5;
        valvePivot.add(vs1, vs2);
        vSpokeGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.pierW * 0.49 + 0.16 * S), L.baseH + 0.34 * S, L.pierZ - 0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [(L.pierW * 0.49 + 0.16 * S), L.baseH + 0.34 * S, L.pierZ - 0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(stoneBase, { name: 'col_sawmill_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rearPier, { name: 'col_sawmill_pier', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_sawmill_wheel', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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
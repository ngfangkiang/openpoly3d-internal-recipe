// Asset: dwarven_gear | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Sculpted dwarven bronze cogwheel drive on carved basalt plinth with counter-rotating pinion, gauge & valve.

export const meta = {
    id: 'dwarven_gear',
    name: 'Dwarven Gear',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['dwarven', 'gear', 'cogwheel', 'steampunk', 'machinery', 'forge', 'brass'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dwarven_bronze', options: ['dwarven_bronze', 'mithril_iron', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        spokeCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dwarven Bronze Drive', values: { colorway: 'dwarven_bronze', accentColor: '', teethCount: 12, spokeCount: 6, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mithril Gear', values: { colorway: 'mithril_iron', accentColor: '', teethCount: 8, spokeCount: 4, hasValveWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Forge Gear', values: { colorway: 'obsidian_gold', accentColor: '', teethCount: 16, spokeCount: 8, hasValveWheel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Aether Overdrive', values: { colorway: 'dwarven_bronze', accentColor: '#00E5FF', teethCount: 14, spokeCount: 6, hasValveWheel: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Mithril Pinion Unit', values: { colorway: 'mithril_iron', accentColor: '#FF9E2C', teethCount: 10, spokeCount: 4, hasValveWheel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dwarven_steam_piston', 'dwarven_forge_bellows', 'dwarven_vault_door', 'dwarven_aether_conduit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dwarven_bronze', 'mithril_iron', 'obsidian_gold'], 'dwarven_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, spokeCount, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        dwarven_bronze: { housing: '#3B3F47', gear: '#D4A24C', trim: '#B88438', darkIron: '#2B2F36', stone: '#545B66', glow: '#FF9E2C' },
        mithril_iron: { housing: '#434C59', gear: '#B8C4D0', trim: '#8F9EAD', darkIron: '#282E38', stone: '#4B525E', glow: '#00E5FF' },
        obsidian_gold: { housing: '#272A32', gear: '#E0B24C', trim: '#9E7428', darkIron: '#1C1F26', stone: '#363A42', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.dwarven_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        teethCount,
        spokeCount,
        hasValveWheel,
        baseW: 1.44 * S,
        baseH: 0.16 * S,
        baseD: 0.98 * S,
        plinthW: 1.24 * S,
        plinthH: 0.08 * S,
        plinthD: 0.80 * S,
        housingW: 0.98 * S,
        housingH: 0.78 * S,
        housingD: 0.54 * S,
        housingY: 0.61 * S,
        housingZ: -0.10 * S,
        axleY: 0.64 * S,
        gearZ: 0.27 * S,
        rGear: 0.44 * S,
        rGearHole: 0.27 * S,
        rHub: 0.145 * S,
        rPinion: 0.175 * S,
        pinionX: -0.36 * S,
        pinionY: 1.06 * S,
        rValve: 0.19 * S,
        valveY: 1.18 * S
    });

    const matStone = makeMat('mat_dwarven_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_dwarven_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matGear = makeMat('mat_dwarven_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matTrim = makeMat('mat_dwarven_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matValve = makeMat('mat_dwarven_valve', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matDarkIron = makeMat('mat_dwarven_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78
    });
    const matGlass = makeMat('mat_dwarven_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_dwarven_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dwarven_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dwarven_stone) matByName.mat_dwarven_stone.color.set(p.stone);
        if (matByName.mat_dwarven_housing) matByName.mat_dwarven_housing.color.set(p.housing);
        if (matByName.mat_dwarven_gear) matByName.mat_dwarven_gear.color.set(p.gear);
        if (matByName.mat_dwarven_trim) matByName.mat_dwarven_trim.color.set(p.trim);
        if (matByName.mat_dwarven_valve) matByName.mat_dwarven_valve.color.set(p.gear);
        if (matByName.mat_dwarven_iron) matByName.mat_dwarven_iron.color.set(p.darkIron);
        if (matByName.mat_dwarven_core) {
            matByName.mat_dwarven_core.color.set(g);
            setDayEmissive(matByName.mat_dwarven_core, g, 0.30);
            setNightEmissive(matByName.mat_dwarven_core, g, 1.55);
        }
    });

    const baseSlab = markNamedPart(makeMesh('dwarven_stone_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)), matStone));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const plinthStep = markNamedPart(makeMesh('dwarven_plinth_step', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, 2.5)), matStone));
    plinthStep.position.set(0, L.baseH + L.plinthH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinthStep);

    const clampGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.11 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cl = makeMesh(`dwarven_corner_clamp_${tag}`, clampGeo, matTrim);
            cl.position.set(sx * (L.baseW * 0.43), L.baseH + 0.012 * S, sz * (L.baseD * 0.41));
            const bt = makeMesh(`dwarven_corner_bolt_${tag}`, boltGeo, matDarkIron);
            bt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.035 * S, sz * (L.baseD * 0.41));
            animGroup.add(cl, bt);
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    const housing = markNamedPart(makeMesh('dwarven_main_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.042 * S, 2, 2.5)), matHousing));
    housing.position.set(0, L.housingY, L.housingZ);
    animGroup.add(housing);

    const crown = markNamedPart(makeMesh('dwarven_housing_crown', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.095 * S, 0.46 * S, 0.024 * S, 2, 2.4, 0.90)), matTrim));
    crown.position.set(0, L.housingY + L.housingH * 0.5 + 0.035 * S, L.housingZ);
    animGroup.add(crown);

    const buttressGeo = makeRoundedBox(0.14 * S, 0.34 * S, 0.36 * S, 0.022 * S, 2, 2.5, 0.72);
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`dwarven_side_buttress_${sgn > 0 ? 'l' : 'r'}`, buttressGeo, matDarkIron);
        rib.position.set(sgn * (L.housingW * 0.5 + 0.04 * S), L.baseH + L.plinthH + 0.15 * S, L.housingZ);
        animGroup.add(rib);
    }
    buttressGeo.dispose();

    const rearRecess = markNamedPart(makeMesh('dwarven_rear_recess', makeRecessedPanel(0.64 * S, 0.48 * S, 0.075 * S, 0.055 * S, 0.042 * S, 0.010 * S, { face: '-z' }), matTrim));
    rearRecess.position.set(0, L.housingY, L.housingZ - L.housingD * 0.5 - 0.026 * S);
    animGroup.add(rearRecess);

    const finGeo = makeRoundedBox(0.48 * S, 0.032 * S, 0.062 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`dwarven_cooling_fin_${f + 1}`, finGeo, matDarkIron);
        fin.position.set(0, L.housingY - 0.14 * S + f * 0.092 * S, L.housingZ - L.housingD * 0.5 - 0.042 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matRearPlate = makeCanvasDecal('mat_dwarven_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2218';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E8C574';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KHAZAD MK-IV', w * 0.5, h * 0.46, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('RUNE DRIVE', w * 0.5, h * 0.76, w - 40);
    }, { width: 256, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65 });
    const rearPlateHost = makeMesh('dwarven_rear_plate_host', makeRoundedBox(0.38 * S, 0.16 * S, 0.024 * S, 0.006 * S, 1, 2.5), matTrim);
    rearPlateHost.position.set(0, L.housingY + 0.30 * S, L.housingZ - L.housingD * 0.5 - 0.008 * S);
    animGroup.add(rearPlateHost);
    mountSurfaceDecal('dwarven_rear_serial_plate', rearPlateHost, matRearPlate, [0.34 * S, 0.13 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.165 * S, 0.042 * S], [0.125 * S, 0.042 * S],
        [0.125 * S, 0.17 * S], [0.148 * S, 0.17 * S], [0.148 * S, 0.21 * S], [0, 0.21 * S]
    ], lodSeg(16, 10));
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`dwarven_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.housingW * 0.5 - 0.02 * S), L.axleY, L.housingZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const axleGeo = makeLatheProfile([
        [0, -0.22 * S], [0.095 * S, -0.22 * S], [0.095 * S, 0.095 * S], [0.068 * S, 0.115 * S], [0, 0.115 * S]
    ], lodSeg(14, 10));
    axleGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('dwarven_axle_shaft', axleGeo, matDarkIron));
    axleGeo.dispose();

    const holeSegs = 24;
    const holePts = [];
    for (let i = 0; i < holeSegs; i++) {
        const ang = (i / holeSegs) * Math.PI * 2;
        holePts.push([Math.cos(ang) * L.rGearHole, Math.sin(ang) * L.rGearHole]);
    }
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.teethCount, L.rGear, L.rGear * 0.80, 0.48),
        0.115 * S, 0.014 * S,
        { axis: 'z', bevelSegments: 2, holes: [holePts] }
    ));
    gearPivot.add(markNamedPart(makeMesh('dwarven_primary_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const spokeLen = (L.rGearHole - L.rHub * 0.65) + 0.04 * S;
    const spokeMidR = (L.rHub * 0.65 + L.rGearHole) * 0.5;
    const spokeGeo = makeRoundedBox(spokeLen, 0.056 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    const rivetGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]], 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const sp = makeMesh(`dwarven_gear_spoke_${i + 1}`, spokeGeo, matGear);
        sp.position.set(Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR, 0);
        sp.rotation.z = ang;
        gearPivot.add(sp);

        const rv = makeMesh(`dwarven_gear_rivet_${i + 1}`, rivetGeo, matDarkIron);
        rv.position.set(Math.cos(ang) * (L.rGear * 0.71), Math.sin(ang) * (L.rGear * 0.71), 0.058 * S);
        gearPivot.add(rv);
    }
    spokeGeo.dispose();
    rivetGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.075 * S], [L.rHub, -0.075 * S], [L.rHub, 0.062 * S],
        [L.rHub * 0.78, 0.088 * S], [0, 0.088 * S]
    ], lodSeg(16, 10));
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('dwarven_gear_hub', hubGeo, matGear)));
    hubGeo.dispose();

    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0));
    const coreGem = markNamedPart(makeMesh('dwarven_gear_core_gem', coreGemGeo, matGlow, false));
    coreGem.position.set(0, 0, 0.095 * S);
    gearPivot.add(coreGem);
    coreGemGeo.dispose();

    const pinionBracket = markNamedPart(makeMesh('dwarven_pinion_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.34 * S, 0.022 * S, 2, 2.5)), matDarkIron));
    pinionBracket.position.set(L.pinionX, L.pinionY - 0.05 * S, 0.06 * S);
    animGroup.add(pinionBracket);

    const pinionPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [L.pinionX, L.pinionY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: -32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(8, L.rPinion, L.rPinion * 0.75, 0.48),
        0.092 * S, 0.011 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    pinionPivot.add(markNamedPart(makeMesh('dwarven_pinion_gear', pinionCogGeo, matGear)));
    pinionCogGeo.dispose();
    const pinionHubGeo = makeLatheProfile([[0, -0.14 * S], [0.062 * S, -0.14 * S], [0.062 * S, 0.068 * S], [0, 0.068 * S]], 10);
    pinionHubGeo.rotateX(Math.PI * 0.5);
    pinionPivot.add(makeMesh('dwarven_pinion_hub', pinionHubGeo, matDarkIron));
    pinionHubGeo.dispose();

    const gaugeMount = makeMesh('dwarven_gauge_mount', makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.018 * S, 1, 2.5), matDarkIron);
    gaugeMount.position.set(0.42 * S, 0.96 * S, 0.06 * S);
    animGroup.add(gaugeMount);

    const gaugeCasingGeo = makeLatheProfile([
        [0, -0.055 * S], [0.105 * S, -0.055 * S], [0.115 * S, -0.035 * S],
        [0.115 * S, 0.045 * S], [0.102 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(18, 12));
    gaugeCasingGeo.rotateX(Math.PI * 0.5);
    const gaugeCasing = markNamedPart(makeMesh('dwarven_gauge_casing', gaugeCasingGeo, matTrim));
    gaugeCasing.position.set(0.42 * S, 0.96 * S, 0.145 * S);
    animGroup.add(gaugeCasing);
    gaugeCasingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_dwarven_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1A1E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t < 8; t++) {
            const a = -Math.PI * 0.8 + (t / 7) * Math.PI * 1.6;
            ctx2d.strokeStyle = t >= 6 ? '#FF3B6B' : '#E8C574';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('dwarven_pressure_gauge', gaugeCasing, matGauge, [0.175 * S, 0.175 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    const lanternBaseGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.042 * S], [0.068 * S, 0.062 * S], [0, 0.062 * S]], 10);
    const lanternBase = markNamedPart(makeMesh('dwarven_lantern_base', lanternBaseGeo, matTrim));
    lanternBase.position.set(0.32 * S, L.housingY + L.housingH * 0.5 + 0.04 * S, L.housingZ);
    lanternBaseGeo.dispose();

    const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0));
    const lanternCore = makeMesh('dwarven_lantern_core', lanternCoreGeo, matGlow, false);
    lanternCore.position.set(0.32 * S, L.housingY + L.housingH * 0.5 + 0.145 * S, L.housingZ);
    lanternCoreGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.068 * S, 0.095 * S], [0.052 * S, 0.125 * S], [0, 0.125 * S]], 12);
    const lanternGlass = makeMesh('dwarven_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(0.32 * S, L.housingY + L.housingH * 0.5 + 0.09 * S, L.housingZ);
    lanternGlassGeo.dispose();

    const lanternCapGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.055 * S, 0.025 * S], [0.018 * S, 0.058 * S], [0, 0.065 * S]], 10);
    const lanternCap = makeMesh('dwarven_lantern_cap', lanternCapGeo, matTrim);
    lanternCap.position.set(0.32 * S, L.housingY + L.housingH * 0.5 + 0.205 * S, L.housingZ);
    lanternCapGeo.dispose();
    animGroup.add(lanternBase, lanternCore, lanternGlass, lanternCap);

    if (L.hasValveWheel) {
        const stemGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.045 * S], [0.032 * S, 0.055 * S], [0.032 * S, 0.165 * S], [0, 0.165 * S]], 10);
        const valveStem = makeMesh('dwarven_valve_stem', stemGeo, matDarkIron);
        valveStem.position.set(0, L.housingY + L.housingH * 0.5 + 0.04 * S, L.housingZ);
        animGroup.add(valveStem);
        stemGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, L.housingZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.024 * S, 8, lodSeg(18, 12));
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('dwarven_valve_rim', rimGeo, matValve)));
        rimGeo.dispose();

        const vSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5);
        const vSp1 = makeMesh('dwarven_valve_spoke_1', vSpokeGeo, matDarkIron);
        const vSp2 = makeMesh('dwarven_valve_spoke_2', vSpokeGeo, matDarkIron);
        vSp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(vSp1, vSp2);
        vSpokeGeo.dispose();

        const vCapGeo = makeLatheProfile([[0, -0.022 * S], [0.048 * S, -0.022 * S], [0.048 * S, 0.022 * S], [0.032 * S, 0.036 * S], [0, 0.036 * S]], 8);
        valvePivot.add(makeMesh('dwarven_valve_cap', vCapGeo, matValve));
        vCapGeo.dispose();
    }

    addSocket('port_a', animGroup, [-0.68 * S, L.axleY, L.housingZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.68 * S, L.axleY, L.housingZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseSlab, { name: 'col_dwarven_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(housing, { name: 'col_dwarven_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gearPivot, { name: 'col_dwarven_gear', type: 'box', parentNode: gearPivot, layer: 'mechanism' });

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
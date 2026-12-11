// Asset: salvaged_metal_gear_parts | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Salvaged industrial gear cluster with meshed brass pinion, leaning flywheel, coiled spring, gauge, and night-lit core cell.
// Archetype: loot_pickup | RigClass: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'salvaged_metal_gear_parts',
    name: 'Salvaged Metal Gear Parts',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material', 'mechanical_salvage'],
    sceneTags: ['gear', 'salvage', 'scrap', 'metal', 'parts', 'crafting', 'loot', 'pickup', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'oiled_iron', options: ['oiled_iron', 'brass_clockwork', 'rusted_scrap'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gearTeeth: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        hasSpareHardware: { type: 'boolean', group: 'structure', default: true },
        hasCoreCell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oiled Salvage Assembly', values: { finish: 'oiled_iron', accentColor: '', gearTeeth: 14, hasSpareHardware: true, hasCoreCell: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Scrap Cogs', values: { finish: 'rusted_scrap', accentColor: '', gearTeeth: 10, hasSpareHardware: false, hasCoreCell: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Master Clockwork Cache', values: { finish: 'brass_clockwork', accentColor: '', gearTeeth: 18, hasSpareHardware: true, hasCoreCell: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Charged Core Salvage', values: { finish: 'oiled_iron', accentColor: '#FF9E2C', gearTeeth: 14, hasSpareHardware: false, hasCoreCell: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Workshop Spare Kit', values: { finish: 'brass_clockwork', accentColor: '#00E5FF', gearTeeth: 12, hasSpareHardware: true, hasCoreCell: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['salvaged_copper_wiring_spool', 'rusted_toolbox_crate', 'brass_pressure_valve_pickup', 'scrap_power_battery_cell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['oiled_iron', 'brass_clockwork', 'rusted_scrap'], 'oiled_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gearTeeth = clampInt(options.gearTeeth, 10, 18, 14);
    const hasSpareHardware = options.hasSpareHardware !== undefined ? Boolean(options.hasSpareHardware) : true;
    const hasCoreCell = options.hasCoreCell !== undefined ? Boolean(options.hasCoreCell) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, gearTeeth, hasSpareHardware, hasCoreCell, nightMode, scale: S });

    const roleRarity = finish === 'brass_clockwork' ? 'epic' : finish === 'oiled_iron' ? 'rare' : 'common';
    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: roleRarity
    });

    const PALETTES = {
        oiled_iron: { base: '#3A414A', steel: '#B4C0CC', brass: '#D4A24C', rust: '#7C4B32', leather: '#5A3A22', core: '#FF9E2C' },
        brass_clockwork: { base: '#463C34', steel: '#C8B89A', brass: '#E2B454', rust: '#6B4830', leather: '#6B3E26', core: '#00E5FF' },
        rusted_scrap: { base: '#4A3B35', steel: '#969DA6', brass: '#B68646', rust: '#8E482C', leather: '#4E3422', core: '#FF6B35' }
    };
    const pal = PALETTES[finish] || PALETTES.oiled_iron;
    const coreHex = resolveHex(accentColor, pal.core);

    const rMainOuter = 0.118 * S;
    const rMainInner = 0.094 * S;
    const rPinOuter = 0.068 * S;
    const rPinInner = 0.050 * S;
    const meshDist = (rMainOuter + rMainInner) * 0.5 + (rPinOuter + rPinInner) * 0.5 + 0.003 * S;
    const meshAng = -0.42;
    const mainX = -0.048 * S;
    const mainZ = 0.010 * S;

    const L = strictLayout({
        S,
        gearTeeth,
        baseW: 0.44 * S,
        baseH: 0.032 * S,
        baseD: 0.38 * S,
        mainX,
        mainZ,
        rMainOuter,
        rMainInner,
        mainThick: 0.030 * S,
        mainGearY: 0.032 * S + 0.044 * S,
        pinionX: mainX + Math.cos(meshAng) * meshDist,
        pinionZ: mainZ - Math.sin(meshAng) * meshDist,
        rPinOuter,
        rPinInner,
        pinThick: 0.026 * S,
        leanX: 0.088 * S,
        leanZ: -0.078 * S,
        rLeanOuter: 0.088 * S,
        rLeanInner: 0.070 * S,
        leanThick: 0.024 * S,
        coreX: -0.155 * S,
        coreZ: -0.125 * S,
        rCore: 0.030 * S,
        coreH: 0.092 * S,
        gaugeX: 0.162 * S,
        gaugeZ: 0.008 * S,
        rGauge: 0.034 * S,
        tagW: 0.086 * S,
        tagH: 0.038 * S,
        rBolt: 0.012 * S
    });

    const matBaseIron = makeMat('mat_salvage_base_iron', 'primary_surface', {
        color: pal.base, roughness: 0.46, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal', weathering: 'subtle'
    });
    const matGearSteel = makeMat('mat_salvage_gear_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_salvage_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: 'subtle'
    });
    const matRust = makeMat('mat_salvage_rust_oxide', 'stone_mineral', {
        color: pal.rust, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matLeather = makeMat('mat_salvage_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_salvage_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_salvage_core_glow', 'emissive_core', {
        color: coreHex, roughness: 0.16, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_salvage_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#33281E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F5DFB0';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GEAR-04', w * 0.5, h * 0.42, w * 0.82);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('SALVAGE SPEC', w * 0.5, h * 0.74, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });

    const matGaugeDial = makeCanvasDecal('mat_salvage_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 8;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#C93B4B' : '#3A414A';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.oiled_iron;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_salvage_base_iron) matByName.mat_salvage_base_iron.color.set(p.base);
        if (matByName.mat_salvage_gear_steel) matByName.mat_salvage_gear_steel.color.set(p.steel);
        if (matByName.mat_salvage_brass) matByName.mat_salvage_brass.color.set(p.brass);
        if (matByName.mat_salvage_rust_oxide) matByName.mat_salvage_rust_oxide.color.set(p.rust);
        if (matByName.mat_salvage_leather) matByName.mat_salvage_leather.color.set(p.leather);
        if (matByName.mat_salvage_core_glow) {
            matByName.mat_salvage_core_glow.color.set(g);
            setDayEmissive(matByName.mat_salvage_core_glow, g, 0.22);
            setNightEmissive(matByName.mat_salvage_core_glow, g, 1.45);
        }
    });

    const hexPoints = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    // 1. Salvaged Steel Baseplate, Rust Patch, Corner Bolts & Nameplate
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.012 * S, 2, 2.4));
    const basePlate = markNamedPart(makeMesh('salvage_base_plate', baseGeo, matBaseIron));
    basePlate.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlate);
    baseGeo.dispose();

    const rustPadGeo = makeRoundedBox(L.baseW * 0.58, 0.010 * S, L.baseD * 0.56, 0.005 * S, 1, 2.2);
    const rustPad = makeMesh('salvage_rust_pad', rustPadGeo, matRust);
    rustPad.position.set(-0.025 * S, L.baseH + 0.002 * S, -0.015 * S);
    animGroup.add(rustPad);
    rustPadGeo.dispose();

    const cornerBoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPoints(L.rBolt), 0.016 * S, 0.003 * S, { axis: 'y', bevelSegments: 2 }));
    const boltOffsets = [
        [-L.baseW * 0.42, -L.baseD * 0.41],
        [L.baseW * 0.42, -L.baseD * 0.41],
        [-L.baseW * 0.42, L.baseD * 0.41],
        [L.baseW * 0.42, L.baseD * 0.41]
    ];
    for (const [idx, [bx, bz]] of boltOffsets.entries()) {
        const bolt = makeMesh(`base_corner_bolt_${idx + 1}`, cornerBoltGeo, matBrass);
        bolt.position.set(bx, L.baseH + 0.004 * S, bz);
        animGroup.add(bolt);
    }
    cornerBoltGeo.dispose();

    const tagGroup = makeGroup('salvage_nameplate_group');
    tagGroup.position.set(0.022 * S, L.baseH + 0.014 * S, L.baseD * 0.41);
    tagGroup.rotation.set(-0.55, 0, 0);
    animGroup.add(tagGroup);

    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW, L.tagH, 0.012 * S, 0.003 * S, 1, 2.4));
    const tagPlate = markNamedPart(makeMesh('salvage_nameplate', tagGeo, matBrass));
    tagGroup.add(tagPlate);
    tagGeo.dispose();

    mountSurfaceDecal('salvage_tag_decal', tagPlate, matTagDecal, [L.tagW * 0.88, L.tagH * 0.82], {
        face: '+z', surfaceOffset: 0.003 * S, conformToSurface: 'auto', parent: tagGroup
    });

    // 2. Main Hero Spur Gear + Cast-Iron Pedestal + Central Axle Assembly
    const mainPedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.008 * S], [0.068 * S, L.baseH - 0.008 * S],
        [0.062 * S, L.baseH + 0.016 * S], [0.046 * S, L.mainGearY - L.mainThick * 0.5 + 0.006 * S],
        [0, L.mainGearY - L.mainThick * 0.5 + 0.006 * S]
    ], 14));
    const mainPed = makeMesh('main_gear_pedestal', mainPedGeo, matBaseIron);
    mainPed.position.set(L.mainX, 0, L.mainZ);
    animGroup.add(mainPed);
    mainPedGeo.dispose();

    const mainCogPts = makeCogPoints(L.gearTeeth, L.rMainOuter, L.rMainInner, 0.46);
    const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainCogPts, L.mainThick, 0.0045 * S, { axis: 'y', bevelSegments: 2 }));
    const mainCog = markNamedPart(makeMesh('gear_main_hero', mainCogGeo, matGearSteel));
    mainCog.position.set(L.mainX, L.mainGearY, L.mainZ);
    animGroup.add(mainCog);
    mainCogGeo.dispose();

    const mainHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.mainThick * 0.5 - 0.006 * S], [0.048 * S, -L.mainThick * 0.5 - 0.006 * S],
        [0.052 * S, 0], [0.046 * S, L.mainThick * 0.5 + 0.010 * S],
        [0.032 * S, L.mainThick * 0.5 + 0.016 * S], [0, L.mainThick * 0.5 + 0.016 * S]
    ], 16));
    const mainHub = makeMesh('gear_main_hub', mainHubGeo, matBrass);
    mainHub.position.set(L.mainX, L.mainGearY, L.mainZ);
    animGroup.add(mainHub);
    mainHubGeo.dispose();

    const ribGeo = makeRoundedBox(L.rMainInner * 1.56, L.mainThick + 0.007 * S, 0.018 * S, 0.004 * S, 1, 2.3);
    for (let i = 0; i < 2; i++) {
        const rib = makeMesh(`gear_main_rib_${i + 1}`, ribGeo, matBaseIron);
        rib.position.set(L.mainX, L.mainGearY, L.mainZ);
        rib.rotation.y = (i * Math.PI) * 0.5 + 0.35;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const axleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.006 * S], [0.022 * S, L.baseH - 0.006 * S],
        [0.022 * S, L.mainGearY + 0.072 * S], [0.017 * S, L.mainGearY + 0.078 * S],
        [0.017 * S, L.mainGearY + 0.098 * S], [0, L.mainGearY + 0.102 * S]
    ], 12));
    const mainAxle = markNamedPart(makeMesh('gear_main_axle', axleGeo, matGearSteel));
    mainAxle.position.set(L.mainX, 0, L.mainZ);
    animGroup.add(mainAxle);
    axleGeo.dispose();

    const axleNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPoints(0.029 * S), 0.018 * S, 0.003 * S, { axis: 'y', bevelSegments: 2 }));
    const axleNut = makeMesh('gear_main_axle_nut', axleNutGeo, matBrass);
    axleNut.position.set(L.mainX, L.mainGearY + 0.064 * S, L.mainZ);
    animGroup.add(axleNut);
    axleNutGeo.dispose();

    // 3. Meshed Brass Pinion Gear + Shaft
    const pinPedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.006 * S], [0.042 * S, L.baseH - 0.006 * S],
        [0.036 * S, L.mainGearY - L.pinThick * 0.5 + 0.006 * S], [0, L.mainGearY - L.pinThick * 0.5 + 0.006 * S]
    ], 12));
    const pinPed = makeMesh('gear_pinion_pedestal', pinPedGeo, matBaseIron);
    pinPed.position.set(L.pinionX, 0, L.pinionZ);
    animGroup.add(pinPed);
    pinPedGeo.dispose();

    const pinCogPts = makeCogPoints(10, L.rPinOuter, L.rPinInner, 0.48);
    const pinCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pinCogPts, L.pinThick, 0.004 * S, { axis: 'y', bevelSegments: 2 }));
    const pinCog = markNamedPart(makeMesh('gear_brass_pinion', pinCogGeo, matBrass));
    pinCog.position.set(L.pinionX, L.mainGearY, L.pinionZ);
    pinCog.rotation.y = Math.PI / 10;
    animGroup.add(pinCog);
    pinCogGeo.dispose();

    const pinShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.mainGearY - 0.004 * S], [0.018 * S, L.mainGearY - 0.004 * S],
        [0.018 * S, L.mainGearY + 0.042 * S], [0.012 * S, L.mainGearY + 0.048 * S],
        [0, L.mainGearY + 0.048 * S]
    ], 12));
    const pinShaft = makeMesh('gear_pinion_shaft', pinShaftGeo, matGearSteel);
    pinShaft.position.set(L.pinionX, 0, L.pinionZ);
    animGroup.add(pinShaft);
    pinShaftGeo.dispose();

    // 4. Leaning Secondary Salvaged Cogwheel + Welded Support Chock
    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.3));
    const leanChock = makeMesh('leaning_gear_chock', chockGeo, matRust);
    leanChock.position.set(L.leanX, L.baseH + 0.007 * S, L.leanZ);
    leanChock.rotation.y = -0.35;
    animGroup.add(leanChock);
    chockGeo.dispose();

    const leanGroup = makeGroup('gear_leaning_assembly');
    leanGroup.position.set(L.leanX, L.baseH + L.rLeanOuter * 0.88, L.leanZ);
    leanGroup.rotation.set(1.18, -0.35, 0.24);
    animGroup.add(leanGroup);

    const leanCogPts = makeCogPoints(12, L.rLeanOuter, L.rLeanInner, 0.45);
    const leanCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leanCogPts, L.leanThick, 0.004 * S, { axis: 'y', bevelSegments: 2 }));
    leanGroup.add(markNamedPart(makeMesh('gear_leaning_flywheel', leanCogGeo, matBaseIron)));
    leanCogGeo.dispose();

    const leanHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.leanThick * 0.5 - 0.008 * S], [0.034 * S, -L.leanThick * 0.5 - 0.008 * S],
        [0.036 * S, L.leanThick * 0.5 + 0.008 * S], [0, L.leanThick * 0.5 + 0.008 * S]
    ], 12));
    leanGroup.add(makeMesh('gear_leaning_hub', leanHubGeo, matGearSteel));
    leanHubGeo.dispose();

    // 5. Salvaged Power Core Cell (core_pivot) & Oiled Leather Tie Strap
    if (hasCoreCell) {
        const coreBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.baseH - 0.008 * S], [L.rCore * 1.38, L.baseH - 0.008 * S],
            [L.rCore * 1.28, L.baseH + 0.016 * S], [0, L.baseH + 0.016 * S]
        ], 14));
        const coreBase = makeMesh('salvage_core_mount', coreBaseGeo, matBrass);
        coreBase.position.set(L.coreX, 0, L.coreZ);
        animGroup.add(coreBase);
        coreBaseGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.coreX, L.baseH + L.coreH * 0.5 + 0.012 * S, L.coreZ], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        });

        const coreInnerGeo = makeLatheProfile([
            [0, -L.coreH * 0.44], [L.rCore * 0.68, -L.coreH * 0.44],
            [L.rCore * 0.72, 0], [L.rCore * 0.68, L.coreH * 0.44], [0, L.coreH * 0.44]
        ], 14);
        corePivot.add(markNamedPart(makeMesh('salvage_core_cell', coreInnerGeo, matCore, false)));
        coreInnerGeo.dispose();

        const coreGlassGeo = makeLatheProfile([
            [0, -L.coreH * 0.46], [L.rCore * 0.96, -L.coreH * 0.46],
            [L.rCore * 0.98, 0], [L.rCore * 0.96, L.coreH * 0.46], [0, L.coreH * 0.46]
        ], 14);
        corePivot.add(makeMesh('salvage_core_glass', coreGlassGeo, matGlass, false));
        coreGlassGeo.dispose();

        const coreCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.coreH * 0.44], [L.rCore * 1.22, L.coreH * 0.44],
            [L.rCore * 1.12, L.coreH * 0.58], [L.rCore * 0.55, L.coreH * 0.64], [0, L.coreH * 0.64]
        ], 14));
        corePivot.add(makeMesh('salvage_core_cap', coreCapGeo, matBrass));
        coreCapGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + 0.4;
            const rBar = L.rCore * 1.12;
            makeStrutBetween(
                `salvage_core_cage_${i + 1}`,
                [Math.cos(a) * rBar, -L.coreH * 0.48, Math.sin(a) * rBar],
                [Math.cos(a) * rBar, L.coreH * 0.50, Math.sin(a) * rBar],
                0.0042 * S, matBrass, { embed: 0.006 * S, radialSeg: 6, parent: corePivot }
            );
        }

        const strapPts = [
            [-L.baseW * 0.46, L.baseH * 0.35, -0.020 * S],
            [-L.baseW * 0.46, L.baseH + 0.012 * S, -0.020 * S],
            [-L.baseW * 0.36, L.baseH + 0.015 * S, 0.048 * S],
            [-L.baseW * 0.28, L.baseH + 0.012 * S, L.baseD * 0.44],
            [-L.baseW * 0.28, L.baseH * 0.35, L.baseD * 0.44]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 16, 6, { profile: 'strap', aspect: 0.35 });
        animGroup.add(markNamedPart(makeMesh('salvage_leather_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const buckleGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.032 * S, 0.003 * S, 1, 2.4);
        const buckle = makeMesh('salvage_strap_buckle', buckleGeo, matBrass);
        buckle.position.set(-L.baseW * 0.36, L.baseH + 0.016 * S, 0.052 * S);
        buckle.rotation.y = 0.55;
        animGroup.add(buckle);
        buckleGeo.dispose();
    }

    // 6. Spare Hardware Kit (Coiled Spring, Brass Pressure Gauge, Hex Nuts & Rear Wrench)
    if (hasSpareHardware) {
        const springPts = [];
        const turns = 5.5;
        const samples = 44;
        const springLen = 0.105 * S;
        const rSpring = 0.019 * S;
        for (let i = 0; i <= samples; i++) {
            const u = i / samples;
            const ang = u * turns * Math.PI * 2;
            springPts.push([
                -0.095 * S + (u - 0.5) * springLen,
                L.baseH + rSpring + 0.002 * S + Math.sin(ang) * rSpring,
                0.146 * S + Math.cos(ang) * rSpring
            ]);
        }
        const springGeo = makeTaperedTube(springPts, 0.0052 * S, 40, 7, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('salvage_coil_spring', springGeo, matGearSteel)));
        springGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.048 * S, 0.005 * S, 1, 2.3));
        const springClamp = makeMesh('salvage_spring_clamp', clampGeo, matBaseIron);
        springClamp.position.set(-0.095 * S, L.baseH + 0.018 * S, 0.146 * S);
        animGroup.add(springClamp);
        clampGeo.dispose();

        // Brass Pressure Gauge on elevated stem
        const stemGeo = makeLatheProfile([
            [0, L.baseH - 0.006 * S], [0.016 * S, L.baseH - 0.006 * S],
            [0.012 * S, L.baseH + 0.082 * S], [0, L.baseH + 0.082 * S]
        ], 10);
        const gaugeStem = makeMesh('salvage_gauge_stem', stemGeo, matBrass);
        gaugeStem.position.set(L.gaugeX, 0, L.gaugeZ);
        animGroup.add(gaugeStem);
        stemGeo.dispose();

        const gaugeGroup = makeGroup('salvage_pressure_gauge_group');
        gaugeGroup.position.set(L.gaugeX, L.baseH + 0.086 * S, L.gaugeZ);
        gaugeGroup.rotation.set(0.95, 0.35, 0);
        animGroup.add(gaugeGroup);

        const gaugeBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [L.rGauge * 0.86, -0.014 * S],
            [L.rGauge, -0.004 * S], [L.rGauge, 0.012 * S],
            [L.rGauge * 0.88, 0.014 * S], [0, 0.014 * S]
        ], 16));
        const gaugeBody = markNamedPart(makeMesh('salvage_pressure_gauge', gaugeBodyGeo, matBrass));
        gaugeGroup.add(gaugeBody);
        gaugeBodyGeo.dispose();

        mountSurfaceDecal('salvage_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.50, L.rGauge * 1.50], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S, conformToSurface: 'auto', parent: gaugeGroup
        });

        const lensGeo = makeLatheProfile([
            [0, 0.017 * S], [L.rGauge * 0.80, 0.017 * S], [L.rGauge * 0.60, 0.022 * S], [0, 0.024 * S]
        ], 14);
        gaugeGroup.add(makeMesh('salvage_gauge_lens', lensGeo, matGlass, false));
        lensGeo.dispose();

        // Stacked Spare Hex Nuts (front-right corner)
        const spareNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPoints(0.018 * S), 0.013 * S, 0.0025 * S, { axis: 'y', bevelSegments: 2 }));
        const nut1 = makeMesh('salvage_spare_nut_1', spareNutGeo, matGearSteel);
        nut1.position.set(0.165 * S, L.baseH + 0.005 * S, 0.138 * S);
        nut1.rotation.y = 0.25;
        animGroup.add(nut1);

        const nut2 = makeMesh('salvage_spare_nut_2', spareNutGeo, matBrass);
        nut2.position.set(0.160 * S, L.baseH + 0.017 * S, 0.134 * S);
        nut2.rotation.y = 0.82;
        animGroup.add(nut2);
        spareNutGeo.dispose();

        // Rear Salvage Wrench Bar (back_34 & top_down silhouette detail)
        const wrenchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.4));
        const wrenchBar = markNamedPart(makeMesh('salvage_wrench_bar', wrenchBarGeo, matGearSteel));
        wrenchBar.position.set(-0.025 * S, L.baseH + 0.006 * S, -0.150 * S);
        wrenchBar.rotation.y = 0.08;
        animGroup.add(wrenchBar);
        wrenchBarGeo.dispose();

        const wrenchJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPoints(0.022 * S), 0.016 * S, 0.003 * S, { axis: 'y', bevelSegments: 2 }));
        for (const [ji, jx] of [-0.086 * S, 0.036 * S].entries()) {
            const jaw = makeMesh(`salvage_wrench_head_${ji + 1}`, wrenchJawGeo, matRust);
            jaw.position.set(jx, L.baseH + 0.007 * S, -0.150 * S - (ji === 0 ? -0.005 * S : 0.005 * S));
            animGroup.add(jaw);
        }
        wrenchJawGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseH + 0.085 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gear_parts_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
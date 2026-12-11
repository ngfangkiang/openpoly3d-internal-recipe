// Asset: rts_ore_smelter | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS industrial ore smelter with recessed molten hearth, blast smokestack, rotary roof turbine, and modular ore hopper/condenser wings.

export const meta = {
    id: 'rts_ore_smelter',
    name: 'RTS Ore Smelter',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'resource_refinery', 'night_glow', 'equippable_sockets'],
    sceneTags: ['rts', 'smelter', 'refinery', 'industrial', 'base_building', 'foundry', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_amber', options: ['iron_amber', 'cobalt_vanguard', 'crimson_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        smelterTier: { type: 'select', group: 'structure', default: 'standard', options: ['standard', 'overclocked'] },
        hasOreHopperAndConveyor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Amber Smelter',
            values: { colorway: 'iron_amber', accentColor: '', footprintWidth: 4.8, smelterTier: 'standard', hasOreHopperAndConveyor: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Forge',
            values: { colorway: 'iron_amber', accentColor: '', footprintWidth: 4.2, smelterTier: 'standard', hasOreHopperAndConveyor: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Overclocked Mega Foundry',
            values: { colorway: 'crimson_foundry', accentColor: '', footprintWidth: 5.4, smelterTier: 'overclocked', hasOreHopperAndConveyor: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Meltdown',
            values: { colorway: 'cobalt_vanguard', accentColor: '#FF6B1A', footprintWidth: 4.8, smelterTier: 'overclocked', hasOreHopperAndConveyor: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vanguard Condenser Plant',
            values: { colorway: 'cobalt_vanguard', accentColor: '#00E5FF', footprintWidth: 5.1, smelterTier: 'overclocked', hasOreHopperAndConveyor: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_harvester_truck', 'rts_command_center', 'rts_power_generator', 'rts_laser_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeFaceted, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_amber', 'cobalt_vanguard', 'crimson_foundry'], 'iron_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const smelterTier = pick(options.smelterTier, ['standard', 'overclocked'], 'standard');
    const hasOreHopperAndConveyor = options.hasOreHopperAndConveyor !== undefined ? Boolean(options.hasOreHopperAndConveyor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, smelterTier, hasOreHopperAndConveyor, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        iron_amber: { hull: '#586472', trim: '#383E48', metal: '#D4A24C', roof: '#46505C', glow: '#FF8C1A', beacon: '#00E5FF', badge: '#E6A832' },
        cobalt_vanguard: { hull: '#355D8C', trim: '#2E3642', metal: '#C5D0DC', roof: '#2A4366', glow: '#FF7A24', beacon: '#00E5FF', badge: '#4DA6FF' },
        crimson_foundry: { hull: '#8C353C', trim: '#363940', metal: '#D9A54C', roof: '#5C262C', glow: '#FF6B1A', beacon: '#FFB830', badge: '#E8564A' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.4) * S,
        plinthH: 0.28 * S,
        plinthD: 5.0 * S,
        deckH: 0.08 * S,
        hallW: (footprintWidth - 1.2) * S,
        hallH: 2.35 * S,
        hallD: 3.15 * S,
        wallTaper: 0.92,
        roofW: (footprintWidth - 0.65) * S,
        roofD: 3.72 * S,
        roofPitchH: 1.08 * S,
        roofThick: 0.16 * S,
        roofSag: 0.06 * S,
        rStack: 0.44 * S,
        stackH: 4.55 * S,
        rTurbine: 0.56 * S,
        rTank: 0.36 * S,
        rDrum: 0.30 * S,
        isOverclocked: smelterTier === 'overclocked' ? 1 : 0,
        hasHopper: hasOreHopperAndConveyor ? 1 : 0
    });

    const matPlinth = makeMat('mat_smelter_plinth', 'stone_mineral', {
        color: '#646B75', roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_smelter_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_smelter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRoof = makeMat('mat_smelter_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.48, metalness: 0.22, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_smelter_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matOre = makeMat('mat_smelter_ore', 'stone_mineral', {
        color: '#4C525E', roughness: 0.86, metalness: 0.08, microKind: 'stone'
    });
    const matGlass = makeMat('mat_smelter_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matMolten = makeMat('mat_smelter_molten', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_smelter_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.35
    });

    const plaqueMat = makeCanvasDecal('mat_smelter_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.badge;
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.badge;
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 64, h - 42);
            ctx.lineTo(i * 64 + 32, h - 42);
            ctx.lineTo(i * 64 + 12, h - 18);
            ctx.lineTo(i * 64 - 20, h - 18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORE SMELTER', w * 0.5, h * 0.36, w - 70);
        ctx.fillStyle = pal.badge;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('UNIT-04 // MK-II', w * 0.5, h * 0.64, w - 80);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.18 });

    const gaugeMat = makeCanvasDecal('mat_smelter_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#1E242B';
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2); ctx.fill();
        for (let t = 0; t <= 8; t++) {
            const ang = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
            ctx.strokeStyle = t >= 6 ? '#D93B3B' : '#2E343D';
            ctx.lineWidth = t % 2 === 0 ? 7 : 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.56, cy + Math.sin(ang) * rad * 0.56);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.76, cy + Math.sin(ang) * rad * 0.76);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.45, cy - rad * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#2E343D';
        ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#2E343D';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.48, rad * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_smelter_hull) matByName.mat_smelter_hull.color.set(p.hull);
        if (matByName.mat_smelter_trim) matByName.mat_smelter_trim.color.set(p.trim);
        if (matByName.mat_smelter_roof) matByName.mat_smelter_roof.color.set(p.roof);
        if (matByName.mat_smelter_brass) matByName.mat_smelter_brass.color.set(p.metal);
        if (matByName.mat_smelter_molten) {
            matByName.mat_smelter_molten.color.set(g);
            setDayEmissive(matByName.mat_smelter_molten, g, 0.45);
            setNightEmissive(matByName.mat_smelter_molten, g, 1.55);
        }
        if (matByName.mat_smelter_beacon) {
            matByName.mat_smelter_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_smelter_beacon, p.beacon, 0.25);
            setNightEmissive(matByName.mat_smelter_beacon, p.beacon, 1.35);
        }
    });

    // 1. Stepped Plinth & Bollards
    const plinth = markNamedPart(makeMesh('smelter_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckTopY = L.plinthH + L.deckH - 0.02 * S;
    const deck = makeMesh('smelter_plinth_deck', makeRoundedBox(L.plinthW - 0.20 * S, L.deckH, L.plinthD - 0.20 * S, 0.03 * S, 2, 2.5), matTrim);
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.02 * S, 0);
    animGroup.add(deck);

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.07 * S], [0.085 * S, 0.09 * S],
        [0.085 * S, 0.34 * S], [0.06 * S, 0.38 * S], [0, 0.38 * S]
    ], 10);
    const bX = L.plinthW * 0.5 - 0.28 * S;
    const bZ = L.plinthD * 0.5 - 0.28 * S;
    for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        const bol = makeMesh(`plinth_bollard_${tag}`, bollardGeo, matBrass);
        bol.position.set(sx * bX, deckTopY - 0.02 * S, sz * bZ);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 2. Primary Armored Foundry Hall & Flared Roof
    const wallBaseY = deckTopY - 0.02 * S;
    const mainHull = markNamedPart(makeMesh('smelter_main_hull', makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.10 * S, 2, 2.4, L.wallTaper), matHull));
    mainHull.position.set(0, wallBaseY + L.hallH * 0.5, 0);
    animGroup.add(mainHull);

    const armorDado = makeMesh('smelter_armor_dado', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW + 0.14 * S, 0.58 * S, L.hallD + 0.14 * S, 0.06 * S, 2, 2.5)), matTrim);
    armorDado.position.set(0, wallBaseY + 0.29 * S, 0);
    animGroup.add(armorDado);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.hallH + 0.06 * S, 0.30 * S, 0.04 * S, 2, 2.5, 0.88));
    for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        const bt = makeMesh(`hall_buttress_${tag}`, buttressGeo, matTrim);
        bt.position.set(sx * (L.hallW * 0.47), wallBaseY + L.hallH * 0.5, sz * (L.hallD * 0.47));
        animGroup.add(bt);
    }
    buttressGeo.dispose();

    const roofBaseY = wallBaseY + L.hallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('smelter_main_roof', makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeCap = makeMesh('smelter_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.24 * S, 0.34 * S, 0.04 * S, 2, 2.5)), matTrim);
    ridgeCap.position.set(0, roofBaseY + L.roofPitchH + 0.07 * S, 0);
    animGroup.add(ridgeCap);

    const gHalfD = L.hallD * 0.45;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.hallW * 0.45, gz, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const gb = makeMesh(`smelter_gable_${tag}`, gableGeo, matHull);
        gb.position.set(sgn * (L.hallW * 0.44), roofBaseY, 0);
        animGroup.add(gb);
    }
    gableGeo.dispose();

    // 3. Front Recessed Furnace Hearth, Molten Core & Slag Sluice (+Z)
    const hearthH = 1.48 * S, hearthW = 1.66 * S, hearthD = 0.34 * S;
    const hearthCenterY = wallBaseY + 0.88 * S;
    const frontWallZAtBot = L.hallD * 0.5;
    const hearthZ = frontWallZAtBot + hearthD * 0.5 - 0.06 * S;

    const hearthFrame = markNamedPart(makeMesh('furnace_hearth_frame', makeRecessedPanel(hearthW, hearthH, hearthD, 0.16 * S, 0.22 * S, 0.025 * S), matTrim));
    hearthFrame.position.set(0, hearthCenterY, hearthZ);
    animGroup.add(hearthFrame);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, hearthCenterY - 0.08 * S, hearthZ + 0.02 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-15, 15] }
    });
    const moltenCore = markNamedPart(makeMesh('furnace_molten_core', makeRoundedBox(hearthW - 0.34 * S, hearthH - 0.36 * S, 0.08 * S, 0.02 * S, 1, 2.5), matMolten, false));
    moltenCore.position.set(0, 0.08 * S, -0.01 * S);
    corePivot.add(moltenCore);

    for (let gi = 0; gi < 4; gi++) {
        const gx = (-0.48 + gi * 0.32) * S;
        makeStrutBetween(`hearth_grate_${gi + 1}`, [gx, hearthCenterY - hearthH * 0.44, hearthZ + hearthD * 0.34], [gx, hearthCenterY + hearthH * 0.44, hearthZ + hearthD * 0.34], 0.026 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
    }

    const hoodVisor = markNamedPart(makeMesh('furnace_hood_visor', bakeConvexEdgeHighlight(makeRoundedBox(hearthW + 0.34 * S, 0.46 * S, 0.56 * S, 0.05 * S, 2, 2.4)), matHull));
    hoodVisor.position.set(0, hearthCenterY + hearthH * 0.5 + 0.22 * S, frontWallZAtBot + 0.22 * S);
    animGroup.add(hoodVisor);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`hood_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * (hearthW * 0.48), hearthCenterY + hearthH * 0.28, frontWallZAtBot + 0.06 * S], [sgn * (hearthW * 0.48), hearthCenterY + hearthH * 0.5 + 0.08 * S, frontWallZAtBot + 0.44 * S], 0.042 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
    }

    mountSurfaceDecal('smelter_front_plaque', hoodVisor, plaqueMat, [1.08 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    const sluiceLen = 0.68 * S;
    const sluiceZ = frontWallZAtBot + 0.14 * S + sluiceLen * 0.5;
    const sluiceTrough = markNamedPart(makeMesh('slag_sluice_trough', makeRecessedPanel(0.92 * S, 0.26 * S, sluiceLen, 0.12 * S, 0.14 * S, 0.02 * S, { upAxis: '+y' }), matTrim));
    sluiceTrough.position.set(0, deckTopY + 0.11 * S, sluiceZ);
    animGroup.add(sluiceTrough);

    const moltenStream = makeMesh('molten_slag_stream', makeRoundedBox(0.64 * S, 0.07 * S, sluiceLen - 0.16 * S, 0.02 * S, 1, 2.5), matMolten, false);
    moltenStream.position.set(0, deckTopY + 0.14 * S, sluiceZ);
    animGroup.add(moltenStream);

    // 4. Hero Asymmetric Blast Smokestack (-X, -Z)
    const stackX = -(L.hallW * 0.5 + 0.36 * S);
    const stackZ = -L.hallD * 0.22;
    const boilerBase = markNamedPart(makeMesh('smelter_boiler_base', makeRoundedBox(1.12 * S, 1.55 * S, 1.18 * S, 0.08 * S, 2, 2.4, 0.92), matTrim));
    boilerBase.position.set(stackX, wallBaseY + 0.775 * S, stackZ);
    animGroup.add(boilerBase);

    const stackBaseY = wallBaseY + 1.46 * S;
    const stackGeo = makeLatheProfile([
        [0, 0], [L.rStack * 1.18, 0], [L.rStack * 1.18, 0.22 * S],
        [L.rStack * 1.02, 0.34 * S], [L.rStack * 0.94, 1.30 * S],
        [L.rStack * 1.08, 1.34 * S], [L.rStack * 1.08, 1.46 * S],
        [L.rStack * 0.90, 1.50 * S], [L.rStack * 0.80, 2.75 * S],
        [L.rStack * 0.96, 2.86 * S], [L.rStack * 0.96, 3.08 * S],
        [L.rStack * 0.72, 3.08 * S], [L.rStack * 0.64, 2.88 * S], [0, 2.88 * S]
    ], 16);
    const smokestack = markNamedPart(makeMesh('smelter_smokestack', stackGeo, matTrim));
    smokestack.position.set(stackX, stackBaseY, stackZ);
    animGroup.add(smokestack);

    const stackBand = makeMesh('smokestack_brass_band', makeLatheProfile([
        [0, 0], [L.rStack * 0.98, 0], [L.rStack * 0.98, 0.20 * S], [0, 0.20 * S]
    ], 16), matBrass);
    stackBand.position.set(stackX, stackBaseY + 2.05 * S, stackZ);
    animGroup.add(stackBand);

    const stackEmber = makeMesh('stack_ember_glow', makeLatheProfile([
        [0, 0], [L.rStack * 0.60, 0], [L.rStack * 0.60, 0.08 * S], [0, 0.08 * S]
    ], 12), matMolten, false);
    stackEmber.position.set(stackX, stackBaseY + 2.90 * S, stackZ);
    animGroup.add(stackEmber);

    makeStrutBetween('stack_guy_strut_f', [stackX + L.rStack * 0.78, stackBaseY + 2.15 * S, stackZ + 0.16 * S], [-L.hallW * 0.26, roofBaseY + L.roofPitchH * 0.85, stackZ + 0.22 * S], 0.045 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('stack_guy_strut_b', [stackX + L.rStack * 0.78, stackBaseY + 1.38 * S, stackZ - 0.18 * S], [-L.hallW * 0.36, roofBaseY + 0.18 * S, stackZ - 0.22 * S], 0.045 * S, matTrim, { parent: animGroup, embed: 0.04 * S });

    // 5. Rotary Exhaust Turbine on Roof (+X, +Z)
    const turbX = L.hallW * 0.24;
    const turbZ = 0.42 * S;
    const turbBaseY = roofBaseY + evalFlaredRoofY(turbX, turbZ, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') - 0.08 * S;
    const turbPedestal = makeMesh('turbine_pedestal', makeRoundedBox(L.rTurbine * 2.1, 0.46 * S, L.rTurbine * 2.1, 0.06 * S, 2, 2.5), matTrim);
    turbPedestal.position.set(turbX, turbBaseY + 0.18 * S, turbZ);
    animGroup.add(turbPedestal);

    const shroudGeo = makeLatheProfile([
        [0, 0], [L.rTurbine * 1.06, 0], [L.rTurbine * 1.06, 0.32 * S],
        [L.rTurbine * 0.90, 0.32 * S], [L.rTurbine * 0.90, 0.06 * S], [0, 0.06 * S]
    ], 16);
    const turbShroud = markNamedPart(makeMesh('turbine_shroud', shroudGeo, matHull));
    turbShroud.position.set(turbX, turbBaseY + 0.38 * S, turbZ);
    animGroup.add(turbShroud);

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [turbX, turbBaseY + 0.56 * S, turbZ], {
        role: 'rotor_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 36, spinAxis: 'y' }
    });
    const rotorHub = makeMesh('turbine_rotor_hub', makeLatheProfile([
        [0, -0.06 * S], [0.14 * S, -0.06 * S], [0.14 * S, 0.10 * S], [0.06 * S, 0.15 * S], [0, 0.15 * S]
    ], 12), matBrass);
    rotorPivot.add(rotorHub);

    const bladeGeo = makeRoundedBox(L.rTurbine * 0.78, 0.04 * S, 0.16 * S, 0.015 * S, 1, 2.4);
    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi * Math.PI) * 0.5;
        const bl = makeMesh(`turbine_blade_${bi + 1}`, bladeGeo, matTrim);
        bl.position.set(Math.cos(ang) * L.rTurbine * 0.42, 0.02 * S, Math.sin(ang) * L.rTurbine * 0.42);
        bl.rotation.set(0.32, -ang, 0);
        rotorPivot.add(bl);
    }
    bladeGeo.dispose();

    // 6. Back-3/4 Service Facade (-Z): Heat Exchanger, Pressure Drum & Control Booth
    const rearWallZ = -L.hallD * 0.5;
    const radiator = markNamedPart(makeMesh('rear_heat_exchanger', makeRecessedPanel(1.32 * S, 1.24 * S, 0.28 * S, 0.12 * S, 0.16 * S, 0.02 * S, { face: '-z' }), matTrim));
    radiator.position.set(-0.42 * S, wallBaseY + 1.12 * S, rearWallZ - 0.12 * S);
    animGroup.add(radiator);

    const finGeo = makeRoundedBox(1.04 * S, 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    for (let fi = 0; fi < 3; fi++) {
        const fin = makeMesh(`radiator_fin_${fi + 1}`, finGeo, matBrass);
        fin.position.set(-0.42 * S, wallBaseY + (0.82 + fi * 0.30) * S, rearWallZ - 0.18 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const boothX = L.hallW * 0.28;
    const boothZ = rearWallZ - 0.36 * S;
    const controlBooth = markNamedPart(makeMesh('rear_control_booth', makeRoundedBox(1.12 * S, 1.38 * S, 0.78 * S, 0.06 * S, 2, 2.4), matHull));
    controlBooth.position.set(boothX, wallBaseY + 0.69 * S, boothZ);
    animGroup.add(controlBooth);

    const boothWindowFrame = makeMesh('booth_window_frame', makeRecessedPanel(0.76 * S, 0.48 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S, { face: '-z' }), matTrim);
    boothWindowFrame.position.set(boothX, wallBaseY + 0.96 * S, boothZ - 0.38 * S);
    animGroup.add(boothWindowFrame);

    const boothGlass = makeMesh('booth_window_glass', makeRoundedBox(0.58 * S, 0.32 * S, 0.03 * S, 0.01 * S, 1, 2.6), matGlass, false);
    boothGlass.position.set(boothX, wallBaseY + 0.96 * S, boothZ - 0.40 * S);
    animGroup.add(boothGlass);

    const boothConsoleGlow = makeMesh('booth_console_glow', makeRoundedBox(0.50 * S, 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.5), matBeacon, false);
    boothConsoleGlow.position.set(boothX, wallBaseY + 0.90 * S, boothZ - 0.35 * S);
    animGroup.add(boothConsoleGlow);

    const pressureDrumGeo = makeLatheProfile([
        [0, -0.26 * S], [L.rDrum, -0.26 * S], [L.rDrum, 0.26 * S], [0, 0.26 * S]
    ], 16);
    const pressureDrum = markNamedPart(makeMesh('rear_pressure_drum', pressureDrumGeo, matBrass));
    pressureDrum.rotation.x = Math.PI * 0.5;
    pressureDrum.position.set(stackX + 0.10 * S, wallBaseY + 0.96 * S, stackZ - 0.58 * S);
    animGroup.add(pressureDrum);

    mountSurfaceDecal('pressure_gauge_dial', pressureDrum, gaugeMat, [L.rDrum * 1.65, L.rDrum * 1.65], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rearPipeGeo = makeTaperedTube([
        [-0.42 * S, wallBaseY + 1.56 * S, rearWallZ - 0.14 * S],
        [-0.42 * S, wallBaseY + 1.88 * S, rearWallZ - 0.36 * S],
        [stackX + 0.10 * S, wallBaseY + 1.88 * S, stackZ - 0.36 * S],
        [stackX + 0.10 * S, wallBaseY + 1.46 * S, stackZ - 0.18 * S]
    ], 0.075 * S, 16, 10);
    const rearPipe = makeMesh('rear_exhaust_pipe', rearPipeGeo, matBrass);
    animGroup.add(rearPipe);

    // 7. Structure Knob 1: Asymmetric Ore Intake Hopper & Conveyor Wing (+X)
    if (L.hasHopper) {
        const hopX = L.hallW * 0.5 + 0.58 * S;
        const hopZ = 0.12 * S;
        const hopY = wallBaseY + 1.24 * S;

        const hopperBin = markNamedPart(makeMesh('ore_hopper_bin', makeRoundedBox(0.92 * S, 0.72 * S, 1.12 * S, 0.06 * S, 2, 2.4, 1.28), matHull));
        hopperBin.position.set(hopX, hopY, hopZ);
        animGroup.add(hopperBin);

        const hopperRim = makeMesh('ore_hopper_rim', bakeConvexEdgeHighlight(makeRoundedBox(1.22 * S, 0.12 * S, 1.42 * S, 0.03 * S, 2, 2.5)), matTrim);
        hopperRim.position.set(hopX, hopY + 0.36 * S, hopZ);
        animGroup.add(hopperRim);

        for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
            makeStrutBetween(
                `hopper_leg_${tag}`,
                [hopX + sx * 0.38 * S, deckTopY - 0.02 * S, hopZ + sz * 0.46 * S],
                [hopX + sx * 0.30 * S, hopY - 0.28 * S, hopZ + sz * 0.38 * S],
                0.055 * S, matTrim, { parent: animGroup, embed: 0.03 * S }
            );
        }

        const chute = markNamedPart(makeMesh('ore_conveyor_chute', makeRoundedBox(0.86 * S, 0.32 * S, 0.68 * S, 0.04 * S, 2, 2.4), matTrim));
        chute.position.set(L.hallW * 0.5 + 0.16 * S, wallBaseY + 0.78 * S, hopZ);
        chute.rotation.z = 0.34;
        animGroup.add(chute);

        const orePositions = [
            [hopX - 0.14 * S, hopY + 0.38 * S, hopZ - 0.18 * S, 0.22 * S],
            [hopX + 0.16 * S, hopY + 0.40 * S, hopZ + 0.12 * S, 0.24 * S],
            [hopX - 0.06 * S, hopY + 0.44 * S, hopZ + 0.24 * S, 0.19 * S],
            [hopX + 0.18 * S, hopY + 0.36 * S, hopZ - 0.24 * S, 0.20 * S]
        ];
        for (let oi = 0; oi < orePositions.length; oi++) {
            const [ox, oy, oz, rad] = orePositions[oi];
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad, { wSeg: 6, hSeg: 5, amp: 0.22, seed: 31 + oi * 17 })));
            const rock = makeMesh(`ore_chunk_${oi + 1}`, rockGeo, matOre);
            rock.position.set(ox, oy, oz);
            rock.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
            animGroup.add(rock);
        }

        const slurryPipe = makeMesh('ore_slurry_pipe', makeTaperedTube([
            [hopX, hopY - 0.28 * S, hopZ - 0.44 * S],
            [hopX, wallBaseY + 0.46 * S, hopZ - 0.76 * S],
            [L.hallW * 0.44, wallBaseY + 0.46 * S, hopZ - 0.76 * S]
        ], 0.068 * S, 12, 10), matBrass);
        animGroup.add(slurryPipe);
    }

    // 8. Structure Knob 2: Overclocked Tier (Condenser Tanks, Aux Stack & Dual Beacons)
    if (L.isOverclocked) {
        const tankX = -(L.hallW * 0.5 + 0.52 * S);
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank, 0], [L.rTank, 1.38 * S],
            [L.rTank * 0.82, 1.56 * S], [L.rTank * 0.32, 1.66 * S], [0, 1.66 * S]
        ], 14);
        for (const [ti, tz] of [[1, 0.42 * S], [2, 1.24 * S]]) {
            const tank = markNamedPart(makeMesh(`condenser_tank_${ti}`, tankGeo, matHull));
            tank.position.set(tankX, deckTopY - 0.02 * S, tz);
            animGroup.add(tank);

            const collar = makeMesh(`condenser_collar_${ti}`, makeLatheProfile([
                [0, 0], [L.rTank * 1.08, 0], [L.rTank * 1.08, 0.14 * S], [0, 0.14 * S]
            ], 14), matBrass);
            collar.position.set(tankX, deckTopY + 0.72 * S, tz);
            animGroup.add(collar);
        }
        tankGeo.dispose();

        makeStrutBetween('condenser_bridge_pipe', [tankX, deckTopY + 1.48 * S, 0.42 * S], [tankX, deckTopY + 1.48 * S, 1.24 * S], 0.06 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('condenser_feed_pipe', [tankX + L.rTank * 0.5, deckTopY + 1.12 * S, 0.83 * S], [-L.hallW * 0.44, deckTopY + 1.12 * S, 0.83 * S], 0.068 * S, matTrim, { parent: animGroup, embed: 0.04 * S });

        const auxStackGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 1.45 * S], [0.28 * S, 1.54 * S], [0.28 * S, 1.68 * S], [0, 1.68 * S]
        ], 12);
        const auxStack = markNamedPart(makeMesh('aux_vent_stack', auxStackGeo, matTrim));
        auxStack.position.set(L.hallW * 0.24, roofBaseY + 0.58 * S, -0.68 * S);
        animGroup.add(auxStack);

        for (const [tag, sx] of [['l', 1], ['r', -1]]) {
            const bx = sx * (L.roofW * 0.40);
            const mastTopY = roofBaseY + L.roofPitchH + 0.62 * S;
            makeStrutBetween(`beacon_mast_${tag}`, [bx, roofBaseY + L.roofPitchH + 0.06 * S, 0], [bx, mastTopY, 0], 0.04 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
            const lens = makeMesh(`beacon_lens_${tag}`, makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matBeacon, false);
            lens.position.set(bx, mastTopY + 0.06 * S, 0);
            animGroup.add(lens);
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckTopY, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.roofPitchH + 0.20 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [stackX, stackBaseY + 3.12 * S, stackZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    addSocket('port_a', animGroup, [-L.hallW * 0.5 - 0.12 * S, wallBaseY + 0.90 * S, 0.83 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, mainHull, roofMesh], { name: 'col_smelter_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([boilerBase, smokestack], { name: 'col_smelter_stack', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
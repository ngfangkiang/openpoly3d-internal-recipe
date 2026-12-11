// Asset: mahjong_playing_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional parlor mahjong playing table with recessed baize playfield, 4 sliding chip drawers,
// turned brass-ferrule legs, central dice-roller console, and toggleable mahjong tile set.

export const meta = {
    id: 'mahjong_playing_table',
    name: 'Mahjong Playing Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['game_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['mahjong', 'table', 'furniture', 'interior', 'parlor', 'wood', 'boardgame', 'vinyl_chibi'],
    region: ['east_asia', 'southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rosewood_jade', options: ['rosewood_jade', 'teak_emerald', 'ebony_sapphire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableSpan: { type: 'number', group: 'proportion', default: 0.94, min: 0.86, max: 1.04, step: 0.06 },
        hasTileSet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rosewood Jade Parlor', values: { colorway: 'rosewood_jade', accentColor: '', tableSpan: 0.94, hasTileSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Teak Table', values: { colorway: 'teak_emerald', accentColor: '', tableSpan: 0.86, hasTileSet: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Sapphire Open', values: { colorway: 'ebony_sapphire', accentColor: '', tableSpan: 1.04, hasTileSet: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Match', values: { colorway: 'rosewood_jade', accentColor: '#FF9E2C', tableSpan: 0.94, hasTileSet: true, openAmount: 0.45, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Teak Surface', values: { colorway: 'teak_emerald', accentColor: '#00E5FF', tableSpan: 0.98, hasTileSet: false, openAmount: 0.35, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mahjong_stool_pair', 'teahouse_side_table', 'bamboo_floor_lantern', 'lacquer_tea_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rosewood_jade', 'teak_emerald', 'ebony_sapphire'], 'rosewood_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableSpan = clamp(options.tableSpan, 0.86, 1.04, 0.94);
    const hasTileSet = options.hasTileSet !== undefined ? Boolean(options.hasTileSet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableSpan, hasTileSet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rosewood_jade: {
            wood: '#6D3224', trim: '#4A1F16', felt: '#2B7A54', brass: '#D4A24C',
            tileIvory: '#F6EFE2', tileBack: '#2E8B57', chipAccent: '#C93B4B', glow: '#FF9E2C'
        },
        teak_emerald: {
            wood: '#9B6435', trim: '#6B4220', felt: '#2E7D4A', brass: '#D8AC56',
            tileIvory: '#F7F1E6', tileBack: '#D4882A', chipAccent: '#2F6FD6', glow: '#FFB84D'
        },
        ebony_sapphire: {
            wood: '#333944', trim: '#22262E', felt: '#275B8C', brass: '#C2CDD8',
            tileIvory: '#F4F6F9', tileBack: '#3478B8', chipAccent: '#C93B4B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rosewood_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = tableSpan * S;
    const railW = 0.088 * S;
    const topH = 0.070 * S;
    const wellDepth = 0.022 * S;
    const tableH = 0.76 * S;
    const playY = tableH - wellDepth + 0.008 * S;

    const L = strictLayout({
        S,
        tableW,
        tableH,
        topH,
        railW,
        wellDepth,
        innerW: tableW - railW * 2,
        playY,
        apronW: tableW - 0.14 * S,
        apronH: 0.115 * S,
        apronY: tableH - topH - 0.050 * S,
        legH: tableH - topH + 0.014 * S,
        legOffset: tableW * 0.5 - 0.095 * S,
        stretcherY: 0.19 * S,
        drawerW: 0.28 * S,
        drawerH: 0.076 * S,
        drawerD: 0.22 * S,
        drawerStroke: 0.17 * S,
        consoleW: 0.155 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_table_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matFelt = makeMat('mat_table_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIvory = makeMat('mat_tile_ivory', 'primary_surface', {
        color: pal.tileIvory, roughness: 0.36, metalness: 0.04
    });
    const matTileBack = makeMat('mat_tile_back', 'secondary_trim', {
        color: pal.tileBack, roughness: 0.32, metalness: 0.05
    });
    const matChipRed = makeMat('mat_chip_accent', 'cloth_accent', {
        color: pal.chipAccent, roughness: 0.34, metalness: 0.04
    });
    const matGlass = makeMat('mat_console_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_console_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matConsoleDecal = makeCanvasDecal('mat_mahjong_console_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(212,162,76,0.45)';
        ctx.lineWidth = w * 0.01;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F6EFE2';
        ctx.font = `bold ${Math.round(w * 0.13)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const winds = [
            ['東', cx, cy + r * 0.72],
            ['南', cx + r * 0.72, cy],
            ['西', cx, cy - r * 0.72],
            ['北', cx - r * 0.72, cy]
        ];
        for (const [glyph, wx, wy] of winds) {
            ctx.fillText(glyph, wx, wy, w * 0.20);
        }
        ctx.fillStyle = '#2B7A54';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.35, metalness: 0.08
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rosewood_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_trim) matByName.mat_table_trim.color.set(p.trim);
        if (matByName.mat_table_felt) matByName.mat_table_felt.color.set(p.felt);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_tile_back) matByName.mat_tile_back.color.set(p.tileBack);
        if (matByName.mat_chip_accent) matByName.mat_chip_accent.color.set(p.chipAccent);
        if (matByName.mat_console_glow) {
            matByName.mat_console_glow.color.set(g);
            setDayEmissive(matByName.mat_console_glow, g, 0.22);
            setNightEmissive(matByName.mat_console_glow, g, 1.50);
        }
    });

    // 1. Primary Recessed Tabletop Frame & Baize Playfield
    const topFrame = markNamedPart(makeMesh(
        'mahjong_tabletop_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.topH, L.tableW, L.railW, L.wellDepth, 0.012 * S, { upAxis: '+y' })),
        matWood
    ));
    topFrame.position.set(0, L.tableH - L.topH * 0.5, 0);
    animGroup.add(topFrame);

    const feltMat = markNamedPart(makeMesh(
        'mahjong_baize_felt',
        makeRoundedBox(L.innerW - 0.008 * S, 0.008 * S, L.innerW - 0.008 * S, 0.003 * S, 1, 2.5),
        matFelt
    ));
    feltMat.position.set(0, L.playY - 0.004 * S, 0);
    animGroup.add(feltMat);

    // 4 Corner Brass Brackets & Recessed Teacup Coaster Dishes
    const cornerOff = L.tableW * 0.5 - L.railW * 0.48;
    const coasterGeo = makeLatheProfile([
        [0, 0],
        [0.034 * S, 0],
        [0.036 * S, 0.006 * S],
        [0.030 * S, 0.006 * S],
        [0.028 * S, 0.002 * S],
        [0, 0.002 * S]
    ], 14);
    let slotIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * cornerOff;
            const cz = sz * cornerOff;
            const coaster = makeMesh(`table_corner_coaster_${tag}`, coasterGeo, matBrass);
            coaster.position.set(cx, L.tableH + 0.001 * S, cz);
            const capX = makeMesh(`table_corner_trim_x_${tag}`, makeRoundedBox(0.068 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
            capX.position.set(sx * (L.tableW * 0.5 - 0.038 * S), L.tableH - 0.008 * S, sz * (L.tableW * 0.5 - 0.004 * S));
            const capZ = makeMesh(`table_corner_trim_z_${tag}`, makeRoundedBox(0.014 * S, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.5), matBrass);
            capZ.position.set(sx * (L.tableW * 0.5 - 0.004 * S), L.tableH - 0.008 * S, sz * (L.tableW * 0.5 - 0.038 * S));
            animGroup.add(coaster, capX, capZ);
            addSocket(`slot_${slotIdx}`, animGroup, [cx, L.tableH + 0.003 * S, cz], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
            slotIdx += 1;
        }
    }
    coasterGeo.dispose();

    // 2. Center Electronic Dice-Roller Console & Wind Indicator
    const consoleBezel = markNamedPart(makeMesh(
        'mahjong_center_console',
        bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, 0.014 * S, L.consoleW, 0.028 * S, 2, 2.4)),
        matTrim
    ));
    consoleBezel.position.set(0, L.playY + 0.005 * S, 0);
    animGroup.add(consoleBezel);

    const rConsoleDisc = L.consoleW * 0.42;
    const consolePlateGeo = makeLatheProfile([
        [0, 0], [rConsoleDisc, 0], [rConsoleDisc, 0.005 * S], [0, 0.005 * S]
    ], 20);
    const consolePlate = makeMesh('mahjong_console_plate', consolePlateGeo, matTrim);
    consolePlate.position.set(0, L.playY + 0.012 * S, 0);
    animGroup.add(consolePlate);
    consolePlateGeo.dispose();

    mountSurfaceDecal('mahjong_console_wind_decal', consolePlate, matConsoleDecal, [rConsoleDisc * 1.82, rConsoleDisc * 1.82], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S
    });

    const rLedRing = rConsoleDisc * 0.96;
    const ledRingGeo = makeLatheProfile([
        [rLedRing - 0.006 * S, 0],
        [rLedRing + 0.005 * S, 0],
        [rLedRing + 0.005 * S, 0.005 * S],
        [rLedRing - 0.006 * S, 0.005 * S],
        [rLedRing - 0.006 * S, 0]
    ], 20);
    const ledRing = makeMesh('mahjong_console_led_ring', ledRingGeo, matGlow, false);
    ledRing.position.set(0, L.playY + 0.012 * S, 0);
    animGroup.add(ledRing);
    ledRingGeo.dispose();

    const rDome = 0.028 * S;
    const domeGeo = makeLatheProfile([
        [0, 0],
        [rDome, 0],
        [rDome * 0.96, 0.009 * S],
        [rDome * 0.72, 0.019 * S],
        [rDome * 0.34, 0.024 * S],
        [0, 0.025 * S]
    ], 16);
    const diceDome = makeMesh('mahjong_dice_dome', domeGeo, matGlass, false);
    diceDome.position.set(0, L.playY + 0.016 * S, 0);
    animGroup.add(diceDome);
    domeGeo.dispose();

    for (const [idx, dx, dz, rotY] of [[1, -0.010 * S, 0.006 * S, 0.35], [2, 0.010 * S, -0.007 * S, -0.45]]) {
        const die = makeMesh(`mahjong_center_die_${idx}`, makeRoundedBox(0.013 * S, 0.013 * S, 0.013 * S, 0.003 * S, 1, 2.4), matIvory);
        die.position.set(dx, L.playY + 0.023 * S, dz);
        die.rotation.y = rotY;
        const pip = makeMesh(`mahjong_center_die_pip_${idx}`, makeRoundedBox(0.004 * S, 0.002 * S, 0.004 * S, 0.001 * S, 1, 2.4), matChipRed, false);
        pip.position.set(dx, L.playY + 0.030 * S, dz);
        animGroup.add(die, pip);
    }

    // 3. Under-Table Apron Box (Detailed on All 4 Sides)
    const apronCore = markNamedPart(makeMesh(
        'mahjong_apron_body',
        makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.010 * S, 2, L.smooth),
        matWood
    ));
    apronCore.position.set(0, L.apronY, 0);
    animGroup.add(apronCore);

    const apronTrimBand = makeMesh(
        'mahjong_apron_lower_trim',
        makeRoundedBox(L.apronW + 0.016 * S, 0.016 * S, L.apronW + 0.016 * S, 0.005 * S, 1, 2.5),
        matTrim
    );
    apronTrimBand.position.set(0, L.apronY - L.apronH * 0.5 + 0.008 * S, 0);
    animGroup.add(apronTrimBand);

    // 4. Turned Hardwood Legs, Brass Ferrules, Knee Braces & Cross-Stretcher Hub
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.020 * S, 0],
        [0.024 * S, 0.055 * S],
        [0.022 * S, 0.16 * S],
        [0.032 * S, 0.24 * S],
        [0.026 * S, 0.44 * S],
        [0.036 * S, L.legH - 0.06 * S],
        [0.038 * S, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.0215 * S, 0],
        [0.0255 * S, 0.058 * S],
        [0.0235 * S, 0.062 * S],
        [0, 0.062 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.041 * S, 0],
        [0.043 * S, 0.022 * S],
        [0.039 * S, 0.030 * S],
        [0, 0.030 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legOffset;
            const lz = sz * L.legOffset;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            const collar = makeMesh(`table_leg_collar_${tag}`, collarGeo, matTrim);
            collar.position.set(lx, L.apronY - L.apronH * 0.5 - 0.012 * S, lz);
            animGroup.add(leg, ferrule, collar);

            // Diagonal X-stretcher from each leg into central hub (no crossing Z-fight)
            makeStrutBetween(
                `table_stretcher_${tag}`,
                [lx, L.stretcherY, lz],
                [sx * 0.055 * S, L.stretcherY, sz * 0.055 * S],
                0.015 * S, matTrim, { parent: animGroup, embed: 0.018 * S }
            );
            // Corner knee brace into apron underside
            makeStrutBetween(
                `table_knee_brace_${tag}`,
                [lx, L.apronY - L.apronH * 0.5 - 0.095 * S, lz],
                [sx * (L.legOffset - 0.085 * S), L.apronY - L.apronH * 0.5 + 0.012 * S, sz * (L.legOffset - 0.085 * S)],
                0.011 * S, matBrass, { parent: animGroup, embed: 0.014 * S }
            );
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    collarGeo.dispose();

    const rHub = 0.092 * S;
    const hubGeo = makeLatheProfile([
        [0, 0],
        [rHub, 0],
        [rHub * 1.04, 0.018 * S],
        [rHub * 0.94, 0.038 * S],
        [rHub * 0.55, 0.048 * S],
        [0, 0.050 * S]
    ], 16);
    const stretcherHub = markNamedPart(makeMesh('table_stretcher_hub', hubGeo, matWood));
    stretcherHub.position.set(0, L.stretcherY - 0.020 * S, 0);
    const hubCapGeo = makeLatheProfile([
        [0, 0], [rHub * 0.52, 0], [rHub * 0.48, 0.010 * S], [0, 0.012 * S]
    ], 14);
    const stretcherHubCap = makeMesh('table_stretcher_hub_cap', hubCapGeo, matBrass);
    stretcherHubCap.position.set(0, L.stretcherY + 0.028 * S, 0);
    animGroup.add(stretcherHub, stretcherHubCap);
    hubGeo.dispose();
    hubCapGeo.dispose();

    // 5. Four Player Prismatic-Slide Chip Drawers (North, South, East, West)
    const drawerSpecs = [
        { name: 'front', axis: 'z', dir: 1, rotY: 0, pos: [0, L.apronY, L.apronW * 0.5] },
        { name: 'back', axis: 'z', dir: -1, rotY: Math.PI, pos: [0, L.apronY, -L.apronW * 0.5] },
        { name: 'left', axis: 'x', dir: 1, rotY: Math.PI * 0.5, pos: [L.apronW * 0.5, L.apronY, 0] },
        { name: 'right', axis: 'x', dir: -1, rotY: -Math.PI * 0.5, pos: [-L.apronW * 0.5, L.apronY, 0] }
    ];
    const chipGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    let drawerFrontOff = null;

    for (const d of drawerSpecs) {
        const limitsMeters = d.axis === 'z'
            ? { z: d.dir > 0 ? [0, L.drawerStroke] : [-L.drawerStroke, 0] }
            : { x: d.dir > 0 ? [0, L.drawerStroke] : [-L.drawerStroke, 0] };
        const slideVec = d.axis === 'z'
            ? [0, 0, d.dir * openAmount * L.drawerStroke]
            : [d.dir * openAmount * L.drawerStroke, 0, 0];

        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${d.name}_pivot`, animGroup, d.pos, {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: [d.axis],
            limitsMeters, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${d.name}_offset`, { pos: slideVec, rot: [0, d.rotY, 0] });
        if (d.name === 'front') drawerFrontOff = dOff;

        const dBox = makeMesh(
            `drawer_${d.name}_box`,
            makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' }),
            matTrim
        );
        dBox.position.set(0, 0, -L.drawerD * 0.5);

        const dFace = makeMesh(
            `drawer_${d.name}_face`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.018 * S, 0.006 * S, 2, 2.4)),
            matWood
        );
        dFace.position.set(0, 0, 0.009 * S);

        const dPull = makeMesh(
            `drawer_${d.name}_pull`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        dPull.position.set(0, 0, 0.022 * S);

        const chipStackA = makeMesh(`drawer_${d.name}_chips_a`, chipGeo, matChipRed);
        chipStackA.position.set(-0.055 * S, -L.drawerH * 0.22, -L.drawerD * 0.44);
        const chipStackB = makeMesh(`drawer_${d.name}_chips_b`, chipGeo, matTileBack);
        chipStackB.position.set(0.010 * S, -L.drawerH * 0.22, -L.drawerD * 0.48);
        const chipStackC = makeMesh(`drawer_${d.name}_chips_c`, chipGeo, matIvory);
        chipStackC.position.set(0.062 * S, -L.drawerH * 0.22, -L.drawerD * 0.42);

        dOff.add(dBox, dFace, dPull, chipStackA, chipStackB, chipStackC);
    }
    chipGeo.dispose();

    // 6. Toggleable Mahjong Tile Walls, Player Racks & Center Discards (Structure Knob)
    if (hasTileSet) {
        const wallLen = L.innerW * 0.56;
        const wallDist = L.innerW * 0.30;
        const rackDist = L.innerW * 0.42;
        const tileW = 0.024 * S;
        const tileH = 0.032 * S;
        const tileT = 0.016 * S;

        const wallBaseGeo = makeRoundedBox(wallLen, tileT * 1.45, tileH, 0.003 * S, 1, 2.4);
        const wallCapGeo = makeRoundedBox(wallLen - 0.002 * S, tileT * 0.55, tileH - 0.002 * S, 0.002 * S, 1, 2.4);
        const rackGeo = makeRoundedBox(wallLen * 0.88, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.4);
        const handIvoryGeo = makeRoundedBox(wallLen * 0.78, tileH, tileT * 0.68, 0.003 * S, 1, 2.4);
        const handBackGeo = makeRoundedBox(wallLen * 0.78, tileH, tileT * 0.36, 0.002 * S, 1, 2.4);

        const sides = [
            { tag: 's', x: 0, z: 1, rotY: 0 },
            { tag: 'n', x: 0, z: -1, rotY: Math.PI },
            { tag: 'e', x: 1, z: 0, rotY: Math.PI * 0.5 },
            { tag: 'w', x: -1, z: 0, rotY: -Math.PI * 0.5 }
        ];

        for (const side of sides) {
            const wallGroup = K.makeGroup(`mahjong_wall_${side.tag}`);
            wallGroup.position.set(side.x * wallDist, L.playY, side.z * wallDist);
            wallGroup.rotation.y = side.rotY;

            const wBase = markNamedPart(makeMesh(`mahjong_wall_ivory_${side.tag}`, wallBaseGeo, matIvory));
            wBase.position.set(0, tileT * 0.725, 0);
            const wCap = makeMesh(`mahjong_wall_back_${side.tag}`, wallCapGeo, matTileBack);
            wCap.position.set(0, tileT * 1.68, 0);
            wallGroup.add(wBase, wCap);
            animGroup.add(wallGroup);

            const rackGroup = K.makeGroup(`mahjong_rack_${side.tag}`);
            rackGroup.position.set(side.x * rackDist, L.playY, side.z * rackDist);
            rackGroup.rotation.y = side.rotY;

            const rackMesh = makeMesh(`mahjong_rack_bar_${side.tag}`, rackGeo, matTrim);
            rackMesh.position.set(0, 0.006 * S, 0);
            const hIvory = makeMesh(`mahjong_hand_ivory_${side.tag}`, handIvoryGeo, matIvory);
            hIvory.position.set(0, 0.011 * S + tileH * 0.5, 0.003 * S);
            hIvory.rotation.x = -0.18;
            const hBack = makeMesh(`mahjong_hand_back_${side.tag}`, handBackGeo, matTileBack);
            hBack.position.set(0, 0.011 * S + tileH * 0.5, -tileT * 0.46);
            hBack.rotation.x = -0.18;
            rackGroup.add(rackMesh, hIvory, hBack);
            animGroup.add(rackGroup);
        }

        wallBaseGeo.dispose();
        wallCapGeo.dispose();
        rackGeo.dispose();
        handIvoryGeo.dispose();
        handBackGeo.dispose();

        // Scattered mid-game discard tiles around the center console
        const discardIvoryGeo = makeRoundedBox(tileW, tileT * 0.72, tileH, 0.003 * S, 1, 2.4);
        const discardBackGeo = makeRoundedBox(tileW - 0.001 * S, tileT * 0.30, tileH - 0.001 * S, 0.002 * S, 1, 2.4);
        const discardCoords = [
            [-0.125, 0.095, 0.08], [-0.095, 0.112, -0.05], [-0.062, 0.105, 0.12],
            [0.118, 0.088, -0.14], [0.102, -0.108, 1.48], [0.132, -0.072, 1.62],
            [-0.112, -0.098, 3.06], [-0.078, -0.116, 3.22], [-0.128, -0.022, -1.52],
            [0.124, 0.012, 1.54]
        ];
        for (let i = 0; i < discardCoords.length; i++) {
            const [dx, dz, baseYaw] = discardCoords[i];
            const jitter = (rand() - 0.5) * 0.12;
            const dTile = makeMesh(`mahjong_discard_tile_${i + 1}`, discardIvoryGeo, matIvory);
            dTile.position.set(dx * S, L.playY + tileT * 0.62, dz * S);
            dTile.rotation.y = baseYaw + jitter;
            const dUnder = makeMesh(`mahjong_discard_back_${i + 1}`, discardBackGeo, matTileBack);
            dUnder.position.set(dx * S, L.playY + tileT * 0.15, dz * S);
            dUnder.rotation.y = baseYaw + jitter;
            animGroup.add(dTile, dUnder);
        }
        discardIvoryGeo.dispose();
        discardBackGeo.dispose();
    }

    // 7. Standard Sockets & Physics Collider
    addSocket('tabletop_center', animGroup, [0, L.playY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerFrontOff) {
        addSocket('interior_socket', drawerFrontOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addAutoCollider(animGroup, { name: 'col_mahjong_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
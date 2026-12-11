// Asset: mahjong_game_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional & modern stylized square mahjong game table with recessed baize playing well, 4 sliding chip drawers, center wind compass dice dome, and full tile setup.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mahjong_game_table',
    name: 'Mahjong Game Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['game_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['mahjong', 'table', 'game', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: ['east_asia', 'southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rosewood_jade', options: ['rosewood_jade', 'walnut_emerald', 'modern_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableWidth: { type: 'number', group: 'proportion', default: 0.94, min: 0.86, max: 1.04, step: 0.04 },
        hasTileSetup: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Rosewood Parlor Table', values: { colorway: 'rosewood_jade', accentColor: '', tableWidth: 0.94, hasTileSetup: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Walnut Table', values: { colorway: 'walnut_emerald', accentColor: '', tableWidth: 0.86, hasTileSetup: false, openAmount: 0.0, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Ebony Tournament', values: { colorway: 'modern_ebony', accentColor: '', tableWidth: 1.04, hasTileSetup: true, openAmount: 0.8, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Late Night Match', values: { colorway: 'rosewood_jade', accentColor: '#FF9E2C', tableWidth: 0.96, hasTileSetup: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clear Tabletop Drawers', values: { colorway: 'modern_ebony', accentColor: '#00E5FF', tableWidth: 0.98, hasTileSetup: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mahjong_parlor_chair', 'chinese_tea_service_cart', 'lacquer_tile_storage_case', 'brass_parlor_pendant_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rosewood_jade', 'walnut_emerald', 'modern_ebony'], 'rosewood_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableWidth = clamp(options.tableWidth, 0.86, 1.04, 0.94);
    const hasTileSetup = options.hasTileSetup !== undefined ? Boolean(options.hasTileSetup) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, tableWidth, hasTileSetup, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rosewood_jade: {
            wood: '#6E3224', woodDark: '#4D2016', felt: '#1E6E4A',
            brass: '#D4A24C', frame: '#332420', ivory: '#F5EFE2',
            tileBack: '#267854', ceramic: '#E8DFCF', tea: '#9E5822', glow: '#FF9E2C'
        },
        walnut_emerald: {
            wood: '#7A4F2B', woodDark: '#54341B', felt: '#225E4C',
            brass: '#C9A255', frame: '#2E323A', ivory: '#F7F2E6',
            tileBack: '#2B5E8E', ceramic: '#DCE8E2', tea: '#8C4E1F', glow: '#FFAE42'
        },
        modern_ebony: {
            wood: '#2F353F', woodDark: '#1F232B', felt: '#1D525E',
            brass: '#B8C4D0', frame: '#1C2026', ivory: '#F2F4F8',
            tileBack: '#C93B4B', ceramic: '#EAEFF5', tea: '#7E421B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rosewood_jade;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const L = strictLayout({
        S,
        tableW: tableWidth * S,
        tableH: 0.76 * S,
        rimH: 0.072 * S,
        rimBorder: 0.084 * S,
        wellDepth: 0.022 * S,
        wellInnerW: (tableWidth - 0.168) * S,
        matThick: 0.010 * S,
        apronH: 0.118 * S,
        apronInset: 0.068 * S,
        legH: 0.696 * S,
        legInset: 0.092 * S,
        stretcherY: 0.165 * S,
        drawerW: 0.34 * S,
        drawerH: 0.078 * S,
        drawerD: 0.24 * S,
        drawerStroke: 0.17 * S,
        rCompass: 0.082 * S,
        rDome: 0.044 * S,
        rCoaster: 0.036 * S,
        rCup: 0.026 * S,
        rChip: 0.015 * S,
        tileW: 0.028 * S,
        tileH: 0.038 * S,
        tileD: 0.020 * S,
        hasTileSetup
    });

    const playSurfaceY = L.tableH - L.wellDepth + L.matThick;
    const apronY = L.tableH - L.rimH - L.apronH * 0.5 + 0.008 * S;
    const apronSpan = L.tableW - L.apronInset * 2;
    const legPos = L.tableW * 0.5 - L.legInset;

    const matWood = makeMat('mat_mj_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02 });
    const matWoodDark = makeMat('mat_mj_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matFelt = makeMat('mat_mj_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_mj_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrame = makeMat('mat_mj_frame', 'metal_hardware', { color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82 });
    const matIvory = makeMat('mat_mj_ivory', 'primary_surface', { color: pal.ivory, roughness: 0.32, metalness: 0.02 });
    const matTileBack = makeMat('mat_mj_tile_back', 'secondary_trim', { color: pal.tileBack, roughness: 0.36, metalness: 0.04 });
    const matCeramic = makeMat('mat_mj_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.20, metalness: 0.04 });
    const matTea = makeMat('mat_mj_tea', 'organic_skin', { color: pal.tea, roughness: 0.14, metalness: 0.02 });
    const matChipRed = makeMat('mat_mj_chip_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.34, metalness: 0.05 });
    const matChipGold = makeMat('mat_mj_chip_gold', 'metal_hardware', { color: '#E0B24F', roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86 });
    const matGlass = makeMat('mat_mj_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_mj_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const compassDecalMat = makeCanvasDecal('mat_mj_compass_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.48;
        ctx.fillStyle = '#1D2229';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(212,162,76,0.45)';
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.58, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5E7C4';
        ctx.font = `bold ${Math.round(w * 0.13)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E', cx, cy + rOuter * 0.74, w * 0.18);
        ctx.fillText('W', cx, cy - rOuter * 0.74, w * 0.18);
        ctx.fillText('S', cx + rOuter * 0.74, cy, w * 0.18);
        ctx.fillText('N', cx - rOuter * 0.74, cy, w * 0.18);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rosewood_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mj_wood) matByName.mat_mj_wood.color.set(p.wood);
        if (matByName.mat_mj_wood_dark) matByName.mat_mj_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mj_felt) matByName.mat_mj_felt.color.set(p.felt);
        if (matByName.mat_mj_brass) matByName.mat_mj_brass.color.set(p.brass);
        if (matByName.mat_mj_frame) matByName.mat_mj_frame.color.set(p.frame);
        if (matByName.mat_mj_ivory) matByName.mat_mj_ivory.color.set(p.ivory);
        if (matByName.mat_mj_tile_back) matByName.mat_mj_tile_back.color.set(p.tileBack);
        if (matByName.mat_mj_ceramic) matByName.mat_mj_ceramic.color.set(p.ceramic);
        if (matByName.mat_mj_glow) {
            matByName.mat_mj_glow.color.set(g);
            setDayEmissive(matByName.mat_mj_glow, g, 0.22);
            setNightEmissive(matByName.mat_mj_glow, g, 1.45);
        }
    });

    // 1. Primary Tabletop Rim with True Recessed Playing Well
    const topFrame = markNamedPart(makeMesh(
        'table_top_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.rimH, L.tableW, L.rimBorder, L.wellDepth, 0.012 * S, { upAxis: '+y' })),
        matWood
    ));
    topFrame.position.set(0, L.tableH - L.rimH * 0.5, 0);
    animGroup.add(topFrame);

    const baizeMat = markNamedPart(makeMesh(
        'table_baize_mat',
        makeRoundedBox(L.wellInnerW - 0.008 * S, L.matThick, L.wellInnerW - 0.008 * S, 0.004 * S, 1, 2.5),
        matFelt
    ));
    baizeMat.position.set(0, L.tableH - L.wellDepth + L.matThick * 0.5, 0);
    animGroup.add(baizeMat);

    // 2. Corner Brass Brackets & Recessed Corner Coaster Wells
    const coasterGeo = makeLatheProfile([
        [0, 0], [L.rCoaster, 0], [L.rCoaster * 1.06, 0.006 * S],
        [L.rCoaster * 0.96, 0.009 * S], [L.rCoaster * 0.84, 0.003 * S], [0, 0.003 * S]
    ], 14);
    const cornerOffset = L.tableW * 0.5 - L.rimBorder * 0.50;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const coaster = makeMesh(`corner_coaster_${tag}`, coasterGeo, matBrass);
            coaster.position.set(sx * cornerOffset, L.tableH - 0.001 * S, sz * cornerOffset);
            animGroup.add(coaster);

            const capX = makeMesh(`corner_trim_x_${tag}`, makeRoundedBox(0.064 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
            capX.position.set(sx * (L.tableW * 0.5 - 0.036 * S), L.tableH - L.rimH * 0.5, sz * (L.tableW * 0.5 + 0.002 * S));
            const capZ = makeMesh(`corner_trim_z_${tag}`, makeRoundedBox(0.010 * S, 0.018 * S, 0.064 * S, 0.003 * S, 1, 2.5), matBrass);
            capZ.position.set(sx * (L.tableW * 0.5 + 0.002 * S), L.tableH - L.rimH * 0.5, sz * (L.tableW * 0.5 - 0.036 * S));
            animGroup.add(capX, capZ);
        }
    }
    coasterGeo.dispose();

    // 3. Structural Under-Apron & Recessed Drawer Housings
    const apronCore = markNamedPart(makeMesh(
        'table_apron_core',
        makeRoundedBox(apronSpan, L.apronH, apronSpan, 0.012 * S, 2, smooth),
        matWoodDark
    ));
    apronCore.position.set(0, apronY, 0);
    animGroup.add(apronCore);

    // Subtle under-rim ambient LED accent bars (4 sides, recessed under overhang)
    const ledLen = L.tableW * 0.42;
    const ledPositions = [
        [0, L.tableH - L.rimH - 0.005 * S, apronSpan * 0.5 + 0.008 * S, 0],
        [0, L.tableH - L.rimH - 0.005 * S, -(apronSpan * 0.5 + 0.008 * S), 0],
        [apronSpan * 0.5 + 0.008 * S, L.tableH - L.rimH - 0.005 * S, 0, Math.PI * 0.5],
        [-(apronSpan * 0.5 + 0.008 * S), L.tableH - L.rimH - 0.005 * S, 0, Math.PI * 0.5]
    ];
    for (const [idx, [lx, ly, lz, ry]] of ledPositions.entries()) {
        const strip = makeMesh(`under_rim_glow_${idx}`, makeRoundedBox(ledLen, 0.007 * S, 0.007 * S, 0.002 * S, 1, 2.4), matGlow, false);
        strip.position.set(lx, ly, lz);
        strip.rotation.y = ry;
        animGroup.add(strip);
    }

    // 4. Turned Legs, Brass Ferrules & Cross-Stretcher Base
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.020 * S, 0],
        [0.022 * S, 0.055 * S],
        [0.019 * S, 0.072 * S],
        [0.027 * S, 0.24 * S],
        [0.032 * S, 0.52 * S],
        [0.036 * S, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.024 * S, 0.058 * S],
        [0.021 * S, 0.064 * S],
        [0, 0.064 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.033 * S, 0],
        [0.036 * S, 0.016 * S],
        [0.033 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legPos;
            const lz = sz * legPos;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            const collar = makeMesh(`table_leg_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(lx, apronY - L.apronH * 0.5 - 0.028 * S, lz);
            animGroup.add(leg, ferrule, collar);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    collarGeo.dispose();

    // Diagonal X-stretchers meeting at central turned hub for leg-frame continuity
    makeStrutBetween('stretcher_diag_a', [-legPos, L.stretcherY, -legPos], [legPos, L.stretcherY, legPos], 0.015 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('stretcher_diag_b', [-legPos, L.stretcherY, legPos], [legPos, L.stretcherY, -legPos], 0.015 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S });
    const hubGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.062 * S, 0.018 * S], [0.048 * S, 0.040 * S], [0, 0.044 * S]
    ], 14);
    const stretcherHub = markNamedPart(makeMesh('stretcher_center_hub', hubGeo, matBrass));
    stretcherHub.position.set(0, L.stretcherY - 0.020 * S, 0);
    animGroup.add(stretcherHub);
    hubGeo.dispose();

    // 5. Four Articulated Sliding Chip Drawers (1 per player side, prismatic_slide)
    const drawerDefs = [
        { tag: 'front', pos: [0, apronY - 0.006 * S, apronSpan * 0.5], rotY: 0, axis: 'z', dir: 1 },
        { tag: 'back', pos: [0, apronY - 0.006 * S, -apronSpan * 0.5], rotY: Math.PI, axis: 'z', dir: -1 },
        { tag: 'left', pos: [apronSpan * 0.5, apronY - 0.006 * S, 0], rotY: Math.PI * 0.5, axis: 'x', dir: 1 },
        { tag: 'right', pos: [-apronSpan * 0.5, apronY - 0.006 * S, 0], rotY: -Math.PI * 0.5, axis: 'x', dir: -1 }
    ];
    const chipGeo = makeLatheProfile([
        [0, 0], [L.rChip, 0], [L.rChip, 0.022 * S], [0, 0.022 * S]
    ], 10);

    let drawerFrontOff = null;
    for (const d of drawerDefs) {
        const limitsMeters = d.axis === 'z'
            ? { z: d.dir > 0 ? [0, L.drawerStroke] : [-L.drawerStroke, 0] }
            : { x: d.dir > 0 ? [0, L.drawerStroke] : [-L.drawerStroke, 0] };
        const pivot = markNamedPart(mountPivotAtLocal(`drawer_${d.tag}_pivot`, animGroup, d.pos, {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: [d.axis],
            limitsMeters, defaultOpenRatio: openAmount
        }));
        const slideVec = d.axis === 'z'
            ? [0, 0, d.dir * openAmount * L.drawerStroke]
            : [d.dir * openAmount * L.drawerStroke, 0, 0];
        const dOff = makeOffsetGroup(pivot, `drawer_${d.tag}_offset`, { pos: slideVec, rot: [0, d.rotY, 0] });
        if (d.tag === 'front') drawerFrontOff = dOff;

        const dBox = makeMesh(
            `drawer_box_${d.tag}`,
            makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.76, 0.004 * S, { upAxis: '+y' }),
            matWoodDark
        );
        dBox.position.set(0, 0, -L.drawerD * 0.5);

        const dFront = makeMesh(
            `drawer_front_${d.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.020 * S, 0.006 * S, 2, 2.5)),
            matWood
        );
        dFront.position.set(0, 0, 0.006 * S);

        const dPull = makeMesh(
            `drawer_pull_${d.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.6)),
            matBrass
        );
        dPull.position.set(0, 0, 0.022 * S);

        // Interior scoring chip stacks visible when drawer slides open
        const chipBaseY = -L.drawerH * 0.5 + L.drawerH * 0.24;
        const chip1 = makeMesh(`drawer_chips_a_${d.tag}`, chipGeo, matChipRed);
        chip1.position.set(-0.07 * S, chipBaseY, -L.drawerD * 0.42);
        const chip2 = makeMesh(`drawer_chips_b_${d.tag}`, chipGeo, matChipGold);
        chip2.position.set(-0.02 * S, chipBaseY, -L.drawerD * 0.48);
        const chip3 = makeMesh(`drawer_chips_c_${d.tag}`, chipGeo, matIvory);
        chip3.position.set(0.05 * S, chipBaseY, -L.drawerD * 0.44);

        dOff.add(dBox, dFront, dPull, chip1, chip2, chip3);
    }
    chipGeo.dispose();

    // 6. Center Automatic Dice-Roller Bezel, Wind Compass & Glass Dome
    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rCompass, 0], [L.rCompass * 0.98, 0.010 * S],
        [L.rCompass * 0.88, 0.014 * S], [0, 0.014 * S]
    ], 18);
    const centerBezel = markNamedPart(makeMesh('center_compass_bezel', bezelGeo, matBrass));
    centerBezel.position.set(0, playSurfaceY - 0.002 * S, 0);
    animGroup.add(centerBezel);
    bezelGeo.dispose();

    mountSurfaceDecal('center_compass_dial', centerBezel, compassDecalMat, [L.rCompass * 1.62, L.rCompass * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S
    });

    const glowRingGeo = makeLatheProfile([
        [L.rDome * 1.02, 0], [L.rDome * 1.18, 0], [L.rDome * 1.18, 0.005 * S], [L.rDome * 1.02, 0.005 * S]
    ], 18);
    const centerGlowRing = makeMesh('center_led_ring', glowRingGeo, matGlow, false);
    centerGlowRing.position.set(0, playSurfaceY + 0.012 * S, 0);
    animGroup.add(centerGlowRing);
    glowRingGeo.dispose();

    const domeGeo = makeLatheProfile([
        [L.rDome, 0], [L.rDome * 0.95, 0.012 * S], [L.rDome * 0.72, 0.024 * S],
        [L.rDome * 0.36, 0.030 * S], [0, 0.032 * S]
    ], 16);
    const diceDome = markNamedPart(makeMesh('center_dice_dome', domeGeo, matGlass, false));
    diceDome.position.set(0, playSurfaceY + 0.012 * S, 0);
    animGroup.add(diceDome);
    domeGeo.dispose();

    const dieGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.003 * S, 1, 2.5);
    const die1 = makeMesh('center_die_1', dieGeo, matIvory);
    die1.position.set(-0.014 * S, playSurfaceY + 0.020 * S, 0.006 * S);
    die1.rotation.y = 0.42;
    const die2 = makeMesh('center_die_2', dieGeo, matIvory);
    die2.position.set(0.014 * S, playSurfaceY + 0.020 * S, -0.008 * S);
    die2.rotation.y = -0.75;
    animGroup.add(die1, die2);
    dieGeo.dispose();

    // 7. Cozy Asymmetric Storytelling Prop: Glazed Ceramic Teacup on Front-Right Coaster
    const cupX = -cornerOffset;
    const cupZ = cornerOffset;
    const cupGeo = makeLatheProfile([
        [0, 0], [L.rCup * 0.72, 0], [L.rCup, 0.032 * S], [L.rCup * 1.04, 0.056 * S],
        [L.rCup * 0.88, 0.056 * S], [L.rCup * 0.82, 0.040 * S], [0, 0.040 * S]
    ], 14);
    const teacup = markNamedPart(makeMesh('parlor_teacup', cupGeo, matCeramic));
    teacup.position.set(cupX, L.tableH + 0.002 * S, cupZ);
    const teaLiquidGeo = makeLatheProfile([[0, 0], [L.rCup * 0.84, 0], [L.rCup * 0.84, 0.004 * S], [0, 0.004 * S]], 12);
    const teaLiquid = makeMesh('parlor_tea_liquid', teaLiquidGeo, matTea, false);
    teaLiquid.position.set(cupX, L.tableH + 0.042 * S, cupZ);
    animGroup.add(teacup, teaLiquid);
    cupGeo.dispose();
    teaLiquidGeo.dispose();

    // 8. Optional Mahjong Tile Setup (4 Player Racks, 4 Stacked Walls, Standing Hands & Center Discards)
    if (hasTileSetup) {
        const rackLen = L.wellInnerW * 0.56;
        const wallLen = L.wellInnerW * 0.50;
        const rackDist = L.wellInnerW * 0.42;
        const wallDist = L.wellInnerW * 0.27;
        const rackGeo = makeRoundedBox(rackLen, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.5);
        const wallBackGeo = makeRoundedBox(wallLen, 0.018 * S, 0.034 * S, 0.004 * S, 1, 2.5);
        const wallFaceGeo = makeRoundedBox(wallLen - 0.004 * S, 0.014 * S, 0.032 * S, 0.003 * S, 1, 2.5);
        const tileFaceGeo = makeRoundedBox(L.tileW, L.tileH, L.tileD * 0.62, 0.003 * S, 1, 2.5);
        const tileBackGeo = makeRoundedBox(L.tileW, L.tileH, L.tileD * 0.42, 0.003 * S, 1, 2.5);

        const sides = [
            { tag: 's', ang: 0 },
            { tag: 'e', ang: Math.PI * 0.5 },
            { tag: 'n', ang: Math.PI },
            { tag: 'w', ang: -Math.PI * 0.5 }
        ];

        for (const s of sides) {
            const sideGrp = new THREE.Group();
            sideGrp.name = `mahjong_side_${s.tag}`;
            sideGrp.rotation.y = s.ang;
            animGroup.add(sideGrp);

            // Player wooden tile rack
            const rack = makeMesh(`tile_rack_${s.tag}`, rackGeo, matWood);
            rack.position.set(0, playSurfaceY + 0.008 * S, rackDist);
            sideGrp.add(rack);

            // Two-tier stacked tile wall (jade top cap + ivory body)
            const wallBot = makeMesh(`tile_wall_bot_${s.tag}`, wallFaceGeo, matIvory);
            wallBot.position.set(0, playSurfaceY + 0.007 * S, wallDist);
            wallBot.rotation.y = 0.05;
            const wallTop = makeMesh(`tile_wall_top_${s.tag}`, wallBackGeo, matTileBack);
            wallTop.position.set(0, playSurfaceY + 0.023 * S, wallDist);
            wallTop.rotation.y = 0.05;
            sideGrp.add(wallBot, wallTop);

            // Standing player hand tiles along rack
            const tileCount = s.tag === 's' ? 7 : 5;
            const pitchX = L.tileW + 0.004 * S;
            for (let i = 0; i < tileCount; i++) {
                const tx = (i - (tileCount - 1) * 0.5) * pitchX;
                const extraGap = (s.tag === 's' && i === tileCount - 1) ? 0.018 * S : 0;
                const tFace = makeMesh(`hand_tile_f_${s.tag}_${i}`, tileFaceGeo, matIvory);
                tFace.position.set(tx + extraGap, playSurfaceY + 0.015 * S + L.tileH * 0.5, rackDist + 0.003 * S);
                tFace.rotation.x = -0.14;
                const tBack = makeMesh(`hand_tile_b_${s.tag}_${i}`, tileBackGeo, matTileBack);
                tBack.position.set(tx + extraGap, playSurfaceY + 0.015 * S + L.tileH * 0.5, rackDist - L.tileD * 0.48);
                tBack.rotation.x = -0.14;
                sideGrp.add(tFace, tBack);
            }
        }

        // Scattered flat discard tiles around the center compass
        const discardCoords = [
            [-0.12 * S, 0.10 * S], [-0.08 * S, 0.11 * S], [0.11 * S, 0.09 * S],
            [0.12 * S, -0.09 * S], [-0.11 * S, -0.10 * S], [0.03 * S, -0.13 * S]
        ];
        for (const [idx, [dx, dz]] of discardCoords.entries()) {
            const yaw = (rand() - 0.5) * 0.36;
            const dBack = makeMesh(`discard_tile_b_${idx}`, tileBackGeo, matTileBack);
            dBack.rotation.set(Math.PI * 0.5, 0, yaw);
            dBack.position.set(dx, playSurfaceY + L.tileD * 0.21, dz);
            const dFace = makeMesh(`discard_tile_f_${idx}`, tileFaceGeo, matIvory);
            dFace.rotation.set(Math.PI * 0.5, 0, yaw);
            dFace.position.set(dx, playSurfaceY + L.tileD * 0.68, dz);
            animGroup.add(dBack, dFace);
        }

        rackGeo.dispose();
        wallBackGeo.dispose();
        wallFaceGeo.dispose();
        tileFaceGeo.dispose();
        tileBackGeo.dispose();
    }

    // 9. Standard Sockets & Physics Collider
    addSocket('tabletop_center', animGroup, [0, playSurfaceY + 0.044 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [cornerOffset, L.tableH + 0.004 * S, cornerOffset], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerFrontOff) {
        addSocket('interior_socket', drawerFrontOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addAutoCollider(animGroup, { name: 'col_mahjong_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
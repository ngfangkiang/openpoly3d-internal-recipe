// Asset: mahjong_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy Artisan Wood Square Mahjong Table with Recessed Baize Well, 4 Prismatic Chip Drawers & Optional Tile Set
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)

export const meta = {
    id: 'mahjong_table',
    name: 'Mahjong Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tabletop_game', 'openable_drawer', 'surface_placement'],
    sceneTags: ['mahjong', 'table', 'furniture', 'interior', 'wood', 'boardgame', 'east_asian', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rosewood_jade', options: ['rosewood_jade', 'walnut_emerald', 'lacquer_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableSpan: { type: 'number', group: 'proportion', default: 0.92, min: 0.82, max: 1.04, step: 0.04 },
        hasTileSet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rosewood Jade Parlor', values: { colorway: 'rosewood_jade', accentColor: '', tableSpan: 0.92, hasTileSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Table', values: { colorway: 'walnut_emerald', accentColor: '', tableSpan: 0.82, hasTileSet: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Crimson Match', values: { colorway: 'lacquer_crimson', accentColor: '', tableSpan: 1.04, hasTileSet: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Tea House', values: { colorway: 'rosewood_jade', accentColor: '#FF9E2C', tableSpan: 0.96, hasTileSet: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Walnut Study Table', values: { colorway: 'walnut_emerald', accentColor: '#00E5FF', tableSpan: 0.92, hasTileSet: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chinese_parlor_chair', 'gongfu_tea_tray', 'silk_parlor_lantern', 'carved_folding_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rosewood_jade', 'walnut_emerald', 'lacquer_crimson'], 'rosewood_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableSpan = clamp(options.tableSpan, 0.82, 1.04, 0.92);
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
            wood: '#6A3228', woodDark: '#471F19', felt: '#2E6F56',
            brass: '#D4A24C', ivory: '#F5EFE0', tileBack: '#3A8F6B',
            chipA: '#C93B4B', chipB: '#2F6FD6', glow: '#FF9E2C'
        },
        walnut_emerald: {
            wood: '#7E5432', woodDark: '#54361E', felt: '#255F4A',
            brass: '#C9A86A', ivory: '#F7F1E3', tileBack: '#2E7D5C',
            chipA: '#D97B29', chipB: '#3B8C5A', glow: '#FFE082'
        },
        lacquer_crimson: {
            wood: '#7D2228', woodDark: '#3A181C', felt: '#1F5652',
            brass: '#E0B45A', ivory: '#FFF6E5', tileBack: '#2A7A70',
            chipA: '#E0A82E', chipB: '#3C5FA8', glow: '#FF7043'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rosewood_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: tableSpan * S,
        tableH: 0.76 * S,
        topH: 0.068 * S,
        rimW: 0.072 * S,
        wellDepth: 0.026 * S,
        feltH: 0.012 * S,
        apronH: 0.128 * S,
        legH: 0.698 * S,
        legInset: 0.078 * S,
        stretcherY: 0.21 * S,
        drawerW: Math.min(0.32, tableSpan * 0.36) * S,
        drawerH: 0.088 * S,
        drawerD: 0.24 * S,
        drawerStroke: 0.16 * S,
        rChip: 0.018 * S,
        rWind: 0.028 * S,
        tileW: 0.022 * S,
        tileH: 0.016 * S,
        tileD: 0.030 * S
    });

    const innerSpan = L.tableW - L.rimW * 2;
    const wellFloorY = L.tableH - L.wellDepth;
    const feltTopY = wellFloorY + L.feltH;
    const apronCenterY = L.tableH - L.topH - L.apronH * 0.5 + 0.008 * S;
    const smooth = roleProfile.smoothness || 2.45;

    const matWood = makeMat('mat_mahjong_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_mahjong_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matFelt = makeMat('mat_mahjong_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_mahjong_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIvory = makeMat('mat_mahjong_ivory', 'primary_surface', {
        color: pal.ivory, roughness: 0.36, metalness: 0.04
    });
    const matTileBack = makeMat('mat_mahjong_tile_back', 'secondary_trim', {
        color: pal.tileBack, roughness: 0.30, metalness: 0.06
    });
    const matChipA = makeMat('mat_mahjong_chip_a', 'secondary_trim', {
        color: pal.chipA, roughness: 0.38, metalness: 0.05
    });
    const matChipB = makeMat('mat_mahjong_chip_b', 'secondary_trim', {
        color: pal.chipB, roughness: 0.38, metalness: 0.05
    });
    const matGlow = makeMat('mat_mahjong_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const feltDecalMat = makeCanvasDecal('dec_mahjong_felt_compass', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44, rInner = w * 0.33;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E5C67A';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 3.5;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = 'rgba(229, 198, 122, 0.55)';
        ctx.lineWidth = 3;
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (rInner * 0.65), cy + Math.sin(a) * (rInner * 0.65));
            ctx.lineTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
            ctx.stroke();
        }

        ctx.fillStyle = '#F2D994';
        ctx.font = 'bold 46px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const winds = [
            { ch: '東', x: cx, y: cy + rInner * 0.82 },
            { ch: '西', x: cx, y: cy - rInner * 0.82 },
            { ch: '南', x: cx + rInner * 0.82, y: cy },
            { ch: '北', x: cx - rInner * 0.82, y: cy }
        ];
        for (const item of winds) {
            ctx.fillText(item.ch, item.x, item.y, 64);
        }
    }, { size: 512, clipCircle: true, roughness: 0.84, metalness: 0.08 });

    const windMarkerDecalMat = makeCanvasDecal('dec_mahjong_east_puck', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = '#F5EFE0';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8322E';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#B8322E';
        ctx.font = 'bold 124px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('東', cx, cy + 6, w * 0.64);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rosewood_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mahjong_wood) matByName.mat_mahjong_wood.color.set(p.wood);
        if (matByName.mat_mahjong_wood_dark) matByName.mat_mahjong_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mahjong_felt) matByName.mat_mahjong_felt.color.set(p.felt);
        if (matByName.mat_mahjong_brass) matByName.mat_mahjong_brass.color.set(p.brass);
        if (matByName.mat_mahjong_ivory) matByName.mat_mahjong_ivory.color.set(p.ivory);
        if (matByName.mat_mahjong_tile_back) matByName.mat_mahjong_tile_back.color.set(p.tileBack);
        if (matByName.mat_mahjong_chip_a) matByName.mat_mahjong_chip_a.color.set(p.chipA);
        if (matByName.mat_mahjong_chip_b) matByName.mat_mahjong_chip_b.color.set(p.chipB);
        if (matByName.mat_mahjong_glow) {
            matByName.mat_mahjong_glow.color.set(g);
            setDayEmissive(matByName.mat_mahjong_glow, g, 0.22);
            setNightEmissive(matByName.mat_mahjong_glow, g, 1.45);
        }
    });

    // 1. Primary Tabletop Recessed Frame & Baize Felt Well
    const topFrame = markNamedPart(makeMesh(
        'mahjong_tabletop_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.topH, L.tableW, L.rimW, L.wellDepth, 0.012 * S, { upAxis: '+y' })),
        matWood
    ));
    topFrame.position.set(0, L.tableH - L.topH * 0.5, 0);
    animGroup.add(topFrame);

    const feltMatMesh = markNamedPart(makeMesh(
        'mahjong_felt_mat',
        makeRoundedBox(innerSpan - 0.008 * S, L.feltH, innerSpan - 0.008 * S, 0.004 * S, 1, 2.6),
        matFelt
    ));
    feltMatMesh.position.set(0, wellFloorY + L.feltH * 0.5, 0);
    animGroup.add(feltMatMesh);

    const compassSize = innerSpan * 0.44;
    mountSurfaceDecal('mahjong_felt_compass_decal', feltMatMesh, feltDecalMat, [compassSize, compassSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Subtle localized center dealer glow ring embedded flush at center
    const centerRingGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.005 * S], [0.044 * S, 0.005 * S], [0.044 * S, 0.002 * S], [0, 0.002 * S]
    ], 16);
    const centerGlowRing = makeMesh('mahjong_center_glow_ring', centerRingGeo, matGlow, false);
    centerGlowRing.position.set(0, feltTopY - 0.001 * S, 0);
    animGroup.add(centerGlowRing);
    centerRingGeo.dispose();

    // 4 Brass Corner Mounts + Recessed Coaster Cups on the wide tabletop corners
    const cornerPos = L.tableW * 0.5 - L.rimW * 0.48;
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.rimW * 0.82, 0.016 * S, L.rimW * 0.82, 0.011 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }));
    const cornerPipGeo = new THREE.CylinderGeometry(0.006 * S, 0.007 * S, 0.008 * S, 8);
    let cornerIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'e' : 'w'}_${sz > 0 ? 's' : 'n'}`;
            const cap = makeMesh(`mahjong_corner_coaster_${tag}`, cornerCapGeo, matBrass);
            cap.position.set(sx * cornerPos, L.tableH + 0.002 * S, sz * cornerPos);
            animGroup.add(cap);

            const pip = makeMesh(`mahjong_corner_pip_${tag}`, cornerPipGeo, matGlow, false);
            pip.position.set(sx * (cornerPos - L.rimW * 0.28), L.tableH + 0.005 * S, sz * (cornerPos - L.rimW * 0.28));
            animGroup.add(pip);

            addSocket(`cup_slot_${cornerIdx}`, animGroup, [sx * cornerPos, L.tableH + 0.004 * S, sz * cornerPos], [0, 0, 0], {
                accepts: ['prop_small', 'pickup']
            });
            cornerIdx++;
        }
    }
    cornerCapGeo.dispose();
    cornerPipGeo.dispose();

    // 2. Under-Table Structural Sub-Frame & 4 Recessed Side Aprons (All 4 Sides Detailed)
    const subSpan = L.tableW - L.legInset * 2 + 0.02 * S;
    const subFrame = markNamedPart(makeMesh(
        'mahjong_subframe_box',
        makeRoundedBox(subSpan, L.apronH * 0.86, subSpan, 0.010 * S, 1, 2.5),
        matWoodDark
    ));
    subFrame.position.set(0, apronCenterY + 0.006 * S, 0);
    animGroup.add(subFrame);

    const apronSpan = L.tableW - L.legInset * 2 - 0.03 * S;
    const apronSideGeo = makeRecessedPanel(apronSpan, L.apronH, 0.030 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
    const apronOffset = L.tableW * 0.5 - L.legInset + 0.004 * S;
    const apronSides = [
        { tag: 's', pos: [0, apronCenterY, apronOffset], rotY: 0 },
        { tag: 'n', pos: [0, apronCenterY, -apronOffset], rotY: Math.PI },
        { tag: 'e', pos: [apronOffset, apronCenterY, 0], rotY: Math.PI * 0.5 },
        { tag: 'w', pos: [-apronOffset, apronCenterY, 0], rotY: -Math.PI * 0.5 }
    ];
    for (const side of apronSides) {
        const apron = markNamedPart(makeMesh(`mahjong_apron_${side.tag}`, apronSideGeo, matWood));
        apron.position.set(side.pos[0], side.pos[1], side.pos[2]);
        apron.rotation.y = side.rotY;
        animGroup.add(apron);
    }
    apronSideGeo.dispose();

    // 3. Turned Rosewood Legs, Brass Ferrules & Cross-Stretcher X-Frame
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.020 * S, 0],
        [0.024 * S, 0.06 * S],
        [0.022 * S, 0.16 * S],
        [0.030 * S, 0.21 * S],
        [0.024 * S, 0.25 * S],
        [0.034 * S, L.legH - 0.12 * S],
        [0.038 * S, L.legH],
        [0, L.legH]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.021 * S, 0],
        [0.025 * S, 0.065 * S],
        [0.022 * S, 0.072 * S],
        [0, 0.072 * S]
    ], 10);
    const legCoord = L.tableW * 0.5 - L.legInset;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'e' : 'w'}_${sz > 0 ? 's' : 'n'}`;
            const lx = sx * legCoord;
            const lz = sz * legCoord;
            const leg = markNamedPart(makeMesh(`mahjong_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`mahjong_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);

            makeStrutBetween(
                `mahjong_stretcher_${tag}`,
                [lx, L.stretcherY, lz],
                [0, L.stretcherY, 0],
                0.015 * S,
                matWoodDark,
                { parent: animGroup, embed: 0.016 * S }
            );
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const bossGeo = makeLatheProfile([
        [0, -0.022 * S], [0.048 * S, -0.022 * S], [0.062 * S, 0],
        [0.056 * S, 0.020 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const centerBoss = markNamedPart(makeMesh('mahjong_stretcher_boss', bossGeo, matBrass));
    centerBoss.position.set(0, L.stretcherY, 0);
    animGroup.add(centerBoss);
    bossGeo.dispose();

    // 4. Four Functional Pull-Out Player Chip Drawers (Prismatic Slide)
    const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' });
    const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, smooth));
    const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5));
    const chipStackGeo = makeLatheProfile([
        [0, 0], [L.rChip, 0], [L.rChip, 0.026 * S], [L.rChip * 0.92, 0.030 * S], [0, 0.030 * S]
    ], 10);

    const drawerSpecs = [
        { tag: 's', pos: [0, apronCenterY - 0.008 * S, apronOffset + 0.006 * S], axis: 'z', dir: 1, rotY: 0 },
        { tag: 'n', pos: [0, apronCenterY - 0.008 * S, -(apronOffset + 0.006 * S)], axis: 'z', dir: -1, rotY: Math.PI },
        { tag: 'e', pos: [apronOffset + 0.006 * S, apronCenterY - 0.008 * S, 0], axis: 'x', dir: 1, rotY: Math.PI * 0.5 },
        { tag: 'w', pos: [-(apronOffset + 0.006 * S), apronCenterY - 0.008 * S, 0], axis: 'x', dir: -1, rotY: -Math.PI * 0.5 }
    ];

    let southDrawerOff = null;
    for (const d of drawerSpecs) {
        const limits = d.axis === 'z'
            ? { z: d.dir > 0 ? [0, L.drawerStroke] : [-L.drawerStroke, 0] }
            : { x: d.dir > 0 ? [0, L.drawerStroke] : [-L.drawerStroke, 0] };
        const slidePos = d.axis === 'z'
            ? [0, 0, d.dir * openAmount * L.drawerStroke]
            : [d.dir * openAmount * L.drawerStroke, 0, 0];

        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${d.tag}_pivot`, animGroup, d.pos, {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: [d.axis],
            limitsMeters: limits, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${d.tag}_offset`, { pos: slidePos });
        const dFrame = makeOffsetGroup(dOff, `drawer_${d.tag}_orient`, { rot: [0, d.rotY, 0] });

        const box = makeMesh(`mahjong_drawer_box_${d.tag}`, drawerBoxGeo, matWoodDark);
        box.position.set(0, 0, -L.drawerD * 0.5);
        const front = makeMesh(`mahjong_drawer_front_${d.tag}`, drawerFrontGeo, matWood);
        front.position.set(0, 0, 0.008 * S);
        const pull = makeMesh(`mahjong_drawer_pull_${d.tag}`, drawerPullGeo, matBrass);
        pull.position.set(0, 0, 0.024 * S);

        const chip1 = makeMesh(`mahjong_chips_a_${d.tag}`, chipStackGeo, matChipA);
        chip1.position.set(-L.drawerW * 0.22, -L.drawerH * 0.34, -L.drawerD * 0.38);
        const chip2 = makeMesh(`mahjong_chips_b_${d.tag}`, chipStackGeo, matChipB);
        chip2.position.set(L.drawerW * 0.20, -L.drawerH * 0.34, -L.drawerD * 0.44);

        dFrame.add(box, front, pull, chip1, chip2);
        if (d.tag === 's') southDrawerOff = dOff;
    }
    drawerBoxGeo.dispose();
    drawerFrontGeo.dispose();
    drawerPullGeo.dispose();
    chipStackGeo.dispose();

    // 5. Optional Mahjong Tile Walls, Racks, Dice, Wind Marker & Scoring Sticks (Structure Knob)
    if (hasTileSet) {
        const wallLen = innerSpan * 0.56;
        const wallDist = innerSpan * 0.29;
        const wallBackGeo = makeRoundedBox(wallLen, L.tileH * 1.15, L.tileD, 0.003 * S, 1, 2.4);
        const wallFaceGeo = makeRoundedBox(wallLen - 0.004 * S, L.tileH * 0.85, L.tileD - 0.004 * S, 0.003 * S, 1, 2.4);
        const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpan * 0.62, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5));

        const playerWalls = [
            { tag: 's', pos: [0, feltTopY, wallDist], rackPos: [0, feltTopY, innerSpan * 0.42], rotY: 0 },
            { tag: 'n', pos: [0, feltTopY, -wallDist], rackPos: [0, feltTopY, -innerSpan * 0.42], rotY: Math.PI },
            { tag: 'e', pos: [wallDist, feltTopY, 0], rackPos: [innerSpan * 0.42, feltTopY, 0], rotY: Math.PI * 0.5 },
            { tag: 'w', pos: [-wallDist, feltTopY, 0], rackPos: [-innerSpan * 0.42, feltTopY, 0], rotY: -Math.PI * 0.5 }
        ];

        for (const pw of playerWalls) {
            const microTilt = (rand() - 0.5) * 0.055;
            const wBase = makeMesh(`mahjong_wall_jade_${pw.tag}`, wallBackGeo, matTileBack);
            wBase.position.set(pw.pos[0], pw.pos[1] + L.tileH * 0.58, pw.pos[2]);
            wBase.rotation.y = pw.rotY + microTilt;

            const wTop = makeMesh(`mahjong_wall_ivory_${pw.tag}`, wallFaceGeo, matIvory);
            wTop.position.set(pw.pos[0], pw.pos[1] + L.tileH * 1.56, pw.pos[2]);
            wTop.rotation.y = pw.rotY + microTilt;

            const rack = makeMesh(`mahjong_tile_rack_${pw.tag}`, rackGeo, matWood);
            rack.position.set(pw.rackPos[0], pw.rackPos[1] + 0.008 * S, pw.rackPos[2]);
            rack.rotation.y = pw.rotY;

            animGroup.add(wBase, wTop, rack);
        }
        wallBackGeo.dispose();
        wallFaceGeo.dispose();
        rackGeo.dispose();

        // Hero Loose Discarded Tiles in the Playing Well (Asymmetric Lived-in Detail)
        const singleIvoryGeo = makeRoundedBox(L.tileW, L.tileH * 0.62, L.tileD, 0.003 * S, 1, 2.4);
        const singleJadeGeo = makeRoundedBox(L.tileW, L.tileH * 0.48, L.tileD, 0.003 * S, 1, 2.4);
        const looseTiles = [
            { x: -0.075 * S, z: 0.055 * S, ry: 0.18 },
            { x: -0.042 * S, z: 0.068 * S, ry: -0.12 },
            { x: 0.068 * S, z: -0.062 * S, ry: 0.42 },
            { x: 0.095 * S, z: -0.028 * S, ry: -0.26 },
            { x: -0.088 * S, z: -0.045 * S, ry: 0.08 }
        ];
        for (const [idx, t] of looseTiles.entries()) {
            const jMesh = makeMesh(`mahjong_discard_back_${idx + 1}`, singleJadeGeo, matTileBack);
            jMesh.position.set(t.x, feltTopY + L.tileH * 0.24, t.z);
            jMesh.rotation.y = t.ry;
            const iMesh = makeMesh(`mahjong_discard_face_${idx + 1}`, singleIvoryGeo, matIvory);
            iMesh.position.set(t.x, feltTopY + L.tileH * 0.78, t.z);
            iMesh.rotation.y = t.ry;
            animGroup.add(jMesh, iMesh);
        }
        singleIvoryGeo.dispose();
        singleJadeGeo.dispose();

        // Twin Chunky Ivory Dice + East Wind Dealer Marker Puck + Scoring Sticks
        const dieGeo = makeRoundedBox(0.020 * S, 0.020 * S, 0.020 * S, 0.004 * S, 1, 2.4);
        const die1 = makeMesh('mahjong_die_1', dieGeo, matIvory);
        die1.position.set(-0.022 * S, feltTopY + 0.010 * S, -0.016 * S);
        die1.rotation.y = 0.45;
        const die2 = makeMesh('mahjong_die_2', dieGeo, matIvory);
        die2.position.set(0.016 * S, feltTopY + 0.010 * S, 0.020 * S);
        die2.rotation.y = -0.32;
        animGroup.add(die1, die2);
        dieGeo.dispose();

        const windGeo = makeLatheProfile([
            [0, 0], [L.rWind, 0], [L.rWind * 1.02, 0.012 * S], [L.rWind * 0.94, 0.016 * S], [0, 0.016 * S]
        ], 14);
        const windMarker = markNamedPart(makeMesh('mahjong_east_wind_marker', windGeo, matBrass));
        windMarker.position.set(innerSpan * 0.34, feltTopY, innerSpan * 0.32);
        animGroup.add(windMarker);
        mountSurfaceDecal('mahjong_east_wind_decal', windMarker, windMarkerDecalMat, [L.rWind * 1.72, L.rWind * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.004
        });
        windGeo.dispose();

        const stickGeo = makeRoundedBox(0.078 * S, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.4);
        for (let i = 0; i < 3; i++) {
            const stick = makeMesh(`mahjong_score_stick_${i + 1}`, stickGeo, matIvory);
            stick.position.set(-innerSpan * 0.32, feltTopY + 0.003 * S + i * 0.005 * S, innerSpan * 0.34 + (i - 1) * 0.006 * S);
            stick.rotation.y = 0.08 * (i - 1);
            animGroup.add(stick);
        }
        stickGeo.dispose();
    }

    // 6. Standard Sockets & Physics Collider
    addSocket('tabletop_center', animGroup, [0, feltTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (southDrawerOff) {
        addSocket('interior_socket', southDrawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
            accepts: ['pickup', 'prop_small']
        });
    }
    addAutoCollider(animGroup, { name: 'col_mahjong_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
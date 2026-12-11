// Asset: felt_pool_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center
// Primary: Recessed felt slate bed, 6-pocket split mahogany rails, turned baluster legs, sliding ball-return drawer

export const meta = {
    id: 'felt_pool_table',
    name: 'Felt Pool Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['recreation_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['pool_table', 'billiards', 'felt', 'furniture', 'interior', 'lounge', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_mahogany', options: ['emerald_mahogany', 'tournament_blue', 'burgundy_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 2.24, min: 1.90, max: 2.54, step: 0.16 },
        hasPlaySet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Lounge Table', values: { colorway: 'emerald_mahogany', accentColor: '', tableLength: 2.24, hasPlaySet: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Blue Bar Table', values: { colorway: 'tournament_blue', accentColor: '', tableLength: 1.90, hasPlaySet: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Championship Burgundy', values: { colorway: 'burgundy_walnut', accentColor: '', tableLength: 2.54, hasPlaySet: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Parlor', values: { colorway: 'emerald_mahogany', accentColor: '#FF9E2C', tableLength: 2.24, hasPlaySet: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Tray Tournament', values: { colorway: 'tournament_blue', accentColor: '#00E5FF', tableLength: 2.06, hasPlaySet: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wall_cue_rack', 'billiard_pendant_lamp', 'leather_bar_stool', 'vintage_jukebox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_mahogany', 'tournament_blue', 'burgundy_walnut'], 'emerald_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.90, 2.54, 2.24);
    const hasPlaySet = options.hasPlaySet !== undefined ? Boolean(options.hasPlaySet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasPlaySet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_mahogany: { felt: '#1F7A4C', feltCushion: '#19663F', wood: '#6E3B23', woodDark: '#4B2716', brass: '#D4A24C', leather: '#4D2D1B', glow: '#FF9E2C', sight: '#F4EAD5' },
        tournament_blue: { felt: '#2368A2', feltCushion: '#1B5587', wood: '#3A424E', woodDark: '#262C35', brass: '#C4CED8', leather: '#2E323A', glow: '#00E5FF', sight: '#EEF5FB' },
        burgundy_walnut: { felt: '#7E2434', feltCushion: '#661B29', wood: '#845430', woodDark: '#5A361C', brass: '#D8A64E', leather: '#3F2518', glow: '#FFB347', sight: '#FFF3DC' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = tableLength * S;
    const tableD = tableLength * 0.56 * S;
    const tableH = 0.79 * S;
    const railH = 0.068 * S;
    const railW = 0.115 * S;
    const cabinetH = 0.205 * S;
    const rPocket = 0.060 * S;

    const L = strictLayout({
        S,
        tableW,
        tableD,
        tableH,
        railH,
        railW,
        playW: tableW - railW * 2,
        playD: tableD - railW * 2,
        feltY: tableH - 0.036 * S,
        cabinetH,
        cabinetY: tableH - railH - cabinetH * 0.5 + 0.006 * S,
        cabinetW: tableW - 0.07 * S,
        cabinetD: tableD - 0.07 * S,
        legH: tableH - railH - cabinetH + 0.045 * S,
        rPocket,
        rBall: 0.029 * S,
        drawerW: 0.54 * S,
        drawerH: 0.125 * S,
        drawerD: 0.38 * S,
        drawerStroke: 0.24 * S
    });

    const sm = roleProfile.smoothness || 2.45;
    const matFelt = makeMat('mat_pool_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matCushion = makeMat('mat_pool_cushion', 'cloth_accent', { color: pal.feltCushion, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matWood = makeMat('mat_pool_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.03 });
    const matWoodDark = makeMat('mat_pool_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.74, metalness: 0.02 });
    const matBrass = makeMat('mat_pool_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_pool_leather', 'secondary_trim', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matPocketDark = makeMat('mat_pool_pocket_void', 'secondary_trim', { color: '#14161A', roughness: 0.92, metalness: 0.0 });
    const matSight = makeMat('mat_pool_sight', 'secondary_trim', { color: pal.sight, roughness: 0.28, metalness: 0.12 });
    const matChalk = makeMat('mat_pool_chalk', 'stone_mineral', { color: '#2F6FD6', roughness: 0.88, metalness: 0.0 });
    const matCueMaple = makeMat('mat_pool_cue_maple', 'wood_natural', { color: '#E2C285', roughness: 0.56, metalness: 0.02 });
    const matGlow = makeMat('mat_pool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalFeltMat = makeCanvasDecal('decal_pool_felt_lines', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 250, 235, 0.42)';
        ctx.lineWidth = 4;
        const headX = w * 0.24;
        ctx.beginPath();
        ctx.moveTo(headX, h * 0.06);
        ctx.lineTo(headX, h * 0.94);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 250, 235, 0.26)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(headX, h * 0.5, h * 0.16, Math.PI * 0.5, Math.PI * 1.5);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 250, 235, 0.65)';
        ctx.beginPath();
        ctx.arc(headX, h * 0.5, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w * 0.74, h * 0.5, 6, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.88, metalness: 0.0, alphaTest: 0.05 });

    const decalPlaqueMat = makeCanvasDecal('decal_pool_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2314';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5B85C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7DC94';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL BILLIARDS', w * 0.5, h * 0.40, w - 44);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. 1924 • SLATE BED', w * 0.5, h * 0.72, w - 44);
    }, { width: 512, height: 160, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pool_felt) matByName.mat_pool_felt.color.set(p.felt);
        if (matByName.mat_pool_cushion) matByName.mat_pool_cushion.color.set(p.feltCushion);
        if (matByName.mat_pool_wood) matByName.mat_pool_wood.color.set(p.wood);
        if (matByName.mat_pool_wood_dark) matByName.mat_pool_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pool_brass) matByName.mat_pool_brass.color.set(p.brass);
        if (matByName.mat_pool_leather) matByName.mat_pool_leather.color.set(p.leather);
        if (matByName.mat_pool_sight) matByName.mat_pool_sight.color.set(p.sight);
        if (matByName.mat_pool_glow) {
            matByName.mat_pool_glow.color.set(g);
            setDayEmissive(matByName.mat_pool_glow, g, 0.18);
            setNightEmissive(matByName.mat_pool_glow, g, 1.45);
        }
    });

    // --- 1. Main Structural Cabinet Core & Felt Slate Bed ---
    const coreW = L.cabinetW - 0.04 * S;
    const coreD = L.cabinetD - 0.04 * S;
    const cabinetCore = markNamedPart(makeMesh('pool_cabinet_core', makeRoundedBox(coreW, L.cabinetH, coreD, 0.014 * S, 2, sm), matWoodDark));
    cabinetCore.position.set(0, L.cabinetY, 0);
    animGroup.add(cabinetCore);

    const feltThickness = 0.048 * S;
    const feltBed = markNamedPart(makeMesh('pool_felt_surface', makeRoundedBox(L.playW + 0.04 * S, feltThickness, L.playD + 0.04 * S, 0.008 * S, 1, 2.5), matFelt));
    feltBed.position.set(0, L.feltY - feltThickness * 0.5, 0);
    animGroup.add(feltBed);

    mountSurfaceDecal('pool_felt_markings', feltBed, decalFeltMat, [L.playW * 0.94, L.playD * 0.92], { face: '+y', surfaceOffset: 0.0045 });

    // --- 2. Split Cushion Rails Around 6 Pockets + Inner Felt Bumpers + Diamond Sights ---
    const longSegLen = L.tableW * 0.5 - L.rPocket * 2.18;
    const shortSegLen = L.tableD - L.rPocket * 2.35;
    const railY = L.tableH - L.railH * 0.5;
    const cushionH = 0.036 * S;
    const cushionW = 0.044 * S;
    const cushionY = L.feltY + cushionH * 0.5 + 0.002 * S;
    const sightGeo = makeRoundedBox(0.016 * S, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.4);

    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'front' : 'back';
        const railZ = sz * (L.tableD * 0.5 - L.railW * 0.5);
        const cushZ = sz * (L.playD * 0.5 - cushionW * 0.36);

        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const segX = sx * (L.tableW * 0.25);

            const railMesh = markNamedPart(makeMesh(
                `pool_rail_${zTag}_${xTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(longSegLen, L.railH, L.railW, 0.018 * S, 2, sm)),
                matWood
            ));
            railMesh.position.set(segX, railY, railZ);
            animGroup.add(railMesh);

            const cushMesh = makeMesh(
                `pool_cushion_${zTag}_${xTag}`,
                makeRoundedBox(longSegLen - 0.035 * S, cushionH, cushionW, 0.010 * S, 2, 2.3),
                matCushion
            );
            cushMesh.position.set(segX, cushionY, cushZ);
            animGroup.add(cushMesh);

            for (let i = -1; i <= 1; i++) {
                const sight = makeMesh(`pool_sight_${zTag}_${xTag}_${i + 2}`, sightGeo, matSight, false);
                sight.position.set(segX + i * (longSegLen * 0.28), L.tableH + 0.001 * S, railZ);
                sight.rotation.y = Math.PI * 0.25;
                animGroup.add(sight);
            }
        }
    }

    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'left' : 'right';
        const railX = sx * (L.tableW * 0.5 - L.railW * 0.5);
        const cushX = sx * (L.playW * 0.5 - cushionW * 0.36);

        const endRail = markNamedPart(makeMesh(
            `pool_rail_${xTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, shortSegLen, 0.018 * S, 2, sm)),
            matWood
        ));
        endRail.position.set(railX, railY, 0);
        animGroup.add(endRail);

        const endCush = makeMesh(
            `pool_cushion_${xTag}`,
            makeRoundedBox(cushionW, cushionH, shortSegLen - 0.035 * S, 0.010 * S, 2, 2.3),
            matCushion
        );
        endCush.position.set(cushX, cushionY, 0);
        animGroup.add(endCush);

        for (let i = -1; i <= 1; i++) {
            const sight = makeMesh(`pool_sight_${xTag}_${i + 2}`, sightGeo, matSight, false);
            sight.position.set(railX, L.tableH + 0.001 * S, i * (shortSegLen * 0.27));
            sight.rotation.y = Math.PI * 0.25;
            animGroup.add(sight);
        }
    }
    sightGeo.dispose();

    // --- 3. Six Brass Pocket Castings, Recessed Holes & Sculpted Leather Drop Nets ---
    const pocketWellGeo = makeLatheProfile([[0, 0], [L.rPocket * 0.92, 0], [L.rPocket * 0.92, 0.018 * S], [0, 0.018 * S]], 12);
    const pocketNetGeo = makeLatheProfile([
        [0, -0.155 * S], [0.036 * S, -0.148 * S], [0.056 * S, -0.095 * S],
        [0.068 * S, -0.025 * S], [0.066 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const cornerCapGeo = makeRoundedBox(L.railW * 1.18, L.railH + 0.008 * S, L.railW * 1.18, 0.028 * S, 2, 2.4);
    const sideCapGeo = makeRoundedBox(L.rPocket * 2.45, L.railH + 0.008 * S, L.railW * 1.06, 0.022 * S, 2, 2.4);

    const pocketSpecs = [
        { name: 'fl', x: L.tableW * 0.5 - L.railW * 0.56, z: L.tableD * 0.5 - L.railW * 0.56, isCorner: true },
        { name: 'fr', x: -L.tableW * 0.5 + L.railW * 0.56, z: L.tableD * 0.5 - L.railW * 0.56, isCorner: true },
        { name: 'bl', x: L.tableW * 0.5 - L.railW * 0.56, z: -L.tableD * 0.5 + L.railW * 0.56, isCorner: true },
        { name: 'br', x: -L.tableW * 0.5 + L.railW * 0.56, z: -L.tableD * 0.5 + L.railW * 0.56, isCorner: true },
        { name: 'mf', x: 0, z: L.tableD * 0.5 - L.railW * 0.48, isCorner: false },
        { name: 'mb', x: 0, z: -L.tableD * 0.5 + L.railW * 0.48, isCorner: false }
    ];

    for (const pk of pocketSpecs) {
        const cap = markNamedPart(makeMesh(
            `pool_pocket_plate_${pk.name}`,
            pk.isCorner ? cornerCapGeo : sideCapGeo,
            matBrass
        ));
        cap.position.set(pk.x, railY + 0.002 * S, pk.z);
        animGroup.add(cap);

        const wellX = pk.isCorner ? pk.x - Math.sign(pk.x) * 0.032 * S : pk.x;
        const wellZ = pk.z - Math.sign(pk.z) * 0.034 * S;
        const well = makeMesh(`pool_pocket_well_${pk.name}`, pocketWellGeo, matPocketDark, false);
        well.position.set(wellX, L.feltY - 0.008 * S, wellZ);
        animGroup.add(well);

        const net = makeMesh(`pool_pocket_net_${pk.name}`, pocketNetGeo, matLeather);
        net.position.set(pk.x, L.tableH - L.railH - 0.012 * S, pk.z);
        animGroup.add(net);
    }
    pocketWellGeo.dispose();
    pocketNetGeo.dispose();
    cornerCapGeo.dispose();
    sideCapGeo.dispose();

    // --- 4. Sculpted Apron Wainscoting, Rear Plaque, Score Bar & Recessed Drawer Bay ---
    const frontSideApronW = (L.cabinetW - L.drawerW - 0.14 * S) * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const frontPanel = markNamedPart(makeMesh(
            `pool_apron_front_${tag}`,
            makeRecessedPanel(frontSideApronW, L.cabinetH - 0.016 * S, 0.036 * S, 0.032 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
            matWood
        ));
        frontPanel.position.set(sx * (L.drawerW * 0.5 + frontSideApronW * 0.5 + 0.04 * S), L.cabinetY, L.cabinetD * 0.5 - 0.012 * S);
        animGroup.add(frontPanel);
    }

    const drawerBay = markNamedPart(makeMesh(
        'pool_drawer_bay',
        makeRecessedPanel(L.drawerW + 0.045 * S, L.cabinetH - 0.016 * S, 0.08 * S, 0.022 * S, 0.068 * S, 0.006 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    drawerBay.position.set(0, L.cabinetY, L.cabinetD * 0.5 - 0.034 * S);
    animGroup.add(drawerBay);

    const backApron = markNamedPart(makeMesh(
        'pool_apron_back',
        makeRecessedPanel(L.cabinetW - 0.06 * S, L.cabinetH - 0.016 * S, 0.036 * S, 0.036 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    backApron.position.set(0, L.cabinetY, -L.cabinetD * 0.5 + 0.012 * S);
    animGroup.add(backApron);

    const plaqueFrame = markNamedPart(makeMesh('pool_rear_plaque', makeRoundedBox(0.32 * S, 0.10 * S, 0.016 * S, 0.005 * S, 2, 2.5), matBrass));
    mountOnBounds(plaqueFrame, backApron, '-z', 0.002 * S, [0, 0.012 * S, 0], animGroup);
    mountSurfaceDecal('pool_rear_plaque_face', plaqueFrame, decalPlaqueMat, [0.29 * S, 0.082 * S], { face: '-z', surfaceOffset: 0.0045 });

    // Rear brass score counter bar & beads for Back 3/4 storytelling
    const scoreBarX = L.cabinetW * 0.30;
    const scoreBarZ = -L.cabinetD * 0.5 - 0.026 * S;
    makeStrutBetween('pool_rear_score_rod', [scoreBarX - 0.18 * S, L.cabinetY, scoreBarZ], [scoreBarX + 0.18 * S, L.cabinetY, scoreBarZ], 0.007 * S, matBrass, { parent: animGroup });
    for (const bx of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(`pool_score_bracket_${bx > 0 ? 'l' : 'r'}`, [scoreBarX + bx, L.cabinetY, -L.cabinetD * 0.5 + 0.01 * S], [scoreBarX + bx, L.cabinetY, scoreBarZ], 0.009 * S, matBrass, { parent: animGroup });
    }
    const beadGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const bead = makeMesh(`pool_score_bead_${i + 1}`, beadGeo, i < 3 ? matWood : matBrass);
        bead.position.set(scoreBarX - 0.13 * S + i * 0.036 * S + (i >= 3 ? 0.07 * S : 0), L.cabinetY, scoreBarZ);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'left' : 'right';
        const sideApron = markNamedPart(makeMesh(
            `pool_apron_${tag}`,
            makeRecessedPanel(0.036 * S, L.cabinetH - 0.016 * S, L.cabinetD - 0.08 * S, 0.034 * S, 0.016 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWood
        ));
        sideApron.position.set(sx * (L.cabinetW * 0.5 - 0.012 * S), L.cabinetY, 0);
        animGroup.add(sideApron);
    }

    // Localized under-rail LED cove strips (night_or_state <= 10% accent rule)
    for (const sz of [-1, 1]) {
        const ledStrip = makeMesh(`pool_underlight_${sz > 0 ? 'front' : 'back'}`, makeRoundedBox(L.cabinetW * 0.68, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4), matGlow, false);
        ledStrip.position.set(0, L.cabinetY - L.cabinetH * 0.5 - 0.002 * S, sz * (L.cabinetD * 0.5 - 0.035 * S));
        animGroup.add(ledStrip);
    }

    // --- 5. Four Turned Baluster Legs, Brass Leveling Feet & H-Frame Stretcher ---
    const legGeo = makeLatheProfile([
        [0, 0.025 * S], [0.056 * S, 0.025 * S], [0.044 * S, 0.075 * S],
        [0.078 * S, 0.165 * S], [0.084 * S, 0.245 * S], [0.052 * S, 0.345 * S],
        [0.074 * S, 0.435 * S], [0.082 * S, L.legH], [0, L.legH]
    ], 12);
    const footGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.066 * S, 0.022 * S], [0.054 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);

    const legOffsetX = L.cabinetW * 0.5 - 0.145 * S;
    const legOffsetZ = L.cabinetD * 0.5 - 0.135 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legOffsetX;
            const lz = sz * legOffsetZ;

            const leg = markNamedPart(makeMesh(`pool_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const foot = makeMesh(`pool_foot_${tag}`, footGeo, matBrass);
            foot.position.set(lx, 0, lz);
            const collar = makeMesh(`pool_leg_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(lx, L.legH - 0.058 * S, lz);
            animGroup.add(leg, foot, collar);
        }
        makeStrutBetween(
            `pool_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * legOffsetX, 0.175 * S, -legOffsetZ],
            [sx * legOffsetX, 0.175 * S, legOffsetZ],
            0.024 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S }
        );
    }
    makeStrutBetween('pool_stretcher_center', [-legOffsetX, 0.175 * S, 0], [legOffsetX, 0.175 * S, 0], 0.026 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S });

    const bossGeo = makeLatheProfile([[0, -0.026 * S], [0.056 * S, -0.020 * S], [0.062 * S, 0], [0.056 * S, 0.020 * S], [0, 0.026 * S]], 12);
    const centerBoss = makeMesh('pool_stretcher_boss', bossGeo, matBrass);
    centerBoss.position.set(0, 0.175 * S, 0);
    animGroup.add(centerBoss);

    legGeo.dispose();
    footGeo.dispose();
    collarGeo.dispose();
    bossGeo.dispose();

    // --- 6. Interactive Sliding Ball-Return & Accessory Drawer (prismatic_slide) ---
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ball_return_pivot', animGroup, [0, L.cabinetY, L.cabinetD * 0.5 - 0.015 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'pool_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'pool_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.008 * S, 2, sm)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh(
        'pool_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0.006 * S, 0.028 * S);

    const drawerLiner = makeMesh('pool_drawer_liner', makeRoundedBox(L.drawerW - 0.05 * S, 0.008 * S, L.drawerD - 0.05 * S, 0.002 * S, 1, 2.4), matFelt, false);
    drawerLiner.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerLiner);

    // Spare balls & chalk nested cleanly inside the ball-return drawer
    const ballGeo = new THREE.SphereGeometry(L.rBall, 10, 8);
    const spareBallColors = ['#D9383A', '#2F6FD6', '#E8B838'];
    for (let i = 0; i < spareBallColors.length; i++) {
        const bMat = makeMat(`mat_pool_spare_ball_${i + 1}`, 'primary_surface', { color: spareBallColors[i], roughness: 0.10, metalness: 0.08 });
        const spareBall = makeMesh(`pool_drawer_ball_${i + 1}`, ballGeo, bMat);
        spareBall.position.set((-0.14 + i * 0.075) * S, -L.drawerH * 0.34 + L.rBall + 0.003 * S, -L.drawerD * 0.32);
        drawerOff.add(spareBall);
    }
    const drawerChalk = makeMesh('pool_drawer_chalk', makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.004 * S, 1, 2.4), matChalk);
    drawerChalk.position.set(0.16 * S, -L.drawerH * 0.34 + 0.016 * S, -L.drawerD * 0.28);
    drawerChalk.rotation.y = 0.35;
    drawerOff.add(drawerChalk);

    // --- 7. Optional Play Set (10-Ball Triangle Rack, Cue Ball, Resting Cue Stick & Chalk) ---
    if (hasPlaySet) {
        const playGroup = makeGroup('pool_play_set');
        const ballY = L.feltY + L.rBall;
        const apexX = L.playW * 0.16;
        const ballSpacing = L.rBall * 2.04;
        const rowDx = ballSpacing * 0.866;

        const rackPalette = [
            '#E8B838',
            '#2F6FD6', '#D9383A',
            '#7A3DB8', '#1A1D22', '#E67A2E',
            '#2B8A4E', '#8E2836', '#2F6FD6', '#E8B838'
        ];
        let bIdx = 0;
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col <= row; col++) {
                const bx = apexX + row * rowDx;
                const bz = (col - row * 0.5) * ballSpacing;
                const bMat = makeMat(`mat_pool_ball_${bIdx + 1}`, 'primary_surface', { color: rackPalette[bIdx], roughness: 0.10, metalness: 0.08 });
                const ball = makeMesh(`pool_ball_${bIdx + 1}`, ballGeo, bMat);
                ball.position.set(bx, ballY, bz);
                playGroup.add(ball);
                bIdx++;
            }
        }

        const matCueBall = makeMat('mat_pool_cue_ball', 'primary_surface', { color: '#FBF7EE', roughness: 0.09, metalness: 0.05 });
        const cueBall = markNamedPart(makeMesh('pool_cue_ball', ballGeo, matCueBall));
        cueBall.position.set(-L.playW * 0.24, ballY, 0.055 * S);
        playGroup.add(cueBall);

        // Wooden triangle rack framing the 4-row pack
        const rackY = L.feltY + 0.017 * S;
        const vFront = [apexX - L.rBall * 2.15, rackY, 0];
        const vBackL = [apexX + 3 * rowDx + L.rBall * 1.45, rackY, 2.25 * ballSpacing];
        const vBackR = [apexX + 3 * rowDx + L.rBall * 1.45, rackY, -2.25 * ballSpacing];
        makeStrutBetween('pool_rack_side_l', vFront, vBackL, 0.011 * S, matWood, { parent: playGroup, embed: 0.008 * S });
        makeStrutBetween('pool_rack_side_r', vFront, vBackR, 0.011 * S, matWood, { parent: playGroup, embed: 0.008 * S });
        makeStrutBetween('pool_rack_base', vBackL, vBackR, 0.011 * S, matWood, { parent: playGroup, embed: 0.008 * S });

        // Resting hero cue stick angled naturally across the left rail and felt
        const cueLen = 1.38 * S;
        const rCueButt = 0.015 * S;
        const rCueTip = 0.0065 * S;
        const cueShaftGeo = makeLatheProfile([
            [0, 0], [rCueButt, 0], [rCueButt * 0.92, cueLen * 0.42],
            [rCueTip * 1.25, cueLen * 0.96], [rCueTip, cueLen], [0, cueLen]
        ], 10);
        const cueButtGeo = makeLatheProfile([
            [0, 0], [rCueButt * 1.04, 0], [rCueButt * 0.98, cueLen * 0.36], [0, cueLen * 0.36]
        ], 10);
        const cueGroup = makeGroup('pool_cue_stick_group');
        const cueShaft = markNamedPart(makeMesh('pool_cue_shaft', cueShaftGeo, matCueMaple));
        const cueButt = makeMesh('pool_cue_butt', cueButtGeo, matWoodDark);
        const cueTip = makeMesh('pool_cue_tip', new THREE.CylinderGeometry(rCueTip * 1.02, rCueTip * 1.02, 0.014 * S, 8), matChalk);
        cueTip.position.y = cueLen + 0.004 * S;
        cueGroup.add(cueShaft, cueButt, cueTip);
        cueGroup.rotation.set(0, -0.22, -Math.PI * 0.5 + 0.016);
        cueGroup.position.set(-L.tableW * 0.44, L.tableH + 0.014 * S, -L.tableD * 0.30);
        playGroup.add(cueGroup);
        cueShaftGeo.dispose();
        cueButtGeo.dispose();

        // Two chalk cubes on opposite rail corners
        const chalkGeo = makeRoundedBox(0.025 * S, 0.025 * S, 0.025 * S, 0.004 * S, 1, 2.4);
        const chalkA = makeMesh('pool_rail_chalk_1', chalkGeo, matChalk);
        chalkA.position.set(L.tableW * 0.32, L.tableH + 0.0125 * S, L.tableD * 0.5 - L.railW * 0.5);
        chalkA.rotation.y = 0.42;
        const chalkB = makeMesh('pool_rail_chalk_2', chalkGeo, matChalk);
        chalkB.position.set(-L.tableW * 0.34, L.tableH + 0.0125 * S, -L.tableD * 0.5 + L.railW * 0.5);
        chalkB.rotation.y = -0.28;
        playGroup.add(chalkA, chalkB);
        chalkGeo.dispose();

        animGroup.add(playGroup);
    }
    ballGeo.dispose();

    // --- 8. Standard Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [0, L.feltY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.playW * 0.24, L.feltY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.playW * 0.22, L.feltY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_pool_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_ball_return_drawer', type: 'box', parentNode: drawerOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
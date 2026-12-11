// Asset: rts_altar_shrine | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi RTS Hero Altar Shrine: stepped sanctum plinth, perimeter pillars, apse canopy, rotating crystal core, optional braziers & skinned banner.

export const meta = {
    id: 'rts_altar_shrine',
    name: 'RTS Altar Shrine',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'hero_revive_altar', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['rts', 'altar', 'shrine', 'building', 'fantasy', 'sanctum', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunstone_gold', options: ['sunstone_gold', 'moonlit_jade', 'obsidian_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        pillarCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunstone Sanctum',
            values: { colorway: 'sunstone_gold', accentColor: '', footprintWidth: 4.8, pillarCount: 4, hasBraziersAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Shrine',
            values: { colorway: 'sunstone_gold', accentColor: '', footprintWidth: 4.0, pillarCount: 2, hasBraziersAndBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citadel Altar',
            values: { colorway: 'obsidian_ember', accentColor: '', footprintWidth: 5.6, pillarCount: 6, hasBraziersAndBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Astral Vigil',
            values: { colorway: 'moonlit_jade', accentColor: '#00E5FF', footprintWidth: 4.8, pillarCount: 6, hasBraziersAndBanner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Obsidian Dais',
            values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', footprintWidth: 5.2, pillarCount: 4, hasBraziersAndBanner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_barracks_hall', 'rts_watch_tower', 'rts_arcane_obelisk', 'rts_resource_crystal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFlaredRoof, makeSmoothBlob, makeTaperedTube, makeSubdividedSheet,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, bindAutoSkinByAxis,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunstone_gold', 'moonlit_jade', 'obsidian_ember'], 'sunstone_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.6, 4.8);
    const rawPillars = clampInt(options.pillarCount, 2, 6, 4);
    const pillarCount = rawPillars <= 2 ? 2 : (rawPillars >= 6 ? 6 : 4);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, pillarCount, hasBraziersAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sunstone_gold: {
            stone: '#C9BEA8',
            stoneDark: '#7C7872',
            roof: '#2E5A88',
            brass: '#D4A24C',
            cloth: '#2F6FD6',
            timber: '#6E4726',
            moss: '#56A846',
            glow: '#00E5FF',
            flame: '#FF9E2C'
        },
        moonlit_jade: {
            stone: '#B8C4C2',
            stoneDark: '#5B6B6E',
            roof: '#276B5E',
            brass: '#C8B878',
            cloth: '#2D8A73',
            timber: '#4E443B',
            moss: '#4CA368',
            glow: '#00E5FF',
            flame: '#48F5C8'
        },
        obsidian_ember: {
            stone: '#5E6470',
            stoneDark: '#3B404A',
            roof: '#7A2E38',
            brass: '#C98A3E',
            cloth: '#B8333E',
            timber: '#4A3224',
            moss: '#5D7A42',
            glow: '#FF9E2C',
            flame: '#FF5B2E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunstone_gold;
    const glowHex = resolveHex(accentColor, pal.glow);
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        S,
        pillarCount,
        hasBraziersAndBanner,
        plinthW: (footprintWidth + 0.72) * S,
        plinthH: 0.28 * S,
        plinthD: (footprintWidth * 0.90 + 0.68) * S,
        daisW: (footprintWidth - 0.16) * S,
        daisH: 0.30 * S,
        daisD: (footprintWidth * 0.76) * S,
        stairW: 1.56 * S,
        apseW: (footprintWidth * 0.56) * S,
        apseH: 2.35 * S,
        apseD: 0.44 * S,
        pillarH: 2.48 * S,
        rPillar: 0.22 * S,
        altarW: 1.38 * S,
        altarH: 1.02 * S,
        altarD: 1.04 * S,
        rBowl: 0.36 * S,
        rCore: 0.30 * S,
        rHalo: 0.56 * S,
        rBrazier: 0.24 * S
    });

    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_shrine_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.86,
        metalness: 0.03
    });
    const matRoof = makeMat('mat_shrine_roof', 'primary_surface', {
        color: pal.roof,
        roughness: 0.58,
        metalness: 0.08,
        microKind: 'roof_tiles'
    });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matTimber = makeMat('mat_shrine_timber', 'wood_natural', {
        color: pal.timber,
        roughness: 0.72,
        metalness: 0.03
    });
    const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matMoss = makeMat('mat_shrine_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.84,
        metalness: 0.02
    });
    const matCore = makeMat('mat_shrine_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.18,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matFlame = makeMat('mat_shrine_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.16,
        metalness: 0.04,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerMaterialEffect(matCore, { pulseHz: 0.75, pulseAmpRange: [0.78, 1.32] });
    registerMaterialEffect(matFlame, { pulseHz: 1.85, pulseAmpRange: [0.82, 1.25] });

    const apseRuneMat = makeCanvasDecal('mat_shrine_apse_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stoneDark,
            primaryColor: pal.brass,
            accentColor: glowHex
        });
    }, {
        width: 512,
        height: 512,
        roughness: 0.36,
        metalness: 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const bowlRuneMat = makeCanvasDecal('mat_shrine_bowl_rune', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = pal.stoneDark;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 1.05, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.022;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.64, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r * 0.30, cy + Math.sin(a) * r * 0.30);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.28,
        metalness: 0.26,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunstone_gold;
        const g = rHex(applied.accentColor, p.glow);
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_shrine_roof) matByName.mat_shrine_roof.color.set(p.roof);
        if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
        if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
        if (matByName.mat_shrine_timber) matByName.mat_shrine_timber.color.set(p.timber);
        if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
        if (matByName.mat_shrine_core) {
            matByName.mat_shrine_core.color.set(g);
            setDayEmissive(matByName.mat_shrine_core, g, 0.45);
            setNightEmissive(matByName.mat_shrine_core, g, 1.55);
        }
        if (matByName.mat_shrine_flame) {
            matByName.mat_shrine_flame.color.set(f);
            setDayEmissive(matByName.mat_shrine_flame, f, 0.40);
            setNightEmissive(matByName.mat_shrine_flame, f, 1.50);
        }
        if (matByName.mat_shrine_apse_rune) {
            setDayEmissive(matByName.mat_shrine_apse_rune, g, 0.15);
            setNightEmissive(matByName.mat_shrine_apse_rune, g, 0.95);
        }
        if (matByName.mat_shrine_bowl_rune) {
            setDayEmissive(matByName.mat_shrine_bowl_rune, g, 0.20);
            setNightEmissive(matByName.mat_shrine_bowl_rune, g, 1.15);
        }
    });

    // 1. Stepped Plinth, Dais & Front Processional Stairs
    const plinthMesh = markNamedPart(makeMesh(
        'shrine_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.38, 0.97),
        matStoneDark
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const daisBaseY = L.plinthH - 0.02 * S;
    const daisTopY = daisBaseY + L.daisH;
    const daisMesh = markNamedPart(makeMesh(
        'shrine_dais_tier',
        makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.07 * S, 2, 2.42, 0.96),
        matStone
    ));
    daisMesh.position.set(0, daisBaseY + L.daisH * 0.5, -0.06 * S);
    animGroup.add(daisMesh);

    const stairFrontZ = L.daisD * 0.5 - 0.06 * S;
    const step1 = makeMesh('shrine_step_lower', makeRoundedBox(L.stairW + 0.14 * S, L.plinthH * 0.92, 0.42 * S, 0.03 * S, 2, 2.45), matStone);
    step1.position.set(0, L.plinthH * 0.46, stairFrontZ + 0.36 * S);
    const step2 = makeMesh('shrine_step_upper', makeRoundedBox(L.stairW, L.daisH * 0.84, 0.34 * S, 0.03 * S, 2, 2.45), matStone);
    step2.position.set(0, daisBaseY + L.daisH * 0.42, stairFrontZ + 0.14 * S);
    animGroup.add(step1, step2);

    const cheekGeo = makeRoundedBox(0.24 * S, daisTopY + 0.14 * S, 0.68 * S, 0.035 * S, 2, 2.45, 0.90);
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.12 * S, 0.05 * S], [0.07 * S, 0.11 * S],
        [0.10 * S, 0.17 * S], [0.03 * S, 0.24 * S], [0, 0.26 * S]
    ], 12));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cx = sx * (L.stairW * 0.5 + 0.15 * S);
        const cz = stairFrontZ + 0.24 * S;
        const cheek = makeMesh(`stair_cheek_${tag}`, cheekGeo, matStoneDark);
        cheek.position.set(cx, (daisTopY + 0.14 * S) * 0.5, cz);
        const fin = makeMesh(`stair_finial_${tag}`, finialGeo, matBrass);
        fin.position.set(cx, daisTopY + 0.12 * S, cz + 0.10 * S);
        animGroup.add(cheek, fin);
    }
    cheekGeo.dispose();
    finialGeo.dispose();

    // 2. Rear Sanctuary Apse Wall, Recessed Rune Tablet, Buttresses & Flared Canopy
    const apseZ = -L.daisD * 0.5 + 0.34 * S;
    const apseWall = markNamedPart(makeMesh(
        'shrine_apse_wall',
        makeRoundedBox(L.apseW, L.apseH, L.apseD, 0.06 * S, 2, 2.45, 0.92),
        matStone
    ));
    apseWall.position.set(0, daisTopY + L.apseH * 0.5 - 0.02 * S, apseZ);
    animGroup.add(apseWall);

    const apseCrown = makeMesh(
        'shrine_apse_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.apseW + 0.20 * S, 0.22 * S, L.apseD + 0.16 * S, 0.04 * S, 2, 2.5)),
        matStoneDark
    );
    apseCrown.position.set(0, daisTopY + L.apseH + 0.06 * S, apseZ);
    animGroup.add(apseCrown);

    const tabletD = 0.16 * S;
    const apseTablet = markNamedPart(makeMesh(
        'shrine_apse_tablet',
        makeRecessedPanel(1.12 * S, 1.24 * S, tabletD, 0.10 * S, 0.09 * S, 0.02 * S),
        matStoneDark
    ));
    apseTablet.position.set(0, daisTopY + L.apseH * 0.54, apseZ + L.apseD * 0.5 + tabletD * 0.5 - 0.025 * S);
    animGroup.add(apseTablet);

    mountSurfaceDecal('shrine_apse_rune_decal', apseTablet, apseRuneMat, [0.84 * S, 0.96 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.09 * S,
        surfaceOffset: 0.006 * S,
        parent: animGroup
    });

    const buttressGeo = makeRoundedBox(0.28 * S, L.apseH * 0.82, 0.34 * S, 0.04 * S, 2, 2.45, 0.84);
    for (const [bi, bx] of [[-1, -L.apseW * 0.36], [0, 0], [1, L.apseW * 0.36]]) {
        const tag = bi < 0 ? 'r' : (bi > 0 ? 'l' : 'c');
        const but = makeMesh(`apse_buttress_${tag}`, buttressGeo, matStoneDark);
        but.position.set(bx, daisTopY + L.apseH * 0.40, apseZ - L.apseD * 0.5 - 0.10 * S);
        animGroup.add(but);
    }
    buttressGeo.dispose();

    const canopyY = daisTopY + L.apseH + 0.14 * S;
    const canopyW = L.apseW + 0.72 * S;
    const canopyD = 1.26 * S;
    const canopyPitchH = 0.74 * S;
    const apseRoof = markNamedPart(makeMesh(
        'shrine_apse_canopy',
        makeFlaredRoof(canopyW, canopyPitchH, canopyD, 0.13 * S, 0.09 * S, { ridgeAxis: 'x' }),
        matRoof
    ));
    apseRoof.position.set(0, canopyY, apseZ + 0.08 * S);
    animGroup.add(apseRoof);

    const ridgeOrnament = makeMesh(
        'shrine_canopy_ridge',
        bakeConvexEdgeHighlight(makeRoundedBox(canopyW + 0.14 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.5)),
        matBrass
    );
    ridgeOrnament.position.set(0, canopyY + canopyPitchH + 0.04 * S, apseZ + 0.08 * S);
    animGroup.add(ridgeOrnament);

    // 3. Central Hero Altar Pedestal, Cloth Runner & Ceremonial Rune Basin
    const altarZ = 0.06 * S;
    const altarBaseH = 0.24 * S;
    const altarBase = markNamedPart(makeMesh(
        'altar_pedestal_base',
        makeRoundedBox(L.altarW + 0.18 * S, altarBaseH, L.altarD + 0.18 * S, 0.04 * S, 2, 2.45, 0.94),
        matStoneDark
    ));
    altarBase.position.set(0, daisTopY + altarBaseH * 0.5 - 0.02 * S, altarZ);
    animGroup.add(altarBase);

    const altarShaftH = L.altarH - altarBaseH - 0.18 * S;
    const altarShaft = makeMesh(
        'altar_pedestal_shaft',
        makeRoundedBox(L.altarW * 0.84, altarShaftH, L.altarD * 0.82, 0.045 * S, 2, 2.45, 0.93),
        matStone
    );
    altarShaft.position.set(0, daisTopY + altarBaseH + altarShaftH * 0.5 - 0.03 * S, altarZ);
    animGroup.add(altarShaft);

    const altarSlabY = daisTopY + L.altarH - 0.10 * S;
    const altarSlab = markNamedPart(makeMesh(
        'altar_table_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.altarW + 0.12 * S, 0.20 * S, L.altarD + 0.12 * S, 0.04 * S, 2, 2.48)),
        matStone
    ));
    altarSlab.position.set(0, altarSlabY, altarZ);
    animGroup.add(altarSlab);

    const altarTrim = makeMesh(
        'altar_brass_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.altarW + 0.18 * S, 0.07 * S, L.altarD + 0.18 * S, 0.02 * S, 2, 2.55)),
        matBrass
    );
    altarTrim.position.set(0, altarSlabY - 0.08 * S, altarZ);
    animGroup.add(altarTrim);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, altarShaftH + 0.04 * S, 0.14 * S, 0.025 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const c = makeMesh(`altar_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
            c.position.set(sx * (L.altarW * 0.42), daisTopY + altarBaseH + altarShaftH * 0.5 - 0.03 * S, altarZ + sz * (L.altarD * 0.41));
            animGroup.add(c);
        }
    }
    cornerGeo.dispose();

    const runnerGeo = makeRoundedBox(0.56 * S, 0.62 * S, L.altarD + 0.20 * S, 0.025 * S, 2, 2.4);
    const altarRunner = makeMesh('altar_cloth_runner', runnerGeo, matCloth);
    altarRunner.position.set(0, altarSlabY - 0.20 * S, altarZ);
    animGroup.add(altarRunner);

    const altarTopY = altarSlabY + 0.10 * S;
    const bowlGeo = makeLatheProfile([
        [0, 0], [L.rBowl * 0.72, 0], [L.rBowl * 0.88, 0.07 * S],
        [L.rBowl, 0.16 * S], [L.rBowl * 0.84, 0.18 * S], [L.rBowl * 0.72, 0.13 * S], [0, 0.13 * S]
    ], 16);
    const altarBowl = markNamedPart(makeMesh('altar_rune_bowl', bowlGeo, matBrass));
    altarBowl.position.set(0, altarTopY - 0.015 * S, altarZ);
    animGroup.add(altarBowl);

    mountSurfaceDecal('altar_bowl_rune_decal', altarBowl, bowlRuneMat, [L.rBowl * 1.38, L.rBowl * 1.38], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // 4. Floating & Rotating Sanctum Relic Core (core_pivot)
    const coreY = altarTopY + 0.76 * S;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, altarZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.07 * S, bobHz: 0.65 }
    });

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.45],
        [L.rCore * 0.78, -L.rCore * 0.25],
        [L.rCore * 0.92, L.rCore * 0.22],
        [0, L.rCore * 1.55]
    ], 6)));
    const coreCrystal = markNamedPart(makeMesh('altar_relic_crystal', coreCrystalGeo, matCore));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const haloPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        haloPts.push([Math.cos(a) * L.rHalo, Math.sin(a) * L.rHalo * 0.34, Math.sin(a) * L.rHalo]);
    }
    const haloMesh = makeMesh(
        'altar_astrolabe_halo',
        bakeConvexEdgeHighlight(makeTaperedTube(haloPts, 0.032 * S, 24, 8, { closed: true, profile: 'round' })),
        matBrass
    );
    haloMesh.userData.allowFloat = true;
    corePivot.add(haloMesh);

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.11 * S], [0.065 * S, 0], [0, 0.13 * S]
    ], 5)));
    for (const sx of [-1, 1]) {
        const shard = makeMesh(`altar_orbit_shard_${sx > 0 ? 'l' : 'r'}`, shardGeo, matCore);
        shard.position.set(sx * (L.rHalo * 0.98), sx * 0.12 * S, 0);
        shard.rotation.z = sx * -0.25;
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // 5. Perimeter Sanctum Pillars & Overhead Architrave Beams (pillarCount = 2 | 4 | 6)
    const pHalfX = L.daisW * 0.5 - L.rPillar - 0.14 * S;
    const pRearZ = apseZ + 0.16 * S;
    const pFrontZ = L.daisD * 0.5 - L.rPillar - 0.24 * S;
    const pMidZ = (pRearZ + pFrontZ) * 0.5;
    const pillarCoords = pillarCount === 2
        ? [[-pHalfX, pRearZ], [pHalfX, pRearZ]]
        : (pillarCount === 4
            ? [[-pHalfX, pRearZ], [pHalfX, pRearZ], [-pHalfX, pFrontZ], [pHalfX, pFrontZ]]
            : [[-pHalfX, pRearZ], [pHalfX, pRearZ], [-pHalfX, pMidZ], [pHalfX, pMidZ], [-pHalfX, pFrontZ], [pHalfX, pFrontZ]]);

    const pBaseGeo = makeRoundedBox(L.rPillar * 2.4, 0.24 * S, L.rPillar * 2.4, 0.03 * S, 2, 2.45, 0.92);
    const pShaftGeo = makeRoundedBox(L.rPillar * 1.72, L.pillarH - 0.44 * S, L.rPillar * 1.72, 0.05 * S, 2, 2.42, 0.90);
    const pCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 2.02, 0.10 * S, L.rPillar * 2.02, 0.025 * S, 2, 2.5));
    const pCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 2.48, 0.22 * S, L.rPillar * 2.48, 0.035 * S, 2, 2.48));
    const pTopY = daisTopY + L.pillarH - 0.04 * S;

    for (let i = 0; i < pillarCoords.length; i++) {
        const [px, pz] = pillarCoords[i];
        const pb = makeMesh(`shrine_pillar_base_${i + 1}`, pBaseGeo, matStoneDark);
        pb.position.set(px, daisTopY + 0.10 * S, pz);
        const ps = markNamedPart(makeMesh(`shrine_pillar_shaft_${i + 1}`, pShaftGeo, matStone));
        ps.position.set(px, daisTopY + 0.20 * S + (L.pillarH - 0.44 * S) * 0.5, pz);
        const pc = makeMesh(`shrine_pillar_collar_${i + 1}`, pCollarGeo, matBrass);
        pc.position.set(px, pTopY - 0.22 * S, pz);
        const pcap = makeMesh(`shrine_pillar_cap_${i + 1}`, pCapGeo, matStoneDark);
        pcap.position.set(px, pTopY - 0.06 * S, pz);
        animGroup.add(pb, ps, pc, pcap);
    }
    pBaseGeo.dispose();
    pShaftGeo.dispose();
    pCollarGeo.dispose();
    pCapGeo.dispose();

    if (pillarCount >= 4) {
        const beamLenZ = Math.abs(pFrontZ - pRearZ) + L.rPillar * 1.6;
        const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, beamLenZ, 0.035 * S, 2, 2.48));
        for (const sx of [-1, 1]) {
            const beam = makeMesh(`shrine_architrave_${sx > 0 ? 'l' : 'r'}`, beamGeo, matStone);
            beam.position.set(sx * pHalfX, pTopY + 0.14 * S, (pRearZ + pFrontZ) * 0.5);
            animGroup.add(beam);
        }
        beamGeo.dispose();
    }

    // 6. Optional Twin Front Braziers + Asymmetric Left Faction Banner & Right Rune Stele
    if (hasBraziersAndBanner) {
        const brX = Math.min(L.plinthW * 0.5 - L.rBrazier - 0.16 * S, L.stairW * 0.5 + 0.72 * S);
        const brZ = Math.min(L.plinthD * 0.5 - L.rBrazier - 0.16 * S, stairFrontZ + 0.20 * S);
        const brazierStandGeo = makeLatheProfile([
            [0, 0], [L.rBrazier * 0.92, 0], [L.rBrazier * 0.78, 0.10 * S],
            [L.rBrazier * 0.44, 0.46 * S], [L.rBrazier * 0.64, 0.58 * S], [0, 0.58 * S]
        ], 12);
        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [L.rBrazier * 0.52, 0], [L.rBrazier * 1.02, 0.16 * S],
            [L.rBrazier * 1.08, 0.24 * S], [L.rBrazier * 0.88, 0.24 * S], [0, 0.10 * S]
        ], 12);
        const flameGeo = makeFaceted(makeLatheProfile([
            [0, 0], [L.rBrazier * 0.56, 0.08 * S], [L.rBrazier * 0.42, 0.24 * S], [0, 0.46 * S]
        ], 6));

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bStand = markNamedPart(makeMesh(`brazier_stand_${tag}`, brazierStandGeo, matStoneDark));
            bStand.position.set(sx * brX, L.plinthH - 0.02 * S, brZ);
            const bBowl = makeMesh(`brazier_bowl_${tag}`, brazierBowlGeo, matBrass);
            bBowl.position.set(sx * brX, L.plinthH + 0.54 * S, brZ);
            const bFlame = makeMesh(`brazier_flame_${tag}`, flameGeo, matFlame, false);
            bFlame.position.set(sx * brX, L.plinthH + 0.64 * S, brZ);
            animGroup.add(bStand, bBowl, bFlame);
        }
        brazierStandGeo.dispose();
        brazierBowlGeo.dispose();
        flameGeo.dispose();

        // Hero Asymmetric Left (+X) Faction Banner with Skinned Cloth
        const poleX = L.plinthW * 0.5 - 0.34 * S;
        const poleZ = -0.32 * S;
        const poleH = 3.25 * S;
        const bannerPole = markNamedPart(makeMesh(
            'shrine_banner_pole',
            makeLatheProfile([[0, 0], [0.065 * S, 0], [0.048 * S, poleH], [0, poleH]], 10),
            matTimber
        ));
        bannerPole.position.set(poleX, L.plinthH - 0.02 * S, poleZ);
        animGroup.add(bannerPole);

        const poleFinial = makeMesh(
            'shrine_banner_finial',
            bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.085 * S, 0.08 * S], [0.04 * S, 0.16 * S], [0, 0.26 * S]], 10)),
            matBrass
        );
        poleFinial.position.set(poleX, L.plinthH + poleH - 0.04 * S, poleZ);
        animGroup.add(poleFinial);

        const crossY = L.plinthH + poleH - 0.34 * S;
        makeStrutBetween('shrine_banner_crossbar', [poleX, crossY, poleZ], [poleX, crossY, poleZ + 0.78 * S], 0.03 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [poleX, crossY - 0.02 * S, poleZ + 0.40 * S], {
            role: 'flag_sway',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const flagGeo = makeSubdividedSheet(0.68 * S, 1.32 * S, 0.018 * S, {
            segX: 5,
            segY: 8,
            topWidthRatio: 1.0,
            bottomWidthRatio: 0.76,
            pleatAmp: 0.025 * S,
            pleatCount: 2,
            centered: false
        });
        flagGeo.rotateY(Math.PI * 0.5);
        const flagRig = bindAutoSkinByAxis('shrine_faction_banner', flagGeo, matCloth, {
            boneCount: 3,
            bonePrefix: 'flag',
            axis: 'y',
            invert: true,
            pinRoot: true,
            parent: flagPivot,
            shadow: true
        });
        flagRig.mesh.receiveShadow = false;
        flagGeo.dispose();

        // Hero Asymmetric Right (-X) Ancient Rune Stele
        const steleX = -(L.plinthW * 0.5 - 0.38 * S);
        const steleZ = -0.36 * S;
        const steleBase = makeMesh('rune_stele_base', makeRoundedBox(0.56 * S, 0.20 * S, 0.42 * S, 0.03 * S, 2, 2.45), matStoneDark);
        steleBase.position.set(steleX, L.plinthH + 0.08 * S, steleZ);
        const steleSlab = markNamedPart(makeMesh('rune_stele_slab', makeRoundedBox(0.44 * S, 1.42 * S, 0.22 * S, 0.04 * S, 2, 2.42, 0.80), matStone));
        steleSlab.position.set(steleX, L.plinthH + 0.84 * S, steleZ);
        steleSlab.rotation.y = 0.24;
        steleSlab.rotation.z = 0.04;
        animGroup.add(steleBase, steleSlab);

        mountSurfaceDecal('rune_stele_emblem', steleSlab, apseRuneMat, [0.28 * S, 0.78 * S], {
            face: '+z',
            surfaceOffset: 0.006 * S,
            parent: animGroup
        });
    }

    // 7. Vinyl-Chibi Moss & Shrub Accents Clamped Inside Plinth Footprint
    const shrubGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15 });
    const shrubSpots = [
        [L.plinthW * 0.5 - 0.34 * S, -L.plinthD * 0.5 + 0.34 * S, 1.0],
        [-(L.plinthW * 0.5 - 0.36 * S), -L.plinthD * 0.5 + 0.34 * S, 0.88],
        [-(L.plinthW * 0.5 - 0.36 * S), L.plinthD * 0.5 - 0.36 * S, 0.78]
    ];
    for (let si = 0; si < shrubSpots.length; si++) {
        const [sx, sz, sc] = shrubSpots[si];
        const bush = makeMesh(`shrine_moss_clump_${si + 1}`, shrubGeo, matMoss);
        bush.position.set(sx, L.plinthH + 0.09 * S * sc, sz);
        bush.scale.set(sc, sc, sc);
        bush.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(bush);
    }
    shrubGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.02 * S, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, canopyY + canopyPitchH + 0.14 * S, apseZ + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });
    addSocket('tabletop_center', animGroup, [0, altarTopY + 0.16 * S, altarZ], [0, 0, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
    });

    addAutoCollider([plinthMesh, daisMesh], { name: 'col_shrine_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([apseWall, apseRoof], { name: 'col_shrine_apse', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([altarBase, altarSlab], { name: 'col_shrine_altar', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
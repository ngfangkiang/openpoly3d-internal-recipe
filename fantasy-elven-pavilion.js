// Asset: fantasy_elven_pavilion | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Open-air hexagonal elven moonstone pavilion with flared lotus/tiered canopy, starlight basin, and blossom tree.

export const meta = {
    id: 'fantasy_elven_pavilion',
    name: 'Fantasy Elven Pavilion',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'pavilion', 'gazebo', 'elven', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonstone_emerald', options: ['moonstone_emerald', 'sunlit_gold', 'twilight_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pavilionRadius: { type: 'number', group: 'proportion', default: 2.15, min: 1.85, max: 2.55, step: 0.1 },
        roofStyle: { type: 'select', group: 'structure', default: 'lotus_spire', options: ['lotus_spire', 'tiered_canopy'] },
        hasLanternsAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moonstone Lotus Pavilion',
            values: { colorway: 'moonstone_emerald', accentColor: '', pavilionRadius: 2.15, roofStyle: 'lotus_spire', hasLanternsAndVines: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Glade Shrine',
            values: { colorway: 'moonstone_emerald', accentColor: '', pavilionRadius: 1.85, roofStyle: 'lotus_spire', hasLanternsAndVines: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sunlit Council Canopy',
            values: { colorway: 'sunlit_gold', accentColor: '', pavilionRadius: 2.55, roofStyle: 'tiered_canopy', hasLanternsAndVines: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Night Gazebo',
            values: { colorway: 'twilight_amethyst', accentColor: '#00E5FF', pavilionRadius: 2.25, roofStyle: 'lotus_spire', hasLanternsAndVines: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Tiered Belvedere',
            values: { colorway: 'sunlit_gold', accentColor: '#FF9E2C', pavilionRadius: 2.35, roofStyle: 'tiered_canopy', hasLanternsAndVines: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elven_moonwell_fountain', 'elven_archway_gate', 'elven_crystal_lantern_post', 'elven_silver_birch_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeStrutBetween, makeBranchingTree,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonstone_emerald', 'sunlit_gold', 'twilight_amethyst'], 'moonstone_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pavilionRadius = clamp(options.pavilionRadius, 1.85, 2.55, 2.15);
    const roofStyle = pick(options.roofStyle, ['lotus_spire', 'tiered_canopy'], 'lotus_spire');
    const hasLanternsAndVines = options.hasLanternsAndVines !== undefined ? Boolean(options.hasLanternsAndVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pavilionRadius, roofStyle, hasLanternsAndVines, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonstone_emerald: { marble: '#F3EFE6', plinth: '#7C8691', roof: '#2E7D6B', brass: '#D8AD54', bark: '#C8BFA8', foliage: '#62B87A', blossom: '#F6C2D2', glow: '#00E5FF' },
        sunlit_gold: { marble: '#F8F2E4', plinth: '#8C8478', roof: '#C48B3B', brass: '#E2B857', bark: '#B59B7A', foliage: '#68AF55', blossom: '#FFE194', glow: '#FF9E2C' },
        twilight_amethyst: { marble: '#ECE8F4', plinth: '#6B6E82', roof: '#5C4B8A', brass: '#D6B668', bark: '#A6A0B8', foliage: '#4E8D86', blossom: '#D7A1F9', glow: '#84E8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.moonstone_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rOuter = pavilionRadius * S;
    const plinthH = 0.22 * S;
    const daisH = 0.24 * S;
    const daisTopY = plinthH + daisH - 0.02 * S;
    const colH = 2.68 * S;
    const eaveY = daisTopY + colH - 0.04 * S;
    const roofH = (roofStyle === 'tiered_canopy' ? 2.45 : 2.25) * S;

    const L = strictLayout({
        S,
        rOuter,
        rPlinthBase: rOuter + 0.62 * S,
        rDais: rOuter + 0.14 * S,
        rColRing: rOuter * 0.84,
        rColShaft: 0.125 * S,
        plinthH,
        daisH,
        daisTopY,
        colH,
        eaveY,
        roofH,
        spireBaseY: eaveY + roofH,
        spireTopY: eaveY + roofH + 0.92 * S,
        basinTopY: daisTopY + 0.96 * S
    });

    const matMarble = makeMat('mat_elven_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.82, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matPlinth = makeMat('mat_elven_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matRoof = makeMat('mat_elven_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.34, metalness: 0.14, microKind: 'roof_tiles'
    });
    const matBrass = makeMat('mat_elven_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBark = makeMat('mat_elven_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matFoliage = makeMat('mat_elven_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.52, metalness: 0.02
    });
    const matBlossom = makeMat('mat_elven_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.48, metalness: 0.02
    });
    const matGlow = makeMat('mat_elven_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonstone_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_marble) matByName.mat_elven_marble.color.set(p.marble);
        if (matByName.mat_elven_plinth) matByName.mat_elven_plinth.color.set(p.plinth);
        if (matByName.mat_elven_roof) matByName.mat_elven_roof.color.set(p.roof);
        if (matByName.mat_elven_brass) matByName.mat_elven_brass.color.set(p.brass);
        if (matByName.mat_elven_bark) matByName.mat_elven_bark.color.set(p.bark);
        if (matByName.mat_elven_foliage) matByName.mat_elven_foliage.color.set(p.foliage);
        if (matByName.mat_elven_blossom) matByName.mat_elven_blossom.color.set(p.blossom);
        if (matByName.mat_elven_glow) {
            matByName.mat_elven_glow.color.set(g);
            setDayEmissive(matByName.mat_elven_glow, g, 0.26);
            setNightEmissive(matByName.mat_elven_glow, g, 1.55);
        }
    });

    // 1. Stepped Garden Plinth & Marble Dais
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthBase, 0],
        [L.rPlinthBase * 0.99, L.plinthH * 0.72],
        [L.rPlinthBase * 0.95, L.plinthH],
        [0, L.plinthH]
    ], 16);
    const plinth = markNamedPart(makeMesh('elven_garden_plinth', plinthGeo, matPlinth));
    animGroup.add(plinth);

    const daisGeo = makeLatheProfile([
        [0, 0],
        [L.rDais + 0.04 * S, 0],
        [L.rDais + 0.02 * S, L.daisH * 0.35],
        [L.rDais, L.daisH * 0.85],
        [L.rDais - 0.04 * S, L.daisH],
        [0, L.daisH]
    ], 12);
    const dais = markNamedPart(makeMesh('elven_marble_dais', daisGeo, matMarble));
    dais.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(dais);

    const mosaicDiscGeo = makeLatheProfile([
        [0, 0],
        [L.rColRing * 0.62, 0],
        [L.rColRing * 0.60, 0.018 * S],
        [0, 0.018 * S]
    ], 16);
    const mosaicDisc = makeMesh('elven_floor_mosaic_disc', mosaicDiscGeo, matBrass);
    mosaicDisc.position.set(0, L.daisTopY - 0.004 * S, 0);
    animGroup.add(mosaicDisc);

    const filigreeMat = makeCanvasDecal('mat_elven_filigree_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.marble, primaryColor: pal.brass, accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
    const mosaicDiam = L.rColRing * 1.12;
    mountSurfaceDecal('elven_floor_mosaic_decal', mosaicDisc, filigreeMat, [mosaicDiam, mosaicDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // Front Entry Stairs (strictly inside plinth radius, non-overlapping stepped slabs)
    const stepW = 1.24 * S;
    const stepTopZ = L.rDais + 0.08 * S;
    const stepBotZ = Math.min(L.rPlinthBase - 0.24 * S, L.rDais + 0.34 * S);
    const stepTop = markNamedPart(makeMesh('elven_step_upper', makeRoundedBox(stepW, 0.14 * S, 0.30 * S, 0.03 * S, 2, 2.4), matMarble));
    stepTop.position.set(0, L.plinthH + 0.15 * S, stepTopZ);
    const stepBot = makeMesh('elven_step_lower', makeRoundedBox(stepW + 0.16 * S, 0.12 * S, 0.30 * S, 0.03 * S, 2, 2.4), matMarble);
    stepBot.position.set(0, L.plinthH + 0.05 * S, stepBotZ);
    animGroup.add(stepTop, stepBot);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, 0.56 * S, 0.03 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`elven_stair_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matMarble);
        cheek.position.set(sgn * (stepW * 0.5 + 0.12 * S), L.plinthH + 0.13 * S, (stepTopZ + stepBotZ) * 0.5);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 2. Hexagonal Sculpted Columns, Pointed Elven Arches & Balustrades
    const colCount = 6;
    const colAngles = [];
    const colPositions = [];
    for (let i = 0; i < colCount; i++) {
        const ang = (i + 0.5) * (Math.PI * 2 / colCount);
        colAngles.push(ang);
        colPositions.push([Math.sin(ang) * L.rColRing, Math.cos(ang) * L.rColRing]);
    }

    const rCol = L.rColShaft;
    const colGeo = makeLatheProfile([
        [0, 0],
        [rCol * 1.65, 0],
        [rCol * 1.55, 0.12 * S],
        [rCol * 1.18, 0.22 * S],
        [rCol * 1.05, 0.38 * S],
        [rCol * 0.92, L.colH * 0.52],
        [rCol * 1.02, L.colH * 0.56],
        [rCol * 0.86, L.colH * 0.86],
        [rCol * 1.38, L.colH * 0.94],
        [rCol * 1.56, L.colH],
        [0, L.colH]
    ], 10);

    const colRingGeo = makeLatheProfile([
        [0, 0],
        [rCol * 1.14, 0],
        [rCol * 1.20, 0.05 * S],
        [rCol * 1.14, 0.10 * S],
        [0, 0.10 * S]
    ], 10);

    for (let i = 0; i < colCount; i++) {
        const [cx, cz] = colPositions[i];
        const col = markNamedPart(makeMesh(`elven_column_${i + 1}`, colGeo, matMarble));
        col.position.set(cx, L.daisTopY - 0.02 * S, cz);
        const ring = makeMesh(`elven_col_brass_ring_${i + 1}`, colRingGeo, matBrass);
        ring.position.set(cx, L.daisTopY + L.colH * 0.50, cz);
        animGroup.add(col, ring);
    }
    colGeo.dispose();
    colRingGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.16 * S, 0.04 * S, 2, 2.4));
    const balusterGeo = makeLatheProfile([
        [0, 0],
        [0.055 * S, 0],
        [0.042 * S, 0.22 * S],
        [0.060 * S, 0.36 * S],
        [0.040 * S, 0.52 * S],
        [0.055 * S, 0.62 * S],
        [0, 0.62 * S]
    ], 8);

    let frontKeystoneMesh = null;
    for (let i = 0; i < colCount; i++) {
        const j = (i + 1) % colCount;
        const [ax, az] = colPositions[i];
        const [bx, bz] = colPositions[j];
        const mx = (ax + bx) * 0.5;
        const mz = (az + bz) * 0.5;
        const bayAngle = Math.atan2(mx, mz);

        // Sweeping pointed arch rib connecting adjacent capitals
        const archStartY = L.daisTopY + L.colH * 0.78;
        const archApexY = L.eaveY - 0.04 * S;
        const archPts = [
            [ax, archStartY, az],
            [ax * 0.72 + mx * 0.28, archStartY + 0.34 * S, az * 0.72 + mz * 0.28],
            [mx, archApexY, mz],
            [bx * 0.72 + mx * 0.28, archStartY + 0.34 * S, bz * 0.72 + mz * 0.28],
            [bx, archStartY, bz]
        ];
        const archGeo = makeTaperedTube(archPts, [0.065 * S, 0.055 * S, 0.072 * S, 0.055 * S, 0.065 * S], 14, 8, { profile: 'd_trim' });
        const archMesh = makeMesh(`elven_arch_rib_${i + 1}`, archGeo, matBrass);
        animGroup.add(archMesh);

        const keystone = makeMesh(`elven_arch_keystone_${i + 1}`, keystoneGeo, matBrass);
        keystone.position.set(mx, archApexY - 0.02 * S, mz);
        keystone.rotation.y = bayAngle;
        animGroup.add(keystone);

        // Bay i === 5 connects col 5 (330 deg) and col 0 (30 deg): the +Z front entry archway
        if (i === 5) {
            frontKeystoneMesh = keystone;
        } else {
            const dx = bx - ax;
            const dz = bz - az;
            const span = Math.hypot(dx, dz) - rCol * 2.1;
            const railRotY = Math.atan2(dx, dz);

            const topRail = makeMesh(`elven_balustrade_top_${i + 1}`, makeRoundedBox(0.13 * S, 0.10 * S, span, 0.025 * S, 1, 2.4), matMarble);
            topRail.position.set(mx, L.daisTopY + 0.68 * S, mz);
            topRail.rotation.y = railRotY;

            const botRail = makeMesh(`elven_balustrade_bot_${i + 1}`, makeRoundedBox(0.15 * S, 0.10 * S, span, 0.025 * S, 1, 2.4), matMarble);
            botRail.position.set(mx, L.daisTopY + 0.05 * S, mz);
            botRail.rotation.y = railRotY;

            animGroup.add(topRail, botRail);

            for (const frac of [0.30, 0.50, 0.70]) {
                const bxPos = ax + dx * frac;
                const bzPos = az + dz * frac;
                const bal = makeMesh(`elven_baluster_${i + 1}_${Math.round(frac * 10)}`, balusterGeo, matMarble);
                bal.position.set(bxPos, L.daisTopY + 0.06 * S, bzPos);
                animGroup.add(bal);
            }
        }
    }
    keystoneGeo.dispose();
    balusterGeo.dispose();

    if (frontKeystoneMesh) {
        const crestPlaque = makeMesh('elven_front_crest_plaque', makeLatheProfile([
            [0, 0], [0.26 * S, 0], [0.24 * S, 0.06 * S], [0, 0.06 * S]
        ], 14), matBrass);
        crestPlaque.rotation.x = Math.PI * 0.5;
        crestPlaque.position.set(0, L.eaveY - 0.02 * S, L.rColRing * Math.cos(Math.PI / 6) + 0.08 * S);
        animGroup.add(crestPlaque);
        mountSurfaceDecal('elven_front_crest_decal', crestPlaque, filigreeMat, [0.42 * S, 0.42 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, parent: animGroup
        });
    }

    // 3. Sweeping Elven Roof Canopy & Crown Spire
    const rEave = L.rOuter * 1.12;
    const eaveCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rColRing * 1.06, 0],
        [rEave, 0.16 * S],
        [rEave * 0.96, 0.24 * S],
        [L.rColRing * 0.92, 0.24 * S],
        [0, 0.18 * S]
    ], 12);
    const eaveCollar = markNamedPart(makeMesh('elven_eave_collar', eaveCollarGeo, matMarble));
    eaveCollar.position.set(0, L.eaveY - 0.04 * S, 0);
    animGroup.add(eaveCollar);

    const eaveTrimGeo = makeLatheProfile([
        [0, 0],
        [rEave + 0.03 * S, 0],
        [rEave + 0.04 * S, 0.07 * S],
        [rEave - 0.04 * S, 0.09 * S],
        [0, 0.06 * S]
    ], 12);
    const eaveTrim = makeMesh('elven_eave_brass_trim', eaveTrimGeo, matBrass);
    eaveTrim.position.set(0, L.eaveY + 0.12 * S, 0);
    animGroup.add(eaveTrim);

    if (roofStyle === 'lotus_spire') {
        const domeGeo = makeLatheProfile([
            [0, 0],
            [rEave * 1.02, 0],
            [rEave * 0.90, L.roofH * 0.14],
            [rEave * 0.68, L.roofH * 0.36],
            [rEave * 0.44, L.roofH * 0.60],
            [rEave * 0.24, L.roofH * 0.80],
            [rEave * 0.12, L.roofH * 0.94],
            [0.10 * S, L.roofH],
            [0, L.roofH]
        ], 12);
        const domeMesh = markNamedPart(makeMesh('elven_lotus_dome', domeGeo, matRoof));
        domeMesh.position.set(0, L.eaveY + 0.16 * S, 0);
        animGroup.add(domeMesh);

        for (let i = 0; i < colCount; i++) {
            const ang = colAngles[i];
            const sx = Math.sin(ang);
            const sz = Math.cos(ang);
            const ribPts = [
                [sx * rEave * 1.04, L.eaveY + 0.15 * S, sz * rEave * 1.04],
                [sx * rEave * 0.91, L.eaveY + 0.16 * S + L.roofH * 0.16, sz * rEave * 0.91],
                [sx * rEave * 0.68, L.eaveY + 0.16 * S + L.roofH * 0.38, sz * rEave * 0.68],
                [sx * rEave * 0.43, L.eaveY + 0.16 * S + L.roofH * 0.62, sz * rEave * 0.43],
                [sx * rEave * 0.22, L.eaveY + 0.16 * S + L.roofH * 0.82, sz * rEave * 0.22],
                [sx * 0.11 * S, L.eaveY + 0.16 * S + L.roofH * 0.98, sz * 0.11 * S]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.068 * S, 0.060 * S, 0.052 * S, 0.044 * S, 0.036 * S, 0.028 * S], 12, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`elven_roof_rib_${i + 1}`, ribGeo, matBrass));
        }
    } else {
        const lowerTierH = L.roofH * 0.44;
        const lowerGeo = makeLatheProfile([
            [0, 0],
            [rEave * 1.04, 0],
            [rEave * 0.88, lowerTierH * 0.32],
            [rEave * 0.66, lowerTierH * 0.72],
            [rEave * 0.54, lowerTierH],
            [0, lowerTierH]
        ], 12);
        const lowerMesh = markNamedPart(makeMesh('elven_canopy_lower_tier', lowerGeo, matRoof));
        lowerMesh.position.set(0, L.eaveY + 0.16 * S, 0);
        animGroup.add(lowerMesh);

        const drumH = L.roofH * 0.22;
        const drumY = L.eaveY + 0.16 * S + lowerTierH - 0.03 * S;
        const drumGeo = makeLatheProfile([
            [0, 0],
            [rEave * 0.48, 0],
            [rEave * 0.46, drumH],
            [0, drumH]
        ], 12);
        const drumMesh = makeMesh('elven_clerestory_drum', drumGeo, matMarble);
        drumMesh.position.set(0, drumY, 0);
        animGroup.add(drumMesh);

        const drumGlowGeo = makeLatheProfile([
            [0, 0],
            [rEave * 0.495, 0],
            [rEave * 0.495, drumH * 0.52],
            [0, drumH * 0.52]
        ], 12);
        const drumGlow = makeMesh('elven_clerestory_glow', drumGlowGeo, matGlow, false);
        drumGlow.position.set(0, drumY + drumH * 0.24, 0);
        animGroup.add(drumGlow);

        const upperTierY = drumY + drumH - 0.03 * S;
        const upperTierH = L.roofH * 0.40;
        const upperGeo = makeLatheProfile([
            [0, 0],
            [rEave * 0.68, 0],
            [rEave * 0.54, upperTierH * 0.28],
            [rEave * 0.30, upperTierH * 0.68],
            [0.10 * S, upperTierH],
            [0, upperTierH]
        ], 12);
        const upperMesh = markNamedPart(makeMesh('elven_canopy_upper_tier', upperGeo, matRoof));
        upperMesh.position.set(0, upperTierY, 0);
        animGroup.add(upperMesh);

        for (let i = 0; i < colCount; i++) {
            const ang = colAngles[i];
            const sx = Math.sin(ang);
            const sz = Math.cos(ang);
            const lowRib = makeTaperedTube([
                [sx * rEave * 1.05, L.eaveY + 0.16 * S, sz * rEave * 1.05],
                [sx * rEave * 0.80, L.eaveY + 0.16 * S + lowerTierH * 0.45, sz * rEave * 0.80],
                [sx * rEave * 0.54, L.eaveY + 0.16 * S + lowerTierH, sz * rEave * 0.54]
            ], [0.062 * S, 0.050 * S, 0.040 * S], 8, 6, { profile: 'd_trim' });
            const upRib = makeTaperedTube([
                [sx * rEave * 0.69, upperTierY, sz * rEave * 0.69],
                [sx * rEave * 0.44, upperTierY + upperTierH * 0.48, sz * rEave * 0.44],
                [sx * 0.11 * S, upperTierY + upperTierH, sz * 0.11 * S]
            ], [0.050 * S, 0.038 * S, 0.026 * S], 8, 6, { profile: 'd_trim' });
            animGroup.add(
                makeMesh(`elven_lower_rib_${i + 1}`, lowRib, matBrass),
                makeMesh(`elven_upper_rib_${i + 1}`, upRib, matBrass)
            );
        }
    }

    // Crown Spire & Faceted Moonstone Finial
    const spireY = L.eaveY + 0.14 * S + L.roofH;
    const spireBaseGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.16 * S, 0.14 * S],
        [0.09 * S, 0.34 * S],
        [0.15 * S, 0.42 * S],
        [0.08 * S, 0.52 * S],
        [0, 0.54 * S]
    ], 10);
    const spireBase = markNamedPart(makeMesh('elven_crown_spire', spireBaseGeo, matBrass));
    spireBase.position.set(0, spireY, 0);
    animGroup.add(spireBase);

    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [0.11 * S, 0.16 * S],
        [0.07 * S, 0.34 * S],
        [0, 0.46 * S]
    ], 6));
    const spireCrystal = markNamedPart(makeMesh('elven_spire_crystal', crystalGeo, matGlow, false));
    spireCrystal.position.set(0, spireY + 0.46 * S, 0);
    animGroup.add(spireCrystal);

    // 4. Centerpiece Starlight Moonwell Basin
    const basinGeo = makeLatheProfile([
        [0, 0],
        [0.44 * S, 0],
        [0.36 * S, 0.12 * S],
        [0.18 * S, 0.34 * S],
        [0.22 * S, 0.60 * S],
        [0.54 * S, 0.80 * S],
        [0.58 * S, 0.92 * S],
        [0.48 * S, 0.96 * S],
        [0.42 * S, 0.84 * S],
        [0, 0.82 * S]
    ], 12);
    const basin = markNamedPart(makeMesh('elven_moonwell_basin', basinGeo, matMarble));
    basin.position.set(0, L.daisTopY - 0.01 * S, 0);
    animGroup.add(basin);

    const waterGeo = makeLatheProfile([
        [0, 0],
        [0.44 * S, 0],
        [0.44 * S, 0.05 * S],
        [0, 0.05 * S]
    ], 12);
    const waterMesh = makeMesh('elven_moonwell_water', waterGeo, matGlow, false);
    waterMesh.position.set(0, L.daisTopY + 0.84 * S, 0);
    animGroup.add(waterMesh);

    // 5. Hero Asymmetric Element: Silver-Birch Blossom Tree seated inside rear-right plinth
    const treeR = L.rPlinthBase - 0.38 * S;
    const treeAng = -Math.PI * 0.68;
    const treeX = Math.sin(treeAng) * treeR;
    const treeZ = Math.cos(treeAng) * treeR;
    const treeRes = makeBranchingTree('elven_blossom_tree', matBark, {
        trunkHeight: 2.35 * S,
        baseRadius: 0.16 * S,
        rootFlare: 1.65,
        branchCount: 4,
        subBranches: 1,
        lean: 0.22,
        seed: 73
    });
    treeRes.group.position.set(treeX, L.plinthH - 0.04 * S, treeZ);
    treeRes.group.rotation.y = 0.65;
    markNamedPart(treeRes.group);
    animGroup.add(treeRes.group);

    const puffSpecs = [
        [0.0, 2.55, 0.0, 0.72, 1.25, 0.72, 1.15, matBlossom],
        [0.48, 2.30, 0.28, 0.56, 1.18, 0.76, 1.10, matFoliage],
        [-0.42, 2.22, -0.22, 0.58, 1.22, 0.74, 1.08, matBlossom],
        [0.12, 2.86, -0.18, 0.48, 1.15, 0.78, 1.12, matBlossom]
    ];
    for (let p = 0; p < puffSpecs.length; p++) {
        const [px, py, pz, rPuff, sx, sy, sz, pMat] = puffSpecs[p];
        const puff = makeMesh(`elven_tree_canopy_${p + 1}`, makeSmoothBlob(rPuff * S, {
            wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 100 + p * 17
        }), pMat);
        puff.position.set(treeX + px * S, L.plinthH + py * S, treeZ + pz * S);
        animGroup.add(puff);
    }

    // 6. Optional Structure: Hanging Lanterns, Helical Vines, Garden Bench & Plinth Bushes
    if (hasLanternsAndVines) {
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.10 * S, 0.12 * S], [0.04 * S, 0.20 * S], [0, 0.22 * S]
        ], 8);
        const lanternCoreGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0.04 * S], [0.11 * S, 0.18 * S], [0.08 * S, 0.28 * S], [0, 0.30 * S]
        ], 8);

        for (const colIdx of [0, 5]) {
            const [cx, cz] = colPositions[colIdx];
            const dirX = cx / L.rColRing;
            const dirZ = cz / L.rColRing;
            const bY = L.daisTopY + L.colH * 0.80;
            const tipX = cx + dirX * 0.42 * S;
            const tipZ = cz + dirZ * 0.42 * S;
            const tag = colIdx === 0 ? 'l' : 'r';

            makeStrutBetween(`elven_lantern_arm_${tag}`, [cx, bY, cz], [tipX, bY + 0.06 * S, tipZ], 0.028 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`elven_lantern_chain_${tag}`, [tipX, bY + 0.06 * S, tipZ], [tipX, bY - 0.28 * S, tipZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

            const cap = makeMesh(`elven_lantern_cap_${tag}`, lanternCapGeo, matBrass);
            cap.position.set(tipX, bY - 0.36 * S, tipZ);
            const core = makeMesh(`elven_lantern_core_${tag}`, lanternCoreGeo, matGlow, false);
            core.position.set(tipX, bY - 0.62 * S, tipZ);
            animGroup.add(cap, core);
        }
        lanternCapGeo.dispose();
        lanternCoreGeo.dispose();

        // Helical ivy vines wrapping cleanly around the two front columns
        const evalColRadius = (y) => {
            const t = clamp((y - L.daisTopY) / L.colH, 0, 1, 0.5);
            return rCol * (1.06 - 0.14 * t);
        };
        const blossomBudGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.1 });
        for (const colIdx of [0, 5]) {
            const [cx, cz] = colPositions[colIdx];
            const tag = colIdx === 0 ? 'l' : 'r';
            const vineGeo = wrapRibbonOnSurface(evalColRadius, 0.24 * S, L.colH * 0.82, {
                turns: 2.2, samples: 28, thickness: 0.028 * S, width: 0.055 * S, embed: 0.008 * S,
                startDeg: colIdx === 0 ? 20 : 160, profile: 'round'
            });
            const vine = makeMesh(`elven_column_vine_${tag}`, vineGeo, matFoliage);
            vine.position.set(cx, L.daisTopY, cz);
            animGroup.add(vine);

            for (let b = 0; b < 2; b++) {
                const by = L.daisTopY + (0.75 + b * 0.95) * S;
                const bAng = (colIdx === 0 ? 0.5 : 2.6) + b * 1.8;
                const bud = makeMesh(`elven_vine_blossom_${tag}_${b + 1}`, blossomBudGeo, matBlossom);
                bud.position.set(cx + Math.cos(bAng) * (rCol * 1.15), by, cz + Math.sin(bAng) * (rCol * 1.15));
                animGroup.add(bud);
            }
        }
        blossomBudGeo.dispose();

        // Asymmetric curved marble garden bench inside left bay (+X)
        const benchX = L.rColRing * 0.62;
        const benchSeat = markNamedPart(makeMesh('elven_garden_bench_seat', makeRoundedBox(0.46 * S, 0.10 * S, 1.16 * S, 0.028 * S, 2, 2.4), matMarble));
        benchSeat.position.set(benchX, L.daisTopY + 0.44 * S, 0);
        animGroup.add(benchSeat);
        const legGeo = makeRoundedBox(0.36 * S, 0.44 * S, 0.14 * S, 0.025 * S, 1, 2.4);
        for (const sz of [-0.40 * S, 0.40 * S]) {
            const leg = makeMesh(`elven_bench_leg_${sz > 0 ? 'f' : 'b'}`, legGeo, matMarble);
            leg.position.set(benchX, L.daisTopY + 0.21 * S, sz);
            animGroup.add(leg);
        }
        legGeo.dispose();

        // Grounded mossy garden bushes clamped strictly inside plinth perimeter
        const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
        const bushR = L.rPlinthBase - 0.34 * S;
        for (const [bi, bAng] of [[1, 0.62], [2, -0.62]]) {
            const bush = makeMesh(`elven_plinth_bush_${bi}`, bushGeo, matFoliage);
            bush.position.set(Math.sin(bAng) * bushR, L.plinthH + 0.15 * S, Math.cos(bAng) * bushR);
            bush.rotation.y = (rand() - 0.5) * 0.4;
            animGroup.add(bush);
        }
        bushGeo.dispose();
    }

    // 7. Standard Building Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [0, L.daisTopY, L.rDais + 0.26 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.spireTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.basinTopY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_elven_pavilion_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
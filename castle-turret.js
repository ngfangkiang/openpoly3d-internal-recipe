// Asset: castle_turret | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Role: Medieval vinyl-chibi stone castle watchtower turret with corbeled battlements,
// selectable conical spire / open brazier deck, arched portal, heraldry & skinned banner.

export const meta = {
    id: 'castle_turret',
    name: 'Castle Turret',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['castle', 'turret', 'tower', 'medieval', 'fortress', 'battlement', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_cobalt', options: ['royal_cobalt', 'crimson_keep', 'emerald_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.6, max: 5.8, step: 0.2 },
        roofStyle: { type: 'select', group: 'structure', default: 'conical_spire', options: ['conical_spire', 'open_battlement'] },
        hasBannerAndTorch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Cobalt Spire',
            values: { colorway: 'royal_cobalt', accentColor: '', towerHeight: 4.6, roofStyle: 'conical_spire', hasBannerAndTorch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Watchtower',
            values: { colorway: 'royal_cobalt', accentColor: '', towerHeight: 3.6, roofStyle: 'open_battlement', hasBannerAndTorch: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crimson Keep',
            values: { colorway: 'crimson_keep', accentColor: '', towerHeight: 5.8, roofStyle: 'conical_spire', hasBannerAndTorch: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Citadel',
            values: { colorway: 'emerald_citadel', accentColor: '#FF9E2C', towerHeight: 4.8, roofStyle: 'conical_spire', hasBannerAndTorch: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Signal Brazier Bastion',
            values: { colorway: 'crimson_keep', accentColor: '#FF9E2C', towerHeight: 4.4, roofStyle: 'open_battlement', hasBannerAndTorch: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['medieval_gatehouse', 'medieval_curtain_wall', 'stylized_knight_guard', 'medieval_stone_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeBeveledExtrude, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeBonePivot, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_cobalt', 'crimson_keep', 'emerald_citadel'], 'royal_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.6, 5.8, 4.6);
    const roofStyle = pick(options.roofStyle, ['conical_spire', 'open_battlement'], 'conical_spire');
    const hasBannerAndTorch = options.hasBannerAndTorch !== undefined ? Boolean(options.hasBannerAndTorch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, roofStyle, hasBannerAndTorch, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_cobalt: { stone: '#7C8490', trim: '#98A1AE', timber: '#6E4726', roof: '#2E568E', banner: '#2F6FD6', glow: '#FF9E2C' },
        crimson_keep: { stone: '#767982', trim: '#969396', timber: '#5A3620', roof: '#8E323C', banner: '#C93B4B', glow: '#FF9E2C' },
        emerald_citadel: { stone: '#707B78', trim: '#8F9C96', timber: '#5E3E24', roof: '#2D684A', banner: '#3B8C5A', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.26 * S;
    const batterH = 0.72 * S;
    const shaftBaseY = plinthH + batterH - 0.04 * S;
    const shaftH = towerHeight * S;
    const corbelH = 0.44 * S;
    const parapetDeckH = 0.24 * S;
    const parapetBaseY = shaftBaseY + shaftH - 0.04 * S;
    const parapetDeckY = parapetBaseY + corbelH + parapetDeckH;
    const merlonH = 0.62 * S;
    const spireH = 2.35 * S;

    const L = strictLayout({
        S,
        plinthH,
        batterH,
        shaftBaseY,
        shaftH,
        corbelH,
        parapetDeckH,
        parapetBaseY,
        parapetDeckY,
        merlonH,
        spireH,
        rPlinth: 2.08 * S,
        rBaseBot: 1.62 * S,
        rBaseTop: 1.38 * S,
        rShaftBot: 1.34 * S,
        rShaftTop: 1.18 * S,
        rParapet: 1.50 * S,
        rAtticDrum: 1.04 * S,
        rSpireEave: 1.38 * S
    });

    const evalShaftR = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.shaftBaseY) / L.shaftH));
        return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t;
    };

    const matStone = makeMat('mat_turret_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matTrim = makeMat('mat_turret_stone_trim', 'secondary_trim', { color: pal.trim, roughness: 0.82, metalness: 0.03, microKind: 'stone' });
    const matTimber = makeMat('mat_turret_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matRoof = makeMat('mat_turret_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_turret_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matIron = makeMat('mat_turret_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matMoss = makeMat('mat_turret_moss', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_stone) matByName.mat_turret_stone.color.set(p.stone);
        if (matByName.mat_turret_stone_trim) matByName.mat_turret_stone_trim.color.set(p.trim);
        if (matByName.mat_turret_timber) matByName.mat_turret_timber.color.set(p.timber);
        if (matByName.mat_turret_roof) matByName.mat_turret_roof.color.set(p.roof);
        if (matByName.mat_turret_banner) matByName.mat_turret_banner.color.set(p.banner);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.24);
            setNightEmissive(matByName.mat_turret_glow, g, 1.50);
        }
    });

    // 1. Grounded Octagonal Plinth & Battered Stone Footing
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.08 * S, L.plinthH],
        [0, L.plinthH]
    ], 16);
    const plinthMesh = markNamedPart(makeMesh('turret_plinth', plinthGeo, matTrim));
    animGroup.add(plinthMesh);

    const batterGeo = makeLatheProfile([
        [0, L.plinthH - 0.03 * S],
        [L.rBaseBot, L.plinthH - 0.03 * S],
        [L.rBaseTop + 0.05 * S, L.plinthH + L.batterH - 0.12 * S],
        [L.rBaseTop + 0.08 * S, L.plinthH + L.batterH],
        [L.rBaseTop - 0.02 * S, L.plinthH + L.batterH + 0.04 * S],
        [0, L.plinthH + L.batterH + 0.04 * S]
    ], 16);
    const batterMesh = markNamedPart(makeMesh('turret_batter_base', batterGeo, matStone));
    animGroup.add(batterMesh);

    // 2. Main Tapered Turret Shaft & Mid-Shaft Stringcourse Ring
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBaseY],
        [L.rShaftBot, L.shaftBaseY],
        [L.rShaftBot * 0.5 + L.rShaftTop * 0.5, L.shaftBaseY + L.shaftH * 0.5],
        [L.rShaftTop, L.shaftBaseY + L.shaftH],
        [0, L.shaftBaseY + L.shaftH]
    ], 20);
    const shaftMesh = markNamedPart(makeMesh('turret_shaft', shaftGeo, matStone));
    animGroup.add(shaftMesh);

    const beltY = L.shaftBaseY + L.shaftH * 0.54;
    const rBelt = evalShaftR(beltY);
    const beltGeo = makeLatheProfile([
        [0, beltY - 0.10 * S],
        [rBelt + 0.07 * S, beltY - 0.08 * S],
        [rBelt + 0.09 * S, beltY],
        [rBelt + 0.06 * S, beltY + 0.09 * S],
        [0, beltY + 0.10 * S]
    ], 20);
    const beltMesh = markNamedPart(makeMesh('turret_stringcourse', beltGeo, matTrim));
    animGroup.add(beltMesh);

    // Protruding Stone Quoin Accents around all sides (front_34 & back_34 detail)
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.16 * S, 0.03 * S, 2, 2.45));
    const quoinCourses = [0.24, 0.42, 0.72, 0.86];
    for (let ci = 0; ci < quoinCourses.length; ci++) {
        const qy = L.shaftBaseY + L.shaftH * quoinCourses[ci];
        const rq = evalShaftR(qy) - 0.03 * S;
        const count = 6;
        const phase = ci * 0.52;
        for (let qi = 0; qi < count; qi++) {
            const ang = phase + (qi / count) * Math.PI * 2;
            if (Math.abs(Math.sin(ang)) < 0.32 && Math.cos(ang) > 0.85 && ci === 0) continue;
            const q = makeMesh(`turret_quoin_${ci}_${qi}`, quoinGeo, matTrim);
            q.position.set(Math.sin(ang) * rq, qy, Math.cos(ang) * rq);
            q.rotation.set((rand() - 0.5) * 0.05, ang, (rand() - 0.5) * 0.05);
            animGroup.add(q);
        }
    }
    quoinGeo.dispose();

    // 3. Corbeled Machicolation & Battlement Parapet Crown
    const corbelRingGeo = makeLatheProfile([
        [0, L.parapetBaseY],
        [L.rShaftTop - 0.02 * S, L.parapetBaseY],
        [L.rParapet - 0.04 * S, L.parapetBaseY + L.corbelH],
        [L.rParapet + 0.04 * S, L.parapetBaseY + L.corbelH + 0.05 * S],
        [L.rParapet + 0.04 * S, L.parapetDeckY - 0.04 * S],
        [L.rParapet, L.parapetDeckY],
        [0, L.parapetDeckY]
    ], 20);
    const crownMesh = markNamedPart(makeMesh('turret_parapet_crown', corbelRingGeo, matStone));
    animGroup.add(crownMesh);

    const deckInsetGeo = makeLatheProfile([
        [0, L.parapetDeckY - 0.01 * S],
        [L.rParapet - 0.16 * S, L.parapetDeckY - 0.01 * S],
        [L.rParapet - 0.18 * S, L.parapetDeckY + 0.03 * S],
        [0, L.parapetDeckY + 0.03 * S]
    ], 18);
    const deckFloor = makeMesh('turret_parapet_floor', deckInsetGeo, matTrim);
    animGroup.add(deckFloor);

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.42 * S, 0.34 * S, 0.03 * S, 2, 2.45, 0.78));
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const rCorb = (L.rShaftTop + L.rParapet) * 0.5 - 0.06 * S;
        const c = makeMesh(`turret_corbel_${i}`, corbelGeo, matTrim);
        c.position.set(Math.sin(ang) * rCorb, L.parapetBaseY + L.corbelH * 0.46, Math.cos(ang) * rCorb);
        c.rotation.y = ang;
        c.rotateX(-0.24);
        animGroup.add(c);
    }
    corbelGeo.dispose();

    const parapetWallGeo = makeLatheProfile([
        [0, L.parapetDeckY - 0.02 * S],
        [L.rParapet - 0.01 * S, L.parapetDeckY - 0.02 * S],
        [L.rParapet - 0.01 * S, L.parapetDeckY + 0.24 * S],
        [L.rParapet - 0.24 * S, L.parapetDeckY + 0.24 * S],
        [L.rParapet - 0.24 * S, L.parapetDeckY + 0.01 * S],
        [0, L.parapetDeckY + 0.01 * S]
    ], 20);
    const parapetRing = makeMesh('turret_parapet_breastwork', parapetWallGeo, matStone);
    animGroup.add(parapetRing);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, L.merlonH, 0.28 * S, 0.04 * S, 2, 2.4));
    const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 0.12 * S, 0.34 * S, 0.03 * S, 2, 2.45));
    const rMerlon = L.rParapet - 0.14 * S;
    for (let mi = 0; mi < 8; mi++) {
        const ang = (mi / 8) * Math.PI * 2 + Math.PI / 8;
        const mx = Math.sin(ang) * rMerlon;
        const mz = Math.cos(ang) * rMerlon;
        const m = makeMesh(`turret_merlon_${mi}`, merlonGeo, matStone);
        m.position.set(mx, L.parapetDeckY + 0.18 * S + L.merlonH * 0.5, mz);
        m.rotation.y = ang;
        const cap = makeMesh(`turret_merlon_cap_${mi}`, merlonCapGeo, matTrim);
        cap.position.set(mx, L.parapetDeckY + 0.18 * S + L.merlonH + 0.04 * S, mz);
        cap.rotation.y = ang;
        animGroup.add(m, cap);
    }
    merlonGeo.dispose();
    merlonCapGeo.dispose();

    // 4. Roof Variants: Conical Spire vs Open Battlement Platform
    let roofMountY = L.parapetDeckY + 0.06 * S;
    const crownColliderParts = [crownMesh, parapetRing];

    if (roofStyle === 'conical_spire') {
        const atticH = 0.56 * S;
        const atticGeo = makeLatheProfile([
            [0, L.parapetDeckY - 0.02 * S],
            [L.rAtticDrum, L.parapetDeckY - 0.02 * S],
            [L.rAtticDrum * 0.96, L.parapetDeckY + atticH],
            [0, L.parapetDeckY + atticH]
        ], 18);
        const atticMesh = markNamedPart(makeMesh('turret_attic_drum', atticGeo, matTimber));
        animGroup.add(atticMesh);
        crownColliderParts.push(atticMesh);

        const spireBaseY = L.parapetDeckY + atticH - 0.08 * S;
        const spireGeo = makeLatheProfile([
            [0, spireBaseY],
            [L.rSpireEave, spireBaseY],
            [L.rSpireEave * 0.94, spireBaseY + 0.12 * S],
            [L.rSpireEave * 0.64, spireBaseY + L.spireH * 0.36],
            [L.rSpireEave * 0.34, spireBaseY + L.spireH * 0.72],
            [0.08 * S, spireBaseY + L.spireH - 0.06 * S],
            [0, spireBaseY + L.spireH]
        ], 20);
        const spireMesh = markNamedPart(makeMesh('turret_conical_spire', spireGeo, matRoof));
        animGroup.add(spireMesh);
        crownColliderParts.push(spireMesh);

        const spireApexY = spireBaseY + L.spireH;
        const finialGeo = makeLatheProfile([
            [0, spireApexY - 0.06 * S],
            [0.14 * S, spireApexY - 0.04 * S],
            [0.08 * S, spireApexY + 0.10 * S],
            [0.15 * S, spireApexY + 0.24 * S],
            [0.06 * S, spireApexY + 0.38 * S],
            [0.025 * S, spireApexY + 0.72 * S],
            [0, spireApexY + 0.78 * S]
        ], 12);
        const finialMesh = markNamedPart(makeMesh('turret_spire_finial', finialGeo, matBrass));
        animGroup.add(finialMesh);

        const vaneGeo = makeBeveledExtrude([
            [0, -0.09 * S], [0.46 * S, -0.06 * S], [0.36 * S, 0], [0.46 * S, 0.06 * S], [0, 0.09 * S]
        ], 0.03 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S });
        const vaneMesh = makeMesh('turret_weathervane', vaneGeo, matIron);
        vaneMesh.position.set(0.02 * S, spireApexY + 0.56 * S, 0);
        vaneMesh.rotation.y = -0.35;
        animGroup.add(vaneMesh);

        // Asymmetric Spire Dormer Window (+Z/+X)
        const dormAng = 0.52;
        const dormY = spireBaseY + L.spireH * 0.28;
        const dormR = L.rSpireEave * 0.64;
        const dormBody = markNamedPart(makeMesh('turret_spire_dormer', makeRoundedBox(0.50 * S, 0.54 * S, 0.56 * S, 0.03 * S, 2, 2.45), matTimber));
        dormBody.position.set(Math.sin(dormAng) * dormR, dormY, Math.cos(dormAng) * dormR);
        dormBody.rotation.y = dormAng;
        const dormRoofPts = [[-0.32 * S, 0], [0, 0.32 * S], [0.32 * S, 0]];
        const dormRoof = makeMesh('turret_dormer_roof', makeBeveledExtrude(dormRoofPts, 0.68 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S }), matRoof);
        dormRoof.position.set(Math.sin(dormAng) * (dormR + 0.04 * S), dormY + 0.24 * S, Math.cos(dormAng) * (dormR + 0.04 * S));
        dormRoof.rotation.y = dormAng;
        const dormGlass = makeMesh('turret_dormer_glass', makeRoundedBox(0.28 * S, 0.34 * S, 0.06 * S, 0.01 * S, 1, 2.6), matGlow, false);
        dormGlass.position.set(Math.sin(dormAng) * (dormR + 0.28 * S), dormY, Math.cos(dormAng) * (dormR + 0.28 * S));
        dormGlass.rotation.y = dormAng;
        animGroup.add(dormBody, dormRoof, dormGlass);

        roofMountY = spireApexY + 0.80 * S;
    } else {
        // Open Battlement: Stairhead Turret Cap + Signal Brazier
        const stairHouse = markNamedPart(makeMesh('turret_stair_hatch', makeRoundedBox(0.86 * S, 0.96 * S, 0.86 * S, 0.04 * S, 2, 2.45, 0.94), matStone));
        stairHouse.position.set(-0.34 * S, L.parapetDeckY + 0.46 * S, -0.32 * S);
        const stairRoof = makeMesh('turret_stair_roof', makeRoundedBox(1.02 * S, 0.16 * S, 1.02 * S, 0.04 * S, 2, 2.4), matRoof);
        stairRoof.position.set(-0.34 * S, L.parapetDeckY + 0.98 * S, -0.32 * S);
        stairRoof.rotation.x = 0.14;
        const hatchDoor = makeMesh('turret_hatch_door', makeRecessedPanel(0.46 * S, 0.68 * S, 0.12 * S, 0.06 * S, 0.07 * S, 0.015 * S), matTimber);
        hatchDoor.position.set(-0.34 * S, L.parapetDeckY + 0.38 * S, 0.12 * S);
        animGroup.add(stairHouse, stairRoof, hatchDoor);
        crownColliderParts.push(stairHouse);

        const bzX = 0.44 * S, bzZ = 0.38 * S;
        const bowlGeo = makeLatheProfile([
            [0, L.parapetDeckY + 0.28 * S],
            [0.24 * S, L.parapetDeckY + 0.32 * S],
            [0.38 * S, L.parapetDeckY + 0.56 * S],
            [0.34 * S, L.parapetDeckY + 0.60 * S],
            [0.20 * S, L.parapetDeckY + 0.42 * S],
            [0, L.parapetDeckY + 0.40 * S]
        ], 14);
        const brazierBowl = markNamedPart(makeMesh('turret_signal_brazier', bowlGeo, matIron));
        brazierBowl.position.set(bzX, 0, bzZ);
        animGroup.add(brazierBowl);
        for (let li = 0; li < 3; li++) {
            const la = (li / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(`brazier_leg_${li}`, [bzX + Math.sin(la) * 0.26 * S, L.parapetDeckY, bzZ + Math.cos(la) * 0.26 * S], [bzX + Math.sin(la) * 0.18 * S, L.parapetDeckY + 0.36 * S, bzZ + Math.cos(la) * 0.18 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        const emberGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.1 });
        const emberMesh = makeMesh('turret_brazier_flame', emberGeo, matGlow, false);
        emberMesh.position.set(bzX, L.parapetDeckY + 0.56 * S, bzZ);
        animGroup.add(emberMesh);

        roofMountY = L.parapetDeckY + 1.08 * S;
    }

    // 5. Arched Iron-Bound Entrance Portal (+Z) & Stepped Threshold
    const portalY = L.plinthH + 0.86 * S;
    const portalZ = L.rShaftBot + 0.08 * S;
    const portalFrame = markNamedPart(makeMesh('turret_portal_surround', makeRoundedBox(1.30 * S, 1.78 * S, 0.52 * S, 0.05 * S, 2, 2.45), matTrim));
    portalFrame.position.set(0, portalY, portalZ - 0.14 * S);
    const portalLint = makeMesh('turret_portal_lintel', bakeConvexEdgeHighlight(makeRoundedBox(1.44 * S, 0.24 * S, 0.62 * S, 0.04 * S, 2, 2.45)), matTrim);
    portalLint.position.set(0, portalY + 0.92 * S, portalZ - 0.12 * S);
    const doorPanel = markNamedPart(makeMesh('turret_oak_door', makeRecessedPanel(0.96 * S, 1.56 * S, 0.24 * S, 0.10 * S, 0.14 * S, 0.02 * S), matTimber));
    doorPanel.position.set(0, portalY - 0.04 * S, portalZ + 0.05 * S);
    animGroup.add(portalFrame, portalLint, doorPanel);

    const strapGeo = makeRoundedBox(0.72 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    for (const [si, sy] of [[1, portalY + 0.34 * S], [2, portalY - 0.36 * S]]) {
        const strap = makeMesh(`door_iron_strap_${si}`, strapGeo, matIron);
        strap.position.set(-0.06 * S, sy, portalZ + 0.12 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const ringGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.04 * S], [0, 0.04 * S]
    ], 10);
    const doorRing = makeMesh('door_brass_handle', ringGeo, matBrass);
    doorRing.position.set(0.24 * S, portalY - 0.06 * S, portalZ + 0.13 * S);
    doorRing.rotation.x = Math.PI * 0.5;
    animGroup.add(doorRing);

    const step1 = makeMesh('turret_entry_step_1', makeRoundedBox(1.36 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.5), matStone);
    step1.position.set(0, L.plinthH + 0.05 * S, portalZ + 0.22 * S);
    animGroup.add(step1);

    // 512px Medieval Heraldry Crest Plaque above Entrance
    const crestPlaque = markNamedPart(makeMesh('turret_heraldry_plaque', makeRoundedBox(0.58 * S, 0.58 * S, 0.14 * S, 0.03 * S, 2, 2.5), matTrim));
    const plaqueY = portalY + 1.34 * S;
    crestPlaque.position.set(0, plaqueY, evalShaftR(plaqueY) + 0.04 * S);
    animGroup.add(crestPlaque);

    const heraldryMat = makeCanvasDecal('mat_turret_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('turret_heraldry_decal', crestPlaque, heraldryMat, [0.46 * S, 0.46 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Staggered Arrow Slits & Glowing Embrasure Windows (All 4 Quadrants)
    const slitFrameGeo = makeRecessedPanel(0.46 * S, 0.88 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.018 * S);
    const slitGlassGeo = makeRoundedBox(0.26 * S, 0.68 * S, 0.05 * S, 0.01 * S, 1, 2.6);
    const slitSillGeo = makeRoundedBox(0.56 * S, 0.09 * S, 0.28 * S, 0.02 * S, 1, 2.5);
    const slitConfigs = [
        [1, 0, 0.72],
        [2, Math.PI, 0.46],
        [3, Math.PI * 0.5, 0.64],
        [4, -Math.PI * 0.5, 0.80]
    ];
    for (const [wi, ang, hFrac] of slitConfigs) {
        const wy = L.shaftBaseY + L.shaftH * hFrac;
        const rw = evalShaftR(wy) + 0.02 * S;
        const wf = makeMesh(`turret_slit_frame_${wi}`, slitFrameGeo, matTrim);
        wf.position.set(Math.sin(ang) * rw, wy, Math.cos(ang) * rw);
        wf.rotation.y = ang;
        const wg = makeMesh(`turret_slit_glow_${wi}`, slitGlassGeo, matGlow, false);
        wg.position.set(Math.sin(ang) * (rw + 0.02 * S), wy, Math.cos(ang) * (rw + 0.02 * S));
        wg.rotation.y = ang;
        const ws = makeMesh(`turret_slit_sill_${wi}`, slitSillGeo, matTrim);
        ws.position.set(Math.sin(ang) * (rw + 0.04 * S), wy - 0.44 * S, Math.cos(ang) * (rw + 0.04 * S));
        ws.rotation.y = ang;
        animGroup.add(wf, wg, ws);
    }
    slitFrameGeo.dispose();
    slitGlassGeo.dispose();
    slitSillGeo.dispose();

    // Plinth Moss & Shrub Clusters (strictly inside rPlinth)
    const mossGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.1 });
    for (const [bi, ang] of [[1, 0.78], [2, -0.82], [3, 2.35]]) {
        const rb = L.rPlinth - 0.36 * S;
        const moss = makeMesh(`turret_plinth_moss_${bi}`, mossGeo, matMoss);
        moss.position.set(Math.sin(ang) * rb, L.plinthH + 0.12 * S, Math.cos(ang) * rb);
        moss.rotation.y = ang;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 7. Hero Asymmetric Accents: Side Buttress, Skinned Heraldic Banner & Torch Sconce
    if (hasBannerAndTorch) {
        const buttH = L.shaftH * 0.64;
        const buttX = -(L.rShaftBot + 0.12 * S);
        const buttress = markNamedPart(makeMesh('turret_side_buttress', makeRoundedBox(0.56 * S, buttH, 0.58 * S, 0.05 * S, 2, 2.45, 0.84), matStone));
        buttress.position.set(buttX, L.shaftBaseY + buttH * 0.5 - 0.06 * S, -0.18 * S);
        const buttCap = makeMesh('turret_buttress_cap', makeRoundedBox(0.62 * S, 0.16 * S, 0.64 * S, 0.03 * S, 2, 2.45), matTrim);
        buttCap.position.set(buttX + 0.04 * S, L.shaftBaseY + buttH - 0.04 * S, -0.18 * S);
        buttCap.rotation.z = -0.26;
        animGroup.add(buttress, buttCap);

        // Skinned Heraldic Banner (+X / +Z upper wall)
        const banAng = 0.68;
        const banY = L.shaftBaseY + L.shaftH * 0.80;
        const rBan = evalShaftR(banY);
        const rodStart = [Math.sin(banAng) * (rBan - 0.06 * S), banY, Math.cos(banAng) * (rBan - 0.06 * S)];
        const rodEnd = [Math.sin(banAng) * (rBan + 0.62 * S), banY, Math.cos(banAng) * (rBan + 0.62 * S)];
        makeStrutBetween('banner_pole_rod', rodStart, rodEnd, 0.032 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const poleCap = makeMesh('banner_pole_cap', makeLatheProfile([[0, 0], [0.06 * S, 0.03 * S], [0, 0.09 * S]], 10), matBrass);
        poleCap.position.set(rodEnd[0], rodEnd[1], rodEnd[2]);
        poleCap.rotation.y = banAng;
        poleCap.rotateX(Math.PI * 0.5);
        animGroup.add(poleCap);

        const banMidR = rBan + 0.34 * S;
        const flagPivot = makeBonePivot('flag_pivot', animGroup, [Math.sin(banAng) * banMidR, banY - 0.02 * S, Math.cos(banAng) * banMidR], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-18, 18] }
        });
        const bannerGeo = makeSubdividedSheet(0.46 * S, 1.32 * S, 0.024 * S, {
            segX: 5, segY: 9, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.06 * S, pleatAmp: 0.014 * S, pleatCount: 2, centered: false
        });
        bannerGeo.rotateY(banAng + Math.PI * 0.5);
        const bannerRig = bindAutoSkinByAxis('turret_heraldic_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot, shadow: true
        });
        if (bannerRig && bannerRig.mesh) bannerRig.mesh.receiveShadow = false;

        // Wall-Mounted Iron Torch Sconce beside Portal (+Z / -X)
        const torchX = -0.86 * S;
        const torchY = portalY + 0.24 * S;
        const torchZ = portalZ + 0.08 * S;
        makeStrutBetween('torch_wall_bracket', [torchX + 0.14 * S, torchY - 0.08 * S, torchZ - 0.24 * S], [torchX, torchY, torchZ + 0.14 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const sconceGeo = makeLatheProfile([
            [0, 0], [0.05 * S, 0], [0.11 * S, 0.22 * S], [0.08 * S, 0.24 * S], [0, 0.16 * S]
        ], 10);
        const torchCup = markNamedPart(makeMesh('turret_torch_sconce', sconceGeo, matIron));
        torchCup.position.set(torchX, torchY - 0.04 * S, torchZ + 0.14 * S);
        const torchFlame = makeMesh('turret_torch_flame', makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 }), matGlow, false);
        torchFlame.position.set(torchX, torchY + 0.26 * S, torchZ + 0.14 * S);
        animGroup.add(torchCup, torchFlame);
    }

    // Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, portalZ + 0.44 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, L.parapetDeckY + 0.03 * S, L.rParapet - 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_muzzle'] });

    addAutoCollider(plinthMesh, { name: 'col_turret_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([batterMesh, shaftMesh], { name: 'col_turret_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(crownColliderParts, { name: 'col_turret_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
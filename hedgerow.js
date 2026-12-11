// Asset: hedgerow | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-diorama countryside hedgerow with layered cloud-puff foliage, gnarled woody stems, dry-stone curbing & asymmetric lantern post.

export const meta = {
    id: 'hedgerow',
    name: 'Countryside Hedgerow',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_barrier', 'seasonal_colorway', 'night_lantern', 'snap_modular'],
    sceneTags: ['hedgerow', 'hedge', 'bush', 'foliage', 'nature', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_bloom', options: ['spring_bloom', 'summer_lush', 'autumn_berry', 'winter_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hedgeLength: { type: 'number', group: 'proportion', default: 2.8, min: 2.0, max: 3.6, step: 0.4 },
        hedgeHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.75, step: 0.2 },
        hasStoneBorder: { type: 'boolean', group: 'structure', default: true },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Spring Blossom Hedgerow', values: { season: 'spring_bloom', accentColor: '', hedgeLength: 2.8, hedgeHeight: 1.35, hasStoneBorder: true, hasLanternPost: true, nightMode: false } },
        compact_min: { label: 'Trimmed Low Hedge', values: { season: 'summer_lush', accentColor: '', hedgeLength: 2.0, hedgeHeight: 0.95, hasStoneBorder: false, hasLanternPost: false, nightMode: false } },
        grand_max: { label: 'Autumn Berry Wall', values: { season: 'autumn_berry', accentColor: '', hedgeLength: 3.6, hedgeHeight: 1.75, hasStoneBorder: true, hasLanternPost: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Hedgerow', values: { season: 'spring_bloom', accentColor: '#FF9E2C', hedgeLength: 2.8, hedgeHeight: 1.55, hasStoneBorder: true, hasLanternPost: true, nightMode: true } },
        alt_silhouette: { label: 'Frosted Stone Hedge', values: { season: 'winter_frost', accentColor: '#8FD3F4', hedgeLength: 3.2, hedgeHeight: 1.15, hasStoneBorder: true, hasLanternPost: false, nightMode: false } }
    },
    relatedAssets: ['stone_garden_wall', 'wooden_garden_gate', 'wildflower_patch', 'oak_shade_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_bloom', 'summer_lush', 'autumn_berry', 'winter_frost'], 'spring_bloom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hedgeLength = clamp(options.hedgeLength, 2.0, 3.6, 2.8);
    const hedgeHeight = clamp(options.hedgeHeight, 0.95, 1.75, 1.35);
    const hasStoneBorder = options.hasStoneBorder !== undefined ? Boolean(options.hasStoneBorder) : true;
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, hedgeLength, hedgeHeight, hasStoneBorder, hasLanternPost, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway: season, season
    });

    const PALETTES = {
        spring_bloom: { foliage: '#4EA342', foliageDeep: '#2D6B36', foliageHi: '#74C456', blossom: '#FF9EB5', soil: '#6D523A', moss: '#5B9A40', stone: '#7C858F', glow: '#FF9E2C' },
        summer_lush: { foliage: '#3E8F3C', foliageDeep: '#245B2D', foliageHi: '#62B34D', blossom: '#FFD15C', soil: '#6A4E37', moss: '#4E8C3B', stone: '#76808A', glow: '#FF9E2C' },
        autumn_berry: { foliage: '#B56B2D', foliageDeep: '#7A3E1D', foliageHi: '#D98E38', blossom: '#D63848', soil: '#5E4632', moss: '#7B7438', stone: '#7A7E86', glow: '#FF8C24' },
        winter_frost: { foliage: '#3B6E5C', foliageDeep: '#264A42', foliageHi: '#DCECF5', blossom: '#C93B4B', soil: '#5B5956', moss: '#6B857C', stone: '#86909C', glow: '#8FD3F4' }
    };
    const pal = PALETTES[season] || PALETTES.spring_bloom;
    const blossomHex = resolveHex(accentColor, pal.blossom);
    const glowHex = resolveHex(accentColor, pal.glow);

    const bankH = 0.22;
    const foliageH = Math.max(0.72, hedgeHeight - bankH);
    const L = strictLayout({
        hedgeW: hedgeLength,
        hedgeH: hedgeHeight,
        hedgeD: 0.96,
        bankW: hedgeLength + 0.36,
        bankH,
        bankD: 1.12,
        foliageH,
        lobeCount: Math.max(4, Math.round(hedgeLength / 0.56)),
        postX: hedgeLength * 0.5 + 0.04,
        postZ: 0.14,
        postH: bankH + foliageH + 0.36
    });

    const matSoil = makeMat('mat_hedge_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, aoBottom: 0.52 });
    const matMoss = makeMat('mat_hedge_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matStone = makeMat('mat_hedge_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matBark = makeMat('mat_hedge_bark', 'wood_natural', { color: '#6E4726', roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matWood = makeMat('mat_hedge_wood', 'wood_natural', { color: '#8C5E35', roughness: 0.72, metalness: 0.03 });
    const matFoliage = makeMat('mat_hedge_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.60, metalness: 0.02, aoBottom: 0.58 });
    const matFoliageDeep = makeMat('mat_hedge_foliage_deep', 'secondary_trim', { color: pal.foliageDeep, roughness: 0.66, metalness: 0.02, aoBottom: 0.50 });
    const matFoliageHi = makeMat('mat_hedge_foliage_hi', 'primary_surface', { color: pal.foliageHi, roughness: 0.54, metalness: 0.02, aoBottom: 0.64 });
    const matBlossom = makeMat('mat_hedge_blossom', 'cloth_accent', { color: blossomHex, roughness: 0.34, metalness: 0.04 });
    const matMetal = makeMat('mat_hedge_metal', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_hedge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, baseColor: pal.foliageDeep, tipColor: pal.foliageHi });
    const matGrassCard = makeMat('mat_hedge_grass_card', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.70, metalness: 0.0, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_bloom;
        const bCol = rHex(applied.accentColor, p.blossom);
        const gCol = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hedge_soil) matByName.mat_hedge_soil.color.set(p.soil);
        if (matByName.mat_hedge_moss) matByName.mat_hedge_moss.color.set(p.moss);
        if (matByName.mat_hedge_stone) matByName.mat_hedge_stone.color.set(p.stone);
        if (matByName.mat_hedge_foliage) matByName.mat_hedge_foliage.color.set(p.foliage);
        if (matByName.mat_hedge_foliage_deep) matByName.mat_hedge_foliage_deep.color.set(p.foliageDeep);
        if (matByName.mat_hedge_foliage_hi) matByName.mat_hedge_foliage_hi.color.set(p.foliageHi);
        if (matByName.mat_hedge_blossom) matByName.mat_hedge_blossom.color.set(bCol);
        if (matByName.mat_hedge_glow) {
            matByName.mat_hedge_glow.color.set(gCol);
            setDayEmissive(matByName.mat_hedge_glow, gCol, 0.20);
            setNightEmissive(matByName.mat_hedge_glow, gCol, 1.55);
        }
    });

    const bodyGroup = makeGroup('hedgerow_body');
    animGroup.add(bodyGroup);

    const earthBank = markNamedPart(makeMesh('hedgerow_earth_bank', makeRoundedBox(L.bankW, L.bankH, L.bankD, 0.085, 2, 2.35, 0.88), matSoil));
    earthBank.position.set(0, L.bankH * 0.5, 0);
    bodyGroup.add(earthBank);

    const mossBed = markNamedPart(makeMesh('hedgerow_moss_bed', makeRoundedBox(L.bankW - 0.16, 0.075, L.bankD - 0.16, 0.032, 2, 2.4), matMoss));
    mossBed.position.set(0, L.bankH - 0.012, 0);
    bodyGroup.add(mossBed);

    const coreMass = markNamedPart(makeMesh('hedgerow_core_mass', makeRoundedBox(L.hedgeW * 0.84, L.foliageH * 0.72, L.hedgeD * 0.66, 0.18, 2, 2.3, 0.90), matFoliageDeep));
    coreMass.position.set(0, L.bankH + L.foliageH * 0.36, 0);
    bodyGroup.add(coreMass);

    const stemCount = Math.max(3, L.lobeCount - 1);
    for (let i = 0; i < stemCount; i++) {
        const u = stemCount > 1 ? i / (stemCount - 1) : 0.5;
        const sx = (u - 0.5) * (L.hedgeW * 0.76);
        const sz = (i % 2 === 0 ? 1 : -1) * 0.11;
        const leanX = (rand() - 0.5) * 0.14;
        const leanZ = (rand() - 0.5) * 0.12;
        const stemTopY = L.bankH + L.foliageH * (0.58 + rand() * 0.14);
        const pts = [
            [sx, L.bankH - 0.05, sz],
            [sx + leanX * 0.5, L.bankH + L.foliageH * 0.28, sz + leanZ * 0.5],
            [sx + leanX, stemTopY, sz + leanZ]
        ];
        const stemGeo = makeTaperedTube(pts, [0.085, 0.055, 0.032], 8, 7);
        const stem = makeMesh(`hedgerow_stem_${i + 1}`, stemGeo, matBark);
        bodyGroup.add(stem);
    }

    const gnarledPts = [
        [-L.hedgeW * 0.44, L.bankH - 0.04, 0.12],
        [-L.hedgeW * 0.50, L.bankH + L.foliageH * 0.18, 0.24],
        [-L.hedgeW * 0.46, L.bankH + L.foliageH * 0.46, 0.16],
        [-L.hedgeW * 0.36, L.bankH + L.foliageH * 0.64, 0.04]
    ];
    const gnarledBough = markNamedPart(makeMesh('hedgerow_gnarled_bough', makeTaperedTube(gnarledPts, [0.095, 0.068, 0.048, 0.026], 10, 8), matBark));
    bodyGroup.add(gnarledBough);

    const blossomAnchors = [];
    const rBaseLobe = 0.36;
    for (let i = 0; i < L.lobeCount; i++) {
        const u = L.lobeCount > 1 ? i / (L.lobeCount - 1) : 0.5;
        const lx = (u - 0.5) * (L.hedgeW * 0.84);
        const hProfile = 1.0 - 0.14 * Math.pow((u - 0.5) * 2, 2);
        const lobeH = L.foliageH * hProfile;

        for (const side of [-1, 1]) {
            const rLobe = rBaseLobe * (0.90 + rand() * 0.18);
            const lz = side * (L.hedgeD * 0.22 + (rand() - 0.5) * 0.06);
            const ly = L.bankH + lobeH * (0.42 + (rand() - 0.5) * 0.08);
            const blobGeo = makeSmoothBlob(rLobe, {
                wSeg: 10, hSeg: 8, amp: 0.11, freq: 2.2,
                scaleX: 1.18, scaleY: 0.96 * (lobeH / 1.1), scaleZ: 0.96, seed: 100 + i * 7 + (side > 0 ? 1 : 0)
            });
            const matChoice = (i + (side > 0 ? 0 : 1)) % 3 === 0 ? matFoliageDeep : matFoliage;
            const lobe = makeMesh(`hedgerow_lobe_${i + 1}_${side > 0 ? 'f' : 'b'}`, blobGeo, matChoice);
            lobe.position.set(lx + (rand() - 0.5) * 0.05, ly, lz);
            lobe.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.08);
            bodyGroup.add(lobe);

            blossomAnchors.push([lx, ly + rLobe * 0.22, lz + side * (rLobe * 0.78)]);
        }

        const rCrown = 0.30 * (0.92 + rand() * 0.18);
        const crownY = L.bankH + lobeH * 0.80;
        const crownZ = (i % 2 === 0 ? 0.06 : -0.06) + (rand() - 0.5) * 0.05;
        const crownGeo = makeSmoothBlob(rCrown, {
            wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.4,
            scaleX: 1.24, scaleY: 0.78, scaleZ: 1.08, seed: 240 + i * 11
        });
        const crown = makeMesh(`hedgerow_crown_${i + 1}`, crownGeo, i % 2 === 0 ? matFoliageHi : matFoliage);
        crown.position.set(lx, crownY, crownZ);
        crown.rotation.set((rand() - 0.5) * 0.07, (rand() - 0.5) * 0.16, (rand() - 0.5) * 0.07);
        bodyGroup.add(crown);

        blossomAnchors.push([lx + (rand() - 0.5) * 0.10, crownY + rCrown * 0.62, crownZ + 0.06]);
    }

    for (const sgn of [-1, 1]) {
        const endGeo = makeSmoothBlob(0.32, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 0.92, scaleY: 0.88, scaleZ: 1.05, seed: sgn > 0 ? 410 : 420 });
        const endCap = makeMesh(`hedgerow_end_cap_${sgn > 0 ? 'l' : 'r'}`, endGeo, matFoliage);
        endCap.position.set(sgn * (L.hedgeW * 0.45), L.bankH + L.foliageH * 0.40, sgn > 0 ? -0.04 : 0.04);
        bodyGroup.add(endCap);
    }

    const rBlossom = 0.052;
    const blossomGeo = makeSmoothBlob(rBlossom, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.1, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15, seed: 512 });
    const blossomStride = Math.max(1, Math.floor(blossomAnchors.length / 12));
    let bIdx = 0;
    for (let k = 0; k < blossomAnchors.length && bIdx < 12; k += blossomStride) {
        const [bx, by, bz] = blossomAnchors[k];
        const bloom = makeMesh(`hedgerow_blossom_${bIdx + 1}`, blossomGeo, matBlossom);
        bloom.position.set(bx, by, bz);
        bloom.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
        const sVar = 0.85 + rand() * 0.35;
        bloom.scale.set(sVar, sVar, sVar);
        bodyGroup.add(bloom);
        bIdx++;
    }
    blossomGeo.dispose();

    const tuftSlots = [
        [-L.hedgeW * 0.38, L.bankD * 0.34],
        [0.08, L.bankD * 0.36],
        [L.hedgeW * 0.30, -L.bankD * 0.34],
        [-L.hedgeW * 0.22, -L.bankD * 0.35]
    ];
    for (let t = 0; t < tuftSlots.length; t++) {
        const [tx, tz] = tuftSlots[t];
        const tuft = makeGroundFoliageClump(`hedgerow_grass_tuft_${t + 1}`, matGrassCard, {
            blades: 5, width: 0.26, height: 0.22, tiltDeg: 24, shadow: false
        });
        tuft.position.set(tx, L.bankH - 0.02, tz);
        tuft.rotation.y = rand() * Math.PI;
        bodyGroup.add(tuft);
    }

    if (hasStoneBorder) {
        const curbCount = Math.max(4, Math.round(L.bankW / 0.52));
        const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.17, 0.20, 0.045, 2, 2.25));
        for (const side of [-1, 1]) {
            for (let s = 0; s < curbCount; s++) {
                const u = curbCount > 1 ? s / (curbCount - 1) : 0.5;
                const sx = (u - 0.5) * (L.bankW - 0.48);
                const sz = side * (L.bankD * 0.5 - 0.12);
                const stone = makeMesh(`hedgerow_curb_${side > 0 ? 'f' : 'b'}_${s + 1}`, curbGeo, matStone);
                stone.position.set(sx + (rand() - 0.5) * 0.03, 0.092, sz);
                stone.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.06);
                bodyGroup.add(stone);
            }
        }
        curbGeo.dispose();

        const boulderGeo = makeSmoothBlob(0.18, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.08, seed: 615 });
        for (const [bi, bx, bz] of [
            [1, -L.bankW * 0.5 + 0.24, L.bankD * 0.5 - 0.24],
            [2, -L.bankW * 0.5 + 0.26, -L.bankD * 0.5 + 0.26]
        ]) {
            const boulder = makeMesh(`hedgerow_corner_boulder_${bi}`, boulderGeo, matStone);
            boulder.position.set(bx, 0.14, bz);
            boulder.rotation.y = rand() * Math.PI;
            bodyGroup.add(boulder);
        }
        boulderGeo.dispose();
    }

    let postGroup = null;
    if (hasLanternPost) {
        postGroup = makeGroup('hedgerow_lantern_assembly');
        animGroup.add(postGroup);

        const postBase = makeMesh('hedgerow_post_base', bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.24, 0.28, 0.04, 2, 2.35, 0.86)), matStone);
        postBase.position.set(L.postX, 0.12, L.postZ);
        postGroup.add(postBase);

        const postShaftH = L.postH - 0.16;
        const postShaft = markNamedPart(makeMesh('hedgerow_lantern_post', bakeConvexEdgeHighlight(makeRoundedBox(0.16, postShaftH, 0.16, 0.028, 2, 2.45, 0.92)), matWood));
        postShaft.position.set(L.postX, 0.18 + postShaftH * 0.5, L.postZ);
        postGroup.add(postShaft);

        const postCap = makeMesh('hedgerow_post_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.23, 0.08, 0.23, 0.025, 2, 2.4)), matWood);
        postCap.position.set(L.postX, 0.18 + postShaftH + 0.02, L.postZ);
        postGroup.add(postCap);

        const armY = 0.18 + postShaftH - 0.14;
        const armTipX = L.postX + 0.34;
        const armTipZ = L.postZ + 0.16;
        makeStrutBetween('lantern_bracket_arm', [L.postX, armY, L.postZ], [armTipX, armY, armTipZ], 0.024, matMetal, { parent: postGroup, embed: 0.025 });
        makeStrutBetween('lantern_bracket_brace', [L.postX, armY - 0.24, L.postZ], [L.postX + 0.22, armY, L.postZ + 0.10], 0.018, matMetal, { parent: postGroup, embed: 0.02 });
        makeStrutBetween('lantern_chain_link', [armTipX, armY, armTipZ], [armTipX, armY - 0.14, armTipZ], 0.012, matMetal, { parent: postGroup, embed: 0.015 });

        const lanCenterY = armY - 0.26;
        const lanRoof = makeMesh('hedgerow_lantern_roof', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.08, 0.24, 0.025, 2, 2.3, 0.45)), matMetal);
        lanRoof.position.set(armTipX, lanCenterY + 0.11, armTipZ);
        const lanCore = markNamedPart(makeMesh('hedgerow_lantern_core', makeRoundedBox(0.14, 0.18, 0.14, 0.03, 2, 2.4), matGlow, false));
        lanCore.position.set(armTipX, lanCenterY, armTipZ);
        const lanBase = makeMesh('hedgerow_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.06, 0.20, 0.02, 2, 2.4)), matMetal);
        lanBase.position.set(armTipX, lanCenterY - 0.10, armTipZ);
        postGroup.add(lanRoof, lanCore, lanBase);

        const signPlaque = markNamedPart(makeMesh('hedgerow_sign_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.18, 0.045, 0.014, 2, 2.45)), matWood));
        signPlaque.position.set(L.postX, L.bankH + L.foliageH * 0.56, L.postZ + 0.095);
        postGroup.add(signPlaque);

        const plaqueDecalMat = makeCanvasDecal('mat_hedgerow_plaque_emblem', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#5C3C20';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6C27A';
            ctx2d.lineWidth = Math.round(w * 0.045);
            ctx2d.strokeRect(w * 0.08, h * 0.10, w * 0.84, h * 0.80);
            ctx2d.fillStyle = '#74C456';
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.50, h * 0.50, w * 0.24, h * 0.15, -0.35, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = Math.round(w * 0.03);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.30, h * 0.62);
            ctx2d.lineTo(w * 0.70, h * 0.38);
            ctx2d.stroke();
        }, { width: 256, height: 256, roughness: 0.48, metalness: 0.06 });
        mountSurfaceDecal('hedgerow_plaque_emblem', signPlaque, plaqueDecalMat, [0.21, 0.14], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: postGroup
        });
    }

    addSocket('snap_left', animGroup, [-L.hedgeW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [L.hedgeW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('front_entry', animGroup, [0, 0, L.bankD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_perch', animGroup, [0, L.bankH + L.foliageH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(bodyGroup, { name: 'col_hedgerow_main', type: 'box', parentNode: animGroup, layer: 'foliage' });
    if (postGroup) {
        addAutoCollider(postGroup, { name: 'col_hedgerow_post', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
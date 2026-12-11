// Asset: arena_serpent_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Blueprint: Coiled Greco-Roman arena serpent monument on stepped travertine pedestal,
// fluted Doric column, flared cobra hood, fanged draconic head, optional corner braziers & bronze chains.

export const meta = {
    id: 'arena_serpent_statue',
    name: 'Arena Serpent Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_landmark', 'night_braziers', 'vfx_anchor'],
    sceneTags: ['arena', 'statue', 'serpent', 'colosseum', 'greco_roman', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'verdigris_marble', options: ['verdigris_marble', 'obsidian_gold', 'sandstone_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        statueHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        hasChainsAndCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Verdigris Arena Serpent', values: { colorway: 'verdigris_marble', accentColor: '', statueHeight: 1.0, hasBraziers: true, hasChainsAndCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Stone Idol', values: { colorway: 'sandstone_bronze', accentColor: '', statueHeight: 0.85, hasBraziers: false, hasChainsAndCrown: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Obsidian Colossus', values: { colorway: 'obsidian_gold', accentColor: '', statueHeight: 1.2, hasBraziers: true, hasChainsAndCrown: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturne Venom Brazier', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', statueHeight: 1.05, hasBraziers: true, hasChainsAndCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Sandstone Pillar', values: { colorway: 'sandstone_bronze', accentColor: '#FF9E2C', statueHeight: 1.1, hasBraziers: false, hasChainsAndCrown: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_gladiator_gate', 'arena_victory_brazier', 'arena_marble_colonnade', 'arena_champion_trophy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCreatureHeadLoft, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['verdigris_marble', 'obsidian_gold', 'sandstone_bronze'], 'verdigris_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const statueHeight = clamp(options.statueHeight, 0.85, 1.2, 1.0);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const hasChainsAndCrown = options.hasChainsAndCrown !== undefined ? Boolean(options.hasChainsAndCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, statueHeight, hasBraziers, hasChainsAndCrown, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'nature_structure',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        verdigris_marble: { stone: '#EAE3D5', dark: '#6E747E', serpent: '#3A7A68', bronze: '#D4A24C', cloth: '#B8333E', glow: '#FF9E2C' },
        obsidian_gold: { stone: '#363C47', dark: '#22262E', serpent: '#2B323D', bronze: '#E2B44F', cloth: '#8C283A', glow: '#00E5FF' },
        sandstone_bronze: { stone: '#D8BC8E', dark: '#8A704E', serpent: '#6B563E', bronze: '#C68C3A', cloth: '#A63A2B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.verdigris_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        statueHeight,
        plinthW: 3.36 * S,
        plinthH: 0.28 * S,
        plinthD: 3.36 * S,
        tier2W: 2.66 * S,
        tier2H: 0.24 * S,
        tier2D: 2.66 * S,
        pedW: 1.88 * S,
        pedH: 1.16 * S,
        pedD: 1.88 * S,
        pedCapH: 0.18 * S,
        colH: 1.86 * S * statueHeight,
        rColBase: 0.42 * S,
        rColTop: 0.34 * S,
        headLen: 0.78 * S,
        craniumW: 0.44 * S,
        craniumH: 0.34 * S,
        rEye: 0.052 * S,
        rOrb: 0.115 * S,
        rShield: 0.42 * S,
        rBrazier: 0.24 * S
    });

    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_arena_stone_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.90, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matSerpent = makeMat('mat_arena_serpent', 'primary_surface', {
        color: pal.serpent, roughness: 0.50, metalness: 0.22, hdrMetalness: 0.55,
        microTexture: true, microKind: 'scales', weathering: roleProfile.weatheringPreset
    });
    const matBronze = makeMat('mat_arena_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIvory = makeMat('mat_arena_ivory', 'secondary_trim', {
        color: '#F3EAD8', roughness: 0.34, metalness: 0.04, microTexture: true, microKind: 'horn_bone'
    });
    const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.verdigris_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_stone_dark) matByName.mat_arena_stone_dark.color.set(p.dark);
        if (matByName.mat_arena_serpent) matByName.mat_arena_serpent.color.set(p.serpent);
        if (matByName.mat_arena_bronze) matByName.mat_arena_bronze.color.set(p.bronze);
        if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
        if (matByName.mat_arena_glow) {
            matByName.mat_arena_glow.color.set(g);
            setDayEmissive(matByName.mat_arena_glow, g, 0.35);
            setNightEmissive(matByName.mat_arena_glow, g, 1.65);
        }
    });

    // 1. Stepped Arena Plinth & Classical Pedestal
    const plinthBase = markNamedPart(makeMesh(
        'arena_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45)),
        matStoneDark
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const tier2Y = L.plinthH - 0.015 * S;
    const plinthTier2 = markNamedPart(makeMesh(
        'arena_plinth_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.05 * S, 2, 2.45)),
        matStone
    ));
    plinthTier2.position.set(0, tier2Y + L.tier2H * 0.5, 0);
    animGroup.add(plinthTier2);

    const pedBaseY = tier2Y + L.tier2H - 0.015 * S;
    const pedBaseMold = makeMesh(
        'arena_pedestal_base_mold',
        makeRoundedBox(L.pedW + 0.22 * S, 0.16 * S, L.pedD + 0.22 * S, 0.04 * S, 2, 2.45),
        matStoneDark
    );
    pedBaseMold.position.set(0, pedBaseY + 0.08 * S, 0);
    animGroup.add(pedBaseMold);

    const pedBody = markNamedPart(makeMesh(
        'arena_pedestal_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.05 * S, 2, 2.5, 0.92)),
        matStone
    ));
    pedBody.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedBody);

    const pedCapY = pedBaseY + L.pedH - 0.02 * S;
    const pedCap = markNamedPart(makeMesh(
        'arena_pedestal_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.26 * S, L.pedCapH, L.pedD + 0.26 * S, 0.045 * S, 2, 2.45)),
        matStoneDark
    ));
    pedCap.position.set(0, pedCapY + L.pedCapH * 0.5, 0);
    animGroup.add(pedCap);

    const pedTrimBand = makeMesh(
        'arena_pedestal_bronze_trim',
        makeRoundedBox(L.pedW + 0.14 * S, 0.07 * S, L.pedD + 0.14 * S, 0.02 * S, 1, 2.5),
        matBronze
    );
    pedTrimBand.position.set(0, pedCapY - 0.03 * S, 0);
    animGroup.add(pedTrimBand);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.pedH - 0.14 * S, 0.24 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`arena_pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matStoneDark);
            pil.position.set(sx * (L.pedW * 0.45), pedBaseY + L.pedH * 0.5, sz * (L.pedD * 0.45));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    // Front & Back Recessed Relief Bays (proud of tapered pedestal wall)
    const recessY = pedBaseY + L.pedH * 0.52;
    const zWallAtRecess = L.pedD * 0.5 * (1 - 0.08 * 0.52);
    const frontBay = markNamedPart(makeMesh(
        'arena_front_plaque_bay',
        makeRecessedPanel(1.12 * S, 0.72 * S, 0.14 * S, 0.10 * S, 0.07 * S, 0.018 * S),
        matStoneDark
    ));
    frontBay.position.set(0, recessY, zWallAtRecess + 0.055 * S);
    animGroup.add(frontBay);

    const backBay = makeMesh(
        'arena_back_plaque_bay',
        makeRecessedPanel(1.12 * S, 0.72 * S, 0.14 * S, 0.10 * S, 0.07 * S, 0.018 * S),
        matStoneDark
    );
    backBay.position.set(0, recessY, -(zWallAtRecess + 0.055 * S));
    backBay.rotation.y = Math.PI;
    animGroup.add(backBay);

    const matArenaCrest = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: '#242933', primaryColor: pal.bronze, accentColor: pal.cloth
        });
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, h * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F3EAD8';
        ctx2d.font = 'bold 44px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARENA IX', w * 0.5, h * 0.80, w - 80);
    }, { width: 512, height: 320, roughness: 0.36, metalness: 0.24 });

    mountSurfaceDecal('arena_front_crest_decal', frontBay, matArenaCrest, [0.86 * S, 0.50 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.065 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const backReliefBar = makeMesh('arena_back_laurel_bar', makeRoundedBox(0.76 * S, 0.12 * S, 0.06 * S, 0.02 * S, 1, 2.5), matBronze);
    backReliefBar.position.set(0, recessY, -(zWallAtRecess + 0.06 * S));
    const backReliefBoss = makeMesh('arena_back_laurel_boss', new THREE.SphereGeometry(0.14 * S, 10, 8), matBronze);
    backReliefBoss.scale.set(1.0, 1.0, 0.45);
    backReliefBoss.position.set(0, recessY, -(zWallAtRecess + 0.075 * S));
    animGroup.add(backReliefBar, backReliefBoss);

    // 2. Central Fluted Arena Column
    const colBaseY = pedCapY + L.pedCapH - 0.02 * S;
    const colTopY = colBaseY + L.colH;
    const colProfile = [
        [0, 0],
        [L.rColBase * 1.32, 0],
        [L.rColBase * 1.32, 0.09 * S],
        [L.rColBase * 1.18, 0.16 * S],
        [L.rColBase * 1.24, 0.22 * S],
        [L.rColBase, 0.28 * S],
        [L.rColTop, L.colH - 0.24 * S],
        [L.rColTop * 1.18, L.colH - 0.16 * S],
        [L.rColTop * 1.36, L.colH - 0.08 * S],
        [L.rColTop * 1.36, L.colH],
        [0, L.colH]
    ];
    const colShaft = markNamedPart(makeMesh('arena_central_column', makeLatheProfile(colProfile, 20), matStone));
    colShaft.position.set(0, colBaseY, 0);
    animGroup.add(colShaft);

    const fluteGeo = makeRoundedBox(0.085 * S, L.colH - 0.56 * S, 0.075 * S, 0.02 * S, 1, 2.4, 0.85);
    for (let fi = 0; fi < 8; fi++) {
        const ang = (fi / 8) * Math.PI * 2;
        const rMid = (L.rColBase + L.rColTop) * 0.5 - 0.015 * S;
        const flute = makeMesh(`arena_column_flute_${fi + 1}`, fluteGeo, matStoneDark);
        flute.position.set(Math.sin(ang) * rMid, colBaseY + L.colH * 0.5, Math.cos(ang) * rMid);
        flute.rotation.y = ang;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const capAbacus = makeMesh(
        'arena_column_abacus',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rColTop * 2.95, 0.14 * S, L.rColTop * 2.95, 0.03 * S, 2, 2.5)),
        matStoneDark
    );
    capAbacus.position.set(0, colTopY + 0.05 * S, 0);
    animGroup.add(capAbacus);

    // 3. Helical Coiled Arena Serpent Body, Flared Hood & Draconic Head
    const evalColRadius = (y) => {
        const t = clamp((y - colBaseY) / L.colH, 0, 1, 0);
        return L.rColBase * (1 - t) + L.rColTop * t;
    };

    const bodyPts = [];
    const bodyRadii = [];
    const coilSamples = 24;
    for (let i = 0; i <= coilSamples; i++) {
        const u = i / coilSamples;
        const y = colBaseY - 0.03 * S + u * (L.colH + 0.08 * S);
        const theta = -Math.PI * 0.65 + u * Math.PI * 3.15;
        const rTube = (0.11 + 0.14 * Math.sin(u * Math.PI * 0.72) + 0.05 * u) * S;
        const rOrbit = evalColRadius(y) + rTube * 0.74;
        bodyPts.push([Math.sin(theta) * rOrbit, y, Math.cos(theta) * rOrbit]);
        bodyRadii.push(rTube);
    }

    // Rearing S-curve neck rising above column abacus toward +Z
    const neckBaseY = colTopY + 0.08 * S;
    const neckPts = [
        [0.14 * S, neckBaseY + 0.24 * S, -0.14 * S],
        [0.04 * S, neckBaseY + 0.56 * S, -0.22 * S],
        [0.0, neckBaseY + 0.88 * S, -0.06 * S],
        [0.0, neckBaseY + 1.06 * S, 0.20 * S]
    ];
    const neckRadii = [0.22 * S, 0.20 * S, 0.175 * S, 0.155 * S];
    for (let i = 0; i < neckPts.length; i++) {
        bodyPts.push(neckPts[i]);
        bodyRadii.push(neckRadii[i]);
    }

    const serpentBodyGeo = makeTaperedTube(bodyPts, bodyRadii, 48, 14, { capEnds: true });
    const serpentBody = markNamedPart(makeMesh('arena_serpent_body', serpentBodyGeo, matSerpent));
    animGroup.add(serpentBody);
    serpentBodyGeo.dispose();

    // Sculpted Dorsal Spine Crests along upper coils & neck
    const crestGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.068 * S, 0.20 * S, 5)));
    const crestIndices = [16, 19, 22, 24, 25, 26];
    for (let ci = 0; ci < crestIndices.length; ci++) {
        const idx = crestIndices[ci];
        const pt = bodyPts[idx];
        const nextPt = bodyPts[Math.min(idx + 1, bodyPts.length - 1)];
        const crest = makeMesh(`serpent_dorsal_crest_${ci + 1}`, crestGeo, matBronze);
        crest.position.set(pt[0], pt[1] + bodyRadii[idx] * 0.72, pt[2] - 0.04 * S);
        crest.rotation.set(-0.42, Math.atan2(nextPt[0] - pt[0], nextPt[2] - pt[2]), 0);
        animGroup.add(crest);
    }
    crestGeo.dispose();

    // Flared Cobra Arena Hood framing the rearing neck
    const hoodPts2D = [
        [0.0, -0.34 * S],
        [0.44 * S, -0.18 * S],
        [0.54 * S, 0.10 * S],
        [0.38 * S, 0.36 * S],
        [0.06 * S, 0.42 * S],
        [0.0, 0.24 * S]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts2D, 0.085 * S, 0.022 * S, { cornerRadius: 0.03 * S }));
    const hoodY = neckBaseY + 0.74 * S;
    const hoodZ = -0.09 * S;
    for (const sgn of [-1, 1]) {
        const hood = markNamedPart(makeMesh(`serpent_hood_${sgn > 0 ? 'l' : 'r'}`, hoodGeo, matSerpent));
        hood.position.set(sgn * 0.05 * S, hoodY, hoodZ);
        if (sgn < 0) hood.rotation.y = Math.PI;
        hood.rotation.z = sgn * -0.14;
        hood.rotation.x = -0.18;
        animGroup.add(hood);

        const ribPtA = [sgn * 0.14 * S, hoodY - 0.14 * S, hoodZ + 0.05 * S];
        const ribPtB = [sgn * 0.48 * S, hoodY + 0.08 * S, hoodZ + 0.02 * S];
        makeStrutBetween(`serpent_hood_rib_${sgn > 0 ? 'l' : 'r'}`, ribPtA, ribPtB, [0.028 * S, 0.018 * S], matBronze, {
            parent: animGroup, embed: 0.02 * S
        });
    }
    hoodGeo.dispose();

    // Sculpted Draconic Serpent Head, Open Jaw, Fangs, Eyes & Venom/Solar Orb
    const headPos = [0, neckBaseY + 1.06 * S, 0.22 * S];
    const headPitch = 0.24;
    const headGroup = new THREE.Group();
    headGroup.name = 'serpent_head_assembly';
    headGroup.position.set(headPos[0], headPos[1], headPos[2]);
    headGroup.rotation.x = headPitch;
    animGroup.add(headGroup);

    const headGeo = makeCreatureHeadLoft({
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.24 * S,
        snoutH: 0.16 * S,
        snoutDrop: 0.04 * S,
        browRidge: 0.075 * S
    });
    const headMesh = markNamedPart(makeMesh('serpent_upper_skull', headGeo, matSerpent));
    headGroup.add(headMesh);
    headGeo.dispose();

    const lowerJaw = markNamedPart(makeMesh(
        'serpent_lower_jaw',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.50 * S, 0.03 * S, 2, 2.4, 0.78)),
        matSerpent
    ));
    lowerJaw.position.set(0, -0.14 * S, 0.24 * S);
    lowerJaw.rotation.x = 0.34;
    headGroup.add(lowerJaw);

    const fangGeo = makeTaperedTube([[0, 0, 0], [0, -0.09 * S, 0.02 * S], [0, -0.17 * S, -0.01 * S]], [0.026 * S, 0.018 * S, 0.005 * S], 8, 8, { capEnds: true });
    for (const sgn of [-1, 1]) {
        const fang = makeMesh(`serpent_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matIvory);
        fang.position.set(sgn * 0.075 * S, -0.02 * S, 0.46 * S);
        headGroup.add(fang);

        const hornGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.12 * S, 0.14 * S, -0.16 * S], [sgn * 0.22 * S, 0.30 * S, -0.34 * S]],
            [0.055 * S, 0.038 * S, 0.012 * S], 10, 8, { capEnds: true }
        );
        const horn = makeMesh(`serpent_brow_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matIvory);
        horn.position.set(sgn * 0.14 * S, 0.11 * S, -0.02 * S);
        headGroup.add(horn);
        hornGeo.dispose();

        const eye = makeMesh(`serpent_eye_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(L.rEye, 10, 8), matGlow, false);
        eye.position.set(sgn * 0.165 * S, 0.05 * S, 0.19 * S);
        headGroup.add(eye);
    }
    fangGeo.dispose();

    const mouthOrb = markNamedPart(makeMesh('serpent_mouth_orb', makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 1)), matGlow, false));
    mouthOrb.position.set(0, -0.08 * S, 0.32 * S);
    headGroup.add(mouthOrb);
    makeStrutBetween('serpent_orb_mount_pin', [0, -0.01 * S, 0.28 * S], [0, -0.08 * S, 0.32 * S], 0.022 * S, matBronze, {
        parent: headGroup, embed: 0.02 * S
    });

    // 4. Hero Asymmetric Gladiator Trophy Accents (Front-Left Buckler + Back-Right Fallen Drum)
    const shieldProfile = [
        [0, 0],
        [L.rShield, 0],
        [L.rShield, 0.045 * S],
        [L.rShield * 0.72, 0.085 * S],
        [L.rShield * 0.28, 0.135 * S],
        [0, 0.145 * S]
    ];
    const buckler = markNamedPart(makeMesh('arena_gladiator_buckler', makeLatheProfile(shieldProfile, 18), matBronze));
    buckler.position.set(L.pedW * 0.5 + 0.16 * S, tier2Y + L.tier2H + L.rShield * 0.86, L.pedD * 0.24);
    buckler.rotation.set(0.18, 0.62, -Math.PI * 0.42);
    animGroup.add(buckler);

    const drumGeo = makeLatheProfile([[0, 0], [0.28 * S, 0], [0.27 * S, 0.34 * S], [0, 0.34 * S]], 14);
    const fallenDrum = makeMesh('arena_fallen_drum', drumGeo, matStone);
    fallenDrum.position.set(-(L.pedW * 0.5 + 0.22 * S), tier2Y + L.tier2H + 0.25 * S, -L.pedD * 0.26);
    fallenDrum.rotation.set(Math.PI * 0.5, 0.45 + (rand() - 0.5) * 0.08, 0);
    animGroup.add(fallenDrum);
    drumGeo.dispose();

    const bannerGeo = makeRoundedBox(0.42 * S, 0.62 * S, 0.045 * S, 0.015 * S, 1, 2.4, 0.84);
    const sideBanner = makeMesh('arena_side_cloth_banner', bannerGeo, matCloth);
    sideBanner.position.set(-(L.pedW * 0.5 + 0.04 * S), pedBaseY + L.pedH * 0.62, 0.12 * S);
    sideBanner.rotation.y = -Math.PI * 0.5;
    animGroup.add(sideBanner);
    bannerGeo.dispose();

    // 5. Optional Structure Knob A: Corner Arena Braziers
    if (hasBraziers) {
        const bowlProfile = [
            [0, 0],
            [L.rBrazier * 0.62, 0],
            [L.rBrazier * 0.52, 0.10 * S],
            [L.rBrazier * 0.42, 0.24 * S],
            [L.rBrazier * 1.05, 0.46 * S],
            [L.rBrazier * 1.15, 0.56 * S],
            [L.rBrazier * 0.88, 0.56 * S],
            [L.rBrazier * 0.72, 0.44 * S],
            [0, 0.42 * S]
        ];
        const bowlGeo = makeLatheProfile(bowlProfile, 14);
        const emberGeo = new THREE.SphereGeometry(L.rBrazier * 0.72, 10, 6);
        const flameGeo = makeFaceted(new THREE.ConeGeometry(L.rBrazier * 0.52, 0.34 * S, 5));

        for (const [bi, bx, bz] of [
            [1, -0.82, 0.82],
            [2, 0.82, 0.82],
            [3, -0.82, -0.82],
            [4, 0.82, -0.82]
        ]) {
            const brazier = markNamedPart(makeMesh(`arena_brazier_${bi}`, bowlGeo, matBronze));
            placeOnPlinth(brazier, plinthBase, { xRatio: bx, zRatio: bz, margin: 0.26 * S, embed: 0.02 * S });
            animGroup.add(brazier);

            const ember = makeMesh(`arena_brazier_ember_${bi}`, emberGeo, matGlow, false);
            ember.scale.set(1.0, 0.45, 1.0);
            ember.position.set(brazier.position.x, brazier.position.y + 0.46 * S, brazier.position.z);
            animGroup.add(ember);

            const flame = makeMesh(`arena_brazier_flame_${bi}`, flameGeo, matGlow, false);
            flame.position.set(brazier.position.x, brazier.position.y + 0.62 * S, brazier.position.z);
            flame.rotation.y = bi * 0.85;
            animGroup.add(flame);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        flameGeo.dispose();
    }

    // 6. Optional Structure Knob B: Bronze Column Collars, Draped Chains & Serpent Crown
    if (hasChainsAndCrown) {
        for (let ci = 0; ci < 2; ci++) {
            const cy = colBaseY + L.colH * (0.34 + ci * 0.34);
            const rRing = evalColRadius(cy) + 0.05 * S;
            const collarGeo = new THREE.TorusGeometry(rRing, 0.042 * S, 8, 20);
            collarGeo.rotateX(Math.PI * 0.5);
            const collar = makeMesh(`arena_column_collar_${ci + 1}`, collarGeo, matBronze);
            collar.position.set(0, cy, 0);
            animGroup.add(collar);
            collarGeo.dispose();
        }

        for (const sgn of [-1, 1]) {
            const chainPts = [
                [sgn * (L.rColBase + 0.04 * S), colBaseY + L.colH * 0.34, 0.06 * S],
                [sgn * (L.pedW * 0.34), colBaseY + 0.16 * S, L.pedD * 0.22],
                [sgn * (L.pedW * 0.45), pedCapY + L.pedCapH * 0.5, L.pedD * 0.45]
            ];
            const chainGeo = makeTaperedTube(chainPts, 0.032 * S, 12, 8, { capEnds: true });
            animGroup.add(markNamedPart(makeMesh(`arena_bronze_chain_${sgn > 0 ? 'l' : 'r'}`, chainGeo, matBronze)));
            chainGeo.dispose();
        }

        const crownProngGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.036 * S, 0.22 * S, 4)));
        for (const [pi, px, pz, rz] of [[1, 0, 0.06 * S, 0], [2, 0.10 * S, 0.02 * S, -0.28], [3, -0.10 * S, 0.02 * S, 0.28]]) {
            const prong = makeMesh(`serpent_crown_prong_${pi}`, crownProngGeo, matBronze);
            prong.position.set(px, 0.20 * S, pz);
            prong.rotation.z = rz;
            headGroup.add(prong);
        }
        crownProngGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    const headTopY = headPos[1] + 0.42 * S;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, headTopY + 0.12 * S, headPos[2]], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('mouth_fx', headGroup, [0, -0.08 * S, 0.56 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    const pedTotalH = pedCapY + L.pedCapH;
    addCollider({
        name: 'col_arena_pedestal',
        type: 'box',
        parentNode: animGroup,
        center: [0, pedTotalH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, pedTotalH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    const upperH = headTopY - pedTotalH;
    addCollider({
        name: 'col_arena_serpent_column',
        type: 'box',
        parentNode: animGroup,
        center: [0, pedTotalH + upperH * 0.5, 0.06 * S],
        halfExtents: [0.78 * S, upperH * 0.5, 0.78 * S],
        layer: 'architecture'
    });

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
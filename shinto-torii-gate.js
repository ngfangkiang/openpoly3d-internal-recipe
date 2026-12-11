// Asset: shinto_torii_gate | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional Myojin-style Shinto Torii Gate with upturned kasagi lintel, leaning korobi pillars, inscribed gaku plaque, and optional shimenawa + stone toro lanterns.
export const meta = {
    id: 'shinto_torii_gate',
    name: 'Shinto Torii Gate',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shrine_gateway', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['torii', 'gate', 'shrine', 'feudal_japan', 'architecture', 'east_asian', 'vinyl_chibi'],
    region: ['jp'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_lacquer', options: ['vermilion_lacquer', 'weathered_cedar', 'mossy_granite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.2 },
        hasShimenawaAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vermilion Shrine Gate', values: { colorway: 'vermilion_lacquer', accentColor: '', spanWidth: 3.4, hasShimenawaAndLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cedar Trail Gate', values: { colorway: 'weathered_cedar', accentColor: '', spanWidth: 2.8, hasShimenawaAndLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Imperial Torii', values: { colorway: 'vermilion_lacquer', accentColor: '#E6B84C', spanWidth: 4.2, hasShimenawaAndLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Shrine', values: { colorway: 'vermilion_lacquer', accentColor: '#FF9E2C', spanWidth: 3.6, hasShimenawaAndLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mossy Granite Gate', values: { colorway: 'mossy_granite', accentColor: '#7BE8A0', spanWidth: 3.8, hasShimenawaAndLanterns: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['japanese_stone_lantern', 'shinto_shrine_pavilion', 'wooden_ema_board', 'stone_komainu_guardian'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_lacquer', 'weathered_cedar', 'mossy_granite'], 'vermilion_lacquer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanWidth = clamp(options.spanWidth, 2.8, 4.2, 3.4);
    const hasShimenawaAndLanterns = options.hasShimenawaAndLanterns !== undefined ? Boolean(options.hasShimenawaAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spanWidth, hasShimenawaAndLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vermilion_lacquer: {
            primary: '#C93A2B', kasagi: '#2C3138', stone: '#7C848E', darkStone: '#3B4048',
            timber: '#6E4726', brass: '#D8A848', rope: '#CBB27C', moss: '#4E8C46', glow: '#FF9E2C'
        },
        weathered_cedar: {
            primary: '#8E5B38', kasagi: '#3A322C', stone: '#7A8086', darkStone: '#44484E',
            timber: '#5C3B22', brass: '#C49A4A', rope: '#C5AC78', moss: '#528E44', glow: '#FFAD42'
        },
        mossy_granite: {
            primary: '#868E96', kasagi: '#4A525B', stone: '#747C84', darkStone: '#4E555E',
            timber: '#66503C', brass: '#B69A5C', rope: '#BFA97E', moss: '#46864A', glow: '#7BE8A0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_lacquer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (spanWidth + 2.5) * S,
        plinthH: 0.24 * S,
        plinthD: 2.55 * S,
        pillarHalfSpan: (spanWidth * 0.5) * S,
        pillarBaseY: 0.22 * S,
        pillarH: 3.65 * S,
        pillarTilt: 0.042,
        rPillarBot: 0.235 * S,
        rPillarTop: 0.195 * S,
        nukiY: 3.08 * S,
        nukiW: (spanWidth + 1.42) * S,
        nukiH: 0.26 * S,
        nukiD: 0.20 * S,
        shimakiY: 3.84 * S,
        shimakiHalfW: (spanWidth * 0.5 + 1.06) * S,
        shimakiH: 0.24 * S,
        shimakiD: 0.44 * S,
        kasagiHalfW: (spanWidth * 0.5 + 1.24) * S,
        kasagiH: 0.26 * S,
        kasagiD: 0.56 * S,
        kasagiRise: 0.34 * S,
        kasagiTopY: 4.38 * S,
        gakuW: 0.58 * S,
        gakuH: 0.78 * S,
        gakuD: 0.14 * S
    });

    const isGranite = colorway === 'mossy_granite';
    const matPrimary = makeMat('mat_torii_primary', isGranite ? 'stone_mineral' : 'primary_surface', {
        color: pal.primary,
        roughness: isGranite ? 0.84 : 0.42,
        metalness: 0.04,
        surfaceFinish: isGranite ? 'matte' : 'satin',
        microKind: isGranite ? 'stone' : 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matKasagi = makeMat('mat_torii_kasagi', 'secondary_trim', {
        color: pal.kasagi, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matStone = makeMat('mat_torii_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, microKind: 'stone'
    });
    const matDarkStone = makeMat('mat_torii_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.82, metalness: 0.04, microKind: 'stone'
    });
    const matTimber = makeMat('mat_torii_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_torii_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_torii_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPaper = makeMat('mat_torii_paper', 'cloth_accent', {
        color: '#FFF8EC', roughness: 0.76, metalness: 0.01
    });
    const matMoss = makeMat('mat_torii_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_torii_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_lacquer;
        const g = rHex(applied.accentColor, p.glow);
        const gran = applied.colorway === 'mossy_granite';
        if (matByName.mat_torii_primary) {
            matByName.mat_torii_primary.color.set(p.primary);
            setBasePbr(matByName.mat_torii_primary, { roughness: gran ? 0.84 : 0.42, metalness: 0.04 });
        }
        if (matByName.mat_torii_kasagi) matByName.mat_torii_kasagi.color.set(p.kasagi);
        if (matByName.mat_torii_stone) matByName.mat_torii_stone.color.set(p.stone);
        if (matByName.mat_torii_dark_stone) matByName.mat_torii_dark_stone.color.set(p.darkStone);
        if (matByName.mat_torii_timber) matByName.mat_torii_timber.color.set(p.timber);
        if (matByName.mat_torii_brass) matByName.mat_torii_brass.color.set(p.brass);
        if (matByName.mat_torii_rope) matByName.mat_torii_rope.color.set(p.rope);
        if (matByName.mat_torii_moss) matByName.mat_torii_moss.color.set(p.moss);
        if (matByName.mat_torii_lantern_glow) {
            matByName.mat_torii_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_torii_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_torii_lantern_glow, g, 1.50);
        }
    });

    const evalPillarX = (sgn, y) => sgn * (L.pillarHalfSpan - Math.max(0, y - L.pillarBaseY) * Math.tan(L.pillarTilt));

    // 1. Stepped Diorama Stone Plinth & Flagstone Path
    const plinth = markNamedPart(makeMesh('torii_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stepGeo = makeRoundedBox(Math.min(2.1 * S, L.pillarHalfSpan * 1.45), 0.12 * S, 0.44 * S, 0.035 * S, 2, 2.45);
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
        const step = makeMesh(`torii_plinth_step_${tag}`, stepGeo, matDarkStone);
        step.position.set(0, 0.06 * S, sz * (L.plinthD * 0.5 + 0.14 * S));
        animGroup.add(step);
    }
    stepGeo.dispose();

    const flagstoneGeo = makeRoundedBox(0.92 * S, 0.065 * S, 0.54 * S, 0.025 * S, 2, 2.35);
    for (const [idx, fz, fx] of [[1, 0.72 * S, -0.04 * S], [2, 0.0, 0.05 * S], [3, -0.72 * S, -0.03 * S]]) {
        const fs = makeMesh(`torii_flagstone_${idx}`, flagstoneGeo, matDarkStone);
        fs.position.set(fx, L.plinthH + 0.018 * S, fz);
        fs.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(fs);
    }
    flagstoneGeo.dispose();

    // 2. Twin Leaning Pillars (Hashira), Kamebara Bases, Nemaki Sleeves & Daiwa Collars
    const kamebaraGeo = makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.44 * S, 0.06 * S], [0.39 * S, 0.16 * S],
        [0.34 * S, 0.24 * S], [0.30 * S, 0.28 * S], [0, 0.28 * S]
    ], 16, null, 45);
    const nemakiGeo = makeLatheProfile([
        [0, 0], [0.31 * S, 0], [0.32 * S, 0.08 * S], [0.285 * S, 0.14 * S],
        [0.275 * S, 0.62 * S], [0.295 * S, 0.68 * S], [0.255 * S, 0.73 * S], [0, 0.73 * S]
    ], 16, null, 42);
    const pillarGeo = makeLatheProfile([
        [0, 0], [L.rPillarBot, 0], [L.rPillarBot * 0.99, L.pillarH * 0.18],
        [L.rPillarBot * 0.93, L.pillarH * 0.55], [L.rPillarTop * 1.02, L.pillarH * 0.92],
        [L.rPillarTop, L.pillarH], [0, L.pillarH]
    ], 18, null, 48);
    const daiwaGeo = makeLatheProfile([
        [0, 0], [L.rPillarTop * 1.06, 0], [L.rPillarTop * 1.24, 0.06 * S],
        [L.rPillarTop * 1.26, 0.16 * S], [L.rPillarTop * 1.12, 0.21 * S], [0, 0.21 * S]
    ], 16, null, 44);
    const bandGeo = makeLatheProfile([
        [0, 0], [L.rPillarBot * 1.04, 0], [L.rPillarBot * 1.09, 0.04 * S],
        [L.rPillarBot * 1.09, 0.11 * S], [L.rPillarBot * 1.04, 0.15 * S], [0, 0.15 * S]
    ], 16, null, 42);

    const leftColParts = [];
    const rightColParts = [];
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const baseX = sgn * L.pillarHalfSpan;
        const kame = markNamedPart(makeMesh(`torii_kamebara_${side}`, kamebaraGeo, matDarkStone));
        kame.position.set(baseX, L.pillarBaseY, 0);

        const nemaki = markNamedPart(makeMesh(`torii_nemaki_${side}`, nemakiGeo, matKasagi));
        nemaki.position.set(baseX, L.pillarBaseY + 0.22 * S, 0);
        nemaki.rotation.z = sgn * L.pillarTilt;

        const pillar = markNamedPart(makeMesh(`torii_pillar_${side}`, pillarGeo, matPrimary));
        pillar.position.set(baseX, L.pillarBaseY + 0.20 * S, 0);
        pillar.rotation.z = sgn * L.pillarTilt;

        const bandY = L.pillarBaseY + 1.02 * S;
        const band = makeMesh(`torii_pillar_band_${side}`, bandGeo, matBrass);
        band.position.set(evalPillarX(sgn, bandY), bandY, 0);
        band.rotation.z = sgn * L.pillarTilt;

        const daiwaY = L.shimakiY - 0.24 * S;
        const daiwa = makeMesh(`torii_daiwa_${side}`, daiwaGeo, matKasagi);
        daiwa.position.set(evalPillarX(sgn, daiwaY), daiwaY, 0);
        daiwa.rotation.z = sgn * L.pillarTilt;

        animGroup.add(kame, nemaki, pillar, band, daiwa);
        if (sgn > 0) leftColParts.push(kame, nemaki, pillar);
        else rightColParts.push(kame, nemaki, pillar);
    }
    kamebaraGeo.dispose(); nemakiGeo.dispose(); pillarGeo.dispose(); daiwaGeo.dispose(); bandGeo.dispose();

    // 3. Lower Tie-Beam (Nuki), Kusabi Wedges & Brass End Caps
    const nukiBeam = markNamedPart(makeMesh('torii_nuki_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.nukiW, L.nukiH, L.nukiD, 0.04 * S, 2, 2.45)), matPrimary));
    nukiBeam.position.set(0, L.nukiY, 0);
    animGroup.add(nukiBeam);

    const kusabiTopGeo = makeRoundedBox(0.56 * S, 0.11 * S, L.nukiD + 0.08 * S, 0.025 * S, 2, 2.5);
    const kusabiBotGeo = makeRoundedBox(0.52 * S, 0.10 * S, L.nukiD + 0.06 * S, 0.025 * S, 2, 2.5);
    const nukiCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.nukiH + 0.04 * S, L.nukiD + 0.04 * S, 0.025 * S, 2, 2.5));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const pxAtNuki = evalPillarX(sgn, L.nukiY);
        const kTop = makeMesh(`torii_kusabi_top_${side}`, kusabiTopGeo, matKasagi);
        kTop.position.set(pxAtNuki, L.nukiY + L.nukiH * 0.5 + 0.03 * S, 0);
        const kBot = makeMesh(`torii_kusabi_bot_${side}`, kusabiBotGeo, matKasagi);
        kBot.position.set(pxAtNuki, L.nukiY - L.nukiH * 0.5 - 0.025 * S, 0);
        const cap = makeMesh(`torii_nuki_cap_${side}`, nukiCapGeo, matBrass);
        cap.position.set(sgn * (L.nukiW * 0.5 - 0.01 * S), L.nukiY, 0);
        animGroup.add(kTop, kBot, cap);
    }
    kusabiTopGeo.dispose(); kusabiBotGeo.dispose(); nukiCapGeo.dispose();

    // 4. Sweeping Upturned Shimaki (Under-Lintel) & Kasagi (Curved Top Cap)
    const buildCurvedBeamPts = (halfW, botH, topH, rise, tipFlare) => {
        const segs = 14;
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const u = -1 + (2 * i) / segs;
            const curve = rise * Math.pow(Math.abs(u), 2.35);
            const x = u * (halfW + tipFlare * Math.abs(u));
            pts.push([x, topH + curve]);
        }
        for (let i = segs; i >= 0; i--) {
            const u = -1 + (2 * i) / segs;
            const curve = rise * 0.72 * Math.pow(Math.abs(u), 2.35);
            const x = u * halfW;
            pts.push([x, botH + curve]);
        }
        return pts;
    };

    const shimakiGeo = makeBeveledExtrude(
        buildCurvedBeamPts(L.shimakiHalfW, -L.shimakiH * 0.5, L.shimakiH * 0.5, L.kasagiRise * 0.65, 0.08 * S),
        L.shimakiD, 0.032 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 }
    );
    const shimakiMesh = markNamedPart(makeMesh('torii_shimaki_beam', shimakiGeo, matPrimary));
    shimakiMesh.position.set(0, L.shimakiY, 0);
    animGroup.add(shimakiMesh);

    const kasagiY = L.shimakiY + L.shimakiH * 0.5 + L.kasagiH * 0.42;
    const kasagiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        buildCurvedBeamPts(L.kasagiHalfW, -L.kasagiH * 0.5, L.kasagiH * 0.5, L.kasagiRise, 0.14 * S),
        L.kasagiD, 0.038 * S, { axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 2 }
    ));
    const kasagiMesh = markNamedPart(makeMesh('torii_kasagi_cap', kasagiGeo, matKasagi));
    kasagiMesh.position.set(0, kasagiY, 0);
    animGroup.add(kasagiMesh);

    const ridgeGeo = makeBeveledExtrude(
        buildCurvedBeamPts(L.kasagiHalfW * 0.96, -0.04 * S, 0.07 * S, L.kasagiRise * 1.02, 0.06 * S),
        0.18 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 1 }
    );
    const kasagiRidge = makeMesh('torii_kasagi_ridge', ridgeGeo, matDarkStone);
    kasagiRidge.position.set(0, kasagiY + L.kasagiH * 0.5 + 0.01 * S, 0);
    animGroup.add(kasagiRidge);

    const tipOrnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, L.kasagiH + 0.06 * S, L.kasagiD + 0.05 * S, 0.025 * S, 2, 2.5));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const tipCap = makeMesh(`torii_kasagi_tip_${side}`, tipOrnGeo, matBrass);
        tipCap.position.set(sgn * (L.kasagiHalfW + 0.04 * S), kasagiY + L.kasagiRise * 0.86, 0);
        tipCap.rotation.z = sgn * 0.24;
        animGroup.add(tipCap);
    }
    tipOrnGeo.dispose();

    // 5. Central Gakuzuka Strut & Framed Inscribed Gaku Nameplate
    const gakuCenterY = (L.nukiY + L.shimakiY) * 0.5;
    const gakuzukaH = (L.shimakiY - L.nukiY) + 0.06 * S;
    const gakuzuka = markNamedPart(makeMesh('torii_gakuzuka_strut', makeRoundedBox(0.28 * S, gakuzukaH, 0.22 * S, 0.03 * S, 2, 2.5), matPrimary));
    gakuzuka.position.set(0, gakuCenterY, 0);
    animGroup.add(gakuzuka);

    const gakuFrame = markNamedPart(makeMesh('torii_gaku_plaque', makeRecessedPanel(L.gakuW, L.gakuH, L.gakuD, 0.062 * S, 0.065 * S, 0.018 * S), matKasagi));
    gakuFrame.position.set(0, gakuCenterY + 0.02 * S, 0.16 * S);
    gakuFrame.rotation.x = 0.06;
    animGroup.add(gakuFrame);

    const gakuTrim = makeMesh('torii_gaku_brass_crest', bakeConvexEdgeHighlight(makeRoundedBox(L.gakuW + 0.06 * S, 0.09 * S, L.gakuD + 0.03 * S, 0.02 * S, 2, 2.5)), matBrass);
    gakuTrim.position.set(0, gakuCenterY + L.gakuH * 0.5 + 0.02 * S, 0.18 * S);
    gakuTrim.rotation.x = 0.06;
    animGroup.add(gakuTrim);

    const gakuBackBrace = makeMesh('torii_gaku_back_brace', makeRoundedBox(0.42 * S, 0.52 * S, 0.10 * S, 0.025 * S, 2, 2.5), matTimber);
    gakuBackBrace.position.set(0, gakuCenterY + 0.02 * S, -0.11 * S);
    animGroup.add(gakuBackBrace);

    const gakuDecalMat = makeCanvasDecal('mat_torii_gaku_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2228';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = Math.round(w * 0.045);
        ctx2d.strokeRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88);
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: '#1D2228', primaryColor: '#E6B84C', accentColor: '#C93A2B', transparentBg: true
        });
        ctx2d.fillStyle = '#F7D36B';
        ctx2d.font = `bold ${Math.round(h * 0.22)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('神', w * 0.5, h * 0.34, w * 0.65);
        ctx2d.fillText('社', w * 0.5, h * 0.68, w * 0.65);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.25, transparent: false });
    mountSurfaceDecal('torii_gaku_inscription', gakuFrame, gakuDecalMat, [L.gakuW - 0.14 * S, L.gakuH - 0.14 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.065 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 6. Hero Asymmetric Diorama Accents (Clamped Inside Plinth Bounds)
    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.12 });
    const boulderGeo = makeSmoothBlob(0.24 * S, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.30, scaleY: 0.72, scaleZ: 1.05 });
    const bushX = -(L.pillarHalfSpan + 0.64 * S);
    const bushZ = -0.58 * S;
    const bushMain = makeMesh('torii_moss_bush_1', bushGeo, matMoss);
    bushMain.position.set(bushX, L.plinthH + 0.16 * S, bushZ);
    const bushSub = makeMesh('torii_moss_bush_2', bushGeo, matMoss);
    bushSub.scale.set(0.74, 0.78, 0.74);
    bushSub.position.set(bushX + 0.34 * S, L.plinthH + 0.12 * S, bushZ - 0.16 * S);
    const boulder = makeMesh('torii_garden_boulder', boulderGeo, matStone);
    boulder.position.set(bushX + 0.22 * S, L.plinthH + 0.10 * S, bushZ + 0.26 * S);
    boulder.rotation.y = 0.5;
    animGroup.add(bushMain, bushSub, boulder);
    bushGeo.dispose(); boulderGeo.dispose();

    // Asymmetric Wooden Shrine Notice Board (Koma-fuda) on opposite rear-left wing
    const noticeX = L.pillarHalfSpan + 0.66 * S;
    const noticeZ = -0.56 * S;
    const noticePost = markNamedPart(makeMesh('torii_notice_post', makeRoundedBox(0.11 * S, 1.18 * S, 0.11 * S, 0.02 * S, 2, 2.5), matTimber));
    noticePost.position.set(noticeX, L.plinthH + 0.56 * S, noticeZ);
    const noticeBoard = makeMesh('torii_notice_board', makeRoundedBox(0.46 * S, 0.56 * S, 0.07 * S, 0.018 * S, 2, 2.5), matTimber);
    noticeBoard.position.set(noticeX, L.plinthH + 0.88 * S, noticeZ + 0.05 * S);
    const noticeRoof = makeMesh('torii_notice_roof', makeFlaredRoof(0.64 * S, 0.14 * S, 0.34 * S, 0.045 * S, 0.025 * S, { ridgeAxis: 'x' }), matKasagi);
    noticeRoof.position.set(noticeX, L.plinthH + 1.15 * S, noticeZ + 0.04 * S);
    animGroup.add(noticePost, noticeBoard, noticeRoof);

    const noticeDecalMat = makeCanvasDecal('mat_torii_notice_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#EFE3C8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#5C3B22';
        ctx2d.lineWidth = Math.round(w * 0.05);
        ctx2d.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx2d.fillStyle = '#2B231C';
        ctx2d.font = `bold ${Math.round(h * 0.17)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('参拝', w * 0.5, h * 0.36, w * 0.72);
        ctx2d.fillStyle = '#B8342A';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.68, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.68, metalness: 0.02, transparent: false });
    mountSurfaceDecal('torii_notice_plaque_decal', noticeBoard, noticeDecalMat, [0.38 * S, 0.46 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 7. Optional Shimenawa Sacred Rope, Shide Paper Streamers & Flanking Stone Toro Lanterns
    if (hasShimenawaAndLanterns) {
        const ropeY = L.nukiY - 0.16 * S;
        const ropeSpanX = evalPillarX(1, ropeY) - 0.04 * S;
        const ropePts = [];
        const ropeRadii = [];
        const rSegs = 12;
        for (let i = 0; i <= rSegs; i++) {
            const u = -1 + (2 * i) / rSegs;
            const sag = 0.24 * S * (1 - u * u);
            ropePts.push([u * ropeSpanX, ropeY - sag, 0.09 * S]);
            ropeRadii.push((0.045 + 0.065 * Math.cos(u * Math.PI * 0.5)) * S);
        }
        const shimenawa = markNamedPart(makeMesh('torii_shimenawa_rope', makeTaperedTube(ropePts, ropeRadii, 20, 10, { capEnds: true }), matRope));
        animGroup.add(shimenawa);

        const knotGeo = makeSmoothBlob(0.07 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 1.2, scaleZ: 1.1 });
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const knot = makeMesh(`torii_shimenawa_knot_${side}`, knotGeo, matRope);
            knot.position.set(sgn * (ropeSpanX - 0.04 * S), ropeY, 0.09 * S);
            animGroup.add(knot);
        }
        knotGeo.dispose();

        const shidePts = [
            [-0.03 * S, 0.0], [0.03 * S, 0.0], [0.07 * S, -0.10 * S], [0.01 * S, -0.14 * S],
            [0.06 * S, -0.24 * S], [-0.01 * S, -0.32 * S], [-0.07 * S, -0.22 * S], [-0.01 * S, -0.16 * S],
            [-0.06 * S, -0.08 * S]
        ];
        const shideGeo = makeBeveledExtrude(shidePts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
        for (const [idx, u] of [[1, -0.44], [2, 0.0], [3, 0.44]]) {
            const sx = u * ropeSpanX;
            const sag = 0.24 * S * (1 - u * u);
            const shide = makeMesh(`torii_shide_${idx}`, shideGeo, matPaper);
            shide.position.set(sx, ropeY - sag - 0.04 * S, 0.09 * S);
            shide.rotation.y = (rand() - 0.5) * 0.22;
            shide.rotation.z = (rand() - 0.5) * 0.08;
            animGroup.add(shide);
        }
        shideGeo.dispose();

        // Twin Flanking Stone Toro Lanterns (clamped inside plinth footprint)
        const lantBaseGeo = makeLatheProfile([
            [0, 0], [0.27 * S, 0], [0.28 * S, 0.06 * S], [0.21 * S, 0.14 * S],
            [0.14 * S, 0.20 * S], [0, 0.20 * S]
        ], 6, null, 38);
        const lantShaftGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.10 * S, 0.54 * S], [0.22 * S, 0.64 * S],
            [0.24 * S, 0.72 * S], [0, 0.72 * S]
        ], 6, null, 38);
        const lantCoreGeo = makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.03 * S, 2, 2.5);
        const lantRoofGeo = makeFlaredRoof(0.62 * S, 0.22 * S, 0.62 * S, 0.06 * S, 0.045 * S, { ridgeAxis: 'x' });
        const lantFinialGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0], [0.09 * S, 0.05 * S], [0.04 * S, 0.13 * S], [0, 0.17 * S]
        ], 10, null, 45);
        const lantPostGeo = makeRoundedBox(0.055 * S, 0.30 * S, 0.055 * S, 0.012 * S, 1, 2.6);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const lx = sgn * (L.pillarHalfSpan + 0.72 * S);
            const lz = 0.64 * S;
            const ly = L.plinthH - 0.02 * S;

            const lb = markNamedPart(makeMesh(`torii_lantern_base_${side}`, lantBaseGeo, matStone));
            lb.position.set(lx, ly, lz);
            const ls = makeMesh(`torii_lantern_shaft_${side}`, lantShaftGeo, matStone);
            ls.position.set(lx, ly + 0.18 * S, lz);
            const lc = markNamedPart(makeMesh(`torii_lantern_glow_${side}`, lantCoreGeo, matGlow, false));
            lc.position.set(lx, ly + 1.02 * S, lz);
            const lr = makeMesh(`torii_lantern_roof_${side}`, lantRoofGeo, matDarkStone);
            lr.position.set(lx, ly + 1.15 * S, lz);
            const lf = makeMesh(`torii_lantern_finial_${side}`, lantFinialGeo, matStone);
            lf.position.set(lx, ly + 1.38 * S, lz);
            animGroup.add(lb, ls, lc, lr, lf);

            for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
                const post = makeMesh(`torii_lantern_post_${side}_${cx > 0 ? 'p' : 'n'}${cz > 0 ? 'f' : 'b'}`, lantPostGeo, matStone);
                post.position.set(lx + cx * 0.135 * S, ly + 1.02 * S, lz + cz * 0.135 * S);
                animGroup.add(post);
            }
        }
        lantBaseGeo.dispose(); lantShaftGeo.dispose(); lantCoreGeo.dispose();
        lantRoofGeo.dispose(); lantFinialGeo.dispose(); lantPostGeo.dispose();
    }

    // 8. Standard Sockets & Walkthrough-Safe Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.kasagiTopY + 0.06 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.nukiY - 0.16 * S, 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_torii_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(leftColParts, { name: 'col_torii_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rightColParts, { name: 'col_torii_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([nukiBeam, shimakiMesh, kasagiMesh], { name: 'col_torii_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
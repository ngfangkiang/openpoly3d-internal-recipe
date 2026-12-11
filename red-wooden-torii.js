// Asset: red_wooden_torii | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional Myojin-style vermilion wooden Shinto shrine gate with upturned kasagi eaves,
// optional braided shimenawa rope, and asymmetric stone toro + hanging chochin lanterns.

export const meta = {
    id: 'red_wooden_torii',
    name: 'Red Wooden Torii',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'walkthrough_arch', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['torii', 'shrine', 'gate', 'feudal_japan', 'red', 'wooden', 'landmark', 'vinyl_chibi'],
    region: ['japan', 'east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_classic', options: ['vermilion_classic', 'imperial_gold', 'weathered_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateSpan: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        hasShimenawa: { type: 'boolean', group: 'structure', default: true },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vermilion Shrine Gate',
            values: { colorway: 'vermilion_classic', accentColor: '', gateSpan: 3.2, hasShimenawa: true, hasLanterns: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mountain Path Torii',
            values: { colorway: 'vermilion_classic', accentColor: '', gateSpan: 2.6, hasShimenawa: false, hasLanterns: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Imperial Torii',
            values: { colorway: 'imperial_gold', accentColor: '', gateSpan: 3.8, hasShimenawa: true, hasLanterns: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Evening',
            values: { colorway: 'vermilion_classic', accentColor: '#FF9E2C', gateSpan: 3.2, hasShimenawa: false, hasLanterns: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Weathered Cedar Gate',
            values: { colorway: 'weathered_cedar', accentColor: '#FFBE42', gateSpan: 3.5, hasShimenawa: true, hasLanterns: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['feudal_stone_lantern', 'feudal_wooden_shrine', 'feudal_cherry_blossom_tree', 'feudal_bamboo_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_classic', 'imperial_gold', 'weathered_cedar'], 'vermilion_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateSpan = clamp(options.gateSpan, 2.6, 3.8, 3.2);
    const hasShimenawa = options.hasShimenawa !== undefined ? Boolean(options.hasShimenawa) : true;
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gateSpan, hasShimenawa, hasLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vermilion_classic: {
            red: '#C83228', black: '#262930', stone: '#7A818B', darkWood: '#5A3822',
            brass: '#D8A648', moss: '#4E9946', rope: '#D6B676', glow: '#FF9E2C'
        },
        imperial_gold: {
            red: '#B82624', black: '#1E2128', stone: '#848A92', darkWood: '#4C2E1B',
            brass: '#E5B94C', moss: '#468C44', rope: '#DFC280', glow: '#FFBE42'
        },
        weathered_cedar: {
            red: '#A24634', black: '#34363C', stone: '#70777E', darkWood: '#5E422E',
            brass: '#BA9048', moss: '#589448', rope: '#C8AB74', glow: '#FF9632'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.26 * S;
    const deckH = 0.08 * S;
    const deckY = plinthH + deckH - 0.015 * S;
    const pillarH = 3.72 * S;
    const korobiRad = 0.036;

    const L = strictLayout({
        S,
        gateSpanM: gateSpan * S,
        halfSpan: gateSpan * 0.5 * S,
        plinthW: (gateSpan + 2.4) * S,
        plinthH,
        plinthD: 2.5 * S,
        deckH,
        deckY,
        pillarH,
        korobiRad,
        rPillarBot: 0.205 * S,
        rPillarTop: 0.172 * S,
        nukiY: deckY + pillarH * 0.74,
        nukiW: (gateSpan + 1.52) * S,
        nukiH: 0.23 * S,
        nukiD: 0.16 * S,
        lintelY: deckY + pillarH - 0.05 * S,
        shimakiHalfW: (gateSpan * 0.5 + 0.94) * S,
        kasagiHalfW: (gateSpan * 0.5 + 1.22) * S,
        plaqueCenterY: deckY + pillarH * 0.865
    });

    const matRed = makeMat('mat_torii_red', 'wood_natural', {
        color: pal.red, roughness: 0.44, metalness: 0.04, microKind: 'wood',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBlack = makeMat('mat_torii_black', 'secondary_trim', {
        color: pal.black, roughness: 0.38, metalness: 0.08, microKind: 'wood'
    });
    const matStone = makeMat('mat_torii_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matDarkWood = makeMat('mat_torii_darkwood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.74, metalness: 0.02
    });
    const matBrass = makeMat('mat_torii_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMoss = makeMat('mat_torii_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matRope = makeMat('mat_torii_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPaper = makeMat('mat_torii_paper', 'cloth_accent', {
        color: '#FAF4E8', roughness: 0.80, metalness: 0.01
    });
    const matGlow = makeMat('mat_torii_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueMat = makeCanvasDecal('mat_torii_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1E24';
        ctx2d.fillRect(0, 0, w, h);
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: '#1B1E24', primaryColor: '#E8BC52', accentColor: '#C83228'
        });
        ctx2d.fillStyle = '#1B1E24';
        ctx2d.fillRect(w * 0.20, h * 0.14, w * 0.60, h * 0.72);
        ctx2d.strokeStyle = '#E8BC52';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(w * 0.18, h * 0.12, w * 0.64, h * 0.76);
        ctx2d.fillStyle = '#F2C963';
        ctx2d.font = 'bold 124px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('神', w * 0.5, h * 0.37, w * 0.48);
        ctx2d.fillText('社', w * 0.5, h * 0.66, w * 0.48);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_torii_red) matByName.mat_torii_red.color.set(p.red);
        if (matByName.mat_torii_black) matByName.mat_torii_black.color.set(p.black);
        if (matByName.mat_torii_stone) matByName.mat_torii_stone.color.set(p.stone);
        if (matByName.mat_torii_darkwood) matByName.mat_torii_darkwood.color.set(p.darkWood);
        if (matByName.mat_torii_brass) matByName.mat_torii_brass.color.set(p.brass);
        if (matByName.mat_torii_moss) matByName.mat_torii_moss.color.set(p.moss);
        if (matByName.mat_torii_rope) matByName.mat_torii_rope.color.set(p.rope);
        if (matByName.mat_torii_glow) {
            matByName.mat_torii_glow.color.set(g);
            setDayEmissive(matByName.mat_torii_glow, g, 0.18);
            setNightEmissive(matByName.mat_torii_glow, g, 1.55);
        }
    });

    const evalPillarCenterX = (sgn, dy) => sgn * (L.halfSpan - Math.sin(L.korobiRad) * dy);
    const evalPillarRadius = (dy) => {
        const t = clamp(dy / L.pillarH, 0, 1, 0);
        return L.rPillarBot + (L.rPillarTop - L.rPillarBot) * t;
    };

    const makeCurvedBeamPoints = (halfW, botH, topH, tipLift, flareX, steps = 16) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const u = -1 + (2 * i) / steps;
            const x = u * (halfW + flareX);
            const lift = tipLift * u * u;
            pts.push([x, topH + lift]);
        }
        for (let i = steps; i >= 0; i--) {
            const u = -1 + (2 * i) / steps;
            const x = u * halfW;
            const lift = tipLift * 0.78 * u * u;
            pts.push([x, botH + lift]);
        }
        return pts;
    };

    // --- 1. Stepped Stone Diorama Plinth & Flagstone Path ---
    const plinthBase = markNamedPart(makeMesh(
        'torii_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45)),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDeck = makeMesh(
        'torii_plinth_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.18 * S, L.deckH, L.plinthD - 0.18 * S, 0.04 * S, 2, 2.5)),
        matStone
    );
    plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthDeck);

    const stepStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.07 * S, 0.52 * S, 0.025 * S, 2, 2.4));
    for (const [si, sz, sx, rotY] of [
        [1, 0.68 * S, 0.03 * S, 0.04],
        [2, 0.0, -0.02 * S, -0.03],
        [3, -0.68 * S, 0.02 * S, 0.05]
    ]) {
        const st = makeMesh(`torii_stepping_stone_${si}`, stepStoneGeo, matStone);
        st.position.set(sx, L.deckY + 0.018 * S, sz);
        st.rotation.y = rotY;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    const mossGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.15 });
    const mossOffsets = [
        [1, L.halfSpan + 0.42 * S, -0.58 * S, 0.95],
        [2, -(L.halfSpan + 0.44 * S), 0.56 * S, 1.05],
        [3, L.halfSpan - 0.52 * S, -0.78 * S, 0.78],
        [4, -(L.halfSpan - 0.48 * S), 0.76 * S, 0.82]
    ];
    for (const [mi, mx, mz, mScale] of mossOffsets) {
        const clX = clamp(mx, -(L.plinthW * 0.5 - 0.34 * S), L.plinthW * 0.5 - 0.34 * S, mx);
        const clZ = clamp(mz, -(L.plinthD * 0.5 - 0.34 * S), L.plinthD * 0.5 - 0.34 * S, mz);
        const m = makeMesh(`torii_moss_tuft_${mi}`, mossGeo, matMoss);
        m.position.set(clX, L.deckY + 0.09 * S * mScale, clZ);
        m.scale.setScalar(mScale);
        m.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(m);
    }
    mossGeo.dispose();

    // --- 2. Pillars (Hashira), Stone Pedestals (Kamebara), Base & Top Collars (Nemaki & Daiwa) ---
    const kamebaraGeo = makeLatheProfile([
        [0, -0.02 * S],
        [0.37 * S, -0.02 * S],
        [0.36 * S, 0.10 * S],
        [0.31 * S, 0.24 * S],
        [0.27 * S, 0.33 * S],
        [0, 0.33 * S]
    ], 12, null, 38);

    const nemakiGeo = makeLatheProfile([
        [0, 0.26 * S],
        [0.258 * S, 0.26 * S],
        [0.248 * S, 0.62 * S],
        [0.228 * S, 0.96 * S],
        [0, 0.96 * S]
    ], 16);

    const nemakiBandGeo = makeLatheProfile([
        [0, 0.91 * S],
        [0.242 * S, 0.91 * S],
        [0.242 * S, 0.975 * S],
        [0, 0.975 * S]
    ], 16);

    const hashiraGeo = makeLatheProfile([
        [0, 0.24 * S],
        [L.rPillarBot, 0.24 * S],
        [L.rPillarBot * 0.96, L.pillarH * 0.45],
        [L.rPillarTop, L.pillarH],
        [0, L.pillarH]
    ], 18);

    const daiwaGeo = makeLatheProfile([
        [0, -0.11 * S],
        [L.rPillarTop + 0.042 * S, -0.11 * S],
        [L.rPillarTop + 0.052 * S, 0.0],
        [L.rPillarTop + 0.048 * S, 0.11 * S],
        [0, 0.11 * S]
    ], 16);

    const daiwaBandGeo = makeLatheProfile([
        [0, -0.125 * S],
        [L.rPillarTop + 0.056 * S, -0.125 * S],
        [L.rPillarTop + 0.056 * S, -0.075 * S],
        [0, -0.075 * S]
    ], 16);

    const pillarNodes = { l: [], r: [] };
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.halfSpan;

        const kam = markNamedPart(makeMesh(`torii_kamebara_${side}`, kamebaraGeo, matStone));
        kam.position.set(px, L.deckY, 0);
        animGroup.add(kam);

        const nem = makeMesh(`torii_nemaki_${side}`, nemakiGeo, matBlack);
        nem.position.set(px, L.deckY, 0);
        nem.rotation.z = sgn * L.korobiRad;
        animGroup.add(nem);

        const nBand = makeMesh(`torii_nemaki_band_${side}`, nemakiBandGeo, matBrass);
        nBand.position.set(px, L.deckY, 0);
        nBand.rotation.z = sgn * L.korobiRad;
        animGroup.add(nBand);

        const pil = markNamedPart(makeMesh(`torii_hashira_${side}`, hashiraGeo, matRed));
        pil.position.set(px, L.deckY, 0);
        pil.rotation.z = sgn * L.korobiRad;
        animGroup.add(pil);

        const topDy = L.pillarH - 0.12 * S;
        const daiwaX = evalPillarCenterX(sgn, topDy);
        const daiwaY = L.deckY + Math.cos(L.korobiRad) * topDy;
        const daiwa = makeMesh(`torii_daiwa_${side}`, daiwaGeo, matBlack);
        daiwa.position.set(daiwaX, daiwaY, 0);
        daiwa.rotation.z = sgn * L.korobiRad;
        animGroup.add(daiwa);

        const dBand = makeMesh(`torii_daiwa_band_${side}`, daiwaBandGeo, matBrass);
        dBand.position.set(daiwaX, daiwaY, 0);
        dBand.rotation.z = sgn * L.korobiRad;
        animGroup.add(dBand);

        pillarNodes[side].push(kam, nem, pil);
    }
    kamebaraGeo.dispose(); nemakiGeo.dispose(); nemakiBandGeo.dispose();
    hashiraGeo.dispose(); daiwaGeo.dispose(); daiwaBandGeo.dispose();

    // --- 3. Lower Tie-Beam (Nuki), Wedges (Kusabi) & Brass End-Caps ---
    const nukiMesh = markNamedPart(makeMesh(
        'torii_nuki_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.nukiW, L.nukiH, L.nukiD, 0.025 * S, 2, 2.5)),
        matRed
    ));
    nukiMesh.position.set(0, L.nukiY, 0);
    animGroup.add(nukiMesh);

    const nukiCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.nukiH + 0.026 * S, L.nukiD + 0.026 * S, 0.02 * S, 2, 2.5));
    const kusabiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.nukiH + 0.13 * S, L.nukiD + 0.044 * S, 0.018 * S, 2, 2.5, 0.88));
    const nukiDy = L.nukiY - L.deckY;
    const rAtNuki = evalPillarRadius(nukiDy);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`torii_nuki_cap_${side}`, nukiCapGeo, matBrass);
        cap.position.set(sgn * (L.nukiW * 0.5 - 0.03 * S), L.nukiY, 0);
        animGroup.add(cap);

        const cx = evalPillarCenterX(sgn, nukiDy);
        for (const [kTag, kDir] of [['out', sgn], ['in', -sgn]]) {
            const wedge = makeMesh(`torii_kusabi_${side}_${kTag}`, kusabiGeo, matDarkWood);
            wedge.position.set(cx + kDir * (rAtNuki + 0.02 * S), L.nukiY + 0.01 * S, 0);
            animGroup.add(wedge);
        }
    }
    nukiCapGeo.dispose(); kusabiGeo.dispose();

    // --- 4. Central Strut (Gakuzuka) & Calligraphy Plaque (Hengaku) ---
    const gakuzukaH = (L.lintelY - L.nukiY) + 0.14 * S;
    const gakuzuka = markNamedPart(makeMesh(
        'torii_gakuzuka_strut',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, gakuzukaH, 0.18 * S, 0.024 * S, 2, 2.5)),
        matRed
    ));
    gakuzuka.position.set(0, (L.nukiY + L.lintelY) * 0.5 + 0.02 * S, 0);
    animGroup.add(gakuzuka);

    const hengakuFrame = markNamedPart(makeMesh(
        'torii_hengaku_plaque',
        makeRecessedPanel(0.56 * S, 0.72 * S, 0.12 * S, 0.062 * S, 0.048 * S, 0.014 * S),
        matBlack
    ));
    hengakuFrame.position.set(0, L.plaqueCenterY, 0.12 * S);
    animGroup.add(hengakuFrame);

    mountSurfaceDecal('torii_plaque_calligraphy', hengakuFrame, plaqueMat, [0.41 * S, 0.57 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.048 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const studGeo = makeRoundedBox(0.055 * S, 0.055 * S, 0.032 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`torii_plaque_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matBrass);
            stud.position.set(sx * 0.245 * S, L.plaqueCenterY + sy * 0.325 * S, 0.182 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    const backPlate = makeMesh(
        'torii_hengaku_back_brace',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.54 * S, 0.06 * S, 0.016 * S, 2, 2.5)),
        matDarkWood
    );
    backPlate.position.set(0, L.plaqueCenterY, -0.095 * S);
    animGroup.add(backPlate);

    const backMedallion = makeMesh(
        'torii_back_brass_crest',
        makeRoundedBox(0.18 * S, 0.18 * S, 0.032 * S, 0.04 * S, 2, 2.4),
        matBrass
    );
    backMedallion.position.set(0, L.plaqueCenterY, -0.126 * S);
    backMedallion.rotation.z = Math.PI * 0.25;
    animGroup.add(backMedallion);

    // --- 5. Sweeping Curved Lintels: Shimaki (Red) & Kasagi (Black Roof Cap) ---
    const shimakiPts = makeCurvedBeamPoints(L.shimakiHalfW, 0, 0.20 * S, 0.22 * S, 0.08 * S, 16);
    const shimakiMesh = markNamedPart(makeMesh(
        'torii_shimaki_lintel',
        bakeConvexEdgeHighlight(makeBeveledExtrude(shimakiPts, 0.34 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 })),
        matRed
    ));
    shimakiMesh.position.set(0, L.lintelY, 0);
    animGroup.add(shimakiMesh);

    const kasagiPts = makeCurvedBeamPoints(L.kasagiHalfW, 0, 0.26 * S, 0.38 * S, 0.14 * S, 18);
    const kasagiMesh = markNamedPart(makeMesh(
        'torii_kasagi_cap',
        bakeConvexEdgeHighlight(makeBeveledExtrude(kasagiPts, 0.56 * S, 0.032 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 })),
        matBlack
    ));
    kasagiMesh.position.set(0, L.lintelY + 0.16 * S, 0);
    animGroup.add(kasagiMesh);

    const ridgePts = makeCurvedBeamPoints(L.kasagiHalfW + 0.05 * S, 0, 0.10 * S, 0.39 * S, 0.04 * S, 16);
    const kasagiRidge = makeMesh(
        'torii_kasagi_ridge',
        bakeConvexEdgeHighlight(makeBeveledExtrude(ridgePts, 0.20 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 })),
        matBlack
    );
    kasagiRidge.position.set(0, L.lintelY + 0.39 * S, 0);
    animGroup.add(kasagiRidge);

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.30 * S, 0.60 * S, 0.024 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`torii_kasagi_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.kasagiHalfW + 0.06 * S), L.lintelY + 0.16 * S + 0.45 * S, 0);
        fin.rotation.z = sgn * 0.34;
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // --- 6. Optional Sacred Shimenawa Rope & Shide Paper Streamers ---
    if (hasShimenawa) {
        const ropeY = L.nukiY - 0.15 * S;
        const ropeSpanX = evalPillarCenterX(1, ropeY - L.deckY) - 0.06 * S;
        const ropePts = [];
        const ropeRadii = [];
        const segs = 12;
        for (let i = 0; i <= segs; i++) {
            const u = -1 + (2 * i) / segs;
            const rx = u * ropeSpanX;
            const droop = 0.25 * S * (1 - u * u);
            const ry = ropeY - droop;
            const rz = 0.04 * S * (1 - u * u);
            ropePts.push([rx, ry, rz]);
            ropeRadii.push((0.042 + 0.068 * Math.pow(1 - u * u, 0.75)) * S);
        }
        const shimenawa = markNamedPart(makeMesh(
            'torii_shimenawa_rope',
            makeTaperedTube(ropePts, ropeRadii, 24, 10, { capEnds: true }),
            matRope
        ));
        animGroup.add(shimenawa);

        const knotGeo = makeRoundedBox(0.12 * S, 0.14 * S, 0.14 * S, 0.03 * S, 2, 2.4);
        for (const sgn of [-1, 1]) {
            const knot = makeMesh(`torii_shimenawa_knot_${sgn > 0 ? 'l' : 'r'}`, knotGeo, matBrass);
            knot.position.set(sgn * (ropeSpanX - 0.02 * S), ropeY, 0.01 * S);
            animGroup.add(knot);
        }
        knotGeo.dispose();

        const shidePts = [
            [-0.032 * S, 0.04 * S], [0.032 * S, 0.04 * S],
            [0.052 * S, -0.07 * S], [0.012 * S, -0.08 * S],
            [0.068 * S, -0.20 * S], [0.008 * S, -0.22 * S],
            [0.056 * S, -0.35 * S], [-0.016 * S, -0.36 * S],
            [-0.058 * S, -0.22 * S], [-0.012 * S, -0.20 * S],
            [-0.054 * S, -0.08 * S]
        ];
        const shideGeo = makeBeveledExtrude(shidePts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
        for (const [si, u] of [[1, -0.62], [2, -0.22], [3, 0.22], [4, 0.62]]) {
            const sx = u * ropeSpanX;
            const sy = ropeY - 0.25 * S * (1 - u * u) - 0.03 * S;
            const sz = 0.04 * S * (1 - u * u);
            const sh = makeMesh(`torii_shide_${si}`, shideGeo, matPaper);
            sh.position.set(sx, sy, sz);
            sh.rotation.y = (si % 2 === 0 ? 1 : -1) * 0.18;
            animGroup.add(sh);
        }
        shideGeo.dispose();
    }

    // --- 7. Optional Asymmetric Stone Toro Lantern, Ema Post & Hanging Chochin Lanterns ---
    if (hasLanterns) {
        const toroX = clamp(L.halfSpan + 0.64 * S, 0.4 * S, L.plinthW * 0.5 - 0.44 * S, L.halfSpan + 0.58 * S);
        const toroZ = L.plinthD * 0.5 - 0.54 * S;

        const toroBase = markNamedPart(makeMesh(
            'torii_stone_lantern_base',
            makeLatheProfile([
                [0, -0.02 * S], [0.25 * S, -0.02 * S], [0.23 * S, 0.12 * S],
                [0.14 * S, 0.22 * S], [0.11 * S, 0.72 * S], [0.22 * S, 0.84 * S],
                [0.24 * S, 0.94 * S], [0, 0.94 * S]
            ], 8, null, 35),
            matStone
        ));
        toroBase.position.set(toroX, L.deckY, toroZ);
        animGroup.add(toroBase);

        const fireboxY = L.deckY + 0.94 * S;
        const toroCore = makeMesh(
            'torii_stone_lantern_glow',
            makeRoundedBox(0.22 * S, 0.28 * S, 0.22 * S, 0.03 * S, 2, 2.4),
            matGlow,
            false
        );
        toroCore.position.set(toroX, fireboxY + 0.14 * S, toroZ);
        animGroup.add(toroCore);

        const mullionGeo = makeRoundedBox(0.055 * S, 0.34 * S, 0.055 * S, 0.012 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const mul = makeMesh(`torii_lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matStone);
                mul.position.set(toroX + sx * 0.14 * S, fireboxY + 0.15 * S, toroZ + sz * 0.14 * S);
                animGroup.add(mul);
            }
        }
        mullionGeo.dispose();

        const toroRoof = makeMesh(
            'torii_stone_lantern_roof',
            makeFlaredRoof(0.62 * S, 0.26 * S, 0.62 * S, 0.08 * S, 0.05 * S, { ridgeAxis: 'x' }),
            matStone
        );
        toroRoof.position.set(toroX, fireboxY + 0.28 * S, toroZ);
        animGroup.add(toroRoof);

        const toroFinial = makeMesh(
            'torii_stone_lantern_finial',
            makeLatheProfile([
                [0, 0], [0.09 * S, 0], [0.06 * S, 0.06 * S],
                [0.075 * S, 0.12 * S], [0.02 * S, 0.20 * S], [0, 0.22 * S]
            ], 10),
            matStone
        );
        toroFinial.position.set(toroX, fireboxY + 0.54 * S, toroZ);
        animGroup.add(toroFinial);

        // Opposite-corner asymmetric wooden shrine notice / ema board
        const emaX = -toroX;
        const emaZ = -(L.plinthD * 0.5 - 0.54 * S);
        const emaPostGeo = makeRoundedBox(0.08 * S, 1.04 * S, 0.08 * S, 0.016 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const ep = makeMesh(`torii_ema_post_${sgn > 0 ? 'l' : 'r'}`, emaPostGeo, matDarkWood);
            ep.position.set(emaX + sgn * 0.26 * S, L.deckY + 0.50 * S, emaZ);
            animGroup.add(ep);
        }
        emaPostGeo.dispose();

        const emaBoard = markNamedPart(makeMesh(
            'torii_ema_notice_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.065 * S, 0.015 * S, 2, 2.5)),
            matRed
        ));
        emaBoard.position.set(emaX, L.deckY + 0.72 * S, emaZ);
        animGroup.add(emaBoard);

        const emaRoof = makeMesh(
            'torii_ema_roof',
            makeFlaredRoof(0.74 * S, 0.16 * S, 0.34 * S, 0.055 * S, 0.03 * S, { ridgeAxis: 'x' }),
            matBlack
        );
        emaRoof.position.set(emaX, L.deckY + 0.96 * S, emaZ);
        animGroup.add(emaRoof);

        // Twin hanging paper chochin lanterns under nuki overhangs
        const chochinBodyGeo = makeLatheProfile([
            [0, -0.22 * S], [0.11 * S, -0.22 * S], [0.17 * S, -0.12 * S],
            [0.185 * S, 0], [0.17 * S, 0.12 * S], [0.11 * S, 0.22 * S], [0, 0.22 * S]
        ], 14);
        const chochinCapGeo = makeLatheProfile([
            [0, -0.025 * S], [0.12 * S, -0.025 * S], [0.12 * S, 0.025 * S], [0, 0.025 * S]
        ], 14);
        const tasselGeo = makeLatheProfile([
            [0, -0.14 * S], [0.026 * S, -0.14 * S], [0.016 * S, 0], [0, 0]
        ], 8);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.halfSpan + 0.50 * S);
            const lCenterY = L.nukiY - 0.52 * S;
            makeStrutBetween(`torii_chochin_rod_${side}`, [lx, L.nukiY - 0.08 * S, 0], [lx, lCenterY + 0.22 * S, 0], 0.016 * S, matBlack, {
                parent: animGroup, embed: 0.03 * S
            });
            const body = makeMesh(`torii_chochin_body_${side}`, chochinBodyGeo, matGlow, false);
            body.position.set(lx, lCenterY, 0);
            const capT = makeMesh(`torii_chochin_cap_top_${side}`, chochinCapGeo, matBlack);
            capT.position.set(lx, lCenterY + 0.22 * S, 0);
            const capB = makeMesh(`torii_chochin_cap_bot_${side}`, chochinCapGeo, matBlack);
            capB.position.set(lx, lCenterY - 0.22 * S, 0);
            const tas = makeMesh(`torii_chochin_tassel_${side}`, tasselGeo, matBrass);
            tas.position.set(lx, lCenterY - 0.23 * S, 0);
            animGroup.add(body, capT, capB, tas);
        }
        chochinBodyGeo.dispose(); chochinCapGeo.dispose(); tasselGeo.dispose();
    }

    // --- 8. Sockets & Walkthrough-Safe Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.deckY, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.lintelY + 0.50 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.plaqueCenterY, 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthDeck], { name: 'col_torii_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarNodes.l, { name: 'col_torii_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarNodes.r, { name: 'col_torii_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([nukiMesh, shimakiMesh, kasagiMesh, kasagiRidge], { name: 'col_torii_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
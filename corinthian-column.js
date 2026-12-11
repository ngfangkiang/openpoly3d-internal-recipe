// Asset: corinthian_column | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Corinthian Column: Stepped crepidoma plinth, Attic base, entasis fluted shaft, double-tier acanthus capital & concave abacus.

export const meta = {
    id: 'corinthian_column',
    name: 'Corinthian Column',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_column', 'stackable_top', 'night_torch', 'equippable_sockets'],
    sceneTags: ['column', 'corinthian', 'greco_roman', 'marble', 'temple', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pentelic_marble', options: ['pentelic_marble', 'aged_travertine', 'imperial_porphyry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.0, step: 0.4 },
        hasAcanthusAndVolutes: { type: 'boolean', group: 'structure', default: true },
        hasBrazierAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pentelic Marble Hero',
            values: { colorway: 'pentelic_marble', accentColor: '', columnHeight: 4.8, hasAcanthusAndVolutes: true, hasBrazierAndVines: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ruin Pillar',
            values: { colorway: 'aged_travertine', accentColor: '', columnHeight: 3.6, hasAcanthusAndVolutes: false, hasBrazierAndVines: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Imperial Porphyry',
            values: { colorway: 'imperial_porphyry', accentColor: '#FFD166', columnHeight: 6.0, hasAcanthusAndVolutes: true, hasBrazierAndVines: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Sanctuary Column',
            values: { colorway: 'pentelic_marble', accentColor: '#FF9E2C', columnHeight: 4.8, hasAcanthusAndVolutes: true, hasBrazierAndVines: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Travertine Capital',
            values: { colorway: 'aged_travertine', accentColor: '#D4A24C', columnHeight: 4.4, hasAcanthusAndVolutes: true, hasBrazierAndVines: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['greco_roman_temple_pediment', 'classical_marble_brazier', 'olympian_laurel_archway', 'athenian_stone_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeLoftSurface, makeTaperedTube, makeRecessedPanel, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds, wrapRibbonOnSurface,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pentelic_marble', 'aged_travertine', 'imperial_porphyry'], 'pentelic_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 3.6, 6.0, 4.8);
    const hasAcanthusAndVolutes = options.hasAcanthusAndVolutes !== undefined ? Boolean(options.hasAcanthusAndVolutes) : true;
    const hasBrazierAndVines = options.hasBrazierAndVines !== undefined ? Boolean(options.hasBrazierAndVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, columnHeight, hasAcanthusAndVolutes, hasBrazierAndVines, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pentelic_marble: { marble: '#F2ECE1', plinth: '#D9D2C5', acanthus: '#FFF7E8', bronze: '#D4A24C', foliage: '#4C8B48', flame: '#FF9E2C' },
        aged_travertine: { marble: '#DFCEB4', plinth: '#BFA98B', acanthus: '#EFE2CB', bronze: '#B88946', foliage: '#5D8043', flame: '#FFA63B' },
        imperial_porphyry: { marble: '#7B3E4B', plinth: '#CFC7BC', acanthus: '#EFE6D8', bronze: '#E0B24C', foliage: '#3B7A4A', flame: '#FF8C2E' }
    };
    const pal = PALETTES[colorway] || PALETTES.pentelic_marble;
    const bronzeHex = resolveHex(accentColor, pal.bronze);
    const flameHex = resolveHex(accentColor, pal.flame);

    const totalH = columnHeight * S;
    const plinthBotH = 0.24 * S;
    const plinthTopH = 0.20 * S;
    const atticH = 0.34 * S;
    const capBellH = 0.72 * S;
    const abacusH = 0.18 * S;
    const shaftH = Math.max(1.8 * S, totalH - (plinthBotH + plinthTopH + atticH + capBellH + abacusH));
    const plinthTopY = plinthBotH + plinthTopH - 0.02 * S;
    const atticTopY = plinthTopY + atticH - 0.02 * S;
    const shaftTopY = atticTopY + shaftH - 0.02 * S;
    const bellTopY = shaftTopY + capBellH - 0.02 * S;
    const abacusTopY = bellTopY + abacusH;

    const L = strictLayout({
        S, totalH,
        plinthBotW: 1.56 * S, plinthBotH, plinthBotD: 1.56 * S,
        plinthTopW: 1.24 * S, plinthTopH, plinthTopD: 1.24 * S,
        plinthTopY, atticH, atticTopY,
        shaftH, shaftTopY,
        rShaftBot: 0.37 * S, rShaftTop: 0.31 * S,
        capBellH, bellTopY,
        rBellBot: 0.315 * S, rBellTop: 0.49 * S,
        abacusW: 1.26 * S, abacusH, abacusTopY,
        hasAcanthusAndVolutes, hasBrazierAndVines
    });

    const evalShaftRadius = (u) => {
        const entasis = Math.sin(u * Math.PI) * 0.018 * S * (1 - 0.35 * u);
        return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * u + entasis;
    };

    const matMarble = makeMat('mat_col_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.78, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matPlinth = makeMat('mat_col_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone',
        aoBottom: 0.56, weathering: roleProfile.weatheringPreset
    });
    const matAcanthus = makeMat('mat_col_acanthus', 'secondary_trim', {
        color: pal.acanthus, roughness: 0.70, metalness: 0.03, microKind: 'stone'
    });
    const matBronze = makeMat('mat_col_bronze', 'metal_hardware', {
        color: bronzeHex, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_col_iron', 'metal_hardware', {
        color: '#3B414B', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
    });
    const matFoliage = makeMat('mat_col_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.84, metalness: 0.02
    });
    const matFlame = makeMat('mat_col_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pentelic_marble;
        const bHex = rHex(applied.accentColor, p.bronze);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_col_marble) matByName.mat_col_marble.color.set(p.marble);
        if (matByName.mat_col_plinth) matByName.mat_col_plinth.color.set(p.plinth);
        if (matByName.mat_col_acanthus) matByName.mat_col_acanthus.color.set(p.acanthus);
        if (matByName.mat_col_bronze) matByName.mat_col_bronze.color.set(bHex);
        if (matByName.mat_col_foliage) matByName.mat_col_foliage.color.set(p.foliage);
        if (matByName.mat_col_flame) {
            matByName.mat_col_flame.color.set(fHex);
            setDayEmissive(matByName.mat_col_flame, fHex, 0.25);
            setNightEmissive(matByName.mat_col_flame, fHex, 1.65);
        }
    });

    // 1. Stepped Crepidoma Plinth & Molded Attic Base
    const plinthBot = markNamedPart(makeMesh(
        'column_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.055 * S, 2, 2.45)),
        matPlinth
    ));
    plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
    animGroup.add(plinthBot);

    const plinthTop = markNamedPart(makeMesh(
        'column_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.045 * S, 2, 2.45)),
        matMarble
    ));
    plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTop);

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.045 * S, 0.08 * S, 0.015 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const stud = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBronze);
            stud.position.set(sx * (L.plinthTopW * 0.42), L.plinthTopY + 0.014 * S, sz * (L.plinthTopD * 0.42));
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    const atticPairs = [
        [0, 0],
        [0.54 * S, 0],
        [0.56 * S, 0.055 * S],
        [0.54 * S, 0.115 * S],
        [0.45 * S, 0.145 * S],
        [0.415 * S, 0.185 * S],
        [0.45 * S, 0.225 * S],
        [0.495 * S, 0.265 * S],
        [0.48 * S, 0.305 * S],
        [0.41 * S, 0.33 * S],
        [L.rShaftBot * 1.03, L.atticH],
        [0, L.atticH]
    ];
    const atticBase = markNamedPart(makeMesh(
        'column_attic_base',
        makeLatheProfile(atticPairs, lodSeg(24, 14)),
        matMarble
    ));
    atticBase.position.set(0, L.plinthTopY - 0.015 * S, 0);
    animGroup.add(atticBase);

    // Front Dedication Plaque with 512px Classical Meander & Laurel Decal
    const plaqueHost = markNamedPart(makeMesh(
        'plinth_dedication_plaque',
        makeRecessedPanel(0.56 * S, 0.18 * S, 0.06 * S, 0.032 * S, 0.028 * S, 0.008 * S),
        matPlinth
    ));
    mountOnBounds(plaqueHost, plinthTop, '+z', 0.014 * S, [0, 0, 0], animGroup);

    const decalPlaqueMat = makeCanvasDecal('mat_col_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plinth;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(34, 34, w - 68, h - 68);
        ctx2d.fillStyle = '#4A3B2A';
        ctx2d.font = 'bold 58px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SPQR · IV', w * 0.5, h * 0.52, w - 110);
        for (const cx of [74, w - 74]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, h * 0.5, 16, 0, Math.PI * 2);
            ctx2d.fillStyle = pal.bronze;
            ctx2d.fill();
        }
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.15 });
    mountSurfaceDecal('plinth_plaque_emblem', plaqueHost, decalPlaqueMat, [0.46 * S, 0.11 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Entasis Fluted Column Shaft + 12 Sculpted Vertical Fillets + Astragal Collar
    const shaftPairs = [[0, 0]];
    const shaftSteps = 10;
    for (let i = 0; i <= shaftSteps; i++) {
        const u = i / shaftSteps;
        shaftPairs.push([evalShaftRadius(u), u * L.shaftH]);
    }
    shaftPairs.push([0, L.shaftH]);
    const shaftMesh = markNamedPart(makeMesh(
        'column_shaft_core',
        makeLatheProfile(shaftPairs, lodSeg(24, 14)),
        matMarble
    ));
    shaftMesh.position.set(0, L.atticTopY - 0.015 * S, 0);
    animGroup.add(shaftMesh);

    const fluteCount = 12;
    const fluteH = L.shaftH - 0.10 * S;
    const fluteTilt = Math.atan2(L.rShaftBot - L.rShaftTop, L.shaftH);
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, fluteH, 0.055 * S, 0.016 * S, 1, 2.4, 0.86));
    const rFluteMid = evalShaftRadius(0.5) + 0.008 * S;
    for (let f = 0; f < fluteCount; f++) {
        const ang = (f / fluteCount) * Math.PI * 2;
        const flute = makeMesh(`shaft_flute_rib_${f + 1}`, fluteGeo, matMarble);
        flute.position.set(Math.sin(ang) * rFluteMid, L.atticTopY + L.shaftH * 0.5 - 0.01 * S, Math.cos(ang) * rFluteMid);
        flute.rotation.y = ang;
        flute.rotateX(-fluteTilt);
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const astragalPairs = [
        [0, 0],
        [L.rShaftTop * 1.02, 0],
        [L.rShaftTop * 1.18, 0.032 * S],
        [L.rShaftTop * 1.18, 0.068 * S],
        [L.rShaftTop * 1.05, 0.10 * S],
        [0, 0.10 * S]
    ];
    const astragalRing = markNamedPart(makeMesh(
        'column_astragal_ring',
        makeLatheProfile(astragalPairs, lodSeg(24, 14)),
        matBronze
    ));
    astragalRing.position.set(0, L.shaftTopY - 0.045 * S, 0);
    animGroup.add(astragalRing);

    // 3. Corinthian Capital: Kalathos Bell, Double-Tier Acanthus Leaves, Corner Volutes, Concave Abacus & Fleurons
    const bellPairs = [
        [0, 0],
        [L.rBellBot, 0],
        [L.rBellBot * 1.06, L.capBellH * 0.25],
        [L.rBellBot * 1.18, L.capBellH * 0.55],
        [L.rBellTop * 0.90, L.capBellH * 0.82],
        [L.rBellTop * 1.04, L.capBellH * 0.93],
        [L.rBellTop * 0.98, L.capBellH],
        [0, L.capBellH]
    ];
    const kalathosBell = markNamedPart(makeMesh(
        'capital_kalathos_bell',
        makeLatheProfile(bellPairs, lodSeg(24, 14)),
        matMarble
    ));
    kalathosBell.position.set(0, L.shaftTopY - 0.015 * S, 0);
    animGroup.add(kalathosBell);

    if (L.hasAcanthusAndVolutes) {
        const makeAcanthusLeafGeo = (leafH, leafW, outwardCurl) => {
            const path = [
                [0, 0, -0.025 * S],
                [0, leafH * 0.28, 0.02 * S],
                [0, leafH * 0.62, 0.065 * S],
                [0, leafH * 0.88, 0.11 * S + outwardCurl * 0.55],
                [0, leafH, 0.12 * S + outwardCurl]
            ];
            const stations = [
                { t: 0.0, profile: 'd_trim', scaleX: 0.042 * S, scaleY: leafW * 0.62 },
                { t: 0.35, profile: 'd_trim', scaleX: 0.048 * S, scaleY: leafW * 0.96 },
                { t: 0.72, profile: 'd_trim', scaleX: 0.042 * S, scaleY: leafW * 1.0 },
                { t: 0.92, profile: 'd_trim', scaleX: 0.030 * S, scaleY: leafW * 0.66 },
                { t: 1.0, profile: 'd_trim', scaleX: 0.018 * S, scaleY: leafW * 0.28 }
            ];
            return bakeConvexEdgeHighlight(makeLoftSurface(path, stations, {
                tubularSeg: lodSeg(8, 5), radialSeg: lodSeg(8, 6),
                normalHint: [0, 0, 1], binormalHint: [1, 0, 0]
            }));
        };

        const lowLeafGeo = makeAcanthusLeafGeo(0.34 * S, 0.165 * S, 0.055 * S);
        const highLeafGeo = makeAcanthusLeafGeo(0.52 * S, 0.185 * S, 0.085 * S);

        for (let i = 0; i < 8; i++) {
            const angLow = (i / 8) * Math.PI * 2;
            const leafLow = makeMesh(`acanthus_lower_${i + 1}`, lowLeafGeo, matAcanthus);
            leafLow.position.set(
                Math.sin(angLow) * (L.rBellBot * 0.94),
                L.shaftTopY + 0.025 * S,
                Math.cos(angLow) * (L.rBellBot * 0.94)
            );
            leafLow.rotation.y = angLow;
            animGroup.add(leafLow);

            const angHigh = angLow + Math.PI / 8;
            const leafHigh = makeMesh(`acanthus_upper_${i + 1}`, highLeafGeo, matAcanthus);
            leafHigh.position.set(
                Math.sin(angHigh) * (L.rBellBot * 1.02),
                L.shaftTopY + 0.14 * S,
                Math.cos(angHigh) * (L.rBellBot * 1.02)
            );
            leafHigh.rotation.y = angHigh;
            animGroup.add(leafHigh);
        }
        lowLeafGeo.dispose();
        highLeafGeo.dispose();

        // 4 Diagonal Corner Volutes (Helices) Supporting Overhanging Abacus Corners
        const voluteScrollGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.055 * S], [0.095 * S, -0.055 * S], [0.11 * S, -0.025 * S],
            [0.11 * S, 0.025 * S], [0.095 * S, 0.055 * S], [0, 0.055 * S]
        ], lodSeg(14, 10)));
        const voluteBossGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 });

        for (let c = 0; c < 4; c++) {
            const ang = (c + 0.5) * Math.PI * 0.5;
            const dirX = Math.sin(ang);
            const dirZ = Math.cos(ang);
            const stalkPts = [
                [dirX * 0.30 * S, L.shaftTopY + 0.36 * S, dirZ * 0.30 * S],
                [dirX * 0.44 * S, L.shaftTopY + 0.52 * S, dirZ * 0.44 * S],
                [dirX * 0.58 * S, L.bellTopY - 0.04 * S, dirZ * 0.58 * S],
                [dirX * 0.66 * S, L.bellTopY - 0.09 * S, dirZ * 0.66 * S]
            ];
            const stalk = makeMesh(`capital_volute_stalk_${c + 1}`, makeTaperedTube(stalkPts, [0.052 * S, 0.048 * S, 0.044 * S, 0.036 * S], lodSeg(8, 6), lodSeg(8, 6)), matAcanthus);
            animGroup.add(stalk);

            const scroll = makeMesh(`capital_volute_scroll_${c + 1}`, voluteScrollGeo, matAcanthus);
            scroll.position.set(dirX * 0.65 * S, L.bellTopY - 0.08 * S, dirZ * 0.65 * S);
            scroll.rotation.set(0, ang, Math.PI * 0.5);
            animGroup.add(scroll);

            const boss = makeMesh(`capital_volute_boss_${c + 1}`, voluteBossGeo, matBronze);
            boss.position.set(dirX * 0.69 * S, L.bellTopY - 0.08 * S, dirZ * 0.69 * S);
            animGroup.add(boss);
        }
        voluteScrollGeo.dispose();
        voluteBossGeo.dispose();
    }

    // Concave-Sided Corinthian Abacus Slab + Stepped Crown Molding
    const makeConcaveAbacusPts = (halfW, concaveInset) => {
        const pts = [];
        const corners = [[halfW, halfW], [-halfW, halfW], [-halfW, -halfW], [halfW, -halfW]];
        const segsPerSide = 6;
        for (let s = 0; s < 4; s++) {
            const p0 = corners[s];
            const p1 = corners[(s + 1) % 4];
            const nx = (s === 0 ? 0 : s === 1 ? 1 : s === 2 ? 0 : -1);
            const nz = (s === 0 ? -1 : s === 1 ? 0 : s === 2 ? 1 : 0);
            for (let k = 0; k < segsPerSide; k++) {
                const t = k / segsPerSide;
                const arc = Math.sin(t * Math.PI) * concaveInset;
                pts.push([p0[0] + (p1[0] - p0[0]) * t + nx * arc, p0[1] + (p1[1] - p0[1]) * t + nz * arc]);
            }
        }
        return pts;
    };

    const abacusLowerPts = makeConcaveAbacusPts(L.abacusW * 0.47, 0.11 * S);
    const abacusLower = markNamedPart(makeMesh(
        'capital_abacus_lower',
        bakeConvexEdgeHighlight(makeBeveledExtrude(abacusLowerPts, L.abacusH * 0.56, 0.022 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.03 * S })),
        matMarble
    ));
    abacusLower.position.set(0, L.bellTopY + L.abacusH * 0.26, 0);
    animGroup.add(abacusLower);

    const abacusCapPts = makeConcaveAbacusPts(L.abacusW * 0.50, 0.105 * S);
    const abacusCap = markNamedPart(makeMesh(
        'capital_abacus_crown',
        bakeConvexEdgeHighlight(makeBeveledExtrude(abacusCapPts, L.abacusH * 0.48, 0.024 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.03 * S })),
        matAcanthus
    ));
    abacusCap.position.set(0, L.bellTopY + L.abacusH * 0.74, 0);
    animGroup.add(abacusCap);

    if (L.hasAcanthusAndVolutes) {
        const fleuronGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 1.0, scaleZ: 0.55 });
        const fleuronDist = L.abacusW * 0.47 - 0.095 * S;
        for (const [fi, fx, fz, ry] of [
            [1, 0, fleuronDist, 0],
            [2, 0, -fleuronDist, Math.PI],
            [3, fleuronDist, 0, Math.PI * 0.5],
            [4, -fleuronDist, 0, -Math.PI * 0.5]
        ]) {
            const fleuron = makeMesh(`capital_fleuron_${fi}`, fleuronGeo, matBronze);
            fleuron.position.set(fx, L.bellTopY + L.abacusH * 0.52, fz);
            fleuron.rotation.y = ry;
            animGroup.add(fleuron);
        }
        fleuronGeo.dispose();
    }

    // 4. Hero Asymmetry: Shaft Torch Brazier, Climbing Mediterranean Ivy & Clamped Base Laurel Bush
    if (L.hasBrazierAndVines) {
        const torchY = L.atticTopY + L.shaftH * 0.54;
        const rAtTorch = evalShaftRadius(0.54);

        const clampBand = markNamedPart(makeMesh(
            'torch_shaft_band',
            makeLatheProfile([
                [0, -0.04 * S], [rAtTorch + 0.032 * S, -0.04 * S],
                [rAtTorch + 0.042 * S, 0], [rAtTorch + 0.032 * S, 0.04 * S], [0, 0.04 * S]
            ], lodSeg(20, 12)),
            matIron
        ));
        clampBand.position.set(0, torchY, 0);
        animGroup.add(clampBand);

        const sconceAng = Math.PI * 0.22;
        const sx = Math.sin(sconceAng);
        const sz = Math.cos(sconceAng);
        const bowlX = sx * (rAtTorch + 0.34 * S);
        const bowlZ = sz * (rAtTorch + 0.34 * S);
        const bowlY = torchY + 0.16 * S;

        makeStrutBetween('torch_arm_upper', [sx * rAtTorch, torchY + 0.01 * S, sz * rAtTorch], [bowlX, bowlY - 0.04 * S, bowlZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('torch_arm_brace', [sx * rAtTorch, torchY - 0.18 * S, sz * rAtTorch], [bowlX * 0.86, bowlY - 0.06 * S, bowlZ * 0.86], 0.020 * S, matBronze, { parent: animGroup, embed: 0.025 * S });

        const bowlMesh = markNamedPart(makeMesh(
            'torch_brazier_bowl',
            makeLatheProfile([
                [0, 0], [0.05 * S, 0], [0.065 * S, 0.05 * S], [0.145 * S, 0.11 * S],
                [0.165 * S, 0.16 * S], [0.135 * S, 0.16 * S], [0.105 * S, 0.10 * S], [0, 0.09 * S]
            ], lodSeg(16, 10)),
            matBronze
        ));
        bowlMesh.position.set(bowlX, bowlY - 0.05 * S, bowlZ);
        animGroup.add(bowlMesh);

        const flameCore = markNamedPart(makeMesh(
            'torch_flame_core',
            makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 0.88, scaleY: 1.55, scaleZ: 0.88, seed: 17 }),
            matFlame,
            false
        ));
        flameCore.position.set(bowlX, bowlY + 0.16 * S, bowlZ);
        animGroup.add(flameCore);

        // Climbing Spiral Ivy Vine Hugged Strictly to Outer Entasis Shaft Surface
        const vineY0 = L.atticTopY + 0.12 * S;
        const vineY1 = L.atticTopY + L.shaftH * 0.68;
        const vineGeo = wrapRibbonOnSurface(
            (y) => evalShaftRadius(clamp((y - L.atticTopY) / L.shaftH, 0, 1, 0.5)) + 0.018 * S,
            vineY0, vineY1,
            { turns: 1.15, samples: 32, thickness: 0.026 * S, width: 0.042 * S, embed: 0.008 * S, startDeg: -135, profile: 'round' }
        );
        const vineMesh = markNamedPart(makeMesh('column_ivy_vine', vineGeo, matFoliage));
        animGroup.add(vineMesh);

        const leafClusterGeo = makeSmoothBlob(0.082 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05 });
        for (let v = 0; v < 5; v++) {
            const t = (v + 0.4) / 5;
            const vy = vineY0 + (vineY1 - vineY0) * t;
            const vAng = ((-135 + t * 1.15 * 360) * Math.PI) / 180;
            const vr = evalShaftRadius(clamp((vy - L.atticTopY) / L.shaftH, 0, 1, 0.5)) + 0.045 * S;
            const cluster = makeMesh(`ivy_leaf_cluster_${v + 1}`, leafClusterGeo, matFoliage);
            cluster.position.set(Math.cos(vAng) * vr, vy, Math.sin(vAng) * vr);
            cluster.rotation.set((rand() - 0.5) * 0.25, -vAng, (rand() - 0.5) * 0.25);
            animGroup.add(cluster);
        }
        leafClusterGeo.dispose();

        // Grounded Base Olive Shrub Clamped Strictly Inside Plinth Footprint
        const shrubGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1 });
        const shrub = markNamedPart(makeMesh('plinth_olive_shrub', shrubGeo, matFoliage));
        shrub.position.set(-L.plinthBotW * 0.34, L.plinthBotH + 0.09 * S, L.plinthBotD * 0.32);
        animGroup.add(shrub);
    }

    // 5. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthBotH, L.plinthBotD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.abacusTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'pickup'] });

    addAutoCollider([plinthBot, plinthTop, atticBase], { name: 'col_column_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftMesh, { name: 'col_column_shaft', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([kalathosBell, abacusLower, abacusCap], { name: 'col_column_capital', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: origami_paper_crane | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Sculptural folded Japanese orizuru (paper crane) with multi-faceted washi creases, articulated wings/neck/tail, optional lacquer plinth & gilded halo.
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'origami_paper_crane',
    name: 'Origami Paper Crane',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'origami_sculpture', 'wing_articulation'],
    sceneTags: ['origami', 'crane', 'paper', 'sculpture', 'japan', 'craft', 'showcase', 'vinyl_chibi'],
    region: ['jp'],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_washi', options: ['crimson_washi', 'gold_foil', 'indigo_chiyogami', 'sakura_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Washi Hero',
            values: { colorway: 'crimson_washi', accentColor: '', wingSpread: 1.0, hasPedestal: true, hasOrbitHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tabletop Sakura Fold',
            values: { colorway: 'sakura_cream', accentColor: '', wingSpread: 0.8, hasPedestal: false, hasOrbitHalo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Gold Foil',
            values: { colorway: 'gold_foil', accentColor: '', wingSpread: 1.25, hasPedestal: true, hasOrbitHalo: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Indigo Lantern Glow',
            values: { colorway: 'indigo_chiyogami', accentColor: '#FF9E2C', wingSpread: 1.05, hasPedestal: true, hasOrbitHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Gilded Stand',
            values: { colorway: 'gold_foil', accentColor: '#00E5FF', wingSpread: 1.15, hasPedestal: true, hasOrbitHalo: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['origami_paper_lotus', 'japanese_washi_lantern', 'ceramic_bonsai_tray', 'kinetic_brass_astrolabe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_washi', 'gold_foil', 'indigo_chiyogami', 'sakura_cream'], 'crimson_washi');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpread = clamp(options.wingSpread, 0.75, 1.25, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitHalo = options.hasOrbitHalo !== undefined ? Boolean(options.hasOrbitHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpread, hasPedestal, hasOrbitHalo, nightMode, scale: S });

    const PALETTES = {
        crimson_washi: { paper: '#C93B4B', inner: '#FFF3DF', gold: '#D4A24C', plinth: '#2A1F1D', felt: '#463331', glow: '#FF9E2C' },
        gold_foil: { paper: '#DFB158', inner: '#FFF7E6', gold: '#C48E36', plinth: '#22242A', felt: '#373A44', glow: '#FFD166' },
        indigo_chiyogami: { paper: '#2E4C8A', inner: '#EFE8D8', gold: '#D8AB54', plinth: '#1E2330', felt: '#2E3648', glow: '#00E5FF' },
        sakura_cream: { paper: '#F3C6CF', inner: '#FFF8F2', gold: '#D4A24C', plinth: '#3B2B25', felt: '#574139', glow: '#FF7EA5' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_washi;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const footH = 0.024 * S;
    const plinthH = 0.115 * S;
    const tierH = 0.036 * S;
    const feltH = 0.014 * S;
    const stemH = 0.25 * S;
    const feltTopY = footH + plinthH + tierH + feltH - 0.020 * S;
    const craneY = hasPedestal ? (feltTopY + stemH + 0.08 * S) : (0.12 * S);

    const L = strictLayout({
        S,
        wingSpread,
        footH,
        plinthW: 0.68 * S,
        plinthH,
        plinthD: 0.54 * S,
        tierH,
        feltH,
        feltTopY,
        stemH,
        rStem: 0.018 * S,
        craneY,
        bodyHalfL: 0.27 * S,
        bodyHalfW: 0.165 * S,
        bodyTopH: 0.16 * S,
        bodyBotH: 0.098 * S,
        neckRootY: 0.018 * S,
        neckRootZ: 0.175 * S,
        tailRootY: 0.018 * S,
        tailRootZ: -0.175 * S,
        wingRootX: 0.125 * S,
        wingRootY: 0.032 * S,
        wingRootZ: 0.008 * S,
        wingSpan: 0.54 * S * wingSpread,
        wingDihedralRad: 0.16 + (wingSpread - 0.75) * 0.32,
        rHalo: 0.44 * S
    });

    const isFoil = colorway === 'gold_foil';
    const matPaper = makeMat('mat_washi_primary', 'primary_surface', {
        color: pal.paper,
        roughness: isFoil ? 0.34 : 0.76,
        metalness: isFoil ? 0.48 : 0.02,
        hdrMetalness: isFoil ? 0.78 : 0.02,
        microKind: 'cloth_fold'
    });
    const matInner = makeMat('mat_washi_inner', 'cloth_accent', {
        color: pal.inner, roughness: 0.72, metalness: 0.03, microKind: 'cloth'
    });
    const matGold = makeMat('mat_gilded_trim', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_lacquer_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.62, microKind: 'wood'
    });
    const matFelt = makeMat('mat_felt_pad', 'secondary_trim', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
    });
    const matCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_washi;
        const g = rHex(applied.accentColor, p.glow);
        const foil = applied.colorway === 'gold_foil';
        if (matByName.mat_washi_primary) {
            matByName.mat_washi_primary.color.set(p.paper);
            setBasePbr(matByName.mat_washi_primary, {
                roughness: foil ? 0.34 : 0.76,
                metalness: foil ? 0.48 : 0.02,
                hdrMetalness: foil ? 0.78 : 0.02
            });
        }
        if (matByName.mat_washi_inner) matByName.mat_washi_inner.color.set(p.inner);
        if (matByName.mat_gilded_trim) matByName.mat_gilded_trim.color.set(p.gold);
        if (matByName.mat_lacquer_plinth) matByName.mat_lacquer_plinth.color.set(p.plinth);
        if (matByName.mat_felt_pad) matByName.mat_felt_pad.color.set(p.felt);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.28);
            setNightEmissive(matByName.mat_lantern_core, g, 1.45);
        }
    });

    const facetCrisp = (geo, boost = 0.14) => bakeConvexEdgeHighlight(makeFaceted(geo), boost, 0.28);

    // ---- Optional Japanese Artisan Display Pedestal ----
    let plinthGroup = null;
    if (hasPedestal) {
        plinthGroup = makeGroup('crane_pedestal_group');
        animGroup.add(plinthGroup);

        const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`crane_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGold);
                foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.38));
                plinthGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthBaseY = L.footH + L.plinthH * 0.5 - 0.008 * S;
        const plinthBase = markNamedPart(makeMesh(
            'crane_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthBase.position.set(0, plinthBaseY, 0);
        plinthGroup.add(plinthBase);

        const tierY = L.footH + L.plinthH - 0.008 * S + L.tierH * 0.5 - 0.006 * S;
        const plinthTier = makeMesh(
            'crane_plinth_tier',
            makeRoundedBox(L.plinthW * 0.86, L.tierH, L.plinthD * 0.84, 0.014 * S, 2, roleProfile.smoothness),
            matPlinth
        );
        plinthTier.position.set(0, tierY, 0);
        plinthGroup.add(plinthTier);

        const feltY = L.feltTopY - L.feltH * 0.5;
        const feltPad = makeMesh(
            'crane_felt_pad',
            makeRoundedBox(L.plinthW * 0.74, L.feltH, L.plinthD * 0.72, 0.006 * S, 2, 2.3),
            matFelt
        );
        feltPad.position.set(0, feltY, 0);
        plinthGroup.add(feltPad);

        for (const sx of [-1, 1]) {
            const sideInlay = makeMesh(
                `crane_plinth_inlay_${sx > 0 ? 'l' : 'r'}`,
                makeRecessedPanel(0.026 * S, L.plinthH * 0.54, L.plinthD * 0.58, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
                matGold
            );
            sideInlay.position.set(sx * (L.plinthW * 0.5 - 0.004 * S), plinthBaseY, 0);
            plinthGroup.add(sideInlay);
        }

        const rearSeal = makeMesh(
            'crane_rear_seal',
            makeRecessedPanel(0.24 * S, L.plinthH * 0.54, 0.028 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
            matGold
        );
        rearSeal.position.set(0, plinthBaseY, -L.plinthD * 0.5 + 0.004 * S);
        plinthGroup.add(rearSeal);

        const plaqueHousing = markNamedPart(makeMesh(
            'crane_plaque_bezel',
            makeRoundedBox(0.30 * S, 0.074 * S, 0.032 * S, 0.008 * S, 2, 2.5),
            matGold
        ));
        mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], plinthGroup);

        const matPlaque = makeCanvasDecal('mat_crane_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181415';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.gold;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.moveTo(58, h * 0.5);
            ctx2d.lineTo(78, h * 0.28);
            ctx2d.lineTo(98, h * 0.5);
            ctx2d.lineTo(78, h * 0.72);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 46px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ORIZURU', w * 0.56, h * 0.44, w * 0.62);
            ctx2d.fillStyle = pal.gold;
            ctx2d.font = '600 22px sans-serif';
            ctx2d.fillText('ORIGAMI CRANE', w * 0.56, h * 0.74, w * 0.60);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('crane_plaque_face', plaqueHousing, matPlaque, [0.26 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: plinthGroup
        });

        const stemGeo = makeLatheProfile([
            [0, 0], [L.rStem * 2.2, 0], [L.rStem * 1.9, 0.025 * S], [L.rStem, 0.055 * S],
            [L.rStem * 0.88, L.stemH - 0.03 * S], [L.rStem * 1.5, L.stemH], [L.rStem * 1.2, L.stemH + 0.035 * S], [0, L.stemH + 0.035 * S]
        ], 12);
        const standRod = markNamedPart(makeMesh('crane_stand_rod', stemGeo, matGold));
        standRod.position.set(0, L.feltTopY - 0.012 * S, 0);
        plinthGroup.add(standRod);

        const collarGeo = makeLatheProfile([
            [0, 0], [L.rStem * 3.1, 0], [L.rStem * 2.8, 0.022 * S], [L.rStem * 1.6, 0.036 * S], [0, 0.036 * S]
        ], 12);
        const collarBot = makeMesh('crane_stand_collar_bot', collarGeo, matGold);
        collarBot.position.set(0, L.feltTopY - 0.006 * S, 0);
        plinthGroup.add(collarBot);
        collarGeo.dispose();
    }

    // ---- Crane Body Pivot & Central Puffed Diamond Torso ----
    const bodyPivot = markNamedPart(mountPivotAtLocal('crane_body_pivot', animGroup, [0, L.craneY, 0], {
        role: 'hover_body',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-15, 15] },
        idleMotion: { bobAmpMeters: hasPedestal ? 0 : 0.012 * S, bobHz: 0.65, swayAmpDeg: 2.5, swayHz: 0.45 }
    }));

    const sUpperMid = [
        [0, L.bodyTopH],
        [L.bodyHalfW * 0.62, L.bodyTopH * 0.42],
        [L.bodyHalfW, 0.0],
        [L.bodyHalfW * 0.56, -0.024 * S],
        [0, -0.016 * S],
        [-L.bodyHalfW * 0.56, -0.024 * S],
        [-L.bodyHalfW, 0.0],
        [-L.bodyHalfW * 0.62, L.bodyTopH * 0.42]
    ];
    const upperHullGeo = facetCrisp(makeLoftSurface(
        [[0, 0.01 * S, -L.bodyHalfL], [0, 0, -L.bodyHalfL * 0.42], [0, 0, 0], [0, 0, L.bodyHalfL * 0.42], [0, 0.01 * S, L.bodyHalfL]],
        [
            { t: 0.0, profile: sUpperMid, scale: 0.14 },
            { t: 0.28, profile: sUpperMid, scale: 0.84 },
            { t: 0.50, profile: sUpperMid, scale: 1.0 },
            { t: 0.72, profile: sUpperMid, scale: 0.84 },
            { t: 1.0, profile: sUpperMid, scale: 0.14 }
        ],
        { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    const upperHull = markNamedPart(makeMesh('crane_body_upper_hull', upperHullGeo, matPaper));
    bodyPivot.add(upperHull);

    const sKeelMid = [
        [0, 0.028 * S],
        [L.bodyHalfW * 0.84, 0.004 * S],
        [L.bodyHalfW * 0.34, -L.bodyBotH],
        [-L.bodyHalfW * 0.34, -L.bodyBotH],
        [-L.bodyHalfW * 0.84, 0.004 * S]
    ];
    const lowerKeelGeo = facetCrisp(makeLoftSurface(
        [[0, 0, -L.bodyHalfL * 0.86], [0, 0, 0], [0, 0, L.bodyHalfL * 0.86]],
        [
            { t: 0.0, profile: sKeelMid, scale: 0.22 },
            { t: 0.5, profile: sKeelMid, scale: 1.0 },
            { t: 1.0, profile: sKeelMid, scale: 0.22 }
        ],
        { tubularSeg: 6, radialSeg: 5, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    const lowerKeel = makeMesh('crane_body_keel_lower', lowerKeelGeo, matPaper);
    bodyPivot.add(lowerKeel);

    const sGusset = [[0, 0.036 * S], [0.026 * S, -0.012 * S], [0.008 * S, -0.052 * S], [-0.018 * S, -0.012 * S]];
    for (const sx of [-1, 1]) {
        const gussetGeo = facetCrisp(makeLoftSurface(
            [[sx * L.bodyHalfW * 0.56, -0.018 * S, -L.bodyHalfL * 0.66], [sx * L.bodyHalfW * 0.72, -0.014 * S, 0], [sx * L.bodyHalfW * 0.56, -0.018 * S, L.bodyHalfL * 0.66]],
            [
                { t: 0.0, profile: sGusset, scale: 0.28 },
                { t: 0.5, profile: sGusset, scale: 1.0 },
                { t: 1.0, profile: sGusset, scale: 0.28 }
            ],
            { tubularSeg: 4, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        ));
        bodyPivot.add(makeMesh(`crane_body_inner_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matInner));
    }

    const sDorsalCap = [[0, 0.036 * S], [0.072 * S, 0], [0, -0.012 * S], [-0.072 * S, 0]];
    const dorsalCapGeo = facetCrisp(makeLoftSurface(
        [[0, L.bodyTopH - 0.018 * S, -0.105 * S], [0, L.bodyTopH - 0.004 * S, 0], [0, L.bodyTopH - 0.018 * S, 0.105 * S]],
        [
            { t: 0.0, profile: sDorsalCap, scale: 0.16 },
            { t: 0.5, profile: sDorsalCap, scale: 1.0 },
            { t: 1.0, profile: sDorsalCap, scale: 0.16 }
        ],
        { tubularSeg: 4, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    bodyPivot.add(makeMesh('crane_dorsal_crease_cap', dorsalCapGeo, matInner));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [0, L.bodyTopH + 0.030 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    }));
    corePivot.add(makeMesh('crane_core_gem', facetCrisp(new THREE.OctahedronGeometry(0.034 * S, 0), 0.18), matCore, false));

    const sPleat = [[0, 0.055 * S], [0.056 * S, 0], [0, -0.048 * S], [-0.056 * S, 0]];
    const chestPleatGeo = facetCrisp(makeLoftSurface(
        [[0, 0.010 * S, L.bodyHalfL * 0.50], [0, 0.022 * S, L.bodyHalfL * 0.96]],
        [{ t: 0.0, profile: sPleat, scale: 1.0 }, { t: 1.0, profile: sPleat, scale: 0.25 }],
        { tubularSeg: 3, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    bodyPivot.add(makeMesh('crane_chest_pleat_front', chestPleatGeo, matInner));

    const backPleatGeo = facetCrisp(makeLoftSurface(
        [[0, 0.010 * S, -L.bodyHalfL * 0.50], [0, 0.022 * S, -L.bodyHalfL * 0.96]],
        [{ t: 0.0, profile: sPleat, scale: 1.0 }, { t: 1.0, profile: sPleat, scale: 0.25 }],
        { tubularSeg: 3, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    bodyPivot.add(makeMesh('crane_back_pleat_rear', backPleatGeo, matInner));

    // ---- Articulated Origami Neck & Folded Head ----
    const neckPivot = markNamedPart(mountPivotAtLocal('neck_pivot', bodyPivot, [0, L.neckRootY, L.neckRootZ], {
        role: 'neck', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 24], y: [-24, 24] }
    }));
    const neckOffset = makeOffsetGroup(neckPivot, 'neck_offset', { rot: [0, 0, 0] });

    const sNeckOuter = [[0, 0.068 * S], [0.052 * S, -0.012 * S], [0, -0.036 * S], [-0.052 * S, -0.012 * S]];
    const neckOuterGeo = facetCrisp(makeLoftSurface(
        [[0, -0.030 * S, -0.032 * S], [0, 0.19 * S, 0.105 * S], [0, 0.40 * S, 0.195 * S]],
        [
            { t: 0.0, profile: sNeckOuter, scale: 1.12 },
            { t: 0.52, profile: sNeckOuter, scale: 0.64 },
            { t: 1.0, profile: sNeckOuter, scale: 0.34 }
        ],
        { tubularSeg: 6, radialSeg: 4, normalHint: [1, 0, 0] }
    ));
    neckOffset.add(markNamedPart(makeMesh('crane_neck_outer', neckOuterGeo, matPaper)));

    const sNeckInner = [[0, 0.030 * S], [0.028 * S, -0.010 * S], [0, -0.024 * S], [-0.028 * S, -0.010 * S]];
    const neckInnerGeo = facetCrisp(makeLoftSurface(
        [[0, -0.018 * S, -0.010 * S], [0, 0.18 * S, 0.118 * S], [0, 0.38 * S, 0.200 * S]],
        [
            { t: 0.0, profile: sNeckInner, scale: 0.95 },
            { t: 0.5, profile: sNeckInner, scale: 0.56 },
            { t: 1.0, profile: sNeckInner, scale: 0.28 }
        ],
        { tubularSeg: 5, radialSeg: 4, normalHint: [1, 0, 0] }
    ));
    neckOffset.add(makeMesh('crane_neck_inner_fold', neckInnerGeo, matInner));

    const sGoldRib = [[0, 0.010 * S], [0.008 * S, 0], [0, -0.008 * S], [-0.008 * S, 0]];
    const neckRibGeo = facetCrisp(makeLoftSurface(
        [[0, 0.005 * S, 0.022 * S], [0, 0.20 * S, 0.145 * S], [0, 0.39 * S, 0.214 * S]],
        [{ t: 0.0, profile: sGoldRib, scale: 1.0 }, { t: 0.5, profile: sGoldRib, scale: 0.85 }, { t: 1.0, profile: sGoldRib, scale: 0.55 }],
        { tubularSeg: 4, radialSeg: 4, normalHint: [1, 0, 0] }
    ));
    neckOffset.add(makeMesh('crane_neck_gold_rib', neckRibGeo, matGold));

    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', neckOffset, [0, 0.395 * S, 0.192 * S], {
        role: 'head', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-24, 20], y: [-20, 20] }
    }));

    const sHead = [[0, 0.044 * S], [0.036 * S, 0], [0, -0.028 * S], [-0.036 * S, 0]];
    const headCrownGeo = facetCrisp(makeLoftSurface(
        [[0, 0.008 * S, -0.028 * S], [0, 0.014 * S, 0.048 * S], [0, -0.024 * S, 0.135 * S]],
        [
            { t: 0.0, profile: sHead, scale: 0.72 },
            { t: 0.42, profile: sHead, scale: 1.0 },
            { t: 1.0, profile: sHead, scale: 0.42 }
        ],
        { tubularSeg: 4, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    headPivot.add(markNamedPart(makeMesh('crane_head_crown', headCrownGeo, matPaper)));

    const headInnerGeo = facetCrisp(makeLoftSurface(
        [[0, -0.010 * S, -0.012 * S], [0, -0.018 * S, 0.068 * S], [0, -0.040 * S, 0.130 * S]],
        [{ t: 0.0, profile: sHead, scale: 0.45 }, { t: 0.5, profile: sHead, scale: 0.52 }, { t: 1.0, profile: sHead, scale: 0.22 }],
        { tubularSeg: 3, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    headPivot.add(makeMesh('crane_head_inner_fold', headInnerGeo, matInner));

    const beakGeo = facetCrisp(makeLoftSurface(
        [[0, -0.020 * S, 0.105 * S], [0, -0.062 * S, 0.225 * S]],
        [{ t: 0.0, profile: sHead, scale: 0.46 }, { t: 1.0, profile: sHead, scale: 0.05 }],
        { tubularSeg: 3, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    headPivot.add(makeMesh('crane_beak_tip', beakGeo, matPaper));

    const headCrestGeo = facetCrisp(makeLoftSurface(
        [[0, 0.036 * S, -0.010 * S], [0, 0.048 * S, 0.052 * S], [0, -0.016 * S, 0.145 * S]],
        [{ t: 0.0, profile: sGoldRib, scale: 0.72 }, { t: 0.5, profile: sGoldRib, scale: 0.85 }, { t: 1.0, profile: sGoldRib, scale: 0.42 }],
        { tubularSeg: 3, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    headPivot.add(makeMesh('crane_head_crest_trim', headCrestGeo, matGold));

    // ---- Articulated Swept Origami Tail ----
    const tailPivot = markNamedPart(mountPivotAtLocal('tail_pivot', bodyPivot, [0, L.tailRootY, L.tailRootZ], {
        role: 'tail', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 22], y: [-20, 20] }
    }));

    const sTailOuter = [[0, 0.066 * S], [0.050 * S, -0.014 * S], [0, -0.034 * S], [-0.050 * S, -0.014 * S]];
    const tailOuterGeo = facetCrisp(makeLoftSurface(
        [[0, -0.030 * S, 0.032 * S], [0, 0.22 * S, -0.145 * S], [0, 0.46 * S, -0.310 * S]],
        [
            { t: 0.0, profile: sTailOuter, scale: 1.08 },
            { t: 0.52, profile: sTailOuter, scale: 0.56 },
            { t: 1.0, profile: sTailOuter, scale: 0.06 }
        ],
        { tubularSeg: 6, radialSeg: 4, normalHint: [1, 0, 0] }
    ));
    tailPivot.add(markNamedPart(makeMesh('crane_tail_outer', tailOuterGeo, matPaper)));

    const tailInnerGeo = facetCrisp(makeLoftSurface(
        [[0, -0.016 * S, 0.012 * S], [0, 0.20 * S, -0.158 * S], [0, 0.41 * S, -0.285 * S]],
        [
            { t: 0.0, profile: sNeckInner, scale: 0.90 },
            { t: 0.5, profile: sNeckInner, scale: 0.48 },
            { t: 1.0, profile: sNeckInner, scale: 0.12 }
        ],
        { tubularSeg: 5, radialSeg: 4, normalHint: [1, 0, 0] }
    ));
    tailPivot.add(makeMesh('crane_tail_inner_fold', tailInnerGeo, matInner));

    const tailRibGeo = facetCrisp(makeLoftSurface(
        [[0, 0.010 * S, -0.022 * S], [0, 0.24 * S, -0.180 * S], [0, 0.45 * S, -0.312 * S]],
        [{ t: 0.0, profile: sGoldRib, scale: 1.0 }, { t: 0.5, profile: sGoldRib, scale: 0.78 }, { t: 1.0, profile: sGoldRib, scale: 0.35 }],
        { tubularSeg: 4, radialSeg: 4, normalHint: [1, 0, 0] }
    ));
    tailPivot.add(makeMesh('crane_tail_gold_rib', tailRibGeo, matGold));

    // ---- Articulated Left & Right Multi-Faceted Origami Wings ----
    const sWingSheet = [
        [0, 0.014 * S],
        [0.165 * S, 0.002 * S],
        [0, -0.009 * S],
        [-0.175 * S, 0.002 * S]
    ];
    const sWingUnder = [
        [0, 0.007 * S],
        [0.128 * S, 0],
        [0, -0.007 * S],
        [-0.132 * S, 0]
    ];

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, bodyPivot, [sgn * L.wingRootX, L.wingRootY, L.wingRootZ], {
            role: 'wing_flap',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-34, 40] : [-40, 34] },
            idleMotion: { swayAmpDeg: 7.5, swayHz: 0.7 }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, `wing_${tag}_offset`, { rot: [0, 0, sgn * L.wingDihedralRad] });

        const x0 = -sgn * 0.036 * S;
        const x1 = sgn * L.wingSpan * 0.36;
        const x2 = sgn * L.wingSpan * 0.72;
        const x3 = sgn * L.wingSpan;

        const wingInnerGeo = facetCrisp(makeLoftSurface(
            [[x0, -0.006 * S, 0], [x1, 0.048 * S, -0.025 * S]],
            [
                { t: 0.0, profile: sWingSheet, scaleX: 0.96, scaleY: 1.0 },
                { t: 1.0, profile: sWingSheet, scaleX: 1.12, scaleY: 0.92 }
            ],
            { tubularSeg: 3, radialSeg: 4, normalHint: [0, 0, 1], binormalHint: [0, 1, 0] }
        ));
        wingOffset.add(markNamedPart(makeMesh(`crane_wing_inner_${tag}`, wingInnerGeo, matPaper)));

        const wingMidGeo = facetCrisp(makeLoftSurface(
            [[x1 - sgn * 0.018 * S, 0.044 * S, -0.022 * S], [x2, 0.072 * S, -0.075 * S]],
            [
                { t: 0.0, profile: sWingSheet, scaleX: 1.10, scaleY: 0.92 },
                { t: 1.0, profile: sWingSheet, scaleX: 0.62, scaleY: 0.78 }
            ],
            { tubularSeg: 4, radialSeg: 4, normalHint: [0, 0, 1], binormalHint: [0, 1, 0] }
        ));
        wingOffset.add(makeMesh(`crane_wing_mid_${tag}`, wingMidGeo, matPaper));

        const wingTipGeo = facetCrisp(makeLoftSurface(
            [[x2 - sgn * 0.016 * S, 0.070 * S, -0.070 * S], [x3, 0.132 * S, -0.140 * S]],
            [
                { t: 0.0, profile: sWingSheet, scaleX: 0.60, scaleY: 0.76 },
                { t: 1.0, profile: sWingSheet, scaleX: 0.06, scaleY: 0.35 }
            ],
            { tubularSeg: 4, radialSeg: 4, normalHint: [0, 0, 1], binormalHint: [0, 1, 0] }
        ));
        wingOffset.add(makeMesh(`crane_wing_tip_${tag}`, wingTipGeo, matPaper));

        const wingUnderGeo = facetCrisp(makeLoftSurface(
            [[x0 + sgn * 0.02 * S, -0.018 * S, 0], [x1, 0.032 * S, -0.025 * S], [x2, 0.056 * S, -0.075 * S]],
            [
                { t: 0.0, profile: sWingUnder, scaleX: 0.85, scaleY: 1.0 },
                { t: 0.5, profile: sWingUnder, scaleX: 0.96, scaleY: 0.92 },
                { t: 1.0, profile: sWingUnder, scaleX: 0.46, scaleY: 0.75 }
            ],
            { tubularSeg: 5, radialSeg: 4, normalHint: [0, 0, 1], binormalHint: [0, 1, 0] }
        ));
        wingOffset.add(makeMesh(`crane_wing_underfold_${tag}`, wingUnderGeo, matInner));

        const wingTrimGeo = facetCrisp(makeLoftSurface(
            [[x0 + sgn * 0.03 * S, 0.008 * S, 0.004 * S], [x1, 0.062 * S, -0.024 * S], [x2, 0.084 * S, -0.074 * S], [x3 - sgn * 0.02 * S, 0.132 * S, -0.134 * S]],
            [
                { t: 0.0, profile: sGoldRib, scale: 0.95 },
                { t: 0.38, profile: sGoldRib, scale: 1.0 },
                { t: 0.72, profile: sGoldRib, scale: 0.78 },
                { t: 1.0, profile: sGoldRib, scale: 0.38 }
            ],
            { tubularSeg: 6, radialSeg: 4, normalHint: [0, 0, 1], binormalHint: [0, 1, 0] }
        ));
        wingOffset.add(makeMesh(`crane_wing_crease_trim_${tag}`, wingTrimGeo, matGold));
    }

    // ---- Optional Orbiting Gilded Origami Halo ----
    if (hasOrbitHalo) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.craneY + 0.09 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.30, 0, -0.18] });
        const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.011 * S, 8, 32);
        const haloMesh = makeMesh('crane_halo_ring', haloGeo, matGold);
        haloMesh.rotation.x = Math.PI * 0.5;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const charmGeo = facetCrisp(new THREE.OctahedronGeometry(0.030 * S, 0), 0.16);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const charmMat = i % 2 === 0 ? matCore : matPaper;
            const charm = makeMesh(`crane_halo_charm_${i + 1}`, charmGeo, charmMat, i % 2 !== 0);
            charm.position.set(Math.cos(ang) * L.rHalo, 0, Math.sin(ang) * L.rHalo);
            charm.scale.set(0.85, 1.35, 0.85);
            ringOffset.add(charm);
        }
        charmGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.craneY + 0.54 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(bodyPivot, { name: 'col_crane_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (plinthGroup) {
        addAutoCollider(plinthGroup, { name: 'col_crane_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
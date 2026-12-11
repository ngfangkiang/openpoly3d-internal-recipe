// Asset: broken_column | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Classical fluted Greco-Roman ruin column with oblique fracture, bronze collar, optional fallen Ionic capital & ivy overgrowth.

export const meta = {
    id: 'broken_column',
    name: 'Broken Greco-Roman Column',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_ruin', 'cover_prop', 'night_glow', 'equippable_sockets'],
    sceneTags: ['column', 'pillar', 'ruin', 'greco_roman', 'temple', 'marble', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pentelic_marble', options: ['pentelic_marble', 'aged_travertine', 'obsidian_temple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.4, max: 2.8, step: 0.2 },
        hasFallenCapital: { type: 'boolean', group: 'structure', default: true },
        hasOvergrowth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pentelic Ruin',
            values: { colorway: 'pentelic_marble', accentColor: '', shaftHeight: 2.1, hasFallenCapital: true, hasOvergrowth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stump Pillar',
            values: { colorway: 'aged_travertine', accentColor: '', shaftHeight: 1.4, hasFallenCapital: false, hasOvergrowth: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Temple Ruin',
            values: { colorway: 'pentelic_marble', accentColor: '#D4A24C', shaftHeight: 2.8, hasFallenCapital: true, hasOvergrowth: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlit Sanctuary',
            values: { colorway: 'obsidian_temple', accentColor: '#00E5FF', shaftHeight: 2.3, hasFallenCapital: true, hasOvergrowth: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mossy Monolith',
            values: { colorway: 'aged_travertine', accentColor: '#FF9E2C', shaftHeight: 1.8, hasFallenCapital: false, hasOvergrowth: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['greco_roman_temple_arch', 'classical_marble_statue_pedestal', 'ancient_votive_brazier', 'weathered_stone_amphora_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pentelic_marble', 'aged_travertine', 'obsidian_temple'], 'pentelic_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftHeight = clamp(options.shaftHeight, 1.4, 2.8, 2.1);
    const hasFallenCapital = options.hasFallenCapital !== undefined ? Boolean(options.hasFallenCapital) : true;
    const hasOvergrowth = options.hasOvergrowth !== undefined ? Boolean(options.hasOvergrowth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftHeight, hasFallenCapital, hasOvergrowth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        pentelic_marble: {
            marble: '#E9E1D2',
            fracture: '#DDD3C2',
            plinth: '#8A8F99',
            bronze: '#C99742',
            moss: '#4E9A44',
            glow: '#FF9E2C'
        },
        aged_travertine: {
            marble: '#D9C6A5',
            fracture: '#CBB692',
            plinth: '#7C7569',
            bronze: '#B8843B',
            moss: '#5C8D3E',
            glow: '#FF9E2C'
        },
        obsidian_temple: {
            marble: '#525866',
            fracture: '#666E7E',
            plinth: '#383D47',
            bronze: '#D4A24C',
            moss: '#3A7D56',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pentelic_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.22 * S;
    const podiumH = 0.18 * S;
    const baseH = 0.30 * S;
    const shaftH = shaftHeight * S;
    const baseStartY = plinthH + podiumH - 0.025 * S;
    const shaftStartY = baseStartY + baseH - 0.02 * S;
    const breakTopY = shaftStartY + shaftH;

    const L = strictLayout({
        S,
        plinthW: (hasFallenCapital ? 2.55 : 1.78) * S,
        plinthH,
        plinthD: (hasFallenCapital ? 2.35 : 1.78) * S,
        podiumW: 1.16 * S,
        podiumH,
        podiumD: 1.16 * S,
        colX: (hasFallenCapital ? -0.40 : 0.0) * S,
        colZ: (hasFallenCapital ? -0.22 : 0.0) * S,
        rBase: 0.45 * S,
        rShaftBot: 0.34 * S,
        rShaftMid: 0.355 * S,
        rShaftTop: 0.30 * S,
        rFlute: 0.056 * S,
        baseH,
        shaftH,
        baseStartY,
        shaftStartY,
        breakTopY,
        fallX: 0.56 * S,
        fallZ: 0.26 * S,
        fallDrumLen: 0.64 * S,
        rFallDrum: 0.29 * S,
        brazX: -0.82 * S,
        brazZ: 0.66 * S,
        rBrazier: 0.19 * S
    });

    const matMarble = makeMat('mat_col_marble', 'stone_mineral', {
        color: pal.marble,
        roughness: Math.max(0.84, roleProfile.roughnessLadder.primary),
        metalness: 0.02,
        weathering: 'subtle'
    });
    const matFracture = makeMat('mat_col_fracture', 'stone_mineral', {
        color: pal.fracture,
        roughness: 0.90,
        metalness: 0.02,
        weathering: 'subtle'
    });
    const matPlinth = makeMat('mat_col_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.91,
        metalness: 0.02,
        weathering: 'subtle'
    });
    const matBronze = makeMat('mat_col_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_col_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matMoss = makeMat('mat_col_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.78,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matGlow = makeMat('mat_col_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_col_plaque_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: '#3C3226',
            primaryColor: '#E6B84C',
            accentColor: '#F3DFB0'
        });
        ctx2d.fillStyle = 'rgba(42, 34, 24, 0.82)';
        ctx2d.fillRect(w * 0.14, h * 0.30, w * 0.72, h * 0.40);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = Math.max(4, w * 0.014);
        ctx2d.strokeRect(w * 0.14, h * 0.30, w * 0.72, h * 0.40);
        ctx2d.fillStyle = '#F7E5B7';
        ctx2d.font = `bold ${Math.round(h * 0.14)}px Georgia, serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AETERNA', w * 0.5, h * 0.44, w * 0.62);
        ctx2d.font = `bold ${Math.round(h * 0.095)}px Georgia, serif`;
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillText('MMXXVI', w * 0.5, h * 0.60, w * 0.54);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pentelic_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_col_marble) matByName.mat_col_marble.color.set(p.marble);
        if (matByName.mat_col_fracture) matByName.mat_col_fracture.color.set(p.fracture);
        if (matByName.mat_col_plinth) matByName.mat_col_plinth.color.set(p.plinth);
        if (matByName.mat_col_bronze) matByName.mat_col_bronze.color.set(p.bronze);
        if (matByName.mat_col_moss) matByName.mat_col_moss.color.set(p.moss);
        if (matByName.mat_col_glow) {
            matByName.mat_col_glow.color.set(g);
            setDayEmissive(matByName.mat_col_glow, g, 0.18);
            setNightEmissive(matByName.mat_col_glow, g, 1.55);
        }
    });

    // 1. Stepped Stylobate Plinth & Bronze Corner Clamps
    const plinth = markNamedPart(makeMesh(
        'column_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45)),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.10 * S, 0.18 * S, 0.024 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cMesh = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matBronze);
            cMesh.position.set(sx * (L.plinthW * 0.5 - 0.07 * S), L.plinthH - 0.03 * S, sz * (L.plinthD * 0.5 - 0.07 * S));
            animGroup.add(cMesh);
        }
    }
    clampGeo.dispose();

    // 2. Column Podium, Molding Cap & Dedicated Plaque
    const podium = markNamedPart(makeMesh(
        'column_podium',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.04 * S, 2, 2.45, 0.96)),
        matPlinth
    ));
    podium.position.set(L.colX, L.plinthH + L.podiumH * 0.5 - 0.012 * S, L.colZ);
    animGroup.add(podium);

    const podiumCap = makeMesh(
        'column_podium_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW * 0.90, 0.055 * S, L.podiumD * 0.90, 0.018 * S, 2, 2.4)),
        matMarble
    );
    podiumCap.position.set(L.colX, L.baseStartY + 0.015 * S, L.colZ);
    animGroup.add(podiumCap);

    const plaqueFrame = markNamedPart(makeMesh(
        'column_plaque_frame',
        makeRecessedPanel(0.56 * S, 0.24 * S, 0.07 * S, 0.038 * S, 0.025 * S, 0.01 * S),
        matBronze
    ));
    plaqueFrame.position.set(L.colX, L.plinthH + L.podiumH * 0.48, L.colZ + L.podiumD * 0.5 + 0.018 * S);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('column_plaque_decal', plaqueFrame, plaqueDecalMat, [0.46 * S, 0.16 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.025 * S,
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // 3. Attic-Ionic Molded Base & Bronze Collar
    const baseProfile = [
        [0, 0],
        [L.rBase, 0],
        [L.rBase + 0.02 * S, 0.04 * S],
        [L.rBase + 0.012 * S, 0.095 * S],
        [L.rBase - 0.055 * S, 0.125 * S],
        [L.rBase - 0.075 * S, 0.165 * S],
        [L.rBase - 0.035 * S, 0.21 * S],
        [L.rBase - 0.025 * S, 0.245 * S],
        [L.rShaftBot + 0.025 * S, 0.275 * S],
        [L.rShaftBot, L.baseH],
        [0, L.baseH]
    ];
    const atticBase = markNamedPart(makeMesh(
        'column_attic_base',
        makeLatheProfile(baseProfile, 24, null, 40),
        matMarble
    ));
    atticBase.position.set(L.colX, L.baseStartY, L.colZ);
    animGroup.add(atticBase);

    const collarY = L.shaftStartY + 0.14 * S;
    const collarProfile = [
        [0, -0.042 * S],
        [L.rShaftBot + 0.042 * S, -0.042 * S],
        [L.rShaftBot + 0.052 * S, 0],
        [L.rShaftBot + 0.042 * S, 0.042 * S],
        [0, 0.042 * S]
    ];
    const bronzeCollar = markNamedPart(makeMesh(
        'column_bronze_collar',
        makeLatheProfile(collarProfile, 22, null, 36),
        matBronze
    ));
    bronzeCollar.position.set(L.colX, collarY, L.colZ);
    animGroup.add(bronzeCollar);

    const rivetGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.26;
        const rDist = L.rShaftBot + 0.046 * S;
        const rv = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBronze);
        rv.position.set(L.colX + Math.sin(ang) * rDist, collarY, L.colZ + Math.cos(ang) * rDist);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // Subtle recessed glowing rune ring inset just above collar (<= 3% surface area)
    const runeBandProfile = [
        [0, -0.016 * S],
        [L.rShaftBot + 0.022 * S, -0.016 * S],
        [L.rShaftBot + 0.026 * S, 0],
        [L.rShaftBot + 0.022 * S, 0.016 * S],
        [0, 0.016 * S]
    ];
    const runeBand = makeMesh(
        'column_rune_band',
        makeLatheProfile(runeBandProfile, 22, null, 30),
        matGlow,
        false
    );
    runeBand.position.set(L.colX, collarY + 0.072 * S, L.colZ);
    animGroup.add(runeBand);

    // 4. Standing Fluted Shaft with Oblique Jagged Fracture
    const evalShaftR = (yVal) => {
        const t = clamp((yVal - L.shaftStartY) / Math.max(0.01, L.shaftH), 0, 1, 0);
        const entasis = Math.sin(t * Math.PI) * 0.022 * S;
        return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t + entasis;
    };

    const coreH = L.shaftH * 0.86;
    const shaftCoreProfile = [
        [0, 0],
        [L.rShaftBot * 0.94, 0],
        [L.rShaftMid * 0.94, coreH * 0.36],
        [L.rShaftTop * 0.93, coreH],
        [0, coreH]
    ];
    const shaftGroup = makeGroup('column_shaft_group');
    animGroup.add(shaftGroup);

    const shaftCore = markNamedPart(makeMesh(
        'column_shaft_core',
        makeLatheProfile(shaftCoreProfile, 20, null, 38),
        matMarble
    ));
    shaftCore.position.set(L.colX, L.shaftStartY, L.colZ);
    shaftGroup.add(shaftCore);

    const fluteCount = 12;
    for (let f = 0; f < fluteCount; f++) {
        const ang = (f / fluteCount) * Math.PI * 2;
        const slopeBias = Math.cos(ang - 0.55) * 0.16 + Math.sin(ang * 2.0 + 0.4) * 0.05;
        const fH = clamp(L.shaftH * (0.86 + slopeBias), L.shaftH * 0.64, L.shaftH * 1.02, L.shaftH * 0.85);
        const rMidFlute = L.rShaftBot * 0.86;
        const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFlute * 1.85, fH, L.rFlute * 1.55, 0.02 * S, 2, 2.35, 0.91));
        const fluteMesh = makeMesh(`column_flute_${f + 1}`, fluteGeo, matMarble);
        fluteMesh.position.set(
            L.colX + Math.sin(ang) * rMidFlute,
            L.shaftStartY + fH * 0.5,
            L.colZ + Math.cos(ang) * rMidFlute
        );
        fluteMesh.rotation.y = ang;
        shaftGroup.add(fluteMesh);
    }

    // Chiseled Diagonal Fracture Cap, Cracked Shards & Structural Iron Dowel
    const fractureCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rShaftTop * 0.98, {
        wSeg: 10,
        hSeg: 8,
        amp: 0.14,
        freq: 2.4,
        scaleX: 1.04,
        scaleY: 0.46,
        scaleZ: 1.02,
        seed: 19
    })));
    const fractureCap = markNamedPart(makeMesh('column_fracture_cap', fractureCapGeo, matFracture));
    fractureCap.position.set(L.colX, L.shaftStartY + coreH + 0.02 * S, L.colZ);
    fractureCap.rotation.set(0.24, 0.35, -0.28);
    shaftGroup.add(fractureCap);

    for (let si = 0; si < 2; si++) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, {
            wSeg: 7,
            hSeg: 6,
            amp: 0.18,
            scaleX: 1.35,
            scaleY: 0.62,
            scaleZ: 0.9,
            seed: 41 + si * 13
        })));
        const shard = makeMesh(`column_fracture_shard_${si + 1}`, shardGeo, matFracture);
        const sAng = si === 0 ? 0.65 : 2.85;
        shard.position.set(
            L.colX + Math.sin(sAng) * (L.rShaftTop * 0.62),
            L.shaftStartY + coreH + (si === 0 ? 0.10 : 0.04) * S,
            L.colZ + Math.cos(sAng) * (L.rShaftTop * 0.62)
        );
        shard.rotation.set(0.2 * (si === 0 ? 1 : -1), sAng, 0.32 * (si === 0 ? -1 : 1));
        shaftGroup.add(shard);
    }

    const dowelPin = markNamedPart(makeMesh(
        'column_iron_dowel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.24 * S, 0.068 * S, 0.012 * S, 1, 2.5)),
        matIron
    ));
    dowelPin.position.set(L.colX + 0.02 * S, L.shaftStartY + coreH + 0.11 * S, L.colZ - 0.01 * S);
    dowelPin.rotation.set(0.08, 0.22, -0.11);
    shaftGroup.add(dowelPin);

    // 5. Optional Fallen Upper Drum, Sculpted Ionic Capital & Votive Brazier
    let fallenGroup = null;
    if (hasFallenCapital) {
        fallenGroup = makeGroup('fallen_capital_group');
        fallenGroup.position.set(L.fallX, L.plinthH + L.rFallDrum * 0.86, L.fallZ);
        fallenGroup.rotation.set(0.06, -0.46, 0.0);
        animGroup.add(fallenGroup);

        const drumProfile = [
            [0, -L.fallDrumLen * 0.5],
            [L.rFallDrum * 0.94, -L.fallDrumLen * 0.5],
            [L.rFallDrum * 0.98, 0],
            [L.rFallDrum * 0.92, L.fallDrumLen * 0.5],
            [0, L.fallDrumLen * 0.5]
        ];
        const fallenDrum = markNamedPart(makeMesh(
            'fallen_shaft_drum',
            makeLatheProfile(drumProfile, 18, null, 38),
            matMarble
        ));
        fallenDrum.rotation.z = -Math.PI * 0.5;
        fallenGroup.add(fallenDrum);

        const fRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fallDrumLen * 0.90, 0.068 * S, 0.082 * S, 0.016 * S, 1, 2.4));
        for (let r = 0; r < 8; r++) {
            const rAng = (r / 8) * Math.PI * 2;
            const rib = makeMesh(`fallen_drum_flute_${r + 1}`, fRibGeo, matMarble);
            rib.position.set(0, Math.sin(rAng) * (L.rFallDrum * 0.86), Math.cos(rAng) * (L.rFallDrum * 0.86));
            rib.rotation.x = -rAng;
            fallenGroup.add(rib);
        }
        fRibGeo.dispose();

        const fallenBreakCap = makeMesh(
            'fallen_drum_break',
            bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rFallDrum * 0.88, {
                wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 0.42, scaleY: 1.0, scaleZ: 1.0, seed: 77
            }))),
            matFracture
        );
        fallenBreakCap.position.set(-L.fallDrumLen * 0.48, 0, 0);
        fallenGroup.add(fallenBreakCap);

        // Ionic Capital (Echinus Cushion + Abacus + Twin Spiral Volutes) on +X end of fallen drum
        const capX = L.fallDrumLen * 0.5 + 0.05 * S;
        const echinus = makeMesh(
            'ionic_echinus',
            makeLatheProfile([
                [0, -0.07 * S],
                [L.rFallDrum * 0.92, -0.07 * S],
                [L.rFallDrum * 1.16, 0.01 * S],
                [L.rFallDrum * 1.08, 0.07 * S],
                [0, 0.07 * S]
            ], 18, null, 34),
            matMarble
        );
        echinus.position.set(capX, 0, 0);
        echinus.rotation.z = -Math.PI * 0.5;
        fallenGroup.add(echinus);

        const abacus = markNamedPart(makeMesh(
            'ionic_abacus',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.68 * S, 0.68 * S, 0.025 * S, 2, 2.45)),
            matMarble
        ));
        abacus.position.set(capX + 0.09 * S, 0, 0);
        fallenGroup.add(abacus);

        const voluteProfile = [
            [0, -0.12 * S],
            [0.145 * S, -0.12 * S],
            [0.155 * S, 0],
            [0.145 * S, 0.12 * S],
            [0, 0.12 * S]
        ];
        const voluteGeo = makeLatheProfile(voluteProfile, 16, null, 36);
        const bossGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.03 });
        for (const sz of [-1, 1]) {
            const vol = makeMesh(`ionic_volute_${sz > 0 ? 'f' : 'b'}`, voluteGeo, matMarble);
            vol.position.set(capX + 0.02 * S, 0, sz * 0.30 * S);
            vol.rotation.x = Math.PI * 0.5;
            fallenGroup.add(vol);

            const boss = makeMesh(`ionic_volute_boss_${sz > 0 ? 'f' : 'b'}`, bossGeo, matBronze);
            boss.position.set(capX + 0.02 * S, 0, sz * 0.42 * S);
            fallenGroup.add(boss);
        }
        voluteGeo.dispose();
        bossGeo.dispose();

        // Grounded Votive Bronze Brazier on Front-Left Plinth Quadrant (strictly inside plinth bounds)
        const brazierBase = markNamedPart(makeMesh(
            'votive_brazier_base',
            makeLatheProfile([
                [0, 0],
                [L.rBrazier * 0.86, 0],
                [L.rBrazier * 0.72, 0.055 * S],
                [L.rBrazier * 0.42, 0.12 * S],
                [L.rBrazier * 0.46, 0.26 * S],
                [L.rBrazier * 1.05, 0.34 * S],
                [L.rBrazier * 1.12, 0.40 * S],
                [L.rBrazier * 0.88, 0.40 * S],
                [L.rBrazier * 0.68, 0.32 * S],
                [0, 0.32 * S]
            ], 18, null, 34),
            matBronze
        ));
        brazierBase.position.set(L.brazX, L.plinthH - 0.012 * S, L.brazZ);
        animGroup.add(brazierBase);

        for (let bLeg = 0; bLeg < 3; bLeg++) {
            const bAng = (bLeg / 3) * Math.PI * 2 + 0.5;
            makeStrutBetween(
                `brazier_strut_${bLeg + 1}`,
                [L.brazX + Math.sin(bAng) * (L.rBrazier * 0.72), L.plinthH + 0.03 * S, L.brazZ + Math.cos(bAng) * (L.rBrazier * 0.72)],
                [L.brazX + Math.sin(bAng) * (L.rBrazier * 0.92), L.plinthH + 0.34 * S, L.brazZ + Math.cos(bAng) * (L.rBrazier * 0.92)],
                0.018 * S,
                matIron,
                { parent: animGroup, embed: 0.015 * S }
            );
        }

        const emberCore = makeMesh(
            'votive_brazier_embers',
            makeSmoothBlob(L.rBrazier * 0.68, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 55 }),
            matGlow,
            false
        );
        emberCore.position.set(L.brazX, L.plinthH + 0.35 * S, L.brazZ);
        animGroup.add(emberCore);
    }

    // 6. Optional Helical Ivy Vine, Vinyl Moss Tufts & Rubble Stones
    if (hasOvergrowth) {
        const vineGeo = wrapRibbonOnSurface(
            (yVal) => evalShaftR(yVal) + 0.016 * S,
            L.shaftStartY + 0.08 * S,
            L.shaftStartY + L.shaftH * 0.76,
            { turns: 1.35, samples: 40, thickness: 0.028 * S, width: 0.052 * S, embed: 0.012 * S, startDeg: 28, profile: 'strap' }
        );
        const ivyVine = markNamedPart(makeMesh('column_ivy_vine', vineGeo, matMoss));
        ivyVine.position.set(L.colX, 0, L.colZ);
        animGroup.add(ivyVine);

        const mossSpecs = [
            [L.colX + L.rShaftBot * 0.92, L.shaftStartY + L.shaftH * 0.24, L.colZ + 0.08 * S, 0.14 * S],
            [L.colX - L.rShaftBot * 0.84, L.shaftStartY + L.shaftH * 0.52, L.colZ + 0.12 * S, 0.13 * S],
            [L.colX + 0.12 * S, L.shaftStartY + coreH + 0.04 * S, L.colZ - 0.14 * S, 0.15 * S],
            [L.colX - 0.52 * S, L.plinthH + 0.06 * S, L.colZ + 0.46 * S, 0.17 * S],
            [L.colX + 0.48 * S, L.plinthH + 0.05 * S, L.colZ - 0.44 * S, 0.15 * S]
        ];
        mossSpecs.forEach(([mx, my, mz, rM], idx) => {
            const tuftGeo = makeSmoothBlob(rM, {
                wSeg: 9, hSeg: 7, amp: 0.15, scaleX: 1.25, scaleY: 0.76, scaleZ: 1.15, seed: 101 + idx * 17
            });
            const tuft = makeMesh(`column_moss_tuft_${idx + 1}`, tuftGeo, matMoss);
            tuft.position.set(mx, my, mz);
            tuft.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
            animGroup.add(tuft);
        });

        const rubbleCoords = hasFallenCapital
            ? [
                [0.24 * S, 0.74 * S, 0.11 * S],
                [0.92 * S, -0.58 * S, 0.13 * S],
                [-0.22 * S, 0.82 * S, 0.095 * S],
                [0.12 * S, -0.78 * S, 0.105 * S]
            ]
            : [
                [0.54 * S, 0.46 * S, 0.11 * S],
                [-0.56 * S, 0.48 * S, 0.10 * S],
                [0.52 * S, -0.52 * S, 0.12 * S]
            ];
        rubbleCoords.forEach(([rx, rz, rStone], ri) => {
            const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, {
                wSeg: 7, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 211 + ri * 19
            })));
            const rMesh = makeMesh(`column_rubble_${ri + 1}`, rGeo, ri % 2 === 0 ? matFracture : matMarble);
            rMesh.position.set(rx, L.plinthH + rStone * 0.45, rz);
            rMesh.rotation.set((rand() - 0.5) * 0.15, rand() * Math.PI * 2, (rand() - 0.5) * 0.15);
            animGroup.add(rMesh);
        });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [L.colX, L.breakTopY, L.colZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(plinth, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftGroup, { name: 'col_column_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });
    if (fallenGroup) {
        addAutoCollider(fallenGroup, { name: 'col_fallen_capital', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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
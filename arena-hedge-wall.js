// Asset: arena_hedge_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m manicured arena hedge wall with stone dado plinth, twin end piers,
// sculpted boxwood foliage clusters, optional topiary arch or iron spear crest, lanterns, and blooms.

export const meta = {
    id: 'arena_hedge_wall',
    name: 'Arena Hedge Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'arena_boundary', 'tiling_wall', 'foliage_cover'],
    sceneTags: ['arena', 'hedge', 'wall', 'boundary', 'fence', 'modular', 'garden', 'topiary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_emerald', options: ['royal_emerald', 'autumn_gold', 'moonlit_ivy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crested_arch', options: ['flat_manicured', 'crested_arch', 'iron_spear_rail'] },
        hasArenaLanterns: { type: 'boolean', group: 'structure', default: true },
        hasFloralClusters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Royal Arena Hedge',
            values: { colorway: 'royal_emerald', accentColor: '', wallHeight: 2.0, topTrimStyle: 'crested_arch', hasArenaLanterns: true, hasFloralClusters: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Trimmed Hedge',
            values: { colorway: 'royal_emerald', accentColor: '', wallHeight: 1.6, topTrimStyle: 'flat_manicured', hasArenaLanterns: false, hasFloralClusters: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Iron-Crested Wall',
            values: { colorway: 'autumn_gold', accentColor: '', wallHeight: 2.6, topTrimStyle: 'iron_spear_rail', hasArenaLanterns: true, hasFloralClusters: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Arena Night',
            values: { colorway: 'moonlit_ivy', accentColor: '#FF9E2C', wallHeight: 2.2, topTrimStyle: 'crested_arch', hasArenaLanterns: true, hasFloralClusters: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Autumn Spear Barrier',
            values: { colorway: 'autumn_gold', accentColor: '#00E5FF', wallHeight: 1.8, topTrimStyle: 'iron_spear_rail', hasArenaLanterns: false, hasFloralClusters: true, nightMode: false }
        }
    },
    relatedAssets: [
        'arena_hedge_corner_pillar',
        'arena_iron_entry_gate',
        'arena_topiary_statue_pedestal',
        'arena_stone_flagstone_floor'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_emerald', 'autumn_gold', 'moonlit_ivy'], 'royal_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.6, 2.6, 2.0);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_manicured', 'crested_arch', 'iron_spear_rail'], 'crested_arch');
    const hasArenaLanterns = options.hasArenaLanterns !== undefined ? Boolean(options.hasArenaLanterns) : true;
    const hasFloralClusters = options.hasFloralClusters !== undefined ? Boolean(options.hasFloralClusters) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasArenaLanterns, hasFloralClusters, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        royal_emerald: {
            stone: '#7E8691',
            trim: '#5C6470',
            foliage: '#3D8A46',
            foliageHi: '#56A846',
            blossom: '#E85D75',
            iron: '#343B44',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        autumn_gold: {
            stone: '#A89680',
            trim: '#7D6D5B',
            foliage: '#8C6B2F',
            foliageHi: '#C88D32',
            blossom: '#D94E3B',
            iron: '#383532',
            brass: '#D8A94E',
            glow: '#FFB347'
        },
        moonlit_ivy: {
            stone: '#667180',
            trim: '#46505E',
            foliage: '#2B614E',
            foliageHi: '#3E8268',
            blossom: '#8FB8FF',
            iron: '#2B313B',
            brass: '#B8C4D0',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthH: 0.38,
        plinthD: 0.56,
        copingH: 0.08,
        copingD: 0.62,
        hedgeBaseY: 0.46,
        hedgeD: 0.44,
        hedgeCoreH: wallHeight - 0.46,
        pierX: 0.78,
        pierW: 0.28,
        pierD: 0.60,
        pierCapW: 0.34,
        pierCapH: 0.09,
        pierTopY: wallHeight - 0.08,
        recessW: 0.62,
        recessH: 0.26,
        recessD: 0.07
    });

    const matStone = makeMat('mat_hedge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_hedge_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matFoliage = makeMat('mat_hedge_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.76, metalness: 0.02, microKind: 'bark', aoYRange: [0, L.wallH + 0.35]
    });
    const matFoliageHi = makeMat('mat_hedge_foliage_hi', 'cloth_accent', {
        color: pal.foliageHi, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold', aoYRange: [0, L.wallH + 0.35]
    });
    const matBlossom = makeMat('mat_hedge_blossom', 'organic_skin', {
        color: pal.blossom, roughness: 0.44, metalness: 0.04
    });
    const matIron = makeMat('mat_hedge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_hedge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_hedge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_hedge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.55);
        ctx.lineTo(cx + rOuter * 0.34, cy - rOuter * 0.10);
        ctx.lineTo(cx + rOuter * 0.24, cy + rOuter * 0.44);
        ctx.lineTo(cx, cy + rOuter * 0.58);
        ctx.lineTo(cx - rOuter * 0.24, cy + rOuter * 0.44);
        ctx.lineTo(cx - rOuter * 0.34, cy - rOuter * 0.10);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#2E6F40';
        ctx.beginPath();
        ctx.arc(cx, cy + rOuter * 0.02, rOuter * 0.18, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IV', cx, cy + rOuter * 0.03, w * 0.34);
    }, { size: 256, roughness: 0.34, metalness: 0.45, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hedge_stone) matByName.mat_hedge_stone.color.set(p.stone);
        if (matByName.mat_hedge_trim) matByName.mat_hedge_trim.color.set(p.trim);
        if (matByName.mat_hedge_foliage) matByName.mat_hedge_foliage.color.set(p.foliage);
        if (matByName.mat_hedge_foliage_hi) matByName.mat_hedge_foliage_hi.color.set(p.foliageHi);
        if (matByName.mat_hedge_blossom) matByName.mat_hedge_blossom.color.set(p.blossom);
        if (matByName.mat_hedge_iron) matByName.mat_hedge_iron.color.set(p.iron);
        if (matByName.mat_hedge_brass) matByName.mat_hedge_brass.color.set(p.brass);
        if (matByName.mat_hedge_glow) {
            matByName.mat_hedge_glow.color.set(g);
            setDayEmissive(matByName.mat_hedge_glow, g, 0.25);
            setNightEmissive(matByName.mat_hedge_glow, g, 1.65);
        }
    });

    // Primary: 2.000m grid-locked stone dado plinth + coping ledge
    const plinthBase = markNamedPart(makeMesh(
        'plinth_base',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCoping = markNamedPart(makeMesh(
        'plinth_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.copingH, L.copingD, 0.014, { segments: 1, smoothness: sm })),
        matTrim
    ));
    plinthCoping.position.set(0, L.plinthH + L.copingH * 0.5, 0);
    animGroup.add(plinthCoping);

    // Secondary: Recessed arena crest bays + circular crest decals on front & back
    const recessFront = markNamedPart(makeMesh(
        'plinth_recess_front',
        makeRecessedPanel(L.recessW, L.recessH, L.recessD, 0.045, 0.032, 0.008, { face: '+z' }),
        matTrim
    ));
    recessFront.position.set(0, L.plinthH * 0.5, L.plinthD * 0.5 + L.recessD * 0.5 - 0.015);
    animGroup.add(recessFront);

    const recessBack = markNamedPart(makeMesh(
        'plinth_recess_back',
        makeRecessedPanel(L.recessW, L.recessH, L.recessD, 0.045, 0.032, 0.008, { face: '-z' }),
        matTrim
    ));
    recessBack.position.set(0, L.plinthH * 0.5, -(L.plinthD * 0.5 + L.recessD * 0.5 - 0.015));
    animGroup.add(recessBack);

    const plaqueGeo = makeLatheProfile([[0, -0.010], [0.095, -0.010], [0.095, 0.008], [0.086, 0.014], [0, 0.014]], 16);
    const plaqueF = makeMesh('arena_plaque_front', plaqueGeo, matBrass);
    plaqueF.rotation.x = Math.PI * 0.5;
    plaqueF.position.set(0, L.plinthH * 0.5, L.plinthD * 0.5 + 0.028);
    animGroup.add(plaqueF);

    const plaqueB = makeMesh('arena_plaque_back', plaqueGeo, matBrass);
    plaqueB.rotation.x = -Math.PI * 0.5;
    plaqueB.position.set(0, L.plinthH * 0.5, -(L.plinthD * 0.5 + 0.028));
    animGroup.add(plaqueB);
    plaqueGeo.dispose();

    mountSurfaceDecal('arena_crest_decal_front', plaqueF, matCrestDecal, [0.155, 0.155], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });
    mountSurfaceDecal('arena_crest_decal_back', plaqueB, matCrestDecal, [0.155, 0.155], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // Deterministic protruding ashlar stones on plinth (front & back, strictly inboard)
    const ashlarCoords = [
        [-0.46, 0.15, L.plinthD * 0.5 + 0.006],
        [0.44, 0.24, L.plinthD * 0.5 + 0.006],
        [-0.44, 0.23, -(L.plinthD * 0.5 + 0.006)],
        [0.46, 0.14, -(L.plinthD * 0.5 + 0.006)]
    ];
    const ashlarGeo = makeRoundedBox(0.20, 0.10, 0.024, 0.006, 1, sm);
    for (let i = 0; i < ashlarCoords.length; i++) {
        const st = makeMesh(`plinth_ashlar_${i + 1}`, ashlarGeo, matTrim);
        st.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
        animGroup.add(st);
    }
    ashlarGeo.dispose();

    // Primary: Seamless 2.000m manicured boxwood hedge core
    const hedgeCore = markNamedPart(makeMesh(
        'hedge_core',
        makeRoundedBox(L.wallW, L.hedgeCoreH, L.hedgeD, 0.036, { segments: 2, smoothness: sm, flatAxes: ['x'] }),
        matFoliage
    ));
    hedgeCore.position.set(0, L.hedgeBaseY + L.hedgeCoreH * 0.5, 0);
    animGroup.add(hedgeCore);

    // Secondary: Twin inboard stone arena piers (|x| <= 0.95m, zero 2m seam overhang)
    const pierShaftH = L.pierTopY - L.hedgeBaseY - L.pierCapH;
    const pierBaseGeo = makeRoundedBox(L.pierW + 0.04, 0.14, L.pierD + 0.04, 0.012, 1, sm);
    const pierShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, pierShaftH, L.pierD, 0.016, 1, sm));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, L.pierCapH, L.pierD + 0.06, 0.016, 1, sm));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.068, 0], [0.064, 0.03], [0.036, 0.055],
        [0.058, 0.11], [0.054, 0.155], [0.022, 0.195], [0, 0.215]
    ], 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const pBase = makeMesh(`pier_base_${tag}`, pierBaseGeo, matTrim);
        pBase.position.set(px, L.hedgeBaseY + 0.07, 0);
        animGroup.add(pBase);

        const pShaft = markNamedPart(makeMesh(`pier_shaft_${tag}`, pierShaftGeo, matStone));
        pShaft.position.set(px, L.hedgeBaseY + pierShaftH * 0.5, 0);
        animGroup.add(pShaft);

        const pCap = markNamedPart(makeMesh(`pier_cap_${tag}`, pierCapGeo, matTrim));
        pCap.position.set(px, L.pierTopY - L.pierCapH * 0.5, 0);
        animGroup.add(pCap);

        if (!hasArenaLanterns) {
            const pFinial = makeMesh(`pier_finial_${tag}`, finialGeo, matBrass);
            pFinial.position.set(px, L.pierTopY - 0.008, 0);
            animGroup.add(pFinial);
        }
    }
    pierBaseGeo.dispose();
    pierShaftGeo.dispose();
    pierCapGeo.dispose();
    finialGeo.dispose();

    // Secondary: Organic vinyl boxwood foliage puffs (front, back, top — strictly inside |x| <= 0.94m)
    const puffSpecs = [
        // Front face clusters
        [-0.44, L.hedgeBaseY + L.hedgeCoreH * 0.28, L.hedgeD * 0.44, 0.17, 1.15, 0.92, 0.72, 0],
        [-0.12, L.hedgeBaseY + L.hedgeCoreH * 0.62, L.hedgeD * 0.45, 0.19, 1.18, 0.96, 0.74, 1],
        [0.22, L.hedgeBaseY + L.hedgeCoreH * 0.34, L.hedgeD * 0.44, 0.18, 1.12, 0.94, 0.70, 0],
        [0.48, L.hedgeBaseY + L.hedgeCoreH * 0.70, L.hedgeD * 0.43, 0.16, 1.08, 0.90, 0.72, 1],
        // Back face clusters
        [-0.46, L.hedgeBaseY + L.hedgeCoreH * 0.66, -L.hedgeD * 0.44, 0.17, 1.12, 0.92, 0.72, 1],
        [-0.10, L.hedgeBaseY + L.hedgeCoreH * 0.32, -L.hedgeD * 0.45, 0.18, 1.18, 0.95, 0.72, 0],
        [0.24, L.hedgeBaseY + L.hedgeCoreH * 0.64, -L.hedgeD * 0.44, 0.18, 1.14, 0.92, 0.74, 1],
        [0.48, L.hedgeBaseY + L.hedgeCoreH * 0.28, -L.hedgeD * 0.43, 0.16, 1.06, 0.90, 0.70, 0],
        // Top crown clusters (rich top-down read)
        [-0.48, L.wallH - 0.02, 0.04, 0.16, 1.15, 0.74, 1.08, 0],
        [-0.22, L.wallH - 0.01, -0.05, 0.17, 1.18, 0.78, 1.06, 1],
        [0.02, L.wallH, 0.03, 0.18, 1.22, 0.80, 1.10, 0],
        [0.26, L.wallH - 0.01, -0.04, 0.17, 1.16, 0.76, 1.08, 1],
        [0.48, L.wallH - 0.02, 0.04, 0.16, 1.14, 0.74, 1.06, 0],
        [0.0, L.hedgeBaseY + L.hedgeCoreH * 0.50, L.hedgeD * 0.46, 0.14, 1.05, 0.88, 0.68, 1]
    ];

    for (let i = 0; i < puffSpecs.length; i++) {
        const [px, py, pz, rPuff, sx, sy, sz, hi] = puffSpecs[i];
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8,
            scaleX: sx, scaleY: sy, scaleZ: sz, seed: 101 + i * 17
        });
        const puff = makeMesh(`hedge_puff_${i + 1}`, puffGeo, hi ? matFoliageHi : matFoliage);
        puff.position.set(px, py, pz);
        puff.rotation.set((rand() - 0.5) * 0.09, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.09);
        animGroup.add(puff);
        puffGeo.dispose();
    }

    // Structural topTrimStyle variations
    if (topTrimStyle === 'flat_manicured') {
        const crownSlab = markNamedPart(makeMesh(
            'hedge_top_coping',
            makeRoundedBox(1.24, 0.10, L.hedgeD + 0.04, 0.032, 2, sm),
            matFoliageHi
        ));
        crownSlab.position.set(0, L.wallH + 0.02, 0);
        animGroup.add(crownSlab);
    } else if (topTrimStyle === 'crested_arch') {
        const archSteps = [
            [-0.42, L.wallH + 0.06, 0.15, 0],
            [-0.22, L.wallH + 0.15, 0.17, 1],
            [0.0, L.wallH + 0.22, 0.19, 0],
            [0.22, L.wallH + 0.15, 0.17, 1],
            [0.42, L.wallH + 0.06, 0.15, 0]
        ];
        for (let i = 0; i < archSteps.length; i++) {
            const [ax, ay, rLobe, hi] = archSteps[i];
            const lobeGeo = makeSmoothBlob(rLobe, {
                wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6,
                scaleX: 1.12, scaleY: 0.94, scaleZ: 1.04, seed: 307 + i * 23
            });
            const lobe = makeMesh(`topiary_arch_lobe_${i + 1}`, lobeGeo, hi ? matFoliageHi : matFoliage);
            lobe.position.set(ax, ay, 0);
            animGroup.add(lobe);
            lobeGeo.dispose();
        }
        const collarGeo = makeLatheProfile([[0, 0], [0.082, 0], [0.088, 0.024], [0.072, 0.046], [0, 0.046]], 14);
        const topCollar = makeMesh('topiary_crest_collar', collarGeo, matBrass);
        topCollar.position.set(0, L.wallH + 0.36, 0);
        animGroup.add(topCollar);
        collarGeo.dispose();

        const orbGeo = makeSmoothBlob(0.115, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, seed: 419 });
        const topOrb = markNamedPart(makeMesh('topiary_crest_orb', orbGeo, matFoliageHi));
        topOrb.position.set(0, L.wallH + 0.49, 0);
        animGroup.add(topOrb);
        orbGeo.dispose();
    } else if (topTrimStyle === 'iron_spear_rail') {
        const railSpanW = (L.pierX - L.pierW * 0.5) * 2.0 + 0.04;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.036, 0.042, 0.006, 1, 2.6));
        const botRail = markNamedPart(makeMesh('iron_rail_lower', railGeo, matIron));
        botRail.position.set(0, L.wallH + 0.08, 0);
        const topRail = markNamedPart(makeMesh('iron_rail_upper', railGeo, matIron));
        topRail.position.set(0, L.wallH + 0.34, 0);
        animGroup.add(botRail, topRail);
        railGeo.dispose();

        const picketShaftGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.42, 8);
        const spearTipGeo = makeFaceted(new THREE.ConeGeometry(0.032, 0.11, 4));
        const picketCount = 7;
        for (let i = 0; i < picketCount; i++) {
            const t = i / (picketCount - 1) - 0.5;
            const px = t * (railSpanW - 0.18);
            const shaft = makeMesh(`iron_picket_${i + 1}`, picketShaftGeo, matIron);
            shaft.position.set(px, L.wallH + 0.20, 0);
            const tip = makeMesh(`iron_spear_tip_${i + 1}`, spearTipGeo, i === 3 ? matBrass : matIron);
            tip.position.set(px, L.wallH + 0.46, 0);
            animGroup.add(shaft, tip);
        }
        picketShaftGeo.dispose();
        spearTipGeo.dispose();
    }

    // Optional twin arena pier lanterns (localized emissive <= 10%)
    if (hasArenaLanterns) {
        const lanBaseGeo = makeLatheProfile([[0, 0], [0.095, 0], [0.088, 0.038], [0.068, 0.062], [0, 0.062]], 12);
        const lanGlassGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.078, 0.16], [0, 0.16]], 8);
        const lanCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.044, 0));
        const lanRoofGeo = makeLatheProfile([[0, 0], [0.105, 0], [0.072, 0.055], [0.022, 0.11], [0, 0.125]], 8);
        const lanRingGeo = new THREE.TorusGeometry(0.024, 0.006, 6, 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * L.pierX;
            const ly = L.pierTopY - 0.008;

            const lBase = makeMesh(`lantern_base_${tag}`, lanBaseGeo, matIron);
            lBase.position.set(lx, ly, 0);

            const lGlass = makeMesh(`lantern_glass_${tag}`, lanGlassGeo, matGlass, false);
            lGlass.position.set(lx, ly + 0.058, 0);

            const lCore = markNamedPart(makeMesh(`lantern_core_${tag}`, lanCoreGeo, matGlow, false));
            lCore.position.set(lx, ly + 0.138, 0);

            const lRoof = makeMesh(`lantern_roof_${tag}`, lanRoofGeo, matIron);
            lRoof.position.set(lx, ly + 0.214, 0);

            const lRing = makeMesh(`lantern_finial_${tag}`, lanRingGeo, matBrass);
            lRing.position.set(lx, ly + 0.352, 0);

            animGroup.add(lBase, lGlass, lCore, lRoof, lRing);
        }
        lanBaseGeo.dispose();
        lanGlassGeo.dispose();
        lanCoreGeo.dispose();
        lanRoofGeo.dispose();
        lanRingGeo.dispose();
    }

    // Optional floral clusters & trailing vines on front and back faces
    if (hasFloralClusters) {
        const flowerSpots = [
            [-0.42, L.hedgeBaseY + L.hedgeCoreH * 0.46, L.hedgeD * 0.50 + 0.045],
            [-0.14, L.hedgeBaseY + L.hedgeCoreH * 0.78, L.hedgeD * 0.50 + 0.045],
            [0.18, L.hedgeBaseY + L.hedgeCoreH * 0.56, L.hedgeD * 0.50 + 0.045],
            [0.44, L.hedgeBaseY + L.hedgeCoreH * 0.24, L.hedgeD * 0.50 + 0.045],
            [-0.40, L.hedgeBaseY + L.hedgeCoreH * 0.28, -(L.hedgeD * 0.50 + 0.045)],
            [-0.08, L.hedgeBaseY + L.hedgeCoreH * 0.68, -(L.hedgeD * 0.50 + 0.045)],
            [0.24, L.hedgeBaseY + L.hedgeCoreH * 0.38, -(L.hedgeD * 0.50 + 0.045)],
            [0.44, L.hedgeBaseY + L.hedgeCoreH * 0.74, -(L.hedgeD * 0.50 + 0.045)]
        ];
        const bloomGeo = makeSmoothBlob(0.052, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.6, scaleZ: 0.68, seed: 521 });
        for (let i = 0; i < flowerSpots.length; i++) {
            const [fx, fy, fz] = flowerSpots[i];
            const bloom = makeMesh(`hedge_blossom_${i + 1}`, bloomGeo, matBlossom);
            bloom.position.set(fx, fy, fz);
            bloom.rotation.set(0, (rand() - 0.5) * 0.35, (rand() - 0.5) * 0.45);
            animGroup.add(bloom);
        }
        bloomGeo.dispose();

        const vineConfigs = [
            [[-0.32, L.wallH - 0.14, L.hedgeD * 0.50 + 0.02], [-0.26, L.hedgeBaseY + L.hedgeCoreH * 0.55, L.hedgeD * 0.50 + 0.045], [-0.34, L.hedgeBaseY + 0.14, L.hedgeD * 0.50 + 0.03]],
            [[0.30, L.wallH - 0.18, L.hedgeD * 0.50 + 0.02], [0.36, L.hedgeBaseY + L.hedgeCoreH * 0.50, L.hedgeD * 0.50 + 0.045], [0.28, L.hedgeBaseY + 0.18, L.hedgeD * 0.50 + 0.03]],
            [[-0.28, L.wallH - 0.16, -(L.hedgeD * 0.50 + 0.02)], [-0.22, L.hedgeBaseY + L.hedgeCoreH * 0.52, -(L.hedgeD * 0.50 + 0.045)], [-0.30, L.hedgeBaseY + 0.16, -(L.hedgeD * 0.50 + 0.03)]],
            [[0.32, L.wallH - 0.14, -(L.hedgeD * 0.50 + 0.02)], [0.38, L.hedgeBaseY + L.hedgeCoreH * 0.48, -(L.hedgeD * 0.50 + 0.045)], [0.30, L.hedgeBaseY + 0.14, -(L.hedgeD * 0.50 + 0.03)]]
        ];
        for (let i = 0; i < vineConfigs.length; i++) {
            const vineGeo = makeTaperedTube(vineConfigs[i], [0.024, 0.020, 0.012], 8, 6, { profile: 'ribbon', aspect: 1.4 });
            const vine = makeMesh(`hedge_vine_${i + 1}`, vineGeo, matFoliageHi);
            animGroup.add(vine);
            vineGeo.dispose();
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_arena_hedge_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
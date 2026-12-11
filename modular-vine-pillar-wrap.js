// Asset: modular_vine_pillar_wrap | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m grid-locked stone ruin pillar wrapped in helical woody vines, leaf clusters, moss, and optional iron lantern.
// Aligns seamlessly at x = ±1.000m with shared aoYRange and static_diorama snap sockets.

export const meta = {
    id: 'modular_vine_pillar_wrap',
    name: 'Modular Vine Pillar Wrap',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'overgrown_column'],
    sceneTags: ['dungeon', 'pillar', 'vine', 'modular', 'ruin', 'overgrown', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_ruin', options: ['mossy_ruin', 'ancient_temple', 'twilight_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        vineDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        hasIronCollarAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Lush Mossy Pillar',
            values: { colorway: 'mossy_ruin', accentColor: '', wallHeight: 3.0, vineDensity: 'lush', hasIronCollarAndLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Temple Pillar',
            values: { colorway: 'ancient_temple', accentColor: '', wallHeight: 2.6, vineDensity: 'sparse', hasIronCollarAndLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Overgrown Colonnade',
            values: { colorway: 'mossy_ruin', accentColor: '#76FF03', wallHeight: 3.4, vineDensity: 'overgrown', hasIronCollarAndLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Twilight Spore Bloom',
            values: { colorway: 'twilight_crypt', accentColor: '#00E5FF', wallHeight: 3.0, vineDensity: 'overgrown', hasIronCollarAndLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sunlit Sandstone Column',
            values: { colorway: 'ancient_temple', accentColor: '#FF9E2C', wallHeight: 3.2, vineDensity: 'lush', hasIronCollarAndLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'stylized_treasure_chest', 'modular_mossy_floor_tile', 'dungeon_stone_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_ruin', 'ancient_temple', 'twilight_crypt'], 'mossy_ruin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const vineDensity = pick(options.vineDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const hasIronCollarAndLantern = options.hasIronCollarAndLantern !== undefined ? Boolean(options.hasIronCollarAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, vineDensity, hasIronCollarAndLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_ruin: {
            stone: '#6B746E', trim: '#4E5751', bark: '#5C4028', leaf: '#3F8E47',
            moss: '#56A846', iron: '#343B44', glow: '#76FF03', decalFg: '#96B29C'
        },
        ancient_temple: {
            stone: '#BFA782', trim: '#8F7856', bark: '#684527', leaf: '#4D9445',
            moss: '#6BA64B', iron: '#3C3A36', glow: '#FF9E2C', decalFg: '#E2CEAE'
        },
        twilight_crypt: {
            stone: '#5B6273', trim: '#3F4554', bark: '#46332D', leaf: '#2E6F5E',
            moss: '#3B8C73', iron: '#2A303B', glow: '#00E5FF', decalFg: '#8EA2BF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_ruin;
    const glowHex = resolveHex(accentColor, pal.glow);

    const architraveH = 0.24;
    const plinthH = 0.36;
    const plinthStepH = 0.14;
    const capH = 0.24;
    const shaftBotY = plinthH + plinthStepH - 0.02;
    const shaftTopY = wallHeight - architraveH - capH + 0.02;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        curbH: 0.26,
        architraveH,
        plinthW: 0.84,
        plinthH,
        plinthStepW: 0.70,
        plinthStepH,
        capW: 0.82,
        capH,
        rPillar: 0.29,
        shaftBotY,
        shaftTopY,
        shaftH: shaftTopY - shaftBotY,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_vp_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_vp_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matBark = makeMat('mat_vp_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'bark', aoYRange: [0, L.wallH]
    });
    const matLeaf = makeMat('mat_vp_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.54, metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matMoss = makeMat('mat_vp_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.78, metalness: 0.01,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_vp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_vp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlinthDecal = makeCanvasDecal('mat_vp_plinth_rune', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.trim,
            primaryColor: pal.decalFg,
            accentColor: glowHex,
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.04, transparent: true, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_ruin;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vp_stone) matByName.mat_vp_stone.color.set(p.stone);
        if (matByName.mat_vp_trim) matByName.mat_vp_trim.color.set(p.trim);
        if (matByName.mat_vp_bark) matByName.mat_vp_bark.color.set(p.bark);
        if (matByName.mat_vp_leaf) matByName.mat_vp_leaf.color.set(p.leaf);
        if (matByName.mat_vp_moss) matByName.mat_vp_moss.color.set(p.moss);
        if (matByName.mat_vp_iron) matByName.mat_vp_iron.color.set(p.iron);
        if (matByName.mat_vp_glow) {
            matByName.mat_vp_glow.color.set(g);
            setDayEmissive(matByName.mat_vp_glow, g, 0.32);
            setNightEmissive(matByName.mat_vp_glow, g, 1.55);
        }
    });

    // 1. 2.000m Flush-Mating Base Curb Wings & Top Architrave (x in [-1.000, +1.000])
    const curbWingW = (L.wallW - L.plinthW) * 0.5;
    const curbGeo = makeRoundedBox(curbWingW, L.curbH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.44, L.wallD + 0.05, 0.014, 1, L.smoothness));
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.09, 0.14], [0.09, 0.14], [0.09, -0.02], [-0.04, -0.14], [-0.09, -0.14]],
        L.wallD + 0.04, 0.010, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }
    ));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbWing = markNamedPart(makeMesh(`base_curb_${tag}`, curbGeo, matTrim));
        curbWing.position.set(sgn * (L.plinthW * 0.5 + curbWingW * 0.5), L.curbH * 0.5, 0);
        animGroup.add(curbWing);

        const buttress = makeMesh(`side_buttress_${tag}`, buttressGeo, matStone);
        buttress.position.set(sgn * 0.88, L.curbH + 0.18, 0);
        animGroup.add(buttress);

        const corbel = makeMesh(`lintel_corbel_${tag}`, corbelGeo, matTrim);
        corbel.position.set(sgn * 0.86, L.wallH - L.architraveH - 0.12, 0);
        corbel.rotation.y = sgn > 0 ? Math.PI : 0;
        animGroup.add(corbel);
    }
    curbGeo.dispose();
    buttressGeo.dispose();
    corbelGeo.dispose();

    const architrave = markNamedPart(makeMesh(
        'top_architrave',
        makeRoundedBox(L.wallW, L.architraveH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    architrave.position.set(0, L.wallH - L.architraveH * 0.5, 0);
    animGroup.add(architrave);

    const architraveCrown = makeMesh(
        'top_architrave_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.02, 0.06, L.wallD + 0.11, 0.010, 1, L.smoothness)),
        matStone
    );
    architraveCrown.position.set(0, L.wallH - 0.045, 0);
    animGroup.add(architraveCrown);

    // 2. Central Hero Stone Pillar (Plinth + Stepped Collar + Stacked Carved Drums + Capital)
    const plinthMesh = markNamedPart(makeMesh(
        'pillar_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.020, 2, L.smoothness)),
        matTrim
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    mountSurfaceDecal('plinth_front_rune', plinthMesh, matPlinthDecal, [0.34, 0.24], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('plinth_back_rune', plinthMesh, matPlinthDecal, [0.34, 0.24], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const plinthStep = makeMesh(
        'pillar_plinth_step',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthStepW, L.plinthStepH, L.plinthStepW, 0.018, 2, L.smoothness)),
        matStone
    );
    plinthStep.position.set(0, L.plinthH + L.plinthStepH * 0.5 - 0.01, 0);
    animGroup.add(plinthStep);

    const drumCount = 4;
    const drumH = L.shaftH / drumCount;
    const drumSegs = lodSeg(12, 8);
    for (let i = 0; i < drumCount; i++) {
        const y0 = L.shaftBotY + i * drumH;
        const rBot = L.rPillar * (1.03 - i * 0.012);
        const rTop = L.rPillar * (1.01 - i * 0.012);
        const drumProfile = [
            [0, 0],
            [rBot * 0.94, 0],
            [rBot, 0.02],
            [rBot * 0.985, drumH * 0.5],
            [rTop, drumH - 0.02],
            [rTop * 0.94, drumH],
            [0, drumH]
        ];
        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, drumSegs, null, 38));
        const drum = markNamedPart(makeMesh(`pillar_drum_${i + 1}`, drumGeo, i % 2 === 0 ? matStone : matTrim));
        drum.position.set(0, y0, 0);
        drum.rotation.y = (i * Math.PI) / 12 + (rand() - 0.5) * 0.05;
        animGroup.add(drum);
    }

    // Subtle ashlar stone relief blocks embedded around shaft for 360° silhouette break
    const reliefGeo = makeRoundedBox(0.14, 0.10, 0.045, 0.008, 1, 2.4);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.35;
        const ry = L.shaftBotY + L.shaftH * (0.16 + (i / 6) * 0.72);
        const block = makeMesh(`pillar_relief_stone_${i + 1}`, reliefGeo, matTrim);
        block.position.set(Math.sin(ang) * (L.rPillar - 0.006), ry, Math.cos(ang) * (L.rPillar - 0.006));
        block.rotation.set((rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.06);
        animGroup.add(block);
    }
    reliefGeo.dispose();

    // Pillar capital (echinus + abacus)
    const capProfile = [
        [0, 0],
        [L.rPillar * 0.94, 0],
        [L.rPillar * 1.05, 0.04],
        [L.rPillar * 1.24, 0.13],
        [L.rPillar * 1.32, 0.16],
        [0, 0.16]
    ];
    const capEchinus = makeMesh('pillar_capital_echinus', bakeConvexEdgeHighlight(makeLatheProfile(capProfile, drumSegs, null, 35)), matTrim);
    capEchinus.position.set(0, L.shaftTopY - 0.02, 0);
    animGroup.add(capEchinus);

    const capAbacus = markNamedPart(makeMesh(
        'pillar_capital_abacus',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capW, 0.12, L.capW, 0.016, 2, L.smoothness)),
        matStone
    ));
    capAbacus.position.set(0, L.wallH - L.architraveH - 0.06, 0);
    animGroup.add(capAbacus);

    // 3. Helical Woody Vine Wraps (Primary + Secondary + Root Tendrils + Architrave Runner)
    const vineTurnsMain = vineDensity === 'sparse' ? 1.75 : (vineDensity === 'overgrown' ? 2.85 : 2.30);
    const rVineMain = vineDensity === 'overgrown' ? 0.056 : 0.048;
    const vineSamples = lodSeg(42, 24);

    const primaryVineGeo = wrapRibbonOnSurface(
        (y, t) => L.rPillar + 0.012 + 0.008 * Math.sin(t * Math.PI * 5),
        L.shaftBotY - 0.10,
        L.shaftTopY + 0.06,
        { turns: vineTurnsMain, samples: vineSamples, thickness: rVineMain, width: rVineMain * 1.25, embed: 0.012, startDeg: 20, profile: 'round' }
    );
    const primaryVine = markNamedPart(makeMesh('vine_primary_coil', primaryVineGeo, matBark));
    animGroup.add(primaryVine);

    if (vineDensity !== 'sparse') {
        const secTurns = vineDensity === 'overgrown' ? -2.25 : -1.65;
        const secVineGeo = wrapRibbonOnSurface(
            (y, t) => L.rPillar + 0.010 + 0.006 * Math.cos(t * Math.PI * 4),
            L.shaftBotY - 0.04,
            L.shaftTopY + 0.02,
            { turns: secTurns, samples: lodSeg(34, 20), thickness: 0.036, width: 0.044, embed: 0.010, startDeg: 205, profile: 'round' }
        );
        const secVine = markNamedPart(makeMesh('vine_secondary_coil', secVineGeo, matBark));
        animGroup.add(secVine);
    }

    // Root tendrils gripping the plinth
    const rootAngles = vineDensity === 'sparse' ? [0.55, 3.65] : [0.45, 2.55, 4.55];
    for (let i = 0; i < rootAngles.length; i++) {
        const a = rootAngles[i];
        const sA = Math.sin(a);
        const cA = Math.cos(a);
        const pts = [
            [sA * (L.rPillar - 0.01), L.shaftBotY + 0.12, cA * (L.rPillar - 0.01)],
            [sA * (L.rPillar + 0.06), L.plinthH + 0.06, cA * (L.rPillar + 0.06)],
            [sA * (L.plinthW * 0.48), L.plinthH - 0.04, cA * (L.plinthW * 0.48)],
            [sA * (L.plinthW * 0.50), 0.10, cA * (L.plinthW * 0.50)]
        ];
        const rootGeo = makeTaperedTube(pts, [0.036, 0.032, 0.026, 0.014], lodSeg(14, 8), lodSeg(7, 5), { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(`vine_root_tendril_${i + 1}`, rootGeo, matBark));
    }

    // Architrave runner vine for lush/overgrown states (strictly inside |x| <= 0.86m)
    if (vineDensity !== 'sparse') {
        const runnerPts = [
            [0.24, L.shaftTopY + 0.02, 0.24],
            [0.44, L.wallH - L.architraveH + 0.04, 0.21],
            [0.68, L.wallH - L.architraveH + 0.08, 0.20],
            [0.84, L.wallH - L.architraveH - 0.06, 0.19]
        ];
        const runnerGeo = makeTaperedTube(runnerPts, [0.032, 0.028, 0.022, 0.012], lodSeg(12, 8), lodSeg(6, 5), { profile: 'round', capEnds: true });
        animGroup.add(makeMesh('vine_lintel_runner_l', runnerGeo, matBark));

        if (vineDensity === 'overgrown') {
            const runnerPtsR = [
                [-0.22, L.shaftTopY + 0.02, -0.22],
                [-0.46, L.wallH - L.architraveH + 0.05, -0.20],
                [-0.70, L.wallH - L.architraveH + 0.06, -0.19],
                [-0.84, L.wallH - L.architraveH - 0.14, -0.18]
            ];
            const runnerGeoR = makeTaperedTube(runnerPtsR, [0.030, 0.025, 0.020, 0.011], lodSeg(12, 8), lodSeg(6, 5), { profile: 'round', capEnds: true });
            animGroup.add(makeMesh('vine_lintel_runner_r', runnerGeoR, matBark));
        }
    }

    // 4. Sculpted Botanical Leaf Clusters & Glowing Spore Blossoms along the Vine
    const leafShape = [
        [0, 0], [0.052, 0.038], [0.068, 0.098], [0.036, 0.155], [0, 0.185],
        [-0.036, 0.155], [-0.068, 0.098], [-0.052, 0.038]
    ];
    const leafGeo = makeBeveledExtrude(leafShape, 0.014, 0.005, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 });
    const leafCount = vineDensity === 'sparse' ? 10 : (vineDensity === 'overgrown' ? 22 : 16);
    const blossomGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));

    for (let i = 0; i < leafCount; i++) {
        const t = (i + 0.5) / leafCount;
        const y = L.shaftBotY + t * L.shaftH;
        const angRad = (20 * Math.PI) / 180 + t * vineTurnsMain * Math.PI * 2;
        const rLeaf = L.rPillar + 0.024;
        const lx = Math.cos(angRad) * rLeaf;
        const lz = Math.sin(angRad) * rLeaf;
        const leaf = makeMesh(`vine_leaf_${i + 1}`, leafGeo, matLeaf);
        leaf.position.set(lx, y, lz);
        const yaw = Math.atan2(lx, lz);
        const pitch = 0.55 + (rand() - 0.5) * 0.35;
        const roll = (i % 2 === 0 ? 1 : -1) * (0.45 + rand() * 0.35);
        leaf.rotation.set(pitch, yaw, roll);
        const ls = 0.85 + rand() * 0.38;
        leaf.scale.set(ls, ls, ls);
        animGroup.add(leaf);

        if (i % (vineDensity === 'overgrown' ? 3 : 4) === 1) {
            const bud = makeMesh(`vine_blossom_bud_${i + 1}`, blossomGeo, matGlow, false);
            const rBud = L.rPillar + 0.048;
            bud.position.set(Math.cos(angRad + 0.12) * rBud, y + 0.03, Math.sin(angRad + 0.12) * rBud);
            bud.rotation.set(0.35, yaw, 0.25);
            animGroup.add(bud);
        }
    }
    leafGeo.dispose();
    blossomGeo.dispose();

    // Moss cushions tucked on plinth & capital corners
    const mossSpots = vineDensity === 'sparse'
        ? [[0.30, L.plinthH + 0.02, 0.28, 0.14], [-0.28, L.wallH - L.architraveH - 0.01, -0.26, 0.13]]
        : [
            [0.31, L.plinthH + 0.02, 0.28, 0.15],
            [-0.30, L.plinthH + 0.02, -0.27, 0.14],
            [0.29, L.wallH - L.architraveH - 0.01, -0.26, 0.14],
            [-0.28, L.wallH - L.architraveH - 0.01, 0.28, 0.15]
        ];
    for (let i = 0; i < mossSpots.length; i++) {
        const [mx, my, mz, mr] = mossSpots[i];
        const mossGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 7, amp: 0.16, freq: 2.2, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.1, seed: i + 7 });
        const moss = makeMesh(`pillar_moss_cushion_${i + 1}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        animGroup.add(moss);
    }

    // 5. Optional Wrought-Iron Binding Collars & Asymmetric Hanging Lantern
    if (hasIronCollarAndLantern) {
        const rCollar = L.rPillar + 0.018;
        const collarGeo = new THREE.TorusGeometry(rCollar, 0.022, 6, lodSeg(18, 12));
        const rivetGeo = new THREE.SphereGeometry(0.018, 6, 5);
        for (const [ci, frac] of [[1, 0.28], [2, 0.72]]) {
            const cy = L.shaftBotY + L.shaftH * frac;
            const collar = markNamedPart(makeMesh(`iron_binding_collar_${ci}`, collarGeo, matIron));
            collar.position.set(0, cy, 0);
            collar.rotation.x = Math.PI * 0.5;
            animGroup.add(collar);

            for (let ri = 0; ri < 4; ri++) {
                const ra = (ri * Math.PI) * 0.5 + Math.PI * 0.25;
                const rivet = makeMesh(`iron_collar_rivet_${ci}_${ri + 1}`, rivetGeo, matIron);
                rivet.position.set(Math.cos(ra) * (rCollar + 0.016), cy, Math.sin(ra) * (rCollar + 0.016));
                animGroup.add(rivet);
            }
        }
        collarGeo.dispose();
        rivetGeo.dispose();

        // Asymmetric iron wall bracket + hanging botanical lantern on front-right (-X, +Z)
        const bracketY = L.shaftBotY + L.shaftH * 0.68;
        const bracketPlate = markNamedPart(makeMesh('lantern_bracket_plate', makeRoundedBox(0.08, 0.22, 0.06, 0.010, 1, 2.5), matIron));
        bracketPlate.position.set(-L.rPillar * 0.72, bracketY, L.rPillar * 0.72);
        bracketPlate.rotation.y = -Math.PI * 0.25;
        animGroup.add(bracketPlate);

        const armPts = [
            [-L.rPillar * 0.70, bracketY + 0.04, L.rPillar * 0.70],
            [-L.rPillar * 0.70 - 0.12, bracketY + 0.08, L.rPillar * 0.70 + 0.12],
            [-L.rPillar * 0.70 - 0.20, bracketY + 0.03, L.rPillar * 0.70 + 0.20]
        ];
        const armMesh = makeMesh('lantern_bracket_arm', makeTaperedTube(armPts, [0.020, 0.016, 0.014], 8, 6, { capEnds: true }), matIron);
        animGroup.add(armMesh);

        const lx = -L.rPillar * 0.70 - 0.20;
        const lz = L.rPillar * 0.70 + 0.20;
        const lanternTopY = bracketY - 0.04;

        const chainLink = makeMesh('lantern_chain', makeRoundedBox(0.024, 0.09, 0.024, 0.006, 1, 2.4), matIron);
        chainLink.position.set(lx, lanternTopY + 0.04, lz);
        animGroup.add(chainLink);

        const capGeo = makeLatheProfile([[0, 0], [0.095, 0], [0.075, 0.04], [0.022, 0.075], [0, 0.075]], 6, null, 35);
        const lanternCap = markNamedPart(makeMesh('lantern_hood', capGeo, matIron));
        lanternCap.position.set(lx, lanternTopY - 0.06, lz);
        animGroup.add(lanternCap);

        const lanternBase = makeMesh('lantern_base', makeRoundedBox(0.14, 0.038, 0.14, 0.008, 1, 2.5), matIron);
        lanternBase.position.set(lx, lanternTopY - 0.24, lz);
        animGroup.add(lanternBase);

        const coreCrystal = markNamedPart(makeMesh('lantern_glow_core', makeFaceted(new THREE.OctahedronGeometry(0.062, 0)), matGlow, false));
        coreCrystal.position.set(lx, lanternTopY - 0.14, lz);
        coreCrystal.scale.set(0.88, 1.35, 0.88);
        animGroup.add(coreCrystal);
    }

    // 6. Standard Modular Sockets & Analytical Architecture Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_pillar_shaft',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.wallH * 0.5, L.plinthW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_base_curb',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.curbH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.curbH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_top_architrave',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH - L.architraveH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.architraveH * 0.5, (L.wallD + 0.06) * 0.5],
        layer: 'architecture'
    });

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
// Asset: fantasy_elven_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted elven silverwood dining/sanctuary chair with cabriole legs, velvet cushions, botanical tracery, and moonstone crown.
export const meta = {
    id: 'fantasy_elven_chair',
    name: 'Fantasy Elven Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'fantasy_interior', 'elven_decor'],
    sceneTags: ['chair', 'elven', 'fantasy', 'furniture', 'seating', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silverwood_emerald', options: ['silverwood_emerald', 'autumn_gold', 'moonlit_sapphire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.54, min: 0.48, max: 0.64, step: 0.04 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasLeafCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Silverwood Royal Chair', values: { colorway: 'silverwood_emerald', accentColor: '', seatWidth: 0.54, hasArmrests: true, hasLeafCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Woodland Chair', values: { colorway: 'autumn_gold', accentColor: '', seatWidth: 0.48, hasArmrests: false, hasLeafCrown: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Elven Throne-Chair', values: { colorway: 'moonlit_sapphire', accentColor: '', seatWidth: 0.64, hasArmrests: true, hasLeafCrown: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Moonlit Sanctuary Seat', values: { colorway: 'moonlit_sapphire', accentColor: '#00E5FF', seatWidth: 0.56, hasArmrests: true, hasLeafCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armless Banquet Chair', values: { colorway: 'autumn_gold', accentColor: '#FF9E2C', seatWidth: 0.52, hasArmrests: false, hasLeafCrown: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['fantasy_elven_dining_table', 'fantasy_elven_bookshelf', 'fantasy_elven_candelabra', 'fantasy_elven_tea_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silverwood_emerald', 'autumn_gold', 'moonlit_sapphire'], 'silverwood_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.48, 0.64, 0.54);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasLeafCrown = options.hasLeafCrown !== undefined ? Boolean(options.hasLeafCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasArmrests, hasLeafCrown, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        silverwood_emerald: { wood: '#C8BDA8', woodDark: '#8F826C', velvet: '#2E6F52', filigree: '#D4A24C', glow: '#5CFFD2', decalBg: '#244A39' },
        autumn_gold: { wood: '#9C6B3F', woodDark: '#6A4424', velvet: '#9E3342', filigree: '#DFA94B', glow: '#FF9E2C', decalBg: '#5C222B' },
        moonlit_sapphire: { wood: '#B7C0CC', woodDark: '#6F7A8C', velvet: '#2C4D87', filigree: '#CFD9E6', glow: '#00E5FF', decalBg: '#1D335B' }
    };
    const pal = PALETTES[colorway] || PALETTES.silverwood_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.50 * S,
        seatTopY: 0.45 * S,
        cushionH: 0.068 * S,
        apronH: 0.064 * S,
        apronY: (0.45 - 0.068 - 0.022) * S,
        stretcherY: 0.155 * S,
        backTopY: (hasLeafCrown ? 1.18 : 1.05) * S,
        backTiltZ: -0.11 * S,
        backPadH: 0.34 * S,
        backPadCenterY: 0.72 * S,
        armY: 0.65 * S,
        rLegBase: 0.017 * S,
        rLegTop: 0.024 * S,
        rMedallion: 0.048 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_elven_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_elven_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_elven_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matFiligree = makeMat('mat_elven_filigree', 'metal_hardware', {
        color: pal.filigree, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matGem = makeMat('mat_elven_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalCrest = makeCanvasDecal('mat_elven_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.decalBg,
            primaryColor: pal.filigree,
            accentColor: glowHex,
            transparentBg: false
        });
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silverwood_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_wood) matByName.mat_elven_wood.color.set(p.wood);
        if (matByName.mat_elven_wood_dark) matByName.mat_elven_wood_dark.color.set(p.woodDark);
        if (matByName.mat_elven_velvet) matByName.mat_elven_velvet.color.set(p.velvet);
        if (matByName.mat_elven_filigree) matByName.mat_elven_filigree.color.set(p.filigree);
        if (matByName.mat_elven_gem) {
            matByName.mat_elven_gem.color.set(g);
            setDayEmissive(matByName.mat_elven_gem, g, 0.25);
            setNightEmissive(matByName.mat_elven_gem, g, 1.55);
        }
    });

    const seatGroup = makeGroup('chair_seat_assembly');
    const backGroup = makeGroup('chair_back_assembly');
    animGroup.add(seatGroup, backGroup);

    const halfW = L.seatW * 0.5;
    const halfD = L.seatD * 0.5;
    const legInsetX = halfW - 0.048 * S;
    const legInsetZ = halfD - 0.048 * S;

    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBase * 1.12, 0],
        [L.rLegBase * 1.24, 0.018 * S],
        [L.rLegBase * 1.16, 0.052 * S],
        [L.rLegBase * 1.28, 0.064 * S],
        [0, 0.064 * S]
    ], lodSeg(12, 8));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const footX = sx * (legInsetX + 0.022 * S);
            const footZ = sz * (legInsetZ + (sz > 0 ? 0.024 * S : 0.036 * S));
            const topX = sx * legInsetX;
            const topZ = sz * legInsetZ;
            const legPts = [
                [footX, 0.0, footZ],
                [footX - sx * 0.008 * S, L.stretcherY * 0.72, footZ - sz * 0.008 * S],
                [topX + sx * 0.012 * S, L.apronY * 0.68, topZ + sz * 0.010 * S],
                [topX, L.apronY + 0.016 * S, topZ]
            ];
            const legGeo = makeTaperedTube(legPts, [L.rLegBase, L.rLegBase * 1.05, L.rLegTop * 0.96, L.rLegTop], lodSeg(12, 8), lodSeg(10, 6));
            const legMesh = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            seatGroup.add(legMesh);

            const ferrule = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matFiligree);
            ferrule.position.set(footX, 0, footZ);
            seatGroup.add(ferrule);
        }

        const sTag = sx > 0 ? 'l' : 'r';
        const sxFoot = sx * (legInsetX + 0.016 * S);
        const sideStretcherPts = [
            [sxFoot, L.stretcherY, legInsetZ + 0.014 * S],
            [sx * (legInsetX - 0.006 * S), L.stretcherY + 0.024 * S, 0],
            [sxFoot, L.stretcherY, -(legInsetZ + 0.024 * S)]
        ];
        const sideStretcherGeo = makeTaperedTube(sideStretcherPts, [0.013 * S, 0.015 * S, 0.013 * S], lodSeg(10, 6), lodSeg(8, 6));
        seatGroup.add(makeMesh(`chair_stretcher_${sTag}`, sideStretcherGeo, matWoodDark));
    }
    ferruleGeo.dispose();

    const centerStretcherPts = [
        [-(legInsetX - 0.004 * S), L.stretcherY + 0.024 * S, 0],
        [-legInsetX * 0.42, L.stretcherY + 0.052 * S, 0.010 * S],
        [0, L.stretcherY + 0.062 * S, 0.014 * S],
        [legInsetX * 0.42, L.stretcherY + 0.052 * S, 0.010 * S],
        [legInsetX - 0.004 * S, L.stretcherY + 0.024 * S, 0]
    ];
    seatGroup.add(markNamedPart(makeMesh('chair_center_stretcher', makeTaperedTube(centerStretcherPts, [0.013 * S, 0.015 * S, 0.018 * S, 0.015 * S, 0.013 * S], lodSeg(12, 8), lodSeg(8, 6)), matWoodDark)));

    const bossGeo = makeLatheProfile([
        [0, -0.026 * S],
        [0.014 * S, -0.018 * S],
        [0.024 * S, 0],
        [0.016 * S, 0.020 * S],
        [0, 0.030 * S]
    ], lodSeg(10, 6));
    const centerBoss = makeMesh('chair_stretcher_boss', bossGeo, matFiligree);
    centerBoss.position.set(0, L.stretcherY + 0.062 * S, 0.014 * S);
    seatGroup.add(centerBoss);
    bossGeo.dispose();

    const seatFrame = markNamedPart(makeMesh('chair_seat_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.apronH, L.seatD, 0.022 * S, 2, L.smoothness)), matWood));
    seatFrame.position.set(0, L.apronY, 0);
    seatGroup.add(seatFrame);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const archPts = [
            [-(halfW - 0.045 * S), L.apronY - L.apronH * 0.42, sz * (halfD - 0.006 * S)],
            [-halfW * 0.42, L.apronY - L.apronH * 0.14, sz * (halfD + 0.006 * S)],
            [0, L.apronY - L.apronH * 0.56, sz * (halfD + 0.008 * S)],
            [halfW * 0.42, L.apronY - L.apronH * 0.14, sz * (halfD + 0.006 * S)],
            [halfW - 0.045 * S, L.apronY - L.apronH * 0.42, sz * (halfD - 0.006 * S)]
        ];
        seatGroup.add(makeMesh(`chair_apron_filigree_${tag}`, makeTaperedTube(archPts, [0.008 * S, 0.010 * S, 0.012 * S, 0.010 * S, 0.008 * S], lodSeg(12, 8), lodSeg(6, 5)), matFiligree));
    }

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.010 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const br = makeMesh(`chair_corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matFiligree);
            br.position.set(sx * (halfW - 0.018 * S), L.apronY, sz * (halfD - 0.018 * S));
            seatGroup.add(br);
        }
    }
    bracketGeo.dispose();

    const cushionW = L.seatW - 0.056 * S;
    const cushionD = L.seatD - 0.060 * S;
    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(cushionW, L.cushionH, cushionD, 0.030 * S, 3, 2.2), matVelvet));
    seatCushion.position.set(0, L.seatTopY - L.cushionH * 0.5, 0.004 * S);
    seatGroup.add(seatCushion);

    const pipeY = L.seatTopY - L.cushionH * 0.68;
    const pw = cushionW * 0.5 + 0.002 * S;
    const pd = cushionD * 0.5 + 0.002 * S;
    const pipingPts = [
        [-pw * 0.85, pipeY, pd],
        [pw * 0.85, pipeY, pd],
        [pw, pipeY, pd * 0.78],
        [pw, pipeY, -pd * 0.78],
        [pw * 0.85, pipeY, -pd],
        [-pw * 0.85, pipeY, -pd],
        [-pw, pipeY, -pd * 0.78],
        [-pw, pipeY, pd * 0.78]
    ];
    seatGroup.add(makeMesh('chair_seat_piping', makeTaperedTube(pipingPts, 0.0085 * S, lodSeg(24, 16), lodSeg(6, 5), { closed: true }), matFiligree));

    const buttonGeo = makeLatheProfile([
        [0, 0],
        [0.013 * S, 0],
        [0.014 * S, 0.005 * S],
        [0.009 * S, 0.009 * S],
        [0, 0.010 * S]
    ], lodSeg(8, 6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const btn = makeMesh(`chair_cushion_tuft_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttonGeo, matFiligree);
            btn.position.set(sx * cushionW * 0.24, L.seatTopY - 0.003 * S, sz * cushionD * 0.22 + 0.004 * S);
            seatGroup.add(btn);
        }
    }
    buttonGeo.dispose();

    const backBaseZ = -legInsetZ;
    const stileW = legInsetX;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stilePts = [
            [sx * stileW, L.apronY - 0.005 * S, backBaseZ],
            [sx * (stileW + 0.018 * S), L.seatTopY + 0.16 * S, backBaseZ + L.backTiltZ * 0.34],
            [sx * (stileW - 0.012 * S), L.seatTopY + 0.39 * S, backBaseZ + L.backTiltZ * 0.72],
            [sx * (stileW * 0.56), L.backTopY - 0.08 * S, backBaseZ + L.backTiltZ * 0.94],
            [0, L.backTopY, backBaseZ + L.backTiltZ]
        ];
        const stileGeo = makeTaperedTube(stilePts, [0.024 * S, 0.022 * S, 0.020 * S, 0.018 * S, 0.016 * S], lodSeg(16, 10), lodSeg(10, 6));
        backGroup.add(markNamedPart(makeMesh(`chair_back_stile_${tag}`, stileGeo, matWood)));
    }

    const railLowZ = backBaseZ + L.backTiltZ * 0.28;
    const railLowPts = [
        [-stileW, L.seatTopY + 0.11 * S, railLowZ],
        [-stileW * 0.45, L.seatTopY + 0.125 * S, railLowZ - 0.012 * S],
        [0, L.seatTopY + 0.132 * S, railLowZ - 0.016 * S],
        [stileW * 0.45, L.seatTopY + 0.125 * S, railLowZ - 0.012 * S],
        [stileW, L.seatTopY + 0.11 * S, railLowZ]
    ];
    backGroup.add(makeMesh('chair_back_rail_low', makeTaperedTube(railLowPts, [0.015 * S, 0.016 * S, 0.018 * S, 0.016 * S, 0.015 * S], lodSeg(12, 8), lodSeg(8, 6)), matWoodDark));

    const railHighY = L.backPadCenterY + L.backPadH * 0.52;
    const railHighZ = backBaseZ + L.backTiltZ * 0.78;
    const railHighPts = [
        [-(stileW - 0.014 * S), railHighY - 0.012 * S, railHighZ],
        [-stileW * 0.45, railHighY + 0.014 * S, railHighZ - 0.012 * S],
        [0, railHighY + 0.024 * S, railHighZ - 0.016 * S],
        [stileW * 0.45, railHighY + 0.014 * S, railHighZ - 0.012 * S],
        [stileW - 0.014 * S, railHighY - 0.012 * S, railHighZ]
    ];
    backGroup.add(makeMesh('chair_back_rail_high', makeTaperedTube(railHighPts, [0.014 * S, 0.016 * S, 0.019 * S, 0.016 * S, 0.014 * S], lodSeg(12, 8), lodSeg(8, 6)), matWood));

    const padZ = backBaseZ + L.backTiltZ * 0.56;
    const padPitch = -0.14;
    const backCushionGeo = makeCurvedPatch(L.seatW * 0.60, L.backPadH, 0.042 * S, 0.42, 0.08, { segX: lodSeg(10, 6), segY: lodSeg(8, 5), oval: 0.72 });
    const backCushion = markNamedPart(makeMesh('chair_back_cushion', backCushionGeo, matVelvet));
    backCushion.position.set(0, L.backPadCenterY, padZ + 0.012 * S);
    backCushion.rotation.x = padPitch;
    backGroup.add(backCushion);

    const backShellGeo = makeCurvedPatch(L.seatW * 0.64, L.backPadH + 0.024 * S, 0.020 * S, 0.40, 0.08, { segX: lodSeg(10, 6), segY: lodSeg(8, 5), oval: 0.72 });
    const backShell = markNamedPart(makeMesh('chair_back_wood_shell', backShellGeo, matWoodDark));
    backShell.position.set(0, L.backPadCenterY, padZ - 0.012 * S);
    backShell.rotation.x = padPitch;
    backGroup.add(backShell);

    const spinePts = [
        [0, L.seatTopY + 0.11 * S, railLowZ - 0.018 * S],
        [0, L.backPadCenterY, padZ - 0.024 * S],
        [0, railHighY + 0.020 * S, railHighZ - 0.018 * S]
    ];
    backGroup.add(makeMesh('chair_rear_spine_rib', makeTaperedTube(spinePts, [0.012 * S, 0.015 * S, 0.012 * S], lodSeg(10, 6), lodSeg(8, 6)), matFiligree));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rearScrollPts = [
            [0, L.backPadCenterY - 0.10 * S, padZ - 0.022 * S],
            [sx * L.seatW * 0.18, L.backPadCenterY - 0.03 * S, padZ - 0.014 * S],
            [sx * L.seatW * 0.22, L.backPadCenterY + 0.07 * S, padZ - 0.012 * S],
            [sx * L.seatW * 0.09, L.backPadCenterY + 0.12 * S, padZ - 0.020 * S]
        ];
        backGroup.add(makeMesh(`chair_rear_vine_${tag}`, makeTaperedTube(rearScrollPts, [0.007 * S, 0.009 * S, 0.008 * S, 0.006 * S], lodSeg(10, 6), lodSeg(6, 5)), matFiligree));

        const latticePts = [
            [sx * (stileW * 0.62), railHighY + 0.004 * S, railHighZ - 0.006 * S],
            [sx * (stileW * 0.22), (railHighY + L.backTopY) * 0.50, backBaseZ + L.backTiltZ * 0.88],
            [-sx * (stileW * 0.16), L.backTopY - 0.09 * S, backBaseZ + L.backTiltZ * 0.94],
            [0, L.backTopY - 0.015 * S, backBaseZ + L.backTiltZ]
        ];
        backGroup.add(makeMesh(`chair_upper_vine_${tag}`, makeTaperedTube(latticePts, [0.009 * S, 0.010 * S, 0.008 * S, 0.007 * S], lodSeg(10, 6), lodSeg(6, 5)), matFiligree));
    }

    const medGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rMedallion, -0.012 * S],
        [L.rMedallion * 1.08, 0],
        [L.rMedallion, 0.012 * S],
        [0, 0.012 * S]
    ], lodSeg(16, 10));
    const rearMedallion = markNamedPart(makeMesh('chair_rear_medallion', medGeo, matFiligree));
    rearMedallion.position.set(0, L.backPadCenterY, padZ - 0.028 * S);
    rearMedallion.rotation.x = Math.PI * 0.5 + padPitch;
    backGroup.add(rearMedallion);

    mountSurfaceDecal('chair_rear_medallion_decal', rearMedallion, matDecalCrest, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: backGroup
    });

    if (hasArmrests) {
        const capGeo = makeLatheProfile([
            [0, -0.014 * S],
            [0.018 * S, -0.012 * S],
            [0.022 * S, 0],
            [0.014 * S, 0.014 * S],
            [0, 0.016 * S]
        ], lodSeg(10, 6));

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const armX = sx * (halfW + 0.006 * S);
            const armPts = [
                [sx * (stileW + 0.012 * S), L.armY + 0.012 * S, backBaseZ + L.backTiltZ * 0.36],
                [armX + sx * 0.014 * S, L.armY + 0.018 * S, -0.04 * S],
                [armX + sx * 0.008 * S, L.armY, halfD * 0.42],
                [armX, L.armY - 0.012 * S, halfD - 0.025 * S]
            ];
            const armRail = markNamedPart(makeMesh(`chair_armrest_${tag}`, makeTaperedTube(armPts, [0.019 * S, 0.021 * S, 0.020 * S, 0.018 * S], lodSeg(12, 8), lodSeg(8, 6), { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.78 }), matWood));
            seatGroup.add(armRail);

            const postPts = [
                [sx * legInsetX, L.apronY + 0.012 * S, halfD - 0.055 * S],
                [armX + sx * 0.008 * S, (L.apronY + L.armY) * 0.52, halfD - 0.028 * S],
                [armX, L.armY - 0.008 * S, halfD - 0.036 * S]
            ];
            seatGroup.add(makeMesh(`chair_arm_post_${tag}`, makeTaperedTube(postPts, [0.017 * S, 0.014 * S, 0.016 * S], lodSeg(10, 6), lodSeg(8, 6)), matWoodDark));

            const armPad = makeMesh(`chair_arm_pad_${tag}`, makeRoundedBox(0.038 * S, 0.020 * S, 0.22 * S, 0.009 * S, 2, 2.2), matVelvet);
            armPad.position.set(armX + sx * 0.010 * S, L.armY + 0.020 * S, 0.015 * S);
            seatGroup.add(armPad);

            const voluteCap = makeMesh(`chair_arm_volute_${tag}`, capGeo, matFiligree);
            voluteCap.position.set(armX, L.armY - 0.012 * S, halfD - 0.016 * S);
            voluteCap.rotation.x = Math.PI * 0.5;
            seatGroup.add(voluteCap);
        }
        capGeo.dispose();
    }

    if (hasLeafCrown) {
        const apexY = L.backTopY;
        const apexZ = backBaseZ + L.backTiltZ;

        const leafPts2D = [
            [0, 0],
            [0.038 * S, 0.028 * S],
            [0.088 * S, 0.064 * S],
            [0.145 * S, 0.072 * S],
            [0.092 * S, 0.020 * S],
            [0.036 * S, -0.012 * S]
        ];
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts2D, 0.016 * S, 0.005 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 }));
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const leaf = markNamedPart(makeMesh(`chair_crown_leaf_${tag}`, leafGeo, matFiligree));
            leaf.position.set(sx * 0.014 * S, apexY - 0.012 * S, apexZ - 0.004 * S);
            leaf.rotation.set(-0.18, sx > 0 ? 0.16 : Math.PI - 0.16, 0);
            backGroup.add(leaf);
        }
        leafGeo.dispose();

        const haloPts = [];
        const rHalo = 0.056 * S;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            haloPts.push([Math.cos(a) * rHalo, apexY + 0.048 * S + Math.sin(a) * rHalo * 1.18, apexZ - 0.008 * S]);
        }
        backGroup.add(makeMesh('chair_crown_halo', makeTaperedTube(haloPts, 0.008 * S, lodSeg(16, 10), lodSeg(6, 5), { closed: true }), matFiligree));

        const bezelGeo = makeLatheProfile([
            [0, -0.010 * S],
            [0.024 * S, -0.008 * S],
            [0.028 * S, 0.010 * S],
            [0.018 * S, 0.022 * S],
            [0, 0.022 * S]
        ], lodSeg(10, 6));
        const bezel = makeMesh('chair_crown_bezel', bezelGeo, matFiligree);
        bezel.position.set(0, apexY + 0.006 * S, apexZ - 0.006 * S);
        backGroup.add(bezel);
        bezelGeo.dispose();

        const gemRaw = makeLatheProfile([
            [0, -0.036 * S],
            [0.022 * S, -0.010 * S],
            [0.026 * S, 0.008 * S],
            [0.016 * S, 0.032 * S],
            [0, 0.048 * S]
        ], 6);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
        const gemMesh = markNamedPart(makeMesh('chair_crown_moonstone', gemGeo, matGem, false));
        gemMesh.position.set(0, apexY + 0.048 * S, apexZ - 0.006 * S);
        backGroup.add(gemMesh);

        const frontMedallion = markNamedPart(makeMesh('chair_front_medallion', medGeo, matFiligree));
        frontMedallion.position.set(0, railHighY + 0.024 * S, railHighZ - 0.004 * S);
        frontMedallion.rotation.x = Math.PI * 0.5 + padPitch;
        backGroup.add(frontMedallion);

        mountSurfaceDecal('chair_front_medallion_decal', frontMedallion, matDecalCrest, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: backGroup
        });
    }
    medGeo.dispose();

    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });

    addAutoCollider(seatGroup, { name: 'col_chair_seat_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backGroup, { name: 'col_chair_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
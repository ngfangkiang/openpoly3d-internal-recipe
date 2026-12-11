// Asset: modular_pier_deck_plank | Pack: water_river | OpenPoly3D V1.0 Recipe
// Modular 2.0m top-center pier deck tile with flat X mating faces, timber stringers, pilings, bracing, mooring cleat & bollard lantern.

export const meta = {
    id: 'modular_pier_deck_plank',
    name: 'Modular Pier Deck Plank',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'mooring_anchor'],
    sceneTags: ['pier', 'dock', 'water', 'river', 'plank', 'modular', 'harbor', 'coastal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_cedar', options: ['weathered_cedar', 'tarred_harbor', 'sunbleached_driftwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckDepth: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        pilingDepth: { type: 'number', group: 'proportion', default: 1.3, min: 0.9, max: 1.9, step: 0.2 },
        hasMooringCleat: { type: 'boolean', group: 'structure', default: true },
        hasRopeBollard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Harbor Pier Deck',
            values: { colorway: 'weathered_cedar', accentColor: '', deckDepth: 2.0, pilingDepth: 1.3, hasMooringCleat: true, hasRopeBollard: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Narrow Walkway',
            values: { colorway: 'sunbleached_driftwood', accentColor: '', deckDepth: 1.6, pilingDepth: 0.9, hasMooringCleat: false, hasRopeBollard: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Tarred Wharf',
            values: { colorway: 'tarred_harbor', accentColor: '', deckDepth: 2.4, pilingDepth: 1.9, hasMooringCleat: true, hasRopeBollard: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Night Berth',
            values: { colorway: 'tarred_harbor', accentColor: '#FF9E2C', deckDepth: 2.0, pilingDepth: 1.5, hasMooringCleat: false, hasRopeBollard: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Driftwood Cleat Span',
            values: { colorway: 'sunbleached_driftwood', accentColor: '#00E5FF', deckDepth: 2.2, pilingDepth: 1.1, hasMooringCleat: true, hasRopeBollard: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_pier_corner_deck', 'modular_pier_ramp_stairs', 'harbor_wooden_rowboat', 'dockside_cargo_crate_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_cedar', 'tarred_harbor', 'sunbleached_driftwood'], 'weathered_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckDepth = clamp(options.deckDepth, 1.6, 2.4, 2.0);
    const pilingDepth = clamp(options.pilingDepth, 0.9, 1.9, 1.3);
    const hasMooringCleat = options.hasMooringCleat !== undefined ? Boolean(options.hasMooringCleat) : true;
    const hasRopeBollard = options.hasRopeBollard !== undefined ? Boolean(options.hasRopeBollard) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckDepth, pilingDepth, hasMooringCleat, hasRopeBollard, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_cedar: {
            plank: '#9C6B3F', beam: '#6E4726', piling: '#5A3A22',
            rope: '#C9B182', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C'
        },
        tarred_harbor: {
            plank: '#6C503B', beam: '#4B3628', piling: '#3C2C22',
            rope: '#B8A074', iron: '#2E343C', brass: '#C69544', glow: '#FF9E2C'
        },
        sunbleached_driftwood: {
            plank: '#B8A38A', beam: '#8C7A66', piling: '#6F6254',
            rope: '#D8C9A8', iron: '#454C55', brass: '#D8B062', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        deckD: deckDepth,
        pilingH: pilingDepth,
        plankCount: 10,
        plankGap: 0.012,
        plankH: 0.056,
        plankW: (2.0 - 0.012 * 9) / 10,
        stringerH: 0.14,
        stringerD: 0.12,
        stringerZ: deckDepth * 0.36,
        bearerW: 0.13,
        bearerH: 0.13,
        bearerX: 0.64,
        rPiling: 0.092,
        curbH: 0.092,
        curbD: 0.124,
        scupperH: 0.048,
        curbZ: deckDepth * 0.5 - 0.124 * 0.5 - 0.012,
        rBollard: 0.104,
        bollardH: 0.72,
        bollardX: -0.76,
        bollardZ: deckDepth * 0.5 - 0.25,
        cleatX: 0.44,
        smooth: Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.4))
    });

    const matPlank = makeMat('mat_pier_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matBeam = makeMat('mat_pier_beam', 'wood_natural', {
        color: pal.beam, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matPiling = makeMat('mat_pier_piling', 'wood_natural', {
        color: pal.piling, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'bark', weathering: 'subtle',
        aoYRange: [-L.pilingH, 0]
    });
    const matRope = makeMat('mat_pier_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_pier_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_pier_glass', 'glass_clear', {
        color: '#BCE6FA', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pier_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pier_plank) matByName.mat_pier_plank.color.set(p.plank);
        if (matByName.mat_pier_beam) matByName.mat_pier_beam.color.set(p.beam);
        if (matByName.mat_pier_piling) matByName.mat_pier_piling.color.set(p.piling);
        if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
        if (matByName.mat_pier_iron) matByName.mat_pier_iron.color.set(p.iron);
        if (matByName.mat_pier_brass) matByName.mat_pier_brass.color.set(p.brass);
        if (matByName.mat_pier_lantern_core) {
            matByName.mat_pier_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_pier_lantern_core, g, 0.25);
            setNightEmissive(matByName.mat_pier_lantern_core, g, 1.65);
        }
    });

    // 1. Deck Planks (top face sits at y = 0; outer planks keep flat X mating faces at x = ±1.000)
    const outerPlankGeo = makeRoundedBox(L.plankW, L.plankH, L.deckD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const innerPlankGeo = makeRoundedBox(L.plankW, L.plankH, L.deckD - 0.008, 0.009, { segments: 1, smoothness: L.smooth });
    for (let i = 0; i < L.plankCount; i++) {
        const isEdge = i === 0 || i === L.plankCount - 1;
        const px = -L.tileW * 0.5 + L.plankW * 0.5 + i * (L.plankW + L.plankGap);
        const plank = makeMesh(`pier_plank_${i + 1}`, isEdge ? outerPlankGeo : innerPlankGeo, matPlank);
        if (i === 0 || i === L.plankCount - 1 || i === Math.floor(L.plankCount * 0.5)) markNamedPart(plank);
        const yJitter = isEdge ? 0 : (rand() - 0.5) * 0.004;
        const zJitter = isEdge ? 0 : (rand() - 0.5) * 0.010;
        plank.position.set(px, -L.plankH * 0.5 + yJitter, zJitter);
        if (!isEdge) {
            plank.rotation.set((rand() - 0.5) * 0.012, 0, (rand() - 0.5) * 0.014);
        }
        animGroup.add(plank);
    }
    outerPlankGeo.dispose();
    innerPlankGeo.dispose();

    // 2. Longitudinal Stringers (2.000m flush X mating) & Transverse Cross-Bearers
    const stringerY = -L.plankH + 0.008 - L.stringerH * 0.5;
    const stringerGeo = makeRoundedBox(L.tileW, L.stringerH, L.stringerD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const stringerZList = [
        ['front', L.stringerZ],
        ['mid', 0],
        ['back', -L.stringerZ]
    ];
    for (const [tag, sz] of stringerZList) {
        const str = markNamedPart(makeMesh(`pier_stringer_${tag}`, stringerGeo, matBeam));
        str.position.set(0, stringerY, sz);
        animGroup.add(str);
    }
    stringerGeo.dispose();

    const bearerY = stringerY - L.stringerH * 0.5 + 0.010 - L.bearerH * 0.5;
    const bearerGeo = makeRoundedBox(L.bearerW, L.bearerH, L.deckD - 0.14, 0.010, { segments: 1, smoothness: L.smooth });
    for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
        const bearer = markNamedPart(makeMesh(`pier_bearer_${tag}`, bearerGeo, matBeam));
        bearer.position.set(sgn * L.bearerX, bearerY, 0);
        animGroup.add(bearer);
    }
    bearerGeo.dispose();

    // 3. Timber Pilings, Tide Collars & Diagonal Cross-Bracing
    const pilingTopY = bearerY + 0.024;
    const pilingBotY = -L.pilingH;
    const pilingGeo = makeLatheProfile([
        [0, pilingBotY],
        [L.rPiling * 1.08, pilingBotY],
        [L.rPiling * 1.04, pilingBotY + 0.18],
        [L.rPiling * 0.98, (pilingTopY + pilingBotY) * 0.5],
        [L.rPiling, pilingTopY - 0.06],
        [L.rPiling * 0.94, pilingTopY],
        [0, pilingTopY]
    ], lodSeg(12, 8));

    const collarGeo = makeLatheProfile([
        [0, -0.04],
        [L.rPiling * 1.13, -0.04],
        [L.rPiling * 1.15, 0],
        [L.rPiling * 1.13, 0.04],
        [0, 0.04]
    ], lodSeg(12, 8));

    const pilingCoords = [
        ['fl', -L.bearerX, L.stringerZ],
        ['fr', L.bearerX, L.stringerZ],
        ['bl', -L.bearerX, -L.stringerZ],
        ['br', L.bearerX, -L.stringerZ]
    ];
    for (const [tag, px, pz] of pilingCoords) {
        const piling = markNamedPart(makeMesh(`pier_piling_${tag}`, pilingGeo, matPiling));
        piling.position.set(px, 0, pz);
        animGroup.add(piling);

        const collar = makeMesh(`pier_piling_collar_${tag}`, collarGeo, matIron);
        collar.position.set(px, bearerY - L.bearerH * 0.5 - 0.08, pz);
        animGroup.add(collar);
    }
    pilingGeo.dispose();
    collarGeo.dispose();

    const braceTopY = bearerY - L.bearerH * 0.5 - 0.06;
    const braceBotY = Math.min(braceTopY - 0.25, -L.pilingH + 0.22);
    const braceFrontA = markNamedPart(makeStrutBetween(
        'pier_brace_front_a',
        [-L.bearerX, braceTopY, L.stringerZ + 0.012],
        [L.bearerX, braceBotY, L.stringerZ + 0.012],
        0.036, matBeam, { embed: 0.025, radialSeg: 8, parent: animGroup }
    ));
    const braceFrontB = makeStrutBetween(
        'pier_brace_front_b',
        [L.bearerX, braceTopY, L.stringerZ - 0.012],
        [-L.bearerX, braceBotY, L.stringerZ - 0.012],
        0.036, matBeam, { embed: 0.025, radialSeg: 8, parent: animGroup }
    );
    const braceBack = makeStrutBetween(
        'pier_brace_back',
        [-L.bearerX, braceTopY, -L.stringerZ],
        [L.bearerX, braceBotY, -L.stringerZ],
        0.036, matBeam, { embed: 0.025, radialSeg: 8, parent: animGroup }
    );
    void braceFrontA;
    void braceFrontB;
    void braceBack;

    // 4. Curb Wheel-Guards, Scupper Spacer Blocks, Iron Brackets & Deck Bolts
    const scupperCenterY = L.scupperH * 0.5 - 0.008;
    const scupperTopY = scupperCenterY + L.scupperH * 0.5;
    const curbCenterY = scupperTopY - 0.006 + L.curbH * 0.5;
    const curbTopY = curbCenterY + L.curbH * 0.5;

    const scupperGeo = makeRoundedBox(0.22, L.scupperH, L.curbD - 0.010, 0.008, { segments: 1, smoothness: L.smooth });
    const curbGeo = makeRoundedBox(L.tileW, L.curbH, L.curbD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.12, 0.026, 0.005, { segments: 1, smoothness: 2.6 }));
    const boltGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.014, 6);

    let frontCurbMesh = null;
    for (const [sideTag, zSgn] of [['front', 1], ['back', -1]]) {
        const cz = zSgn * L.curbZ;
        const curb = markNamedPart(makeMesh(`pier_curb_${sideTag}`, curbGeo, matBeam));
        curb.position.set(0, curbCenterY, cz);
        animGroup.add(curb);
        if (sideTag === 'front') frontCurbMesh = curb;

        for (const [xTag, xSgn] of [['l', -1], ['r', 1]]) {
            const scupper = makeMesh(`pier_scupper_${sideTag}_${xTag}`, scupperGeo, matPiling);
            scupper.position.set(xSgn * L.bearerX, scupperCenterY, cz);
            animGroup.add(scupper);

            const bracket = makeMesh(`pier_bracket_${sideTag}_${xTag}`, bracketGeo, matIron);
            bracket.position.set(xSgn * L.bearerX, stringerY + 0.01, zSgn * (L.stringerZ + L.stringerD * 0.5 + 0.006));
            animGroup.add(bracket);

            const bolt = makeMesh(`pier_curb_bolt_${sideTag}_${xTag}`, boltGeo, matIron);
            bolt.position.set(xSgn * L.bearerX, curbTopY + 0.003, cz);
            animGroup.add(bolt);
        }
    }
    scupperGeo.dispose();
    curbGeo.dispose();
    bracketGeo.dispose();

    const deckBoltPositions = [
        [-0.80, L.stringerZ], [-0.26, L.stringerZ], [0.26, L.stringerZ], [0.80, L.stringerZ],
        [-0.80, -L.stringerZ], [-0.26, -L.stringerZ], [0.26, -L.stringerZ], [0.80, -L.stringerZ]
    ];
    for (let bi = 0; bi < deckBoltPositions.length; bi++) {
        const b = makeMesh(`pier_deck_bolt_${bi + 1}`, boltGeo, matIron);
        b.position.set(deckBoltPositions[bi][0], 0.002, deckBoltPositions[bi][1]);
        animGroup.add(b);
    }
    boltGeo.dispose();

    // 5. Berth Number Stencil Decal on Front Curb Face (+Z)
    const stencilMat = makeCanvasDecal('mat_pier_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 28, 34, 0.72)';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#E6D8B8';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        drawCivilizationMotif(ctx, h, h, 'maritime_anchor', {
            primaryColor: '#E6D8B8', accentColor: '#D4A24C', transparentBg: true
        });
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIER 04', h + 8, h * 0.54, w - h - 24);
    }, { width: 256, height: 64, roughness: 0.72, metalness: 0.05 });

    if (frontCurbMesh) {
        mountSurfaceDecal('pier_berth_decal', frontCurbMesh, stencilMat, [0.34, 0.070], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0.0, 0.0], clampToHost: true
        });
    }

    // 6. Optional Mooring Cleat, Coiled Rope & Rear Tie-Ring (Structure Knob 1)
    if (hasMooringCleat) {
        const cleatBase = markNamedPart(makeMesh(
            'pier_cleat_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.026, 0.082, 0.008, { segments: 1, smoothness: 2.5 })),
            matIron
        ));
        cleatBase.position.set(L.cleatX, curbTopY + 0.007, L.curbZ);
        animGroup.add(cleatBase);

        const cleatStem = makeMesh(
            'pier_cleat_stem',
            bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.058, 0.044, 0.008, { segments: 1, smoothness: 2.4 })),
            matIron
        );
        cleatStem.position.set(L.cleatX, curbTopY + 0.044, L.curbZ);
        animGroup.add(cleatStem);

        const cleatHorn = markNamedPart(makeMesh(
            'pier_cleat_horn',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.036, 0.052, 0.012, { segments: 2, smoothness: 2.4 })),
            matIron
        ));
        cleatHorn.position.set(L.cleatX, curbTopY + 0.076, L.curbZ);
        animGroup.add(cleatHorn);

        const coilPts = [];
        const coilTurns = 3.2;
        const coilSteps = 44;
        const coilCx = L.cleatX - 0.02;
        const coilCz = L.curbZ - 0.30;
        for (let ci = 0; ci <= coilSteps; ci++) {
            const t = ci / coilSteps;
            const ang = t * Math.PI * 2 * coilTurns;
            const rad = 0.068 + t * 0.115;
            coilPts.push([coilCx + Math.cos(ang) * rad, 0.015 + (ci % 4 === 0 ? 0.002 : 0), coilCz + Math.sin(ang) * rad]);
        }
        const ropeCoilGeo = makeTaperedTube(coilPts, 0.017, lodSeg(42, 24), lodSeg(8, 6), { profile: 'round', capEnds: true });
        const ropeCoil = markNamedPart(makeMesh('pier_rope_coil', ropeCoilGeo, matRope));
        animGroup.add(ropeCoil);
        ropeCoilGeo.dispose();

        const staple = makeMesh('pier_rear_staple', makeRoundedBox(0.064, 0.036, 0.044, 0.008, 1, 2.5), matIron);
        staple.position.set(-L.cleatX, curbTopY + 0.010, -L.curbZ);
        animGroup.add(staple);

        const ringGeo = new THREE.TorusGeometry(0.052, 0.011, 6, 12);
        const tieRing = makeMesh('pier_rear_tie_ring', ringGeo, matIron);
        tieRing.position.set(-L.cleatX, curbTopY + 0.012, -L.curbZ - 0.044);
        tieRing.rotation.x = 0.55;
        animGroup.add(tieRing);
        ringGeo.dispose();
    }

    // 7. Optional Corner Mooring Bollard, Rope Wraps & Nautical Lantern (Structure Knob 2)
    if (hasRopeBollard) {
        const bTopY = L.bollardH;
        const bBotY = -0.18;
        const bollardGeo = makeLatheProfile([
            [0, bBotY],
            [L.rBollard * 1.05, bBotY],
            [L.rBollard * 1.02, 0.04],
            [L.rBollard, bTopY - 0.06],
            [L.rBollard * 0.94, bTopY],
            [0, bTopY]
        ], lodSeg(14, 10));
        const bollard = markNamedPart(makeMesh('pier_bollard_post', bollardGeo, matPiling));
        bollard.position.set(L.bollardX, 0, L.bollardZ);
        animGroup.add(bollard);
        bollardGeo.dispose();

        const bBandGeo = makeLatheProfile([
            [0, -0.032],
            [L.rBollard * 1.08, -0.032],
            [L.rBollard * 1.10, 0],
            [L.rBollard * 1.08, 0.032],
            [0, 0.032]
        ], lodSeg(14, 10));
        const bBand = makeMesh('pier_bollard_band', bBandGeo, matIron);
        bBand.position.set(L.bollardX, bTopY - 0.14, L.bollardZ);
        animGroup.add(bBand);
        bBandGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0],
            [L.rBollard * 1.12, 0],
            [L.rBollard * 1.12, 0.024],
            [L.rBollard * 0.96, 0.052],
            [L.rBollard * 0.48, 0.068],
            [0, 0.072]
        ], lodSeg(14, 10));
        const bollardCap = markNamedPart(makeMesh('pier_bollard_cap', capGeo, matBrass));
        bollardCap.position.set(L.bollardX, bTopY - 0.012, L.bollardZ);
        animGroup.add(bollardCap);
        capGeo.dispose();

        const wrapGeo = wrapRibbonOnSurface(L.rBollard + 0.002, 0.18, 0.44, {
            turns: 3.5, samples: 48, thickness: 0.026, width: 0.030, embed: 0.004, profile: 'round'
        });
        const bollardRope = markNamedPart(makeMesh('pier_bollard_rope_wrap', wrapGeo, matRope));
        bollardRope.position.set(L.bollardX, 0, L.bollardZ);
        animGroup.add(bollardRope);
        wrapGeo.dispose();

        // Nautical Lantern mounted on inward (+X) side of bollard
        const lanX = L.bollardX + L.rBollard + 0.125;
        const lanY = bTopY - 0.14;
        const lanZ = L.bollardZ;

        const armBar = makeStrutBetween(
            'pier_lantern_bracket',
            [L.bollardX + L.rBollard - 0.02, lanY + 0.06, lanZ],
            [lanX, lanY + 0.09, lanZ],
            0.014, matIron, { embed: 0.012, radialSeg: 8, parent: animGroup }
        );
        void armBar;

        const rLantern = 0.064;
        const lanBaseGeo = makeLatheProfile([
            [0, -0.028], [rLantern * 1.12, -0.028], [rLantern * 1.18, 0],
            [rLantern * 1.02, 0.024], [0, 0.024]
        ], lodSeg(12, 8));
        const lanBase = makeMesh('pier_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(lanX, lanY - 0.10, lanZ);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanHoodGeo = makeLatheProfile([
            [0, 0], [rLantern * 1.24, 0], [rLantern * 1.04, 0.032],
            [rLantern * 0.56, 0.064], [rLantern * 0.22, 0.088], [0, 0.092]
        ], lodSeg(12, 8));
        const lanHood = markNamedPart(makeMesh('pier_lantern_hood', lanHoodGeo, matBrass));
        lanHood.position.set(lanX, lanY + 0.028, lanZ);
        animGroup.add(lanHood);
        lanHoodGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, -0.056], [rLantern * 0.84, -0.056], [rLantern * 0.90, 0],
            [rLantern * 0.84, 0.056], [0, 0.056]
        ], lodSeg(12, 8));
        const lanGlass = makeMesh('pier_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, lanY - 0.024, lanZ);
        animGroup.add(lanGlass);
        lanGlassGeo.dispose();

        const flameCore = markNamedPart(makeMesh(
            'pier_lantern_core',
            makeFaceted(new THREE.OctahedronGeometry(0.032, 0)),
            matGlow, false
        ));
        flameCore.position.set(lanX, lanY - 0.026, lanZ);
        flameCore.scale.set(0.85, 1.35, 0.85);
        animGroup.add(flameCore);
    }

    // 8. Standard Modular 2m Sockets & Analytical Physics Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_pier_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.10, 0],
        halfExtents: [L.tileW * 0.5, 0.11, L.deckD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_pilings',
        type: 'box',
        parentNode: animGroup,
        center: [0, -(0.22 + L.pilingH) * 0.5, 0],
        halfExtents: [L.bearerX + L.rPiling, (L.pilingH - 0.22) * 0.5, L.stringerZ + L.rPiling],
        layer: 'architecture'
    });
    if (hasRopeBollard) {
        addCollider({
            name: 'col_pier_bollard',
            type: 'capsule',
            parentNode: animGroup,
            center: [L.bollardX, L.bollardH * 0.5, L.bollardZ],
            radius: L.rBollard * 1.15,
            height: L.bollardH,
            axis: 'y',
            layer: 'prop'
        });
    }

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
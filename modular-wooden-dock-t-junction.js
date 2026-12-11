// Asset: modular_wooden_dock_t_junction | Pack: water_river | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular wooden dock T-junction with submerged pilings, cross-bracing, bollards & harbor lantern.
// Mating faces flush at x = ±1.000m (snap_left/snap_right) and z = +1.000m (front_entry); walking deck at y = 0.000m.

export const meta = {
    id: 'modular_wooden_dock_t_junction',
    name: 'Modular Wooden Dock T-Junction',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'water',
        clearanceRadius: 1.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'walkable_deck', 'mooring_anchor', 'night_beacon'],
    sceneTags: ['dock', 'pier', 'wooden', 'modular', 't_junction', 'water', 'river', 'harbor', 'nautical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'weathered_oak',
            options: ['weathered_oak', 'warm_cedar', 'barnacle_pine']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        pilingDepth: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.15 },
        walkwayWidth: { type: 'number', group: 'proportion', default: 1.20, min: 1.04, max: 1.36, step: 0.08 },
        deckProps: {
            type: 'select',
            group: 'structure',
            default: 'lantern_and_bollards',
            options: ['lantern_and_bollards', 'bollards_only', 'bare_deck']
        },
        hasBackRailing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Harbor T-Junction',
            values: {
                colorway: 'weathered_oak',
                accentColor: '',
                pilingDepth: 1.05,
                walkwayWidth: 1.20,
                deckProps: 'lantern_and_bollards',
                hasBackRailing: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Low Creek Crossing',
            values: {
                colorway: 'weathered_oak',
                accentColor: '',
                pilingDepth: 0.75,
                walkwayWidth: 1.04,
                deckProps: 'bare_deck',
                hasBackRailing: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Deep Port Pier',
            values: {
                colorway: 'warm_cedar',
                accentColor: '',
                pilingDepth: 1.35,
                walkwayWidth: 1.36,
                deckProps: 'lantern_and_bollards',
                hasBackRailing: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Lantern Pier Night',
            values: {
                colorway: 'weathered_oak',
                accentColor: '#FF9E2C',
                pilingDepth: 1.20,
                walkwayWidth: 1.20,
                deckProps: 'lantern_and_bollards',
                hasBackRailing: true,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Mossy Fishing Dock',
            values: {
                colorway: 'barnacle_pine',
                accentColor: '#00E5FF',
                pilingDepth: 0.90,
                walkwayWidth: 1.12,
                deckProps: 'bollards_only',
                hasBackRailing: false,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'modular_wooden_dock_straight',
        'modular_wooden_dock_corner',
        'modular_wooden_dock_end_ramp',
        'harbor_wooden_rowboat'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_oak', 'warm_cedar', 'barnacle_pine'], 'weathered_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pilingDepth = clamp(options.pilingDepth, 0.75, 1.35, 1.05);
    const walkwayWidth = clamp(options.walkwayWidth, 1.04, 1.36, 1.20);
    const deckProps = pick(options.deckProps, ['lantern_and_bollards', 'bollards_only', 'bare_deck'], 'lantern_and_bollards');
    const hasBackRailing = options.hasBackRailing !== undefined ? Boolean(options.hasBackRailing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pilingDepth, walkwayWidth, deckProps, hasBackRailing, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        weathered_oak: {
            plank: '#9B7550',
            beam: '#64462D',
            wet: '#4D594B',
            rope: '#C9B186',
            iron: '#3A414A',
            brass: '#D4A24C',
            glass: '#BCE4F7',
            glow: '#FF9E2C',
            decalBg: '#5A3E26'
        },
        warm_cedar: {
            plank: '#B07242',
            beam: '#744222',
            wet: '#555A4A',
            rope: '#D6BE92',
            iron: '#353B44',
            brass: '#DFAF52',
            glass: '#C9EBFA',
            glow: '#FFB140',
            decalBg: '#6B3D1F'
        },
        barnacle_pine: {
            plank: '#7D7562',
            beam: '#4F4E42',
            wet: '#455F4D',
            rope: '#B8A582',
            iron: '#2F363E',
            brass: '#B89448',
            glass: '#A4DDE8',
            glow: '#00E5FF',
            decalBg: '#46473B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfW = walkwayWidth * 0.5;
    const L = strictLayout({
        tileW: 2.0,
        halfTile: 1.0,
        walkwayW: walkwayWidth,
        halfW,
        pilingDepth,
        plankH: 0.056,
        stringerW: 0.11,
        stringerH: 0.135,
        curbW: 0.072,
        curbH: 0.048,
        rPiling: 0.088,
        rBollard: 0.084,
        railingH: 0.76,
        lanternPostH: 1.36,
        backEdgeZ: -halfW,
        frontEdgeZ: halfW,
        branchLen: 1.0 - halfW,
        smooth: roleProfile.smoothness || 2.4
    });

    const matPlank = makeMat('mat_dock_plank', 'wood_natural', {
        color: pal.plank,
        roughness: 0.74,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood',
        aoYRange: [-L.pilingDepth, 0.25],
        weathering: 'subtle'
    });
    const matBeam = makeMat('mat_dock_beam', 'wood_natural', {
        color: pal.beam,
        roughness: 0.78,
        metalness: 0.02,
        microTexture: true,
        microKind: 'bark',
        aoYRange: [-L.pilingDepth, 0.85],
        weathering: 'subtle'
    });
    const matWet = makeMat('mat_dock_wet_base', 'stone_mineral', {
        color: pal.wet,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [-L.pilingDepth, 0.0]
    });
    const matRope = makeMat('mat_dock_rope', 'cloth_accent', {
        color: pal.rope,
        roughness: 0.84,
        metalness: 0.01,
        microTexture: true,
        microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_dock_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_dock_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_dock_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_dock_plaque_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: pal.decalBg,
            primaryColor: '#E8D5B0',
            accentColor: pal.brass,
            transparentBg: false
        });
        ctx.fillStyle = 'rgba(30, 22, 16, 0.72)';
        ctx.fillRect(w * 0.12, h * 0.70, w * 0.76, h * 0.20);
        ctx.fillStyle = '#F7E7C4';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIER T-04', w * 0.5, h * 0.80, w * 0.70);
    }, {
        width: 256,
        height: 256,
        roughness: 0.65,
        metalness: 0.04,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_plank) matByName.mat_dock_plank.color.set(p.plank);
        if (matByName.mat_dock_beam) matByName.mat_dock_beam.color.set(p.beam);
        if (matByName.mat_dock_wet_base) matByName.mat_dock_wet_base.color.set(p.wet);
        if (matByName.mat_dock_rope) matByName.mat_dock_rope.color.set(p.rope);
        if (matByName.mat_dock_iron) matByName.mat_dock_iron.color.set(p.iron);
        if (matByName.mat_dock_brass) matByName.mat_dock_brass.color.set(p.brass);
        if (matByName.mat_dock_glass) matByName.mat_dock_glass.color.set(p.glass);
        if (matByName.mat_dock_glow) {
            matByName.mat_dock_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_glow, g, 0.28);
            setNightEmissive(matByName.mat_dock_glow, g, 1.65);
        }
    });

    const stringerY = -L.plankH - L.stringerH * 0.5 + 0.008;
    const stringerOffset = L.halfW - 0.14;

    const mainStringerGeo = makeRoundedBox(L.tileW, L.stringerH, L.stringerW, 0.012, {
        segments: 1,
        smoothness: L.smooth,
        flatAxes: ['x']
    });
    const strXF = markNamedPart(makeMesh('dock_stringer_x_f', mainStringerGeo, matBeam));
    strXF.position.set(0, stringerY, stringerOffset);
    const strXB = markNamedPart(makeMesh('dock_stringer_x_b', mainStringerGeo, matBeam));
    strXB.position.set(0, stringerY, -stringerOffset);
    animGroup.add(strXF, strXB);
    mainStringerGeo.dispose();

    const branchStringerLen = 1.0 - (-stringerOffset * 0.15);
    const branchStringerGeo = makeRoundedBox(L.stringerW, L.stringerH - 0.014, branchStringerLen, 0.012, {
        segments: 1,
        smoothness: L.smooth,
        flatAxes: ['z']
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strZ = markNamedPart(makeMesh(`dock_stringer_z_${tag}`, branchStringerGeo, matBeam));
        strZ.position.set(sgn * stringerOffset, stringerY - 0.010, 1.0 - branchStringerLen * 0.5);
        animGroup.add(strZ);
    }
    branchStringerGeo.dispose();

    const centerJoistGeo = makeRoundedBox(L.stringerW * 0.92, L.stringerH - 0.016, L.walkwayW - 0.26, 0.010, 1, L.smooth);
    const centerJoist = markNamedPart(makeMesh('dock_center_joist', centerJoistGeo, matBeam));
    centerJoist.position.set(0, stringerY - 0.012, 0);
    animGroup.add(centerJoist);
    centerJoistGeo.dispose();

    const mainPlankCount = 10;
    const plankPitch = L.tileW / mainPlankCount;
    const mainPlankGap = 0.014;
    const innerPlankW = plankPitch - mainPlankGap;
    const edgePlankW = plankPitch - mainPlankGap * 0.5;

    const innerPlankGeo = makeRoundedBox(innerPlankW, L.plankH, L.walkwayW, 0.010, 2, L.smooth);
    const edgePlankGeo = makeRoundedBox(edgePlankW, L.plankH, L.walkwayW, 0.010, {
        segments: 2,
        smoothness: L.smooth,
        flatAxes: ['x']
    });

    let centerPlankMesh = null;
    for (let i = 0; i < mainPlankCount; i++) {
        const isLeftEdge = i === 0;
        const isRightEdge = i === mainPlankCount - 1;
        const isEdge = isLeftEdge || isRightEdge;
        let px = -L.halfTile + (i + 0.5) * plankPitch;
        if (isLeftEdge) px = -L.halfTile + edgePlankW * 0.5;
        if (isRightEdge) px = L.halfTile - edgePlankW * 0.5;

        const mesh = makeMesh(`dock_plank_x_${i + 1}`, isEdge ? edgePlankGeo : innerPlankGeo, matPlank);
        const yJitter = isEdge ? 0 : (rand() - 0.5) * 0.004;
        mesh.position.set(px, -L.plankH * 0.5 + yJitter, 0);
        if (!isEdge) {
            mesh.rotation.z = (rand() - 0.5) * 0.014;
            mesh.rotation.x = (rand() - 0.5) * 0.010;
        }
        if (i === 4) centerPlankMesh = mesh;
        animGroup.add(mesh);
    }
    innerPlankGeo.dispose();
    edgePlankGeo.dispose();

    const branchPlankStartZ = L.frontEdgeZ + 0.012;
    const branchSpanZ = L.halfTile - branchPlankStartZ;
    const branchPlankCount = Math.max(2, Math.round(branchSpanZ / 0.165));
    const bPitch = branchSpanZ / branchPlankCount;
    const bGap = 0.012;

    for (let i = 0; i < branchPlankCount; i++) {
        const isTip = i === branchPlankCount - 1;
        const bD = isTip ? bPitch - bGap * 0.5 : bPitch - bGap;
        const pz = isTip
            ? L.halfTile - bD * 0.5
            : branchPlankStartZ + (i + 0.5) * bPitch;
        const bGeo = makeRoundedBox(L.walkwayW, L.plankH, bD, 0.010, isTip
            ? { segments: 2, smoothness: L.smooth, flatAxes: ['z'] }
            : 2, L.smooth);
        const bMesh = makeMesh(`dock_plank_z_${i + 1}`, bGeo, matPlank);
        bMesh.position.set(0, -L.plankH * 0.5 + (isTip ? 0 : (rand() - 0.5) * 0.004), pz);
        if (!isTip) bMesh.rotation.z = (rand() - 0.5) * 0.012;
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    const curbY = L.curbH * 0.5 - 0.008;
    const backCurbGeo = makeRoundedBox(1.992, L.curbH, L.curbW, 0.010, 1, L.smooth);
    const backCurb = markNamedPart(makeMesh('dock_curb_back', backCurbGeo, matBeam));
    backCurb.position.set(0, curbY, L.backEdgeZ + L.curbW * 0.5 + 0.006);
    animGroup.add(backCurb);
    backCurbGeo.dispose();

    const shoulderLen = Math.max(0.18, 0.996 - (L.halfW + 0.016));
    const shoulderCurbGeo = makeRoundedBox(shoulderLen, L.curbH, L.curbW, 0.010, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sCurb = makeMesh(`dock_curb_shoulder_${tag}`, shoulderCurbGeo, matBeam);
        sCurb.position.set(sgn * (0.996 - shoulderLen * 0.5), curbY, L.frontEdgeZ - L.curbW * 0.5 - 0.006);
        animGroup.add(sCurb);
    }
    shoulderCurbGeo.dispose();

    const branchCurbLen = Math.max(0.18, 0.996 - (L.frontEdgeZ + 0.016));
    const branchCurbGeo = makeRoundedBox(L.curbW, L.curbH, branchCurbLen, 0.010, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bCurb = makeMesh(`dock_curb_branch_${tag}`, branchCurbGeo, matBeam);
        bCurb.position.set(sgn * (L.halfW - L.curbW * 0.5 - 0.006), curbY, 0.996 - branchCurbLen * 0.5);
        animGroup.add(bCurb);
    }
    branchCurbGeo.dispose();

    const pilingCoords = [
        [-0.82, -stringerOffset],
        [0.0, -stringerOffset],
        [0.82, -stringerOffset],
        [-stringerOffset, stringerOffset],
        [stringerOffset, stringerOffset],
        [-stringerOffset, 0.84],
        [stringerOffset, 0.84]
    ];

    const pilingSegs = lodSeg(12, 8);
    const pilingTopY = -L.plankH + 0.012;
    const pilingBotY = -L.pilingDepth;
    const pilingGeo = makeLatheProfile([
        [0, pilingBotY],
        [L.rPiling * 0.86, pilingBotY],
        [L.rPiling * 0.96, pilingBotY + 0.12],
        [L.rPiling * 1.02, pilingTopY - 0.14],
        [L.rPiling * 0.98, pilingTopY - 0.02],
        [0, pilingTopY]
    ], pilingSegs);

    const wetTopY = pilingBotY + L.pilingDepth * 0.40;
    const wetCollarGeo = makeLatheProfile([
        [0, pilingBotY + 0.02],
        [L.rPiling * 1.12, pilingBotY + 0.04],
        [L.rPiling * 1.18, pilingBotY + L.pilingDepth * 0.22],
        [L.rPiling * 1.10, wetTopY - 0.03],
        [L.rPiling * 0.95, wetTopY],
        [0, wetTopY]
    ], pilingSegs);

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPiling * 2.25, 0.068, L.rPiling * 2.25, 0.010, 1, 2.6));

    for (let i = 0; i < pilingCoords.length; i++) {
        const [px, pz] = pilingCoords[i];
        const piling = markNamedPart(makeMesh(`dock_piling_${i + 1}`, pilingGeo, matBeam));
        piling.position.set(px, 0, pz);
        piling.rotation.y = rand() * Math.PI * 2;
        animGroup.add(piling);

        const collar = makeMesh(`dock_piling_wet_${i + 1}`, wetCollarGeo, matWet);
        collar.position.set(px, 0, pz);
        animGroup.add(collar);

        const bracket = makeMesh(`dock_piling_bracket_${i + 1}`, bracketGeo, matIron);
        bracket.position.set(px, stringerY - 0.02, pz);
        animGroup.add(bracket);
    }
    pilingGeo.dispose();
    wetCollarGeo.dispose();
    bracketGeo.dispose();

    const braceHiY = stringerY - 0.06;
    const braceLoY = Math.max(pilingBotY + 0.24, -L.pilingDepth * 0.68);
    const bracePairs = [
        [pilingCoords[0], pilingCoords[1], 'back_l'],
        [pilingCoords[1], pilingCoords[2], 'back_r'],
        [pilingCoords[3], pilingCoords[5], 'branch_l'],
        [pilingCoords[4], pilingCoords[6], 'branch_r']
    ];
    for (const [pA, pB, tag] of bracePairs) {
        makeStrutBetween(
            `dock_brace_${tag}`,
            [pA[0], braceHiY, pA[1]],
            [pB[0], braceLoY, pB[1]],
            0.036,
            matBeam,
            { embed: 0.024, radialSeg: 8, parent: animGroup }
        );
    }

    const plaqueBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.022, 0.26, 0.006, 1, 2.6));
    const plaqueMesh = markNamedPart(makeMesh('dock_junction_plaque', plaqueBaseGeo, matBrass));
    plaqueMesh.position.set(0, 0.005, 0);
    animGroup.add(plaqueMesh);
    plaqueBaseGeo.dispose();

    if (centerPlankMesh) {
        mountSurfaceDecal('dock_plaque_decal', plaqueMesh, matDecal, [0.21, 0.21], {
            face: '+y',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }

    const hasLantern = deckProps === 'lantern_and_bollards';
    const hasBollards = deckProps === 'lantern_and_bollards' || deckProps === 'bollards_only';

    if (hasBackRailing) {
        const railZ = L.backEdgeZ + 0.14;
        const postXs = hasLantern ? [0.0, 0.82] : [-0.82, 0.0, 0.82];
        const railPostGeo = makeRoundedBox(0.105, L.railingH + 0.06, 0.105, 0.014, 2, L.smooth);
        const postCapGeo = makeLatheProfile([
            [0, 0],
            [0.072, 0],
            [0.076, 0.022],
            [0.056, 0.055],
            [0, 0.078]
        ], 4);
        const postBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.122, 0.038, 0.122, 0.008, 1, 2.8));

        for (let i = 0; i < postXs.length; i++) {
            const px = postXs[i];
            const post = markNamedPart(makeMesh(`rail_post_${i + 1}`, railPostGeo, matBeam));
            post.position.set(px, L.railingH * 0.5 - 0.02, railZ);
            const cap = makeMesh(`rail_post_cap_${i + 1}`, postCapGeo, matPlank);
            cap.position.set(px, L.railingH + 0.01, railZ);
            cap.rotation.y = Math.PI * 0.25;
            const band = makeMesh(`rail_post_band_${i + 1}`, postBandGeo, matIron);
            band.position.set(px, 0.09, railZ);
            animGroup.add(post, cap, band);
        }
        railPostGeo.dispose();
        postCapGeo.dispose();
        postBandGeo.dispose();

        const topRailGeo = makeRoundedBox(1.94, 0.068, 0.092, 0.012, 2, L.smooth);
        const topRail = markNamedPart(makeMesh('rail_bar_top', topRailGeo, matPlank));
        topRail.position.set(0, L.railingH - 0.07, railZ);

        const midRailGeo = makeRoundedBox(1.92, 0.052, 0.068, 0.010, 1, L.smooth);
        const midRail = markNamedPart(makeMesh('rail_bar_mid', midRailGeo, matBeam));
        midRail.position.set(0, L.railingH * 0.48, railZ);
        animGroup.add(topRail, midRail);
        topRailGeo.dispose();
        midRailGeo.dispose();
    }

    if (hasBollards) {
        const bollardH = 0.34;
        const bollardGeo = makeLatheProfile([
            [0, -0.02],
            [L.rBollard * 1.12, -0.02],
            [L.rBollard * 1.06, 0.04],
            [L.rBollard * 0.96, bollardH - 0.07],
            [L.rBollard * 1.10, bollardH - 0.03],
            [L.rBollard * 0.88, bollardH],
            [0, bollardH + 0.012]
        ], lodSeg(12, 8));
        const bollardRingGeo = new THREE.TorusGeometry(L.rBollard * 1.04, 0.014, 6, 14);
        const ropeWrapGeo = wrapRibbonOnSurface(
            () => L.rBollard * 0.99,
            0.055,
            0.22,
            { turns: 3.2, samples: 40, thickness: 0.018, width: 0.024, embed: 0.004, profile: 'round' }
        );

        const bollardPts = [
            [-stringerOffset, stringerOffset, 'l'],
            [stringerOffset, stringerOffset, 'r']
        ];
        for (const [bx, bz, tag] of bollardPts) {
            const bol = markNamedPart(makeMesh(`dock_bollard_${tag}`, bollardGeo, matBeam));
            bol.position.set(bx, 0, bz);
            const ring = makeMesh(`dock_bollard_ring_${tag}`, bollardRingGeo, matIron);
            ring.position.set(bx, bollardH - 0.05, bz);
            ring.rotation.x = Math.PI * 0.5;
            const wrap = makeMesh(`dock_bollard_rope_${tag}`, ropeWrapGeo, matRope);
            wrap.position.set(bx, 0, bz);
            animGroup.add(bol, ring, wrap);
        }
        bollardGeo.dispose();
        bollardRingGeo.dispose();
        ropeWrapGeo.dispose();

        const cleatPts2D = [
            [-0.11, 0.045],
            [0.11, 0.045],
            [0.085, 0.020],
            [0.032, 0.020],
            [0.038, -0.022],
            [-0.038, -0.022],
            [-0.032, 0.020],
            [-0.085, 0.020]
        ];
        const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cleatPts2D, 0.042, 0.006, { axis: 'x', cornerRadius: 0.006 }));
        const cleatBaseGeo = makeRoundedBox(0.064, 0.016, 0.14, 0.005, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * (L.halfW - 0.055);
            const cz = 0.72;
            const base = makeMesh(`dock_cleat_base_${tag}`, cleatBaseGeo, matIron);
            base.position.set(cx, L.curbH - 0.006, cz);
            const horn = markNamedPart(makeMesh(`dock_cleat_${tag}`, cleatGeo, matIron));
            horn.position.set(cx, L.curbH + 0.022, cz);
            animGroup.add(base, horn);
        }
        cleatGeo.dispose();
        cleatBaseGeo.dispose();

        const coilPts = [];
        const coilSteps = 34;
        for (let i = 0; i <= coilSteps; i++) {
            const t = i / coilSteps;
            const ang = t * Math.PI * 2 * 2.65;
            const rCoil = 0.045 + t * 0.088;
            coilPts.push([Math.cos(ang) * rCoil, 0.016 + (1 - t) * 0.012, Math.sin(ang) * rCoil]);
        }
        const ropeCoilGeo = makeTaperedTube(coilPts, 0.016, 36, 7, { profile: 'round' });
        const ropeCoil = markNamedPart(makeMesh('dock_rope_coil', ropeCoilGeo, matRope));
        ropeCoil.position.set(stringerOffset - 0.24, -0.004, stringerOffset - 0.22);
        animGroup.add(ropeCoil);
        ropeCoilGeo.dispose();
    }

    if (hasLantern) {
        const lx = -0.82;
        const lz = L.backEdgeZ + 0.14;
        const lPostGeo = makeRoundedBox(0.118, L.lanternPostH + 0.06, 0.118, 0.015, 2, L.smooth);
        const lPost = markNamedPart(makeMesh('lantern_post', lPostGeo, matBeam));
        lPost.position.set(lx, L.lanternPostH * 0.5 - 0.03, lz);

        const lCapGeo = makeLatheProfile([
            [0, 0],
            [0.082, 0],
            [0.086, 0.024],
            [0.062, 0.062],
            [0, 0.088]
        ], 4);
        const lCap = makeMesh('lantern_post_cap', lCapGeo, matBrass);
        lCap.position.set(lx, L.lanternPostH + 0.006, lz);
        lCap.rotation.y = Math.PI * 0.25;

        const lBaseBand = makeMesh('lantern_post_band', bakeConvexEdgeHighlight(makeRoundedBox(0.136, 0.044, 0.136, 0.008, 1, 2.8)), matIron);
        lBaseBand.position.set(lx, 0.10, lz);
        animGroup.add(lPost, lCap, lBaseBand);
        lPostGeo.dispose();
        lCapGeo.dispose();

        const armPts = [
            [lx + 0.04, L.lanternPostH - 0.14, lz],
            [lx + 0.16, L.lanternPostH - 0.02, lz + 0.08],
            [lx + 0.30, L.lanternPostH + 0.03, lz + 0.16],
            [lx + 0.34, L.lanternPostH - 0.06, lz + 0.18]
        ];
        const armGeo = makeTaperedTube(armPts, [0.022, 0.018, 0.016, 0.014], 16, 8, { profile: 'round' });
        const armMesh = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matIron));
        animGroup.add(armMesh);
        armGeo.dispose();

        makeStrutBetween(
            'lantern_bracket_brace',
            [lx + 0.04, L.lanternPostH - 0.34, lz],
            [lx + 0.22, L.lanternPostH - 0.01, lz + 0.12],
            0.013,
            matIron,
            { embed: 0.015, radialSeg: 6, parent: animGroup }
        );

        const hx = lx + 0.34;
        const hz = lz + 0.18;
        const hy = L.lanternPostH - 0.21;
        const rLantern = 0.082;

        const lanternRoofGeo = makeLatheProfile([
            [0, 0.14],
            [0.026, 0.14],
            [0.032, 0.115],
            [rLantern * 1.25, 0.075],
            [rLantern * 1.32, 0.058],
            [0, 0.058]
        ], 10);
        const lanternRoof = markNamedPart(makeMesh('lantern_hood', lanternRoofGeo, matBrass));
        lanternRoof.position.set(hx, hy, hz);

        const lanternBaseGeo = makeLatheProfile([
            [0, -0.105],
            [rLantern * 0.72, -0.105],
            [rLantern * 1.15, -0.075],
            [rLantern * 1.05, -0.055],
            [0, -0.055]
        ], 10);
        const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matBrass);
        lanternBase.position.set(hx, hy, hz);

        const glassGeo = makeLatheProfile([
            [0, -0.056],
            [rLantern * 0.88, -0.056],
            [rLantern * 0.96, 0.0],
            [rLantern * 0.88, 0.060],
            [0, 0.060]
        ], 10);
        const lanternGlass = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
        lanternGlass.position.set(hx, hy, hz);

        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
        flameGeo.scale(0.82, 1.38, 0.82);
        const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
        lanternFlame.position.set(hx, hy - 0.004, hz);

        animGroup.add(lanternRoof, lanternBase, lanternGlass, lanternFlame);
        lanternRoofGeo.dispose();
        lanternBaseGeo.dispose();
        glassGeo.dispose();
        flameGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci + 0.5) * Math.PI * 0.5;
            const gx = hx + Math.cos(ang) * (rLantern * 1.06);
            const gz = hz + Math.sin(ang) * (rLantern * 1.06);
            makeStrutBetween(
                `lantern_cage_bar_${ci + 1}`,
                [gx, hy - 0.068, gz],
                [gx, hy + 0.068, gz],
                0.008,
                matIron,
                { embed: 0.008, radialSeg: 6, parent: animGroup }
            );
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_dock', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_dock', 'modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_dock', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_dock_main_x',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.09, 0],
        halfExtents: [1.0, 0.10, L.halfW],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_dock_branch_z',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.09, L.frontEdgeZ + L.branchLen * 0.5],
        halfExtents: [L.halfW, 0.10, L.branchLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_dock_pilings',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.pilingDepth * 0.5 - 0.05, 0.10],
        halfExtents: [0.92, L.pilingDepth * 0.5, 0.88],
        layer: 'architecture'
    });
    if (hasBackRailing) {
        addCollider({
            name: 'col_dock_back_railing',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.railingH * 0.5, L.backEdgeZ + 0.14],
            halfExtents: [0.97, L.railingH * 0.5, 0.07],
            layer: 'architecture'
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
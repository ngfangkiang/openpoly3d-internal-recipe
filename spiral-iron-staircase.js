// Asset: spiral_iron_staircase | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked Victorian wrought-iron spiral staircase with helical handrail, scrollwork & crowned newel lantern.
export const meta = {
    id: 'spiral_iron_staircase',
    name: 'Spiral Iron Staircase',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'vertical_traversal', 'tiling_architecture'],
    sceneTags: ['staircase', 'spiral', 'iron', 'modular', 'victorian', 'architecture', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_iron', options: ['victorian_iron', 'verdigris_bronze', 'foundry_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        turnStyle: { type: 'select', group: 'proportion', default: 'full_360', options: ['three_quarter_270', 'full_360'] },
        hasOrnateScrollwork: { type: 'boolean', group: 'structure', default: true },
        hasNewelLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Victorian Cast-Iron Spiral',
            values: { colorway: 'victorian_iron', accentColor: '', stairHeight: 3.0, turnStyle: 'full_360', hasOrnateScrollwork: true, hasNewelLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Foundry Stair',
            values: { colorway: 'foundry_steel', accentColor: '', stairHeight: 2.6, turnStyle: 'three_quarter_270', hasOrnateScrollwork: false, hasNewelLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Tall Gallery Spiral',
            values: { colorway: 'victorian_iron', accentColor: '#E5B45B', stairHeight: 3.6, turnStyle: 'full_360', hasOrnateScrollwork: true, hasNewelLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Night Spiral',
            values: { colorway: 'victorian_iron', accentColor: '#FF9E2C', stairHeight: 3.2, turnStyle: 'three_quarter_270', hasOrnateScrollwork: true, hasNewelLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Verdigris Minimalist Spiral',
            values: { colorway: 'verdigris_bronze', accentColor: '#5EEAD4', stairHeight: 3.0, turnStyle: 'full_360', hasOrnateScrollwork: false, hasNewelLantern: true, nightMode: false }
        }
    },
    relatedAssets: ['victorian_iron_balcony', 'modular_mezzanine_catwalk', 'cast_iron_arch_doorway', 'ornate_gallery_balustrade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_iron', 'verdigris_bronze', 'foundry_steel'], 'victorian_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 2.6, 3.6, 3.0);
    const turnStyle = pick(options.turnStyle, ['three_quarter_270', 'full_360'], 'full_360');
    const hasOrnateScrollwork = options.hasOrnateScrollwork !== undefined ? Boolean(options.hasOrnateScrollwork) : true;
    const hasNewelLantern = options.hasNewelLantern !== undefined ? Boolean(options.hasNewelLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, turnStyle, hasOrnateScrollwork, hasNewelLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        victorian_iron: { iron: '#353C46', brass: '#D4A24C', stone: '#6A727E', wood: '#7A4E2D', glass: '#B9E2F5', glow: '#FF9E2C' },
        verdigris_bronze: { iron: '#3A5A54', brass: '#C79B52', stone: '#7C827D', wood: '#6E4A30', glass: '#A7E8DF', glow: '#FFB84D' },
        foundry_steel: { iron: '#4B5460', brass: '#B8C4D0', stone: '#58606B', wood: '#5E422C', glass: '#9FD4EE', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isFullTurn = turnStyle === 'full_360';
    const stepCount = isFullTurn ? 14 : 11;
    const totalSweepRad = isFullTurn ? Math.PI * 1.92 : Math.PI * 1.44;
    const landingSpanRad = Math.PI * 0.34;
    const plinthH = 0.06;
    const deckTopY = 0.082;
    const railH = 0.94;
    const columnTopY = stairHeight + railH + 0.16;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        plinthH,
        deckTopY,
        stairHeight,
        stepCount,
        totalSweepRad,
        landingSpanRad,
        startAngleRad: -Math.PI * 0.5,
        rColumn: 0.105,
        rTreadInner: 0.092,
        rTreadOuter: 0.895,
        rBaluster: 0.855,
        rHandrail: 0.865,
        rHandrailTube: 0.030,
        rMidrailTube: 0.014,
        treadThick: 0.044,
        railH,
        columnTopY,
        risePerStep: (stairHeight - deckTopY - 0.04) / (stepCount + 1)
    });

    const polarXZ = (r, ang) => [r * Math.cos(ang), -r * Math.sin(ang)];

    const matIron = makeMat('mat_stair_iron', 'primary_surface', {
        color: pal.iron,
        roughness: clamp(roleProfile.roughnessLadder?.metal, 0.30, 0.38, 0.34),
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal',
        aoYRange: [0, L.columnTopY]
    });
    const matBrass = makeMat('mat_stair_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoYRange: [0, L.columnTopY]
    });
    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.stairHeight]
    });
    const matWood = makeMat('mat_stair_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood',
        aoYRange: [0, L.columnTopY]
    });
    const matGlass = makeMat('mat_stair_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
    });
    const matGlow = makeMat('mat_stair_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_foundry_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FOUNDRY NO. 1889', w * 0.5, h * 0.38, w - 36);
        ctx.font = 'bold 22px monospace';
        ctx.fillStyle = '#B8C4D0';
        ctx.fillText('CAST IRON WORKS', w * 0.5, h * 0.70, w - 36);
    }, { width: 512, height: 192, roughness: 0.38, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_wood) matByName.mat_stair_wood.color.set(p.wood);
        if (matByName.mat_stair_glass) matByName.mat_stair_glass.color.set(p.glass);
        if (matByName.mat_stair_glow) {
            matByName.mat_stair_glow.color.set(g);
            setDayEmissive(matByName.mat_stair_glow, g, 0.30);
            setNightEmissive(matByName.mat_stair_glow, g, 1.65);
        }
    });

    // 1. Modular 2.000m x 2.000m Base Plinth & Floor Deck (flat X/Z mating faces)
    const plinth = markNamedPart(makeMesh(
        'stair_base_plinth',
        makeRoundedBox(L.tileW, L.plinthH, L.tileD, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matIron
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const floorDeck = markNamedPart(makeMesh(
        'stair_stone_deck',
        makeRoundedBox(1.88, 0.032, 1.88, 0.012, 1, 2.5),
        matStone
    ));
    floorDeck.position.set(0, L.deckTopY - 0.016, 0);
    animGroup.add(floorDeck);

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.024, 0.18, 0.008, 1, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.024, 0.016], [0.016, 0.024], [0, 0.024]], 6);
    const corners = [[-0.82, -0.82], [0.82, -0.82], [-0.82, 0.82], [0.82, 0.82]];
    for (let c = 0; c < corners.length; c++) {
        const [cx, cz] = corners[c];
        const plate = makeMesh(`base_corner_plate_${c + 1}`, plateGeo, matIron);
        plate.position.set(cx, L.deckTopY + 0.004, cz);
        const bolt = makeMesh(`base_corner_bolt_${c + 1}`, boltGeo, matBrass);
        bolt.position.set(cx, L.deckTopY + 0.014, cz);
        animGroup.add(plate, bolt);
    }
    plateGeo.dispose();
    boltGeo.dispose();

    const plaqueBase = markNamedPart(makeMesh(
        'foundry_plaque_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.022, 0.16, 0.006, 1, 2.5)),
        matBrass
    ));
    plaqueBase.position.set(0, L.deckTopY + 0.006, 0.84);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('foundry_plaque_decal', plaqueBase, plaqueDecalMat, [0.38, 0.13], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Sculpted Central Cast-Iron Newel Column & Base Rosette
    const colSegs = lodSeg(14, 10);
    const colProfile = [
        [0, L.plinthH],
        [0.34, L.plinthH],
        [0.34, 0.095],
        [0.29, 0.125],
        [0.20, 0.165],
        [0.165, 0.24],
        [0.135, 0.30],
        [L.rColumn, 0.36],
        [L.rColumn, L.stairHeight * 0.45],
        [0.132, L.stairHeight * 0.47],
        [0.132, L.stairHeight * 0.50],
        [L.rColumn, L.stairHeight * 0.52],
        [L.rColumn, L.stairHeight - 0.14],
        [0.145, L.stairHeight - 0.06],
        [0.145, L.stairHeight + 0.05],
        [L.rColumn, L.stairHeight + 0.12],
        [L.rColumn, L.columnTopY - 0.12],
        [0.148, L.columnTopY - 0.05],
        [0.155, L.columnTopY],
        [0, L.columnTopY]
    ];
    const centerColumn = markNamedPart(makeMesh(
        'central_newel_column',
        bakeConvexEdgeHighlight(makeLatheProfile(colProfile, colSegs)),
        matIron
    ));
    animGroup.add(centerColumn);

    const ringGeo = new THREE.TorusGeometry(0.126, 0.014, 6, colSegs);
    ringGeo.rotateX(Math.PI * 0.5);
    for (const [ri, ry] of [[1, 0.33], [2, L.stairHeight * 0.485], [3, L.stairHeight + 0.06], [4, L.columnTopY - 0.04]]) {
        const ring = makeMesh(`column_brass_ring_${ri}`, ringGeo, matBrass);
        ring.position.set(0, ry, 0);
        animGroup.add(ring);
    }
    ringGeo.dispose();

    const rosetteBoltGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.022, 6);
    for (let b = 0; b < 6; b++) {
        const ba = (b / 6) * Math.PI * 2;
        const [bx, bz] = polarXZ(0.275, ba);
        const rb = makeMesh(`rosette_stud_${b + 1}`, rosetteBoltGeo, matBrass);
        rb.position.set(bx, 0.118, bz);
        animGroup.add(rb);
    }
    rosetteBoltGeo.dispose();

    // 3. Spiral Wedge Treads, Inlays, Balusters & Scrollwork
    const dAngle = L.totalSweepRad / L.stepCount;
    const halfSpan = dAngle * 0.56;
    const treadPts = [
        [L.rTreadInner, -0.055],
        [L.rTreadOuter * Math.cos(halfSpan), -L.rTreadOuter * Math.sin(halfSpan)],
        [L.rTreadOuter, 0],
        [L.rTreadOuter * Math.cos(halfSpan), L.rTreadOuter * Math.sin(halfSpan)],
        [L.rTreadInner, 0.055]
    ];
    const treadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(treadPts, L.treadThick, 0.007, {
        axis: 'y', cornerRadius: 0.012, bevelSegments: 2
    }));

    const inlayHalfSpan = halfSpan * 0.78;
    const inlayPts = [
        [0.19, -0.042],
        [0.82 * Math.cos(inlayHalfSpan), -0.82 * Math.sin(inlayHalfSpan)],
        [0.835, 0],
        [0.82 * Math.cos(inlayHalfSpan), 0.82 * Math.sin(inlayHalfSpan)],
        [0.19, 0.042]
    ];
    const inlayGeo = makeBeveledExtrude(inlayPts, 0.014, 0.004, {
        axis: 'y', cornerRadius: 0.010, bevelSegments: 1
    });

    const balSegs = lodSeg(8, 6);
    const balusterGeo = makeLatheProfile([
        [0, -0.025],
        [0.030, -0.025],
        [0.030, 0.035],
        [0.016, 0.075],
        [0.014, L.railH * 0.44],
        [0.026, L.railH * 0.50],
        [0.014, L.railH * 0.56],
        [0.015, L.railH - 0.06],
        [0.026, L.railH - 0.02],
        [0.022, L.railH + 0.025],
        [0, L.railH + 0.025]
    ], balSegs);

    const scrollRingGeo = new THREE.TorusGeometry(0.082, 0.011, 6, 12);
    const stepLightGeo = new THREE.SphereGeometry(0.016, 8, 6);

    const railPoints = [];
    const midRailPoints = [];

    for (let i = 0; i < L.stepCount; i++) {
        const ang = L.startAngleRad + i * dAngle;
        const yStep = L.deckTopY + (i + 1) * L.risePerStep;

        const tread = makeMesh(`stair_tread_${i + 1}`, treadGeo, matIron);
        tread.position.set(0, yStep, 0);
        tread.rotation.y = ang;
        animGroup.add(tread);

        const inlay = makeMesh(`stair_tread_inlay_${i + 1}`, inlayGeo, matWood);
        inlay.position.set(0, yStep + L.treadThick * 0.5 + 0.005, 0);
        inlay.rotation.y = ang;
        animGroup.add(inlay);

        const [bx, bz] = polarXZ(L.rBaluster, ang);
        const baluster = makeMesh(`stair_baluster_${i + 1}`, balusterGeo, matIron);
        baluster.position.set(bx, yStep + L.treadThick * 0.5, bz);
        animGroup.add(baluster);

        const [rx, rz] = polarXZ(L.rHandrail, ang);
        railPoints.push([rx, yStep + L.treadThick * 0.5 + L.railH, rz]);
        midRailPoints.push([rx, yStep + L.treadThick * 0.5 + L.railH * 0.50, rz]);

        if (hasOrnateScrollwork) {
            const [cx, cz] = polarXZ(L.rColumn - 0.01, ang);
            const [ox, oz] = polarXZ(0.72, ang);
            makeStrutBetween(
                `tread_gusset_${i + 1}`,
                [cx, Math.max(L.deckTopY + 0.02, yStep - 0.24), cz],
                [ox, yStep - 0.012, oz],
                [0.018, 0.013],
                matIron,
                { embed: 0.02, radialSeg: 6, parent: animGroup }
            );

            if (i < L.stepCount - 1) {
                const midAng = ang + dAngle * 0.5;
                const midY = yStep + L.risePerStep * 0.5 + L.treadThick * 0.5 + L.railH * 0.74;
                const [sx, sz] = polarXZ(L.rBaluster, midAng);
                const scroll = makeMesh(`balustrade_scroll_${i + 1}`, scrollRingGeo, matBrass);
                scroll.position.set(sx, midY, sz);
                scroll.rotation.y = midAng + Math.PI * 0.5;
                animGroup.add(scroll);
            }
        }

        if (i % 2 === 1) {
            const [lx, lz] = polarXZ(0.81, ang);
            const stud = makeMesh(`step_guide_stud_${i + 1}`, stepLightGeo, matGlow, false);
            stud.position.set(lx, yStep + L.treadThick * 0.5 + 0.008, lz);
            animGroup.add(stud);
        }
    }

    treadGeo.dispose();
    inlayGeo.dispose();
    scrollRingGeo.dispose();
    stepLightGeo.dispose();

    // 4. Top Landing Platform & Corbel Supports
    const landingCenterAng = L.startAngleRad + L.totalSweepRad + L.landingSpanRad * 0.35;
    const landHalf = L.landingSpanRad * 0.55;
    const rLanding = 0.93;
    const landingPts = [
        [L.rTreadInner, -0.07],
        [rLanding * Math.cos(landHalf), -rLanding * Math.sin(landHalf)],
        [rLanding, -rLanding * Math.sin(landHalf * 0.35)],
        [rLanding, rLanding * Math.sin(landHalf * 0.35)],
        [rLanding * Math.cos(landHalf), rLanding * Math.sin(landHalf)],
        [L.rTreadInner, 0.07]
    ];
    const landingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(landingPts, 0.064, 0.009, {
        axis: 'y', cornerRadius: 0.014, bevelSegments: 2
    }));
    const topLanding = markNamedPart(makeMesh('stair_top_landing', landingGeo, matIron));
    topLanding.position.set(0, L.stairHeight - 0.032, 0);
    topLanding.rotation.y = landingCenterAng;
    animGroup.add(topLanding);
    landingGeo.dispose();

    const landInlayPts = [
        [0.19, -0.055],
        [0.85 * Math.cos(landHalf * 0.82), -0.85 * Math.sin(landHalf * 0.82)],
        [0.86, 0],
        [0.85 * Math.cos(landHalf * 0.82), 0.85 * Math.sin(landHalf * 0.82)],
        [0.19, 0.055]
    ];
    const landInlay = makeMesh(
        'stair_landing_inlay',
        makeBeveledExtrude(landInlayPts, 0.016, 0.004, { axis: 'y', cornerRadius: 0.010, bevelSegments: 1 }),
        matWood
    );
    landInlay.position.set(0, L.stairHeight + 0.006, 0);
    landInlay.rotation.y = landingCenterAng;
    animGroup.add(landInlay);

    for (const [ci, aOff] of [[1, -landHalf * 0.58], [2, landHalf * 0.58]]) {
        const ca = landingCenterAng + aOff;
        const [pAx, pAz] = polarXZ(L.rColumn - 0.01, ca);
        const [pBx, pBz] = polarXZ(0.78, ca);
        makeStrutBetween(
            `landing_corbel_${ci}`,
            [pAx, L.stairHeight - 0.44, pAz],
            [pBx, L.stairHeight - 0.04, pBz],
            [0.026, 0.018],
            matIron,
            { embed: 0.02, radialSeg: 8, parent: animGroup }
        );
    }

    // Extend handrail smoothly onto landing edge
    const landRailStartAng = landingCenterAng - landHalf * 0.72;
    const landRailEndAng = landingCenterAng + landHalf * 0.72;
    const [lr1x, lr1z] = polarXZ(L.rHandrail, landRailStartAng);
    const [lr2x, lr2z] = polarXZ(L.rHandrail, landingCenterAng);
    const [lr3x, lr3z] = polarXZ(L.rHandrail, landRailEndAng);

    railPoints.push([lr1x, L.stairHeight + L.railH, lr1z]);
    midRailPoints.push([lr1x, L.stairHeight + L.railH * 0.50, lr1z]);

    if (hasOrnateScrollwork) {
        railPoints.push([lr2x, L.stairHeight + L.railH, lr2z], [lr3x, L.stairHeight + L.railH, lr3z]);
        midRailPoints.push([lr2x, L.stairHeight + L.railH * 0.50, lr2z], [lr3x, L.stairHeight + L.railH * 0.50, lr3z]);

        for (const [li, lang] of [[1, landRailStartAng], [2, landingCenterAng], [3, landRailEndAng]]) {
            const [lbx, lbz] = polarXZ(L.rBaluster, lang);
            const lBal = makeMesh(`landing_baluster_${li}`, balusterGeo, matIron);
            lBal.position.set(lbx, L.stairHeight, lbz);
            animGroup.add(lBal);
        }
    }
    balusterGeo.dispose();

    // 5. Starter Newel Post & Continuous Helical Handrail
    const [nx, nz] = polarXZ(L.rHandrail, L.startAngleRad);
    const starterH = L.deckTopY + L.risePerStep + L.treadThick * 0.5 + L.railH + 0.08;
    const starterNewel = markNamedPart(makeMesh(
        'entry_starter_newel',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.plinthH],
            [0.085, L.plinthH],
            [0.085, 0.12],
            [0.052, 0.18],
            [0.042, 0.28],
            [0.036, starterH - 0.14],
            [0.050, starterH - 0.08],
            [0.032, starterH - 0.04],
            [0.056, starterH + 0.01],
            [0.048, starterH + 0.05],
            [0, starterH + 0.075]
        ], lodSeg(12, 8))),
        matIron
    ));
    starterNewel.position.set(nx, 0, nz);
    animGroup.add(starterNewel);

    const starterCap = makeMesh(
        'entry_newel_brass_ball',
        new THREE.SphereGeometry(0.054, 10, 8),
        matBrass
    );
    starterCap.position.set(nx, starterH + 0.035, nz);
    animGroup.add(starterCap);

    const helicalHandrail = markNamedPart(makeMesh(
        'helical_handrail',
        makeTaperedTube(railPoints, L.rHandrailTube, lodSeg(44, 30), lodSeg(10, 8), {
            profile: 'round', capEnds: true
        }),
        matWood
    ));
    animGroup.add(helicalHandrail);

    const helicalMidrail = markNamedPart(makeMesh(
        'helical_safety_midrail',
        makeTaperedTube(midRailPoints, L.rMidrailTube, lodSeg(40, 26), lodSeg(8, 6), {
            profile: 'round', capEnds: true
        }),
        matIron
    ));
    animGroup.add(helicalMidrail);

    // 6. Central Newel Crown: Victorian Lantern OR Turned Brass Finial
    if (hasNewelLantern) {
        const lanBaseY = L.columnTopY - 0.015;
        const lanternBase = markNamedPart(makeMesh(
            'newel_lantern_base',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, lanBaseY],
                [0.14, lanBaseY],
                [0.12, lanBaseY + 0.05],
                [0.155, lanBaseY + 0.09],
                [0.145, lanBaseY + 0.12],
                [0, lanBaseY + 0.12]
            ], lodSeg(12, 8))),
            matIron
        ));
        animGroup.add(lanternBase);

        const glassBotY = lanBaseY + 0.11;
        const glassTopY = glassBotY + 0.28;
        const lanternGlass = markNamedPart(makeMesh(
            'newel_lantern_glass',
            makeLatheProfile([
                [0, glassBotY],
                [0.105, glassBotY],
                [0.132, glassBotY + 0.14],
                [0.118, glassTopY],
                [0, glassTopY]
            ], lodSeg(12, 8)),
            matGlass,
            false
        ));
        animGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh(
            'newel_lantern_flame_core',
            makeFaceted(new THREE.OctahedronGeometry(0.052, 1)),
            matGlow,
            false
        ));
        lanternCore.position.set(0, (glassBotY + glassTopY) * 0.5, 0);
        animGroup.add(lanternCore);

        for (let r = 0; r < 4; r++) {
            const ra = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
            const [r1x, r1z] = polarXZ(0.125, ra);
            const [r2x, r2z] = polarXZ(0.145, ra);
            makeStrutBetween(
                `lantern_rib_${r + 1}`,
                [r1x, glassBotY - 0.01, r1z],
                [r2x, glassTopY + 0.02, r2z],
                [0.012, 0.011],
                matIron,
                { embed: 0.015, radialSeg: 6, parent: animGroup }
            );
        }

        const lanternCap = markNamedPart(makeMesh(
            'newel_lantern_cap',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, glassTopY - 0.01],
                [0.185, glassTopY - 0.01],
                [0.175, glassTopY + 0.03],
                [0.11, glassTopY + 0.10],
                [0.045, glassTopY + 0.17],
                [0.028, glassTopY + 0.22],
                [0.014, glassTopY + 0.29],
                [0, glassTopY + 0.32]
            ], lodSeg(12, 8))),
            matBrass
        ));
        animGroup.add(lanternCap);
    } else {
        const finY = L.columnTopY - 0.015;
        const finial = markNamedPart(makeMesh(
            'newel_brass_finial',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, finY],
                [0.135, finY],
                [0.11, finY + 0.04],
                [0.068, finY + 0.08],
                [0.105, finY + 0.15],
                [0.085, finY + 0.24],
                [0.032, finY + 0.31],
                [0, finY + 0.35]
            ], lodSeg(12, 8))),
            matBrass
        ));
        animGroup.add(finial);
    }

    // 7. Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('entry_port', animGroup, [0, L.deckTopY, 0.98], [0, 0, 0], { accepts: ['modular_wall'] });
    const [exX, exZ] = polarXZ(0.95, landingCenterAng);
    addSocket('exit_port', animGroup, [exX, L.stairHeight, exZ], [0, landingCenterAng, 0], { accepts: ['modular_wall'] });

    addCollider({
        name: 'col_stair_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [1.0, L.deckTopY * 0.5, 1.0],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_column',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.columnTopY * 0.5, 0],
        radius: 0.16,
        height: L.columnTopY,
        axis: 'y',
        layer: 'architecture'
    });
    addAutoCollider(animGroup, { name: 'col_stair_envelope', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
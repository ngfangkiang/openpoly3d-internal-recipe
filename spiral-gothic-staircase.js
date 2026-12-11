// Asset: spiral_gothic_staircase | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Helical stone treads, carved gothic newel column, wrought-iron balustrade, and lancet entry arch.

export const meta = {
    id: 'spiral_gothic_staircase',
    name: 'Spiral Gothic Staircase',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['vertical_traversal', 'gothic_architecture', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['staircase', 'spiral', 'gothic', 'victorian', 'tower', 'architecture', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_slate', options: ['cathedral_slate', 'obsidian_abbey', 'limestone_cloister'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stepCount: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        hasCandelabraAndArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cathedral Spiral', values: { colorway: 'cathedral_slate', accentColor: '', stepCount: 14, hasCandelabraAndArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Crypt Steps', values: { colorway: 'cathedral_slate', accentColor: '', stepCount: 10, hasCandelabraAndArch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Belfry Ascent', values: { colorway: 'obsidian_abbey', accentColor: '', stepCount: 18, hasCandelabraAndArch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Candlelit Midnight', values: { colorway: 'obsidian_abbey', accentColor: '#FF9E2C', stepCount: 16, hasCandelabraAndArch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Cloister Stair', values: { colorway: 'limestone_cloister', accentColor: '#00E5FF', stepCount: 12, hasCandelabraAndArch: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gothic_rose_window_wall', 'victorian_wrought_iron_chandelier', 'gothic_gargoyle_pedestal', 'victorian_archway_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_slate', 'obsidian_abbey', 'limestone_cloister'], 'cathedral_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stepCount = clampInt(options.stepCount, 10, 18, 14);
    const hasCandelabraAndArch = options.hasCandelabraAndArch !== undefined ? Boolean(options.hasCandelabraAndArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stepCount, hasCandelabraAndArch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_slate: { stone: '#6E7684', trim: '#4D5462', runner: '#8C2D3B', iron: '#313742', brass: '#D4A24C', wax: '#F2E7D3', glow: '#FF9E2C' },
        obsidian_abbey: { stone: '#494E5A', trim: '#333842', runner: '#6B2C5C', iron: '#262B34', brass: '#C99642', wax: '#EDE1CC', glow: '#FF8A2B' },
        limestone_cloister: { stone: '#B9AE9A', trim: '#8F8472', runner: '#2E5470', iron: '#3A404A', brass: '#D8AC52', wax: '#F7EFE0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stepRise = 0.25 * S;
    const plinthH = 0.28 * S;
    const totalRise = stepCount * stepRise;
    const landingTopY = plinthH + totalRise + 0.04 * S;
    const colTopY = landingTopY + 1.18 * S;
    const finialTopY = colTopY + (hasCandelabraAndArch ? 0.68 * S : 0.36 * S);

    const L = strictLayout({
        S,
        stepCount,
        hasCandelabraAndArch,
        rPlinth: 1.98 * S,
        rPlinthUpper: 1.78 * S,
        plinthH,
        rCol: 0.34 * S,
        rInner: 0.28 * S,
        rOuter: 1.46 * S,
        rRail: 1.37 * S,
        rHandrail: 0.036 * S,
        stepRise,
        treadH: 0.12 * S,
        dAng: 0.42,
        startAng: -Math.PI * 0.5,
        railH: 0.92 * S,
        totalRise,
        landingTopY,
        colTopY,
        finialTopY,
        archZ: 1.62 * S,
        archHalfW: 0.64 * S,
        archSpringY: plinthH + 1.88 * S,
        archApexY: plinthH + 2.58 * S
    });

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04
    });
    const matRunner = makeMat('mat_gothic_runner', 'cloth_accent', {
        color: pal.runner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWax = makeMat('mat_gothic_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.46, metalness: 0.02
    });
    const matFlame = makeMat('mat_gothic_flame', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_runner) matByName.mat_gothic_runner.color.set(p.runner);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_flame) {
            matByName.mat_gothic_flame.color.set(g);
            setDayEmissive(matByName.mat_gothic_flame, g, 0.28);
            setNightEmissive(matByName.mat_gothic_flame, g, 1.55);
        }
    });

    const polarXZ = (r, ang) => [r * Math.cos(ang), -r * Math.sin(ang)];

    // 1. Stepped Octagonal-Circular Gothic Plinth
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.54],
        [L.rPlinth - 0.06 * S, L.plinthH * 0.64],
        [L.rPlinthUpper, L.plinthH * 0.64],
        [L.rPlinthUpper, L.plinthH - 0.02 * S],
        [L.rPlinthUpper - 0.04 * S, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(16, 12), null, 38);
    const plinth = markNamedPart(makeMesh('stair_plinth_base', plinthGeo, matTrim));
    animGroup.add(plinth);
    plinthGeo.dispose();

    const plinthTopSlabGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rOuter + 0.14 * S, L.plinthH - 0.01 * S],
        [L.rOuter + 0.14 * S, L.plinthH + 0.026 * S],
        [L.rOuter + 0.11 * S, L.plinthH + 0.036 * S],
        [0, L.plinthH + 0.036 * S]
    ], lodSeg(16, 12), null, 35);
    const plinthTopSlab = makeMesh('stair_plinth_inlay', plinthTopSlabGeo, matStone);
    animGroup.add(plinthTopSlab);
    plinthTopSlabGeo.dispose();

    // 2. Central Carved Gothic Newel Column + Helical Ribbon Trim + Finial
    const colBaseY = L.plinthH - 0.02 * S;
    const colGeo = makeLatheProfile([
        [0, colBaseY],
        [L.rCol + 0.14 * S, colBaseY],
        [L.rCol + 0.14 * S, colBaseY + 0.14 * S],
        [L.rCol + 0.08 * S, colBaseY + 0.24 * S],
        [L.rCol, colBaseY + 0.34 * S],
        [L.rCol * 0.96, L.colTopY - 0.38 * S],
        [L.rCol + 0.06 * S, L.colTopY - 0.26 * S],
        [L.rCol + 0.13 * S, L.colTopY - 0.10 * S],
        [L.rCol + 0.16 * S, L.colTopY],
        [L.rCol + 0.10 * S, L.colTopY + 0.08 * S],
        [0, L.colTopY + 0.08 * S]
    ], lodSeg(16, 12), null, 32);
    const centralColumn = markNamedPart(makeMesh('gothic_newel_column', colGeo, matStone));
    animGroup.add(centralColumn);
    colGeo.dispose();

    const ringGeo = makeLatheProfile([
        [L.rCol - 0.02 * S, -0.055 * S],
        [L.rCol + 0.048 * S, -0.045 * S],
        [L.rCol + 0.062 * S, 0],
        [L.rCol + 0.048 * S, 0.045 * S],
        [L.rCol - 0.02 * S, 0.055 * S]
    ], lodSeg(16, 12), null, 30);
    for (let ri = 1; ri <= 2; ri++) {
        const ring = makeMesh(`column_astragal_ring_${ri}`, ringGeo, matTrim);
        ring.position.set(0, colBaseY + (L.colTopY - colBaseY) * (ri * 0.34), 0);
        animGroup.add(ring);
    }
    ringGeo.dispose();

    const spiralTrimGeo = wrapRibbonOnSurface(L.rCol * 0.985, colBaseY + 0.42 * S, L.colTopY - 0.38 * S, {
        turns: L.stepCount * L.dAng / (Math.PI * 2),
        samples: lodSeg(48, 28),
        thickness: 0.026 * S,
        width: 0.058 * S,
        embed: 0.010 * S,
        startDeg: -90,
        profile: 'strap'
    });
    const spiralTrim = markNamedPart(makeMesh('column_helical_carving', spiralTrimGeo, matTrim));
    animGroup.add(spiralTrim);
    spiralTrimGeo.dispose();

    const spireBaseY = L.colTopY + 0.06 * S;
    const spireGeo = makeLatheProfile([
        [0, spireBaseY],
        [L.rCol * 0.82, spireBaseY],
        [L.rCol * 0.62, spireBaseY + 0.14 * S],
        [L.rCol * 0.34, spireBaseY + 0.28 * S],
        [0.04 * S, L.finialTopY - 0.04 * S],
        [0, L.finialTopY]
    ], lodSeg(10, 8), null, 36);
    const spireCap = markNamedPart(makeMesh('column_gothic_finial', spireGeo, matTrim));
    animGroup.add(spireCap);
    spireGeo.dispose();

    if (L.hasCandelabraAndArch) {
        const finialOrb = makeMesh('finial_brass_orb', makeLatheProfile([
            [0, -0.06 * S], [0.075 * S, -0.02 * S], [0.08 * S, 0.02 * S], [0, 0.07 * S]
        ], lodSeg(12, 8)), matBrass);
        finialOrb.position.set(0, L.finialTopY - 0.02 * S, 0);
        animGroup.add(finialOrb);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `finial_crossbar_${sgn > 0 ? 'l' : 'r'}`,
                [0, L.finialTopY - 0.08 * S, 0],
                [sgn * 0.22 * S, L.finialTopY - 0.08 * S, 0],
                0.018 * S, matIron, { parent: animGroup, embed: 0.015 * S }
            );
        }
    }

    // 3. Helical Cantilevered Stone Steps + Carpet Runner Pads + Under-Step Corbels + Balusters
    const halfArc = L.dAng * 0.58;
    const wIn = Math.max(0.08 * S, L.rInner * Math.tan(halfArc));
    const wOut = L.rOuter * Math.tan(halfArc);
    const stepPts = [
        [L.rInner, -wIn],
        [L.rOuter, -wOut],
        [L.rOuter, wOut],
        [L.rInner, wIn]
    ];
    const stepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stepPts, L.treadH, 0.014 * S, {
        axis: 'y', cornerRadius: 0.018 * S, cornerSegments: 2, bevelSegments: 1
    }));

    const padIn = L.rCol + 0.14 * S;
    const padOut = L.rOuter - 0.24 * S;
    const padArc = L.dAng * 0.34;
    const padGeo = makeBeveledExtrude([
        [padIn, -padIn * Math.tan(padArc)],
        [padOut, -padOut * Math.tan(padArc)],
        [padOut, padOut * Math.tan(padArc)],
        [padIn, padIn * Math.tan(padArc)]
    ], 0.022 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 1 });

    const corbelGeo = makeBeveledExtrude([
        [L.rInner, 0.01 * S],
        [L.rOuter * 0.72, 0.01 * S],
        [L.rOuter * 0.42, -0.14 * S],
        [L.rInner, -0.18 * S]
    ], 0.11 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 });

    const brassRodGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, (padOut - padIn) * 0.94, lodSeg(8, 6));
    brassRodGeo.rotateZ(Math.PI * 0.5);

    const railPts = [];
    const midRailPts = [];

    for (let i = 0; i < L.stepCount; i++) {
        const ang = L.startAng + i * L.dAng;
        const stepTopY = L.plinthH + (i + 1) * L.stepRise;
        const stepMidY = stepTopY - L.treadH * 0.5;
        const tiltJitter = (rand() - 0.5) * 0.014;

        const stepMesh = makeMesh(`spiral_step_${i + 1}`, stepGeo, matStone);
        stepMesh.position.set(0, stepMidY, 0);
        stepMesh.rotation.set(0, ang, tiltJitter);
        if (i === 0 || i === L.stepCount - 1) markNamedPart(stepMesh);
        animGroup.add(stepMesh);

        const padMesh = makeMesh(`step_runner_pad_${i + 1}`, padGeo, matRunner);
        padMesh.position.set(0, stepTopY + 0.008 * S, 0);
        padMesh.rotation.y = ang;
        animGroup.add(padMesh);

        const rodMesh = makeMesh(`step_brass_rod_${i + 1}`, brassRodGeo, matBrass);
        const [rx, rz] = polarXZ((padIn + padOut) * 0.5, ang - L.dAng * 0.24);
        rodMesh.position.set(rx, stepTopY + 0.016 * S, rz);
        rodMesh.rotation.y = ang - L.dAng * 0.24;
        animGroup.add(rodMesh);

        const corbel = makeMesh(`step_corbel_${i + 1}`, corbelGeo, matTrim);
        corbel.position.set(0, stepTopY - L.treadH + 0.008 * S, 0);
        corbel.rotation.y = ang;
        animGroup.add(corbel);

        const [bx, bz] = polarXZ(L.rRail, ang);
        const railTopY = stepTopY + L.railH;
        railPts.push([bx, railTopY, bz]);
        midRailPts.push([bx, stepTopY + L.railH * 0.48, bz]);

        makeStrutBetween(
            `baluster_post_${i + 1}`,
            [bx, stepTopY - 0.02 * S, bz],
            [bx, railTopY + 0.01 * S, bz],
            [0.022 * S, 0.018 * S],
            matIron,
            { parent: animGroup, embed: 0.018 * S, radialSeg: lodSeg(8, 6) }
        );

        if (i > 0 && i % 2 === 0) {
            const prevAng = L.startAng + (i - 1) * L.dAng;
            const prevTopY = L.plinthH + i * L.stepRise;
            const [px, pz] = polarXZ(L.rRail, prevAng);
            makeStrutBetween(
                `balustrade_brace_${i}`,
                [px, prevTopY + L.railH * 0.22, pz],
                [bx, stepTopY + L.railH * 0.78, bz],
                0.013 * S,
                matIron,
                { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
            );
        }
    }
    stepGeo.dispose();
    padGeo.dispose();
    corbelGeo.dispose();
    brassRodGeo.dispose();

    // 4. Upper Cantilevered Gothic Landing Balcony
    const landStartAng = L.startAng + (L.stepCount - 0.45) * L.dAng;
    const landSpan = L.dAng * 2.15;
    const landMidAng = landStartAng + landSpan * 0.5;
    const landPts = [[L.rInner, -L.rInner * Math.tan(landSpan * 0.5)]];
    for (let k = 0; k <= 6; k++) {
        const a = -landSpan * 0.5 + (k / 6) * landSpan;
        landPts.push([(L.rOuter + 0.10 * S) * Math.cos(a), (L.rOuter + 0.10 * S) * Math.sin(a)]);
    }
    landPts.push([L.rInner, L.rInner * Math.tan(landSpan * 0.5)]);
    const landingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(landPts, 0.18 * S, 0.016 * S, {
        axis: 'y', cornerRadius: 0.020 * S, cornerSegments: 2, bevelSegments: 1
    }));
    const upperLanding = markNamedPart(makeMesh('upper_landing_deck', landingGeo, matStone));
    upperLanding.position.set(0, L.landingTopY - 0.09 * S, 0);
    upperLanding.rotation.y = landMidAng;
    animGroup.add(upperLanding);
    landingGeo.dispose();

    const landCorbelGeo = makeBeveledExtrude([
        [L.rInner, 0.02 * S],
        [L.rOuter * 0.88, 0.02 * S],
        [L.rOuter * 0.55, -0.34 * S],
        [L.rInner, -0.52 * S]
    ], 0.16 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 });
    for (const [ci, cOff] of [[1, -0.32], [2, 0.32]]) {
        const lc = makeMesh(`landing_buttress_corbel_${ci}`, landCorbelGeo, matTrim);
        lc.position.set(0, L.landingTopY - 0.18 * S, 0);
        lc.rotation.y = landMidAng + cOff * landSpan;
        animGroup.add(lc);
    }
    landCorbelGeo.dispose();

    for (let k = 1; k <= 3; k++) {
        const a = landStartAng + (k / 3) * landSpan;
        const [lx, lz] = polarXZ(L.rOuter + 0.01 * S, a);
        const topRailY = L.landingTopY + L.railH;
        railPts.push([lx, topRailY, lz]);
        midRailPts.push([lx, L.landingTopY + L.railH * 0.48, lz]);
        makeStrutBetween(
            `landing_baluster_${k}`,
            [lx, L.landingTopY - 0.02 * S, lz],
            [lx, topRailY + 0.01 * S, lz],
            [0.024 * S, 0.020 * S],
            matIron,
            { parent: animGroup, embed: 0.018 * S, radialSeg: lodSeg(8, 6) }
        );
    }

    // Continuous Helical Wrought-Iron Handrail + Mid-Rail
    const mainRailGeo = makeTaperedTube(railPts, L.rHandrail, lodSeg(L.stepCount * 4, 28), lodSeg(10, 6), {
        profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true
    });
    const mainRail = markNamedPart(makeMesh('helical_iron_handrail', mainRailGeo, matIron));
    animGroup.add(mainRail);
    mainRailGeo.dispose();

    const midRailGeo = makeTaperedTube(midRailPts, L.rHandrail * 0.56, lodSeg(L.stepCount * 3, 24), lodSeg(8, 6), {
        profile: 'round', normalHint: [0, 1, 0], capEnds: true
    });
    const midRail = makeMesh('helical_iron_midrail', midRailGeo, matIron);
    animGroup.add(midRail);
    midRailGeo.dispose();

    // 5. Entry Newel Post + Gothic Lantern at Bottom of Stairs (Asymmetric Focal Anchor)
    const [nx, nz] = polarXZ(L.rRail + 0.02 * S, L.startAng - 0.16);
    const newelPedestalGeo = makeRoundedBox(0.22 * S, 1.06 * S, 0.22 * S, 0.026 * S, 2, 2.5, 0.90);
    const newelPedestal = markNamedPart(makeMesh('entry_newel_pedestal', newelPedestalGeo, matTrim));
    newelPedestal.position.set(nx, L.plinthH + 0.53 * S, nz);
    animGroup.add(newelPedestal);
    newelPedestalGeo.dispose();

    const lanternBaseY = L.plinthH + 1.06 * S;
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.11 * S, 0.05 * S], [0.02 * S, 0.18 * S], [0, 0.20 * S]
    ], 8, null, 35);
    const lanternBase = makeMesh('entry_lantern_base', makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.016 * S, 1, 2.6), matIron);
    lanternBase.position.set(nx, lanternBaseY + 0.02 * S, nz);
    const lanternGlow = markNamedPart(makeMesh('entry_lantern_flame', makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)), matFlame, false));
    lanternGlow.position.set(nx, lanternBaseY + 0.15 * S, nz);
    const lanternCap = makeMesh('entry_lantern_cap', lanternCapGeo, matIron);
    lanternCap.position.set(nx, lanternBaseY + 0.23 * S, nz);
    animGroup.add(lanternBase, lanternGlow, lanternCap);
    for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI * 0.5) + Math.PI * 0.25;
        const rx = nx + Math.cos(a) * 0.082 * S;
        const rz = nz + Math.sin(a) * 0.082 * S;
        makeStrutBetween(`entry_lantern_rib_${k + 1}`, [rx, lanternBaseY + 0.02 * S, rz], [rx, lanternBaseY + 0.25 * S, rz], 0.011 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    }
    lanternCapGeo.dispose();

    // 6. Optional Gothic Pointed-Arch Entry Portal + Column Candelabra Sconces
    if (L.hasCandelabraAndArch) {
        const pilasterH = L.archSpringY - L.plinthH + 0.04 * S;
        const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, pilasterH, 0.24 * S, 0.024 * S, 2, 2.5, 0.94));
        const pilasterBaseGeo = makeRoundedBox(0.30 * S, 0.20 * S, 0.30 * S, 0.024 * S, 1, 2.6);
        const pilasterCapGeo = makeRoundedBox(0.30 * S, 0.14 * S, 0.30 * S, 0.022 * S, 1, 2.6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.archHalfW;
            const pil = markNamedPart(makeMesh(`gothic_arch_pilaster_${tag}`, pilasterGeo, matStone));
            pil.position.set(px, L.plinthH + pilasterH * 0.5 - 0.02 * S, L.archZ);
            const pb = makeMesh(`gothic_arch_base_${tag}`, pilasterBaseGeo, matTrim);
            pb.position.set(px, L.plinthH + 0.09 * S, L.archZ);
            const pc = makeMesh(`gothic_arch_cap_${tag}`, pilasterCapGeo, matTrim);
            pc.position.set(px, L.archSpringY - 0.02 * S, L.archZ);
            animGroup.add(pil, pb, pc);

            // Pointed lancet arch rib from spring to apex
            const ribPts = [];
            for (let s = 0; s <= 6; s++) {
                const t = s / 6;
                const ax = sgn * L.archHalfW * (1 - t);
                const ay = L.archSpringY + (L.archApexY - L.archSpringY) * Math.sin(t * Math.PI * 0.5) + 0.08 * S * Math.sin(t * Math.PI);
                ribPts.push([ax, ay, L.archZ]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.11 * S, 0.095 * S, 0.085 * S], lodSeg(14, 10), lodSeg(8, 6), {
                profile: 'rect', squareness: 0.72, normalHint: [0, 0, 1], capEnds: true
            });
            const ribMesh = markNamedPart(makeMesh(`gothic_lancet_rib_${tag}`, ribGeo, matTrim));
            animGroup.add(ribMesh);
            ribGeo.dispose();
        }
        pilasterGeo.dispose();
        pilasterBaseGeo.dispose();
        pilasterCapGeo.dispose();

        // Keystone plaque + 512px Heraldic Gothic Medallion Decal
        const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.16 * S, 0.20 * S], [0.16 * S, 0.20 * S], [0.11 * S, -0.18 * S], [-0.11 * S, -0.18 * S]
        ], 0.28 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.018 * S }));
        const keystone = markNamedPart(makeMesh('gothic_arch_keystone', keystoneGeo, matStone));
        keystone.position.set(0, L.archApexY + 0.04 * S, L.archZ);
        animGroup.add(keystone);
        keystoneGeo.dispose();

        const crestMat = makeCanvasDecal('mat_gothic_crest', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
                bgColor: pal.trim, primaryColor: pal.brass, accentColor: pal.runner
            });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
        mountSurfaceDecal('gothic_keystone_crest', keystone, crestMat, [0.22 * S, 0.22 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
        });

        // Asymmetric Column Candelabra Sconces (staggered heights for 360-degree storytelling)
        const sconceSpecs = [
            { idx: 1, y: L.plinthH + L.totalRise * 0.36, ang: L.startAng + 2.2 },
            { idx: 2, y: L.plinthH + L.totalRise * 0.72, ang: L.startAng + 4.8 }
        ];
        const candleGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.030 * S, 0.14 * S], [0.024 * S, 0.15 * S], [0, 0.15 * S]
        ], 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0));

        for (const sc of sconceSpecs) {
            const [cx0, cz0] = polarXZ(L.rCol - 0.02 * S, sc.ang);
            const [cx1, cz1] = polarXZ(L.rCol + 0.28 * S, sc.ang);
            makeStrutBetween(`sconce_arm_${sc.idx}`, [cx0, sc.y, cz0], [cx1, sc.y + 0.08 * S, cz1], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            const cup = makeMesh(`sconce_cup_${sc.idx}`, makeLatheProfile([[0, 0], [0.06 * S, 0.02 * S], [0.05 * S, 0.05 * S], [0, 0.05 * S]], 8), matBrass);
            cup.position.set(cx1, sc.y + 0.06 * S, cz1);
            const candle = makeMesh(`sconce_candle_${sc.idx}`, candleGeo, matWax);
            candle.position.set(cx1, sc.y + 0.10 * S, cz1);
            const flame = makeMesh(`sconce_flame_${sc.idx}`, flameGeo, matFlame, false);
            flame.position.set(cx1, sc.y + 0.28 * S, cz1);
            animGroup.add(cup, candle, flame);
        }
        candleGeo.dispose();
        flameGeo.dispose();
    }

    // 7. Standardized Sockets & Analytical Colliders
    const [landSockX, landSockZ] = polarXZ(L.rOuter * 0.64, landMidAng);
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.036 * S, L.rOuter + 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('upper_landing', animGroup, [landSockX, L.landingTopY, landSockZ], [0, landMidAng, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinth, { name: 'col_stair_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_stair_column',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.plinthH + (L.colTopY - L.plinthH) * 0.5, 0],
        radius: L.rCol + 0.06 * S,
        height: L.colTopY - L.plinthH,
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
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
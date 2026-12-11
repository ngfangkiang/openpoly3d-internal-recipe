// Asset: spiral_ribbon_stairs | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Sculptural architectural spiral ribbon staircase with continuous helical balustrades, cantilevered wedge treads, and configurable atrium core.

export const meta = {
    id: 'spiral_ribbon_stairs',
    name: 'Spiral Ribbon Stairs',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['architecture', 'stairs', 'spiral', 'ribbon', 'gallery', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_brass', options: ['travertine_brass', 'obsidian_cyan', 'terracotta_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairTurns: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        coreStyle: { type: 'select', group: 'structure', default: 'open_atrium', options: ['open_atrium', 'sculpted_column', 'glass_lantern'] },
        hasGalleryAccents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Travertine Open Atrium', values: { colorway: 'travertine_brass', accentColor: '', stairTurns: 1.0, coreStyle: 'open_atrium', hasGalleryAccents: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Column Spiral', values: { colorway: 'terracotta_oak', accentColor: '', stairTurns: 0.75, coreStyle: 'sculpted_column', hasGalleryAccents: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Glass Lantern', values: { colorway: 'travertine_brass', accentColor: '', stairTurns: 1.25, coreStyle: 'glass_lantern', hasGalleryAccents: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Night Gallery', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', stairTurns: 1.05, coreStyle: 'glass_lantern', hasGalleryAccents: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Terracotta Sculpted Core', values: { colorway: 'terracotta_oak', accentColor: '#FF9E2C', stairTurns: 0.9, coreStyle: 'sculpted_column', hasGalleryAccents: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['curved_gallery_balcony', 'sculptural_atrium_skylight', 'terrazzo_museum_bench', 'brass_floor_uplight_bollard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_brass', 'obsidian_cyan', 'terracotta_oak'], 'travertine_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairTurns = clamp(options.stairTurns, 0.75, 1.25, 1.0);
    const coreStyle = pick(options.coreStyle, ['open_atrium', 'sculpted_column', 'glass_lantern'], 'open_atrium');
    const hasGalleryAccents = options.hasGalleryAccents !== undefined ? Boolean(options.hasGalleryAccents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stairTurns, coreStyle, hasGalleryAccents, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_brass: { ribbon: '#EFE7DA', tread: '#8C5D38', plinth: '#3D434D', deck: '#DDD5C7', metal: '#D4A24C', foliage: '#4E9A4A', glow: '#FF9E2C' },
        obsidian_cyan: { ribbon: '#323946', tread: '#C6CDD8', plinth: '#232832', deck: '#454E5E', metal: '#B8C4D0', foliage: '#3B8C6E', glow: '#00E5FF' },
        terracotta_oak: { ribbon: '#C86D51', tread: '#B47D48', plinth: '#6B5D52', deck: '#E4D8C6', metal: '#C29248', foliage: '#5A9446', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stepCount = Math.round(18 * stairTurns);
    const totalAngle = Math.PI * 2 * stairTurns;
    const startAngle = -Math.PI * 0.5;
    const endAngle = startAngle + totalAngle;
    const landingArc = 0.62;

    const L = strictLayout({
        S,
        stepCount,
        totalAngle,
        startAngle,
        endAngle,
        landingArc,
        rPlinthOuter: 2.38 * S,
        rPlinthInner: 2.18 * S,
        plinthBaseH: 0.18 * S,
        plinthTopH: 0.10 * S,
        plinthTopY: 0.28 * S,
        rInner: 0.68 * S,
        rOuter: 1.78 * S,
        rMid: 1.23 * S,
        totalRise: (3.15 + 1.05 * stairTurns) * S,
        treadThick: 0.08 * S,
        outerRibbonH: 1.04 * S,
        outerRibbonThick: 0.13 * S,
        innerRibbonH: 0.90 * S,
        innerRibbonThick: 0.11 * S,
        railLift: 0.095 * S,
        rColumn: 0.42 * S,
        rLantern: 0.46 * S,
        landingThick: 0.15 * S
    });

    const stepRise = L.totalRise / L.stepCount;
    const landingY = L.plinthTopY + L.totalRise;

    const matRibbon = makeMat('mat_stair_ribbon', 'primary_surface', { color: pal.ribbon, roughness: 0.80, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matTread = makeMat('mat_stair_tread', 'wood_natural', { color: pal.tread, roughness: 0.72, metalness: 0.03 });
    const matPlinth = makeMat('mat_stair_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.03 });
    const matDeck = makeMat('mat_stair_deck', 'stone_mineral', { color: pal.deck, roughness: 0.82, metalness: 0.02 });
    const matMetal = makeMat('mat_stair_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matFoliage = makeMat('mat_stair_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.78, metalness: 0.02 });
    const matGlass = makeMat('mat_stair_glass', 'glass_clear', {
        color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_stair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stair_ribbon) matByName.mat_stair_ribbon.color.set(p.ribbon);
        if (matByName.mat_stair_tread) matByName.mat_stair_tread.color.set(p.tread);
        if (matByName.mat_stair_plinth) matByName.mat_stair_plinth.color.set(p.plinth);
        if (matByName.mat_stair_deck) matByName.mat_stair_deck.color.set(p.deck);
        if (matByName.mat_stair_metal) matByName.mat_stair_metal.color.set(p.metal);
        if (matByName.mat_stair_foliage) matByName.mat_stair_foliage.color.set(p.foliage);
        if (matByName.mat_stair_glow) {
            matByName.mat_stair_glow.color.set(g);
            setDayEmissive(matByName.mat_stair_glow, g, 0.28);
            setNightEmissive(matByName.mat_stair_glow, g, 1.65);
        }
    });

    const helixPt = (r, ang, y) => [r * Math.cos(ang), y, -r * Math.sin(ang)];

    // 1. Stepped circular architectural plinth
    const plinthBaseGeo = makeLatheProfile([
        [0, 0], [L.rPlinthOuter, 0], [L.rPlinthOuter, L.plinthBaseH - 0.03 * S],
        [L.rPlinthOuter - 0.03 * S, L.plinthBaseH], [0, L.plinthBaseH]
    ], 36);
    const plinthBase = markNamedPart(makeMesh('stair_plinth_base', plinthBaseGeo, matPlinth));
    animGroup.add(plinthBase);
    plinthBaseGeo.dispose();

    const plinthStageGeo = makeLatheProfile([
        [0, L.plinthBaseH - 0.015 * S], [L.rPlinthInner, L.plinthBaseH - 0.015 * S],
        [L.rPlinthInner, L.plinthTopY - 0.02 * S], [L.rPlinthInner - 0.02 * S, L.plinthTopY], [0, L.plinthTopY]
    ], 36);
    const plinthStage = markNamedPart(makeMesh('stair_plinth_stage', plinthStageGeo, matDeck));
    animGroup.add(plinthStage);
    plinthStageGeo.dispose();

    const inlayRingGeo = new THREE.TorusGeometry(L.rPlinthInner - 0.08 * S, 0.018 * S, 8, 40);
    inlayRingGeo.rotateX(Math.PI * 0.5);
    const inlayRing = makeMesh('stair_plinth_brass_inlay', inlayRingGeo, matMetal);
    inlayRing.position.set(0, L.plinthTopY + 0.006 * S, 0);
    animGroup.add(inlayRing);
    inlayRingGeo.dispose();

    // 2. Sculpted helical ribbon balustrades (outer + inner) via makeLoftSurface
    const ribbonProfile = [
        [-0.5, -0.34], [-0.42, -0.5], [0.42, -0.5], [0.5, -0.34],
        [0.5, 0.34], [0.42, 0.5], [-0.42, 0.5], [-0.5, 0.34]
    ];

    const outerRibbonPts = [];
    const outerRibbonStations = [];
    const innerRibbonPts = [];
    const innerRibbonStations = [];
    const outerRailPts = [];
    const innerRailPts = [];
    const spinePts = [];
    const ledPts = [];

    const samples = 44;
    const totalRibbonSpan = L.totalAngle + L.landingArc;
    for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const ang = L.startAngle + u * totalRibbonSpan;
        const climbU = Math.min(1, (u * totalRibbonSpan) / L.totalAngle);
        const stepY = L.plinthTopY + climbU * L.totalRise;
        const startBlend = Math.min(1, u / 0.08);
        const hOuter = L.outerRibbonH * (0.76 + 0.24 * startBlend);
        const hInner = L.innerRibbonH * (0.78 + 0.22 * startBlend);
        const yOuterCenter = Math.max(L.plinthTopY + hOuter * 0.5 - 0.03 * S, stepY + hOuter * 0.32);
        const yInnerCenter = Math.max(L.plinthTopY + hInner * 0.5 - 0.03 * S, stepY + hInner * 0.30);

        outerRibbonPts.push(helixPt(L.rOuter, ang, yOuterCenter));
        outerRibbonStations.push({ t: u, profile: ribbonProfile, scaleX: hOuter, scaleY: L.outerRibbonThick });

        innerRibbonPts.push(helixPt(L.rInner, ang, yInnerCenter));
        innerRibbonStations.push({ t: u, profile: ribbonProfile, scaleX: hInner, scaleY: L.innerRibbonThick });

        outerRailPts.push(helixPt(L.rOuter, ang, yOuterCenter + hOuter * 0.5 + L.railLift));
        innerRailPts.push(helixPt(L.rInner, ang, yInnerCenter + hInner * 0.5 + L.railLift));

        if (u * totalRibbonSpan <= L.totalAngle + 0.04) {
            spinePts.push(helixPt(L.rMid, ang, Math.max(L.plinthTopY + 0.04 * S, stepY - 0.13 * S)));
            ledPts.push(helixPt(L.rOuter - L.outerRibbonThick * 0.5 - 0.018 * S, ang, stepY + 0.12 * S));
        }
    }

    const outerRibbonGeo = bakeConvexEdgeHighlight(makeLoftSurface(outerRibbonPts, outerRibbonStations, {
        tubularSeg: 48, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: false
    }));
    animGroup.add(markNamedPart(makeMesh('stair_outer_ribbon', outerRibbonGeo, matRibbon)));
    outerRibbonGeo.dispose();

    const innerRibbonGeo = bakeConvexEdgeHighlight(makeLoftSurface(innerRibbonPts, innerRibbonStations, {
        tubularSeg: 48, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: false
    }));
    animGroup.add(markNamedPart(makeMesh('stair_inner_ribbon', innerRibbonGeo, matRibbon)));
    innerRibbonGeo.dispose();

    const outerRailGeo = makeTaperedTube(outerRailPts, 0.034 * S, 42, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('stair_outer_handrail', outerRailGeo, matMetal)));
    outerRailGeo.dispose();

    const innerRailGeo = makeTaperedTube(innerRailPts, 0.030 * S, 42, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('stair_inner_handrail', innerRailGeo, matMetal)));
    innerRailGeo.dispose();

    const spineGeo = makeTaperedTube(spinePts, 0.16 * S, 36, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('stair_helical_spine', spineGeo, matPlinth)));
    spineGeo.dispose();

    const ledGeo = makeTaperedTube(ledPts, 0.020 * S, 36, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('stair_cove_led_strip', ledGeo, matGlow, false)));
    ledGeo.dispose();

    // Handrail stanchion pins bridging ribbon crest to brass handrail
    for (let si = 1; si < samples; si += 5) {
        const u = si / samples;
        const ang = L.startAngle + u * totalRibbonSpan;
        const climbU = Math.min(1, (u * totalRibbonSpan) / L.totalAngle);
        const stepY = L.plinthTopY + climbU * L.totalRise;
        const startBlend = Math.min(1, u / 0.08);
        const hOuter = L.outerRibbonH * (0.76 + 0.24 * startBlend);
        const hInner = L.innerRibbonH * (0.78 + 0.22 * startBlend);
        const yOuterTop = Math.max(L.plinthTopY + hOuter * 0.5 - 0.03 * S, stepY + hOuter * 0.32) + hOuter * 0.5;
        const yInnerTop = Math.max(L.plinthTopY + hInner * 0.5 - 0.03 * S, stepY + hInner * 0.30) + hInner * 0.5;

        makeStrutBetween(`outer_stanchion_${si}`, helixPt(L.rOuter, ang, yOuterTop - 0.02 * S), helixPt(L.rOuter, ang, yOuterTop + L.railLift), 0.016 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`inner_stanchion_${si}`, helixPt(L.rInner, ang, yInnerTop - 0.02 * S), helixPt(L.rInner, ang, yInnerTop + L.railLift), 0.014 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
    }

    // 3. Individual sculpted wedge treads + brass anti-slip nosing strips
    const dAng = L.totalAngle / L.stepCount;
    const halfSpan = dAng * 0.54;
    const rTreadIn = L.rInner - 0.015 * S;
    const rTreadOut = L.rOuter + 0.015 * S;
    const wIn = Math.max(0.16 * S, 2 * rTreadIn * Math.sin(halfSpan));
    const wOut = Math.max(0.34 * S, 2 * rTreadOut * Math.sin(halfSpan));

    const treadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [rTreadIn, -wIn * 0.5],
        [rTreadOut, -wOut * 0.5],
        [rTreadOut, wOut * 0.5],
        [rTreadIn, wIn * 0.5]
    ], L.treadThick, 0.012 * S, { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }));

    const nosingLen = (rTreadOut - rTreadIn) - 0.14 * S;
    const nosingGeo = makeRoundedBox(nosingLen, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.5);

    for (let i = 0; i < L.stepCount; i++) {
        const ang = L.startAngle + (i + 0.5) * dAng;
        const ty = L.plinthTopY + (i + 1) * stepRise - L.treadThick * 0.5;
        const tread = makeMesh(`stair_tread_${i + 1}`, treadGeo, matTread);
        tread.position.set(0, ty, 0);
        tread.rotation.y = ang;
        animGroup.add(tread);

        const noseAng = ang - halfSpan * 0.72;
        const nosing = makeMesh(`stair_nosing_${i + 1}`, nosingGeo, matMetal);
        const nosePos = helixPt(L.rMid, noseAng, ty + L.treadThick * 0.5 + 0.004 * S);
        nosing.position.set(nosePos[0], nosePos[1], nosePos[2]);
        nosing.rotation.y = noseAng;
        animGroup.add(nosing);
    }
    treadGeo.dispose();
    nosingGeo.dispose();

    // Entry starter threshold step seated on plinth
    const startStepPts = [];
    const startFan0 = L.startAngle - 0.24;
    const startFan1 = L.startAngle + dAng * 0.35;
    for (let k = 0; k <= 6; k++) {
        const a = startFan0 + (k / 6) * (startFan1 - startFan0);
        startStepPts.push([L.rOuter * Math.cos(a), L.rOuter * Math.sin(a)]);
    }
    for (let k = 6; k >= 0; k--) {
        const a = startFan0 + (k / 6) * (startFan1 - startFan0);
        startStepPts.push([L.rInner * Math.cos(a), L.rInner * Math.sin(a)]);
    }
    const starterGeo = makeBeveledExtrude(startStepPts, stepRise * 0.72, 0.014 * S, { axis: 'y', cornerRadius: 0.03 * S });
    const starterMesh = markNamedPart(makeMesh('stair_entry_threshold', starterGeo, matDeck));
    starterMesh.position.set(0, L.plinthTopY + stepRise * 0.32, 0);
    animGroup.add(starterMesh);
    starterGeo.dispose();

    // 4. Sculpted upper landing balcony deck + structural rear tie-columns
    const landingPts = [];
    const landSegs = 8;
    for (let k = 0; k <= landSegs; k++) {
        const a = L.endAngle - 0.06 + (k / landSegs) * (L.landingArc + 0.08);
        landingPts.push([(L.rOuter + 0.06 * S) * Math.cos(a), (L.rOuter + 0.06 * S) * Math.sin(a)]);
    }
    for (let k = landSegs; k >= 0; k--) {
        const a = L.endAngle - 0.06 + (k / landSegs) * (L.landingArc + 0.08);
        landingPts.push([(L.rInner - 0.04 * S) * Math.cos(a), (L.rInner - 0.04 * S) * Math.sin(a)]);
    }
    const landingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(landingPts, L.landingThick, 0.018 * S, { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const landingMesh = markNamedPart(makeMesh('stair_upper_landing', landingGeo, matDeck));
    landingMesh.position.set(0, landingY - L.landingThick * 0.5, 0);
    animGroup.add(landingMesh);
    landingGeo.dispose();

    // End parapet cap rail closing the landing edge
    const landEndAng = L.endAngle + L.landingArc;
    const endRailY = landingY + L.outerRibbonH * 0.82;
    makeStrutBetween('landing_end_rail', helixPt(L.rInner, landEndAng, endRailY), helixPt(L.rOuter, landEndAng, endRailY), 0.032 * S, matMetal, { parent: animGroup, embed: 0.03 * S });

    // Twin slender architectural landing support columns anchored to plinth
    for (const [ci, frac] of [[1, 0.25], [2, 0.85]]) {
        const colAng = L.endAngle + L.landingArc * frac;
        const pBot = helixPt(L.rOuter - 0.14 * S, colAng, L.plinthTopY - 0.02 * S);
        const pTop = helixPt(L.rOuter - 0.14 * S, colAng, landingY - L.landingThick * 0.35);
        makeStrutBetween(`landing_support_col_${ci}`, pBot, pTop, [0.065 * S, 0.052 * S], matPlinth, { parent: animGroup, embed: 0.025 * S });
        const footCollar = makeMesh(`landing_col_foot_${ci}`, makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.08 * S], [0, 0.09 * S]], 12), matMetal);
        footCollar.position.set(pBot[0], L.plinthTopY - 0.008 * S, pBot[2]);
        animGroup.add(footCollar);
    }

    // 5. Configurable Center Core Structure (`coreStyle`)
    const coreTopY = landingY + 0.55 * S;
    if (coreStyle === 'sculpted_column') {
        const colGeo = makeLatheProfile([
            [0, L.plinthTopY - 0.02 * S],
            [L.rColumn * 1.28, L.plinthTopY - 0.02 * S],
            [L.rColumn * 1.24, L.plinthTopY + 0.22 * S],
            [L.rColumn * 0.96, L.plinthTopY + 0.38 * S],
            [L.rColumn * 0.88, coreTopY - 0.28 * S],
            [L.rColumn * 1.18, coreTopY - 0.10 * S],
            [L.rColumn * 1.12, coreTopY],
            [0, coreTopY]
        ], 20);
        animGroup.add(markNamedPart(makeMesh('stair_central_column', colGeo, matPlinth)));
        colGeo.dispose();

        for (let ri = 0; ri < 4; ri++) {
            const ry = L.plinthTopY + 0.55 * S + ri * ((coreTopY - L.plinthTopY - 0.95 * S) / 3);
            const ringGeo = new THREE.TorusGeometry(L.rColumn * 0.94, 0.032 * S, 8, 24);
            ringGeo.rotateX(Math.PI * 0.5);
            const ring = makeMesh(`core_brass_ring_${ri + 1}`, ringGeo, matMetal);
            ring.position.set(0, ry, 0);
            animGroup.add(ring);
            ringGeo.dispose();
        }
    } else if (coreStyle === 'glass_lantern') {
        const lanternBaseGeo = makeLatheProfile([
            [0, L.plinthTopY - 0.02 * S], [L.rLantern * 1.15, L.plinthTopY - 0.02 * S],
            [L.rLantern * 1.05, L.plinthTopY + 0.24 * S], [0, L.plinthTopY + 0.24 * S]
        ], 20);
        animGroup.add(markNamedPart(makeMesh('lantern_core_base', lanternBaseGeo, matPlinth)));
        lanternBaseGeo.dispose();

        const lanternCapGeo = makeLatheProfile([
            [0, coreTopY - 0.18 * S], [L.rLantern * 1.12, coreTopY - 0.18 * S],
            [L.rLantern * 1.04, coreTopY], [0, coreTopY]
        ], 20);
        animGroup.add(markNamedPart(makeMesh('lantern_core_cap', lanternCapGeo, matMetal)));
        lanternCapGeo.dispose();

        const sleeveH = coreTopY - L.plinthTopY - 0.36 * S;
        const sleeveGeo = new THREE.CylinderGeometry(L.rLantern * 0.92, L.rLantern * 0.92, sleeveH, 20, 1, false);
        const sleeve = markNamedPart(makeMesh('lantern_glass_sleeve', sleeveGeo, matGlass, false));
        sleeve.position.set(0, L.plinthTopY + 0.22 * S + sleeveH * 0.5, 0);
        animGroup.add(sleeve);
        sleeveGeo.dispose();

        const rodGeo = new THREE.CylinderGeometry(0.065 * S, 0.065 * S, sleeveH - 0.08 * S, 10);
        const lightRod = markNamedPart(makeMesh('lantern_emissive_core', rodGeo, matGlow, false));
        lightRod.position.set(0, L.plinthTopY + 0.22 * S + sleeveH * 0.5, 0);
        animGroup.add(lightRod);
        rodGeo.dispose();

        for (let fi = 0; fi < 4; fi++) {
            const fang = fi * Math.PI * 0.5 + 0.4;
            makeStrutBetween(`lantern_mullion_${fi + 1}`,
                helixPt(L.rLantern * 0.96, fang, L.plinthTopY + 0.20 * S),
                helixPt(L.rLantern * 0.96, fang, coreTopY - 0.14 * S),
                0.018 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
        }
    } else {
        // Open Atrium centerpiece floor medallion
        const eyeGeo = makeLatheProfile([
            [0, L.plinthTopY - 0.005 * S], [L.rInner * 0.72, L.plinthTopY - 0.005 * S],
            [L.rInner * 0.68, L.plinthTopY + 0.045 * S], [0, L.plinthTopY + 0.055 * S]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('atrium_center_medallion', eyeGeo, matMetal)));
        eyeGeo.dispose();
    }

    // 6. Four perimeter architectural uplight bollards
    const bolGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.075 * S, 0.34 * S], [0, 0.36 * S]], 12);
    const lensGeo = new THREE.SphereGeometry(0.055 * S, 8, 6);
    for (let bi = 0; bi < 4; bi++) {
        const bAng = -Math.PI * 0.22 + bi * Math.PI * 0.5;
        const bPos = helixPt(L.rPlinthInner - 0.20 * S, bAng, L.plinthTopY - 0.015 * S);
        const bol = makeMesh(`plinth_uplight_bollard_${bi + 1}`, bolGeo, matPlinth);
        bol.position.set(bPos[0], bPos[1], bPos[2]);
        animGroup.add(bol);
        const lens = makeMesh(`plinth_uplight_lens_${bi + 1}`, lensGeo, matGlow, false);
        lens.position.set(bPos[0], bPos[1] + 0.36 * S, bPos[2]);
        animGroup.add(lens);
    }
    bolGeo.dispose();
    lensGeo.dispose();

    // 7. Hero Asymmetric Gallery Accents: Sculptural Planter + Architectural Info Lectern
    if (hasGalleryAccents) {
        const pPos = helixPt(L.rPlinthInner - 0.42 * S, -Math.PI * 0.80, L.plinthTopY - 0.015 * S);
        const potGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.32 * S, 0.28 * S], [0.28 * S, 0.36 * S], [0, 0.34 * S]
        ], 16);
        const pot = markNamedPart(makeMesh('gallery_planter_pot', potGeo, matRibbon));
        pot.position.set(pPos[0], pPos[1], pPos[2]);
        animGroup.add(pot);
        potGeo.dispose();

        makeStrutBetween('gallery_planter_trunk', [pPos[0], pPos[1] + 0.30 * S, pPos[2]], [pPos[0] + 0.04 * S, pPos[1] + 0.92 * S, pPos[2] - 0.02 * S], [0.045 * S, 0.028 * S], matTread, { parent: animGroup, embed: 0.03 * S });
        const puffGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.1 });
        for (const [ci, dx, dy, dz, sc] of [[1, 0.04, 0.96, -0.02, 1.0], [2, -0.10, 0.84, 0.08, 0.78], [3, 0.16, 0.86, 0.06, 0.74]]) {
            const puff = makeMesh(`gallery_planter_canopy_${ci}`, puffGeo, matFoliage);
            puff.position.set(pPos[0] + dx * S, pPos[1] + dy * S, pPos[2] + dz * S);
            puff.scale.setScalar(sc);
            animGroup.add(puff);
        }
        puffGeo.dispose();

        // Architectural gallery lectern with 512px blueprint plaque
        const lecPos = helixPt(L.rPlinthInner - 0.34 * S, -Math.PI * 0.30, L.plinthTopY - 0.015 * S);
        const lecStand = markNamedPart(makeMesh('gallery_info_stand', makeRoundedBox(0.12 * S, 0.96 * S, 0.12 * S, 0.02 * S, 1, 2.5), matPlinth));
        lecStand.position.set(lecPos[0], lecPos[1] + 0.48 * S, lecPos[2]);
        animGroup.add(lecStand);

        const lecHead = markNamedPart(makeMesh('gallery_info_panel', makeRoundedBox(0.46 * S, 0.34 * S, 0.06 * S, 0.015 * S, 2, 2.5), matMetal));
        lecHead.position.set(lecPos[0], lecPos[1] + 0.98 * S, lecPos[2] + 0.03 * S);
        lecHead.rotation.set(-0.42, 0.55, 0);
        animGroup.add(lecHead);

        const matPlaque = makeCanvasDecal('mat_stair_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#232832';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            for (let t = 0; t <= 40; t++) {
                const a = t * 0.22;
                const rr = 14 + t * 2.1;
                const px = w * 0.28 + Math.cos(a) * rr;
                const py = h * 0.52 + Math.sin(a) * rr * 0.85;
                if (t === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
            ctx2d.fillStyle = '#EFE7DA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('HELIX PAVILION', w * 0.50, h * 0.44, w * 0.44);
            ctx2d.fillStyle = pal.metal;
            ctx2d.font = '26px sans-serif';
            ctx2d.fillText('LEVEL 01 -> 02', w * 0.50, h * 0.66, w * 0.44);
        }, { width: 512, height: 320, roughness: 0.32, metalness: 0.14, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
        mountSurfaceDecal('gallery_plaque_decal', lecHead, matPlaque, [0.40 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });
    }

    // 8. Standard architectural sockets & collider
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinthOuter + 0.18 * S], [0, 0, 0], { accepts: ['prop_small'] });
    const landMidPos = helixPt(L.rMid, L.endAngle + L.landingArc * 0.5, landingY + 0.02 * S);
    addSocket('roof_mount', animGroup, landMidPos, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_spiral_ribbon_stairs', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
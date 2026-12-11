// Asset: draw_tube_brass_telescope | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted nautical brass draw-tube spyglass with articulated telescoping slides, hinged lens cap, and optional walnut display cradle.

export const meta = {
    id: 'draw_tube_brass_telescope',
    name: 'Draw Tube Brass Telescope',
    pack: 'retro_tech',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['telescoping_draw_tubes', 'hinged_lens_cap', 'optical_instrument'],
    sceneTags: ['telescope', 'spyglass', 'brass', 'nautical', 'retro_tech', 'optical', 'vintage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'oxidized_bronze', 'silver_captain'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extendAmount: { type: 'number', group: 'proportion', default: 0.72, min: 0.0, max: 1.0, step: 0.12 },
        tubeSections: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brass Spyglass', values: { colorway: 'royal_brass', accentColor: '', extendAmount: 0.72, tubeSections: 3, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Collapsed Pocket Tube', values: { colorway: 'oxidized_bronze', accentColor: '', extendAmount: 0.0, tubeSections: 2, hasDisplayStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 4-Draw Admiral', values: { colorway: 'royal_brass', accentColor: '', extendAmount: 1.0, tubeSections: 4, hasDisplayStand: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Stargazer Night Mode', values: { colorway: 'silver_captain', accentColor: '#00E5FF', extendAmount: 0.84, tubeSections: 3, hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Handheld Scope', values: { colorway: 'silver_captain', accentColor: '#FF9E2C', extendAmount: 0.48, tubeSections: 3, hasDisplayStand: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['antique_brass_sextant', 'nautical_pocket_compass', 'vintage_brass_orrery', 'captains_chart_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'oxidized_bronze', 'silver_captain'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.72);
    const tubeSections = clampInt(options.tubeSections, 2, 4, 3);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, extendAmount, tubeSections, hasDisplayStand, nightMode, scale: S });

    const PALETTES = {
        royal_brass: { brass: '#D4A24C', brassDark: '#8F6828', leather: '#5A3320', wood: '#6E4726', lens: '#8FD3F4', glow: '#FF9E2C' },
        oxidized_bronze: { brass: '#A67E4A', brassDark: '#5F482B', leather: '#3F271B', wood: '#4D3321', lens: '#76D8C8', glow: '#FFB84D' },
        silver_captain: { brass: '#B8C4D0', brassDark: '#6A7686', leather: '#2C3F5B', wood: '#383F4B', lens: '#7CC2FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const mainLen = 0.34 * S;
    const rMain = 0.056 * S;
    const hoodLen = 0.088 * S;
    const rHood = rMain * 1.16;
    const footH = 0.022 * S;
    const plinthH = 0.044 * S;
    const plinthTopY = footH + plinthH;
    const barrelY = hasDisplayStand ? plinthTopY + 0.148 * S : rHood + 0.012 * S;
    const zMainFront = mainLen * 0.5;
    const zMainRear = -mainLen * 0.5;
    const zHoodFront = zMainFront + hoodLen;
    const tubeLen = 0.165 * S;
    const tubeOverlap = 0.052 * S;
    const tubeTravel = tubeLen - tubeOverlap;

    const L = strictLayout({
        S, mainLen, rMain, hoodLen, rHood,
        zMainFront, zMainRear, zHoodFront,
        tubeLen, tubeOverlap, tubeTravel,
        tubeSections, hasDisplayStand,
        footH, plinthH, plinthTopY, barrelY,
        plinthW: 0.25 * S, plinthD: 0.39 * S,
        yokeZ: 0.105 * S, rCompass: 0.044 * S
    });

    const matBrass = makeMat('mat_scope_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matBrassDark = makeMat('mat_scope_brass_dark', 'secondary_trim', {
        color: pal.brassDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'knurled_grip'
    });
    const matLeather = makeMat('mat_scope_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matWood = makeMat('mat_scope_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matBaffle = makeMat('mat_scope_baffle', 'secondary_trim', {
        color: '#1E232B', roughness: 0.90, metalness: 0.04
    });
    const matLens = makeMat('mat_scope_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matOpticBack = makeMat('mat_scope_optic_back', 'glass_clear', {
        color: '#183654', roughness: 0.12, metalness: 0.35
    });
    const matOpticCore = makeMat('mat_scope_optic_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCapMedallion = makeCanvasDecal('mat_scope_cap_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#2B2115', primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });

    const matPlaqueDecal = makeCanvasDecal('mat_scope_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#241B12';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F6E5C0';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROYAL OBSERVATORY', w * 0.5, h * 0.38, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('DRAW TUBE · NO. 1842', w * 0.5, h * 0.70, w - 64);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.32, metalness: 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matCompassDecal = makeCanvasDecal('mat_scope_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#19222E', primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scope_brass) matByName.mat_scope_brass.color.set(p.brass);
        if (matByName.mat_scope_brass_dark) matByName.mat_scope_brass_dark.color.set(p.brassDark);
        if (matByName.mat_scope_leather) matByName.mat_scope_leather.color.set(p.leather);
        if (matByName.mat_scope_wood) matByName.mat_scope_wood.color.set(p.wood);
        if (matByName.mat_scope_lens) matByName.mat_scope_lens.color.set(p.lens);
        if (matByName.mat_scope_optic_core) {
            matByName.mat_scope_optic_core.color.set(g);
            setDayEmissive(matByName.mat_scope_optic_core, g, 0.22);
            setNightEmissive(matByName.mat_scope_optic_core, g, 1.35);
        }
        if (matByName.mat_scope_plaque_decal) {
            setDayEmissive(matByName.mat_scope_plaque_decal, g, 0.14);
            setNightEmissive(matByName.mat_scope_plaque_decal, g, 1.10);
        }
        if (matByName.mat_scope_compass_decal) {
            setDayEmissive(matByName.mat_scope_compass_decal, g, 0.12);
            setNightEmissive(matByName.mat_scope_compass_decal, g, 0.95);
        }
    });

    const barrelGroup = markNamedPart(mountPivotAtLocal('barrel_mount_pivot', animGroup, [0, L.barrelY, 0], {
        role: 'instrument_cradle', kind: 'rigid_pivot', order: 'YXZ', axes: ['x'], limitsDeg: { x: [-20, 20] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, L.zMainRear], [L.rMain * 0.96, L.zMainRear],
        [L.rMain * 1.01, L.zMainRear + 0.04 * S],
        [L.rMain * 1.03, 0],
        [L.rMain * 1.01, L.zMainFront - 0.04 * S],
        [L.rMain * 0.98, L.zMainFront], [0, L.zMainFront]
    ], 22);
    const mainBarrel = markNamedPart(makeMesh('scope_main_leather_barrel', barrelGeo, matLeather));
    mainBarrel.rotation.x = Math.PI * 0.5;
    barrelGroup.add(mainBarrel);
    barrelGeo.dispose();

    const seamStrip = makeMesh('scope_leather_seam', makeRoundedBox(0.014 * S, 0.008 * S, L.mainLen * 0.80, 0.003 * S, 2, 2.3), matBrassDark);
    seamStrip.position.set(L.rMain * 0.99, -0.012 * S, 0);
    seamStrip.rotation.z = -0.22;
    barrelGroup.add(seamStrip);

    const makeFerruleGeo = (zStart, zEnd, rInner, rOuter) => bakeConvexEdgeHighlight(makeLatheProfile([
        [0, zStart], [rInner, zStart], [rOuter, zStart + 0.006 * S],
        [rOuter * 1.04, (zStart + zEnd) * 0.5],
        [rOuter, zEnd - 0.006 * S], [rInner, zEnd], [0, zEnd]
    ], 22));

    const frontFerruleGeo = makeFerruleGeo(L.zMainFront - 0.036 * S, L.zMainFront + 0.006 * S, L.rMain * 0.97, L.rMain * 1.11);
    const frontFerrule = markNamedPart(makeMesh('scope_front_ferrule', frontFerruleGeo, matBrass));
    frontFerrule.rotation.x = Math.PI * 0.5;
    barrelGroup.add(frontFerrule);
    frontFerruleGeo.dispose();

    const rearFerruleGeo = makeFerruleGeo(L.zMainRear - 0.006 * S, L.zMainRear + 0.036 * S, L.rMain * 0.94, L.rMain * 1.09);
    const rearFerrule = markNamedPart(makeMesh('scope_rear_ferrule', rearFerruleGeo, matBrass));
    rearFerrule.rotation.x = Math.PI * 0.5;
    barrelGroup.add(rearFerrule);
    rearFerruleGeo.dispose();

    const midBandGeo = makeFerruleGeo(-0.018 * S, 0.018 * S, L.rMain * 1.01, L.rMain * 1.09);
    const midBand = makeMesh('scope_mid_brass_band', midBandGeo, matBrassDark);
    midBand.rotation.x = Math.PI * 0.5;
    barrelGroup.add(midBand);
    midBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0046 * S, 6, 5);
    for (const [tag, zPos, rPos] of [['f', L.zMainFront - 0.015 * S, L.rMain * 1.12], ['r', L.zMainRear + 0.015 * S, L.rMain * 1.10]]) {
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const rivet = makeMesh(`scope_ferrule_rivet_${tag}_${i + 1}`, rivetGeo, matBrassDark);
            rivet.position.set(Math.cos(ang) * rPos, Math.sin(ang) * rPos, zPos);
            barrelGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    const sightRail = makeMesh('scope_finder_rail', makeRoundedBox(0.018 * S, 0.014 * S, 0.13 * S, 0.004 * S, 2, 2.4), matBrassDark);
    sightRail.position.set(0.016 * S, L.rMain * 1.06, 0.03 * S);
    sightRail.rotation.z = -0.26;
    barrelGroup.add(sightRail);

    const sightRingGeo = new THREE.TorusGeometry(0.012 * S, 0.0032 * S, 8, 16);
    for (const [si, sz] of [[1, 0.078 * S], [2, -0.022 * S]]) {
        const ring = makeMesh(`scope_finder_ring_${si}`, sightRingGeo, matBrass);
        ring.position.set(0.021 * S, L.rMain * 1.24, sz);
        barrelGroup.add(ring);
    }
    sightRingGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rMain * 0.86, L.zMainFront - 0.008 * S],
        [L.rHood * 0.96, L.zMainFront],
        [L.rHood, L.zMainFront + 0.016 * S],
        [L.rHood * 1.02, L.zHoodFront - 0.012 * S],
        [L.rHood * 1.06, L.zHoodFront],
        [L.rHood * 0.88, L.zHoodFront],
        [L.rHood * 0.84, L.zMainFront + 0.024 * S],
        [0, L.zMainFront + 0.024 * S]
    ], 24));
    const sunshade = markNamedPart(makeMesh('scope_objective_sunshade', hoodGeo, matBrass));
    sunshade.rotation.x = Math.PI * 0.5;
    barrelGroup.add(sunshade);
    hoodGeo.dispose();

    const baffleGeo = makeLatheProfile([
        [0, L.zMainFront + 0.026 * S], [L.rHood * 0.82, L.zMainFront + 0.026 * S],
        [L.rHood * 0.82, L.zHoodFront - 0.018 * S], [L.rHood * 0.78, L.zHoodFront - 0.018 * S],
        [L.rHood * 0.78, L.zMainFront + 0.032 * S], [0, L.zMainFront + 0.032 * S]
    ], 18);
    const objBaffle = makeMesh('scope_objective_baffle', baffleGeo, matBaffle);
    objBaffle.rotation.x = Math.PI * 0.5;
    barrelGroup.add(objBaffle);
    baffleGeo.dispose();

    const objBackGeo = makeLatheProfile([
        [0, L.zMainFront + 0.033 * S], [L.rHood * 0.77, L.zMainFront + 0.033 * S],
        [L.rHood * 0.77, L.zMainFront + 0.044 * S], [0, L.zMainFront + 0.048 * S]
    ], 18);
    const objBack = makeMesh('scope_objective_backing', objBackGeo, matOpticBack);
    objBack.rotation.x = Math.PI * 0.5;
    barrelGroup.add(objBack);
    objBackGeo.dispose();

    const reticleGeo = new THREE.TorusGeometry(L.rHood * 0.66, 0.0036 * S, 8, 22);
    const reticleRing = makeMesh('scope_objective_reticle_ring', reticleGeo, matOpticCore, false);
    reticleRing.position.set(0, 0, L.zMainFront + 0.049 * S);
    barrelGroup.add(reticleRing);
    reticleGeo.dispose();

    const objLensGeo = makeLatheProfile([
        [0, L.zMainFront + 0.048 * S], [L.rHood * 0.80, L.zMainFront + 0.048 * S],
        [L.rHood * 0.80, L.zMainFront + 0.058 * S],
        [L.rHood * 0.50, L.zMainFront + 0.072 * S],
        [0, L.zMainFront + 0.076 * S]
    ], 20);
    const objLens = markNamedPart(makeMesh('scope_objective_lens', objLensGeo, matLens, false));
    objLens.rotation.x = Math.PI * 0.5;
    barrelGroup.add(objLens);
    objLensGeo.dispose();

    const hingeKnuckle = makeMesh('scope_cap_hinge_knuckle', makeRoundedBox(0.026 * S, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.4), matBrassDark);
    hingeKnuckle.position.set(0, L.rHood * 1.04, L.zHoodFront - 0.010 * S);
    barrelGroup.add(hingeKnuckle);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', barrelGroup, [0, L.rHood * 1.08, L.zHoodFront - 0.004 * S], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-125, 0] }, defaultOpenRatio: 0.82
    }));
    const capOpenRad = (102 * Math.PI) / 180;
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-capOpenRad, 0, 0] });

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHood * 1.02, 0], [L.rHood * 1.05, 0.010 * S],
        [L.rHood * 0.96, 0.018 * S], [0, 0.022 * S]
    ], 22));
    const lensCap = markNamedPart(makeMesh('scope_objective_lens_cap', capGeo, matBrass));
    lensCap.rotation.x = Math.PI * 0.5;
    lensCap.position.set(0, -L.rHood * 1.08, 0.002 * S);
    lidOffset.add(lensCap);
    capGeo.dispose();

    const capTab = makeMesh('scope_lens_cap_tab', makeRoundedBox(0.022 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.3), matBrassDark);
    capTab.position.set(0, -L.rHood * 2.10, 0.010 * S);
    lidOffset.add(capTab);

    mountSurfaceDecal('scope_cap_medallion', lensCap, matCapMedallion, [L.rHood * 1.38, L.rHood * 1.38], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: lidOffset
    });

    let parentSlideHost = barrelGroup;
    let parentRearZ = L.zMainRear;
    let rCurTube = L.rMain;

    for (let i = 1; i <= L.tubeSections; i++) {
        rCurTube = L.rMain - i * 0.0082 * S;
        const slideOffset = L.tubeTravel * extendAmount;
        const tubePivot = markNamedPart(mountPivotAtLocal(`draw_tube_${i}_pivot`, parentSlideHost, [0, 0, parentRearZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.tubeTravel, 0] }, defaultOpenRatio: extendAmount
        }));
        const tubeOffset = makeOffsetGroup(tubePivot, `draw_tube_${i}_offset`, { pos: [0, 0, -slideOffset] });

        const zFrontLocal = L.tubeOverlap;
        const zRearLocal = -0.020 * S;
        const tubeGeo = makeLatheProfile([
            [0, zRearLocal], [rCurTube * 0.96, zRearLocal],
            [rCurTube, zRearLocal + 0.005 * S],
            [rCurTube, zFrontLocal - 0.005 * S],
            [rCurTube * 0.95, zFrontLocal], [0, zFrontLocal]
        ], 20);
        const tubeMesh = markNamedPart(makeMesh(`scope_draw_tube_${i}`, tubeGeo, matBrass));
        tubeMesh.rotation.x = Math.PI * 0.5;
        tubeOffset.add(tubeMesh);
        tubeGeo.dispose();

        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, zRearLocal - 0.016 * S], [rCurTube * 1.08, zRearLocal - 0.016 * S],
            [rCurTube * 1.13, zRearLocal - 0.008 * S],
            [rCurTube * 1.08, zRearLocal + 0.004 * S], [0, zRearLocal + 0.004 * S]
        ], 20));
        const collarMesh = makeMesh(`scope_draw_collar_${i}`, collarGeo, matBrassDark);
        collarMesh.rotation.x = Math.PI * 0.5;
        tubeOffset.add(collarMesh);
        collarGeo.dispose();

        const ringGeo = makeLatheProfile([
            [rCurTube * 0.99, zRearLocal + 0.014 * S], [rCurTube * 1.04, zRearLocal + 0.016 * S],
            [rCurTube * 1.04, zRearLocal + 0.024 * S], [rCurTube * 0.99, zRearLocal + 0.026 * S]
        ], 18);
        const vernierRing = makeMesh(`scope_draw_ring_${i}`, ringGeo, matBrassDark);
        vernierRing.rotation.x = Math.PI * 0.5;
        tubeOffset.add(vernierRing);
        ringGeo.dispose();

        parentSlideHost = tubeOffset;
        parentRearZ = zRearLocal - 0.016 * S;
    }

    const rEye = Math.max(0.018 * S, rCurTube * 1.18);
    const eyeBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rCurTube * 0.65, parentRearZ - 0.036 * S],
        [rEye * 1.06, parentRearZ - 0.036 * S],
        [rEye * 1.10, parentRearZ - 0.024 * S],
        [rCurTube * 1.04, parentRearZ - 0.006 * S],
        [rCurTube * 0.96, parentRearZ + 0.008 * S],
        [0, parentRearZ + 0.008 * S]
    ], 20));
    const eyeBell = markNamedPart(makeMesh('scope_eyepiece_bell', eyeBellGeo, matBrass));
    eyeBell.rotation.x = Math.PI * 0.5;
    parentSlideHost.add(eyeBell);
    eyeBellGeo.dispose();

    const eyeBackGeo = makeLatheProfile([
        [0, parentRearZ - 0.024 * S], [rCurTube * 0.62, parentRearZ - 0.024 * S],
        [rCurTube * 0.62, parentRearZ - 0.012 * S], [0, parentRearZ - 0.012 * S]
    ], 16);
    const eyeBack = makeMesh('scope_ocular_backing', eyeBackGeo, matOpticBack);
    eyeBack.rotation.x = Math.PI * 0.5;
    parentSlideHost.add(eyeBack);
    eyeBackGeo.dispose();

    const eyeLensGeo = makeLatheProfile([
        [0, parentRearZ - 0.034 * S], [rCurTube * 0.54, parentRearZ - 0.030 * S],
        [rCurTube * 0.64, parentRearZ - 0.024 * S], [0, parentRearZ - 0.024 * S]
    ], 16);
    const eyeLens = markNamedPart(makeMesh('scope_ocular_lens', eyeLensGeo, matLens, false));
    eyeLens.rotation.x = Math.PI * 0.5;
    parentSlideHost.add(eyeLens);
    eyeLensGeo.dispose();

    const shutterPivot = markNamedPart(mountPivotAtLocal('eyepiece_shutter_pivot', parentSlideHost, [rEye * 0.78, 0, parentRearZ - 0.039 * S], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-90, 0] }, defaultOpenRatio: 0.75
    }));
    const shutterOffset = makeOffsetGroup(shutterPivot, 'shutter_open_offset', { rot: [0, 0, -1.15] });
    const shutterMesh = makeMesh('scope_eyepiece_shutter', makeRoundedBox(rEye * 1.15, rEye * 0.85, 0.006 * S, 0.003 * S, 2, 2.5), matBrassDark);
    shutterMesh.position.set(-rEye * 0.55, 0, 0);
    shutterOffset.add(shutterMesh);

    if (L.hasDisplayStand) {
        const standGroup = markNamedPart(mountPivotAtLocal('display_stand_base', animGroup, [0, 0, 0], null));

        const plinth = markNamedPart(makeMesh('stand_walnut_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 3, 2.45, 0.94), matWood));
        plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
        standGroup.add(plinth);

        const inlayTrim = makeMesh('stand_brass_inlay_deck', makeRoundedBox(L.plinthW * 0.84, 0.008 * S, L.plinthD * 0.86, 0.003 * S, 2, 2.4), matBrassDark);
        inlayTrim.position.set(0, L.plinthTopY + 0.002 * S, 0);
        standGroup.add(inlayTrim);

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.026 * S, 0.009 * S],
            [0.018 * S, L.footH], [0.024 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
        ], 14));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_brass_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.39), 0, sz * (L.plinthD * 0.39));
                standGroup.add(foot);
            }
        }
        footGeo.dispose();

        const colH = L.barrelY - L.rMain * 0.92 - L.plinthTopY;
        const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.024 * S, 0.012 * S],
            [0.014 * S, colH * 0.42], [0.020 * S, colH * 0.54],
            [0.013 * S, colH * 0.82], [0.022 * S, colH + 0.012 * S], [0, colH + 0.012 * S]
        ], 16));

        const rYokeIn = L.rMain * 1.03;
        const rYokeOut = L.rMain * 1.24;
        const yokePts = [];
        for (let k = 0; k <= 8; k++) {
            const a = Math.PI + (k / 8) * Math.PI;
            yokePts.push([Math.cos(a) * rYokeOut, Math.sin(a) * rYokeOut]);
        }
        for (let k = 8; k >= 0; k--) {
            const a = Math.PI + (k / 8) * Math.PI;
            yokePts.push([Math.cos(a) * rYokeIn, Math.sin(a) * rYokeIn]);
        }
        const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.024 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));

        for (const [tag, zPos] of [['front', L.yokeZ], ['rear', -L.yokeZ]]) {
            const col = makeMesh(`stand_yoke_column_${tag}`, colGeo, matBrass);
            col.position.set(0, L.plinthTopY, zPos);
            const yoke = makeMesh(`stand_cradle_yoke_${tag}`, yokeGeo, matBrass);
            yoke.position.set(0, L.barrelY, zPos);
            const feltPad = makeMesh(`stand_cradle_pad_${tag}`, makeRoundedBox(L.rMain * 0.88, 0.008 * S, 0.026 * S, 0.003 * S, 2, 2.3), matLeather);
            feltPad.position.set(0, L.barrelY - L.rMain * 1.03, zPos);
            standGroup.add(col, yoke, feltPad);
        }
        colGeo.dispose();
        yokeGeo.dispose();

        const compassBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCompass * 1.14, 0], [L.rCompass * 1.14, 0.010 * S],
            [L.rCompass * 0.96, 0.012 * S], [0, 0.010 * S]
        ], 20));
        const compassBezel = markNamedPart(makeMesh('stand_compass_bezel', compassBezelGeo, matBrass));
        compassBezel.position.set(0, L.plinthTopY + 0.004 * S, 0);
        standGroup.add(compassBezel);
        compassBezelGeo.dispose();

        mountSurfaceDecal('stand_compass_dial', compassBezel, matCompassDecal, [L.rCompass * 1.76, L.rCompass * 1.76], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: standGroup
        });

        const plaqueBezel = markNamedPart(makeMesh('stand_nameplate_bezel', makeRoundedBox(0.145 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.5), matBrass));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.006 * S, [0, 0, 0], standGroup);
        mountSurfaceDecal('stand_nameplate_face', plaqueBezel, matPlaqueDecal, [0.128 * S, 0.024 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: standGroup
        });

        addAutoCollider(standGroup, { name: 'col_scope_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    } else {
        const lugGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.3);
        for (const [tag, zPos] of [['front', L.zMainFront - 0.016 * S], ['rear', L.zMainRear + 0.016 * S]]) {
            const lug = makeMesh(`scope_rest_lug_${tag}`, lugGeo, matBrassDark);
            lug.position.set(0, -L.rHood * 0.96, zPos);
            barrelGroup.add(lug);
        }
        lugGeo.dispose();
    }

    addSocket('grip', barrelGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('top_stack', barrelGroup, [0, L.rMain * 1.15, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', barrelGroup, [0, 0, L.zHoodFront + 0.01 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    addSocket('slot_1', animGroup, [0, L.hasDisplayStand ? L.plinthTopY + 0.014 * S : 0.01 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(barrelGroup, { name: 'col_scope_barrel', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
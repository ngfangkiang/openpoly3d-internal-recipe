// Asset: brass_spyglass_telescope | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Telescoping brass spyglass with leather grip, articulated lens cap, nautical compass, and mahogany display cradle.

export const meta = {
    id: 'brass_spyglass_telescope',
    name: 'Brass Spyglass Telescope',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'inspectable_tool', 'telescoping_optic'],
    sceneTags: ['spyglass', 'telescope', 'brass', 'nautical', 'pirate', 'explorer', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'polished_brass', options: ['polished_brass', 'antique_bronze', 'royal_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extensionRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.0, max: 1.0, step: 0.1 },
        hasCradleStand: { type: 'boolean', group: 'structure', default: true },
        hasSunshadeAndCompass: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Captain Spyglass',
            values: { finish: 'polished_brass', accentColor: '', extensionRatio: 0.78, hasCradleStand: true, hasSunshadeAndCompass: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Collapsed Pocket Glass',
            values: { finish: 'antique_bronze', accentColor: '', extensionRatio: 0.0, hasCradleStand: false, hasSunshadeAndCompass: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Admiral Grand Spyglass',
            values: { finish: 'royal_gilt', accentColor: '', extensionRatio: 1.0, hasCradleStand: true, hasSunshadeAndCompass: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Star-Chart Night Optics',
            values: { finish: 'polished_brass', accentColor: '#00E5FF', extensionRatio: 0.72, hasCradleStand: true, hasSunshadeAndCompass: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Field Explorer Glass',
            values: { finish: 'antique_bronze', accentColor: '#FF9E2C', extensionRatio: 0.55, hasCradleStand: false, hasSunshadeAndCompass: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['nautical_brass_compass', 'pirate_treasure_map_scroll', 'vintage_brass_sextant', 'captains_ship_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['polished_brass', 'antique_bronze', 'royal_gilt'], 'polished_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extensionRatio = clamp(options.extensionRatio, 0.0, 1.0, 0.78);
    const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
    const hasSunshadeAndCompass = options.hasSunshadeAndCompass !== undefined ? Boolean(options.hasSunshadeAndCompass) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, extensionRatio, hasCradleStand, hasSunshadeAndCompass, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        polished_brass: { brass: '#D4A24C', brassDark: '#8F6A2E', leather: '#5A3A22', wood: '#6E3F24', felt: '#232B36', optic: '#2D8CA8' },
        antique_bronze: { brass: '#A87D4B', brassDark: '#694B2B', leather: '#3F281A', wood: '#54331E', felt: '#28302A', optic: '#3B9E8C' },
        royal_gilt: { brass: '#E6B84C', brassDark: '#9E7628', leather: '#6B2832', wood: '#5E2E22', felt: '#242A40', optic: '#3B8CE0' }
    };
    const pal = PALETTES[finish] || PALETTES.polished_brass;
    const opticHex = resolveHex(accentColor, pal.optic);

    const L = strictLayout({
        S,
        barrelY: (hasCradleStand ? 0.132 : 0.056) * S,
        mainLen: 0.210 * S,
        rMain: 0.044 * S,
        rLeather: 0.048 * S,
        rBell: 0.055 * S,
        bellLen: 0.046 * S,
        bellFrontZ: (0.105 + 0.046) * S,
        rMid: 0.035 * S,
        midLen: 0.136 * S,
        midTravel: 0.102 * S,
        midSlide: 0.102 * S * extensionRatio,
        midRestZ: -0.105 * S,
        rEyeTube: 0.026 * S,
        eyeLen: 0.124 * S,
        eyeTravel: 0.092 * S,
        eyeSlide: 0.092 * S * extensionRatio,
        rEyeCup: 0.033 * S,
        rCompass: 0.028 * S,
        plinthW: 0.156 * S,
        plinthH: 0.030 * S,
        plinthD: 0.236 * S,
        footH: 0.014 * S,
        yokeZ: 0.068 * S
    });

    const matBrass = makeMat('mat_spyglass_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoMode: 'warm'
    });
    const matBrassDark = makeMat('mat_spyglass_brass_dark', 'secondary_trim', {
        color: pal.brassDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'knurled_grip', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_spyglass_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matWood = makeMat('mat_spyglass_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matFelt = makeMat('mat_spyglass_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLensCore = makeMat('mat_spyglass_lens_core', 'emissive_core', {
        color: opticHex, roughness: 0.12, metalness: 0.18,
        emissive: opticHex, emissiveIntensity: nightMode ? 0.95 : 0.08,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.08,
        nightEmissive: opticHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matGlass = makeMat('mat_spyglass_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });

    const matCompassDial = makeCanvasDecal('mat_compass_dial', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: '#1B2532', primaryColor: '#D4A24C', accentColor: opticHex
        });
        ctx.save();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.11)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', w * 0.5, h * 0.14, w * 0.22);
        ctx.fillText('S', w * 0.5, h * 0.86, w * 0.22);
        ctx.fillText('E', w * 0.86, h * 0.5, w * 0.22);
        ctx.fillText('W', w * 0.14, h * 0.5, w * 0.22);
        ctx.restore();
    }, {
        size: 512, clipCircle: true, roughness: 0.28, metalness: 0.10,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: opticHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matCapCrest = makeCanvasDecal('mat_cap_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: '#694B2B', primaryColor: '#E6C275', accentColor: '#FFF6E5'
        });
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    const matPlaque = makeCanvasDecal('mat_plinth_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5C4018';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2B1B0C';
        ctx.font = `bold ${Math.round(h * 0.36)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NAUTILUS · VIII', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 192, transparent: false, roughness: 0.30, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.polished_brass;
        const g = rHex(applied.accentColor, p.optic);
        if (matByName.mat_spyglass_brass) matByName.mat_spyglass_brass.color.set(p.brass);
        if (matByName.mat_spyglass_brass_dark) matByName.mat_spyglass_brass_dark.color.set(p.brassDark);
        if (matByName.mat_spyglass_leather) matByName.mat_spyglass_leather.color.set(p.leather);
        if (matByName.mat_spyglass_wood) matByName.mat_spyglass_wood.color.set(p.wood);
        if (matByName.mat_spyglass_felt) matByName.mat_spyglass_felt.color.set(p.felt);
        if (matByName.mat_spyglass_lens_core) {
            matByName.mat_spyglass_lens_core.color.set(g);
            setDayEmissive(matByName.mat_spyglass_lens_core, g, 0.08);
            setNightEmissive(matByName.mat_spyglass_lens_core, g, 0.95);
        }
        if (matByName.mat_compass_dial) {
            setNightEmissive(matByName.mat_compass_dial, g, 0.85);
        }
    });

    const barrelGroup = makeGroup('spyglass_main_group');
    barrelGroup.position.set(0, L.barrelY, 0);
    animGroup.add(barrelGroup);

    const halfMain = L.mainLen * 0.5;
    const mainTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfMain], [L.rMain, -halfMain], [L.rMain, halfMain], [0, halfMain]
    ], 22));
    mainTubeGeo.rotateX(Math.PI * 0.5);
    barrelGroup.add(markNamedPart(makeMesh('spyglass_main_barrel', mainTubeGeo, matBrass)));
    mainTubeGeo.dispose();

    const leatherGeo = makeLatheProfile([
        [L.rMain * 0.96, -halfMain + 0.022 * S], [L.rLeather, -halfMain + 0.028 * S],
        [L.rLeather, halfMain - 0.028 * S], [L.rMain * 0.96, halfMain - 0.022 * S]
    ], 22);
    leatherGeo.rotateX(Math.PI * 0.5);
    barrelGroup.add(markNamedPart(makeMesh('spyglass_leather_grip', leatherGeo, matLeather)));
    leatherGeo.dispose();

    for (const [tag, zc] of [['front', halfMain - 0.015 * S], ['rear', -halfMain + 0.015 * S]]) {
        const ferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rMain * 0.95, zc - 0.014 * S], [L.rLeather + 0.005 * S, zc - 0.011 * S],
            [L.rLeather + 0.006 * S, zc], [L.rLeather + 0.005 * S, zc + 0.011 * S],
            [L.rMain * 0.95, zc + 0.014 * S]
        ], 22));
        ferGeo.rotateX(Math.PI * 0.5);
        barrelGroup.add(makeMesh(`spyglass_ferrule_${tag}`, ferGeo, matBrass));
        ferGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const rMesh = makeMesh(`spyglass_rivet_${tag}_${i + 1}`, rivetGeo, matBrassDark);
            rMesh.position.set(Math.cos(a) * (L.rLeather + 0.005 * S), Math.sin(a) * (L.rLeather + 0.005 * S), zc);
            barrelGroup.add(rMesh);
        }
        rivetGeo.dispose();
    }

    for (const [sIdx, ang] of [[1, -Math.PI * 0.5], [2, Math.PI * 0.0]]) {
        const seamGeo = makeTaperedTube([
            [Math.cos(ang) * L.rLeather, Math.sin(ang) * L.rLeather, -halfMain + 0.028 * S],
            [Math.cos(ang) * L.rLeather, Math.sin(ang) * L.rLeather, halfMain - 0.028 * S]
        ], 0.0038 * S, 6, 6, { profile: 'd_trim' });
        barrelGroup.add(makeMesh(`spyglass_leather_seam_${sIdx}`, seamGeo, matBrassDark));
        seamGeo.dispose();
    }

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rMain * 0.92, halfMain - 0.006 * S], [L.rBell * 0.94, halfMain + 0.006 * S],
        [L.rBell, halfMain + 0.018 * S], [L.rBell, L.bellFrontZ - 0.005 * S],
        [L.rBell * 1.05, L.bellFrontZ], [L.rBell * 0.84, L.bellFrontZ],
        [L.rBell * 0.82, halfMain + 0.016 * S], [0, halfMain + 0.016 * S]
    ], 24));
    bellGeo.rotateX(Math.PI * 0.5);
    barrelGroup.add(markNamedPart(makeMesh('spyglass_objective_bell', bellGeo, matBrass)));
    bellGeo.dispose();

    const knurlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBell * 0.98, halfMain + 0.014 * S], [L.rBell * 1.07, halfMain + 0.017 * S],
        [L.rBell * 1.07, halfMain + 0.032 * S], [L.rBell * 0.98, halfMain + 0.035 * S]
    ], 24));
    knurlGeo.rotateX(Math.PI * 0.5);
    barrelGroup.add(makeMesh('spyglass_focus_knurl', knurlGeo, matBrassDark));
    knurlGeo.dispose();

    const baffleGeo = makeLatheProfile([
        [0, halfMain + 0.020 * S], [L.rBell * 0.81, halfMain + 0.020 * S],
        [L.rBell * 0.81, L.bellFrontZ - 0.014 * S], [0, L.bellFrontZ - 0.014 * S]
    ], 20);
    baffleGeo.rotateX(Math.PI * 0.5);
    barrelGroup.add(makeMesh('spyglass_optical_baffle', baffleGeo, matFelt));
    baffleGeo.dispose();

    const objCoreGeo = makeLatheProfile([
        [0, L.bellFrontZ - 0.016 * S], [L.rBell * 0.77, L.bellFrontZ - 0.016 * S],
        [L.rBell * 0.72, L.bellFrontZ - 0.010 * S], [0, L.bellFrontZ - 0.007 * S]
    ], 20);
    objCoreGeo.rotateX(Math.PI * 0.5);
    barrelGroup.add(markNamedPart(makeMesh('spyglass_objective_core', objCoreGeo, matLensCore, false)));
    objCoreGeo.dispose();

    const objReticleGeo = new THREE.TorusGeometry(L.rBell * 0.64, 0.0022 * S, 8, 24);
    const objReticle = makeMesh('spyglass_reticle_ring', objReticleGeo, matBrassDark, false);
    objReticle.position.set(0, 0, L.bellFrontZ - 0.008 * S);
    barrelGroup.add(objReticle);
    objReticleGeo.dispose();

    const objGlassGeo = makeLatheProfile([
        [0, L.bellFrontZ - 0.007 * S], [L.rBell * 0.81, L.bellFrontZ - 0.007 * S],
        [L.rBell * 0.76, L.bellFrontZ - 0.001 * S], [L.rBell * 0.44, L.bellFrontZ + 0.005 * S],
        [0, L.bellFrontZ + 0.007 * S]
    ], 22);
    objGlassGeo.rotateX(Math.PI * 0.5);
    barrelGroup.add(markNamedPart(makeMesh('spyglass_objective_glass', objGlassGeo, matGlass, false)));
    objGlassGeo.dispose();

    // Telescoping Mid Drawtube (prismatic_slide along -Z)
    const drawtubeMidPivot = mountPivotAtLocal('drawtube_mid_pivot', barrelGroup, [0, 0, L.midRestZ], {
        role: 'telescoping_stage_1', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.midTravel, 0] }, slideAxis: [0, 0, -1], defaultOpenRatio: extensionRatio
    });
    const drawtubeMidOffset = makeOffsetGroup(drawtubeMidPivot, 'drawtube_mid_offset', [0, 0, 0], [0, 0, -L.midSlide]);

    const midTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rMid, -0.018 * S], [L.rMid, L.midLen - 0.018 * S], [0, L.midLen - 0.018 * S]
    ], 20));
    midTubeGeo.rotateX(Math.PI * 0.5);
    drawtubeMidOffset.add(markNamedPart(makeMesh('spyglass_drawtube_mid', midTubeGeo, matBrass)));
    midTubeGeo.dispose();

    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rMid * 0.94, -0.022 * S], [L.rMid + 0.006 * S, -0.019 * S],
        [L.rMid + 0.006 * S, -0.004 * S], [L.rMid * 0.94, -0.001 * S]
    ], 20));
    midCollarGeo.rotateX(Math.PI * 0.5);
    drawtubeMidOffset.add(makeMesh('spyglass_mid_collar', midCollarGeo, matBrassDark));
    midCollarGeo.dispose();

    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rMid * 0.98, 0.032 * S], [L.rMid + 0.0022 * S, 0.034 * S],
        [L.rMid + 0.0022 * S, 0.048 * S], [L.rMid * 0.98, 0.050 * S]
    ], 20));
    midBandGeo.rotateX(Math.PI * 0.5);
    drawtubeMidOffset.add(makeMesh('spyglass_mid_scale_band', midBandGeo, matBrassDark));
    midBandGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0032 * S, 6, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`spyglass_mid_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * (L.rMid + 0.005 * S), Math.sin(a) * (L.rMid + 0.005 * S), -0.0115 * S);
        drawtubeMidOffset.add(stud);
    }
    studGeo.dispose();

    // Telescoping Eyepiece Drawtube (nested prismatic_slide along -Z)
    const drawtubeEyePivot = mountPivotAtLocal('drawtube_eye_pivot', drawtubeMidOffset, [0, 0, -0.020 * S], {
        role: 'telescoping_stage_2', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.eyeTravel, 0] }, slideAxis: [0, 0, -1], defaultOpenRatio: extensionRatio
    });
    const drawtubeEyeOffset = makeOffsetGroup(drawtubeEyePivot, 'drawtube_eye_offset', [0, 0, 0], [0, 0, -L.eyeSlide]);

    const eyeTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S], [L.rEyeTube, -0.026 * S], [L.rEyeTube, L.eyeLen - 0.026 * S], [0, L.eyeLen - 0.026 * S]
    ], 18));
    eyeTubeGeo.rotateX(Math.PI * 0.5);
    drawtubeEyeOffset.add(markNamedPart(makeMesh('spyglass_drawtube_eye', eyeTubeGeo, matBrass)));
    eyeTubeGeo.dispose();

    const eyeCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rEyeTube * 0.90, -0.010 * S], [L.rEyeCup, -0.024 * S], [L.rEyeCup * 1.04, -0.038 * S],
        [L.rEyeCup * 0.86, -0.044 * S], [L.rEyeTube * 0.62, -0.044 * S],
        [L.rEyeTube * 0.60, -0.032 * S], [0, -0.032 * S]
    ], 20));
    eyeCupGeo.rotateX(Math.PI * 0.5);
    drawtubeEyeOffset.add(markNamedPart(makeMesh('spyglass_eyepiece_cup', eyeCupGeo, matBrassDark)));
    eyeCupGeo.dispose();

    const shutterGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.005 * S, 0.002 * S, 1, 2.3);
    const shutter = makeMesh('spyglass_dust_shutter_tab', shutterGeo, matBrass);
    shutter.position.set(L.rEyeCup * 0.72, 0.008 * S, -0.043 * S);
    drawtubeEyeOffset.add(shutter);
    shutterGeo.dispose();

    const eyeCoreGeo = makeLatheProfile([
        [0, -0.034 * S], [L.rEyeTube * 0.58, -0.034 * S], [L.rEyeTube * 0.55, -0.038 * S], [0, -0.039 * S]
    ], 16);
    eyeCoreGeo.rotateX(Math.PI * 0.5);
    drawtubeEyeOffset.add(makeMesh('spyglass_ocular_core', eyeCoreGeo, matLensCore, false));
    eyeCoreGeo.dispose();

    const eyeGlassGeo = makeLatheProfile([
        [0, -0.038 * S], [L.rEyeTube * 0.60, -0.038 * S], [L.rEyeTube * 0.50, -0.042 * S], [0, -0.044 * S]
    ], 16);
    eyeGlassGeo.rotateX(Math.PI * 0.5);
    drawtubeEyeOffset.add(makeMesh('spyglass_ocular_glass', eyeGlassGeo, matGlass, false));
    eyeGlassGeo.dispose();

    if (hasSunshadeAndCompass) {
        // Articulated Brass Objective Lens Cap
        const hingeY = L.rBell + 0.006 * S;
        const hingeZ = L.bellFrontZ - 0.006 * S;
        const hingeGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.3);
        const hingeMesh = makeMesh('spyglass_cap_hinge_knuckle', hingeGeo, matBrassDark);
        hingeMesh.position.set(0, L.rBell + 0.002 * S, hingeZ - 0.004 * S);
        barrelGroup.add(hingeMesh);
        hingeGeo.dispose();

        const capOpenRad = extensionRatio > 0.15 ? -1.82 : 0.0;
        const lensCapPivot = mountPivotAtLocal('lens_cap_pivot', barrelGroup, [0, hingeY, hingeZ], {
            role: 'objective_lens_cap', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['x'], limitsDeg: { x: [-125, 0] }, defaultOpenRatio: extensionRatio > 0.15 ? 0.85 : 0.0
        });
        const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', [capOpenRad, 0, 0], [0, 0, 0]);

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.004 * S], [L.rBell * 0.94, 0.004 * S], [L.rBell * 1.04, 0.009 * S],
            [L.rBell * 1.04, 0.018 * S], [L.rBell * 0.88, 0.022 * S], [0, 0.022 * S]
        ], 22));
        capGeo.rotateX(Math.PI * 0.5);
        const capMesh = markNamedPart(makeMesh('spyglass_lens_cap', capGeo, matBrass));
        capMesh.position.set(0, -hingeY, 0);
        lensCapOffset.add(capMesh);
        capGeo.dispose();

        mountSurfaceDecal('spyglass_cap_crest_decal', capMesh, matCapCrest, [L.rBell * 1.50, L.rBell * 1.50], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0035 * S, conformToSurface: 'auto', parent: lensCapOffset
        });

        const capTabGeo = makeRoundedBox(0.020 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.3);
        const capTab = makeMesh('spyglass_cap_thumb_tab', capTabGeo, matBrassDark);
        capTab.position.set(0, -hingeY - L.rBell - 0.004 * S, 0.014 * S);
        lensCapOffset.add(capTab);
        capTabGeo.dispose();

        // Top-Mounted Miniature Nautical Compass Housing
        const compZ = 0.020 * S;
        const compBaseY = L.rMain + 0.010 * S;
        const saddleGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.048 * S, 0.006 * S, 2, 2.3);
        const saddle = makeMesh('spyglass_compass_saddle', saddleGeo, matBrassDark);
        saddle.position.set(0, L.rMain + 0.002 * S, compZ);
        barrelGroup.add(saddle);
        saddleGeo.dispose();

        const compCaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCompass * 0.88, 0], [L.rCompass, 0.005 * S],
            [L.rCompass, 0.018 * S], [L.rCompass * 0.82, 0.018 * S], [0, 0.018 * S]
        ], 22));
        const compCase = markNamedPart(makeMesh('spyglass_compass_case', compCaseGeo, matBrass));
        compCase.position.set(0, compBaseY, compZ);
        barrelGroup.add(compCase);
        compCaseGeo.dispose();

        const compBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCompass * 0.78, 0.016 * S], [L.rCompass * 1.06, 0.016 * S],
            [L.rCompass * 1.06, 0.023 * S], [L.rCompass * 0.80, 0.024 * S]
        ], 22));
        const compBezel = makeMesh('spyglass_compass_bezel', compBezelGeo, matBrassDark);
        compBezel.position.set(0, compBaseY, compZ);
        barrelGroup.add(compBezel);
        compBezelGeo.dispose();

        mountSurfaceDecal('spyglass_compass_dial_decal', compCase, matCompassDial, [L.rCompass * 1.44, L.rCompass * 1.44], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S, conformToSurface: 'auto', parent: barrelGroup
        });

        const compGlassGeo = makeLatheProfile([
            [0, 0.022 * S], [L.rCompass * 0.80, 0.022 * S],
            [L.rCompass * 0.56, 0.027 * S], [0, 0.029 * S]
        ], 18);
        const compGlass = makeMesh('spyglass_compass_crystal', compGlassGeo, matGlass, false);
        compGlass.position.set(0, compBaseY, compZ);
        barrelGroup.add(compGlass);
        compGlassGeo.dispose();

        const sightPinGeo = makeLatheProfile([
            [0, 0], [0.0045 * S, 0], [0.003 * S, 0.014 * S], [0.005 * S, 0.018 * S], [0, 0.021 * S]
        ], 10);
        const sightPin = makeMesh('spyglass_front_sight_pin', sightPinGeo, matBrass);
        sightPin.position.set(0, L.rMain + 0.002 * S, halfMain - 0.015 * S);
        barrelGroup.add(sightPin);
        sightPinGeo.dispose();

        // Asymmetric Side Lanyard Boss & Ring
        const bossGeo = new THREE.CylinderGeometry(0.007 * S, 0.008 * S, 0.012 * S, 8);
        bossGeo.rotateZ(Math.PI * 0.5);
        const boss = makeMesh('spyglass_lanyard_boss', bossGeo, matBrassDark);
        boss.position.set(L.rLeather + 0.004 * S, -0.006 * S, -halfMain + 0.015 * S);
        barrelGroup.add(boss);
        bossGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.013 * S, 0.0026 * S, 8, 16);
        const ring = makeMesh('spyglass_lanyard_ring', ringGeo, matBrass);
        ring.position.set(L.rLeather + 0.014 * S, -0.016 * S, -halfMain + 0.015 * S);
        ring.rotation.set(0.25, 0.4, 0.15);
        barrelGroup.add(ring);
        ringGeo.dispose();
    }

    if (hasCradleStand) {
        const standGroup = makeGroup('spyglass_cradle_stand');
        animGroup.add(standGroup);

        const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.007 * S, 2, 2.25);
        const plinthMesh = markNamedPart(makeMesh('cradle_mahogany_plinth', plinthGeo, matWood));
        plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
        standGroup.add(plinthMesh);
        plinthGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.014 * S, 0.006 * S], [0.010 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
        ], 12));
        for (const [fi, fx, fz] of [
            [1, 0.056, 0.094], [2, -0.056, 0.094], [3, 0.056, -0.094], [4, -0.056, -0.094]
        ]) {
            const foot = makeMesh(`cradle_brass_foot_${fi}`, footGeo, matBrass);
            foot.position.set(fx * S, 0, fz * S);
            standGroup.add(foot);
        }
        footGeo.dispose();

        const plinthTopY = L.footH + L.plinthH - 0.004 * S;
        const yokeBotY = L.barrelY - L.rLeather - 0.006 * S;
        const pedH = Math.max(0.020 * S, yokeBotY - plinthTopY + 0.012 * S);

        for (const [tag, zPos] of [['front', L.yokeZ], ['rear', -L.yokeZ]]) {
            const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.024 * S, 0], [0.020 * S, 0.008 * S],
                [0.011 * S, pedH * 0.55], [0.015 * S, pedH], [0, pedH]
            ], 14));
            const ped = makeMesh(`cradle_pedestal_${tag}`, pedGeo, matBrass);
            ped.position.set(0, plinthTopY - 0.004 * S, zPos);
            standGroup.add(ped);
            pedGeo.dispose();

            const arcPts = [];
            const feltPts = [];
            const rArc = L.rLeather + 0.006 * S;
            const rFelt = L.rLeather + 0.0015 * S;
            for (let k = 0; k <= 8; k++) {
                const a = -Math.PI * 0.90 + (k / 8) * Math.PI * 0.80;
                arcPts.push([Math.cos(a) * rArc, L.barrelY + Math.sin(a) * rArc, zPos]);
                feltPts.push([Math.cos(a) * rFelt, L.barrelY + Math.sin(a) * rFelt, zPos]);
            }
            const yokeGeo = makeTaperedTube(arcPts, 0.0075 * S, 12, 8, { profile: 'strap', widthHint: [0, 0, 1] });
            standGroup.add(makeMesh(`cradle_yoke_${tag}`, yokeGeo, matBrass));
            yokeGeo.dispose();

            const feltGeo = makeTaperedTube(feltPts, 0.0055 * S, 10, 6, { profile: 'strap', widthHint: [0, 0, 1] });
            standGroup.add(makeMesh(`cradle_felt_pad_${tag}`, feltGeo, matFelt));
            feltGeo.dispose();
        }

        const plaqueFrameGeo = makeRecessedPanel(0.088 * S, 0.022 * S, 0.008 * S, 0.004 * S, 0.002 * S, 0.002 * S, { upAxis: '+z' });
        const plaqueFrame = makeMesh('cradle_plaque_frame', plaqueFrameGeo, matBrass);
        plaqueFrame.position.set(0, plinthTopY - L.plinthH * 0.5, L.plinthD * 0.5 + 0.002 * S);
        standGroup.add(plaqueFrame);
        plaqueFrameGeo.dispose();

        mountSurfaceDecal('cradle_plaque_decal', plaqueFrame, matPlaque, [0.076 * S, 0.015 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0025 * S, conformToSurface: 'auto', parent: standGroup
        });

        addAutoCollider(standGroup, { name: 'col_spyglass_cradle', type: 'box', parentNode: animGroup, layer: 'prop' });
    } else {
        // Low-profile anti-roll brass rest lugs when cradle stand is omitted
        const lugGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.2);
        for (const [tag, zPos] of [['front', halfMain - 0.015 * S], ['rear', -halfMain + 0.015 * S]]) {
            const lug = makeMesh(`spyglass_rest_lug_${tag}`, lugGeo, matBrassDark);
            lug.position.set(0, -L.rLeather - 0.002 * S, zPos);
            barrelGroup.add(lug);
        }
        lugGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.barrelY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.barrelY, 0], [Math.PI * 0.5, 0, 0], { provides: 'tool' });
    addSocket('tip_fx', animGroup, [0, L.barrelY, L.bellFrontZ + 0.01 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });
    addAutoCollider(barrelGroup, { name: 'col_spyglass_barrel', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
// Asset: wooden_recurve_bow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi laminated wooden recurve bow with horn siyah tips, brass collars, prismatic string draw, and optional ranger kit.
// Pivot: grip-center [0, 0, 0] | Forward: +Z (arrow launch) | Vertical: +Y/-Y limbs

export const meta = {
    id: 'wooden_recurve_bow',
    name: 'Wooden Recurve Bow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'bowstring_draw'],
    sceneTags: ['weapon', 'bow', 'recurve', 'ranger', 'wood', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'warm_yew', options: ['warm_yew', 'dark_walnut', 'elven_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.28, min: 1.04, max: 1.52, step: 0.08 },
        limbRecurve: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasRangerKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Yew Recurve', values: { woodFinish: 'warm_yew', accentColor: '', bowHeight: 1.28, limbRecurve: 1.0, hasRangerKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Shortbow', values: { woodFinish: 'dark_walnut', accentColor: '', bowHeight: 1.04, limbRecurve: 0.8, hasRangerKit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Warbow', values: { woodFinish: 'dark_walnut', accentColor: '#FF9E2C', bowHeight: 1.52, limbRecurve: 1.25, hasRangerKit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Elven Bow', values: { woodFinish: 'elven_ash', accentColor: '#00E5FF', bowHeight: 1.36, limbRecurve: 1.1, hasRangerKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hunter Field Bow', values: { woodFinish: 'warm_yew', accentColor: '#56A846', bowHeight: 1.2, limbRecurve: 1.2, hasRangerKit: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'leather_arrow_quiver', 'fletched_hunting_arrow', 'wooden_target_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['warm_yew', 'dark_walnut', 'elven_ash'], 'warm_yew');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 1.04, 1.52, 1.28);
    const limbRecurve = clamp(options.limbRecurve, 0.75, 1.25, 1.0);
    const hasRangerKit = options.hasRangerKit !== undefined ? Boolean(options.hasRangerKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bowHeight, limbRecurve, hasRangerKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: woodFinish === 'elven_ash' ? 'epic' : 'rare'
    });

    const PALETTES = {
        warm_yew: { woodMain: '#9C6B3F', woodBelly: '#6E4726', leather: '#5A3A22', brass: '#D4A24C', horn: '#E6DCC6', tassel: '#3B8C5A', glow: '#56E39F' },
        dark_walnut: { woodMain: '#6E4726', woodBelly: '#4A2E19', leather: '#3F281A', brass: '#C7923E', horn: '#DCCEB2', tassel: '#C93B4B', glow: '#FF9E2C' },
        elven_ash: { woodMain: '#B69A72', woodBelly: '#82694A', leather: '#4C3B30', brass: '#D8B768', horn: '#F0ECE0', tassel: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.warm_yew;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfH = bowHeight * 0.5 * S;
    const recurveAmt = limbRecurve * S;

    const L = strictLayout({
        S,
        halfH,
        riserHalfH: 0.185 * S,
        riserThickX: 0.044 * S,
        riserFrontZ: 0.046 * S,
        riserBackZ: -0.026 * S,
        rGrip: 0.024 * S,
        gripBotY: -0.082 * S,
        gripTopY: 0.058 * S,
        arrowShelfY: 0.078 * S,
        limbBaseZ: 0.028 * S,
        limbMidZ: -0.115 * recurveAmt,
        limbTipZ: -0.048 * recurveAmt,
        nockY: halfH * 0.945,
        nockZ: -0.068 * recurveAmt,
        stringZ: -0.175 * S - 0.025 * recurveAmt,
        drawStroke: 0.30 * S,
        muzzleZ: 0.13 * S,
        rString: 0.0045 * S,
        rBolt: 0.0085 * S,
        rLoop: 0.011 * S,
        rPin: 0.006 * S,
        hasRangerKit: hasRangerKit ? 1 : 0
    });

    const matWoodMain = makeMat('mat_bow_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.72, metalness: 0.03, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matWoodBelly = makeMat('mat_bow_wood_belly', 'wood_natural', {
        color: pal.woodBelly, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_bow_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_bow_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matHorn = makeMat('mat_bow_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
    });
    const matString = makeMat('mat_bow_string', 'cloth_accent', {
        color: '#E8DFC8', roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.warm_yew;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_wood_main) matByName.mat_bow_wood_main.color.set(p.woodMain);
        if (matByName.mat_bow_wood_belly) matByName.mat_bow_wood_belly.color.set(p.woodBelly);
        if (matByName.mat_bow_leather) matByName.mat_bow_leather.color.set(p.leather);
        if (matByName.mat_bow_brass) matByName.mat_bow_brass.color.set(p.brass);
        if (matByName.mat_bow_horn) matByName.mat_bow_horn.color.set(p.horn);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.25);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    // 1. Sculpted Chunky Riser with Reflex Contour & Arrow-Shelf Cutout
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.016 * S, -L.riserHalfH],
        [L.riserFrontZ * 0.92, -0.115 * S],
        [L.riserFrontZ, 0.012 * S],
        [L.riserFrontZ * 0.98, 0.125 * S],
        [0.016 * S, L.riserHalfH],
        [-0.022 * S, L.riserHalfH * 0.94],
        [-0.014 * S, 0.118 * S],
        [0.002 * S, L.arrowShelfY + 0.006 * S],
        [-0.022 * S, L.arrowShelfY - 0.004 * S],
        [L.riserBackZ, 0.012 * S],
        [L.riserBackZ * 0.92, -0.095 * S],
        [-0.022 * S, -L.riserHalfH * 0.94]
    ], L.riserThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.12);
    const riserMesh = markNamedPart(makeMesh('bow_riser_core', riserGeo, matWoodMain));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const riserBellyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.008 * S, -L.riserHalfH * 0.86],
        [0.028 * S, -0.10 * S],
        [0.028 * S, 0.10 * S],
        [0.008 * S, L.riserHalfH * 0.86],
        [-0.016 * S, L.riserHalfH * 0.82],
        [-0.016 * S, -L.riserHalfH * 0.82]
    ], L.riserThickX + 0.012 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const riserBelly = makeMesh('bow_riser_inlay', riserBellyGeo, matWoodBelly);
    riserBelly.position.set(0, 0, 0.008 * S);
    animGroup.add(riserBelly);
    riserBellyGeo.dispose();

    // 2. Ergonomic Leather-Wrapped Grip Centered Strictly at [0, 0, 0]
    const gripCoreGeo = makeLatheProfile([
        [0, L.gripBotY],
        [L.rGrip * 1.02, L.gripBotY],
        [L.rGrip * 1.12, L.gripBotY + 0.025 * S],
        [L.rGrip * 0.98, 0],
        [L.rGrip * 1.14, L.gripTopY - 0.020 * S],
        [L.rGrip * 1.04, L.gripTopY],
        [0, L.gripTopY]
    ], 14, [0.96, 1.0, 1.18]);
    const gripCore = markNamedPart(makeMesh('bow_grip_leather', gripCoreGeo, matLeather));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.05 + 0.08 * Math.sin(((y - L.gripBotY) / (L.gripTopY - L.gripBotY)) * Math.PI)),
        L.gripBotY + 0.008 * S, L.gripTopY - 0.008 * S,
        { turns: 5.5, samples: 44, thickness: 0.0055 * S, width: 0.018 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    const gripWrap = makeMesh('bow_grip_wrap', gripWrapGeo, matLeather);
    gripWrap.scale.set(0.96, 1.0, 1.16);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    for (const [tag, cy] of [['top', L.gripTopY], ['bot', L.gripBotY]]) {
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.011 * S], [L.rGrip * 1.24, -0.011 * S], [L.rGrip * 1.32, 0], [L.rGrip * 1.24, 0.011 * S], [0, 0.011 * S]
        ], 14, [1.0, 1.0, 1.20]), 0.14);
        const collar = makeMesh(`grip_brass_collar_${tag}`, collarGeo, matBrass);
        collar.position.set(0, cy, 0.002 * S);
        animGroup.add(collar);
        collarGeo.dispose();
    }

    // 3. Upper & Lower Laminated Recurve Limbs, Brass Fade-Out Collars, and Horn Siyah Tips
    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    const loopGeo = new THREE.TorusGeometry(L.rLoop, 0.0038 * S, 6, 12);

    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'upper' : 'lower';

        // Brass fade-out collar clamping limb into riser
        const ferruleGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.riserThickX * 1.26, 0.044 * S, 0.056 * S, 0.009 * S, 2, 2.45), 0.14
        );
        const ferrule = markNamedPart(makeMesh(`limb_collar_${tag}`, ferruleGeo, matBrass));
        ferrule.position.set(0, sy * (L.riserHalfH - 0.012 * S), 0.008 * S);
        ferrule.rotation.x = sy * 0.24;
        animGroup.add(ferrule);
        ferruleGeo.dispose();

        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`limb_bolt_${tag}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.riserThickX * 0.64), sy * (L.riserHalfH - 0.012 * S), 0.008 * S);
            animGroup.add(bolt);
        }

        // Recurve spline control points (outer back wood laminate)
        const limbBackPts = [
            [0, sy * (L.riserHalfH - 0.025 * S), 0.014 * S],
            [0, sy * (L.riserHalfH + (L.halfH - L.riserHalfH) * 0.22), -0.026 * recurveAmt],
            [0, sy * (L.riserHalfH + (L.halfH - L.riserHalfH) * 0.54), L.limbMidZ],
            [0, sy * (L.riserHalfH + (L.halfH - L.riserHalfH) * 0.80), L.limbMidZ * 0.92],
            [0, sy * L.nockY, L.nockZ],
            [0, sy * L.halfH, L.limbTipZ]
        ];
        const limbBackRadii = [0.026 * S, 0.024 * S, 0.021 * S, 0.017 * S, 0.013 * S, 0.009 * S];
        const limbBackGeo = makeTaperedTube(limbBackPts, limbBackRadii, 22, 10, {
            profile: 'rect', aspect: 0.44, squareness: 0.72, normalHint: [0, 0, 1], capEnds: true
        });
        const limbBack = markNamedPart(makeMesh(`bow_limb_back_${tag}`, limbBackGeo, matWoodMain));
        animGroup.add(limbBack);
        limbBackGeo.dispose();

        // Inner belly heartwood laminate (stepped -Z & narrower in X for zero Z-fighting)
        const limbBellyPts = limbBackPts.slice(0, 5).map(([x, y, z], idx) => [
            x, y, z - (0.0085 - idx * 0.0008) * S
        ]);
        const limbBellyRadii = [0.021 * S, 0.019 * S, 0.0165 * S, 0.013 * S, 0.0095 * S];
        const limbBellyGeo = makeTaperedTube(limbBellyPts, limbBellyRadii, 18, 8, {
            profile: 'rect', aspect: 0.36, squareness: 0.65, normalHint: [0, 0, 1], capEnds: true
        });
        const limbBelly = makeMesh(`bow_limb_belly_${tag}`, limbBellyGeo, matWoodBelly);
        animGroup.add(limbBelly);
        limbBellyGeo.dispose();

        // Sculpted horn siyah tip overlay
        const siyahPts = [
            [0, sy * (L.riserHalfH + (L.halfH - L.riserHalfH) * 0.78), L.limbMidZ * 0.90 + 0.004 * S],
            [0, sy * L.nockY, L.nockZ + 0.004 * S],
            [0, sy * (L.halfH + 0.018 * S), L.limbTipZ + 0.014 * S]
        ];
        const siyahGeo = bakeConvexEdgeHighlight(makeTaperedTube(siyahPts, [0.017 * S, 0.014 * S, 0.008 * S], 10, 8, {
            profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, 1], capEnds: true
        }), 0.12);
        const siyah = markNamedPart(makeMesh(`bow_siyah_horn_${tag}`, siyahGeo, matHorn));
        animGroup.add(siyah);
        siyahGeo.dispose();

        // Horn string-nock collar & bowstring end loop
        const nockGeo = makeLatheProfile([
            [0, -0.010 * S], [0.016 * S, -0.010 * S], [0.012 * S, 0], [0.016 * S, 0.010 * S], [0, 0.010 * S]
        ], 10);
        const nockCollar = makeMesh(`bow_nock_collar_${tag}`, nockGeo, matBrass);
        nockCollar.position.set(0, sy * L.nockY, L.nockZ);
        nockCollar.rotation.x = sy * -0.45;
        animGroup.add(nockCollar);
        nockGeo.dispose();

        const stringLoop = makeMesh(`bow_string_loop_${tag}`, loopGeo, matString);
        stringLoop.position.set(0, sy * L.nockY, L.nockZ - 0.006 * S);
        stringLoop.rotation.x = Math.PI * 0.5 + sy * -0.35;
        animGroup.add(stringLoop);

        // Optional mid-limb sinew & brass bindings when ranger kit is active
        if (hasRangerKit) {
            const wrapY = sy * (L.riserHalfH + (L.halfH - L.riserHalfH) * 0.42);
            const wrapZ = L.limbMidZ * 0.78;
            const wrapGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.032 * S, 0.007 * S, 2, 2.4);
            const wrapMesh = makeMesh(`limb_leather_wrap_${tag}`, wrapGeo, matLeather);
            wrapMesh.position.set(0, wrapY, wrapZ);
            wrapMesh.rotation.x = sy * 0.36;
            animGroup.add(wrapMesh);
            wrapGeo.dispose();

            const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.010 * S, 0.036 * S, 0.003 * S, 2, 2.4), 0.14);
            const ringMesh = makeMesh(`limb_brass_band_${tag}`, ringGeo, matBrass);
            ringMesh.position.set(0, wrapY, wrapZ);
            ringMesh.rotation.x = sy * 0.36;
            animGroup.add(ringMesh);
            ringGeo.dispose();
        }
    }
    boltGeo.dispose();
    loopGeo.dispose();

    // 4. Bowstring & Prismatic String-Pull Pivot (-Z draw stroke)
    const strUpperGeo = makeTaperedTube([
        [0, L.nockY, L.nockZ - 0.004 * S],
        [0, (L.nockY + L.arrowShelfY) * 0.5, (L.nockZ + L.stringZ) * 0.5],
        [0, L.arrowShelfY, L.stringZ]
    ], L.rString, 10, 6, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('bowstring_upper', strUpperGeo, matString)));
    strUpperGeo.dispose();

    const strLowerGeo = makeTaperedTube([
        [0, L.arrowShelfY, L.stringZ],
        [0, (L.arrowShelfY - L.nockY) * 0.5, (L.stringZ + L.nockZ) * 0.5],
        [0, -L.nockY, L.nockZ - 0.004 * S]
    ], L.rString, 10, 6, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('bowstring_lower', strLowerGeo, matString)));
    strLowerGeo.dispose();

    const stringPullPivot = markNamedPart(mountPivotAtLocal('string_pull_pivot', animGroup, [0, L.arrowShelfY, L.stringZ], {
        role: 'bowstring_draw', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] }, defaultOpenRatio: 0
    }));
    const stringOffset = makeOffsetGroup(stringPullPivot, 'string_pull_offset', [0, 0, 0], [0, 0, 0]);

    const servingGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rString * 1.65, -0.055 * S], [L.rString * 1.85, 0],
        [L.rString * 1.65, 0.055 * S], [0, 0.055 * S]
    ], 10);
    stringOffset.add(makeMesh('bowstring_serving', servingGeo, matLeather));
    servingGeo.dispose();

    for (const [tag, ny] of [['top', 0.011 * S], ['bot', -0.011 * S]]) {
        const beadGeo = makeLatheProfile([
            [0, -0.0045 * S], [L.rString * 2.3, -0.0045 * S], [L.rString * 2.5, 0],
            [L.rString * 2.3, 0.0045 * S], [0, 0.0045 * S]
        ], 8);
        const bead = makeMesh(`string_nock_bead_${tag}`, beadGeo, matBrass);
        bead.position.set(0, ny, 0);
        stringOffset.add(bead);
        beadGeo.dispose();
    }

    // 5. Focal Rune Medallion (`core_pivot`) & Riser Crest Decal
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.022 * S, 0.007 * S, 2, 2.45), 0.14);
    const bezel = makeMesh('riser_gem_bezel', bezelGeo, matBrass);
    bezel.position.set(0, L.arrowShelfY + 0.048 * S, L.riserFrontZ - 0.002 * S);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.arrowShelfY + 0.048 * S, L.riserFrontZ + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.16);
    corePivot.add(makeMesh('bow_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const crestMat = makeCanvasDecal('mat_bow_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.10);
        ctx2d.lineTo(w * 0.84, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.90);
        ctx2d.lineTo(w * 0.16, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.68, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.lineTo(w * 0.32, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('bow_riser_crest_l', riserMesh, crestMat, [0.038 * S, 0.072 * S], {
        face: '+x', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Optional Ranger Kit: Leather Arrow Rest, Side Brass Sight Pin & Skinned Lower-Limb Tassel
    if (hasRangerKit) {
        const restGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.036 * S, 0.004 * S, 2, 2.3);
        const restPad = makeMesh('bow_arrow_rest_pad', restGeo, matLeather);
        restPad.position.set(0.008 * S, L.arrowShelfY - 0.004 * S, 0.006 * S);
        animGroup.add(restPad);
        restGeo.dispose();

        // Side-mounted brass sight bracket on -X (keeps +Z arrow corridor completely unobstructed)
        const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.014 * S], [0.056 * S, -0.010 * S], [0.062 * S, 0.012 * S], [0, 0.014 * S]
        ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        const sightBracket = markNamedPart(makeMesh('bow_sight_bracket', bracketGeo, matBrass));
        sightBracket.position.set(-L.riserThickX * 0.54, L.arrowShelfY + 0.022 * S, 0.016 * S);
        animGroup.add(sightBracket);
        bracketGeo.dispose();

        const sightRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0038 * S, 6, 14);
        const sightRing = makeMesh('bow_sight_ring', sightRingGeo, matBrass);
        sightRing.position.set(-L.riserThickX * 0.54 - 0.012 * S, L.arrowShelfY + 0.024 * S, 0.072 * S);
        animGroup.add(sightRing);
        sightRingGeo.dispose();

        const pinGeo = new THREE.SphereGeometry(L.rPin, 8, 6);
        const sightPin = makeMesh('bow_sight_pin', pinGeo, matGem, false);
        sightPin.position.set(-L.riserThickX * 0.54 - 0.012 * S, L.arrowShelfY + 0.024 * S, 0.072 * S);
        animGroup.add(sightPin);
        pinGeo.dispose();

        // Skinned ranger tassel hanging cleanly from lower brass collar
        const tasselRingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 10);
        const tasselRing = makeMesh('bow_tassel_ring', tasselRingGeo, matBrass);
        tasselRing.position.set(0, -L.riserHalfH - 0.008 * S, 0.032 * S);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        tasselRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserHalfH - 0.016 * S, 0.032 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_ranger_tassel', [
            [0, 0, 0], [0.006 * S, -0.068 * S, 0.008 * S], [0.010 * S, -0.138 * S, 0.012 * S]
        ], [0.012 * S, 0.019 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 7. Standard Hardware Sockets & Analytical Physics Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', stringOffset, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowShelfY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_bow_envelope', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(riserMesh, { name: 'col_bow_riser', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
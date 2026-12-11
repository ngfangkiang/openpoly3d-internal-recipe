// Asset: elven_silver_bow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi elven recurve bow with silver limbs, filigree medallions, moonstone core, and skinned silk ribbon.

export const meta = {
    id: 'elven_silver_bow',
    name: 'Elven Silver Bow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'elven', 'silver', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.28, min: 1.04, max: 1.48, step: 0.08 },
        recurveDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasSilkRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silver Moonbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.28, recurveDepth: 0.24, hasSilkRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Recurve', values: { rarity: 'rare', accentColor: '', bowHeight: 1.04, recurveDepth: 0.18, hasSilkRibbon: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Highborne Longbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.48, recurveDepth: 0.30, hasSilkRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Nightbow', values: { rarity: 'epic', accentColor: '#00E5FF', bowHeight: 1.32, recurveDepth: 0.26, hasSilkRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deep-Curve Warbow', values: { rarity: 'epic', accentColor: '#FF9E2C', bowHeight: 1.16, recurveDepth: 0.32, hasSilkRibbon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_starlight_arrow', 'elven_leaf_quiver', 'golden_vinyl_ranger', 'elven_moonblade_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 1.04, 1.48, 1.28);
    const recurveDepth = clamp(options.recurveDepth, 0.18, 0.32, 0.24);
    const hasSilkRibbon = options.hasSilkRibbon !== undefined ? Boolean(options.hasSilkRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, recurveDepth, hasSilkRibbon, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { silver: '#CBD6E2', gold: '#A6B4C4', core: '#35404E', grip: '#2F4D3F', ribbon: '#3B8C5A', string: '#E4ECF2', glow: '#4DE6B8' },
        epic: { silver: '#D4DCEB', gold: '#C4A8D8', core: '#2E2B3E', grip: '#3F2D4A', ribbon: '#7D5CE6', string: '#EAE6F5', glow: '#A371F7' },
        legendary: { silver: '#E2EAF2', gold: '#D8B362', core: '#363C47', grip: '#4D3526', ribbon: '#2F7AD6', string: '#EEF4FA', glow: '#5CE1FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfH = bowHeight * 0.5 * S;
    const curveD = recurveDepth * S;
    const L = strictLayout({
        S,
        halfH,
        curveD,
        gripHalfH: 0.082 * S,
        rGrip: 0.023 * S,
        riserHalfH: 0.185 * S,
        riserThickX: 0.052 * S,
        riserFrontZ: 0.068 * S,
        riserBackZ: -0.036 * S,
        shelfY: 0.062 * S,
        rMedallion: 0.032 * S,
        rGem: 0.034 * S,
        rRivet: 0.0085 * S,
        rString: 0.0045 * S,
        rRing: 0.018 * S,
        nockZ: -curveD * 0.68,
        tipY: halfH * 0.96,
        tipZ: -curveD * 0.52,
        drawStroke: 0.24 * S
    });

    const matSilver = makeMat('mat_bow_silver', 'metal_hardware', { color: pal.silver, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGold = makeMat('mat_bow_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_bow_core', 'wood_natural', { color: pal.core, roughness: 0.66, metalness: 0.06, microKind: 'wood' });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matRibbon = makeMat('mat_bow_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matString = makeMat('mat_bow_string', 'cloth_accent', { color: pal.string, roughness: 0.70, metalness: 0.06 });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_silver) matByName.mat_bow_silver.color.set(p.silver);
        if (matByName.mat_bow_gold) matByName.mat_bow_gold.color.set(p.gold);
        if (matByName.mat_bow_core) matByName.mat_bow_core.color.set(p.core);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_ribbon) matByName.mat_bow_ribbon.color.set(p.ribbon);
        if (matByName.mat_bow_string) matByName.mat_bow_string.color.set(p.string);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.35);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    // Layer 4: Ergonomic wrapped bow grip centered strictly at [0, 0, 0]
    const gripProfile = [
        [0, -L.gripHalfH],
        [L.rGrip * 1.08, -L.gripHalfH],
        [L.rGrip * 1.12, -L.gripHalfH * 0.65],
        [L.rGrip * 0.96, -L.gripHalfH * 0.18],
        [L.rGrip * 1.04, L.gripHalfH * 0.22],
        [L.rGrip * 1.10, L.gripHalfH * 0.72],
        [L.rGrip * 1.06, L.gripHalfH],
        [0, L.gripHalfH]
    ];
    const gripCoreGeo = makeLatheProfile(gripProfile, 14, [0.92, 1.0, 1.12]);
    const gripCore = markNamedPart(makeMesh('bow_grip_core', gripCoreGeo, matGrip));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.02 + 0.08 * Math.abs(y / L.gripHalfH)),
        -L.gripHalfH * 0.84, L.gripHalfH * 0.84,
        { turns: 5.5, samples: 44, thickness: 0.0055 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('bow_grip_wrap', wrapGeo, matGrip));
    gripWrap.scale.set(0.95, 1.0, 1.12);
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    for (const sy of [-1, 1]) {
        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S],
            [L.rGrip * 1.28, -0.014 * S],
            [L.rGrip * 1.42, 0],
            [L.rGrip * 1.26, 0.014 * S],
            [0, 0.014 * S]
        ], 14, [0.96, 1.0, 1.18]), 0.12);
        const ferrule = makeMesh(`bow_grip_ferrule_${sy > 0 ? 'upper' : 'lower'}`, ferruleGeo, matGold);
        ferrule.position.set(0, sy * (L.gripHalfH + 0.004 * S), 0);
        animGroup.add(ferrule);
        ferruleGeo.dispose();
    }

    // Layer 1 & 3: Sculpted Riser Core, Wing Guards, Arrow Shelf & Medallions
    const riserPts = [
        [L.riserBackZ * 0.72, -L.riserHalfH],
        [L.riserFrontZ * 0.72, -L.riserHalfH * 0.92],
        [L.riserFrontZ * 1.04, -L.gripHalfH * 0.72],
        [L.riserFrontZ * 1.18, 0],
        [L.riserFrontZ * 1.04, L.gripHalfH * 0.72],
        [L.riserFrontZ * 0.72, L.riserHalfH * 0.92],
        [L.riserBackZ * 0.72, L.riserHalfH],
        [L.riserBackZ * 0.35, L.gripHalfH * 0.85],
        [0.016 * S, L.gripHalfH * 0.55],
        [0.016 * S, -L.gripHalfH * 0.55],
        [L.riserBackZ * 0.35, -L.gripHalfH * 0.85]
    ];
    const riserCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(riserPts, L.riserThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.12);
    const riserCore = markNamedPart(makeMesh('bow_riser_core', riserCoreGeo, matCore));
    animGroup.add(riserCore);
    riserCoreGeo.dispose();

    for (const sy of [-1, 1]) {
        const wingPts = [
            [L.riserFrontZ * 0.55, sy * (L.gripHalfH * 0.52)],
            [L.riserFrontZ * 1.56, sy * (L.gripHalfH * 1.15)],
            [L.riserFrontZ * 1.85, sy * (L.riserHalfH * 0.96)],
            [L.riserFrontZ * 1.15, sy * (L.riserHalfH * 1.24)],
            [L.riserBackZ * 0.40, sy * (L.riserHalfH * 1.08)],
            [L.riserBackZ * 0.20, sy * (L.gripHalfH * 0.92)]
        ];
        if (sy < 0) wingPts.reverse();
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.riserThickX * 0.74, 0.008 * S, {
            axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
        }), 0.15);
        const wingMesh = markNamedPart(makeMesh(`bow_riser_wing_${sy > 0 ? 'upper' : 'lower'}`, wingGeo, matSilver));
        animGroup.add(wingMesh);
        wingGeo.dispose();

        const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.06, 0.028 * S, 0.068 * S, 0.008 * S, 2, 2.5), 0.14);
        const trimMesh = makeMesh(`bow_riser_collar_${sy > 0 ? 'upper' : 'lower'}`, trimGeo, matGold);
        trimMesh.position.set(0, sy * (L.riserHalfH * 0.98), 0.018 * S);
        trimMesh.rotation.x = sy * -0.18;
        animGroup.add(trimMesh);
        trimGeo.dispose();
    }

    // Asymmetric sculpted arrow rest shelf on +X side (zero obstruction on +Z bore corridor)
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.072 * S, 0.005 * S, 2, 2.4), 0.12);
    const shelfMesh = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matGold));
    shelfMesh.position.set(L.riserThickX * 0.58, L.shelfY, 0.034 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    // Front crescent cradle & core_pivot moonstone crystal
    const cradlePts = [
        [L.riserFrontZ * 0.75, -0.056 * S],
        [L.riserFrontZ * 1.48, -0.044 * S],
        [L.riserFrontZ * 1.72, -0.018 * S],
        [L.riserFrontZ * 1.32, -0.014 * S],
        [L.riserFrontZ * 1.18, 0],
        [L.riserFrontZ * 1.32, 0.014 * S],
        [L.riserFrontZ * 1.72, 0.018 * S],
        [L.riserFrontZ * 1.48, 0.044 * S],
        [L.riserFrontZ * 0.75, 0.056 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, L.riserThickX * 0.82, 0.007 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const cradleMesh = markNamedPart(makeMesh('bow_core_cradle', cradleGeo, matGold));
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.riserFrontZ * 1.62], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.16);
    const gemMesh = makeMesh('bow_moonstone_core', gemGeo, matGem, false);
    gemMesh.scale.set(0.78, 1.35, 0.78);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // Circular elven filigree medallions + decals on both +X and -X sides of riser
    const filigreeDecalMat = makeCanvasDecal('mat_bow_filigree_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.core, primaryColor: pal.gold, accentColor: glowHex, transparentBg: false
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.32 });

    for (const sx of [-1, 1]) {
        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S],
            [L.rMedallion, -0.008 * S],
            [L.rMedallion * 0.96, 0.006 * S],
            [L.rMedallion * 0.84, 0.011 * S],
            [0, 0.011 * S]
        ], 16), 0.12);
        const medMesh = markNamedPart(makeMesh(`bow_riser_medallion_${sx > 0 ? 'l' : 'r'}`, medGeo, matGold));
        medMesh.position.set(sx * (L.riserThickX * 0.46), 0, 0.042 * S);
        medMesh.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(medMesh);
        medGeo.dispose();

        const decalSize = L.rMedallion * 1.46;
        mountSurfaceDecal(`bow_filigree_decal_${sx > 0 ? 'l' : 'r'}`, medMesh, filigreeDecalMat, [decalSize, decalSize], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
        });
    }

    // Layer 2: Sweeping Recurve Limbs (Inner Heartwood Spine + Faceted Silver Outer Sheath + Leaf Finials)
    const limbCrossSection = [
        [0, 1.0], [0.72, 0.62], [1.0, 0], [0.72, -0.62],
        [0, -1.0], [-0.72, -0.62], [-1.0, 0], [-0.72, 0.62]
    ];
    const evalLimbPoint = (sy, t) => {
        const y0 = L.riserHalfH * 0.92;
        const y = sy * (y0 + t * (L.halfH - y0));
        const z = 0.022 * S
            + Math.sin(t * Math.PI * 0.92) * (L.curveD * 0.28)
            - Math.pow(t, 1.55) * (L.curveD * 1.08)
            + Math.pow(Math.max(0, t - 0.68) / 0.32, 2.0) * (L.curveD * 0.42);
        return [0, y, z];
    };

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const tipNockPositions = {};

    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'upper' : 'lower';
        const limbPts = [];
        const spinePts = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            const pt = evalLimbPoint(sy, t);
            limbPts.push(pt);
            spinePts.push([0, pt[1], pt[2] - 0.010 * S]);
        }

        const spineGeo = makeTaperedTube(spinePts, [0.020 * S, 0.017 * S, 0.013 * S, 0.009 * S], 14, 8, {
            profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, -1]
        });
        animGroup.add(markNamedPart(makeMesh(`bow_limb_spine_${tag}`, spineGeo, matCore)));
        spineGeo.dispose();

        const stations = [
            { t: 0.0, profile: limbCrossSection, scaleX: 0.024 * S, scaleY: 0.028 * S },
            { t: 0.25, profile: limbCrossSection, scaleX: 0.028 * S, scaleY: 0.025 * S },
            { t: 0.62, profile: limbCrossSection, scaleX: 0.022 * S, scaleY: 0.020 * S },
            { t: 0.88, profile: limbCrossSection, scaleX: 0.016 * S, scaleY: 0.016 * S },
            { t: 1.0, profile: limbCrossSection, scaleX: 0.011 * S, scaleY: 0.012 * S }
        ];
        const sheathGeo = bakeConvexEdgeHighlight(makeLoftSurface(limbPts, stations, {
            tubularSeg: 18, radialSeg: 8, normalHint: [1, 0, 0], smoothCapNormals: true
        }), 0.15);
        animGroup.add(markNamedPart(makeMesh(`bow_limb_silver_${tag}`, sheathGeo, matSilver)));
        sheathGeo.dispose();

        // Mid-limb gold filigree band + embedded moonstone gem
        const midPt = evalLimbPoint(sy, 0.44);
        const midNext = evalLimbPoint(sy, 0.50);
        const midPitch = Math.atan2(midNext[2] - midPt[2], Math.abs(midNext[1] - midPt[1]));
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.008 * S, 2, 2.5), 0.14);
        const bandMesh = markNamedPart(makeMesh(`bow_limb_band_${tag}`, bandGeo, matGold));
        bandMesh.position.set(0, midPt[1], midPt[2] - 0.002 * S);
        bandMesh.rotation.x = sy * midPitch;
        animGroup.add(bandMesh);
        bandGeo.dispose();

        if (roleProfile.enableEnergyCore) {
            const limbGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), 0.14);
            const limbGem = makeMesh(`bow_limb_gem_${tag}`, limbGemGeo, matGem, false);
            limbGem.position.set(0, midPt[1], midPt[2] + 0.024 * S);
            limbGem.scale.set(0.75, 1.35, 0.65);
            animGroup.add(limbGem);
            limbGemGeo.dispose();
        }

        // Rivets along riser wing & mid-band
        for (const sx of [-1, 1]) {
            const rivWing = makeMesh(`bow_wing_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matGold);
            rivWing.position.set(sx * (L.riserThickX * 0.42), sy * (L.riserHalfH * 0.72), L.riserFrontZ * 1.12);
            animGroup.add(rivWing);

            const rivBand = makeMesh(`bow_band_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSilver);
            rivBand.position.set(sx * (0.029 * S), midPt[1], midPt[2]);
            animGroup.add(rivBand);
        }

        // Sculpted Elven Leaf-Blade Tip Finial (Siyah)
        const tipPt = evalLimbPoint(sy, 0.96);
        const leafPts = [
            [-0.024 * S, -0.022 * S],
            [0.022 * S, -0.018 * S],
            [0.068 * S, 0.036 * S],
            [0.046 * S, 0.095 * S],
            [0.008 * S, 0.072 * S],
            [-0.032 * S, 0.028 * S]
        ];
        if (sy < 0) {
            for (const p of leafPts) p[1] = -p[1];
            leafPts.reverse();
        }
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.028 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.16);
        const leafMesh = markNamedPart(makeMesh(`bow_leaf_tip_${tag}`, leafGeo, matSilver));
        leafMesh.position.set(0, tipPt[1], tipPt[2]);
        animGroup.add(leafMesh);
        leafGeo.dispose();

        const nockCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.036 * S, 0.006 * S, 2, 2.4), 0.12);
        const nockCap = makeMesh(`bow_tip_nock_cap_${tag}`, nockCapGeo, matGold);
        nockCap.position.set(0, tipPt[1] + sy * 0.014 * S, tipPt[2] - 0.012 * S);
        animGroup.add(nockCap);
        nockCapGeo.dispose();

        tipNockPositions[tag] = [0, tipPt[1] + sy * 0.014 * S, tipPt[2] - 0.016 * S];
    }
    rivetGeo.dispose();

    // Layer 5: Bowstring + Prismatic Nock Pivot + Optional Skinned Silk Ribbon
    const upperNock = tipNockPositions.upper;
    const lowerNock = tipNockPositions.lower;
    const stringMidZ = upperNock[2];

    const stringUpperGeo = makeTaperedTube([
        [0, upperNock[1], upperNock[2]],
        [0, 0, stringMidZ]
    ], L.rString, 6, 6);
    animGroup.add(markNamedPart(makeMesh('bow_string_upper', stringUpperGeo, matString, false)));
    stringUpperGeo.dispose();

    const stringLowerGeo = makeTaperedTube([
        [0, 0, stringMidZ],
        [0, lowerNock[1], lowerNock[2]]
    ], L.rString, 6, 6);
    animGroup.add(markNamedPart(makeMesh('bow_string_lower', stringLowerGeo, matString, false)));
    stringLowerGeo.dispose();

    const servingGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rString * 1.65, -0.055 * S],
        [L.rString * 1.65, 0.055 * S],
        [0, 0.055 * S]
    ], 10);
    const servingMesh = makeMesh('bow_string_serving', servingGeo, matGold, false);
    servingMesh.position.set(0, 0, stringMidZ);
    animGroup.add(servingMesh);
    servingGeo.dispose();

    const nockPivot = markNamedPart(mountPivotAtLocal('string_nock_pivot', animGroup, [0, 0, stringMidZ], {
        role: 'bowstring_draw', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] }, defaultOpenRatio: 0
    }));
    const nockOffset = makeOffsetGroup(nockPivot, 'string_nock_offset', [0, 0, 0], [0, 0, 0]);
    const nockBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [0.012 * S, -0.008 * S], [0.014 * S, 0], [0.012 * S, 0.008 * S], [0, 0.012 * S]
    ], 10), 0.12);
    nockOffset.add(makeMesh('bow_string_nock_bead', nockBeadGeo, matSilver, false));
    nockBeadGeo.dispose();

    if (hasSilkRibbon) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.005 * S, 6, 12);
        const charmRing = makeMesh('bow_lower_charm_ring', ringGeo, matGold);
        charmRing.position.set(0, lowerNock[1] - 0.032 * S, lowerNock[2] + 0.018 * S);
        charmRing.rotation.y = Math.PI * 0.5;
        animGroup.add(charmRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, lowerNock[1] - 0.044 * S, lowerNock[2] + 0.018 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const ribbon = makeSkinnedTube('bow_silk_ribbon', [
            [0, 0, 0],
            [0.010 * S, -0.072 * S, -0.014 * S],
            [0.016 * S, -0.148 * S, -0.022 * S]
        ], [0.014 * S, 0.024 * S, 0.007 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of ribbon.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard Sockets & Analytical Physics Envelope
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', nockOffset, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.shelfY + 0.014 * S, L.riserFrontZ * 1.95], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
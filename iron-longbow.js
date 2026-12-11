// Asset: iron_longbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'iron_longbow',
    name: 'Iron Longbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_bow', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'longbow', 'iron', 'ranger', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.48, min: 1.24, max: 1.72, step: 0.08 },
        recurveDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.03 },
        hasHandGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Ranger Longbow', values: { rarity: 'rare', accentColor: '', bowHeight: 1.48, recurveDepth: 0.24, hasHandGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Shortbow', values: { rarity: 'common', accentColor: '', bowHeight: 1.24, recurveDepth: 0.18, hasHandGuard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Citadel Warbow', values: { rarity: 'epic', accentColor: '', bowHeight: 1.72, recurveDepth: 0.30, hasHandGuard: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Runeforged Nightbow', values: { rarity: 'epic', accentColor: '#00E5FF', bowHeight: 1.56, recurveDepth: 0.27, hasHandGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deep Recurve Hunter', values: { rarity: 'common', accentColor: '#FF9E2C', bowHeight: 1.40, recurveDepth: 0.33, hasHandGuard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iron_broadhead_arrow', 'ranger_leather_quiver', 'golden_vinyl_ranger', 'iron_hunting_crossbow'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 1.24, 1.72, 1.48);
    const recurveDepth = clamp(options.recurveDepth, 0.16, 0.34, 0.24);
    const hasHandGuard = options.hasHandGuard !== undefined ? Boolean(options.hasHandGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, recurveDepth, hasHandGuard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { iron: '#6E7884', darkIron: '#3A414A', brass: '#B68B4C', wood: '#6E4726', leather: '#5A3A22', cloth: '#3B8C5A', string: '#E2D4BC', glow: '#FF9E2C' },
        rare: { iron: '#8A96A6', darkIron: '#353C46', brass: '#D4A24C', wood: '#7E522C', leather: '#523420', cloth: '#2F6FD6', string: '#EAE0CC', glow: '#2F81F7' },
        epic: { iron: '#9AA8BC', darkIron: '#2B303C', brass: '#E0B254', wood: '#5C3D28', leather: '#3F2830', cloth: '#C93B4B', string: '#F0E8D8', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        halfH: bowHeight * 0.5 * S,
        recurveD: recurveDepth * S,
        gripHalfH: 0.088 * S,
        rGrip: 0.023 * S,
        riserHalfH: 0.205 * S,
        riserThickX: 0.044 * S,
        riserDepthZ: 0.064 * S,
        arrowRestY: 0.108 * S,
        stringZ: -recurveDepth * 0.90 * S,
        nockY: (bowHeight * 0.5 - 0.024) * S,
        muzzleZ: 0.145 * S,
        rString: 0.0042 * S,
        rRivet: 0.0075 * S,
        rSilencer: 0.017 * S,
        rGem: 0.022 * S,
        hasHandGuard
    });

    const matIron = makeMat('mat_bow_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matDarkIron = makeMat('mat_bow_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_bow_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_bow_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_bow_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_bow_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matString = makeMat('mat_bow_string', 'secondary_trim', {
        color: pal.string, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_iron) matByName.mat_bow_iron.color.set(p.iron);
        if (matByName.mat_bow_dark_iron) matByName.mat_bow_dark_iron.color.set(p.darkIron);
        if (matByName.mat_bow_brass) matByName.mat_bow_brass.color.set(p.brass);
        if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.wood);
        if (matByName.mat_bow_leather) matByName.mat_bow_leather.color.set(p.leather);
        if (matByName.mat_bow_cloth) matByName.mat_bow_cloth.color.set(p.cloth);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.30);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    // 1. Ergonomic Grip Core & Spiral Leather Wrap strictly centered at [0, 0, 0]
    const gripProfile = [
        [0, -L.gripHalfH],
        [L.rGrip * 1.18, -L.gripHalfH],
        [L.rGrip * 1.24, -L.gripHalfH * 0.72],
        [L.rGrip * 0.96, -L.gripHalfH * 0.30],
        [L.rGrip * 1.06, 0],
        [L.rGrip * 0.96, L.gripHalfH * 0.30],
        [L.rGrip * 1.24, L.gripHalfH * 0.72],
        [L.rGrip * 1.18, L.gripHalfH],
        [0, L.gripHalfH]
    ];
    const gripCoreGeo = makeLatheProfile(gripProfile, 16, [0.92, 1.0, 1.18]);
    const gripCore = markNamedPart(makeMesh('bow_grip_core', gripCoreGeo, matDarkIron));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => {
            const u = Math.abs(y) / L.gripHalfH;
            return L.rGrip * (1.08 + 0.14 * u * u);
        },
        -L.gripHalfH * 0.82,
        L.gripHalfH * 0.82,
        { turns: 5.5, samples: 48, thickness: 0.0055 * S, width: 0.017 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('bow_grip_wrap', gripWrapGeo, matLeather));
    gripWrap.scale.set(0.95, 1.0, 1.18);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    // 2. Sculpted Forged Iron Riser (Upper & Lower Bolsters + Arrow Shelf)
    const riserPts = [
        [-0.016 * S, -L.riserHalfH],
        [0.030 * S, -L.riserHalfH * 0.96],
        [0.044 * S, -L.riserHalfH * 0.56],
        [0.032 * S, -L.gripHalfH * 0.76],
        [0.014 * S, -L.gripHalfH * 0.45],
        [0.014 * S, L.gripHalfH * 0.45],
        [0.034 * S, L.gripHalfH * 0.78],
        [0.046 * S, L.riserHalfH * 0.58],
        [0.030 * S, L.riserHalfH * 0.96],
        [-0.016 * S, L.riserHalfH],
        [-0.030 * S, L.riserHalfH * 0.62],
        [-0.022 * S, L.gripHalfH * 0.82],
        [-0.016 * S, 0],
        [-0.022 * S, -L.gripHalfH * 0.82],
        [-0.030 * S, -L.riserHalfH * 0.62]
    ];
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(riserPts, L.riserThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const riserMesh = markNamedPart(makeMesh('bow_riser_main', riserGeo, matIron));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    for (const sx of [-1, 1]) {
        const face = sx > 0 ? '+x' : '-x';
        const plateGeo = makeRecessedPanel(0.014 * S, 0.072 * S, 0.044 * S, 0.008 * S, 0.005 * S, 0.003 * S, { upAxis: face });
        const plateU = makeMesh(`bow_riser_plate_u_${sx > 0 ? 'l' : 'r'}`, plateGeo, matDarkIron);
        plateU.position.set(sx * (L.riserThickX * 0.5 + 0.003 * S), L.riserHalfH * 0.68, 0.008 * S);
        animGroup.add(plateU);
        const plateL = makeMesh(`bow_riser_plate_l_${sx > 0 ? 'l' : 'r'}`, plateGeo, matDarkIron);
        plateL.position.set(sx * (L.riserThickX * 0.5 + 0.003 * S), -L.riserHalfH * 0.68, 0.008 * S);
        animGroup.add(plateL);
        plateGeo.dispose();
    }

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.48, 0.018 * S, 0.058 * S, 0.006 * S, 2, 2.4));
    const arrowShelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matBrass));
    arrowShelf.position.set(0.010 * S, L.arrowRestY - 0.014 * S, 0.018 * S);
    animGroup.add(arrowShelf);
    shelfGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.32, 0.044 * S, 0.062 * S, 0.010 * S, 2, 2.4));
    for (const sy of [1, -1]) {
        const collar = markNamedPart(makeMesh(`bow_limb_collar_${sy > 0 ? 'u' : 'l'}`, collarGeo, matBrass));
        collar.position.set(0, sy * (L.riserHalfH - 0.008 * S), 0.006 * S);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    // 3. Forged Iron Outer Limbs + Tempered Wood Belly Laminations + Iron Bands + Siyah Nock Horns
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.10, 0.028 * S, 0.046 * S, 0.007 * S, 2, 2.4));
    const nockCapGeo = makeLatheProfile([
        [0, -0.014 * S], [0.014 * S, -0.012 * S], [0.016 * S, 0.004 * S], [0.008 * S, 0.018 * S], [0, 0.020 * S]
    ], 12);

    const siyahBasePts = [
        [-0.018 * S, -0.036 * S],
        [0.018 * S, -0.026 * S],
        [0.030 * S, 0.024 * S],
        [0.016 * S, 0.068 * S],
        [-0.006 * S, 0.078 * S],
        [-0.024 * S, 0.056 * S],
        [-0.012 * S, 0.034 * S],
        [-0.028 * S, 0.018 * S],
        [-0.024 * S, -0.020 * S]
    ];

    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'upper' : 'lower';
        const limbPts = [
            [0, sy * (L.riserHalfH - 0.016 * S), 0.010 * S],
            [0, sy * (L.riserHalfH + (L.halfH - L.riserHalfH) * 0.28), -L.recurveD * 0.14],
            [0, sy * (L.riserHalfH + (L.halfH - L.riserHalfH) * 0.56), -L.recurveD * 0.48],
            [0, sy * (L.riserHalfH + (L.halfH - L.riserHalfH) * 0.80), -L.recurveD * 0.82],
            [0, sy * (L.halfH - 0.052 * S), -L.recurveD * 0.94]
        ];
        const limbIronGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            limbPts,
            [0.024 * S, 0.022 * S, 0.019 * S, 0.016 * S, 0.013 * S],
            20, 10,
            { profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1] }
        ), 0.12);
        animGroup.add(markNamedPart(makeMesh(`bow_limb_${tag}_iron`, limbIronGeo, matIron)));
        limbIronGeo.dispose();

        const bellyPts = [
            [0, sy * (L.riserHalfH - 0.010 * S), -0.006 * S],
            [0, sy * (L.riserHalfH + (L.halfH - L.riserHalfH) * 0.28), -L.recurveD * 0.14 - 0.014 * S],
            [0, sy * (L.riserHalfH + (L.halfH - L.riserHalfH) * 0.56), -L.recurveD * 0.48 - 0.013 * S],
            [0, sy * (L.riserHalfH + (L.halfH - L.riserHalfH) * 0.80), -L.recurveD * 0.82 - 0.011 * S],
            [0, sy * (L.halfH - 0.068 * S), -L.recurveD * 0.93 - 0.008 * S]
        ];
        const bellyGeo = makeTaperedTube(
            bellyPts,
            [0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S],
            18, 8,
            { profile: 'round', aspect: 0.78, normalHint: [0, 0, 1] }
        );
        animGroup.add(makeMesh(`bow_limb_${tag}_belly`, bellyGeo, matWood));
        bellyGeo.dispose();

        const bandSpecs = [
            { y: sy * (L.riserHalfH + (L.halfH - L.riserHalfH) * 0.30), z: -L.recurveD * 0.16, rx: sy * 0.28, sc: 0.96, hasRune: true },
            { y: sy * (L.riserHalfH + (L.halfH - L.riserHalfH) * 0.66), z: -L.recurveD * 0.62, rx: sy * 0.52, sc: 0.82, hasRune: false }
        ];
        for (const [bi, bs] of bandSpecs.entries()) {
            const band = makeMesh(`bow_limb_band_${tag}_${bi + 1}`, bandGeo, bi === 0 ? matDarkIron : matBrass);
            band.position.set(0, bs.y, bs.z);
            band.rotation.x = bs.rx;
            band.scale.setScalar(bs.sc);
            animGroup.add(band);

            for (const sx of [-1, 1]) {
                const riv = makeMesh(`bow_band_rivet_${tag}_${bi + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
                riv.position.set(sx * (L.riserThickX * 0.56 * bs.sc), bs.y, bs.z);
                animGroup.add(riv);
            }
            if (bs.hasRune && roleProfile.enableEnergyCore) {
                const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
                const stud = makeMesh(`bow_limb_rune_${tag}`, studGeo, matGem, false);
                stud.position.set(0, bs.y, bs.z + 0.022 * S * bs.sc);
                animGroup.add(stud);
                studGeo.dispose();
            }
        }

        const siyahPts = sy > 0 ? siyahBasePts : siyahBasePts.map(([u, v]) => [u, -v]).reverse();
        const siyahGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(siyahPts, 0.030 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
        }), 0.14);
        const siyah = markNamedPart(makeMesh(`bow_siyah_${tag}`, siyahGeo, matDarkIron));
        siyah.position.set(0, sy * (L.halfH - 0.056 * S), -L.recurveD * 0.93);
        animGroup.add(siyah);
        siyahGeo.dispose();

        const nockCap = makeMesh(`bow_nock_cap_${tag}`, nockCapGeo, matBrass);
        nockCap.position.set(0, sy * (L.halfH + 0.018 * S), -L.recurveD * 0.90);
        nockCap.rotation.x = sy > 0 ? 0.34 : Math.PI - 0.34;
        animGroup.add(nockCap);
    }
    bandGeo.dispose();
    nockCapGeo.dispose();

    // 4. Taut Bowstring, Brass Nocking Serving & String Silencer Puffs
    const stringPts = [
        [0, L.nockY, L.stringZ],
        [0, L.nockY * 0.5, L.stringZ],
        [0, L.arrowRestY, L.stringZ],
        [0, -L.nockY * 0.5, L.stringZ],
        [0, -L.nockY, L.stringZ]
    ];
    const stringGeo = makeTaperedTube(stringPts, L.rString, 20, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('bow_string_main', stringGeo, matString, false)));
    stringGeo.dispose();

    const servingGeo = makeLatheProfile([
        [0, -0.045 * S], [0.008 * S, -0.042 * S], [0.009 * S, -0.014 * S],
        [0.012 * S, -0.008 * S], [0.012 * S, 0.008 * S], [0.009 * S, 0.014 * S],
        [0.008 * S, 0.042 * S], [0, 0.045 * S]
    ], 10);
    const serving = markNamedPart(makeMesh('bow_nock_serving', servingGeo, matBrass));
    serving.position.set(0, L.arrowRestY, L.stringZ);
    animGroup.add(serving);
    servingGeo.dispose();

    const silencerGeo = makeSmoothBlob(L.rSilencer, { wSeg: 10, hSeg: 8, amp: 0.22, freq: 3.4, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.9, seed: 17 });
    for (const sy of [1, -1]) {
        const puff = makeMesh(`bow_string_silencer_${sy > 0 ? 'u' : 'l'}`, silencerGeo, matCloth);
        puff.position.set(0, sy * L.nockY * 0.64, L.stringZ);
        animGroup.add(puff);
    }
    silencerGeo.dispose();

    // 5. Optional Forged Hand Guard, Sight Ring & Guild Crest Decal
    if (L.hasHandGuard) {
        const guardPts = [
            [0.022 * S, -L.gripHalfH * 1.38],
            [0.072 * S, -L.gripHalfH * 1.22],
            [0.104 * S, -L.gripHalfH * 0.45],
            [0.108 * S, L.gripHalfH * 0.32],
            [0.078 * S, L.gripHalfH * 0.96],
            [0.026 * S, L.gripHalfH * 1.04],
            [0.022 * S, L.gripHalfH * 0.72],
            [0.068 * S, L.gripHalfH * 0.66],
            [0.082 * S, L.gripHalfH * 0.16],
            [0.080 * S, -L.gripHalfH * 0.38],
            [0.056 * S, -L.gripHalfH * 0.94],
            [0.022 * S, -L.gripHalfH * 1.08]
        ];
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.028 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.14);
        const handGuard = markNamedPart(makeMesh('bow_hand_guard', guardGeo, matIron));
        animGroup.add(handGuard);
        guardGeo.dispose();

        const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.044 * S, 0.008 * S, 2, 2.4));
        const crestPlate = markNamedPart(makeMesh('bow_guard_crest_plate', crestPlateGeo, matDarkIron));
        crestPlate.position.set(0, -0.004 * S, 0.094 * S);
        animGroup.add(crestPlate);
        crestPlateGeo.dispose();

        const crestMat = makeCanvasDecal('mat_bow_crest', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.darkIron;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.18);
            ctx2d.lineTo(w * 0.5, h * 0.82);
            ctx2d.moveTo(w * 0.28, h * 0.42);
            ctx2d.lineTo(w * 0.5, h * 0.18);
            ctx2d.lineTo(w * 0.72, h * 0.42);
            ctx2d.stroke();
        }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35 });
        mountSurfaceDecal('bow_guard_crest_decal', crestPlate, crestMat, [0.034 * S, 0.054 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const sightArmGeo = makeRoundedBox(0.034 * S, 0.014 * S, 0.032 * S, 0.004 * S, 2, 2.3);
        const sightArm = makeMesh('bow_sight_bracket', sightArmGeo, matDarkIron);
        sightArm.position.set(0.026 * S, L.arrowRestY + 0.042 * S, 0.046 * S);
        animGroup.add(sightArm);
        sightArmGeo.dispose();

        const sightRingGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 16);
        const sightRing = markNamedPart(makeMesh('bow_sight_ring', sightRingGeo, matBrass));
        sightRing.position.set(0.036 * S, L.arrowRestY + 0.042 * S, 0.062 * S);
        animGroup.add(sightRing);
        sightRingGeo.dispose();
    }

    // 6. Recessed Riser Energy Core (`core_pivot`) & Skinned Wind-Check Tassel (`tassel_pivot`)
    const bezelGeo = new THREE.TorusGeometry(L.rGem * 1.05, 0.006 * S, 8, 16);
    const coreBezel = makeMesh('bow_core_bezel', bezelGeo, matBrass);
    coreBezel.position.set(0, -L.riserHalfH * 0.68, 0.040 * S);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, -L.riserHalfH * 0.68, 0.044 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('bow_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const tasselRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
    const tasselRing = makeMesh('bow_tassel_ring', tasselRingGeo, matBrass);
    tasselRing.position.set(0, -L.riserHalfH * 0.88, -0.026 * S);
    tasselRing.rotation.y = Math.PI * 0.5;
    animGroup.add(tasselRing);
    tasselRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserHalfH * 0.90, -0.032 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('bow_wind_tassel', [
        [0, 0, 0], [0.006 * S, -0.065 * S, -0.014 * S], [0.010 * S, -0.135 * S, -0.024 * S]
    ], [0.012 * S, 0.020 * S, 0.007 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }
    rivetGeo.dispose();

    // 7. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.arrowRestY, L.stringZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowRestY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
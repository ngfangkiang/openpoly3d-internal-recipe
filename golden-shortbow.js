// Asset: golden_shortbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'golden_shortbow',
    name: 'Golden Shortbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'shortbow', 'ranger', 'golden', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.04, min: 0.86, max: 1.24, step: 0.06 },
        limbStyle: { type: 'select', group: 'structure', default: 'winged_recurve', options: ['classic_recurve', 'winged_recurve'] },
        hasGripTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Recurve Shortbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.04, limbStyle: 'winged_recurve', hasGripTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Hunting Bow', values: { rarity: 'rare', accentColor: '', bowHeight: 0.86, limbStyle: 'classic_recurve', hasGripTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Warbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.24, limbStyle: 'winged_recurve', hasGripTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Arcane Bow', values: { rarity: 'epic', accentColor: '#00E5FF', bowHeight: 1.08, limbStyle: 'winged_recurve', hasGripTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ranger Classic Bow', values: { rarity: 'epic', accentColor: '#FF9E2C', bowHeight: 0.96, limbStyle: 'classic_recurve', hasGripTassel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'gilded_arrow_quiver', 'solar_feathered_arrow', 'golden_aegis_greatsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 0.86, 1.24, 1.04);
    const limbStyle = pick(options.limbStyle, ['classic_recurve', 'winged_recurve'], 'winged_recurve');
    const hasGripTassel = options.hasGripTassel !== undefined ? Boolean(options.hasGripTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, limbStyle, hasGripTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C4D0DC', trim: '#8E99A8', core: '#2E3440', wood: '#8B5A2B', grip: '#4A3222', tassel: '#2F6FD6', string: '#E6DEC8', glow: '#2F81F7' },
        epic: { gold: '#C79B52', trim: '#6B5694', core: '#242736', wood: '#5A3A2E', grip: '#3A2838', tassel: '#A371F7', string: '#E0D6EC', glow: '#A371F7' },
        legendary: { gold: '#D8A648', trim: '#DCE4EC', core: '#2C313A', wood: '#7D4927', grip: '#5A3A22', tassel: '#C93B4B', string: '#F0E6CC', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        halfH: bowHeight * 0.5 * S,
        braceD: (0.19 + (bowHeight - 0.86) * 0.14) * S,
        riserHalfH: 0.175 * S,
        riserThickX: 0.044 * S,
        gripHalfH: 0.082 * S,
        rGrip: 0.023 * S,
        arrowRestY: 0.068 * S,
        limbStartY: 0.135 * S,
        siyahH: 0.068 * S,
        rLimbBase: 0.017 * S,
        rLimbMid: 0.014 * S,
        rLimbTip: 0.0095 * S,
        rString: 0.0042 * S,
        rRivet: 0.0085 * S,
        isWinged: limbStyle === 'winged_recurve'
    });

    const matGold = makeMat('mat_bow_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_bow_trim', 'metal_hardware', { color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matCore = makeMat('mat_bow_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_bow_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matString = makeMat('mat_bow_string', 'cloth_accent', { color: pal.string, roughness: 0.84, metalness: 0.02, microKind: 'cloth' });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_gold) matByName.mat_bow_gold.color.set(p.gold);
        if (matByName.mat_bow_trim) matByName.mat_bow_trim.color.set(p.trim);
        if (matByName.mat_bow_core) matByName.mat_bow_core.color.set(p.core);
        if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.wood);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.35);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    // 1. Central Riser Spine & Sculpted Ergonomic Grip (origin strictly at [0, 0, 0])
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, -L.riserHalfH],
        [0.036 * S, -L.riserHalfH + 0.018 * S],
        [0.048 * S, -0.075 * S],
        [0.030 * S, 0],
        [0.052 * S, 0.088 * S],
        [0.038 * S, L.riserHalfH - 0.014 * S],
        [-0.016 * S, L.riserHalfH],
        [-0.028 * S, 0.115 * S],
        [-0.016 * S, 0.045 * S],
        [-0.014 * S, -0.055 * S],
        [-0.026 * S, -0.118 * S]
    ], L.riserThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const riserMesh = markNamedPart(makeMesh('bow_riser_core', riserGeo, matCore));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripHalfH],
        [L.rGrip * 1.18, -L.gripHalfH + 0.008 * S],
        [L.rGrip * 0.94, -L.gripHalfH * 0.55],
        [L.rGrip * 1.06, 0],
        [L.rGrip * 0.94, L.gripHalfH * 0.55],
        [L.rGrip * 1.18, L.gripHalfH - 0.008 * S],
        [0, L.gripHalfH]
    ], 14);
    const gripCore = markNamedPart(makeMesh('bow_grip_core', gripCoreGeo, matGrip));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (0.98 + 0.08 * Math.cos((y / L.gripHalfH) * Math.PI * 0.5)),
        -L.gripHalfH + 0.014 * S,
        L.gripHalfH - 0.014 * S,
        { turns: 5, samples: 40, thickness: 0.0055 * S, width: 0.016 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    animGroup.add(makeMesh('bow_grip_wrap', wrapGeo, matGrip));
    wrapGeo.dispose();

    for (const [idx, sy] of [-1, 1].entries()) {
        const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S],
            [L.rGrip * 1.38, -0.008 * S],
            [L.rGrip * 1.46, 0],
            [L.rGrip * 1.28, 0.010 * S],
            [0, 0.014 * S]
        ], 12));
        const bolster = makeMesh(`bow_grip_bolster_${idx === 0 ? 'bot' : 'top'}`, bolsterGeo, matGold);
        bolster.position.set(0, sy * (L.gripHalfH + 0.004 * S), 0);
        animGroup.add(bolster);
        bolsterGeo.dispose();
    }

    // Asymmetric Arrow Rest Shelf (+X side) & Front Handguard Arch
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.068 * S, 0.005 * S, 2, 2.4));
    const arrowShelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matGold));
    arrowShelf.position.set(L.riserThickX * 0.52, L.arrowRestY - 0.012 * S, 0.022 * S);
    animGroup.add(arrowShelf);
    shelfGeo.dispose();

    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.024 * S, -0.105 * S],
        [0.066 * S, -0.068 * S],
        [0.078 * S, -0.010 * S],
        [0.068 * S, 0.042 * S],
        [0.034 * S, 0.052 * S],
        [0.052 * S, 0.028 * S],
        [0.058 * S, -0.012 * S],
        [0.048 * S, -0.058 * S],
        [0.016 * S, -0.088 * S]
    ], 0.030 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const handguardArch = markNamedPart(makeMesh('bow_handguard_arch', archGeo, matGold));
    animGroup.add(handguardArch);
    archGeo.dispose();

    // Solar Crest Housing & Core Pivot (mounted below arrow rest so +Z bore corridor is 100% clear)
    const crestHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.056 * S, 0.012 * S, 2, 2.4));
    const crestHousing = markNamedPart(makeMesh('bow_crest_housing', crestHousingGeo, matGold));
    crestHousing.position.set(0, -0.012 * S, 0.064 * S);
    animGroup.add(crestHousing);
    crestHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, -0.012 * S, 0.086 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    corePivot.add(makeMesh('bow_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Asymmetric Ranger Sight Ring (+X upper riser, outside +Z arrow flight path)
    const sightBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.016 * S, 0.024 * S, 0.004 * S, 2, 2.4));
    const sightBracket = makeMesh('bow_sight_bracket', sightBracketGeo, matTrim);
    sightBracket.position.set(L.riserThickX * 0.68, L.arrowRestY + 0.044 * S, 0.036 * S);
    animGroup.add(sightBracket);
    sightBracketGeo.dispose();

    const sightRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0042 * S, 8, 16);
    const sightRing = makeMesh('bow_sight_ring', sightRingGeo, matGold);
    sightRing.position.set(L.riserThickX * 0.96, L.arrowRestY + 0.044 * S, 0.044 * S);
    animGroup.add(sightRing);
    sightRingGeo.dispose();

    // Heraldic Riser Decals on +X and -X outer faces
    const crestMat = makeCanvasDecal('mat_bow_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('bow_crest_decal_l', crestHousing, crestMat, [0.040 * S, 0.048 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('bow_crest_decal_r', crestHousing, crestMat, [0.040 * S, 0.048 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 2. Upper & Lower Recurve Limbs, Wood Belly Laminate, Pockets, Wing Guards & Siyah Tips
    const span = L.halfH - L.limbStartY - L.siyahH;
    const nockY = L.halfH - 0.020 * S;
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'upper' : 'lower';
        const limbPts = [
            [0, sgn * L.limbStartY, 0.016 * S],
            [0, sgn * (L.limbStartY + span * 0.24), 0.032 * S],
            [0, sgn * (L.limbStartY + span * 0.56), -L.braceD * 0.34],
            [0, sgn * (L.limbStartY + span * 0.84), -L.braceD * 0.88],
            [0, sgn * (L.limbStartY + span * 1.00), -L.braceD * 0.84]
        ];
        const limbRadii = [L.rLimbBase, L.rLimbBase * 0.94, L.rLimbMid, L.rLimbTip * 1.15, L.rLimbTip];
        const limbGoldGeo = bakeConvexEdgeHighlight(makeTaperedTube(limbPts, limbRadii, 18, 8, {
            profile: 'ribbon', aspect: 1.65, normalHint: [1, 0, 0]
        }), 0.12);
        animGroup.add(markNamedPart(makeMesh(`bow_limb_${tag}_gold`, limbGoldGeo, matGold)));
        limbGoldGeo.dispose();

        const woodPts = [
            [0, sgn * (L.limbStartY + 0.012 * S), 0.004 * S],
            [0, sgn * (L.limbStartY + span * 0.24), 0.018 * S],
            [0, sgn * (L.limbStartY + span * 0.56), -L.braceD * 0.34 - 0.013 * S],
            [0, sgn * (L.limbStartY + span * 0.84), -L.braceD * 0.88 - 0.012 * S],
            [0, sgn * (L.limbStartY + span * 0.96), -L.braceD * 0.86 - 0.008 * S]
        ];
        const woodRadii = [L.rLimbBase * 0.78, L.rLimbBase * 0.74, L.rLimbMid * 0.72, L.rLimbTip * 0.82, L.rLimbTip * 0.70];
        const limbWoodGeo = makeTaperedTube(woodPts, woodRadii, 16, 8, {
            profile: 'ribbon', aspect: 1.38, normalHint: [1, 0, 0]
        });
        animGroup.add(makeMesh(`bow_limb_${tag}_wood`, limbWoodGeo, matWood));
        limbWoodGeo.dispose();

        // Limb Pocket Collar + Rivets + Rune Gem
        const pocketY = sgn * (L.riserHalfH - 0.008 * S);
        const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.36, 0.072 * S, 0.078 * S, 0.012 * S, 2, 2.4));
        const pocket = markNamedPart(makeMesh(`bow_pocket_${tag}`, pocketGeo, matGold));
        pocket.position.set(0, pocketY, 0.018 * S);
        animGroup.add(pocket);
        pocketGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`pocket_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.riserThickX * 0.68), pocketY, 0.026 * S);
            animGroup.add(riv);
            const rivRear = makeMesh(`pocket_rivet_rear_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
            rivRear.position.set(sx * (L.riserThickX * 0.68), pocketY, -0.004 * S);
            animGroup.add(rivRear);
        }

        if (roleProfile.enableEnergyCore) {
            const rune = makeMesh(`bow_limb_rune_${tag}`, runeGeo, matGem, false);
            rune.position.set(0, pocketY, 0.056 * S);
            animGroup.add(rune);
        }

        // Optional Winged Recurve Guard Blades (structure knob adds/removes meshes)
        if (L.isWinged) {
            const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0.012 * S, -sgn * 0.024 * S],
                [0.068 * S, sgn * 0.012 * S],
                [0.088 * S, sgn * 0.082 * S],
                [0.044 * S, sgn * 0.128 * S],
                [0.010 * S, sgn * 0.072 * S],
                [-0.006 * S, sgn * 0.018 * S]
            ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
            const wingMesh = makeMesh(`bow_wing_guard_${tag}`, wingGeo, matGold);
            wingMesh.position.set(0, pocketY + sgn * 0.012 * S, 0.016 * S);
            animGroup.add(wingMesh);
            wingGeo.dispose();

            for (const sx of [-1, 1]) {
                const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.095 * S, 0.036 * S, 0.005 * S, 2, 2.4));
                const cheek = makeMesh(`bow_wing_cheek_${tag}_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
                cheek.position.set(sx * (L.riserThickX * 0.56), pocketY + sgn * 0.044 * S, 0.022 * S);
                animGroup.add(cheek);
                cheekGeo.dispose();
            }
        }

        // Sculpted Recurve Siyah Tip & String Nock Finial
        const siyahBaseY = sgn * (L.limbStartY + span);
        const siyahBaseZ = -L.braceD * 0.84;
        const nockLocalU = -L.braceD - siyahBaseZ;
        const siyahGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, -sgn * 0.022 * S],
            [0.020 * S, -sgn * 0.018 * S],
            [0.042 * S, sgn * (L.siyahH * 0.52)],
            [0.022 * S, sgn * (L.siyahH + 0.008 * S)],
            [nockLocalU + 0.004 * S, sgn * (L.siyahH - 0.004 * S)],
            [nockLocalU - 0.010 * S, sgn * (L.siyahH - 0.022 * S)],
            [nockLocalU + 0.008 * S, sgn * (L.siyahH - 0.034 * S)],
            [-0.016 * S, sgn * (L.siyahH * 0.12)]
        ], 0.030 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const siyah = markNamedPart(makeMesh(`bow_siyah_${tag}`, siyahGeo, matGold));
        siyah.position.set(0, siyahBaseY, siyahBaseZ);
        animGroup.add(siyah);
        siyahGeo.dispose();

        const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.026 * S, 0.006 * S, 2, 2.4));
        const tipCap = makeMesh(`bow_tip_cap_${tag}`, tipCapGeo, matTrim);
        tipCap.position.set(0, sgn * (L.halfH - 0.006 * S), siyahBaseZ + 0.014 * S);
        animGroup.add(tipCap);
        tipCapGeo.dispose();
    }
    rivetGeo.dispose();
    runeGeo.dispose();

    // 3. Taut Bowstring, Center Serving Wrap & Brass Nocking Bead
    const stringGeo = makeTaperedTube([
        [0, nockY, -L.braceD],
        [0, L.arrowRestY, -L.braceD],
        [0, -nockY, -L.braceD]
    ], [L.rString, L.rString, L.rString], 12, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('bow_string_main', stringGeo, matString)));
    stringGeo.dispose();

    const servingGeo = makeLatheProfile([
        [0, -0.052 * S],
        [L.rString * 1.85, -0.048 * S],
        [L.rString * 1.90, 0.048 * S],
        [0, 0.052 * S]
    ], 10);
    const serving = makeMesh('bow_string_serving', servingGeo, matGrip);
    serving.position.set(0, L.arrowRestY, -L.braceD);
    animGroup.add(serving);
    servingGeo.dispose();

    const nockBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.009 * S],
        [L.rString * 2.8, -0.005 * S],
        [L.rString * 2.8, 0.005 * S],
        [0, 0.009 * S]
    ], 10));
    const nockBead = makeMesh('bow_nock_bead', nockBeadGeo, matGold);
    nockBead.position.set(0, L.arrowRestY, -L.braceD);
    animGroup.add(nockBead);
    nockBeadGeo.dispose();

    // 4. Optional Skinned Lower Riser Tassel (structure knob adds/removes meshes)
    if (hasGripTassel) {
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const tasselRing = makeMesh('bow_tassel_ring', ringGeo, matGold);
        tasselRing.position.set(0, -L.riserHalfH - 0.006 * S, 0.044 * S);
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserHalfH - 0.012 * S, 0.044 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.065 * S, 0.012 * S],
            [0.010 * S, -0.138 * S, 0.022 * S]
        ], [0.013 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 5. Standard Weapon Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.arrowRestY, -L.braceD], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowRestY, 0.095 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
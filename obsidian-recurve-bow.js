// Asset: obsidian_recurve_bow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z forward, +Y upper limb)
// 5-Layer Obsidian Anatomy: Iron Core -> Faceted Volcanic Limbs -> Gilded Pockets -> Wrapped Grip -> Magma Core & Tassel

export const meta = {
    id: 'obsidian_recurve_bow',
    name: 'Obsidian Recurve Bow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_bow', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'recurve', 'obsidian', 'ranger', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.28, min: 1.06, max: 1.48, step: 0.06 },
        recurveDepth: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.38, step: 0.04 },
        hasSightAndStabilizer: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Obsidian Hero', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.28, recurveDepth: 0.30, hasSightAndStabilizer: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Shortbow', values: { rarity: 'rare', accentColor: '', bowHeight: 1.06, recurveDepth: 0.22, hasSightAndStabilizer: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Greatbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.48, recurveDepth: 0.38, hasSightAndStabilizer: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Nightbow', values: { rarity: 'epic', accentColor: '#00E5FF', bowHeight: 1.32, recurveDepth: 0.32, hasSightAndStabilizer: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Recurve', values: { rarity: 'epic', accentColor: '#FF3B6B', bowHeight: 1.20, recurveDepth: 0.36, hasSightAndStabilizer: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_quiver_pack', 'obsidian_barbed_arrow', 'volcanic_ranger_hood', 'obsidian_hunting_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLoftSurface, makeTaperedTube, makeLatheProfile, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 1.06, 1.48, 1.28);
    const recurveDepth = clamp(options.recurveDepth, 0.22, 0.38, 0.30);
    const hasSightAndStabilizer = options.hasSightAndStabilizer !== undefined ? Boolean(options.hasSightAndStabilizer) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, recurveDepth, hasSightAndStabilizer, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#1E2430', iron: '#38414E', trim: '#B4C2D2', grip: '#48342A', cord: '#D6D2C8', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { obsidian: '#221C2E', iron: '#353144', trim: '#9E82B8', grip: '#3B283A', cord: '#DDD4E4', tassel: '#7E4BC8', glow: '#A371F7' },
        legendary: { obsidian: '#1B1C22', iron: '#343840', trim: '#D4A24C', grip: '#543522', cord: '#E2D6C2', tassel: '#C93B4B', glow: '#FF7B24' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfH = bowHeight * 0.5 * S;
    const riserHalfH = Math.min(0.24 * S, halfH * 0.37);
    const recurveD = recurveDepth * S;

    const L = strictLayout({
        S,
        halfH,
        riserHalfH,
        recurveD,
        gripLen: 0.165 * S,
        rGrip: 0.023 * S,
        riserThickX: 0.048 * S,
        pocketW: 0.056 * S,
        pocketH: 0.072 * S,
        pocketD: 0.068 * S,
        restY: 0.112 * S,
        nockY: halfH - 0.024 * S,
        nockZ: -recurveD * 0.48,
        rString: 0.0042 * S,
        rGem: 0.026 * S,
        rRivet: 0.0075 * S,
        coreY: riserHalfH * 0.62,
        coreZ: 0.058 * S,
        muzzleZ: 0.13 * S,
        hasSightAndStabilizer: hasSightAndStabilizer ? 1 : 0
    });

    const matObsidian = makeMat('mat_bow_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.18, metalness: 0.24, hdrMetalness: 0.45,
        clearcoat: 0.42, clearcoatRoughness: 0.16, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_bow_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matTrim = makeMat('mat_bow_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCord = makeMat('mat_bow_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_obsidian) matByName.mat_bow_obsidian.color.set(p.obsidian);
        if (matByName.mat_bow_iron) matByName.mat_bow_iron.color.set(p.iron);
        if (matByName.mat_bow_trim) matByName.mat_bow_trim.color.set(p.trim);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_cord) matByName.mat_bow_cord.color.set(p.cord);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.35);
            setNightEmissive(matByName.mat_bow_gem, g, 1.50);
        }
    });

    // Layer 4: Ergonomic wrapped leather grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'bow_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Layer 1 & 2: Sculpted Obsidian Riser (Upper & Lower) + Forged Iron Backing Core
    const riserUpperPts = [
        [-0.018 * S, L.gripLen * 0.34],
        [0.036 * S, L.gripLen * 0.42],
        [0.062 * S, L.restY + 0.01 * S],
        [0.066 * S, L.riserHalfH - 0.025 * S],
        [0.034 * S, L.riserHalfH + 0.018 * S],
        [-0.024 * S, L.riserHalfH + 0.008 * S],
        [-0.012 * S, L.restY + 0.035 * S],
        [0.014 * S, L.restY - 0.008 * S],
        [-0.022 * S, L.gripLen * 0.44]
    ];
    const riserUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(riserUpperPts, L.riserThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const riserUpper = markNamedPart(makeMesh('bow_riser_upper', riserUpperGeo, matObsidian));
    animGroup.add(riserUpper);
    riserUpperGeo.dispose();

    const riserLowerPts = [
        [-0.018 * S, -L.gripLen * 0.34],
        [0.036 * S, -L.gripLen * 0.42],
        [0.056 * S, -L.riserHalfH * 0.68],
        [0.058 * S, -L.riserHalfH + 0.022 * S],
        [0.032 * S, -L.riserHalfH - 0.018 * S],
        [-0.024 * S, -L.riserHalfH - 0.008 * S],
        [-0.016 * S, -L.riserHalfH * 0.62],
        [-0.022 * S, -L.gripLen * 0.44]
    ];
    const riserLowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(riserLowerPts, L.riserThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const riserLower = markNamedPart(makeMesh('bow_riser_lower', riserLowerGeo, matObsidian));
    animGroup.add(riserLower);
    riserLowerGeo.dispose();

    const riserSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 0.68, L.riserHalfH * 1.92, 0.028 * S, 0.006 * S, 2, 2.4));
    const riserSpine = markNamedPart(makeMesh('bow_riser_iron_core', riserSpineGeo, matIron));
    riserSpine.position.set(0, 0, -0.012 * S);
    animGroup.add(riserSpine);
    riserSpineGeo.dispose();

    // Asymmetric Arrow Shelf & Gilded Arrow Rest on +X Sight Window
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.058 * S, 0.005 * S, 2, 2.4));
    const shelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matTrim));
    shelf.position.set(L.riserThickX * 0.44, L.restY - 0.014 * S, 0.026 * S);
    animGroup.add(shelf);
    shelfGeo.dispose();

    const restProngGeo = makeTaperedTube([
        [L.riserThickX * 0.42, L.restY - 0.006 * S, 0.030 * S],
        [L.riserThickX * 0.72, L.restY + 0.004 * S, 0.036 * S],
        [L.riserThickX * 0.66, L.restY + 0.012 * S, 0.044 * S]
    ], [0.005 * S, 0.004 * S, 0.0025 * S], 8, 6, { profile: 'round' });
    animGroup.add(makeMesh('bow_arrow_rest_prong', restProngGeo, matTrim));
    restProngGeo.dispose();

    // Recessed Riser Side Panels + 256px Volcanic Rune Crest Decal
    for (const sx of [-1, 1]) {
        const panelGeo = makeRecessedPanel(0.012 * S, 0.088 * S, 0.044 * S, 0.006 * S, 0.004 * S, 0.002 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const panelMesh = makeMesh(`bow_riser_cheek_${sx > 0 ? 'l' : 'r'}`, panelGeo, matIron);
        panelMesh.position.set(sx * (L.riserThickX * 0.48), -L.riserHalfH * 0.68, 0.020 * S);
        animGroup.add(panelMesh);
        panelGeo.dispose();
    }

    const crestMat = makeCanvasDecal('mat_bow_rune_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.08);
        ctx2d.lineTo(w * 0.84, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.92);
        ctx2d.lineTo(w * 0.16, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.70, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.lineTo(w * 0.30, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.25, emissive: glowHex, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('bow_riser_rune_decal', riserUpper, crestMat, [0.042 * S, 0.068 * S], {
        face: '+x', offsetUV: [0.016 * S, 0.025 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Layer 3 & 2: Upper & Lower Limb Pockets, Sweeping Faceted Obsidian Recurve Limbs & Horned Siyah Tips
    const hexProfile = [
        [0, 1.0], [0.85, 0.55], [0.95, -0.45],
        [0, -0.88], [-0.95, -0.45], [-0.85, 0.55]
    ];
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const limbSpan = L.halfH - L.riserHalfH;

    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'upper' : 'lower';

        // Gilded Limb Pocket Collar
        const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pocketW, L.pocketH, L.pocketD, 0.011 * S, 2, 2.5));
        const pocket = markNamedPart(makeMesh(`bow_limb_pocket_${tag}`, pocketGeo, matTrim));
        pocket.position.set(0, sy * (L.riserHalfH + 0.008 * S), 0.014 * S);
        animGroup.add(pocket);
        pocketGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bow_pocket_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matObsidian);
            riv.position.set(sx * (L.pocketW * 0.50), sy * (L.riserHalfH + 0.010 * S), 0.022 * S);
            animGroup.add(riv);
        }

        // 7-Point Sweeping Recurve Limb Path in Y-Z Plane
        const limbPts = [
            [0, sy * (L.riserHalfH - 0.010 * S), 0.018 * S],
            [0, sy * (L.riserHalfH + limbSpan * 0.18), -L.recurveD * 0.18],
            [0, sy * (L.riserHalfH + limbSpan * 0.44), -L.recurveD * 0.60],
            [0, sy * (L.riserHalfH + limbSpan * 0.70), -L.recurveD * 0.94],
            [0, sy * (L.riserHalfH + limbSpan * 0.87), -L.recurveD * 0.90],
            [0, sy * (L.riserHalfH + limbSpan * 0.96), -L.recurveD * 0.66],
            [0, sy * (L.halfH - 0.006 * S), -L.recurveD * 0.44]
        ];

        const limbStations = [
            { t: 0.00, profile: hexProfile, scaleX: 0.026 * S, scaleY: 0.026 * S },
            { t: 0.22, profile: hexProfile, scaleX: 0.024 * S, scaleY: 0.022 * S },
            { t: 0.52, profile: hexProfile, scaleX: 0.021 * S, scaleY: 0.018 * S },
            { t: 0.78, profile: hexProfile, scaleX: 0.016 * S, scaleY: 0.015 * S },
            { t: 1.00, profile: hexProfile, scaleX: 0.011 * S, scaleY: 0.012 * S }
        ];
        const limbGeo = bakeConvexEdgeHighlight(makeLoftSurface(limbPts, limbStations, {
            tubularSeg: 18, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false
        }), 0.15);
        const limbMesh = markNamedPart(makeMesh(`bow_limb_${tag}`, limbGeo, matObsidian));
        animGroup.add(limbMesh);
        limbGeo.dispose();

        // Armored Iron Inner Spine Rib along Forward (+Z) Face of Limb
        const ribPts = [
            [0, sy * (L.riserHalfH + 0.015 * S), 0.024 * S],
            [0, sy * (L.riserHalfH + limbSpan * 0.25), -L.recurveD * 0.24],
            [0, sy * (L.riserHalfH + limbSpan * 0.55), -L.recurveD * 0.72],
            [0, sy * (L.riserHalfH + limbSpan * 0.78), -L.recurveD * 0.89]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.013 * S, 0.011 * S, 0.0085 * S, 0.005 * S], 12, 6, {
            profile: 'd_trim', aspect: 0.65, normalHint: [0, 0, 1]
        });
        animGroup.add(makeMesh(`bow_limb_rib_${tag}`, ribGeo, matIron));
        ribGeo.dispose();

        // Glowing Magma / Arcane Vein Inlay near Limb Root
        const veinPts = [
            [0, sy * (L.riserHalfH + 0.032 * S), 0.010 * S],
            [0, sy * (L.riserHalfH + limbSpan * 0.22), -L.recurveD * 0.22],
            [0, sy * (L.riserHalfH + limbSpan * 0.42), -L.recurveD * 0.56]
        ];
        const veinGeo = makeTaperedTube(veinPts, [0.0052 * S, 0.0044 * S, 0.0024 * S], 10, 6, {
            profile: 'round'
        });
        animGroup.add(makeMesh(`bow_limb_vein_${tag}`, veinGeo, matGem, false));
        veinGeo.dispose();

        // Mid-Limb Gilded Reinforcement Band
        const bandY = sy * (L.riserHalfH + limbSpan * 0.44);
        const bandZ = -L.recurveD * 0.60;
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.034 * S, 0.044 * S, 0.008 * S, 2, 2.4));
        const band = makeMesh(`bow_limb_band_${tag}`, bandGeo, matTrim);
        band.position.set(0, bandY, bandZ);
        band.rotation.x = sy * 0.58;
        animGroup.add(band);
        bandGeo.dispose();

        // Horned Faceted Obsidian Siyah Nock Tip
        const siyahPts = [
            [-0.022 * S, -0.026 * S],
            [0.022 * S, -0.018 * S],
            [0.034 * S, 0.022 * S],
            [0.012 * S, 0.044 * S],
            [-0.012 * S, 0.026 * S],
            [-0.026 * S, 0.004 * S]
        ];
        const siyahGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(siyahPts, 0.026 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
        }), 0.16);
        const siyah = markNamedPart(makeMesh(`bow_nock_tip_${tag}`, siyahGeo, matTrim));
        siyah.position.set(0, sy * (L.halfH - 0.014 * S), -L.recurveD * 0.44);
        if (sy < 0) siyah.rotation.x = Math.PI;
        animGroup.add(siyah);
        siyahGeo.dispose();
    }
    rivetGeo.dispose();

    // Layer 3: Taut Bowstring, Center Serving Wrap, Nock Beads & String Silencers
    const stringGeo = makeTaperedTube([
        [0, L.nockY, L.nockZ],
        [0, 0, L.nockZ],
        [0, -L.nockY, L.nockZ]
    ], [L.rString, L.rString, L.rString], 12, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('bow_string_main', stringGeo, matCord, false)));
    stringGeo.dispose();

    const servingGeo = makeTaperedTube([
        [0, L.restY + 0.075 * S, L.nockZ],
        [0, L.restY - 0.075 * S, L.nockZ]
    ], [L.rString * 1.75, L.rString * 1.75], 6, 8, { profile: 'round' });
    animGroup.add(makeMesh('bow_string_serving', servingGeo, matIron, false));
    servingGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const dy of [0.014 * S, -0.014 * S]) {
        const bead = makeMesh(`bow_nock_bead_${dy > 0 ? 'u' : 'l'}`, beadGeo, matTrim);
        bead.position.set(0, L.restY + dy, L.nockZ);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    const silencerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [0.007 * S, -0.014 * S], [0.015 * S, 0],
        [0.007 * S, 0.014 * S], [0, 0.018 * S]
    ], 8));
    for (const sy of [1, -1]) {
        const sil = makeMesh(`bow_string_silencer_${sy > 0 ? 'u' : 'l'}`, silencerGeo, matTassel);
        sil.position.set(0, sy * (L.nockY * 0.62), L.nockZ);
        animGroup.add(sil);
    }
    silencerGeo.dispose();

    // Layer 5: Floating Volcanic Energy Core Crystal under core_pivot + Twin Claw Bezel
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('bow_core_crystal', gemGeo, matGem, false));
    gemGeo.dispose();

    for (const sx of [-1, 1]) {
        const clawPts = [
            [sx * 0.018 * S, L.coreY - 0.022 * S, L.coreZ - 0.012 * S],
            [sx * 0.026 * S, L.coreY, L.coreZ + 0.010 * S],
            [sx * 0.016 * S, L.coreY + 0.024 * S, L.coreZ + 0.024 * S]
        ];
        const clawGeo = makeTaperedTube(clawPts, [0.007 * S, 0.006 * S, 0.003 * S], 8, 6, { profile: 'round' });
        animGroup.add(makeMesh(`bow_core_claw_${sx > 0 ? 'l' : 'r'}`, clawGeo, matTrim));
        clawGeo.dispose();
    }

    // Layer 5: Skinned Lower Limb Tassel (<= 0.145m)
    const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const tasselRing = makeMesh('bow_tassel_ring', ringGeo, matTrim);
    tasselRing.position.set(0, -L.riserHalfH - 0.022 * S, 0.036 * S);
    animGroup.add(tasselRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserHalfH - 0.032 * S, 0.036 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('bow_limb_tassel', [
        [0, 0, 0], [0.006 * S, -0.068 * S, 0.008 * S], [0.012 * S, -0.138 * S, 0.014 * S]
    ], [0.014 * S, 0.020 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Structure Knob: Forward Obsidian Sight Housing & Lower Counterweight Stabilizer
    if (hasSightAndStabilizer) {
        const sightY = L.restY + 0.048 * S;
        const sightArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.016 * S, 0.072 * S, 0.004 * S, 2, 2.4));
        const sightArm = markNamedPart(makeMesh('bow_sight_bracket', sightArmGeo, matIron));
        sightArm.position.set(L.riserThickX * 0.56, sightY, 0.068 * S);
        animGroup.add(sightArm);
        sightArmGeo.dispose();

        const hoodGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 16);
        const sightHood = markNamedPart(makeMesh('bow_sight_hood', hoodGeo, matTrim));
        sightHood.position.set(L.riserThickX * 0.72, sightY, 0.104 * S);
        animGroup.add(sightHood);
        hoodGeo.dispose();

        const pinGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
        const sightPin = makeMesh('bow_sight_pin', pinGeo, matGem, false);
        sightPin.position.set(L.riserThickX * 0.72, sightY, 0.104 * S);
        animGroup.add(sightPin);
        pinGeo.dispose();

        const stabY = -L.gripLen * 0.68;
        const stabRodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.014 * S, 0.028 * S],
            [0.010 * S, 0.036 * S], [0.009 * S, 0.145 * S],
            [0.016 * S, 0.155 * S], [0.016 * S, 0.176 * S], [0, 0.176 * S]
        ], 12));
        const stabRod = markNamedPart(makeMesh('bow_stabilizer_rod', stabRodGeo, matObsidian));
        stabRod.position.set(0, stabY, 0.032 * S);
        stabRod.rotation.x = Math.PI * 0.5;
        animGroup.add(stabRod);
        stabRodGeo.dispose();

        const stabWeightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.022 * S, 0.006 * S], [0.024 * S, 0.028 * S],
            [0.018 * S, 0.044 * S], [0, 0.048 * S]
        ], 10));
        const stabWeight = markNamedPart(makeMesh('bow_stabilizer_weight', stabWeightGeo, matTrim));
        stabWeight.position.set(0, stabY, 0.204 * S);
        stabWeight.rotation.x = Math.PI * 0.5;
        animGroup.add(stabWeight);
        stabWeightGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.restY, L.nockZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.restY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
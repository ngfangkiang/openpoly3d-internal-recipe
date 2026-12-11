// Asset: lacquered_wooden_halfbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Traditional East-Asian lacquered recurve wooden halfbow with horn siyahs, brass collars, and silk tassel.
// Rig: handheld_showcase | Pivot: grip-center [0,0,0] | Forward: +Z | Limbs: ±Y

export const meta = {
    id: 'lacquered_wooden_halfbow',
    name: 'Lacquered Wooden Halfbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_draw', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'halfbow', 'shortbow', 'recurve', 'lacquer', 'wooden', 'ranger', 'east_asian', 'vinyl_chibi'],
    region: ['east_asian'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        lacquerFinish: { type: 'select', group: 'style', default: 'cinnabar_red', options: ['cinnabar_red', 'obsidian_gold', 'jade_forest', 'amber_chestnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 1.04, min: 0.86, max: 1.22, step: 0.06 },
        recurveDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.32, step: 0.04 },
        ornamentStyle: { type: 'select', group: 'structure', default: 'ceremonial', options: ['minimal', 'tassel', 'ceremonial'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Cinnabar Halfbow',
            values: { lacquerFinish: 'cinnabar_red', accentColor: '', bowSpan: 1.04, recurveDepth: 0.24, ornamentStyle: 'ceremonial', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Short Halfbow',
            values: { lacquerFinish: 'amber_chestnut', accentColor: '', bowSpan: 0.86, recurveDepth: 0.16, ornamentStyle: 'minimal', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand War Recurve',
            values: { lacquerFinish: 'obsidian_gold', accentColor: '', bowSpan: 1.22, recurveDepth: 0.32, ornamentStyle: 'ceremonial', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Spirit Lantern Bow',
            values: { lacquerFinish: 'jade_forest', accentColor: '#00E5FF', bowSpan: 1.08, recurveDepth: 0.26, ornamentStyle: 'tassel', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Deep-Arch Hunter',
            values: { lacquerFinish: 'obsidian_gold', accentColor: '#FF9E2C', bowSpan: 0.96, recurveDepth: 0.32, ornamentStyle: 'tassel', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['lacquered_bamboo_quiver', 'feathered_war_arrow', 'lacquered_archer_bracer', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const lacquerFinish = pick(options.lacquerFinish, ['cinnabar_red', 'obsidian_gold', 'jade_forest', 'amber_chestnut'], 'cinnabar_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 0.86, 1.22, 1.04);
    const recurveDepth = clamp(options.recurveDepth, 0.16, 0.32, 0.24);
    const ornamentStyle = pick(options.ornamentStyle, ['minimal', 'tassel', 'ceremonial'], 'ceremonial');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ lacquerFinish, accentColor, bowSpan, recurveDepth, ornamentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: ornamentStyle === 'ceremonial' ? 'epic' : 'rare'
    });

    const PALETTES = {
        cinnabar_red: {
            lacquer: '#A82824', wood: '#6E4726', brass: '#D4A24C', horn: '#2B2422',
            grip: '#4A3122', string: '#EFE6D2', tassel: '#C93B4B', glow: '#FF9E2C'
        },
        obsidian_gold: {
            lacquer: '#24232A', wood: '#593A22', brass: '#DFB054', horn: '#1A1A20',
            grip: '#3E2B22', string: '#E8DFCA', tassel: '#D4A24C', glow: '#F2A93B'
        },
        jade_forest: {
            lacquer: '#1F5B48', wood: '#765030', brass: '#CFA04E', horn: '#232B29',
            grip: '#4E3726', string: '#EAE4D3', tassel: '#2E8B6A', glow: '#00E5FF'
        },
        amber_chestnut: {
            lacquer: '#7D3E1D', wood: '#9C6B3F', brass: '#C89642', horn: '#2E231D',
            grip: '#5A3A22', string: '#F0E8D6', tassel: '#B84B2A', glow: '#FFB74D'
        }
    };
    const pal = PALETTES[lacquerFinish] || PALETTES.cinnabar_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTassel = ornamentStyle === 'tassel' || ornamentStyle === 'ceremonial';
    const hasLimbGuards = ornamentStyle === 'ceremonial';

    const L = strictLayout({
        S,
        halfSpan: bowSpan * 0.5 * S,
        recurveD: recurveDepth * S,
        gripLen: 0.19 * S,
        rGrip: 0.023 * S,
        riserW: 0.054 * S,
        riserD: 0.064 * S,
        riserBlockH: 0.092 * S,
        riserBlockY: 0.140 * S,
        restY: 0.118 * S,
        nockY: bowSpan * 0.5 * 0.962 * S,
        nockZ: -recurveDepth * 0.915 * S,
        rString: 0.0042 * S,
        drawStroke: 0.24 * S,
        muzzleZ: 0.088 * S,
        rRivet: 0.0068 * S,
        rBead: 0.0085 * S,
        rRing: 0.017 * S
    });

    const matLacquer = makeMat('mat_bow_lacquer', 'primary_surface', {
        color: pal.lacquer, roughness: 0.34, metalness: 0.06,
        clearcoat: 0.72, clearcoatRoughness: 0.16, hdrClearcoat: 0.85,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_bow_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_bow_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matHorn = makeMat('mat_bow_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.38, metalness: 0.06, microKind: 'horn_bone'
    });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matString = makeMat('mat_bow_string', 'cloth_accent', {
        color: pal.string, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.lacquerFinish] || PALETTES.cinnabar_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_lacquer) matByName.mat_bow_lacquer.color.set(p.lacquer);
        if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.wood);
        if (matByName.mat_bow_brass) matByName.mat_bow_brass.color.set(p.brass);
        if (matByName.mat_bow_horn) matByName.mat_bow_horn.color.set(p.horn);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.28);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    // 1. Ergonomic Grip Core & Spiral Leather Wrap strictly centered at [0, 0, 0]
    const gh = L.gripLen * 0.5;
    const gripCoreGeo = makeLatheProfile([
        [0, -gh - 0.012 * S], [L.rGrip * 1.12, -gh - 0.010 * S],
        [L.rGrip * 1.06, -gh * 0.72], [L.rGrip * 0.96, -gh * 0.36],
        [L.rGrip * 1.08, 0], [L.rGrip * 0.96, gh * 0.36],
        [L.rGrip * 1.06, gh * 0.72], [L.rGrip * 1.12, gh + 0.010 * S],
        [0, gh + 0.012 * S]
    ], 16, [0.92, 1.0, 1.18]);
    const gripCore = markNamedPart(makeMesh('bow_grip_core', gripCoreGeo, matWood));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => {
            const t = Math.abs(y) / Math.max(0.001, gh);
            return L.rGrip * (1.08 - 0.06 * Math.sin(t * Math.PI));
        },
        -gh * 0.88, gh * 0.88,
        { turns: 6.5, samples: 72, width: 0.019 * S, thickness: 0.0052 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('bow_grip_wrap', gripWrapGeo, matGrip));
    gripWrap.scale.set(0.95, 1.0, 1.18);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    // 2. Sculpted Brass Riser Collars & Upper/Lower Lacquered Riser Blocks
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rGrip * 1.24, -0.016 * S],
        [L.rGrip * 1.46, -0.006 * S], [L.rGrip * 1.48, 0.006 * S],
        [L.rGrip * 1.26, 0.016 * S], [0, 0.016 * S]
    ], 16, [0.96, 1.0, 1.20]), 0.14);

    const riserBlockGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.riserW, L.riserBlockH, L.riserD, 0.014 * S, 2, 2.45), 0.12
    );

    let upperRiserMesh = null;
    let lowerRiserMesh = null;
    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'upper' : 'lower';
        const collar = markNamedPart(makeMesh(`bow_collar_${tag}`, collarGeo, matBrass));
        collar.position.set(0, sy * (gh + 0.008 * S), 0.004 * S);
        animGroup.add(collar);

        const block = markNamedPart(makeMesh(`bow_riser_${tag}`, riserBlockGeo, matLacquer));
        block.position.set(0, sy * L.riserBlockY, 0.014 * S);
        block.rotation.x = sy * -0.10;
        animGroup.add(block);
        if (sy > 0) upperRiserMesh = block;
        else lowerRiserMesh = block;
    }
    collarGeo.dispose();
    riserBlockGeo.dispose();

    // Asymmetric Arrow Shelf (+X side of upper riser) + Leather Rest Pad
    const shelfGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.012 * S], [0.028 * S, -0.012 * S],
        [0.032 * S, 0.008 * S], [0.014 * S, 0.016 * S], [-0.022 * S, 0.012 * S]
    ], 0.044 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const arrowShelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matBrass));
    arrowShelf.position.set(L.riserW * 0.52, L.restY - 0.008 * S, 0.014 * S);
    animGroup.add(arrowShelf);
    shelfGeo.dispose();

    const shelfPadGeo = makeRoundedBox(0.030 * S, 0.008 * S, 0.036 * S, 0.003 * S, 2, 2.4);
    const shelfPad = makeMesh('bow_shelf_pad', shelfPadGeo, matGrip);
    shelfPad.position.set(L.riserW * 0.62, L.restY + 0.004 * S, 0.014 * S);
    animGroup.add(shelfPad);
    shelfPadGeo.dispose();

    // Upper Riser Brass Crest Plaque + Energy Core Gem
    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserW * 0.78, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.45), 0.14);
    const upperCrest = markNamedPart(makeMesh('bow_riser_crest', crestGeo, matBrass));
    upperCrest.position.set(0, L.riserBlockY + 0.004 * S, 0.044 * S);
    animGroup.add(upperCrest);
    crestGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.riserBlockY + 0.004 * S, 0.056 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
    const coreGem = makeMesh('bow_core_gem', gemGeo, matGem, false);
    coreGem.scale.set(0.95, 1.18, 0.62);
    corePivot.add(coreGem);
    gemGeo.dispose();

    // Lower Riser Gold-on-Lacquer Medallion Decal (unobstructed +Z face)
    const crestDecalMat = makeCanvasDecal('mat_bow_medallion_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#241816';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
        ctx2d.stroke();
        // Stylized East-Asian cloud/sunburst diamond
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.22);
        ctx2d.lineTo(cx + w * 0.16, cy);
        ctx2d.lineTo(cx, cy + h * 0.22);
        ctx2d.lineTo(cx - w * 0.16, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34, clipCircle: true });
    mountSurfaceDecal('bow_lower_medallion', lowerRiserMesh, crestDecalMat, [0.040 * S, 0.040 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Domed Brass Rivets on Riser Flanks
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sy of [1, -1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bow_riser_rivet_${sy > 0 ? 'u' : 'l'}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.riserW * 0.50), sy * (L.riserBlockY + 0.018 * S), 0.016 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 3. Recurve Lacquered Wooden Limbs, Laminated Bamboo Belly, Horn Siyahs & Brass Bands
    const tipCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [0.012 * S, -0.010 * S],
        [0.015 * S, 0.002 * S], [0.009 * S, 0.016 * S], [0, 0.020 * S]
    ], 12), 0.14);
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.018 * S, 0.036 * S, 0.005 * S, 2, 2.4), 0.14);
    const guardFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.018 * S], [0.026 * S, -0.010 * S],
        [0.032 * S, 0.012 * S], [0.006 * S, 0.022 * S], [-0.018 * S, 0.010 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const silencerGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 42 });

    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'upper' : 'lower';
        const limbPts = [
            [0, sy * (L.riserBlockY + 0.028 * S), 0.016 * S],
            [0, sy * (L.halfSpan * 0.36), 0.020 * S],
            [0, sy * (L.halfSpan * 0.58), -L.recurveD * 0.24],
            [0, sy * (L.halfSpan * 0.78), -L.recurveD * 0.62],
            [0, sy * (L.halfSpan * 0.87), -L.recurveD * 0.78]
        ];
        const limbRadii = [0.024 * S, 0.022 * S, 0.019 * S, 0.0155 * S, 0.0135 * S];
        const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(limbPts, limbRadii, 22, 12, {
            profile: 'd_trim', normalHint: [0, 0, 1], aspect: 0.66, capEnds: true
        }), 0.10);
        const limbMesh = markNamedPart(makeMesh(`bow_limb_${tag}`, limbGeo, matLacquer));
        animGroup.add(limbMesh);
        limbGeo.dispose();

        // Dark Laminated Wood Belly Strip along inner -Z face
        const bellyPts = limbPts.slice(0, 4).map((p) => [p[0], p[1], p[2] - 0.009 * S]);
        const bellyGeo = makeTaperedTube(bellyPts, [0.018 * S, 0.016 * S, 0.014 * S, 0.011 * S], 16, 10, {
            profile: 'strap', normalHint: [0, 0, 1], aspect: 0.44, capEnds: true
        });
        animGroup.add(makeMesh(`bow_belly_${tag}`, bellyGeo, matWood));
        bellyGeo.dispose();

        // Horn Recurve Siyah Ear
        const siyahPts = [
            [0, sy * (L.halfSpan * 0.83), -L.recurveD * 0.70],
            [0, sy * (L.halfSpan * 0.91), -L.recurveD * 0.84],
            [0, sy * L.nockY, L.nockZ],
            [0, sy * L.halfSpan, -L.recurveD * 0.96]
        ];
        const siyahGeo = bakeConvexEdgeHighlight(makeTaperedTube(siyahPts, [0.0145 * S, 0.013 * S, 0.011 * S, 0.0085 * S], 14, 10, {
            profile: 'd_trim', normalHint: [0, 0, 1], aspect: 0.78, capEnds: true
        }), 0.14);
        animGroup.add(markNamedPart(makeMesh(`bow_siyah_${tag}`, siyahGeo, matHorn)));
        siyahGeo.dispose();

        // Brass Tip Cap at Siyah End
        const tipCap = makeMesh(`bow_nock_tip_${tag}`, tipCapGeo, matBrass);
        tipCap.position.set(0, sy * L.halfSpan, -L.recurveD * 0.96);
        tipCap.rotation.x = sy > 0 ? -0.45 : Math.PI + 0.45;
        animGroup.add(tipCap);

        // Decorative Brass Lashing Bands along Limb
        const b1 = makeMesh(`bow_band_${tag}_inner`, bandGeo, matBrass);
        b1.position.set(0, sy * (L.halfSpan * 0.40), 0.012 * S);
        b1.rotation.x = sy * 0.22;
        animGroup.add(b1);

        const b2 = makeMesh(`bow_band_${tag}_outer`, bandGeo, matBrass);
        b2.position.set(0, sy * (L.halfSpan * 0.82), -L.recurveD * 0.69);
        b2.scale.set(0.76, 0.86, 0.82);
        b2.rotation.x = sy * 0.72;
        animGroup.add(b2);

        // Ceremonial Limb-Tip Brass Guards & Silk String Silencers
        if (hasLimbGuards) {
            const gFin = markNamedPart(makeMesh(`bow_limb_guard_${tag}`, guardFinGeo, matBrass));
            gFin.position.set(0, sy * (L.halfSpan * 0.88), -L.recurveD * 0.76 + 0.016 * S);
            gFin.rotation.x = sy * 0.62;
            animGroup.add(gFin);

            const sil = makeMesh(`bow_string_silencer_${tag}`, silencerGeo, matTassel);
            sil.position.set(0, sy * (L.nockY * 0.76), L.nockZ);
            animGroup.add(sil);
        }
    }
    tipCapGeo.dispose();
    bandGeo.dispose();
    guardFinGeo.dispose();
    silencerGeo.dispose();

    // Ceremonial Brass Sight Bracket on Upper Riser (+X)
    if (hasLimbGuards) {
        const sightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.022 * S, 0.005 * S, 2, 2.4), 0.14);
        const sightBracket = markNamedPart(makeMesh('bow_sight_bracket', sightGeo, matBrass));
        sightBracket.position.set(L.riserW * 0.56, L.riserBlockY + 0.038 * S, 0.028 * S);
        animGroup.add(sightBracket);
        sightGeo.dispose();

        const sightPinGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        const sightPin = makeMesh('bow_sight_pin', sightPinGeo, matGem, false);
        sightPin.position.set(L.riserW * 0.74, L.riserBlockY + 0.042 * S, 0.036 * S);
        animGroup.add(sightPin);
        sightPinGeo.dispose();
    }

    // 4. Braided Silk Bowstring, Center Serving & Prismatic Draw Nock Pivot
    const stringGeo = makeTaperedTube([
        [0, L.nockY, L.nockZ],
        [0, 0, L.nockZ],
        [0, -L.nockY, L.nockZ]
    ], [L.rString, L.rString, L.rString], 16, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('bow_string_main', stringGeo, matString)));
    stringGeo.dispose();

    const servingGeo = makeTaperedTube([
        [0, L.restY + 0.065 * S, L.nockZ],
        [0, L.restY - 0.065 * S, L.nockZ]
    ], [L.rString * 1.65, L.rString * 1.65], 8, 8, { capEnds: true });
    animGroup.add(makeMesh('bow_string_serving', servingGeo, matGrip));
    servingGeo.dispose();

    const stringNockPivot = markNamedPart(mountPivotAtLocal('string_nock_pivot', animGroup, [0, L.restY, L.nockZ], {
        role: 'bowstring_draw', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] }, defaultOpenRatio: 0
    }));
    const nockBeadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
    for (const sy of [1, -1]) {
        const bead = makeMesh(`bow_nock_bead_${sy > 0 ? 'u' : 'l'}`, nockBeadGeo, matBrass);
        bead.position.set(0, sy * 0.014 * S, 0);
        stringNockPivot.add(bead);
    }
    nockBeadGeo.dispose();

    // 5. Optional Skinned Silk Charm Tassel (below Lower Riser Block)
    if (hasTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0045 * S, 6, 12);
        const tasselRing = makeMesh('bow_tassel_ring', ringGeo, matBrass);
        tasselRing.position.set(0, -L.riserBlockY - 0.036 * S, 0.044 * S);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const knotGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
        const tasselKnot = makeMesh('bow_tassel_knot', knotGeo, matGem, false);
        tasselKnot.position.set(0, -L.riserBlockY - 0.056 * S, 0.044 * S);
        animGroup.add(tasselKnot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserBlockY - 0.062 * S, 0.044 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_silk_tassel', [
            [0, 0, 0], [0.005 * S, -0.060 * S, -0.006 * S], [0.008 * S, -0.130 * S, -0.010 * S]
        ], [0.011 * S, 0.018 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', stringNockPivot, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.restY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
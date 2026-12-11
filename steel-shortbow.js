// Asset: steel_shortbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi forged-steel recurve shortbow with articulated nock slide, energy core & optional ranger kit.
export const meta = {
    id: 'steel_shortbow',
    name: 'Steel Shortbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'draw_string'],
    sceneTags: ['weapon', 'bow', 'shortbow', 'ranged', 'steel', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_steel', options: ['forged_steel', 'blued_iron', 'gilded_knight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 0.98, min: 0.82, max: 1.16, step: 0.06 },
        recurveDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.03 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'ranger_full', options: ['minimal', 'sight_only', 'tassel_only', 'ranger_full'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Ranger Shortbow', values: { finish: 'forged_steel', accentColor: '', bowSpan: 0.98, recurveDepth: 0.22, attachmentStyle: 'ranger_full', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Barebow', values: { finish: 'blued_iron', accentColor: '', bowSpan: 0.82, recurveDepth: 0.16, attachmentStyle: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Recurve', values: { finish: 'gilded_knight', accentColor: '', bowSpan: 1.16, recurveDepth: 0.28, attachmentStyle: 'ranger_full', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Marksman', values: { finish: 'blued_iron', accentColor: '#00E5FF', bowSpan: 1.04, recurveDepth: 0.24, attachmentStyle: 'sight_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Skirmisher', values: { finish: 'gilded_knight', accentColor: '#FF9E2C', bowSpan: 0.92, recurveDepth: 0.26, attachmentStyle: 'tassel_only', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['steel_broadhead_arrow', 'ranger_leather_quiver', 'golden_vinyl_ranger', 'steel_buckler_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeLatheProfile,
        makeRoundedBox, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_steel', 'blued_iron', 'gilded_knight'], 'forged_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 0.82, 1.16, 0.98);
    const recurveDepth = clamp(options.recurveDepth, 0.16, 0.28, 0.22);
    const attachmentStyle = pick(options.attachmentStyle, ['minimal', 'sight_only', 'tassel_only', 'ranger_full'], 'ranger_full');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bowSpan, recurveDepth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'gilded_knight' ? 'legendary' : finish === 'blued_iron' ? 'epic' : 'rare'
    });

    const PALETTES = {
        forged_steel: { steel: '#B8C4D0', brass: '#D4A24C', core: '#3A414A', grip: '#5A3A22', tassel: '#3B8C5A', string: '#E2D6BE', glow: '#00E5FF' },
        blued_iron: { steel: '#7D92AA', brass: '#9CA6B4', core: '#262C36', grip: '#3B2B22', tassel: '#2F6FD6', string: '#D0D6DE', glow: '#38BDF8' },
        gilded_knight: { steel: '#DCE4EC', brass: '#E0AC48', core: '#2F3440', grip: '#643824', tassel: '#C93B4B', string: '#F2E5C6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSightGuard = attachmentStyle === 'sight_only' || attachmentStyle === 'ranger_full';
    const hasLimbTassel = attachmentStyle === 'tassel_only' || attachmentStyle === 'ranger_full';

    const L = strictLayout({
        S,
        halfSpan: bowSpan * 0.5 * S,
        recurveD: recurveDepth * S,
        gripLen: 0.165 * S,
        rGrip: 0.022 * S,
        riserHalfH: 0.185 * S,
        riserThickX: 0.044 * S,
        riserFrontZ: 0.048 * S,
        arrowRestY: 0.088 * S,
        pocketY: 0.168 * S,
        pocketZ: 0.024 * S,
        limbBaseW: 0.024 * S,
        limbTipW: 0.011 * S,
        nockY: bowSpan * 0.468 * S,
        nockZ: -recurveDepth * 0.78 * S,
        rString: 0.0044 * S,
        rRivet: 0.0085 * S,
        rSilencer: 0.014 * S,
        rGem: 0.024 * S,
        drawStroke: 0.22 * S,
        hasSightGuard,
        hasLimbTassel
    });

    const matSteel = makeMat('mat_bow_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_bow_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_bow_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matString = makeMat('mat_bow_string', 'secondary_trim', {
        color: pal.string, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_steel) matByName.mat_bow_steel.color.set(p.steel);
        if (matByName.mat_bow_brass) matByName.mat_bow_brass.color.set(p.brass);
        if (matByName.mat_bow_core) matByName.mat_bow_core.color.set(p.core);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_string) matByName.mat_bow_string.color.set(p.string);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.30);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    // 1. Ergonomic leather-wrapped grip strictly centered at [0, 0, 0]
    const gHalf = L.gripLen * 0.5;
    const gripGeo = makeLatheProfile([
        [0, -gHalf],
        [L.rGrip * 1.12, -gHalf],
        [L.rGrip * 1.06, -gHalf * 0.65],
        [L.rGrip * 0.90, 0],
        [L.rGrip * 1.04, gHalf * 0.65],
        [L.rGrip * 1.12, gHalf],
        [0, gHalf]
    ], 16);
    const gripMesh = markNamedPart(makeMesh('bow_riser_grip', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y, t) => L.rGrip * (1.06 - 0.14 * Math.sin(t * Math.PI)),
        -gHalf * 0.84, gHalf * 0.84,
        { turns: 5, samples: 44, thickness: 0.005 * S, width: 0.017 * S, embed: 0.002 * S, profile: 'strap' }
    );
    animGroup.add(makeMesh('bow_grip_wrap', wrapGeo, matGrip));
    wrapGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, -0.011 * S], [L.rGrip * 1.24, -0.011 * S], [L.rGrip * 1.32, 0], [L.rGrip * 1.24, 0.011 * S], [0, 0.011 * S]
    ], 14);
    for (const sy of [-1, 1]) {
        const fer = makeMesh(`bow_grip_ferrule_${sy > 0 ? 'top' : 'bot'}`, ferruleGeo, matBrass);
        fer.position.set(0, sy * (gHalf + 0.006 * S), 0);
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    // 2. Forged-steel riser body, cutaway arrow shelf & limb pockets
    const riserPts = [
        [0.012 * S, -L.riserHalfH],
        [L.riserFrontZ, -0.118 * S],
        [0.036 * S, -0.048 * S],
        [0.030 * S, 0.048 * S],
        [L.riserFrontZ, 0.118 * S],
        [0.012 * S, L.riserHalfH],
        [-0.018 * S, L.riserHalfH - 0.014 * S],
        [0.006 * S, 0.102 * S],
        [0.004 * S, 0.072 * S],
        [-0.012 * S, 0.058 * S],
        [-0.012 * S, -0.058 * S],
        [0.006 * S, -0.095 * S],
        [-0.018 * S, -L.riserHalfH + 0.014 * S]
    ];
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(riserPts, L.riserThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    }), 0.15);
    const riserMesh = markNamedPart(makeMesh('bow_steel_riser', riserGeo, matSteel));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    // Recessed dark-iron cheek plates on ±X for Big-Medium-Small contrast & clean decal host
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX + 0.012 * S, 0.072 * S, 0.038 * S, 0.008 * S, 2, 2.5));
    const upperCheek = markNamedPart(makeMesh('bow_riser_cheek_upper', cheekGeo, matCore));
    upperCheek.position.set(0, 0.128 * S, 0.022 * S);
    animGroup.add(upperCheek);
    const lowerCheek = markNamedPart(makeMesh('bow_riser_cheek_lower', cheekGeo, matCore));
    lowerCheek.position.set(0, -0.128 * S, 0.022 * S);
    animGroup.add(lowerCheek);
    cheekGeo.dispose();

    // Sculpted brass arrow-rest shelf lip (sits just under arrowRestY, keeping +Z bore open)
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.18, 0.016 * S, 0.044 * S, 0.004 * S, 2, 2.4));
    const arrowShelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matBrass));
    arrowShelf.position.set(0, L.arrowRestY - 0.016 * S, 0.026 * S);
    animGroup.add(arrowShelf);
    shelfGeo.dispose();

    // Armory maker-mark decals on both outer cheek faces (+X and -X)
    const crestMat = makeCanvasDecal('mat_bow_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.moveTo(w * 0.24, h * 0.42);
        ctx2d.lineTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.76, h * 0.42);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('bow_crest_l', upperCheek, crestMat, [0.028 * S, 0.052 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('bow_crest_r', upperCheek, crestMat, [0.028 * S, 0.052 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Limb clamping collars & oversized domed rivets
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.24, 0.044 * S, 0.058 * S, 0.009 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'upper' : 'lower';
        const collar = makeMesh(`bow_pocket_collar_${tag}`, collarGeo, matBrass);
        collar.position.set(0, sy * L.pocketY, L.pocketZ);
        collar.rotation.x = sy * 0.18;
        animGroup.add(collar);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bow_pocket_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.riserThickX * 0.62), sy * L.pocketY, L.pocketZ + 0.006 * S);
            animGroup.add(riv);
        }
    }
    collarGeo.dispose();

    // 3. Symmetrical Forged-Steel Recurve Limbs (+Y upper & -Y lower), backing springs, bands & siyah tips
    const runeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.042 * S, 0.010 * S, 0.003 * S, 2, 2.3));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.020 * S, 0.036 * S, 0.005 * S, 2, 2.4));
    const siyahPts = [
        [0.018 * S, -0.018 * S],
        [0.034 * S, 0.018 * S],
        [0.026 * S, 0.056 * S],
        [0.004 * S, 0.068 * S],
        [-0.020 * S, 0.044 * S],
        [-0.008 * S, 0.024 * S],
        [-0.022 * S, 0.004 * S],
        [-0.012 * S, -0.020 * S]
    ];
    const siyahGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(siyahPts, 0.032 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);

    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'upper' : 'lower';
        const limbPts = [
            [0, sy * (L.pocketY - 0.012 * S), L.pocketZ],
            [0, sy * (L.halfSpan * 0.46), L.pocketZ - L.recurveD * 0.16],
            [0, sy * (L.halfSpan * 0.68), -L.recurveD * 0.48],
            [0, sy * (L.halfSpan * 0.85), -L.recurveD * 0.78],
            [0, sy * L.nockY, L.nockZ + 0.010 * S]
        ];
        const limbRadii = [L.limbBaseW, L.limbBaseW * 0.94, L.limbBaseW * 0.80, L.limbBaseW * 0.64, L.limbTipW];
        const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(limbPts, limbRadii, 20, 8, {
            profile: 'rect', aspect: 0.52, normalHint: [0, 0, 1]
        }), 0.14);
        const limbMesh = markNamedPart(makeMesh(`bow_limb_${tag}`, limbGeo, matSteel));
        animGroup.add(limbMesh);
        limbGeo.dispose();

        // Dark-iron inner spring leaf nestled along the belly (-Z) of the limb
        const springPts = [
            [0, sy * (L.pocketY + 0.008 * S), L.pocketZ - 0.014 * S],
            [0, sy * (L.halfSpan * 0.46), L.pocketZ - L.recurveD * 0.16 - 0.013 * S],
            [0, sy * (L.halfSpan * 0.68), -L.recurveD * 0.48 - 0.011 * S],
            [0, sy * (L.halfSpan * 0.83), -L.recurveD * 0.75 - 0.009 * S]
        ];
        const springGeo = makeTaperedTube(springPts, [0.016 * S, 0.014 * S, 0.011 * S, 0.008 * S], 14, 6, {
            profile: 'rect', aspect: 0.48, normalHint: [0, 0, 1]
        });
        animGroup.add(makeMesh(`bow_limb_spring_${tag}`, springGeo, matCore));
        springGeo.dispose();

        // Two brass tension bands per limb
        const band1 = makeMesh(`bow_limb_band_${tag}_1`, bandGeo, matBrass);
        band1.position.set(0, sy * (L.halfSpan * 0.48), L.pocketZ - L.recurveD * 0.19);
        band1.rotation.x = sy * 0.42;
        animGroup.add(band1);

        const band2 = makeMesh(`bow_limb_band_${tag}_2`, bandGeo, matBrass);
        band2.position.set(0, sy * (L.halfSpan * 0.72), -L.recurveD * 0.56);
        band2.rotation.x = sy * 0.68;
        band2.scale.set(0.82, 0.90, 0.85);
        animGroup.add(band2);

        // Localized rune glow inlay on outer limb face
        const rune = makeMesh(`bow_limb_rune_${tag}`, runeGeo, matGem, false);
        rune.position.set(0, sy * (L.halfSpan * 0.56), L.pocketZ - L.recurveD * 0.27 + 0.010 * S);
        rune.rotation.x = sy * 0.52;
        animGroup.add(rune);

        // Sculpted forged-steel siyah recurve tip cap
        const siyah = markNamedPart(makeMesh(`bow_siyah_tip_${tag}`, siyahGeo, matCore));
        siyah.position.set(0, sy * (L.nockY - 0.012 * S), L.nockZ + 0.010 * S);
        if (sy < 0) siyah.rotation.x = Math.PI;
        animGroup.add(siyah);

        const tipStud = makeMesh(`bow_tip_stud_${tag}`, rivetGeo, matBrass);
        tipStud.position.set(0, sy * (L.nockY + 0.036 * S), L.nockZ + 0.022 * S);
        animGroup.add(tipStud);
    }
    runeGeo.dispose();
    bandGeo.dispose();
    siyahGeo.dispose();

    // 4. Taut braided bowstring, silencers & prismatic string_nock_pivot
    const upperStrGeo = makeTaperedTube([
        [0, L.nockY, L.nockZ],
        [0, L.arrowRestY, L.nockZ]
    ], L.rString, 8, 6);
    animGroup.add(markNamedPart(makeMesh('bow_string_upper', upperStrGeo, matString, false)));
    upperStrGeo.dispose();

    const lowerStrGeo = makeTaperedTube([
        [0, L.arrowRestY, L.nockZ],
        [0, -L.nockY, L.nockZ]
    ], L.rString, 8, 6);
    animGroup.add(markNamedPart(makeMesh('bow_string_lower', lowerStrGeo, matString, false)));
    lowerStrGeo.dispose();

    const servingGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rString * 1.9, -0.042 * S], [L.rString * 2.1, 0], [L.rString * 1.9, 0.042 * S], [0, 0.042 * S]
    ], 10);
    const servingMesh = makeMesh('bow_string_serving', servingGeo, matGrip, false);
    servingMesh.position.set(0, L.arrowRestY, L.nockZ);
    animGroup.add(servingMesh);
    servingGeo.dispose();

    const nockPivot = markNamedPart(mountPivotAtLocal('string_nock_pivot', animGroup, [0, L.arrowRestY, L.nockZ], {
        role: 'bowstring_draw', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] }, defaultOpenRatio: 0
    }));
    const nockBeadGeo = new THREE.TorusGeometry(L.rString * 2.4, L.rString * 0.9, 6, 12);
    const nockBead = makeMesh('bow_nock_bead', nockBeadGeo, matBrass, false);
    nockBead.rotation.x = Math.PI * 0.5;
    nockPivot.add(nockBead);
    nockBeadGeo.dispose();

    const silencerGeo = makeSmoothBlob(L.rSilencer, { wSeg: 10, hSeg: 8, amp: 0.22, freq: 3.2, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85 });
    for (const sy of [-1, 1]) {
        const sil = makeMesh(`bow_string_silencer_${sy > 0 ? 'upper' : 'lower'}`, silencerGeo, matTassel, false);
        sil.position.set(0, sy * (L.nockY * 0.62), L.nockZ);
        animGroup.add(sil);
    }
    silencerGeo.dispose();

    // 5. Lower-riser brass bezel & spinning energy core_pivot (safely below arrow corridor)
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.5));
    const coreBezel = markNamedPart(makeMesh('bow_core_bezel', bezelGeo, matBrass));
    coreBezel.position.set(0, -0.118 * S, L.riserFrontZ - 0.002 * S);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, -0.118 * S, L.riserFrontZ + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('bow_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 6. Optional Sight Guard & Front Knuckleguard (strictly clear of +Z centerline arrow corridor)
    if (L.hasSightGuard) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.030 * S, 0.058 * S, 0.004 * S, 2, 2.4));
        const sightBracket = markNamedPart(makeMesh('bow_sight_bracket', bracketGeo, matCore));
        sightBracket.position.set(L.riserThickX * 0.56, L.arrowRestY + 0.032 * S, L.riserFrontZ + 0.014 * S);
        animGroup.add(sightBracket);
        bracketGeo.dispose();

        const sightRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 16);
        const sightRing = markNamedPart(makeMesh('bow_sight_ring', sightRingGeo, matBrass));
        sightRing.position.set(L.riserThickX * 0.56 + 0.016 * S, L.arrowRestY + 0.032 * S, L.riserFrontZ + 0.044 * S);
        animGroup.add(sightRing);
        sightRingGeo.dispose();

        const pinGeo = new THREE.SphereGeometry(0.0045 * S, 6, 6);
        for (let i = -1; i <= 1; i++) {
            const pin = makeMesh(`bow_sight_pin_${i + 2}`, pinGeo, matGem, false);
            pin.position.set(L.riserThickX * 0.56 + 0.016 * S, L.arrowRestY + 0.032 * S + i * 0.009 * S, L.riserFrontZ + 0.044 * S);
            animGroup.add(pin);
        }
        pinGeo.dispose();

        // Swept front knuckleguard arching below arrow shelf
        const knucklePts = [
            [0.032 * S, -0.095 * S],
            [0.088 * S, -0.056 * S],
            [0.086 * S, 0.036 * S],
            [0.034 * S, 0.068 * S],
            [0.022 * S, 0.054 * S],
            [0.068 * S, 0.026 * S],
            [0.070 * S, -0.046 * S],
            [0.022 * S, -0.080 * S]
        ];
        const knuckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(knucklePts, 0.024 * S, 0.005 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.14);
        animGroup.add(markNamedPart(makeMesh('bow_knuckle_guard', knuckleGeo, matSteel)));
        knuckleGeo.dispose();
    }

    // 7. Optional Skinned Ranger Tassel hanging from lower riser collar
    if (L.hasLimbTassel) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const tasselRing = makeMesh('bow_tassel_ring', ringGeo, matBrass);
        tasselRing.position.set(0, -L.riserHalfH - 0.004 * S, L.pocketZ + 0.016 * S);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserHalfH - 0.014 * S, L.pocketZ + 0.016 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_ranger_tassel', [
            [0, 0, 0],
            [0.007 * S, -0.064 * S, 0.010 * S],
            [0.012 * S, -0.132 * S, 0.016 * S]
        ], [0.013 * S, 0.021 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const knotBead = makeMesh('bow_tassel_bead', rivetGeo, matBrass);
        knotBead.position.set(0, -L.riserHalfH - 0.018 * S, L.pocketZ + 0.016 * S);
        animGroup.add(knotBead);
    }
    rivetGeo.dispose();

    // 8. Hardware Interface Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', nockPivot, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowRestY, L.riserFrontZ + 0.045 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
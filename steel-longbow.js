// Asset: steel_longbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi forged steel recurve longbow with center-shot sight window, energy sight gem,
// prismatic bowstring nock pivot, optional nocked broadhead arrow, and skinned riser tassel.

export const meta = {
    id: 'steel_longbow',
    name: 'Steel Longbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'longbow', 'steel', 'ranged', 'ranger', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.48, min: 1.24, max: 1.72, step: 0.08 },
        limbRecurve: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.03 },
        hasNockedArrow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Steel Longbow', values: { rarity: 'epic', accentColor: '', bowHeight: 1.48, limbRecurve: 0.24, hasNockedArrow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Recurve Bow', values: { rarity: 'rare', accentColor: '', bowHeight: 1.24, limbRecurve: 0.16, hasNockedArrow: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Sovereign Warbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.72, limbRecurve: 0.32, hasNockedArrow: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonsteel Nightbow', values: { rarity: 'epic', accentColor: '#00E5FF', bowHeight: 1.56, limbRecurve: 0.28, hasNockedArrow: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Siege Recurve', values: { rarity: 'legendary', accentColor: '#FF9E2C', bowHeight: 1.40, limbRecurve: 0.34, hasNockedArrow: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'steel_broadhead_arrow', 'ranger_leather_quiver', 'ranger_hunting_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLoftSurface,
        makeTaperedTube, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 1.24, 1.72, 1.48);
    const limbRecurve = clamp(options.limbRecurve, 0.16, 0.34, 0.24);
    const hasNockedArrow = options.hasNockedArrow !== undefined ? Boolean(options.hasNockedArrow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, limbRecurve, hasNockedArrow, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B8C4D0', darkIron: '#3A414A', brass: '#8E99A8', leather: '#5A3A22', cloth: '#2F6FD6', wood: '#7D5430', string: '#D8CFC0', glow: '#2F81F7' },
        epic: { steel: '#C2CEDB', darkIron: '#2F3642', brass: '#C89B4B', leather: '#4D3220', cloth: '#3B8C5A', wood: '#6E4726', string: '#E2D8C8', glow: '#00E5FF' },
        legendary: { steel: '#DCE4EC', darkIron: '#2C313A', brass: '#D4A24C', leather: '#5A3A22', cloth: '#C93B4B', wood: '#7A4E2A', string: '#EFE5D4', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfBowH = bowHeight * 0.5 * S;
    const riserHalfH = 0.23 * S;
    const sweepZ = limbRecurve * S;
    const braceZ = -(sweepZ + 0.015 * S);

    const L = strictLayout({
        S,
        halfBowH,
        riserHalfH,
        riserThickX: 0.044 * S,
        gripLen: 0.19 * S,
        rGrip: 0.022 * S,
        sweepZ,
        braceZ,
        nockY: halfBowH - 0.036 * S,
        nockZ: -(sweepZ + 0.012 * S),
        arrowRestY: 0.105 * S,
        arrowY: 0.122 * S,
        muzzleZ: 0.25 * S,
        maxDraw: 0.24 * S,
        rString: 0.0052 * S,
        rShaft: 0.0085 * S,
        rRivet: 0.0085 * S
    });

    const matSteel = makeMat('mat_bow_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset });
    const matDarkIron = makeMat('mat_bow_iron', 'metal_hardware', { color: pal.darkIron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_bow_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_bow_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_bow_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matString = makeMat('mat_bow_string', 'secondary_trim', { color: pal.string, roughness: 0.68, metalness: 0.08, microKind: 'woven_basket' });
    const matWood = makeMat('mat_bow_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_steel) matByName.mat_bow_steel.color.set(p.steel);
        if (matByName.mat_bow_iron) matByName.mat_bow_iron.color.set(p.darkIron);
        if (matByName.mat_bow_brass) matByName.mat_bow_brass.color.set(p.brass);
        if (matByName.mat_bow_cloth) matByName.mat_bow_cloth.color.set(p.cloth);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.32);
            setNightEmissive(matByName.mat_bow_gem, g, 1.50);
        }
    });

    // 1. Ergonomic leather grip locked strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'bow_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted steel riser backbone + center-shot sight window bridge
    const lowerRiserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.014 * S, -L.riserHalfH], [0.072 * S, -L.riserHalfH + 0.02 * S],
        [0.078 * S, -0.095 * S], [0.056 * S, 0.02 * S], [0.068 * S, 0.098 * S],
        [0.018 * S, 0.098 * S], [0.012 * S, 0.065 * S], [0.020 * S, -0.08 * S],
        [-0.012 * S, -0.14 * S], [-0.022 * S, -L.riserHalfH + 0.015 * S]
    ], L.riserThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const lowerRiser = markNamedPart(makeMesh('bow_riser_lower', lowerRiserGeo, matSteel));
    animGroup.add(lowerRiser);
    lowerRiserGeo.dispose();

    // Offset C-bridge on -X framing the center-shot arrow corridor at x = 0
    const windowBridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.014 * S, 0.082 * S], [0.068 * S, 0.082 * S], [0.076 * S, 0.185 * S],
        [0.062 * S, L.riserHalfH], [-0.018 * S, L.riserHalfH], [-0.006 * S, 0.175 * S],
        [0.016 * S, 0.165 * S], [0.016 * S, 0.100 * S]
    ], 0.022 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const windowBridge = markNamedPart(makeMesh('bow_sight_window_bridge', windowBridgeGeo, matSteel));
    windowBridge.position.set(-0.026 * S, 0, 0);
    animGroup.add(windowBridge);
    windowBridgeGeo.dispose();

    const upperRiserCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.16, 0.072 * S, 0.086 * S, 0.012 * S, 2, 2.5), 0.13);
    const upperRiserCap = markNamedPart(makeMesh('bow_riser_upper_cap', upperRiserCapGeo, matSteel));
    upperRiserCap.position.set(0, L.riserHalfH - 0.018 * S, 0.024 * S);
    animGroup.add(upperRiserCap);
    upperRiserCapGeo.dispose();

    // Center-shot arrow shelf + leather strike pad
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.064 * S, 0.005 * S, 2, 2.5), 0.12);
    const arrowShelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matBrass));
    arrowShelf.position.set(-0.004 * S, L.arrowRestY - 0.004 * S, 0.040 * S);
    animGroup.add(arrowShelf);
    shelfGeo.dispose();

    const strikePadGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.048 * S, 0.003 * S, 2, 2.4);
    const strikePad = makeMesh('bow_strike_pad', strikePadGeo, matLeather);
    strikePad.position.set(0.002 * S, L.arrowRestY + 0.008 * S, 0.040 * S);
    animGroup.add(strikePad);
    strikePadGeo.dispose();

    // Front steel knuckle guard arching ahead of grip
    const knuckleGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, -0.135 * S, 0.062 * S], [0, -0.065 * S, 0.112 * S],
        [0, 0.015 * S, 0.116 * S], [0, 0.088 * S, 0.066 * S]
    ], [0.014 * S, 0.018 * S, 0.016 * S, 0.013 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }), 0.14);
    const knuckleGuard = markNamedPart(makeMesh('bow_knuckle_guard', knuckleGeo, matDarkIron));
    animGroup.add(knuckleGuard);
    knuckleGeo.dispose();

    // Twin recessed fuller panels on lower riser flanks + armored crest plate on +X
    const recessGeoL = makeRecessedPanel(0.016 * S, 0.086 * S, 0.038 * S, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' });
    const recessL = makeMesh('bow_riser_recess_l', recessGeoL, matDarkIron);
    recessL.position.set(L.riserThickX * 0.5 + 0.002 * S, -0.155 * S, 0.034 * S);
    animGroup.add(recessL);
    recessGeoL.dispose();

    const recessGeoR = makeRecessedPanel(0.016 * S, 0.086 * S, 0.038 * S, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: '-x' });
    const recessR = makeMesh('bow_riser_recess_r', recessGeoR, matDarkIron);
    recessR.position.set(-(L.riserThickX * 0.5 + 0.002 * S), -0.155 * S, 0.034 * S);
    animGroup.add(recessR);
    recessGeoR.dispose();

    const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.062 * S, 0.056 * S, 0.004 * S, 2, 2.5), 0.12);
    const crestPlate = markNamedPart(makeMesh('bow_crest_plate', crestPlateGeo, matDarkIron));
    crestPlate.position.set(L.riserThickX * 0.5 + 0.003 * S, L.riserHalfH - 0.018 * S, 0.024 * S);
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    const crestMat = makeCanvasDecal('mat_bow_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkIron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.72);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.76, h * 0.72);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.58, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34 });
    mountSurfaceDecal('bow_riser_crest', crestPlate, crestMat, [0.044 * S, 0.048 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 3. Sight housing & rotating energy core crystal (core_pivot)
    const sightBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.046 * S, 0.058 * S, 0.007 * S, 2, 2.5), 0.12);
    const sightBracket = markNamedPart(makeMesh('bow_sight_housing', sightBracketGeo, matBrass));
    sightBracket.position.set(-0.028 * S, L.arrowY + 0.036 * S, 0.068 * S);
    animGroup.add(sightBracket);
    sightBracketGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.028 * S, L.arrowY + 0.036 * S, 0.098 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    corePivot.add(makeMesh('bow_sight_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 4. Laminated steel recurve limbs (upper +Y, lower -Y) with collars, rivets & siyah hooks
    const limbProfile = [
        [-0.50, -0.30], [-0.36, -0.50], [0.36, -0.50], [0.50, -0.30],
        [0.50, 0.30], [0.36, 0.50], [-0.36, 0.50], [-0.50, 0.30]
    ];
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'u' : 'd';
        const y0 = sy * (L.riserHalfH - 0.015 * S);
        const y1 = sy * (L.riserHalfH + (L.halfBowH - L.riserHalfH) * 0.28);
        const y2 = sy * (L.riserHalfH + (L.halfBowH - L.riserHalfH) * 0.62);
        const y3 = sy * (L.halfBowH - 0.088 * S);
        const z0 = 0.022 * S;
        const z1 = -L.sweepZ * 0.14;
        const z2 = -L.sweepZ * 0.62;
        const z3 = -L.sweepZ * 1.04;

        // Heavy limb pocket collar at riser junction
        const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.066 * S, 0.012 * S, 2, 2.5), 0.13);
        const pocket = markNamedPart(makeMesh(`bow_limb_pocket_${tag}`, pocketGeo, matBrass));
        pocket.position.set(0, sy * (L.riserHalfH + 0.012 * S), 0.016 * S);
        pocket.rotation.x = sy * 0.16;
        animGroup.add(pocket);
        pocketGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bow_pocket_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            riv.position.set(sx * 0.034 * S, sy * (L.riserHalfH + 0.012 * S), 0.022 * S);
            animGroup.add(riv);
        }

        // Primary tapered leaf-spring steel limb
        const limbGeo = bakeConvexEdgeHighlight(makeLoftSurface([
            [0, y0, z0], [0, y1, z1], [0, y2, z2], [0, y3, z3]
        ], [
            { t: 0.0, profile: limbProfile, scaleX: 0.056 * S, scaleY: 0.026 * S },
            { t: 0.35, profile: limbProfile, scaleX: 0.048 * S, scaleY: 0.020 * S },
            { t: 0.72, profile: limbProfile, scaleX: 0.036 * S, scaleY: 0.015 * S },
            { t: 1.0, profile: limbProfile, scaleX: 0.026 * S, scaleY: 0.013 * S }
        ], { tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }), 0.15);
        const limbMesh = markNamedPart(makeMesh(`bow_limb_main_${tag}`, limbGeo, matSteel));
        animGroup.add(limbMesh);
        limbGeo.dispose();

        // Dark iron backing leaf-spring spline on rear/inner face
        const backGeo = makeTaperedTube([
            [0, y0, z0 - 0.010 * S], [0, y1, z1 - 0.010 * S],
            [0, y2, z2 - 0.009 * S], [0, y3, z3 - 0.008 * S]
        ], [0.016 * S, 0.014 * S, 0.011 * S, 0.008 * S], 14, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] });
        animGroup.add(makeMesh(`bow_limb_backing_${tag}`, backGeo, matDarkIron));
        backGeo.dispose();

        // Mid-limb forged brass reinforcement band + rivets
        const midBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.042 * S, 0.034 * S, 0.008 * S, 2, 2.5), 0.12);
        const midBand = makeMesh(`bow_limb_collar_${tag}`, midBandGeo, matBrass);
        midBand.position.set(0, y2, z2);
        midBand.rotation.x = sy * 0.46;
        animGroup.add(midBand);
        midBandGeo.dispose();

        for (const sx of [-1, 1]) {
            const mRiv = makeMesh(`bow_mid_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            mRiv.position.set(sx * 0.026 * S, y2, z2);
            animGroup.add(mRiv);
        }

        // Recurve steel siyah tip with string nock notch
        const siyahPts = [
            [-0.014 * S, -0.018 * S], [0.016 * S, -0.014 * S],
            [0.038 * S, 0.044 * S], [0.056 * S, 0.088 * S],
            [0.036 * S, 0.098 * S], [0.012 * S, 0.070 * S],
            [-0.008 * S, 0.058 * S], [-0.016 * S, 0.022 * S]
        ].map(([u, v]) => [u, sy * v]);
        const siyahGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            sy > 0 ? siyahPts : siyahPts.slice().reverse(),
            0.030 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }
        ), 0.14);
        const siyah = markNamedPart(makeMesh(`bow_limb_siyah_${tag}`, siyahGeo, matDarkIron));
        siyah.position.set(0, y3, z3);
        animGroup.add(siyah);
        siyahGeo.dispose();

        const nockCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.028 * S, 0.006 * S, 2, 2.5), 0.12);
        const nockCap = makeMesh(`bow_nock_cap_${tag}`, nockCapGeo, matBrass);
        nockCap.position.set(0, L.nockY * sy, L.nockZ + 0.012 * S);
        animGroup.add(nockCap);
        nockCapGeo.dispose();
    }
    rivetGeo.dispose();

    // 5. Bowstring, string silencers & prismatic string_nock_pivot
    const stringNockPivot = markNamedPart(mountPivotAtLocal('string_nock_pivot', animGroup, [0, L.arrowY, L.braceZ], {
        role: 'string_draw', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.maxDraw, 0] }, defaultOpenRatio: 0
    }));
    const stringNockOffset = makeOffsetGroup(stringNockPivot, 'string_nock_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const servingGeo = makeLatheProfile([
        [0, -0.042 * S], [0.0085 * S, -0.038 * S], [0.010 * S, 0], [0.0085 * S, 0.038 * S], [0, 0.042 * S]
    ], 12);
    stringNockOffset.add(makeMesh('bowstring_serving', servingGeo, matLeather));
    servingGeo.dispose();

    const strUpperGeo = makeTaperedTube([
        [0, L.nockY, L.nockZ], [0, (L.nockY + L.arrowY) * 0.5, L.braceZ], [0, L.arrowY, L.braceZ]
    ], [L.rString, L.rString, L.rString * 1.1], 10, 8);
    animGroup.add(markNamedPart(makeMesh('bowstring_upper', strUpperGeo, matString)));
    strUpperGeo.dispose();

    const strLowerGeo = makeTaperedTube([
        [0, -L.nockY, L.nockZ], [0, (-L.nockY + L.arrowY) * 0.5, L.braceZ], [0, L.arrowY, L.braceZ]
    ], [L.rString, L.rString, L.rString * 1.1], 10, 8);
    animGroup.add(markNamedPart(makeMesh('bowstring_lower', strLowerGeo, matString)));
    strLowerGeo.dispose();

    const dampenerGeo = makeLatheProfile([
        [0, -0.018 * S], [0.014 * S, -0.010 * S], [0.018 * S, 0], [0.014 * S, 0.010 * S], [0, 0.018 * S]
    ], 10);
    for (const sy of [1, -1]) {
        const damp = makeMesh(`bow_string_silencer_${sy > 0 ? 'u' : 'd'}`, dampenerGeo, matCloth);
        damp.position.set(0, sy * (L.nockY * 0.62), L.braceZ);
        animGroup.add(damp);
    }
    dampenerGeo.dispose();

    // 6. Asymmetric skinned ranger tassel under lower riser throat
    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const tasselRing = makeMesh('bow_tassel_ring', ringGeo, matBrass);
    tasselRing.position.set(0, -L.riserHalfH - 0.006 * S, 0.048 * S);
    animGroup.add(tasselRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserHalfH - 0.014 * S, 0.048 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('bow_riser_tassel', [
        [0, 0, 0], [0.006 * S, -0.068 * S, 0.010 * S], [0.012 * S, -0.140 * S, 0.018 * S]
    ], [0.014 * S, 0.022 * S, 0.008 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 7. Optional nocked steel broadhead arrow (structure knob: hasNockedArrow)
    if (hasNockedArrow) {
        const arrowLen = (L.muzzleZ - L.braceZ) + 0.04 * S;
        const shaftGeo = makeLatheProfile([
            [0, 0], [L.rShaft * 0.92, 0.004 * S], [L.rShaft, arrowLen * 0.85],
            [L.rShaft * 1.15, arrowLen], [0, arrowLen]
        ], 10);
        const shaft = markNamedPart(makeMesh('bow_arrow_shaft', shaftGeo, matWood));
        shaft.rotation.x = Math.PI * 0.5;
        stringNockOffset.add(shaft);
        shaftGeo.dispose();

        const nockGeo = makeLatheProfile([
            [0, -0.014 * S], [0.011 * S, -0.008 * S], [0.011 * S, 0.014 * S], [0, 0.018 * S]
        ], 10);
        const arrowNock = makeMesh('bow_arrow_nock', nockGeo, matBrass);
        arrowNock.rotation.x = Math.PI * 0.5;
        stringNockOffset.add(arrowNock);
        nockGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0.004 * S], [0.013 * S, 0.028 * S], [0, 0.032 * S]
        ], 10);
        const arrowCollar = makeMesh('bow_arrow_collar', collarGeo, matBrass);
        arrowCollar.rotation.x = Math.PI * 0.5;
        arrowCollar.position.set(0, 0, arrowLen - 0.012 * S);
        stringNockOffset.add(arrowCollar);
        collarGeo.dispose();

        const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.026 * S, 0.012 * S], [0.018 * S, 0.048 * S],
            [0, 0.115 * S], [-0.018 * S, 0.048 * S], [-0.026 * S, 0.012 * S]
        ], 0.012 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.15);
        const broadhead = markNamedPart(makeMesh('bow_arrow_broadhead', headGeo, matSteel));
        broadhead.rotation.x = Math.PI * 0.5;
        broadhead.position.set(0, 0, arrowLen + 0.008 * S);
        stringNockOffset.add(broadhead);
        headGeo.dispose();

        const vaneGeo = makeBeveledExtrude([
            [0, 0], [0.024 * S, 0.018 * S], [0.028 * S, 0.088 * S],
            [0.010 * S, 0.098 * S], [0, 0.082 * S]
        ], 0.004 * S, 0.0015 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 });
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3;
            const vane = makeMesh(`bow_arrow_fletching_${i}`, vaneGeo, matCloth);
            vane.rotation.x = Math.PI * 0.5;
            vane.rotation.z = ang;
            vane.position.set(Math.cos(ang) * 0.004 * S, Math.sin(ang) * 0.004 * S, 0.032 * S);
            stringNockOffset.add(vane);
        }
        vaneGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', stringNockOffset, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowY, L.muzzleZ + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
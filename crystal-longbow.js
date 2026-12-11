// Asset: crystal_longbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z forward, +Y up)

export const meta = {
    id: 'crystal_longbow',
    name: 'Crystal Longbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'longbow', 'crystal', 'ranger', 'elven', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.48, min: 1.24, max: 1.72, step: 0.08 },
        crystalCrestStyle: { type: 'select', group: 'structure', default: 'twin_wings', options: ['twin_wings', 'spire_crest', 'minimal'] },
        hasCharmTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Crystal Longbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.48, crystalCrestStyle: 'twin_wings', hasCharmTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ranger Recurve', values: { rarity: 'rare', accentColor: '', bowHeight: 1.24, crystalCrestStyle: 'minimal', hasCharmTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Warbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.72, crystalCrestStyle: 'twin_wings', hasCharmTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Frostbow', values: { rarity: 'epic', accentColor: '#00E5FF', bowHeight: 1.56, crystalCrestStyle: 'spire_crest', hasCharmTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Spirebow', values: { rarity: 'epic', accentColor: '#FF3B6B', bowHeight: 1.40, crystalCrestStyle: 'spire_crest', hasCharmTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crystal_arrow_quiver', 'elven_crystal_ranger', 'arcane_crystal_arrow', 'crystal_ward_buckler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 1.24, 1.72, 1.48);
    const crystalCrestStyle = pick(options.crystalCrestStyle, ['twin_wings', 'spire_crest', 'minimal'], 'twin_wings');
    const hasCharmTassel = options.hasCharmTassel !== undefined ? Boolean(options.hasCharmTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, crystalCrestStyle, hasCharmTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#68C8F2', frame: '#B8C4D0', core: '#2E3642', wood: '#6E4726', grip: '#4A3222', tassel: '#2F6FD6', string: '#D8F2FF', glow: '#38BDF8' },
        epic: { crystal: '#9B7CF6', frame: '#C4CAD6', core: '#262336', wood: '#543A4A', grip: '#3A2838', tassel: '#7C4DFF', string: '#E9DDFF', glow: '#A855F7' },
        legendary: { crystal: '#5CE1E6', frame: '#D4A24C', core: '#28303B', wood: '#7C502E', grip: '#5A3A22', tassel: '#2F6FD6', string: '#E0FCFF', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bowH = bowHeight * S;
    const halfH = bowH * 0.5;
    const riserHalfH = 0.23 * S;
    const limbSpan = Math.max(0.32 * S, halfH - riserHalfH);

    const L = strictLayout({
        S,
        bowH,
        halfH,
        gripLen: 0.21 * S,
        rGrip: 0.022 * S,
        riserHalfH,
        riserThickX: 0.056 * S,
        limbSpan,
        limbThickX: 0.038 * S,
        rString: 0.0055 * S,
        rNock: 0.017 * S,
        rRivet: 0.0085 * S,
        rCore: 0.032 * S,
        rSight: 0.022 * S,
        nockZ: -0.094 * S,
        braceZ: -0.116 * S,
        arrowRestY: 0.055 * S,
        muzzleZ: 0.145 * S
    });

    const matCrystal = makeMat('mat_bow_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.24, nightUseAccent: true
    });
    const matFrame = makeMat('mat_bow_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_bow_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_bow_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matString = makeMat('mat_bow_string', 'cloth_accent', {
        color: pal.string, roughness: 0.52, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_crystal) {
            matByName.mat_bow_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_bow_crystal, g, 0.08);
            setNightEmissive(matByName.mat_bow_crystal, g, 0.24);
        }
        if (matByName.mat_bow_frame) matByName.mat_bow_frame.color.set(p.frame);
        if (matByName.mat_bow_core) matByName.mat_bow_core.color.set(p.core);
        if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.wood);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_string) {
            matByName.mat_bow_string.color.set(p.string);
            setDayEmissive(matByName.mat_bow_string, g, 0.14);
            setNightEmissive(matByName.mat_bow_string, g, 0.85);
        }
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.35);
            setNightEmissive(matByName.mat_bow_gem, g, 1.50);
        }
    });

    // Layer 4: Ergonomic wrapped grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matFrame, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'bow_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Layer 1 & 3: Sculpted forward riser bridge connecting upper & lower limb pockets
    const riserPts = [
        [0.012 * S, -L.riserHalfH],
        [0.068 * S, -L.riserHalfH + 0.020 * S],
        [0.098 * S, -0.115 * S],
        [0.092 * S, 0.0],
        [0.104 * S, 0.115 * S],
        [0.068 * S, L.riserHalfH - 0.020 * S],
        [0.012 * S, L.riserHalfH],
        [0.002 * S, L.riserHalfH - 0.055 * S],
        [0.048 * S, 0.110 * S],
        [0.046 * S, -0.110 * S],
        [0.002 * S, -L.riserHalfH + 0.055 * S]
    ];
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(riserPts, L.riserThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const riserMesh = markNamedPart(makeMesh('bow_riser_body', riserGeo, matCore));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    // Upper & lower riser bridges anchoring grip collars into the forward riser arch
    for (const [idx, sy] of [-1, 1].entries()) {
        const yGrip = sy > 0 ? gripRes.topY - 0.008 * S : gripRes.pommelBottomY + 0.032 * S;
        const bridge = makeStrutBetween(
            `bow_grip_bridge_${idx === 0 ? 'bot' : 'top'}`,
            [0, yGrip, 0],
            [0, sy * 0.155 * S, 0.062 * S],
            [0.018 * S, 0.020 * S],
            matFrame,
            { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
        );
        markNamedPart(bridge);
    }

    // Recessed flank heraldry panels + 256px decals on both +X and -X sides of riser
    const crestMat = makeCanvasDecal('mat_bow_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.frame;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.76, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.24, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.30 });

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const plateGeo = makeRecessedPanel(0.014 * S, 0.115 * S, 0.044 * S, 0.007 * S, 0.004 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const plate = makeMesh(`bow_riser_plate_${sideTag}`, plateGeo, matFrame);
        plate.position.set(sx * (L.riserThickX * 0.5 + 0.004 * S), 0, 0.068 * S);
        animGroup.add(plate);
        plateGeo.dispose();

        mountSurfaceDecal(`bow_riser_crest_${sideTag}`, plate, crestMat, [0.032 * S, 0.088 * S], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // Offset side arrow rest & crystal sight ring on +X (keeps +Z bore corridor 100% clear)
    const restArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.034 * S, 0.005 * S, 2, 2.4));
    const restArm = markNamedPart(makeMesh('bow_arrow_rest', restArmGeo, matFrame));
    restArm.position.set(L.riserThickX * 0.5 + 0.014 * S, L.arrowRestY, 0.088 * S);
    animGroup.add(restArm);
    restArmGeo.dispose();

    const sightGeo = new THREE.TorusGeometry(L.rSight, 0.005 * S, 8, 16);
    const sightRing = markNamedPart(makeMesh('bow_sight_ring', sightGeo, matFrame));
    sightRing.position.set(L.riserThickX * 0.5 + 0.028 * S, L.arrowRestY + 0.046 * S, 0.104 * S);
    animGroup.add(sightRing);
    sightGeo.dispose();

    const sightPinGeo = makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0));
    const sightPin = makeMesh('bow_sight_gem', sightPinGeo, matGem, false);
    sightPin.position.set(L.riserThickX * 0.5 + 0.028 * S, L.arrowRestY + 0.046 * S, 0.104 * S);
    animGroup.add(sightPin);
    sightPinGeo.dispose();

    // Energy Core Pivot mounted in the forward riser crystal cradle
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.004 * S, 0.106 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    coreGemGeo.scale(0.72, 1.42, 0.86);
    corePivot.add(makeMesh('bow_core_crystal', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const coreBezelGeo = new THREE.TorusGeometry(L.rCore * 0.92, 0.0055 * S, 6, 12);
    const coreBezel = makeMesh('bow_core_bezel', coreBezelGeo, matFrame);
    coreBezel.position.set(0, 0.004 * S, 0.098 * S);
    coreBezel.rotation.y = Math.PI * 0.5;
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    // Layer 2: Upper & Lower Recurve Limbs (hardwood core + faceted crystal outer blades + metal pockets/nocks)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const nockCapGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rNock * 0.72, -0.024 * S], [L.rNock, -0.006 * S],
        [L.rNock * 0.65, 0.004 * S], [L.rNock * 0.96, 0.014 * S], [L.rNock * 0.55, 0.032 * S], [0, 0.036 * S]
    ], 12);
    const tipCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.16);
    tipCrystalGeo.scale(0.68, 1.65, 0.78);

    const nockTips = {};

    for (const sy of [1, -1]) {
        const limbTag = sy > 0 ? 'upper' : 'lower';

        // Sculpted limb pocket collar clamping limb to riser
        const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.18, 0.082 * S, 0.092 * S, 0.012 * S, 2, 2.5));
        const pocket = markNamedPart(makeMesh(`bow_limb_pocket_${limbTag}`, pocketGeo, matFrame));
        pocket.position.set(0, sy * (L.riserHalfH - 0.004 * S), 0.044 * S);
        animGroup.add(pocket);
        pocketGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bow_pocket_rivet_${limbTag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matCore);
            riv.position.set(sx * (L.riserThickX * 0.60), sy * (L.riserHalfH - 0.004 * S), 0.056 * S);
            animGroup.add(riv);
        }

        // Curved backing limb spine (warm wood backing for PBR contrast)
        const y0 = L.riserHalfH - 0.022 * S;
        const y1 = L.riserHalfH + 0.16 * L.limbSpan;
        const y2 = L.riserHalfH + 0.48 * L.limbSpan;
        const y3 = L.riserHalfH + 0.80 * L.limbSpan;
        const y4 = L.riserHalfH + 0.94 * L.limbSpan;
        const y5 = L.halfH;

        const limbPts = [
            [0, sy * y0, 0.042 * S],
            [0, sy * y1, 0.036 * S],
            [0, sy * y2, -0.044 * S],
            [0, sy * y3, -0.142 * S],
            [0, sy * y4, -0.126 * S],
            [0, sy * y5, L.nockZ]
        ];
        const limbRadii = [0.026 * S, 0.024 * S, 0.021 * S, 0.017 * S, 0.014 * S, 0.011 * S];
        const spineGeo = makeTaperedTube(limbPts, limbRadii, 18, 10, {
            profile: 'd_trim', aspect: 0.78, normalHint: [0, 0, 1]
        });
        const spineMesh = markNamedPart(makeMesh(`bow_limb_spine_${limbTag}`, spineGeo, matWood));
        animGroup.add(spineMesh);
        spineGeo.dispose();

        // Faceted outer crystal limb blade riding along the front (+Z) face of the spine
        const crystalPts2D = [
            [0.030 * S, y0 + 0.015 * S],
            [0.088 * S, y1 + 0.020 * S],
            [0.028 * S, y2 + 0.015 * S],
            [-0.072 * S, y3 + 0.010 * S],
            [-0.044 * S, y5 - 0.012 * S],
            [-0.102 * S, y5 - 0.018 * S],
            [-0.146 * S, y3],
            [-0.052 * S, y2 - 0.008 * S],
            [0.022 * S, y1 - 0.010 * S]
        ].map(([u, v]) => [u, sy * v]);
        if (sy < 0) crystalPts2D.reverse();

        const crystalLimbGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(crystalPts2D, L.limbThickX * 0.92, 0.009 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        })), 0.16);
        const crystalLimb = markNamedPart(makeMesh(`bow_crystal_limb_${limbTag}`, crystalLimbGeo, matCrystal));
        animGroup.add(crystalLimb);
        crystalLimbGeo.dispose();

        // Mid-limb metal binding collar
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.limbThickX * 1.16, 0.036 * S, 0.082 * S, 0.008 * S, 2, 2.4));
        const band = makeMesh(`bow_limb_band_${limbTag}`, bandGeo, matFrame);
        band.position.set(0, sy * y2, -0.016 * S);
        band.rotation.x = sy * 0.36;
        animGroup.add(band);
        bandGeo.dispose();

        // Ornate metal nock cap + faceted crystal tip finial
        const nockCap = markNamedPart(makeMesh(`bow_nock_cap_${limbTag}`, nockCapGeo, matFrame));
        nockCap.position.set(0, sy * (y5 - 0.006 * S), L.nockZ);
        nockCap.rotation.x = sy > 0 ? 0.42 : Math.PI - 0.42;
        animGroup.add(nockCap);

        const tipGem = makeMesh(`bow_tip_crystal_${limbTag}`, tipCrystalGeo, matCrystal);
        tipGem.position.set(0, sy * (y5 + 0.024 * S), L.nockZ + 0.014 * S);
        tipGem.rotation.x = sy > 0 ? 0.42 : -0.42;
        animGroup.add(tipGem);

        nockTips[limbTag] = [0, sy * (y5 - 0.012 * S), L.nockZ - 0.006 * S];
    }
    rivetGeo.dispose();
    nockCapGeo.dispose();
    tipCrystalGeo.dispose();

    // Structural Knob: Crystal Crest / Wing Guard silhouette variation
    if (crystalCrestStyle === 'twin_wings') {
        for (const sy of [1, -1]) {
            const wTag = sy > 0 ? 'upper' : 'lower';
            const wingPts = [
                [0.068 * S, 0.055 * S],
                [0.168 * S, 0.145 * S],
                [0.145 * S, 0.255 * S],
                [0.088 * S, 0.295 * S],
                [0.052 * S, 0.215 * S],
                [0.060 * S, 0.115 * S]
            ].map(([u, v]) => [u, sy * v]);
            if (sy < 0) wingPts.reverse();

            const wingGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(wingPts, 0.026 * S, 0.007 * S, {
                axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
            })), 0.16);
            animGroup.add(markNamedPart(makeMesh(`bow_crystal_wing_${wTag}`, wingGeo, matCrystal)));
            wingGeo.dispose();

            makeStrutBetween(
                `bow_wing_filigree_${wTag}`,
                [0, sy * 0.11 * S, 0.086 * S],
                [0, sy * 0.22 * S, 0.125 * S],
                [0.009 * S, 0.007 * S],
                matFrame,
                { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
            );
        }
    } else if (crystalCrestStyle === 'spire_crest') {
        for (const sy of [1, -1]) {
            const sTag = sy > 0 ? 'upper' : 'lower';
            const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), 0.16);
            spireGeo.scale(0.62, 2.15, 0.76);
            const spire = markNamedPart(makeMesh(`bow_crystal_spire_${sTag}`, spireGeo, matCrystal));
            spire.position.set(0, sy * (L.riserHalfH + 0.055 * S), 0.108 * S);
            spire.rotation.x = sy * 0.54;
            animGroup.add(spire);
            spireGeo.dispose();

            const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.048 * S, 0.007 * S, 2, 2.4));
            const clasp = makeMesh(`bow_spire_clasp_${sTag}`, claspGeo, matFrame);
            clasp.position.set(0, sy * (L.riserHalfH + 0.012 * S), 0.086 * S);
            clasp.rotation.x = sy * 0.42;
            animGroup.add(clasp);
            claspGeo.dispose();
        }
    }

    // Arcane Bowstring + Nock Serving Wrap
    const stringPts = [
        nockTips.upper,
        [0, 0.02 * S, L.braceZ],
        nockTips.lower
    ];
    const stringGeo = makeTaperedTube(stringPts, [L.rString, L.rString * 1.15, L.rString], 12, 6, {
        profile: 'round'
    });
    const stringMesh = markNamedPart(makeMesh('bow_string', stringGeo, matString, false));
    animGroup.add(stringMesh);
    stringGeo.dispose();

    const servingGeo = makeLatheProfile([
        [0, -0.042 * S], [0.0085 * S, -0.040 * S], [0.0095 * S, 0], [0.0085 * S, 0.040 * S], [0, 0.042 * S]
    ], 10);
    const servingMesh = markNamedPart(makeMesh('bow_nock_serving', servingGeo, matFrame));
    servingMesh.position.set(0, 0.02 * S, L.braceZ);
    animGroup.add(servingMesh);
    servingGeo.dispose();

    // Structural Knob: Optional Skinned Ribbon Charm Tassel hanging from lower riser lug
    if (hasCharmTassel) {
        const lugPos = [0, -L.riserHalfH - 0.022 * S, 0.068 * S];
        const ringGeo = new THREE.TorusGeometry(0.017 * S, 0.0048 * S, 6, 12);
        const lugRing = makeMesh('bow_charm_ring', ringGeo, matFrame);
        lugRing.position.set(lugPos[0], lugPos[1], lugPos[2]);
        animGroup.add(lugRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [lugPos[0], lugPos[1] - 0.008 * S, lugPos[2]], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_charm_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.068 * S, 0.010 * S],
            [0.012 * S, -0.142 * S, 0.018 * S]
        ], [0.013 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.02 * S, L.braceZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowRestY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bow_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
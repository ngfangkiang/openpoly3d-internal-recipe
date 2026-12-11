// Asset: dragonbone_longbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted chunky dragonbone recurve longbow with wrapped riser, dorsal vertebrae spines, dragonheart core & skinned charm tassel.

export const meta = {
    id: 'dragonbone_longbow',
    name: 'Dragonbone Longbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.82, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'longbow', 'dragonbone', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.48, min: 1.28, max: 1.68, step: 0.08 },
        limbCurve: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.04 },
        hasBoneSpines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Elder Wyrmbone', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.48, limbCurve: 0.28, hasBoneSpines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Drake Shortbow', values: { rarity: 'rare', accentColor: '', bowHeight: 1.28, limbCurve: 0.22, hasBoneSpines: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Greatwyrm Warbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.68, limbCurve: 0.36, hasBoneSpines: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Frostwyrm Nightbow', values: { rarity: 'epic', accentColor: '#00E5FF', bowHeight: 1.52, limbCurve: 0.30, hasBoneSpines: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Recurve', values: { rarity: 'epic', accentColor: '#FF9E2C', bowHeight: 1.40, limbCurve: 0.34, hasBoneSpines: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dragonbone_quiver', 'dragonbone_broadhead_arrow', 'wyrm_hunter_ranger', 'drake_scale_buckler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 1.28, 1.68, 1.48);
    const limbCurve = clamp(options.limbCurve, 0.22, 0.36, 0.28);
    const hasBoneSpines = options.hasBoneSpines !== undefined ? Boolean(options.hasBoneSpines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, limbCurve, hasBoneSpines, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { bone: '#D6C3A5', boneDark: '#9A8569', scaleCore: '#323842', metal: '#B5844A', leather: '#5A3A22', string: '#CBB99B', tassel: '#3B8C5A', glow: '#38D98A' },
        epic: { bone: '#DCE6EE', boneDark: '#99ABB8', scaleCore: '#262D3B', metal: '#A8B8C8', leather: '#35304A', string: '#C8D4E0', tassel: '#2F6FD6', glow: '#00E5FF' },
        legendary: { bone: '#E6D9C2', boneDark: '#A89476', scaleCore: '#2B2E36', metal: '#D4A24C', leather: '#5E2A24', string: '#D9CBB5', tassel: '#C93B4B', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfH = bowHeight * 0.5 * S;
    const L = strictLayout({
        S,
        halfH,
        braceDepth: limbCurve * S,
        gripLen: 0.22 * S,
        rGrip: 0.023 * S,
        riserHalfH: 0.17 * S,
        riserThickX: 0.056 * S,
        rLimbBase: 0.029 * S,
        rLimbMid: 0.022 * S,
        rLimbTip: 0.013 * S,
        rString: 0.0038 * S,
        rRivet: 0.0085 * S,
        nockY: halfH * 0.98,
        stringZ: -limbCurve * 0.95 * S,
        arrowRestY: 0.132 * S,
        muzzleZ: 0.105 * S,
        hasBoneSpines
    });

    const matBone = makeMat('mat_bow_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.58, metalness: 0.04, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
    });
    const matBoneDark = makeMat('mat_bow_bone_dark', 'secondary_trim', {
        color: pal.boneDark, roughness: 0.66, metalness: 0.04, microKind: 'horn_bone'
    });
    const matCore = makeMat('mat_bow_scale_core', 'secondary_trim', {
        color: pal.scaleCore, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.52, microKind: 'scales'
    });
    const matMetal = makeMat('mat_bow_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_bow_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matString = makeMat('mat_bow_string', 'cloth_accent', {
        color: pal.string, roughness: 0.72, metalness: 0.02
    });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_bone) matByName.mat_bow_bone.color.set(p.bone);
        if (matByName.mat_bow_bone_dark) matByName.mat_bow_bone_dark.color.set(p.boneDark);
        if (matByName.mat_bow_scale_core) matByName.mat_bow_scale_core.color.set(p.scaleCore);
        if (matByName.mat_bow_metal) matByName.mat_bow_metal.color.set(p.metal);
        if (matByName.mat_bow_leather) matByName.mat_bow_leather.color.set(p.leather);
        if (matByName.mat_bow_string) matByName.mat_bow_string.color.set(p.string);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.36);
            setNightEmissive(matByName.mat_bow_gem, g, 1.50);
        }
    });

    // 1. Ergonomic wrapped central grip (strictly centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matMetal, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'bow_riser_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted Dragon-Crest Riser Spine & Forward Hand Guard (+Z)
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, -L.riserHalfH],
        [0.044 * S, -L.riserHalfH * 0.88],
        [0.068 * S, -0.055 * S],
        [0.082 * S, 0.015 * S],
        [0.064 * S, 0.085 * S],
        [0.048 * S, L.riserHalfH * 0.92],
        [-0.016 * S, L.riserHalfH],
        [-0.036 * S, L.riserHalfH * 0.72],
        [0.012 * S, 0.075 * S],
        [0.016 * S, -0.075 * S],
        [-0.034 * S, -L.riserHalfH * 0.72]
    ], L.riserThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const riserMesh = markNamedPart(makeMesh('bow_riser_spine', riserGeo, matCore));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.18, 0.135 * S, 0.068 * S, 0.012 * S, 2, 2.45));
    const crestPlate = markNamedPart(makeMesh('bow_crest_plate', crestPlateGeo, matBone));
    crestPlate.position.set(0, 0.010 * S, 0.046 * S);
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    // Heraldic dragonbone sigil decals on both sides of riser crest plate
    const crestMat = makeCanvasDecal('mat_bow_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.scaleCore;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.bone;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.44);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.44);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.65, h * 0.48);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.lineTo(w * 0.35, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('bow_crest_decal_l', crestPlate, crestMat, [0.048 * S, 0.088 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('bow_crest_decal_r', crestPlate, crestMat, [0.048 * S, 0.088 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Arrow rest shelf & brass sight pin (keeps +Z flight corridor above arrowRestY clear)
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, 0.056 * S, 0.005 * S, 2, 2.4));
    const arrowShelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matMetal));
    arrowShelf.position.set(0.026 * S, L.arrowRestY - 0.012 * S, 0.036 * S);
    animGroup.add(arrowShelf);
    shelfGeo.dispose();

    const sightPinGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.008 * S, 0.018 * S], [0.004 * S, 0.022 * S], [0.010 * S, 0.034 * S], [0, 0.040 * S]
    ], 10);
    const sightPin = makeMesh('bow_sight_pin', sightPinGeo, matMetal);
    sightPin.position.set(0.032 * S, L.arrowRestY - 0.004 * S, 0.054 * S);
    animGroup.add(sightPin);
    sightPinGeo.dispose();

    // 3. Energy Core Pivot (Dragonheart Gem nestled in forward riser bezel)
    const bezelGeo = makeLatheProfile([
        [0, -0.014 * S], [0.028 * S, -0.014 * S], [0.036 * S, 0.004 * S],
        [0.028 * S, 0.018 * S], [0.018 * S, 0.018 * S], [0, 0.008 * S]
    ], 12);
    const coreBezel = makeMesh('bow_core_bezel', bezelGeo, matMetal);
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(0, 0.010 * S, 0.078 * S);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.010 * S, 0.088 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('bow_dragonheart_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 4. Upper (+Y) & Lower (-Y) Sculpted Dragonbone Limbs, Siyahs, Bindings & Dorsal Spines
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const collarGeo = makeLatheProfile([
        [0, -0.026 * S], [0.036 * S, -0.026 * S], [0.042 * S, -0.014 * S],
        [0.042 * S, 0.014 * S], [0.036 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const midBandGeo = makeLatheProfile([
        [0, -0.020 * S], [0.028 * S, -0.020 * S], [0.032 * S, 0], [0.028 * S, 0.020 * S], [0, 0.020 * S]
    ], 10);
    const nockCollarGeo = makeLatheProfile([
        [0, -0.018 * S], [0.021 * S, -0.018 * S], [0.025 * S, 0], [0.019 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);

    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'upper' : 'lower';

        // Primary dragonbone limb sweep
        const limbPts = [
            [0, sy * (L.riserHalfH - 0.035 * S), 0.016 * S],
            [0, sy * (L.halfH * 0.36), 0.026 * S],
            [0, sy * (L.halfH * 0.62), -L.braceDepth * 0.34],
            [0, sy * (L.halfH * 0.84), -L.braceDepth * 0.80],
            [0, sy * (L.halfH * 0.96), -L.braceDepth * 0.94]
        ];
        const limbRadii = [L.rLimbBase * 1.12, L.rLimbBase, L.rLimbMid * 1.08, L.rLimbMid * 0.84, L.rLimbTip * 1.08];
        const limbGeo = makeTaperedTube(limbPts, limbRadii, 16, 10, { profile: 'd_trim', aspect: 1.28, normalHint: [0, 0, 1] });
        animGroup.add(markNamedPart(makeMesh(`bow_limb_${tag}`, limbGeo, matBone)));
        limbGeo.dispose();

        // Dark scale belly lamination along inner (-Z) limb face
        const bellyPts = [
            [0, sy * (L.riserHalfH - 0.020 * S), -0.002 * S],
            [0, sy * (L.halfH * 0.36), 0.006 * S],
            [0, sy * (L.halfH * 0.62), -L.braceDepth * 0.34 - 0.016 * S],
            [0, sy * (L.halfH * 0.82), -L.braceDepth * 0.78 - 0.012 * S]
        ];
        const bellyGeo = makeTaperedTube(bellyPts, [0.018 * S, 0.016 * S, 0.013 * S, 0.009 * S], 12, 8, { profile: 'round' });
        animGroup.add(makeMesh(`bow_limb_belly_${tag}`, bellyGeo, matCore));
        bellyGeo.dispose();

        // Recurved dragon-claw siyah tip
        const siyahPts = [
            [0, sy * (L.halfH * 0.92), -L.braceDepth * 0.90],
            [0, sy * (L.halfH * 0.985), -L.braceDepth * 0.96],
            [0, sy * (L.halfH * 1.055), -L.braceDepth * 0.81]
        ];
        const siyahGeo = makeTaperedTube(siyahPts, [L.rLimbTip * 1.15, L.rLimbTip * 0.92, 0.005 * S], 10, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh(`bow_siyah_claw_${tag}`, siyahGeo, matBoneDark)));
        siyahGeo.dispose();

        // Riser-to-limb socket brass collar + rivets
        const socketCollar = makeMesh(`bow_socket_collar_${tag}`, collarGeo, matMetal);
        socketCollar.position.set(0, sy * (L.riserHalfH + 0.004 * S), 0.018 * S);
        socketCollar.rotation.x = sy * -0.06;
        animGroup.add(socketCollar);

        // Mid-limb binding band + side rivets
        const midBand = makeMesh(`bow_mid_band_${tag}`, midBandGeo, matMetal);
        midBand.position.set(0, sy * (L.halfH * 0.62), -L.braceDepth * 0.34);
        midBand.rotation.x = sy * 0.56;
        animGroup.add(midBand);

        // Brass nock collar at string anchor
        const nockCollar = makeMesh(`bow_nock_collar_${tag}`, nockCollarGeo, matMetal);
        nockCollar.position.set(0, sy * L.nockY, L.stringZ);
        nockCollar.rotation.x = sy * 0.25;
        animGroup.add(nockCollar);

        // Accent rune gem embedded on riser shoulder
        const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
        const runeGem = makeMesh(`bow_shoulder_rune_${tag}`, runeGeo, matGem, false);
        runeGem.position.set(0, sy * (L.riserHalfH + 0.006 * S), 0.056 * S);
        animGroup.add(runeGem);
        runeGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bow_collar_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBone);
            riv.position.set(sx * 0.039 * S, sy * (L.riserHalfH + 0.004 * S), 0.018 * S);
            animGroup.add(riv);
        }

        // Optional structure knob: Dorsal dragonbone vertebrae spines & horned limb guards
        if (L.hasBoneSpines) {
            const guardPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [-0.018 * S, -0.048 * S],
                [0.036 * S, -0.022 * S],
                [0.054 * S, 0.038 * S],
                [0.016 * S, 0.068 * S],
                [-0.016 * S, 0.036 * S]
            ], 0.046 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
            const guardPlate = markNamedPart(makeMesh(`bow_bone_guard_${tag}`, guardPlateGeo, matBoneDark));
            guardPlate.position.set(0, sy * (L.halfH * 0.34), 0.040 * S);
            if (sy < 0) guardPlate.rotation.x = Math.PI;
            animGroup.add(guardPlate);
            guardPlateGeo.dispose();

            const spineStations = [
                { y: L.halfH * 0.48, z: -L.braceDepth * 0.10 + 0.016 * S, sc: 1.05, tilt: 0.36 },
                { y: L.halfH * 0.68, z: -L.braceDepth * 0.46 + 0.012 * S, sc: 0.88, tilt: 0.58 },
                { y: L.halfH * 0.83, z: -L.braceDepth * 0.76 + 0.008 * S, sc: 0.70, tilt: 0.42 }
            ];
            for (const [idx, st] of spineStations.entries()) {
                const spGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                    [-0.016 * S * st.sc, -0.032 * S * st.sc],
                    [0.046 * S * st.sc, -0.006 * S * st.sc],
                    [0.032 * S * st.sc, 0.034 * S * st.sc],
                    [-0.014 * S * st.sc, 0.024 * S * st.sc]
                ], 0.028 * S * st.sc, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
                const spMesh = makeMesh(`bow_dorsal_spine_${tag}_${idx + 1}`, spGeo, matBoneDark);
                spMesh.position.set(0, sy * st.y, st.z);
                spMesh.rotation.x = sy > 0 ? st.tilt : Math.PI - st.tilt;
                animGroup.add(spMesh);
                spGeo.dispose();
            }
        }
    }
    rivetGeo.dispose();
    collarGeo.dispose();
    midBandGeo.dispose();
    nockCollarGeo.dispose();

    // 5. Braided Sinew Bowstring & Center Nock Serving Wrap
    const strUpperGeo = makeTaperedTube([
        [0, L.nockY, L.stringZ],
        [0, L.arrowRestY, L.stringZ]
    ], L.rString, 6, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('bow_string_upper', strUpperGeo, matString)));
    strUpperGeo.dispose();

    const strLowerGeo = makeTaperedTube([
        [0, L.arrowRestY, L.stringZ],
        [0, -L.nockY, L.stringZ]
    ], L.rString, 6, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('bow_string_lower', strLowerGeo, matString)));
    strLowerGeo.dispose();

    const servingGeo = makeLatheProfile([
        [0, -0.052 * S], [L.rString * 2.3, -0.052 * S], [L.rString * 2.5, 0], [L.rString * 2.3, 0.052 * S], [0, 0.052 * S]
    ], 8);
    const servingMesh = makeMesh('bow_string_serving', servingGeo, matLeather);
    servingMesh.position.set(0, L.arrowRestY, L.stringZ);
    animGroup.add(servingMesh);
    servingGeo.dispose();

    // 6. Lower Riser Charm Ring & Skinned Hunter Tassel (<= 0.14 m)
    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const charmRing = makeMesh('bow_charm_ring', ringGeo, matMetal);
    charmRing.position.set(0, -L.riserHalfH - 0.012 * S, 0.044 * S);
    animGroup.add(charmRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserHalfH - 0.022 * S, 0.044 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('bow_hunter_tassel', [
        [0, 0, 0], [0.006 * S, -0.065 * S, 0.010 * S], [0.010 * S, -0.135 * S, 0.016 * S]
    ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 7. Standard Blind-Plug Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.arrowRestY, L.stringZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowRestY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
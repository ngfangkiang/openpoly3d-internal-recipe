// Asset: giant_soup_spoon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed vinyl-chibi hero Giant Soup Spoon with deep concave ladle bowl, optional simmering soup & garnish, collar hearth gem, and skinned pommel tassel.

export const meta = {
    id: 'giant_soup_spoon',
    name: 'Giant Soup Spoon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'spoon', 'soup_spoon', 'ladle', 'kitchen', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'heirloom_silver', options: ['artisan_wood', 'heirloom_silver', 'royal_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 1.04, min: 0.80, max: 1.28, step: 0.08 },
        bowlScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.06 },
        hasSoupFill: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Feast Ladle', values: { finish: 'heirloom_silver', accentColor: '', handleLength: 1.04, bowlScale: 1.0, hasSoupFill: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tavern Soup Spoon', values: { finish: 'artisan_wood', accentColor: '', handleLength: 0.80, bowlScale: 0.82, hasSoupFill: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Banquet Spoon', values: { finish: 'royal_brass', accentColor: '', handleLength: 1.28, bowlScale: 1.22, hasSoupFill: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Simmering Ember Spoon', values: { finish: 'royal_brass', accentColor: '#FF9E2C', handleLength: 1.12, bowlScale: 1.06, hasSoupFill: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty Brawler Ladle', values: { finish: 'artisan_wood', accentColor: '#00E5FF', handleLength: 0.96, bowlScale: 1.18, hasSoupFill: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'iron_cooking_cauldron', 'tavern_wooden_tankard', 'chef_vinyl_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['artisan_wood', 'heirloom_silver', 'royal_brass'], 'heirloom_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.80, 1.28, 1.04);
    const bowlScale = clamp(options.bowlScale, 0.82, 1.22, 1.0);
    const hasSoupFill = options.hasSoupFill !== undefined ? Boolean(options.hasSoupFill) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ finish, accentColor, handleLength, bowlScale, hasSoupFill, nightMode, scale: S });

    inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'royal_brass' ? 'legendary' : finish === 'heirloom_silver' ? 'epic' : 'rare'
    });

    const PALETTES = {
        artisan_wood: {
            body: '#9C6B3F', bodyRough: 0.70, bodyMetal: 0.04, bodyHdrMetal: 0.08,
            trim: '#D4A24C', core: '#3A414A', grip: '#5A3A22', tassel: '#C93B4B',
            soup: '#F2A93B', glow: '#FF9E2C'
        },
        heirloom_silver: {
            body: '#D4DCE4', bodyRough: 0.22, bodyMetal: 0.56, bodyHdrMetal: 0.92,
            trim: '#D4A24C', core: '#343B46', grip: '#5A3A22', tassel: '#2F6FD6',
            soup: '#F5B041', glow: '#FF9E2C'
        },
        royal_brass: {
            body: '#D4A24C', bodyRough: 0.24, bodyMetal: 0.56, bodyHdrMetal: 0.90,
            trim: '#DCE4EC', core: '#3D2E22', grip: '#4A2820', tassel: '#C93B4B',
            soup: '#FF9E2C', glow: '#FFD166'
        }
    };
    const pal = PALETTES[finish] || PALETTES.heirloom_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.28 * S;
    const shaftLen = handleLength * S;
    const collarY = gripLen * 0.5 + shaftLen * 0.72;
    const rBowlX = 0.175 * bowlScale * S;
    const rBowlY = rBowlX * 1.34;
    const bowlDepth = 0.135 * bowlScale * S;
    const bowlCenterY = collarY + 0.065 * S + rBowlY;
    const bowlZ = 0.055 * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.026 * S,
        shaftLen,
        offhandY: gripLen * 0.5 + shaftLen * 0.34,
        collarY,
        collarW: 0.155 * S,
        collarH: 0.095 * S,
        collarThickZ: 0.078 * S,
        rBowlX,
        rBowlY,
        bowlAspectY: 1.34,
        bowlDepth,
        bowlCenterY,
        bowlZ,
        bowlTopY: bowlCenterY + rBowlY,
        rMedallion: 0.044 * S,
        rRivet: 0.011 * S
    });

    const matBody = makeMat('mat_spoon_body', finish === 'artisan_wood' ? 'wood_natural' : 'metal_hardware', {
        color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal,
        microKind: finish === 'artisan_wood' ? 'wood' : 'metal'
    });
    const matTrim = makeMat('mat_spoon_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_spoon_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_spoon_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_spoon_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_spoon_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSoup = makeMat('mat_spoon_soup', 'primary_surface', {
        color: pal.soup, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.52 : 0.08,
        dayEmissive: pal.soup, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.52, nightUseAccent: true
    });
    const matCarrot = makeMat('mat_spoon_carrot', 'organic_skin', { color: '#E86F2C', roughness: 0.42, metalness: 0.02 });
    const matHerb = makeMat('mat_spoon_herb', 'cloth_accent', { color: '#4FA644', roughness: 0.52, metalness: 0.02 });
    const matDumpling = makeMat('mat_spoon_dumpling', 'organic_skin', { color: '#FFF2DC', roughness: 0.46, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.finish] || PALETTES.heirloom_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spoon_body) {
            matByName.mat_spoon_body.color.set(p.body);
            setBasePbr(matByName.mat_spoon_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
        }
        if (matByName.mat_spoon_trim) matByName.mat_spoon_trim.color.set(p.trim);
        if (matByName.mat_spoon_core) matByName.mat_spoon_core.color.set(p.core);
        if (matByName.mat_spoon_grip) matByName.mat_spoon_grip.color.set(p.grip);
        if (matByName.mat_spoon_tassel) matByName.mat_spoon_tassel.color.set(p.tassel);
        if (matByName.mat_spoon_gem) {
            matByName.mat_spoon_gem.color.set(g);
            setDayEmissive(matByName.mat_spoon_gem, g, 0.30);
            setNightEmissive(matByName.mat_spoon_gem, g, 1.45);
        }
        if (matByName.mat_spoon_soup) {
            matByName.mat_spoon_soup.color.set(p.soup);
            setDayEmissive(matByName.mat_spoon_soup, p.soup, 0.08);
            setNightEmissive(matByName.mat_spoon_soup, g, 0.52);
        }
    });

    // 1. Primary Ergonomic Grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'spoon_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Pommel finial cap + hanging ladle loop + skinned kitchen ribbon tassel
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.020 * S], [0.036 * S, 0.020 * S], [0.044 * S, 0.002 * S],
        [0.038 * S, -0.026 * S], [0.022 * S, -0.044 * S], [0, -0.048 * S]
    ], lodSeg(16, 10)));
    const pommelCap = markNamedPart(makeMesh('spoon_pommel_finial', pommelGeo, matBody));
    pommelCap.position.set(0, gripRes.pommelBottomY + 0.010 * S, 0);
    animGroup.add(pommelCap);
    pommelGeo.dispose();

    const hookRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0075 * S, 8, 16);
    const hookRing = markNamedPart(makeMesh('spoon_hanging_ring', hookRingGeo, matTrim));
    hookRing.position.set(0, gripRes.pommelBottomY - 0.048 * S, 0);
    animGroup.add(hookRing);
    hookRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.064 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('spoon_pommel_tassel', [
        [0, 0, 0], [0.008 * S, -0.062 * S, -0.010 * S], [0.014 * S, -0.125 * S, -0.016 * S]
    ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Sculpted Curved Shaft & Upper Two-Handed Offhand Grip
    const shaftY0 = gripRes.topY - 0.025 * S;
    const shaftY1 = L.collarY + 0.028 * S;
    const shaftMidY = (shaftY0 + shaftY1) * 0.5;
    const shaftGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, shaftY0, 0],
        [0, shaftY0 + (shaftY1 - shaftY0) * 0.30, -0.006 * S],
        [0, shaftMidY, -0.014 * S],
        [0, shaftY0 + (shaftY1 - shaftY0) * 0.78, 0.004 * S],
        [0, shaftY1, 0.026 * S]
    ], [0.028 * S, 0.026 * S, 0.029 * S, 0.034 * S, 0.042 * S], lodSeg(18, 12), lodSeg(12, 8), {
        profile: 'round', capEnds: true
    }), 0.10);
    const shaftMesh = markNamedPart(makeMesh('spoon_handle_shaft', shaftGeo, matBody));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(0.028 * S, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 5, samples: 44, thickness: 0.005 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offWrap = markNamedPart(makeMesh('spoon_offhand_wrap', offWrapGeo, matGrip));
    offWrap.position.set(0, 0, -0.008 * S);
    animGroup.add(offWrap);
    offWrapGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [0.036 * S, -0.018 * S], [0.040 * S, -0.006 * S],
        [0.040 * S, 0.006 * S], [0.036 * S, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(16, 10)));
    for (const [idx, dy] of [-0.105 * S, 0.105 * S].entries()) {
        const fer = makeMesh(`spoon_offhand_ferrule_${idx}`, ferruleGeo, matTrim);
        fer.position.set(0, L.offhandY + dy, -0.008 * S);
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    // Dorsal reinforcement spine along back (-Z) of shaft for back_34 visual depth
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, shaftY0 + 0.04 * S, -0.022 * S],
        [0, shaftMidY, -0.040 * S],
        [0, L.collarY - 0.01 * S, -0.024 * S]
    ], [0.010 * S, 0.014 * S, 0.018 * S], 12, 8, { profile: 'd_trim', normalHint: [0, 0, -1], capEnds: true }), 0.12);
    animGroup.add(makeMesh('spoon_dorsal_spine', spineGeo, matCore));
    spineGeo.dispose();

    // 3. Oversized Sculpted Culinary Collar / Guard & Hearth Gem Core
    const cW = L.collarW * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-cW * 0.72, -0.042 * S], [cW * 0.72, -0.042 * S],
        [cW, 0.006 * S], [cW * 0.86, 0.052 * S],
        [cW * 0.44, 0.038 * S], [0, 0.062 * S],
        [-cW * 0.44, 0.038 * S], [-cW * 0.86, 0.052 * S],
        [-cW, 0.006 * S]
    ], L.collarThickZ, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const collarMesh = markNamedPart(makeMesh('spoon_neck_collar', collarGeo, matTrim));
    collarMesh.position.set(0, L.collarY, 0.022 * S);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // Side wing lugs + domed rivets on collar
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.054 * S, 0.058 * S, 0.012 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`spoon_collar_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matCore);
        lug.position.set(sx * (cW * 0.92), L.collarY + 0.014 * S, 0.022 * S);
        animGroup.add(lug);
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`spoon_collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBody);
            riv.position.set(sx * (cW * 0.56), L.collarY + 0.006 * S, 0.022 * S + sz * (L.collarThickZ * 0.50));
            animGroup.add(riv);
        }
    }
    lugGeo.dispose();

    // Front bezel frame + core_pivot hearth crystal
    const bezelGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 16);
    const frontBezel = makeMesh('spoon_gem_bezel', bezelGeo, matCore);
    frontBezel.position.set(0, L.collarY + 0.008 * S, 0.022 * S + L.collarThickZ * 0.50);
    animGroup.add(frontBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY + 0.008 * S, 0.022 * S + L.collarThickZ * 0.56], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    corePivot.add(makeMesh('spoon_hearth_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Back collar hallmark medallion + 512px engraved circular culinary guild decal
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rMedallion * 1.05, -0.012 * S],
        [L.rMedallion, 0.006 * S], [L.rMedallion * 0.92, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(18, 12)));
    const medMesh = markNamedPart(makeMesh('spoon_hallmark_medallion', medGeo, matCore));
    medMesh.rotation.x = -Math.PI * 0.5;
    medMesh.position.set(0, L.collarY + 0.006 * S, 0.022 * S - L.collarThickZ * 0.50);
    animGroup.add(medMesh);
    medGeo.dispose();

    const guildDecalMat = makeCanvasDecal('mat_spoon_hallmark', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.42, w * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(w * 0.46, h * 0.54, w * 0.08, h * 0.24);
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FEAST', w * 0.5, h * 0.84, w * 0.62);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.35 });
    const decalDiam = L.rMedallion * 1.72;
    mountSurfaceDecal('spoon_hallmark_decal', medMesh, guildDecalMat, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Neck-to-Bowl Structural Gusset & Giant Watertight Concave Soup Spoon Bowl
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S, -0.020 * S], [0.048 * S, -0.020 * S],
        [0.072 * S, 0.085 * S], [0, 0.115 * S], [-0.072 * S, 0.085 * S]
    ], 0.056 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    const gussetMesh = markNamedPart(makeMesh('spoon_neck_gusset', gussetGeo, matCore));
    gussetMesh.position.set(0, L.collarY + 0.045 * S, L.bowlZ - 0.036 * S);
    animGroup.add(gussetMesh);
    gussetGeo.dispose();

    const rX = L.rBowlX;
    const bD = L.bowlDepth;
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -bD],
        [rX * 0.34, -bD * 0.94],
        [rX * 0.66, -bD * 0.78],
        [rX * 0.89, -bD * 0.46],
        [rX * 1.00, -bD * 0.10],
        [rX * 1.02, 0.0],
        [rX * 0.97, 0.015 * S],
        [rX * 0.90, 0.008 * S],
        [rX * 0.84, -bD * 0.24],
        [rX * 0.64, -bD * 0.58],
        [rX * 0.34, -bD * 0.77],
        [0, -bD * 0.83]
    ], lodSeg(28, 18), [1.0, 1.0, L.bowlAspectY]), 0.12);
    const bowlMesh = markNamedPart(makeMesh('spoon_giant_bowl', bowlGeo, matBody));
    bowlMesh.rotation.x = Math.PI * 0.5;
    bowlMesh.position.set(0, L.bowlCenterY, L.bowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    // Rolled outer brass rim trim + top pouring lip finial
    const rimPts = [];
    const rimSteps = lodSeg(24, 16);
    for (let i = 0; i < rimSteps; i++) {
        const a = (i / rimSteps) * Math.PI * 2;
        rimPts.push([
            Math.cos(a) * L.rBowlX * 1.015,
            L.bowlCenterY + Math.sin(a) * L.rBowlY * 1.015,
            L.bowlZ + 0.006 * S
        ]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, 0.012 * S, rimSteps, 8, {
        profile: 'round', closed: true
    }), 0.14);
    animGroup.add(markNamedPart(makeMesh('spoon_bowl_rim_trim', rimGeo, matTrim)));
    rimGeo.dispose();

    const tipLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.038 * S, 0.012 * S, 2, 2.5));
    const tipLip = makeMesh('spoon_bowl_tip_crest', tipLipGeo, matTrim);
    tipLip.position.set(0, L.bowlTopY + 0.004 * S, L.bowlZ + 0.004 * S);
    animGroup.add(tipLip);
    tipLipGeo.dispose();

    // Back-of-bowl dorsal keel + flanking reinforcement ribs (back_34 artisan detail)
    const keelGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, L.bowlCenterY - L.rBowlY * 0.92, L.bowlZ - bD * 0.42],
        [0, L.bowlCenterY - L.rBowlY * 0.42, L.bowlZ - bD * 0.93],
        [0, L.bowlCenterY + L.rBowlY * 0.18, L.bowlZ - bD * 0.97],
        [0, L.bowlCenterY + L.rBowlY * 0.64, L.bowlZ - bD * 0.72]
    ], [0.022 * S, 0.018 * S, 0.014 * S, 0.008 * S], 14, 8, {
        profile: 'd_trim', normalHint: [0, 0, -1], capEnds: true
    }), 0.12);
    animGroup.add(markNamedPart(makeMesh('spoon_bowl_dorsal_keel', keelGeo, matTrim)));
    keelGeo.dispose();

    for (const sx of [-1, 1]) {
        const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [sx * L.rBowlX * 0.20, L.bowlCenterY - L.rBowlY * 0.76, L.bowlZ - bD * 0.54],
            [sx * L.rBowlX * 0.54, L.bowlCenterY - L.rBowlY * 0.24, L.bowlZ - bD * 0.82],
            [sx * L.rBowlX * 0.46, L.bowlCenterY + L.rBowlY * 0.34, L.bowlZ - bD * 0.78]
        ], [0.014 * S, 0.011 * S, 0.007 * S], 12, 6, {
            profile: 'round', capEnds: true
        }), 0.10);
        animGroup.add(makeMesh(`spoon_bowl_back_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matCore));
        ribGeo.dispose();

        const gRiv = makeMesh(`spoon_gusset_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
        gRiv.position.set(sx * 0.036 * S, L.collarY + 0.095 * S, L.bowlZ - 0.064 * S);
        animGroup.add(gRiv);
    }
    rivetGeo.dispose();

    // 5. Optional Simmering Golden Soup Broth & Chunky Stylized Garnish (structure knob)
    if (hasSoupFill) {
        const soupRx = L.rBowlX * 0.80;
        const soupGeo = makeLatheProfile([
            [0, -0.024 * S], [soupRx * 0.92, -0.024 * S],
            [soupRx, -0.008 * S], [soupRx * 0.96, 0.006 * S], [0, 0.008 * S]
        ], lodSeg(22, 14), [1.0, 1.0, L.bowlAspectY * 0.98]);
        const soupMesh = markNamedPart(makeMesh('spoon_soup_broth', soupGeo, matSoup));
        soupMesh.rotation.x = Math.PI * 0.5;
        soupMesh.position.set(0, L.bowlCenterY - 0.008 * S, L.bowlZ - bD * 0.28);
        animGroup.add(soupMesh);
        soupGeo.dispose();

        const soupSurfaceZ = L.bowlZ - bD * 0.28 + 0.004 * S;

        // Chunky carrot slices
        const carrotGeo = makeLatheProfile([
            [0, -0.014 * S], [0.032 * bowlScale * S, -0.014 * S],
            [0.035 * bowlScale * S, 0], [0.031 * bowlScale * S, 0.014 * S], [0, 0.015 * S]
        ], 12);
        const carrotCoords = [
            [-0.056 * bowlScale * S, L.bowlCenterY + 0.058 * bowlScale * S, 0.14],
            [0.062 * bowlScale * S, L.bowlCenterY - 0.068 * bowlScale * S, -0.18]
        ];
        for (const [idx, [cx, cy, tilt]] of carrotCoords.entries()) {
            const carrot = makeMesh(`spoon_garnish_carrot_${idx}`, carrotGeo, matCarrot);
            carrot.rotation.set(Math.PI * 0.5 + tilt, (rand() - 0.5) * 0.24, (rand() - 0.5) * 0.35);
            carrot.position.set(cx, cy, soupSurfaceZ);
            animGroup.add(carrot);
        }
        carrotGeo.dispose();

        // Savory dumpling
        const dumpGeo = makeSmoothBlob(0.042 * bowlScale * S, {
            wSeg: 12, hSeg: 10, amp: 0.10, freq: 2.2, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.72, seed: 11
        });
        const dumpling = makeMesh('spoon_garnish_dumpling', dumpGeo, matDumpling);
        dumpling.position.set(0.032 * bowlScale * S, L.bowlCenterY + 0.024 * bowlScale * S, soupSurfaceZ + 0.008 * S);
        dumpling.rotation.z = (rand() - 0.5) * 0.4;
        animGroup.add(dumpling);
        dumpGeo.dispose();

        // Fresh herb leaves
        const herbGeo = makeBeveledExtrude([
            [0, -0.034 * bowlScale * S], [0.022 * bowlScale * S, -0.008 * bowlScale * S],
            [0.016 * bowlScale * S, 0.026 * bowlScale * S], [0, 0.042 * bowlScale * S],
            [-0.016 * bowlScale * S, 0.026 * bowlScale * S], [-0.022 * bowlScale * S, -0.008 * bowlScale * S]
        ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
        const herbCoords = [
            [-0.044 * bowlScale * S, L.bowlCenterY - 0.052 * bowlScale * S, 0.48],
            [0.008 * bowlScale * S, L.bowlCenterY + 0.108 * bowlScale * S, -0.62]
        ];
        for (const [idx, [hx, hy, rotZ]] of herbCoords.entries()) {
            const herb = makeMesh(`spoon_garnish_herb_${idx}`, herbGeo, matHerb);
            herb.position.set(hx, hy, soupSurfaceZ + 0.005 * S);
            herb.rotation.set(0.10, -0.08, rotZ);
            animGroup.add(herb);
        }
        herbGeo.dispose();

        // Glossy simmering broth bubbles
        const bubbleGeo = makeSmoothBlob(0.018 * bowlScale * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleZ: 0.75, seed: 29 });
        const bubbleCoords = [
            [-0.018 * bowlScale * S, L.bowlCenterY + 0.004 * bowlScale * S, 1.0],
            [-0.068 * bowlScale * S, L.bowlCenterY + 0.008 * bowlScale * S, 0.72]
        ];
        for (const [idx, [bx, by, bScale]] of bubbleCoords.entries()) {
            const bub = makeMesh(`spoon_broth_bubble_${idx}`, bubbleGeo, matSoup);
            bub.position.set(bx, by, soupSurfaceZ + 0.004 * S);
            bub.scale.setScalar(bScale);
            animGroup.add(bub);
        }
        bubbleGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, -0.008 * S], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bowlTopY + 0.015 * S, L.bowlZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_spoon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
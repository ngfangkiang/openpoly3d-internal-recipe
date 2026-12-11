// Asset: oversized_metal_spoon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi oversized metal spoon melee weapon with concave lofted bowl, riveted bolster, hallmark decal, and skinned tassel.

export const meta = {
    id: 'oversized_metal_spoon',
    name: 'Oversized Metal Spoon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'spoon', 'utensil', 'kitchen', 'comedy', 'blunt', 'metal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'polished_steel', options: ['polished_steel', 'forged_copper', 'royal_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.64, min: 0.48, max: 0.84, step: 0.06 },
        bowlWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.03 },
        ornamentStyle: { type: 'select', group: 'structure', default: 'royal_tassel', options: ['minimal', 'bolster_guard', 'royal_tassel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Kitchen Greatspoon', values: { finish: 'polished_steel', accentColor: '', shaftLength: 0.64, bowlWidth: 0.36, ornamentStyle: 'royal_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Brawler Ladle', values: { finish: 'forged_copper', accentColor: '', shaftLength: 0.48, bowlWidth: 0.28, ornamentStyle: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Colossal Feast Spoon', values: { finish: 'royal_gold', accentColor: '', shaftLength: 0.84, bowlWidth: 0.46, ornamentStyle: 'royal_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Spoon', values: { finish: 'forged_copper', accentColor: '#FF9E2C', shaftLength: 0.66, bowlWidth: 0.38, ornamentStyle: 'bolster_guard', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Scoop Skimmer', values: { finish: 'polished_steel', accentColor: '#00E5FF', shaftLength: 0.56, bowlWidth: 0.44, ornamentStyle: 'bolster_guard', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cast_iron_skillet_shield', 'giant_steel_fork', 'artisan_chef_cleaver', 'copper_soup_cauldron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLoftSurface,
        makeTaperedTube, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['polished_steel', 'forged_copper', 'royal_gold'], 'polished_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.48, 0.84, 0.64);
    const bowlWidth = clamp(options.bowlWidth, 0.28, 0.46, 0.36);
    const ornamentStyle = pick(options.ornamentStyle, ['minimal', 'bolster_guard', 'royal_tassel'], 'royal_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, bowlWidth, ornamentStyle, nightMode, scale: S });

    const rarityMap = { polished_steel: 'rare', forged_copper: 'epic', royal_gold: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'rare' });

    const PALETTES = {
        polished_steel: { bowl: '#D6E0EA', trim: '#D4A24C', core: '#3A414A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' },
        forged_copper: { bowl: '#D4845A', trim: '#E0B46C', core: '#3E2E2B', grip: '#4A2E1E', tassel: '#2F6FD6', glow: '#FF6B2B' },
        royal_gold: { bowl: '#E4BA58', trim: '#FFF0C8', core: '#463826', grip: '#6E2B38', tassel: '#8B2635', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.polished_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasGuard = ornamentStyle === 'bolster_guard' || ornamentStyle === 'royal_tassel';
    const hasTassel = ornamentStyle === 'royal_tassel';

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.026 * S,
        shaftLen: shaftLength * S,
        bowlW: bowlWidth * S,
        bowlLen: bowlWidth * 1.48 * S,
        bowlDepth: bowlWidth * 0.28 * S,
        bowlWall: 0.020 * S,
        bolsterW: 0.115 * S,
        bolsterD: 0.068 * S,
        finialLen: 0.16 * S,
        finialW: 0.088 * S,
        rRivet: 0.011 * S
    });

    const matBowl = makeMat('mat_spoon_bowl', 'metal_hardware', {
        color: pal.bowl, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_spoon_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_spoon_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_spoon_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_spoon_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_spoon_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.polished_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spoon_bowl) matByName.mat_spoon_bowl.color.set(p.bowl);
        if (matByName.mat_spoon_trim) matByName.mat_spoon_trim.color.set(p.trim);
        if (matByName.mat_spoon_core) matByName.mat_spoon_core.color.set(p.core);
        if (matByName.mat_spoon_grip) matByName.mat_spoon_grip.color.set(p.grip);
        if (matByName.mat_spoon_tassel) matByName.mat_spoon_tassel.color.set(p.tassel);
        if (matByName.mat_spoon_gem) {
            matByName.mat_spoon_gem.color.set(g);
            setDayEmissive(matByName.mat_spoon_gem, g, 0.30);
            setNightEmissive(matByName.mat_spoon_gem, g, 1.45);
        }
    });

    // 1. Ergonomic wrapped grip locked at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'spoon_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Classic flared fiddleback spoon-tail finial below pommel
    const finialTopY = gripRes.pommelBottomY + 0.014 * S;
    const fw = L.finialW * 0.5;
    const fl = L.finialLen;
    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-fw * 0.42, 0],
        [-fw * 0.72, -fl * 0.36],
        [-fw, -fl * 0.72],
        [-fw * 0.56, -fl],
        [0, -fl * 1.06],
        [fw * 0.56, -fl],
        [fw, -fl * 0.72],
        [fw * 0.72, -fl * 0.36],
        [fw * 0.42, 0]
    ], 0.030 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const finialMesh = markNamedPart(makeMesh('spoon_handle_finial', finialGeo, matBowl));
    finialMesh.position.set(0, finialTopY, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const finialInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.finialW * 0.56, fl * 0.48, 0.040 * S, 0.010 * S, 2, 2.4));
    const finialInlay = makeMesh('spoon_finial_inlay', finialInlayGeo, matCore);
    finialInlay.position.set(0, finialTopY - fl * 0.62, 0);
    animGroup.add(finialInlay);
    finialInlayGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const fRiv = makeMesh(`spoon_finial_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
        fRiv.position.set(0, finialTopY - fl * 0.62, sz * 0.022 * S);
        animGroup.add(fRiv);
    }

    // 3. Forged bolster collar & optional ornate bolster guard wings
    const bolsterY = gripRes.topY + 0.022 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [0.036 * S, -0.028 * S], [0.048 * S, -0.014 * S],
        [0.052 * S, 0.008 * S], [0.044 * S, 0.032 * S], [0.032 * S, 0.046 * S], [0, 0.046 * S]
    ], 18, [1.18, 1.0, 0.88]), 0.14);
    const collarMesh = markNamedPart(makeMesh('spoon_bolster_collar', collarGeo, matTrim));
    collarMesh.position.set(0, bolsterY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const ringLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterW * 0.96, 0.024 * S, L.bolsterD * 0.94, 0.008 * S, 2, 2.5));
    const ringLow = makeMesh('spoon_bolster_ring_low', ringLowGeo, matCore);
    ringLow.position.set(0, bolsterY - 0.016 * S, 0);
    animGroup.add(ringLow);
    ringLowGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.058 * S, L.bolsterD * 1.18, 0.012 * S, 2, 2.5));
    const bezelMesh = makeMesh('spoon_bolster_bezel', bezelGeo, matCore);
    bezelMesh.position.set(0, bolsterY + 0.008 * S, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bolsterY + 0.008 * S, L.bolsterD * 0.56], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('spoon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (hasGuard) {
        const gw = L.bolsterW * 1.42;
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-gw, 0.020 * S], [-gw * 0.70, -0.024 * S], [0, -0.032 * S],
            [gw * 0.70, -0.024 * S], [gw, 0.020 * S], [gw * 0.88, 0.048 * S],
            [gw * 0.36, 0.028 * S], [0, 0.042 * S], [-gw * 0.36, 0.028 * S], [-gw * 0.88, 0.048 * S]
        ], 0.044 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
        const guardMesh = markNamedPart(makeMesh('spoon_bolster_guard', guardGeo, matTrim));
        guardMesh.position.set(0, bolsterY + 0.006 * S, 0);
        animGroup.add(guardMesh);
        guardGeo.dispose();

        const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.056 * S, 0.012 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            const cap = makeMesh(`spoon_guard_cap_${sx > 0 ? 'l' : 'r'}`, tipCapGeo, matCore);
            cap.position.set(sx * (gw - 0.010 * S), bolsterY + 0.024 * S, 0);
            animGroup.add(cap);
            for (const sz of [-1, 1]) {
                const gRiv = makeMesh(`spoon_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBowl);
                gRiv.position.set(sx * gw * 0.56, bolsterY + 0.006 * S, sz * 0.026 * S);
                animGroup.add(gRiv);
            }
        }
        tipCapGeo.dispose();
    }

    // 4. Forged S-curved tapered shaft + reinforcing bands + rear spine rib
    const shaftStartY = bolsterY + 0.032 * S;
    const shaftEndY = shaftStartY + L.shaftLen;
    const shankPath = [
        [0, shaftStartY, 0],
        [0, shaftStartY + L.shaftLen * 0.34, -0.010 * S],
        [0, shaftStartY + L.shaftLen * 0.72, -0.016 * S],
        [0, shaftEndY + 0.024 * S, 0.006 * S]
    ];
    const shankStations = [
        { t: 0.0, profile: 'rect', scaleX: 0.034 * S, scaleY: 0.024 * S },
        { t: 0.35, profile: 'rect', scaleX: 0.027 * S, scaleY: 0.019 * S },
        { t: 0.72, profile: 'rect', scaleX: 0.024 * S, scaleY: 0.018 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.046 * S, scaleY: 0.024 * S }
    ];
    const shankGeo = bakeConvexEdgeHighlight(makeLoftSurface(shankPath, shankStations, {
        tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }), 0.14);
    const shankMesh = markNamedPart(makeMesh('spoon_shank', shankGeo, matBowl));
    animGroup.add(shankMesh);
    shankGeo.dispose();

    const bandGeoLow = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.052 * S, 0.010 * S, 2, 2.5));
    const bandLow = makeMesh('spoon_neck_band_low', bandGeoLow, matTrim);
    bandLow.position.set(0, shaftStartY + L.shaftLen * 0.34, -0.010 * S);
    animGroup.add(bandLow);
    bandGeoLow.dispose();

    const bandGeoHigh = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.034 * S, 0.048 * S, 0.010 * S, 2, 2.5));
    const bandHigh = makeMesh('spoon_neck_band_high', bandGeoHigh, matCore);
    bandHigh.position.set(0, shaftStartY + L.shaftLen * 0.72, -0.016 * S);
    animGroup.add(bandHigh);
    bandGeoHigh.dispose();

    for (const sx of [-1, 1]) {
        const bRiv = makeMesh(`spoon_band_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
        bRiv.position.set(sx * 0.034 * S, shaftStartY + L.shaftLen * 0.72, -0.016 * S);
        animGroup.add(bRiv);
    }

    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, shaftStartY + 0.02 * S, -0.024 * S],
        [0, shaftStartY + L.shaftLen * 0.45, -0.032 * S],
        [0, shaftEndY + 0.01 * S, -0.022 * S],
        [0, shaftEndY + L.bowlLen * 0.36, -L.bowlDepth - 0.024 * S]
    ], [0.012 * S, 0.014 * S, 0.016 * S, 0.008 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 0, -1] }), 0.12);
    const spineMesh = markNamedPart(makeMesh('spoon_spine_rib', spineGeo, matCore));
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // 5. Forged heel gusset joining shank to bowl
    const bowlBaseY = shaftEndY;
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.036 * S], [0.044 * S, -0.036 * S],
        [0.072 * S, 0.038 * S], [0, 0.062 * S], [-0.072 * S, 0.038 * S]
    ], 0.046 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const gussetMesh = markNamedPart(makeMesh('spoon_heel_gusset', gussetGeo, matTrim));
    gussetMesh.position.set(0, bowlBaseY + 0.010 * S, -0.002 * S);
    animGroup.add(gussetMesh);
    gussetGeo.dispose();

    for (const sx of [-1, 1]) {
        const hRiv = makeMesh(`spoon_heel_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBowl);
        hRiv.position.set(sx * 0.036 * S, bowlBaseY + 0.024 * S, 0.022 * S);
        animGroup.add(hRiv);
    }

    // 6. Sculpted double-walled concave egg-shaped spoon bowl via lofted crescent stations
    const makeCrescentProfile = (halfW, dishDepth, wallThick) => {
        const pts = [];
        const arcSeg = 9;
        for (let i = 0; i <= arcSeg; i++) {
            const a = (i / arcSeg) * Math.PI;
            pts.push([Math.cos(a) * halfW, -Math.sin(a) * dishDepth]);
        }
        const innerW = Math.max(halfW - wallThick * 0.55, halfW * 0.55);
        for (let i = arcSeg; i >= 0; i--) {
            const a = (i / arcSeg) * Math.PI;
            const rimLift = Math.sin(a) * wallThick + (1 - Math.sin(a)) * (wallThick * 0.35);
            pts.push([Math.cos(a) * innerW, -Math.sin(a) * dishDepth + rimLift]);
        }
        return pts;
    };

    const bowlPath = [
        [0, bowlBaseY, 0.006 * S],
        [0, bowlBaseY + L.bowlLen * 0.22, -0.008 * S],
        [0, bowlBaseY + L.bowlLen * 0.48, -0.012 * S],
        [0, bowlBaseY + L.bowlLen * 0.78, -0.002 * S],
        [0, bowlBaseY + L.bowlLen, 0.022 * S]
    ];
    const hwMax = L.bowlW * 0.5;
    const bowlStations = [
        { t: 0.00, profile: makeCrescentProfile(0.038 * S, 0.010 * S, L.bowlWall * 1.15) },
        { t: 0.14, profile: makeCrescentProfile(hwMax * 0.74, L.bowlDepth * 0.72, L.bowlWall) },
        { t: 0.38, profile: makeCrescentProfile(hwMax * 1.00, L.bowlDepth * 1.00, L.bowlWall) },
        { t: 0.68, profile: makeCrescentProfile(hwMax * 0.92, L.bowlDepth * 0.84, L.bowlWall * 0.95) },
        { t: 0.90, profile: makeCrescentProfile(hwMax * 0.54, L.bowlDepth * 0.36, L.bowlWall * 0.90) },
        { t: 1.00, profile: makeCrescentProfile(0.022 * S, 0.004 * S, L.bowlWall * 0.85) }
    ];
    const bowlGeo = bakeConvexEdgeHighlight(makeLoftSurface(bowlPath, bowlStations, {
        tubularSeg: 22, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }), 0.14);
    const bowlMesh = markNamedPart(makeMesh('spoon_bowl_main', bowlGeo, matBowl));
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    // Chunky rolled rim bead tracing the egg-shaped spoon lip
    const rimPts = [];
    const rimN = 24;
    for (let i = 0; i < rimN; i++) {
        const theta = (i / rimN) * Math.PI * 2;
        const vNorm = 0.5 - 0.5 * Math.cos(theta);
        const widthProfile = Math.sin(Math.pow(vNorm, 0.78) * Math.PI);
        const x = Math.sin(theta) * (hwMax * 0.98 * widthProfile + 0.018 * S * (1 - widthProfile));
        const y = bowlBaseY + vNorm * L.bowlLen;
        const z = 0.006 * S * (1 - vNorm) + 0.022 * S * vNorm - Math.sin(vNorm * Math.PI) * 0.014 * S + L.bowlWall * 0.28;
        rimPts.push([x, y, z]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, 0.012 * S, 28, 8, {
        closed: true, profile: 'round'
    }), 0.12);
    const rimMesh = markNamedPart(makeMesh('spoon_bowl_rim', rimGeo, matTrim));
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // Radiating rear-dome stiffening flutes on -Z back of the spoon bowl
    for (const sx of [-1, 1]) {
        const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [sx * 0.026 * S, bowlBaseY + L.bowlLen * 0.08, -L.bowlDepth * 0.44],
            [sx * hwMax * 0.44, bowlBaseY + L.bowlLen * 0.38, -L.bowlDepth * 0.92],
            [sx * hwMax * 0.38, bowlBaseY + L.bowlLen * 0.68, -L.bowlDepth * 0.68]
        ], [0.010 * S, 0.012 * S, 0.006 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 0, -1] }), 0.10);
        animGroup.add(makeMesh(`spoon_back_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim));
        ribGeo.dispose();
    }

    // 512px circular forged hallmark medallion on convex -Z back of the spoon bowl
    const hallmarkMat = makeCanvasDecal('mat_spoon_hallmark', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAND', w * 0.5, h * 0.39, w * 0.56);
        ctx2d.fillText('FORGE', w * 0.5, h * 0.61, w * 0.56);
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.36, clipCircle: true });
    mountSurfaceDecal('spoon_back_hallmark', bowlMesh, hallmarkMat, [L.bowlW * 0.38, L.bowlW * 0.38], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Optional pommel hang-ring & skinned chef's ribbon tassel
    if (hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
        const hangRing = makeMesh('spoon_hang_ring', ringGeo, matTrim);
        hangRing.position.set(0, finialTopY - fl * 1.04, 0);
        animGroup.add(hangRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, finialTopY - fl * 1.09, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('spoon_handle_tassel', [
            [0, 0, 0],
            [0.012 * S, -0.068 * S, -0.010 * S],
            [0.022 * S, -0.140 * S, -0.016 * S]
        ], [0.016 * S, 0.026 * S, 0.010 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    rivetGeo.dispose();

    // 8. Standard sockets & analytical capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, shaftStartY + L.shaftLen * 0.26, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bowlBaseY + L.bowlLen, 0.022 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_spoon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
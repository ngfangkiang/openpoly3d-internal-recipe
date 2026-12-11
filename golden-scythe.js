// Asset: golden_scythe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed chunky vinyl_chibi Golden Solar Scythe with curved crescent blade, sun-crest core_pivot & skinned head tassel.

export const meta = {
    id: 'golden_scythe',
    name: 'Golden Harvest Scythe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_polearm', 'energy_core'],
    sceneTags: ['weapon', 'scythe', 'polearm', 'golden', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.62, min: 1.38, max: 1.86, step: 0.08 },
        bladeReach: { type: 'number', group: 'proportion', default: 0.66, min: 0.50, max: 0.84, step: 0.06 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Harvest Scythe', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.62, bladeReach: 0.66, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Gilded War Sickle', values: { rarity: 'rare', accentColor: '', shaftLength: 1.38, bladeReach: 0.50, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Greatscythe', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.86, bladeReach: 0.84, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Eclipse Astral Scythe', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.66, bladeReach: 0.70, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crescent Executioner', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.54, bladeReach: 0.78, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'golden_vinyl_ranger', 'aegis_kite_shield', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.38, 1.86, 1.62);
    const bladeReach = clamp(options.bladeReach, 0.50, 0.84, 0.66);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeReach, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#D8B86A', edge: '#F0DC9C', trim: '#A88948', core: '#323842', shaft: '#6E4726', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#E0B454', edge: '#F5DF9A', trim: '#7A5EA0', core: '#262936', shaft: '#4C364A', grip: '#3A2838', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#E4B84C', edge: '#FCE9A6', trim: '#C89232', core: '#2E3138', shaft: '#6E4726', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLenVal = shaftLength * S;
    const headYVal = shaftLenVal * 0.52;
    const shaftBotYVal = -shaftLenVal * 0.48;
    const pommelTipYVal = shaftBotYVal - 0.145 * S;

    const L = strictLayout({
        S,
        shaftLen: shaftLenVal,
        headY: headYVal,
        shaftBotY: shaftBotYVal,
        pommelTipY: pommelTipYVal,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        rShaft: 0.021 * S,
        offhandY: -0.36 * S,
        bladeReach: bladeReach * S,
        bladeThickX: 0.044 * S,
        headThickX: 0.088 * S,
        rGem: 0.042 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'primary_surface', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matEdge = makeMat('mat_wpn_edge', 'metal_hardware', { color: pal.edge, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matGoldTrim = makeMat('mat_wpn_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matShaft = makeMat('mat_wpn_shaft', 'wood_natural', { color: pal.shaft, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_edge) matByName.mat_wpn_edge.color.set(p.edge);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_shaft) matByName.mat_wpn_shaft.color.set(p.shaft);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.50);
        }
    });

    // 1. Primary sculpted grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGoldTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted watertight polearm shaft (upper & lower sections) + offhand leather wrap
    const upperStartY = gripRes.topY - 0.02 * S;
    const upperEndY = L.headY + 0.015 * S;
    const upperMidY = (upperStartY + upperEndY) * 0.5;
    const shaftUpperGeo = makeLatheProfile([
        [0, upperStartY], [L.rShaft * 0.96, upperStartY], [L.rShaft * 1.04, upperStartY + 0.06 * S],
        [L.rShaft * 0.98, upperMidY], [L.rShaft * 1.12, upperEndY - 0.10 * S],
        [L.rShaft * 1.24, upperEndY], [0, upperEndY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('scythe_shaft_upper', shaftUpperGeo, matShaft)));
    shaftUpperGeo.dispose();

    const lowerTopY = gripRes.pommelBottomY + 0.03 * S;
    const lowerBotY = L.shaftBotY - 0.015 * S;
    const shaftLowerGeo = makeLatheProfile([
        [0, lowerBotY], [L.rShaft * 1.06, lowerBotY], [L.rShaft * 0.94, L.offhandY - 0.14 * S],
        [L.rShaft * 1.02, L.offhandY], [L.rShaft * 0.96, lowerTopY - 0.05 * S],
        [L.rShaft * 0.98, lowerTopY], [0, lowerTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('scythe_shaft_lower', shaftLowerGeo, matShaft)));
    shaftLowerGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft + 0.002 * S, L.offhandY - 0.115 * S, L.offhandY + 0.115 * S, {
        turns: 5.5, samples: 48, thickness: 0.007 * S, width: 0.028 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('offhand_leather_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    // 3. Brass ferrules & counterweight pommel butt-spike
    const makeFerrule = (name, yCenter, halfH, rOuter) => {
        const fGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yCenter - halfH], [rOuter * 0.88, yCenter - halfH], [rOuter, yCenter - halfH * 0.55],
            [rOuter * 1.08, yCenter], [rOuter, yCenter + halfH * 0.55],
            [rOuter * 0.88, yCenter + halfH], [0, yCenter + halfH]
        ], 14), 0.12);
        animGroup.add(makeMesh(name, fGeo, matGoldTrim));
        fGeo.dispose();
    };
    makeFerrule('ferrule_upper_mid', upperMidY + 0.05 * S, 0.028 * S, L.rShaft * 1.38);
    makeFerrule('ferrule_neck_seat', L.headY - 0.095 * S, 0.036 * S, L.rShaft * 1.62);
    makeFerrule('ferrule_offhand_top', L.offhandY + 0.122 * S, 0.020 * S, L.rShaft * 1.34);
    makeFerrule('ferrule_offhand_bot', L.offhandY - 0.122 * S, 0.020 * S, L.rShaft * 1.34);
    makeFerrule('pommel_collar', L.shaftBotY + 0.015 * S, 0.032 * S, L.rShaft * 1.56);

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.pommelTipY], [0.006 * S, L.pommelTipY + 0.014 * S],
        [L.rShaft * 1.18, L.shaftBotY - 0.045 * S], [L.rShaft * 1.38, L.shaftBotY - 0.012 * S],
        [L.rShaft * 1.10, L.shaftBotY + 0.018 * S], [0, L.shaftBotY + 0.018 * S]
    ], 10), 0.14);
    animGroup.add(markNamedPart(makeMesh('pommel_butt_spike', buttSpikeGeo, matCore)));
    buttSpikeGeo.dispose();

    // 4. Sculpted scythe head socket, neck collar, side wings & crown finial
    const headSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX, 0.165 * S, 0.175 * S, 0.022 * S, 2, 2.45), 0.13);
    const headSocket = markNamedPart(makeMesh('scythe_head_socket', headSocketGeo, matCore));
    headSocket.position.set(0, L.headY, 0.012 * S);
    animGroup.add(headSocket);
    headSocketGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, -0.055 * S], [0.095 * S, -0.055 * S], [0.118 * S, 0.015 * S],
        [0.065 * S, 0.068 * S], [-0.065 * S, 0.068 * S], [-0.105 * S, 0.015 * S]
    ], L.headThickX * 0.78, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const neckCollar = markNamedPart(makeMesh('scythe_neck_collar', neckCollarGeo, matGoldTrim));
    neckCollar.position.set(0, L.headY - 0.045 * S, 0.010 * S);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const wingPts = [
        [-0.065 * S, -0.025 * S], [0.085 * S, -0.048 * S], [0.155 * S, 0.015 * S],
        [0.105 * S, 0.062 * S], [0.015 * S, 0.078 * S], [-0.088 * S, 0.048 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.018 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    for (const sx of [-1, 1]) {
        const wing = markNamedPart(makeMesh(`collar_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matGoldTrim));
        wing.position.set(sx * (L.headThickX * 0.5 + 0.005 * S), L.headY + 0.032 * S, 0.024 * S);
        animGroup.add(wing);
    }
    wingGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.035 * S, 0], [0.038 * S, 0], [0.026 * S, 0.085 * S], [0, 0.142 * S], [-0.028 * S, 0.085 * S]
    ], 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
    const crownMesh = markNamedPart(makeMesh('scythe_crown_finial', crownGeo, matGoldTrim));
    crownMesh.position.set(0, L.headY + 0.072 * S, 0.006 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    // 5. Chunky 3-layer curved Golden Crescent Scythe Blade (+Z reach, X spine thickness) & Rear Counter-Beak (-Z)
    const R = L.bladeReach;
    const bladeMainPts = [
        [-0.035 * S, 0.056 * S], [0.16 * R, 0.138 * S], [0.42 * R, 0.172 * S],
        [0.70 * R, 0.120 * S], [0.90 * R, 0.018 * S], [1.00 * R, -0.140 * S],
        [0.82 * R, -0.088 * S], [0.56 * R, -0.015 * S], [0.30 * R, 0.012 * S],
        [0.10 * R, -0.022 * S], [-0.035 * S, -0.032 * S]
    ];
    const bladeMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeMainPts, L.bladeThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.16);
    const bladeMain = markNamedPart(makeMesh('scythe_blade_main', bladeMainGeo, matBlade));
    bladeMain.position.set(0, L.headY + 0.015 * S, 0);
    animGroup.add(bladeMain);
    bladeMainGeo.dispose();

    const bladeEdgePts = [
        [0.10 * R, 0.025 * S], [0.34 * R, 0.048 * S], [0.62 * R, 0.020 * S],
        [0.86 * R, -0.052 * S], [1.03 * R, -0.165 * S], [0.80 * R, -0.118 * S],
        [0.54 * R, -0.048 * S], [0.28 * R, -0.020 * S], [0.08 * R, -0.048 * S]
    ];
    const bladeEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeEdgePts, L.bladeThickX * 0.54, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.18);
    const bladeEdge = markNamedPart(makeMesh('scythe_blade_edge', bladeEdgeGeo, matEdge));
    bladeEdge.position.set(0, L.headY + 0.015 * S, 0);
    animGroup.add(bladeEdge);
    bladeEdgeGeo.dispose();

    const bladeSpinePts = [
        [-0.03 * S, 0.072 * S], [0.16 * R, 0.158 * S], [0.42 * R, 0.194 * S],
        [0.66 * R, 0.146 * S], [0.82 * R, 0.068 * S], [0.62 * R, 0.082 * S],
        [0.40 * R, 0.116 * S], [0.16 * R, 0.088 * S], [-0.03 * S, 0.025 * S]
    ];
    const bladeSpineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeSpinePts, L.bladeThickX * 1.32, 0.010 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const bladeSpine = markNamedPart(makeMesh('scythe_blade_spine', bladeSpineGeo, matCore));
    bladeSpine.position.set(0, L.headY + 0.015 * S, 0);
    animGroup.add(bladeSpine);
    bladeSpineGeo.dispose();

    const rearBeakPts = [
        [0.025 * S, 0.052 * S], [-0.095 * S, 0.088 * S], [-0.225 * S, 0.042 * S],
        [-0.145 * S, -0.018 * S], [-0.060 * S, -0.038 * S], [0.025 * S, -0.032 * S]
    ];
    const rearBeakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearBeakPts, L.bladeThickX * 0.92, 0.010 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.15);
    const rearBeak = markNamedPart(makeMesh('scythe_rear_beak', rearBeakGeo, matGoldTrim));
    rearBeak.position.set(0, L.headY + 0.012 * S, 0);
    animGroup.add(rearBeak);
    rearBeakGeo.dispose();

    // 6. Tertiary hardware: domed rivets, inlaid blade rune pips & dual-sided circular crest decals
    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const rivetCoords = [
        [0.062 * S, 0.036 * S], [-0.048 * S, 0.042 * S]
    ];
    for (const [idx, [rz, ry]] of rivetCoords.entries()) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`collar_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matEdge);
            riv.position.set(sx * (L.headThickX * 0.5 + 0.014 * S), L.headY + ry, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
        const pipCoords = [
            [0.24 * R, 0.078 * S], [0.44 * R, 0.086 * S], [0.64 * R, 0.054 * S]
        ];
        for (const [idx, [pz, py]] of pipCoords.entries()) {
            for (const sx of [-1, 1]) {
                const pip = makeMesh(`blade_rune_gem_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, pipGeo, matGem, false);
                pip.position.set(sx * (L.bladeThickX * 0.52), L.headY + 0.015 * S + py, pz);
                pip.scale.set(0.55, 1.0, 1.25);
                animGroup.add(pip);
            }
        }
        pipGeo.dispose();
    }

    const crestMat = makeCanvasDecal('mat_scythe_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.save();
            ctx2d.translate(w * 0.5, h * 0.5);
            ctx2d.rotate(a);
            ctx2d.beginPath();
            ctx2d.moveTo(0, -w * 0.34);
            ctx2d.lineTo(w * 0.06, -w * 0.14);
            ctx2d.lineTo(-w * 0.06, -w * 0.14);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = pal.edge;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.35 });

    mountSurfaceDecal('scythe_crest_l', headSocket, crestMat, [0.088 * S, 0.088 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.020 * S], conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('scythe_crest_r', headSocket, crestMat, [0.088 * S, 0.088 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.020 * S], conformToSurface: 'auto', parent: animGroup
    });

    // 7. Standard energy core pivot at the scythe head crown
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + 0.032 * S, 0.095 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const coreGem = makeMesh('scythe_core_gem', gemGeo, matGem, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);
    gemGeo.dispose();

    // 8. Optional skinned silk tassel suspended cleanly beneath the rear counter-beak
    if (hasPommelTassel) {
        const tasselAnchor = [0, L.headY - 0.022 * S, -0.145 * S];
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const tasselRing = makeMesh('head_tassel_ring', ringGeo, matGoldTrim);
        tasselRing.position.set(tasselAnchor[0], tasselAnchor[1], tasselAnchor[2]);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
        const knotMesh = makeMesh('tassel_knot_bead', knotGeo, matGoldTrim);
        knotMesh.position.set(tasselAnchor[0], tasselAnchor[1] - 0.020 * S, tasselAnchor[2]);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [tasselAnchor[0], tasselAnchor[1] - 0.024 * S, tasselAnchor[2]], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('scythe_tassel', [
            [0, 0, 0], [0.006 * S, -0.072 * S, -0.014 * S], [0.010 * S, -0.148 * S, -0.022 * S]
        ], [0.016 * S, 0.026 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 9. Sockets & analytical collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY - 0.145 * S, 1.03 * R], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scythe_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
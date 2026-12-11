// Asset: throwing_axe_twin | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Twin-bit bearded throwing axe with wrapped leather grip, forged eye socket, faceted rune core, and skinned throwing tassel.

export const meta = {
    id: 'throwing_axe_twin',
    name: 'Twin Throwing Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'throwable_spin', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'throwing_axe', 'twin_blade', 'dwarf', 'viking', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        bladeSpread: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.03 },
        hasThrowTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Runic Twin Hatchet', values: { rarity: 'epic', accentColor: '', haftLength: 0.56, bladeSpread: 0.36, hasThrowTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Pocket Axe', values: { rarity: 'rare', accentColor: '', haftLength: 0.44, bladeSpread: 0.28, hasThrowTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Berserker Twin Cleaver', values: { rarity: 'legendary', accentColor: '', haftLength: 0.72, bladeSpread: 0.46, hasThrowTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Frost-Rune Night Axe', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 0.60, bladeSpread: 0.38, hasThrowTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ember-Forged Broadaxe', values: { rarity: 'legendary', accentColor: '#FF6B00', haftLength: 0.52, bladeSpread: 0.44, hasThrowTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['viking_round_shield', 'dwarf_forged_warhammer', 'throwing_dagger_set', 'leather_belt_holster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeDiamondBlade,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.44, 0.72, 0.56);
    const bladeSpread = clamp(options.bladeSpread, 0.28, 0.46, 0.36);
    const hasThrowTassel = options.hasThrowTassel !== undefined ? Boolean(options.hasThrowTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, bladeSpread, hasThrowTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { edge: '#CFD9E4', body: '#5B6472', trim: '#98A4B3', core: '#2E3440', wood: '#8A5C36', grip: '#4A3121', tassel: '#2F6FD6', glow: '#38B6FF' },
        epic: { edge: '#D4DEE8', body: '#495163', trim: '#C69546', core: '#262B36', wood: '#7D502D', grip: '#4F3220', tassel: '#B83948', glow: '#00E5FF' },
        legendary: { edge: '#E4ECF4', body: '#3C424E', trim: '#D9A74A', core: '#242830', wood: '#6E4424', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const haftLenS = haftLength * S;
    const gripLenS = Math.min(0.24 * S, haftLenS * 0.48);
    const eyeH = 0.118 * S;
    const eyeD = 0.088 * S;
    const headCenterY = gripLenS * 0.5 + (haftLenS - gripLenS) * 0.60;
    const spikeH = 0.105 * S;

    const L = strictLayout({
        S,
        haftLen: haftLenS,
        gripLen: gripLenS,
        rGrip: 0.024 * S,
        rHaft: 0.022 * S,
        rCollar: 0.032 * S,
        rEyeCollar: 0.037 * S,
        rRivet: 0.0085 * S,
        rGem: 0.026 * S,
        eyeThickX: 0.062 * S,
        eyeH,
        eyeD,
        headCenterY,
        spikeH,
        tipY: headCenterY + eyeH * 0.50 + spikeH,
        bladeSpread: bladeSpread * S,
        bladeReach: Math.max(0.11 * S, bladeSpread * S * 0.5 - eyeD * 0.30),
        bladeThickX: 0.034 * S,
        tasselLen: Math.min(0.138 * S, 0.154),
        hasThrowTassel
    });

    const matEdge = makeMat('mat_axe_edge', 'metal_hardware', { color: pal.edge, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBody = makeMat('mat_axe_body', 'metal_hardware', { color: pal.body, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset });
    const matTrim = makeMat('mat_axe_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_axe_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_edge) matByName.mat_axe_edge.color.set(p.edge);
        if (matByName.mat_axe_body) matByName.mat_axe_body.color.set(p.body);
        if (matByName.mat_axe_trim) matByName.mat_axe_trim.color.set(p.trim);
        if (matByName.mat_axe_core) matByName.mat_axe_core.color.set(p.core);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.32);
            setNightEmissive(matByName.mat_axe_gem, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'axe_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const haftBotY = gripRes.topY - 0.022 * S;
    const haftTopY = L.headCenterY + L.eyeH * 0.44;
    const haftSpan = Math.max(0.08 * S, haftTopY - haftBotY);
    const haftGeo = makeLatheProfile([
        [0, haftBotY],
        [L.rHaft * 0.96, haftBotY],
        [L.rHaft * 0.92, haftBotY + haftSpan * 0.25],
        [L.rHaft * 1.04, haftBotY + haftSpan * 0.62],
        [L.rHaft * 1.18, haftTopY - 0.012 * S],
        [L.rHaft * 1.06, haftTopY],
        [0, haftTopY]
    ], 14, [0.88, 1.0, 1.18], 38);
    const haftMesh = markNamedPart(makeMesh('axe_haft_upper', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const collarY0 = gripRes.topY - 0.014 * S;
    const collarY1 = gripRes.topY + 0.032 * S;
    const throatCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, collarY0],
        [L.rCollar * 0.92, collarY0],
        [L.rCollar * 1.06, collarY0 + 0.012 * S],
        [L.rCollar * 1.02, collarY1 - 0.010 * S],
        [L.rCollar * 0.86, collarY1],
        [0, collarY1]
    ], 14, [0.92, 1.0, 1.16], 34), 0.12);
    animGroup.add(markNamedPart(makeMesh('axe_throat_collar', throatCollarGeo, matTrim)));
    throatCollarGeo.dispose();

    const langetH = Math.max(0.06 * S, (L.headCenterY - L.eyeH * 0.36) - (collarY1 - 0.012 * S));
    const langetY = (collarY1 - 0.012 * S) + langetH * 0.5;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, langetH, 0.012 * S, 0.004 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const langet = makeMesh(`axe_langet_${tag}`, langetGeo, matCore);
        langet.position.set(0, langetY, sz * (L.rHaft * 1.14));
        animGroup.add(langet);
        for (const [idx, frac] of [-0.28, 0.28].entries()) {
            const riv = makeMesh(`haft_rivet_${tag}_${idx}`, rivetGeo, matTrim);
            riv.position.set(0, langetY + langetH * frac, sz * (L.rHaft * 1.14 + 0.005 * S));
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const eyeCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX, L.eyeH, L.eyeD, 0.013 * S, 2, 2.45), 0.12);
    const eyeCore = markNamedPart(makeMesh('axe_eye_core', eyeCoreGeo, matCore));
    eyeCore.position.set(0, L.headCenterY, 0);
    animGroup.add(eyeCore);
    eyeCoreGeo.dispose();

    const eyeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rEyeCollar * 0.88, -0.014 * S],
        [L.rEyeCollar * 1.04, 0],
        [L.rEyeCollar * 0.88, 0.014 * S],
        [0, 0.014 * S]
    ], 14, [0.92, 1.0, 1.14], 34), 0.12);
    for (const sy of [-1, 1]) {
        const ec = makeMesh(`axe_eye_collar_${sy > 0 ? 'top' : 'bot'}`, eyeCollarGeo, matTrim);
        ec.position.set(0, L.headCenterY + sy * (L.eyeH * 0.48), 0);
        animGroup.add(ec);
    }
    eyeCollarGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.spikeH + 0.018 * S, 0.044 * S, 0.052 * S, 0.032 * S, 0.34), 0.16);
    const topSpike = markNamedPart(makeMesh('axe_top_spike', spikeGeo, matEdge));
    topSpike.position.set(0, L.headCenterY + L.eyeH * 0.50 - 0.018 * S, 0);
    animGroup.add(topSpike);
    spikeGeo.dispose();

    const cheekHalfW = L.eyeD * 0.44;
    const cheekHalfH = L.eyeH * 0.44;
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-cheekHalfW, -cheekHalfH * 0.56],
        [-cheekHalfW * 0.56, -cheekHalfH],
        [cheekHalfW * 0.56, -cheekHalfH],
        [cheekHalfW, -cheekHalfH * 0.56],
        [cheekHalfW, cheekHalfH * 0.56],
        [cheekHalfW * 0.56, cheekHalfH],
        [-cheekHalfW * 0.56, cheekHalfH],
        [-cheekHalfW, cheekHalfH * 0.56]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`axe_cheek_${sTag}`, cheekGeo, matTrim));
        cheek.position.set(sx * (L.eyeThickX * 0.50 + 0.002 * S), L.headCenterY, 0);
        animGroup.add(cheek);
        for (const sz of [-1, 1]) {
            const cRiv = makeMesh(`cheek_rivet_${sTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matEdge);
            cRiv.position.set(sx * (L.eyeThickX * 0.50 + 0.009 * S), L.headCenterY + sz * cheekHalfH * 0.66, sz * cheekHalfW * 0.58);
            animGroup.add(cRiv);
        }
    }
    cheekGeo.dispose();
    rivetGeo.dispose();

    const reach = L.bladeReach;
    const bodyOuterU = reach * 0.80;
    const bladeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.044 * S],
        [reach * 0.30, -0.056 * S],
        [reach * 0.62, -0.092 * S],
        [bodyOuterU, -0.106 * S],
        [bodyOuterU + 0.014 * S, -0.042 * S],
        [bodyOuterU + 0.016 * S, 0.036 * S],
        [bodyOuterU, 0.092 * S],
        [reach * 0.58, 0.080 * S],
        [reach * 0.28, 0.052 * S],
        [0, 0.044 * S]
    ], L.bladeThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);

    const bladeEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [reach * 0.60, -0.096 * S],
        [reach * 0.88, -0.118 * S],
        [reach * 0.98, -0.058 * S],
        [reach * 1.02, 0.0],
        [reach * 0.96, 0.058 * S],
        [reach * 0.86, 0.104 * S],
        [reach * 0.58, 0.084 * S],
        [reach * 0.72, 0.030 * S],
        [reach * 0.72, -0.034 * S]
    ], L.bladeThickX * 0.54, 0.005 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.18);

    const runeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.009 * S, 0.058 * S, 0.016 * S, 0.004 * S, 2, 2.4));

    const bladeMeshes = [];
    let frontBladeBody = null;
    let backBladeBody = null;

    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const anchorZ = sz * (L.eyeD * 0.30);

        const bodyMesh = markNamedPart(makeMesh(`axe_blade_body_${tag}`, bladeBodyGeo, matBody));
        bodyMesh.position.set(0, L.headCenterY, anchorZ);
        if (sz < 0) bodyMesh.rotation.y = Math.PI;
        animGroup.add(bodyMesh);
        bladeMeshes.push(bodyMesh);
        if (sz > 0) frontBladeBody = bodyMesh;
        else backBladeBody = bodyMesh;

        const edgeMesh = markNamedPart(makeMesh(`axe_blade_edge_${tag}`, bladeEdgeGeo, matEdge));
        edgeMesh.position.set(0, L.headCenterY, anchorZ);
        if (sz < 0) edgeMesh.rotation.y = Math.PI;
        animGroup.add(edgeMesh);
        bladeMeshes.push(edgeMesh);

        const runeBar = makeMesh(`axe_rune_${tag}`, runeBarGeo, matGem, false);
        runeBar.position.set(0, L.headCenterY, anchorZ + sz * (reach * 0.40));
        animGroup.add(runeBar);
    }
    bladeBodyGeo.dispose();
    bladeEdgeGeo.dispose();
    runeBarGeo.dispose();

    const beardBarbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.72, 0.026 * S, 0.034 * S, 0.006 * S, 2, 2.4));
    const beardBarb = makeMesh('axe_beard_hook_f', beardBarbGeo, matTrim);
    beardBarb.position.set(0, L.headCenterY - 0.068 * S, L.eyeD * 0.30 + reach * 0.44);
    animGroup.add(beardBarb);
    beardBarbGeo.dispose();

    const runeDecalMat = makeCanvasDecal('mat_axe_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - rOuter * 0.68);
        ctx2d.lineTo(cx, cy + rOuter * 0.68);
        ctx2d.moveTo(cx - rOuter * 0.42, cy - rOuter * 0.24);
        ctx2d.lineTo(cx, cy - rOuter * 0.62);
        ctx2d.lineTo(cx + rOuter * 0.42, cy - rOuter * 0.24);
        ctx2d.moveTo(cx - rOuter * 0.36, cy + rOuter * 0.16);
        ctx2d.lineTo(cx + rOuter * 0.36, cy - rOuter * 0.16);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.34, nightEmissive: glowHex, nightEmissiveIntensity: 0.9, nightUseAccent: true });

    if (frontBladeBody) {
        mountSurfaceDecal('axe_rune_decal_f', frontBladeBody, runeDecalMat, [0.056 * S, 0.056 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0.012 * S, 0], conformToSurface: 'auto', parent: animGroup
        });
    }
    if (backBladeBody) {
        mountSurfaceDecal('axe_rune_decal_b', backBladeBody, runeDecalMat, [0.056 * S, 0.056 * S], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0.012 * S, 0], conformToSurface: 'auto', parent: animGroup
        });
    }

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 1.10, 0.0065 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`axe_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.eyeThickX * 0.50 + 0.010 * S), L.headCenterY, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    for (const sx of [-1, 1]) {
        const gem = makeMesh(`axe_core_gem_${sx > 0 ? 'l' : 'r'}`, gemGeo, matGem, false);
        gem.scale.set(0.55, 1.0, 1.0);
        gem.position.set(sx * (L.eyeThickX * 0.50 + 0.013 * S), 0, 0);
        corePivot.add(gem);
    }
    gemGeo.dispose();

    if (L.hasThrowTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-48, 48], z: [-48, 48] }
        }));
        const tassel = makeSkinnedTube('axe_throw_tassel', [
            [0, 0, 0],
            [0.007 * S, -L.tasselLen * 0.48, -0.009 * S],
            [0.012 * S, -L.tasselLen, -0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-36, 36], z: [-36, 36] } });
        }
    } else {
        const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.020 * S, 0],
            [0.016 * S, -0.016 * S],
            [0.006 * S, -0.026 * S],
            [0, -0.028 * S]
        ], 10, null, 36), 0.14);
        const stud = makeMesh('axe_pommel_finial', studGeo, matTrim);
        stud.position.set(0, gripRes.pommelBottomY + 0.006 * S, 0);
        animGroup.add(stud);
        studGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripRes.group, haftMesh, eyeCore, topSpike], { name: 'col_axe_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(bladeMeshes, { name: 'col_axe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
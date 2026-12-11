// Asset: ornate_folding_fan | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'ornate_folding_fan',
    name: 'Ornate Folding War Fan',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'articulated_guards', 'energy_core'],
    sceneTags: ['weapon', 'fan', 'folding_fan', 'war_fan', 'tessen', 'sensu', 'eastern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spreadAngle: { type: 'number', group: 'proportion', default: 118, min: 64, max: 148, step: 12 },
        ribCount: { type: 'integer', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Crimson Fan', values: { rarity: 'legendary', accentColor: '', spreadAngle: 118, ribCount: 7, hasTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Azure Travel Fan', values: { rarity: 'rare', accentColor: '', spreadAngle: 76, ribCount: 5, hasTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Shogun Tessen', values: { rarity: 'legendary', accentColor: '', spreadAngle: 148, ribCount: 9, hasTassel: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Spirit Fan', values: { rarity: 'epic', accentColor: '#00E5FF', spreadAngle: 124, ribCount: 7, hasTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Court Fan', values: { rarity: 'epic', accentColor: '#FF9E2C', spreadAngle: 94, ribCount: 9, hasTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['jade_ceremonial_katana', 'lacquered_tea_tray', 'spirit_paper_lantern', 'ornate_hair_kanzashi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spreadAngle = clamp(options.spreadAngle, 64, 148, 118);
    const ribCount = clampInt(options.ribCount, 5, 9, 7);
    const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, spreadAngle, ribCount, hasTassel, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { leaf: '#EBF2F7', motifBg: '#1E4E8C', motifInk: '#8FD3F4', wood: '#8B5E3C', iron: '#343D48', brass: '#B8C4D0', grip: '#2D4A6B', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { leaf: '#F3EAF7', motifBg: '#462964', motifInk: '#D8B4FE', wood: '#4A2E3A', iron: '#282536', brass: '#D4A24C', grip: '#3B2340', tassel: '#9333EA', glow: '#C084FC' },
        legendary: { leaf: '#FFF4E0', motifBg: '#B82938', motifInk: '#F4C45A', wood: '#5C2C1E', iron: '#2C313A', brass: '#D4A24C', grip: '#4A241E', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpreadRad = THREE.MathUtils.degToRad(spreadAngle * 0.5);
    const L = strictLayout({
        S,
        halfSpreadRad,
        ribCount,
        pinY: -0.055 * S,
        rPin: 0.022 * S,
        rLeafInner: 0.205 * S,
        rLeafOuter: 0.475 * S,
        guardLen: 0.495 * S,
        guardThickX: 0.030 * S,
        leafThickX: 0.016 * S,
        ribThickX: 0.008 * S,
        ribWidthZ: 0.018 * S,
        rBezel: 0.032 * S,
        rGem: 0.021 * S,
        rRing: 0.018 * S
    });

    const matLeaf = makeMat('mat_fan_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_fan_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.56, metalness: 0.04, microKind: 'wood'
    });
    const matIron = makeMat('mat_fan_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85
    });
    const matBrass = makeMat('mat_fan_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_fan_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_fan_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_fan_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fan_leaf) matByName.mat_fan_leaf.color.set(p.leaf);
        if (matByName.mat_fan_wood) matByName.mat_fan_wood.color.set(p.wood);
        if (matByName.mat_fan_brass) matByName.mat_fan_brass.color.set(p.brass);
        if (matByName.mat_fan_grip) matByName.mat_fan_grip.color.set(p.grip);
        if (matByName.mat_fan_tassel) matByName.mat_fan_tassel.color.set(p.tassel);
        if (matByName.mat_fan_gem) {
            matByName.mat_fan_gem.color.set(g);
            setDayEmissive(matByName.mat_fan_gem, g, 0.32);
            setNightEmissive(matByName.mat_fan_gem, g, 1.45);
        }
    });

    // Layer 1: Pivot pin (kaname), washers, and ergonomic grip collar centered near [0, 0, 0]
    const pinHalfX = L.guardThickX * 0.92;
    const pinGeo = makeLatheProfile([
        [0, -pinHalfX - 0.008 * S],
        [L.rPin * 0.85, -pinHalfX - 0.006 * S],
        [L.rPin * 1.18, -pinHalfX + 0.004 * S],
        [L.rPin * 0.92, -pinHalfX + 0.012 * S],
        [L.rPin * 0.92, pinHalfX - 0.012 * S],
        [L.rPin * 1.18, pinHalfX - 0.004 * S],
        [L.rPin * 0.85, pinHalfX + 0.006 * S],
        [0, pinHalfX + 0.008 * S]
    ], 16);
    const pinMesh = markNamedPart(makeMesh('fan_pivot_pin', pinGeo, matBrass));
    pinMesh.rotation.z = -Math.PI * 0.5;
    pinMesh.position.set(0, L.pinY, 0);
    animGroup.add(pinMesh);
    pinGeo.dispose();

    const washerGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rBezel * 1.05, -0.004 * S], [L.rBezel * 1.12, 0],
        [L.rBezel * 1.05, 0.004 * S], [0, 0.004 * S]
    ], 16);
    for (const sx of [-1, 1]) {
        const washer = makeMesh(`fan_pivot_washer_${sx > 0 ? 'l' : 'r'}`, washerGeo, matIron);
        washer.rotation.z = -Math.PI * 0.5;
        washer.position.set(sx * (L.guardThickX * 0.62), L.pinY, 0);
        animGroup.add(washer);
    }
    washerGeo.dispose();

    const gripCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.18, 0.095 * S, 0.068 * S, 0.012 * S, 2, 2.4));
    const gripCollar = markNamedPart(makeMesh('fan_grip_collar', gripCollarGeo, matGrip));
    gripCollar.position.set(0, 0.004 * S, 0);
    animGroup.add(gripCollar);
    gripCollarGeo.dispose();

    const gripBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.26, 0.014 * S, 0.074 * S, 0.005 * S, 2, 2.3));
    for (const [idx, by] of [-0.032 * S, 0.038 * S].entries()) {
        const band = makeMesh(`fan_grip_band_${idx + 1}`, gripBandGeo, matBrass);
        band.position.set(0, by, 0);
        animGroup.add(band);
    }
    gripBandGeo.dispose();

    // Core energy medallion mounted on core_pivot at the pivot boss (visible on both +X and -X)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pinY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const bezelGeo = new THREE.TorusGeometry(L.rGem * 1.12, 0.0055 * S, 6, 14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const gem = makeMesh(`fan_core_gem_${tag}`, gemGeo, matGem, false);
        gem.scale.set(0.55, 1.0, 1.0);
        gem.position.set(sx * (pinHalfX + 0.006 * S), 0, 0);
        corePivot.add(gem);

        const bezel = makeMesh(`fan_core_bezel_${tag}`, bezelGeo, matBrass);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (pinHalfX + 0.002 * S), 0, 0);
        corePivot.add(bezel);
    }
    gemGeo.dispose();
    bezelGeo.dispose();

    // Layer 2: Articulated Outer Guard Ribs (Oyabone) on front (+Z) and back (-Z) edges
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const guardPts = [
        [-0.022 * S, -0.024 * S], [0.022 * S, -0.024 * S],
        [0.026 * S, 0.14 * S], [0.032 * S, 0.34 * S],
        [0.026 * S, L.guardLen], [-0.014 * S, L.guardLen],
        [-0.022 * S, 0.34 * S], [-0.020 * S, 0.14 * S]
    ];
    const guardBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const guardSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.68, L.guardLen * 0.78, 0.014 * S, 0.005 * S, 2, 2.3));
    const guardTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.020 * S, -0.010 * S], [0.032 * S, -0.010 * S],
        [0.030 * S, 0.068 * S], [0.006 * S, 0.082 * S], [-0.018 * S, 0.064 * S]
    ], L.guardThickX * 1.14, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);

    for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
        const gPivot = markNamedPart(mountPivotAtLocal(`guard_${sideTag}_pivot`, animGroup, [0, L.pinY, 0], {
            role: 'fan_guard', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
        }));
        const gOff = makeOffsetGroup(gPivot, `guard_${sideTag}_offset`, { rot: [sgn * L.halfSpreadRad, 0, 0] });

        const body = makeMesh(`guard_${sideTag}_body`, guardBodyGeo, matWood);
        if (sgn < 0) body.rotation.y = Math.PI;
        gOff.add(body);

        const spine = makeMesh(`guard_${sideTag}_spine`, guardSpineGeo, matIron);
        spine.position.set(0, L.guardLen * 0.48, sgn * 0.024 * S);
        gOff.add(spine);

        const tip = makeMesh(`guard_${sideTag}_tip`, guardTipGeo, matBrass);
        if (sgn < 0) tip.rotation.y = Math.PI;
        tip.position.set(0, L.guardLen - 0.056 * S, 0);
        gOff.add(tip);

        for (const [rIdx, ry] of [0.12 * S, 0.25 * S, 0.37 * S].entries()) {
            for (const sx of [-1, 1]) {
                const riv = makeMesh(`guard_${sideTag}_rivet_${rIdx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
                riv.position.set(sx * (L.guardThickX * 0.50), ry, sgn * 0.005 * S);
                gOff.add(riv);
            }
        }
    }
    guardBodyGeo.dispose();
    guardSpineGeo.dispose();
    guardTipGeo.dispose();
    rivetGeo.dispose();

    // Layer 3: Sculpted Accordion-Pleated Fan Leaf (Ogi), Curved Rim Trims & Inner Bamboo Ribs (Nakabone)
    const leafPts = [];
    const outerSteps = (L.ribCount - 1) * 2;
    for (let i = 0; i <= outerSteps; i++) {
        const t = i / outerSteps;
        const ang = -L.halfSpreadRad + t * (2 * L.halfSpreadRad);
        const pleatBump = (i % 2 === 1 ? 0.009 : -0.004) * S;
        const r = L.rLeafOuter + pleatBump;
        leafPts.push([r * Math.sin(ang), r * Math.cos(ang)]);
    }
    for (let i = L.ribCount - 1; i >= 0; i--) {
        const t = i / (L.ribCount - 1);
        const ang = -L.halfSpreadRad + t * (2 * L.halfSpreadRad);
        leafPts.push([L.rLeafInner * Math.sin(ang), L.rLeafInner * Math.cos(ang)]);
    }
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, L.leafThickX, 0.0045 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.08);
    const fanLeafMesh = markNamedPart(makeMesh('fan_leaf_main', leafGeo, matLeaf));
    fanLeafMesh.position.set(0, L.pinY, 0);
    animGroup.add(fanLeafMesh);
    leafGeo.dispose();

    const topRimPts = [];
    const botRimPts = [];
    const arcSamples = 18;
    for (let i = 0; i <= arcSamples; i++) {
        const ang = -L.halfSpreadRad + (i / arcSamples) * (2 * L.halfSpreadRad);
        topRimPts.push([0, L.pinY + (L.rLeafOuter + 0.005 * S) * Math.cos(ang), (L.rLeafOuter + 0.005 * S) * Math.sin(ang)]);
        botRimPts.push([0, L.pinY + (L.rLeafInner - 0.003 * S) * Math.cos(ang), (L.rLeafInner - 0.003 * S) * Math.sin(ang)]);
    }
    const topRimGeo = makeTaperedTube(topRimPts, 0.011 * S, 24, 8, { profile: 'd_trim', normalHint: [1, 0, 0] });
    const botRimGeo = makeTaperedTube(botRimPts, 0.009 * S, 20, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('fan_leaf_top_rim', topRimGeo, matBrass)));
    animGroup.add(markNamedPart(makeMesh('fan_leaf_bot_rim', botRimGeo, matBrass)));
    topRimGeo.dispose();
    botRimGeo.dispose();

    const innerRibLen = L.rLeafInner + 0.028 * S;
    const innerRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribThickX, innerRibLen, L.ribWidthZ, 0.003 * S, 2, 2.2, 0.72));
    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribThickX * 1.45, 0.024 * S, L.ribWidthZ * 1.18, 0.003 * S, 2, 2.2));
    for (let i = 1; i < L.ribCount - 1; i++) {
        const ang = -L.halfSpreadRad + (i / (L.ribCount - 1)) * (2 * L.halfSpreadRad);
        const xStagger = (i % 2 === 0 ? 1 : -1) * 0.0042 * S;

        const rib = makeMesh(`fan_inner_rib_${i}`, innerRibGeo, matWood);
        rib.rotation.x = ang;
        rib.position.set(xStagger, L.pinY + (innerRibLen * 0.5) * Math.cos(ang), (innerRibLen * 0.5) * Math.sin(ang));
        animGroup.add(rib);

        const ferr = makeMesh(`fan_inner_ferrule_${i}`, ferruleGeo, matBrass);
        ferr.rotation.x = ang;
        ferr.position.set(xStagger, L.pinY + (L.rLeafInner - 0.014 * S) * Math.cos(ang), (L.rLeafInner - 0.014 * S) * Math.sin(ang));
        animGroup.add(ferr);
    }
    innerRibGeo.dispose();
    ferruleGeo.dispose();

    // Painted 512px Traditional Medallion Artwork mounted cleanly on both +X and -X faces
    const motifMat = makeCanvasDecal('mat_fan_motif', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = pal.motifBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.motifInk;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r - 14, 0, Math.PI * 2);
        ctx2d.stroke();

        // Stylized rising sun / moon disc
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - r * 0.14, r * 0.34, 0, Math.PI * 2);
        ctx2d.fill();

        // Stylized layered cloud & wave bands
        ctx2d.fillStyle = pal.leaf;
        for (const [wx, wy, wr] of [[-0.36, 0.30, 0.20], [0, 0.24, 0.24], [0.36, 0.30, 0.20], [-0.22, 0.44, 0.22], [0.22, 0.44, 0.22]]) {
            ctx2d.beginPath();
            ctx2d.arc(cx + wx * r, cy + wy * r, wr * r, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.motifInk;
        ctx2d.lineWidth = 7;
        for (const [wx, wy, wr] of [[-0.24, 0.36, 0.15], [0.24, 0.36, 0.15], [0, 0.32, 0.18]]) {
            ctx2d.beginPath();
            ctx2d.arc(cx + wx * r, cy + wy * r, wr * r, Math.PI * 1.15, Math.PI * 1.85);
            ctx2d.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.65, metalness: 0.10, clipCircle: true });

    const leafYMin = L.rLeafInner * Math.cos(L.halfSpreadRad);
    const leafYMax = L.rLeafOuter + 0.009 * S;
    const decalCenterY = (L.rLeafInner + L.rLeafOuter) * 0.5;
    const decalOffsetV = decalCenterY - (leafYMin + leafYMax) * 0.5;
    const decalDiam = Math.min((L.rLeafOuter - L.rLeafInner) * 0.62, 2 * L.rLeafInner * Math.sin(L.halfSpreadRad) * 0.82);

    mountSurfaceDecal('fan_motif_front', fanLeafMesh, motifMat, [decalDiam, decalDiam], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, decalOffsetV], parent: animGroup
    });
    mountSurfaceDecal('fan_motif_back', fanLeafMesh, motifMat, [decalDiam, decalDiam], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, decalOffsetV], parent: animGroup
    });

    // Layer 5: Optional Brass Loop, Silk Knot & 3-Bone Skinned Tassel
    if (hasTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.005 * S, 6, 12);
        const ringMesh = markNamedPart(makeMesh('fan_tassel_ring', ringGeo, matBrass));
        ringMesh.position.set(0, L.pinY - L.rPin - L.rRing * 0.65, 0);
        animGroup.add(ringMesh);
        ringGeo.dispose();

        const knotY = L.pinY - L.rPin - L.rRing * 1.55;
        const knotGeo = makeLatheProfile([
            [0, -0.018 * S], [0.015 * S, -0.014 * S], [0.020 * S, 0],
            [0.015 * S, 0.014 * S], [0, 0.018 * S]
        ], 12);
        const knotMesh = markNamedPart(makeMesh('fan_tassel_knot', knotGeo, matTassel));
        knotMesh.position.set(0, knotY, 0);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, knotY - 0.010 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('fan_tassel_ribbon', [
            [0, 0, 0], [0.006 * S, -0.068 * S, -0.008 * S], [0.012 * S, -0.138 * S, -0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.pinY + L.rLeafOuter + 0.018 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_fan_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
// Asset: bamboo_fighting_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi martial bamboo bo staff with bronze lotus ferrules, jade spirit core, monk rings & skinned tassel.

export const meta = {
    id: 'bamboo_fighting_staff',
    name: 'Bamboo Fighting Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'staff', 'bo_staff', 'bamboo', 'martial_arts', 'monk', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.44, max: 1.92, step: 0.08 },
        hasTassel: { type: 'boolean', group: 'structure', default: true },
        hasMonkRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jade Monk Bo Staff', values: { rarity: 'epic', accentColor: '', staffLength: 1.72, hasTassel: true, hasMonkRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Training Cane', values: { rarity: 'rare', accentColor: '', staffLength: 1.44, hasTassel: false, hasMonkRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grandmaster Iron-Cap Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.92, hasTassel: true, hasMonkRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spirit-Jade Night Staff', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.76, hasTassel: true, hasMonkRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wanderer Silk-Tassel Staff', values: { rarity: 'legendary', accentColor: '#FF9E2C', staffLength: 1.64, hasTassel: true, hasMonkRings: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['monk_bamboo_hat', 'jade_lotus_lantern', 'martial_training_dummy', 'scroll_case_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.44, 1.92, 1.72);
    const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
    const hasMonkRings = options.hasMonkRings !== undefined ? Boolean(options.hasMonkRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, hasTassel, hasMonkRings, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { bamboo: '#6B8E42', node: '#475F2A', metal: '#9AA8B5', iron: '#3A414A', grip: '#4E3624', tassel: '#2F6FD6', leaf: '#56A846', glow: '#38D996' },
        epic: { bamboo: '#5E883E', node: '#3C5926', metal: '#C99B49', iron: '#343B44', grip: '#5A3A22', tassel: '#C93B4B', leaf: '#4FA444', glow: '#2EE59D' },
        legendary: { bamboo: '#9A8240', node: '#645122', metal: '#D4A24C', iron: '#2E343D', grip: '#4A2B1D', tassel: '#D63E4A', leaf: '#62AF48', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = staffLength * 0.5 * S;
    const midY = -0.10 * S;
    const shaftBotY = midY - halfSpan + 0.11 * S;
    const shaftTopY = midY + halfSpan - 0.16 * S;
    const tasselHang = Math.min(0.148, 0.132 * S);

    const L = strictLayout({
        S,
        midY,
        shaftBotY,
        shaftTopY,
        shaftSpan: shaftTopY - shaftBotY,
        rShaft: 0.024 * S,
        rNode: 0.032 * S,
        rFerrule: 0.044 * S,
        rCrown: 0.056 * S,
        gripMainY: 0,
        gripOffhandY: -0.26 * S,
        medallionY: 0.155 * S,
        coreY: shaftTopY + 0.155 * S,
        topTipY: shaftTopY + 0.228 * S,
        ringCollarY: shaftTopY - 0.045 * S,
        tasselAnchorY: shaftTopY - 0.015 * S,
        tasselHang
    });

    const matBamboo = makeMat('mat_staff_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.50, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matNode = makeMat('mat_staff_node', 'wood_natural', {
        color: pal.node, roughness: 0.72, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_staff_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_staff_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matTassel = makeMat('mat_staff_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeaf = makeMat('mat_staff_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matGem = makeMat('mat_staff_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_bamboo) matByName.mat_staff_bamboo.color.set(p.bamboo);
        if (matByName.mat_staff_node) matByName.mat_staff_node.color.set(p.node);
        if (matByName.mat_staff_metal) matByName.mat_staff_metal.color.set(p.metal);
        if (matByName.mat_staff_iron) matByName.mat_staff_iron.color.set(p.iron);
        if (matByName.mat_staff_grip) matByName.mat_staff_grip.color.set(p.grip);
        if (matByName.mat_staff_tassel) matByName.mat_staff_tassel.color.set(p.tassel);
        if (matByName.mat_staff_leaf) matByName.mat_staff_leaf.color.set(p.leaf);
        if (matByName.mat_staff_gem) {
            matByName.mat_staff_gem.color.set(g);
            setDayEmissive(matByName.mat_staff_gem, g, 0.30);
            setNightEmissive(matByName.mat_staff_gem, g, 1.45);
        }
    });

    // 1. Primary Sculpted Bamboo Culm (segmented internodes with organic waisting & chunky node swells)
    const nodeFracs = [0.12, 0.27, 0.43, 0.59, 0.74, 0.88];
    const culmPts = [[0, L.shaftBotY - 0.01 * S], [L.rShaft * 0.94, L.shaftBotY - 0.01 * S]];
    const segSamples = 36;
    for (let i = 0; i <= segSamples; i++) {
        const u = i / segSamples;
        const y = L.shaftBotY + u * L.shaftSpan;
        let swell = 0;
        for (const nf of nodeFracs) {
            const d = Math.abs(u - nf);
            if (d < 0.045) swell = Math.max(swell, Math.cos((d / 0.045) * Math.PI * 0.5) * 0.0055 * S);
        }
        const taper = 1.0 + 0.08 * Math.sin(u * Math.PI);
        culmPts.push([L.rShaft * taper + swell, y]);
    }
    culmPts.push([L.rShaft * 0.94, L.shaftTopY + 0.01 * S], [0, L.shaftTopY + 0.01 * S]);
    const culmGeo = makeLatheProfile(culmPts, 16);
    const culmMesh = markNamedPart(makeMesh('staff_bamboo_culm', culmGeo, matBamboo));
    animGroup.add(culmMesh);
    culmGeo.dispose();

    // 2. Sculpted Toasted Bamboo Node Rings
    const nodeGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rShaft * 0.92, -0.014 * S],
        [L.rNode * 0.98, -0.007 * S], [L.rNode * 1.04, 0],
        [L.rNode * 0.98, 0.007 * S], [L.rShaft * 0.92, 0.014 * S], [0, 0.014 * S]
    ], 16);
    for (let i = 0; i < nodeFracs.length; i++) {
        const ny = L.shaftBotY + nodeFracs[i] * L.shaftSpan;
        const nodeMesh = makeMesh(`staff_node_ring_${i + 1}`, nodeGeo, matNode);
        nodeMesh.position.set(0, ny, 0);
        animGroup.add(nodeMesh);
    }
    nodeGeo.dispose();

    // 3. Ergonomic Spiral Leather Wraps (Main Grip at y=0 & Offhand Grip at y=-0.26*S)
    const wrapMainGeo = wrapRibbonOnSurface(L.rShaft * 1.08, -0.105 * S, 0.105 * S, {
        turns: 5.5, samples: 68, thickness: 0.0055 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
    });
    const wrapMain = markNamedPart(makeMesh('staff_grip_wrap_main', wrapMainGeo, matGrip));
    animGroup.add(wrapMain);
    wrapMainGeo.dispose();

    const wrapOffGeo = wrapRibbonOnSurface(L.rShaft * 1.07, L.gripOffhandY - 0.088 * S, L.gripOffhandY + 0.088 * S, {
        turns: 4.5, samples: 56, thickness: 0.0055 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
    });
    const wrapOff = markNamedPart(makeMesh('staff_grip_wrap_offhand', wrapOffGeo, matGrip));
    animGroup.add(wrapOff);
    wrapOffGeo.dispose();

    // 4. Sculpted Bronze Grip Bolsters & Medallion Collar with Martial Seal Decal
    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rShaft * 0.96, -0.022 * S],
        [L.rNode * 1.16, -0.012 * S], [L.rNode * 1.24, 0],
        [L.rNode * 1.16, 0.012 * S], [L.rShaft * 0.96, 0.022 * S], [0, 0.022 * S]
    ], 16), 0.12);
    const bolsterYs = [
        ['staff_grip_bolster_top', 0.112 * S],
        ['staff_grip_bolster_mid', -0.132 * S],
        ['staff_grip_bolster_bot', L.gripOffhandY - 0.098 * S]
    ];
    for (const [bName, by] of bolsterYs) {
        const bm = markNamedPart(makeMesh(bName, bolsterGeo, matMetal));
        bm.position.set(0, by, 0);
        animGroup.add(bm);
    }
    bolsterGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.068 * S, 0.064 * S, 0.012 * S, 2, 2.45), 0.12);
    const medMesh = markNamedPart(makeMesh('staff_medallion_collar', medGeo, matIron));
    medMesh.position.set(0, L.medallionY, 0);
    animGroup.add(medMesh);
    medGeo.dispose();

    const sealDecalMat = makeCanvasDecal('mat_staff_seal_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.34, w * 0.10, h * 0.22, -0.25, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.58, h * 0.62, w * 0.09, h * 0.20, 0.45, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.32, h * 0.72);
        ctx2d.lineTo(w * 0.68, h * 0.28);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('staff_seal_emblem_f', medMesh, sealDecalMat, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('staff_seal_emblem_b', medMesh, sealDecalMat, [0.044 * S, 0.044 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Heavy Flared Bronze Top Lotus Ferrule, Guard Petals & Floating Jade Core
    const topFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032 * S], [L.rShaft * 0.96, -0.032 * S],
        [L.rFerrule * 0.78, -0.016 * S], [L.rFerrule * 0.88, 0.015 * S],
        [L.rFerrule * 1.18, 0.052 * S], [L.rFerrule * 1.24, 0.072 * S],
        [L.rFerrule * 0.96, 0.090 * S], [0, 0.092 * S]
    ], 16), 0.14);
    const topFerrule = markNamedPart(makeMesh('staff_top_ferrule', topFerruleGeo, matMetal));
    topFerrule.position.set(0, L.shaftTopY, 0);
    animGroup.add(topFerrule);
    topFerruleGeo.dispose();

    const petalPtsR = [
        [0.018 * S, 0], [0.048 * S, 0.012 * S], [L.rCrown * 1.16, 0.058 * S],
        [L.rCrown * 1.02, 0.118 * S], [0.022 * S, 0.142 * S], [0.036 * S, 0.088 * S], [0.024 * S, 0.032 * S]
    ];
    const petalPtsL = petalPtsR.slice().reverse().map(([u, v]) => [-u, v]);
    const petalGeoF = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPtsR, 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const petalGeoB = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPtsL, 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const crownPetalF = markNamedPart(makeMesh('staff_crown_petal_f', petalGeoF, matMetal));
    crownPetalF.position.set(0, L.shaftTopY + 0.072 * S, 0);
    animGroup.add(crownPetalF);
    const crownPetalB = markNamedPart(makeMesh('staff_crown_petal_b', petalGeoB, matMetal));
    crownPetalB.position.set(0, L.shaftTopY + 0.072 * S, 0);
    animGroup.add(crownPetalB);
    petalGeoF.dispose();
    petalGeoB.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    corePivot.add(makeMesh('staff_core_jade_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 6. Heavy Counterweight Bottom Bronze Ferrule & Strike Stud
    const botFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.032 * S], [L.rShaft * 0.96, 0.032 * S],
        [L.rFerrule * 0.84, 0.010 * S], [L.rFerrule * 1.08, -0.032 * S],
        [L.rFerrule * 1.12, -0.064 * S], [L.rFerrule * 0.72, -0.098 * S],
        [0, -0.106 * S]
    ], 16), 0.14);
    const botFerrule = markNamedPart(makeMesh('staff_bot_ferrule', botFerruleGeo, matMetal));
    botFerrule.position.set(0, L.shaftBotY, 0);
    animGroup.add(botFerrule);
    botFerruleGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.012 * S], [0.024 * S, 0.012 * S], [0.022 * S, -0.008 * S], [0.012 * S, -0.024 * S], [0, -0.028 * S]
    ], 12), 0.12);
    const botStud = markNamedPart(makeMesh('staff_bot_strike_stud', studGeo, matIron));
    botStud.position.set(0, L.shaftBotY - 0.102 * S, 0);
    animGroup.add(botStud);
    studGeo.dispose();

    // 7. Chunky Domed Iron Rivets Around Both Ferrules
    const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rxTop = Math.cos(ang) * (L.rFerrule * 1.02);
        const rzTop = Math.sin(ang) * (L.rFerrule * 1.02);
        const rTop = makeMesh(`staff_rivet_top_${i + 1}`, rivetGeo, matIron);
        rTop.position.set(rxTop, L.shaftTopY + 0.036 * S, rzTop);
        animGroup.add(rTop);

        const rxBot = Math.cos(ang) * (L.rFerrule * 1.04);
        const rzBot = Math.sin(ang) * (L.rFerrule * 1.04);
        const rBot = makeMesh(`staff_rivet_bot_${i + 1}`, rivetGeo, matIron);
        rBot.position.set(rxBot, L.shaftBotY - 0.044 * S, rzBot);
        animGroup.add(rBot);
    }
    rivetGeo.dispose();

    // 8. Asymmetric Bamboo Leaf Sprig Sprouting From Upper Node
    const leafY = L.shaftBotY + nodeFracs[4] * L.shaftSpan;
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.026 * S, 0.014 * S], [0.072 * S, 0.018 * S],
        [0.118 * S, 0.004 * S], [0.070 * S, -0.014 * S], [0.022 * S, -0.010 * S]
    ], 0.007 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.10);

    const twigGeo = makeRoundedBox(0.012 * S, 0.034 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const leafTwig = makeMesh('staff_leaf_twig', twigGeo, matNode);
    leafTwig.position.set(-L.rNode * 0.88, leafY + 0.012 * S, 0.008 * S);
    leafTwig.rotation.set(0.18, 0, 0.42);
    animGroup.add(leafTwig);
    twigGeo.dispose();

    const leaf1 = markNamedPart(makeMesh('staff_bamboo_leaf_1', leafGeo, matLeaf));
    leaf1.position.set(-L.rNode * 0.92, leafY + 0.016 * S, 0.012 * S);
    leaf1.rotation.set(-0.34, -0.68, 0.28);
    animGroup.add(leaf1);

    const leaf2 = makeMesh('staff_bamboo_leaf_2', leafGeo, matLeaf);
    leaf2.position.set(-L.rNode * 0.86, leafY + 0.004 * S, -0.006 * S);
    leaf2.rotation.set(0.42, -1.15, -0.22);
    leaf2.scale.set(0.82, 0.82, 0.82);
    animGroup.add(leaf2);
    leafGeo.dispose();

    // 9. Optional Monk Shaking Rattle Rings (ring_1_pivot)
    if (hasMonkRings) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringCollarY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.016 * S], [L.rShaft * 0.96, -0.016 * S],
            [L.rFerrule * 0.98, -0.008 * S], [L.rFerrule * 1.06, 0],
            [L.rFerrule * 0.98, 0.008 * S], [L.rShaft * 0.96, 0.016 * S], [0, 0.016 * S]
        ], 16), 0.12);
        ringPivot.add(makeMesh('staff_ring_collar', collarGeo, matIron));
        collarGeo.dispose();

        const monkRingGeo = new THREE.TorusGeometry(0.036 * S, 0.0065 * S, 8, 18);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3;
            const mr = makeMesh(`staff_monk_ring_${i + 1}`, monkRingGeo, matMetal);
            mr.position.set(Math.cos(ang) * (L.rFerrule * 1.18), -0.018 * S, Math.sin(ang) * (L.rFerrule * 1.18));
            mr.rotation.set(0.32, -ang + Math.PI * 0.5, 0.14);
            ringPivot.add(mr);
        }
        monkRingGeo.dispose();
    }

    // 10. Optional Martial Silk Tassel (Skinned 3-Bone Ribbon Chain <= 0.16m)
    if (hasTassel) {
        const eyeGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const eyelet = makeMesh('staff_tassel_eyelet', eyeGeo, matMetal);
        eyelet.position.set(L.rFerrule * 0.96, L.tasselAnchorY, 0);
        eyelet.rotation.y = Math.PI * 0.5;
        animGroup.add(eyelet);
        eyeGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
        const knot = makeMesh('staff_tassel_knot', knotGeo, matTassel);
        knot.position.set(L.rFerrule * 1.12, L.tasselAnchorY - 0.012 * S, 0);
        animGroup.add(knot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [L.rFerrule * 1.12, L.tasselAnchorY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('staff_silk_tassel', [
            [0, 0, 0],
            [0.010 * S, -L.tasselHang * 0.52, -0.008 * S],
            [0.018 * S, -L.tasselHang, -0.014 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.gripOffhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.topTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
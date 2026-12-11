// Asset: bamboo_bo_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi martial bamboo bo staff with sculpted nodes, brass ferrules, spirit rings, and skinned tassel.
export const meta = {
    id: 'bamboo_bo_staff',
    name: 'Bamboo Bo Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'staff', 'bo_staff', 'bamboo', 'monk', 'martial_arts', 'east_asian', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.75, min: 1.50, max: 1.95, step: 0.05 },
        capWidth: { type: 'number', group: 'proportion', default: 0.11, min: 0.08, max: 0.15, step: 0.01 },
        ornamentStyle: { type: 'select', group: 'structure', default: 'monk_rings', options: ['minimal', 'tassel_only', 'monk_rings'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jade Temple Bo Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.75, capWidth: 0.11, ornamentStyle: 'monk_rings', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Bamboo Pole', values: { rarity: 'rare', accentColor: '', staffLength: 1.50, capWidth: 0.08, ornamentStyle: 'minimal', nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Abbot Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.95, capWidth: 0.15, ornamentStyle: 'monk_rings', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Spirit Staff', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.80, capWidth: 0.12, ornamentStyle: 'monk_rings', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wandering Monk Staff', values: { rarity: 'epic', accentColor: '#FF9E2C', staffLength: 1.65, capWidth: 0.13, ornamentStyle: 'tassel_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_monk', 'jade_dragon_glaive', 'temple_stone_lantern', 'woven_bamboo_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.50, 1.95, 1.75);
    const capWidth = clamp(options.capWidth, 0.08, 0.15, 0.11);
    const ornamentStyle = pick(options.ornamentStyle, ['minimal', 'tassel_only', 'monk_rings'], 'monk_rings');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, capWidth, ornamentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { bamboo: '#74A84E', node: '#4C7332', brass: '#B69A64', core: '#323842', grip: '#5A3A22', tassel: '#2F6FD6', leaf: '#4E9A42', glow: '#3EE6A8' },
        epic: { bamboo: '#C9A255', node: '#8A6628', brass: '#9E8AB8', core: '#2A2736', grip: '#422B24', tassel: '#A371F7', leaf: '#56A846', glow: '#00E5FF' },
        legendary: { bamboo: '#86B654', node: '#52782E', brass: '#D4A24C', core: '#2E333B', grip: '#5A3A22', tassel: '#C93B4B', leaf: '#3B8C5A', glow: '#4DF2A6' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTassel = ornamentStyle === 'tassel_only' || ornamentStyle === 'monk_rings';
    const hasMonkRings = ornamentStyle === 'monk_rings';
    const halfLen = staffLength * 0.5 * S;
    const upperCapBaseY = halfLen - 0.22 * S;
    const lowerCapBaseY = -halfLen + 0.20 * S;
    const hoopApexY = hasMonkRings ? halfLen + 0.145 * S : halfLen + 0.048 * S;

    const L = strictLayout({
        S,
        halfLen,
        rShaft: 0.024 * S,
        rNode: 0.031 * S,
        rCap: capWidth * 0.5 * S,
        capW: capWidth * S,
        capThickX: 0.064 * S,
        mainGripHalf: 0.135 * S,
        offhandY: -0.295 * S,
        offhandHalf: 0.072 * S,
        upperCapBaseY,
        lowerCapBaseY,
        upperCoreY: upperCapBaseY + 0.115 * S,
        lowerPommelY: -halfLen - 0.025 * S,
        tipY: hoopApexY,
        rRivet: 0.0085 * S
    });

    const matBamboo = makeMat('mat_staff_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.66, metalness: 0.02, microKind: 'wood' });
    const matNode = makeMat('mat_staff_node', 'wood_natural', { color: pal.node, roughness: 0.76, metalness: 0.02, microKind: 'bark' });
    const matBrass = makeMat('mat_staff_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matCore = makeMat('mat_staff_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_staff_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeaf = makeMat('mat_staff_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.58, metalness: 0.02 });
    const matJade = makeMat('mat_staff_jade', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_bamboo) matByName.mat_staff_bamboo.color.set(p.bamboo);
        if (matByName.mat_staff_node) matByName.mat_staff_node.color.set(p.node);
        if (matByName.mat_staff_brass) matByName.mat_staff_brass.color.set(p.brass);
        if (matByName.mat_staff_tassel) matByName.mat_staff_tassel.color.set(p.tassel);
        if (matByName.mat_staff_leaf) matByName.mat_staff_leaf.color.set(p.leaf);
        if (matByName.mat_staff_jade) {
            matByName.mat_staff_jade.color.set(g);
            setDayEmissive(matByName.mat_staff_jade, g, 0.35);
            setNightEmissive(matByName.mat_staff_jade, g, 1.45);
        }
    });

    // 1. Primary sculpted bamboo culm shaft with organic internode waisting & node swells
    const nodeFracs = [-0.66, -0.44, -0.20, 0.20, 0.44, 0.66];
    const shaftPairs = [[0, L.lowerCapBaseY + 0.015 * S], [L.rShaft * 0.96, L.lowerCapBaseY + 0.015 * S]];
    const spanY = (L.upperCapBaseY - 0.015 * S) - (L.lowerCapBaseY + 0.015 * S);
    const sampleCount = 36;
    for (let i = 0; i <= sampleCount; i++) {
        const u = i / sampleCount;
        const y = (L.lowerCapBaseY + 0.015 * S) + u * spanY;
        const frac = y / L.halfLen;
        let swell = 0;
        for (const nf of nodeFracs) {
            const dist = Math.abs(frac - nf);
            if (dist < 0.045) swell = Math.max(swell, Math.cos((dist / 0.045) * Math.PI * 0.5) * 0.0042 * S);
        }
        const internodeDip = -0.0018 * S * Math.sin(u * Math.PI * 6);
        const endTaper = 1.0 + 0.08 * Math.abs(frac);
        shaftPairs.push([L.rShaft * endTaper + swell + internodeDip, y]);
    }
    shaftPairs.push([0, L.upperCapBaseY - 0.015 * S]);
    const shaftGeo = makeLatheProfile(shaftPairs, 16);
    animGroup.add(markNamedPart(makeMesh('bamboo_shaft_main', shaftGeo, matBamboo)));
    shaftGeo.dispose();

    // 2. Sculpted dark bamboo node collars with subtle organic micro-tilt
    const nodeBandGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rNode * 0.92, -0.012 * S], [L.rNode, -0.003 * S],
        [L.rNode * 0.96, 0.003 * S], [L.rNode * 1.03, 0.009 * S], [L.rNode * 0.90, 0.014 * S], [0, 0.014 * S]
    ], 14);
    for (let i = 0; i < nodeFracs.length; i++) {
        const ny = nodeFracs[i] * L.halfLen;
        const nMesh = makeMesh(`bamboo_node_band_${i + 1}`, nodeBandGeo, matNode);
        nMesh.position.set(0, ny, 0);
        nMesh.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI, (rand() - 0.5) * 0.05);
        animGroup.add(nMesh);
    }
    nodeBandGeo.dispose();

    // 3. Ergonomic main grip (centered strictly at y = 0) & offhand martial wrap
    const mainWrapGeo = wrapRibbonOnSurface(L.rShaft + 0.0025 * S, -L.mainGripHalf, L.mainGripHalf, {
        turns: 7, samples: 52, thickness: 0.0075 * S, width: 0.022 * S, embed: 0.0025 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_main_wrap', mainWrapGeo, matGrip)));
    mainWrapGeo.dispose();

    const gripCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rShaft * 1.18, -0.016 * S], [L.rShaft * 1.48, -0.007 * S],
        [L.rShaft * 1.48, 0.007 * S], [L.rShaft * 1.18, 0.016 * S], [0, 0.016 * S]
    ], 14), 0.12);
    for (const [tag, cy] of [
        ['main_top', L.mainGripHalf + 0.008 * S],
        ['main_bot', -L.mainGripHalf - 0.008 * S],
        ['offhand_top', L.offhandY + L.offhandHalf + 0.006 * S],
        ['offhand_bot', L.offhandY - L.offhandHalf - 0.006 * S]
    ]) {
        const cMesh = makeMesh(`grip_collar_${tag}`, gripCollarGeo, matBrass);
        cMesh.position.set(0, cy, 0);
        animGroup.add(cMesh);
    }
    gripCollarGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft + 0.0025 * S, L.offhandY - L.offhandHalf, L.offhandY + L.offhandHalf, {
        turns: 4, samples: 32, thickness: 0.0068 * S, width: 0.020 * S, embed: 0.0025 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_offhand_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    // 4. Upper sculpted striking ferrule, scalloped brass guard flange, core cage & jade spirit core
    const upperCoreGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.15, 0], [L.rCap * 0.72, 0.045 * S],
        [L.rCap * 0.78, 0.165 * S], [L.rCap * 0.56, 0.215 * S], [0, 0.215 * S]
    ], 14);
    const upperCore = markNamedPart(makeMesh('upper_ferrule_core', upperCoreGeo, matCore));
    upperCore.position.set(0, L.upperCapBaseY, 0);
    animGroup.add(upperCore);
    upperCoreGeo.dispose();

    const hwU = L.capW * 0.62;
    const upperFlangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hwU * 0.72, 0], [-hwU, 0.036 * S], [-hwU * 0.88, 0.145 * S],
        [-hwU * 0.58, 0.195 * S], [0, 0.215 * S], [hwU * 0.58, 0.195 * S],
        [hwU * 0.88, 0.145 * S], [hwU, 0.036 * S], [hwU * 0.72, 0]
    ], L.capThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.14);
    const upperFlange = markNamedPart(makeMesh('upper_ferrule_flange', upperFlangeGeo, matBrass));
    upperFlange.position.set(0, L.upperCapBaseY + 0.012 * S, 0);
    animGroup.add(upperFlange);
    upperFlangeGeo.dispose();

    const upperCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCap * 0.96, 0], [L.rCap * 1.08, 0.022 * S],
        [L.rCap * 0.86, 0.056 * S], [L.rCap * 0.42, 0.076 * S], [0, 0.082 * S]
    ], 12), 0.14);
    const upperCrown = markNamedPart(makeMesh('upper_crown_cap', upperCrownGeo, matBrass));
    upperCrown.position.set(0, L.upperCapBaseY + 0.190 * S, 0);
    animGroup.add(upperCrown);
    upperCrownGeo.dispose();

    // Carved seal medallion decal on unobstructed +X face of upper flange
    const sealMat = makeCanvasDecal('mat_staff_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        for (let k = 0; k < 4; k++) {
            const a = k * Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.20, h * 0.5 + Math.sin(a) * h * 0.20);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.34, h * 0.5 + Math.sin(a) * h * 0.34);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('upper_ferrule_seal', upperFlange, sealMat, [L.capW * 0.52, L.capW * 0.52], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.02 * S], parent: animGroup
    });

    // Floating jade energy core inside brass spirit-cage arches at upper ferrule
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.upperCoreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const jadeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    corePivot.add(makeMesh('staff_core_gem', jadeGeo, matJade, false));
    jadeGeo.dispose();

    const cageArchGeo = makeTaperedTube([
        [0, -0.048 * S, 0], [0.036 * S, -0.022 * S, 0], [0.042 * S, 0, 0], [0.036 * S, 0.022 * S, 0], [0, 0.048 * S, 0]
    ], [0.007 * S, 0.0085 * S, 0.009 * S, 0.0085 * S, 0.007 * S], 14, 8, { profile: 'd_trim' });
    for (const sx of [-1, 1]) {
        const arch = makeMesh(`core_cage_arch_${sx > 0 ? 'l' : 'r'}`, cageArchGeo, matBrass);
        arch.position.set(0, L.upperCoreY, 0);
        arch.rotation.y = sx > 0 ? 0 : Math.PI;
        animGroup.add(arch);
    }
    cageArchGeo.dispose();

    // 5. Lower sculpted counterweight ferrule & domed pommel
    const lowerCoreGeo = makeLatheProfile([
        [0, -0.215 * S], [L.rCap * 0.54, -0.215 * S], [L.rCap * 0.74, -0.155 * S],
        [L.rCap * 0.68, -0.045 * S], [L.rShaft * 1.15, 0], [0, 0]
    ], 14);
    const lowerCore = markNamedPart(makeMesh('lower_ferrule_core', lowerCoreGeo, matCore));
    lowerCore.position.set(0, L.lowerCapBaseY, 0);
    animGroup.add(lowerCore);
    lowerCoreGeo.dispose();

    const hwL = L.capW * 0.54;
    const lowerFlangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hwL * 0.68, 0], [-hwL * 0.92, -0.036 * S], [-hwL * 0.84, -0.135 * S],
        [-hwL * 0.55, -0.185 * S], [0, -0.205 * S], [hwL * 0.55, -0.185 * S],
        [hwL * 0.84, -0.135 * S], [hwL * 0.92, -0.036 * S], [hwL * 0.68, 0]
    ], L.capThickX * 0.92, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const lowerFlange = markNamedPart(makeMesh('lower_ferrule_flange', lowerFlangeGeo, matBrass));
    lowerFlange.position.set(0, L.lowerCapBaseY - 0.010 * S, 0);
    animGroup.add(lowerFlange);
    lowerFlangeGeo.dispose();

    const lowerPommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.072 * S], [L.rCap * 0.46, -0.064 * S], [L.rCap * 0.88, -0.034 * S],
        [L.rCap * 0.94, -0.008 * S], [L.rCap * 0.78, 0.012 * S], [0, 0.012 * S]
    ], 12), 0.14);
    const lowerPommel = markNamedPart(makeMesh('lower_pommel_cap', lowerPommelGeo, matBrass));
    lowerPommel.position.set(0, L.lowerCapBaseY - 0.180 * S, 0);
    animGroup.add(lowerPommel);
    lowerPommelGeo.dispose();

    // Chunky domed rivets on upper & lower ferrules (front/back & left/right for 4-view polish)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const uRiv = makeMesh(`upper_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matCore);
            uRiv.position.set(sx * (L.capThickX * 0.48), L.upperCapBaseY + 0.056 * S, sz * (hwU * 0.56));
            animGroup.add(uRiv);
            const lRiv = makeMesh(`lower_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matCore);
            lRiv.position.set(sx * (L.capThickX * 0.44), L.lowerCapBaseY - 0.054 * S, sz * (hwL * 0.54));
            animGroup.add(lRiv);
        }
    }
    rivetGeo.dispose();

    // 6. Optional Structure: Khakkhara-style brass spirit hoop + animated rattling rings (monk_rings)
    if (hasMonkRings) {
        const hoopBaseY = L.upperCapBaseY + 0.232 * S;
        const hoopW = L.capW * 0.78;
        const hoopH = 0.165 * S;
        const hoopPts = [
            [0, hoopBaseY - 0.018 * S, -0.014 * S],
            [0, hoopBaseY + hoopH * 0.28, -hoopW],
            [0, hoopBaseY + hoopH * 0.72, -hoopW * 0.86],
            [0, hoopBaseY + hoopH, 0],
            [0, hoopBaseY + hoopH * 0.72, hoopW * 0.86],
            [0, hoopBaseY + hoopH * 0.28, hoopW],
            [0, hoopBaseY - 0.018 * S, 0.014 * S]
        ];
        const hoopGeo = bakeConvexEdgeHighlight(makeTaperedTube(hoopPts, [
            0.011 * S, 0.012 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.012 * S, 0.011 * S
        ], 24, 10, { profile: 'round' }), 0.14);
        animGroup.add(markNamedPart(makeMesh('monk_spirit_hoop', hoopGeo, matBrass)));
        hoopGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.044 * S, 0.030 * S, 0.010 * S, 2, 2.5), 0.12);
        const finial = makeMesh('monk_hoop_finial', finialGeo, matBrass);
        finial.position.set(0, hoopBaseY + hoopH + 0.014 * S, 0);
        animGroup.add(finial);
        finialGeo.dispose();

        const spiritRingGeo = new THREE.TorusGeometry(0.028 * S, 0.0065 * S, 8, 16);
        const ringConfigs = [
            { name: 'ring_1_pivot', zSign: 1, yOff: hoopH * 0.48 },
            { name: 'ring_2_pivot', zSign: -1, yOff: hoopH * 0.48 }
        ];
        for (const rc of ringConfigs) {
            const rPivot = markNamedPart(mountPivotAtLocal(rc.name, animGroup, [0, hoopBaseY + rc.yOff, rc.zSign * hoopW * 0.92], {
                role: 'vfx_spinner', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-28, 28] },
                idleMotion: { swayAmpDeg: 10, swayHz: 1.3 }
            }));
            const rOuter = makeMesh(`${rc.name}_ring_a`, spiritRingGeo, matBrass);
            rOuter.position.set(0, -0.022 * S, rc.zSign * 0.012 * S);
            rOuter.rotation.y = Math.PI * 0.5;
            rPivot.add(rOuter);
            const rInner = makeMesh(`${rc.name}_ring_b`, spiritRingGeo, matBrass);
            rInner.position.set(0, -0.034 * S, rc.zSign * 0.004 * S);
            rInner.rotation.y = Math.PI * 0.35;
            rPivot.add(rInner);
        }
        spiritRingGeo.dispose();
    }

    // 7. Optional Structure: Asymmetric sprouting bamboo leaf cluster & skinned silk pommel tassel
    if (hasTassel) {
        const sproutNodeY = nodeFracs[4] * L.halfLen;
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.024 * S, 0.026 * S], [0.018 * S, 0.072 * S], [0, 0.112 * S],
            [-0.018 * S, 0.072 * S], [-0.024 * S, 0.026 * S]
        ], 0.006 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.10);
        const leafAngles = [
            { rx: 0.48, ry: 0.42, rz: -0.62, sc: 1.0 },
            { rx: 0.32, ry: 0.95, rz: -0.82, sc: 0.84 },
            { rx: 0.62, ry: -0.15, rz: -0.46, sc: 0.72 }
        ];
        for (let i = 0; i < leafAngles.length; i++) {
            const la = leafAngles[i];
            const lf = makeMesh(`bamboo_sprout_leaf_${i + 1}`, leafGeo, matLeaf);
            lf.position.set(L.rNode * 0.72, sproutNodeY + 0.006 * S, 0.010 * S);
            lf.rotation.set(la.rx, la.ry, la.rz);
            lf.scale.setScalar(la.sc);
            animGroup.add(lf);
        }
        leafGeo.dispose();

        const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('staff_pommel_ring', pommelRingGeo, matBrass);
        pommelRing.position.set(0, L.lowerPommelY - 0.016 * S, 0);
        animGroup.add(pommelRing);
        pommelRingGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
        const jadeBead = makeMesh('tassel_jade_bead', beadGeo, matJade, false);
        jadeBead.position.set(0, L.lowerPommelY - 0.032 * S, 0);
        animGroup.add(jadeBead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.lowerPommelY - 0.034 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('staff_silk_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
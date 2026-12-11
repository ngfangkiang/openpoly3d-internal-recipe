// Asset: jade_bamboo_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi martial bamboo bo-staff with sculpted culm nodes, spiral leather wraps,
// flared lotus bronze collar, asymmetric bamboo leaf sprout, orbiting halo/monk rings, and jade core.
export const meta = {
    id: 'jade_bamboo_staff',
    name: 'Jade Bamboo Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'staff', 'bamboo', 'monk', 'mage', 'east_asian', 'fantasy', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.75, min: 1.45, max: 1.95, step: 0.05 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.42, step: 0.03 },
        crownStyle: { type: 'select', group: 'structure', default: 'lotus_halo', options: ['twin_crescent', 'lotus_halo', 'monk_rings'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jade Lotus Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.75, crownWidth: 0.32, crownStyle: 'lotus_halo', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Traveler Bo Staff', values: { rarity: 'rare', accentColor: '', staffLength: 1.45, crownWidth: 0.24, crownStyle: 'twin_crescent', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial Monk Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.95, crownWidth: 0.42, crownStyle: 'monk_rings', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Spirit Staff', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.80, crownWidth: 0.34, crownStyle: 'lotus_halo', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Khakkhara Abbott Staff', values: { rarity: 'epic', accentColor: '#FF9E2C', staffLength: 1.65, crownWidth: 0.38, crownStyle: 'monk_rings', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['jade_monk_hero', 'lotus_spirit_lantern', 'bamboo_straw_hat', 'imperial_tea_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeTaperedTube, makeSkinnedTube,
        wrapRibbonOnSurface, makeVolumetricShellPair, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.45, 1.95, 1.75);
    const crownWidth = clamp(options.crownWidth, 0.24, 0.42, 0.32);
    const crownStyle = pick(options.crownStyle, ['twin_crescent', 'lotus_halo', 'monk_rings'], 'lotus_halo');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownWidth, crownStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { bamboo: '#5E9A54', node: '#3E6E3B', brass: '#B6C0CC', iron: '#3A414A', grip: '#5A3A22', leaf: '#4FA84B', tassel: '#2F6FD6', glow: '#38E5A8' },
        epic: { bamboo: '#4B826E', node: '#2F594C', brass: '#C49A52', iron: '#2C313A', grip: '#422C34', leaf: '#3D9E7A', tassel: '#A33B5C', glow: '#00E5FF' },
        legendary: { bamboo: '#6FA848', node: '#47722E', brass: '#D4A24C', iron: '#353B44', grip: '#5E3820', leaf: '#56B84C', tassel: '#C93B4B', glow: '#32E89B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = staffLength * S;
    const shaftBotY = -totalH * 0.41;
    const shaftTopY = totalH * 0.38;
    const crownY = shaftTopY - 0.015 * S;
    const crownH = totalH * 0.21;
    const L = strictLayout({
        S, totalH, shaftBotY, shaftTopY, crownY, crownH,
        rShaft: 0.024 * S, rNode: 0.033 * S, rCollar: 0.044 * S,
        rCore: 0.048 * S, rHaloRing: crownWidth * 0.46 * S, rFerrule: 0.036 * S,
        crownW: crownWidth * S, crownThickX: 0.056 * S,
        coreY: crownY + crownH * 0.56,
        ferruleBotY: shaftBotY - 0.072 * S,
        offhandY: -0.30 * S,
        tipY: crownY + crownH + 0.05 * S
    });

    const matBamboo = makeMat('mat_staff_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.64, metalness: 0.03, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matNode = makeMat('mat_staff_node', 'wood_natural', {
        color: pal.node, roughness: 0.74, metalness: 0.03, microKind: 'bark'
    });
    const matBrass = makeMat('mat_staff_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_staff_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matLeaf = makeMat('mat_staff_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.44, metalness: 0.04
    });
    const matTassel = makeMat('mat_staff_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matJade = makeMat('mat_staff_jade', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    registerMaterialEffect(matJade, { pulseHz: 1.4, pulseAmpRange: [0.82, 1.18] });

    const matHalo = makeMat('mat_staff_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.44 : 0.24, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_bamboo) matByName.mat_staff_bamboo.color.set(p.bamboo);
        if (matByName.mat_staff_node) matByName.mat_staff_node.color.set(p.node);
        if (matByName.mat_staff_brass) matByName.mat_staff_brass.color.set(p.brass);
        if (matByName.mat_staff_leaf) matByName.mat_staff_leaf.color.set(p.leaf);
        if (matByName.mat_staff_tassel) matByName.mat_staff_tassel.color.set(p.tassel);
        if (matByName.mat_staff_jade) {
            matByName.mat_staff_jade.color.set(g);
            setDayEmissive(matByName.mat_staff_jade, g, 0.38);
            setNightEmissive(matByName.mat_staff_jade, g, 1.50);
        }
        if (matByName.mat_staff_halo) {
            matByName.mat_staff_halo.color.set(g);
            matByName.mat_staff_halo.opacity = applied.nightMode ? 0.44 : 0.24;
            setDayEmissive(matByName.mat_staff_halo, g, 0.22);
            setNightEmissive(matByName.mat_staff_halo, g, 0.95);
        }
    });

    // 1. Primary Bamboo Culm Shaft with 6 pronounced nodes
    const shaftSpan = L.shaftTopY - L.shaftBotY;
    const nodeFracs = [0.14, 0.30, 0.48, 0.66, 0.82, 0.93];
    const shaftPts = [[0, L.shaftBotY], [L.rShaft * 0.96, L.shaftBotY]];
    let prevY = L.shaftBotY;
    for (let i = 0; i < nodeFracs.length; i++) {
        const ny = L.shaftBotY + shaftSpan * nodeFracs[i];
        const midY = (prevY + ny) * 0.5;
        const taper = 0.94 + nodeFracs[i] * 0.16;
        const rMid = L.rShaft * taper * 0.92;
        const rLip = L.rNode * taper;
        shaftPts.push([rMid, midY]);
        shaftPts.push([L.rShaft * taper * 1.04, ny - 0.016 * S]);
        shaftPts.push([rLip, ny - 0.005 * S]);
        shaftPts.push([L.rShaft * taper * 0.98, ny]);
        shaftPts.push([rLip * 0.96, ny + 0.006 * S]);
        shaftPts.push([L.rShaft * taper * 1.02, ny + 0.016 * S]);
        prevY = ny;
    }
    shaftPts.push([L.rShaft * 1.12, L.shaftTopY], [0, L.shaftTopY]);
    const shaftGeo = makeLatheProfile(shaftPts, 16);
    const shaftMesh = markNamedPart(makeMesh('staff_bamboo_shaft', shaftGeo, matBamboo));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Accent dark node rings on upper & lower visible culm joints
    const nodeRingGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rNode * 1.08, -0.008 * S], [L.rNode * 1.14, 0],
        [L.rNode * 1.08, 0.008 * S], [0, 0.008 * S]
    ], 14);
    for (const idx of [0, 3, 4]) {
        const ny = L.shaftBotY + shaftSpan * nodeFracs[idx];
        const nRing = makeMesh(`staff_culm_ring_${idx}`, nodeRingGeo, matNode);
        nRing.position.set(0, ny, 0);
        animGroup.add(nRing);
    }
    nodeRingGeo.dispose();

    // 2. Ergonomic Spiral Leather Wraps (Main Grip at y=0 + Offhand Grip at y=-0.30*S)
    const gripBands = [
        { tag: 'main', y0: -0.105 * S, y1: 0.105 * S, turns: 6 },
        { tag: 'offhand', y0: L.offhandY - 0.085 * S, y1: L.offhandY + 0.085 * S, turns: 5 }
    ];
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rShaft * 1.24, -0.018 * S], [L.rShaft * 1.38, -0.008 * S],
        [L.rShaft * 1.38, 0.008 * S], [L.rShaft * 1.24, 0.018 * S], [0, 0.018 * S]
    ], 14), 0.12);
    for (const band of gripBands) {
        const wrapGeo = wrapRibbonOnSurface(L.rShaft * 1.06, band.y0, band.y1, {
            turns: band.turns, samples: 44, thickness: 0.007 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
        });
        animGroup.add(markNamedPart(makeMesh(`staff_grip_wrap_${band.tag}`, wrapGeo, matGrip)));
        wrapGeo.dispose();

        const cTop = makeMesh(`staff_grip_collar_${band.tag}_top`, collarGeo, matBrass);
        cTop.position.set(0, band.y1 + 0.012 * S, 0);
        animGroup.add(cTop);
        const cBot = makeMesh(`staff_grip_collar_${band.tag}_bot`, collarGeo, matBrass);
        cBot.position.set(0, band.y0 - 0.012 * S, 0);
        animGroup.add(cBot);
    }
    collarGeo.dispose();

    // 3. Weighted Brass Bottom Ferrule & Counterweight Cap
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.ferruleBotY], [L.rFerrule * 0.45, L.ferruleBotY + 0.012 * S],
        [L.rFerrule * 1.05, L.shaftBotY - 0.022 * S], [L.rFerrule * 0.92, L.shaftBotY + 0.015 * S],
        [L.rFerrule * 1.12, L.shaftBotY + 0.038 * S], [L.rShaft * 1.10, L.shaftBotY + 0.056 * S],
        [0, L.shaftBotY + 0.056 * S]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('staff_pommel_ferrule', ferruleGeo, matBrass)));
    ferruleGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.ferruleBotY - 0.016 * S], [L.rFerrule * 0.62, L.ferruleBotY - 0.002 * S],
        [L.rFerrule * 0.70, L.ferruleBotY + 0.018 * S], [0, L.ferruleBotY + 0.018 * S]
    ], 12), 0.12);
    animGroup.add(makeMesh('staff_pommel_cap', capGeo, matIron));
    capGeo.dispose();

    // 4. Oversized Lotus Bronze Crown Collar + Seal Plaque + Decals
    const lotusGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.crownY - 0.045 * S], [L.rShaft * 1.20, L.crownY - 0.045 * S],
        [L.rCollar * 1.18, L.crownY - 0.015 * S], [L.rCollar * 0.96, L.crownY + 0.010 * S],
        [L.rCollar * 1.32, L.crownY + 0.036 * S], [L.rCollar * 1.02, L.crownY + 0.058 * S],
        [0, L.crownY + 0.058 * S]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('staff_crown_lotus', lotusGeo, matBrass)));
    lotusGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 1.24, 0.092 * S, 0.105 * S, 0.014 * S, 2, 2.5), 0.12);
    const plaqueMesh = markNamedPart(makeMesh('staff_crown_plaque', plaqueGeo, matIron));
    plaqueMesh.position.set(0, L.crownY + 0.058 * S, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const sealMat = makeCanvasDecal('mat_staff_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.moveTo(w * 0.30, h * 0.38);
        ctx2d.lineTo(w * 0.70, h * 0.38);
        ctx2d.moveTo(w * 0.32, h * 0.62);
        ctx2d.lineTo(w * 0.68, h * 0.62);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('staff_seal_l', plaqueMesh, sealMat, [0.068 * S, 0.068 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('staff_seal_r', plaqueMesh, sealMat, [0.068 * S, 0.068 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Sculpted Swept Crescent Cradle Prongs (+Z / -Z Silhouette)
    const hw = L.crownW * 0.5;
    const ch = L.crownH;
    const buildProng = (sgn) => {
        const pts = [
            [sgn * 0.022 * S, 0.02 * S],
            [sgn * hw * 0.74, 0.035 * S],
            [sgn * hw, ch * 0.46],
            [sgn * hw * 0.86, ch * 0.90],
            [sgn * hw * 0.44, ch * 1.04],
            [sgn * hw * 0.34, ch * 0.92],
            [sgn * hw * 0.68, ch * 0.78],
            [sgn * hw * 0.76, ch * 0.46],
            [sgn * hw * 0.52, 0.10 * S],
            [sgn * 0.018 * S, 0.085 * S]
        ];
        if (sgn < 0) pts.reverse();
        const geo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.crownThickX * 0.72, 0.010 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.16);
        const mesh = markNamedPart(makeMesh(`staff_crown_prong_${sgn > 0 ? 'f' : 'b'}`, geo, matBrass));
        mesh.position.set(0, L.crownY + 0.042 * S, 0);
        animGroup.add(mesh);
        geo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 0.88, 0.042 * S, 0.044 * S, 0.010 * S, 2, 2.5), 0.14);
        const fin = makeMesh(`staff_prong_finial_${sgn > 0 ? 'f' : 'b'}`, finGeo, matIron);
        fin.position.set(0, L.crownY + 0.042 * S + ch * 0.46, sgn * (hw * 0.96));
        animGroup.add(fin);
        finGeo.dispose();
    };
    buildProng(1);
    buildProng(-1);

    // Chunky Domed Rivets on Collar & Ferrule
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`staff_collar_rivet_${i + 1}`, rivetGeo, matIron);
        riv.position.set(Math.cos(ang) * L.rCollar * 1.18, L.crownY - 0.014 * S, Math.sin(ang) * L.rCollar * 1.18);
        animGroup.add(riv);
    }
    for (const sz of [-1, 1]) {
        const fRiv = makeMesh(`staff_ferrule_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
        fRiv.position.set(0, L.shaftBotY + 0.036 * S, sz * L.rFerrule * 1.08);
        animGroup.add(fRiv);
    }
    rivetGeo.dispose();

    // 6. Asymmetric Hero Focal Accent: Living Bamboo Twig & 3 Vinyl Leaves
    const sproutY = L.shaftBotY + shaftSpan * nodeFracs[4];
    const twigGeo = makeTaperedTube([
        [0, 0, 0], [0.038 * S, 0.046 * S, 0.022 * S], [0.088 * S, 0.105 * S, 0.038 * S]
    ], [0.008 * S, 0.006 * S, 0.004 * S], 10, 8);
    const twigMesh = markNamedPart(makeMesh('staff_bamboo_twig', twigGeo, matNode));
    twigMesh.position.set(L.rShaft * 0.72, sproutY, 0.008 * S);
    animGroup.add(twigMesh);
    twigGeo.dispose();

    const leafPts = [[0, 0], [0.024 * S, 0.038 * S], [0.020 * S, 0.095 * S], [0, 0.135 * S], [-0.020 * S, 0.095 * S], [-0.024 * S, 0.038 * S]];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.008 * S, 0.003 * S, {
        axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.10);
    const leafCfgs = [
        { pos: [0.044 * S, 0.052 * S, 0.026 * S], rot: [0.22 + (rand() - 0.5) * 0.06, 0.45, -0.82] },
        { pos: [0.082 * S, 0.098 * S, 0.036 * S], rot: [-0.18 + (rand() - 0.5) * 0.06, 0.25, -0.45] },
        { pos: [0.068 * S, 0.082 * S, 0.032 * S], rot: [0.35 + (rand() - 0.5) * 0.06, -0.52, -1.12] }
    ];
    for (let i = 0; i < leafCfgs.length; i++) {
        const cfg = leafCfgs[i];
        const leaf = makeMesh(`staff_bamboo_leaf_${i + 1}`, leafGeo, matLeaf);
        leaf.position.set(L.rShaft * 0.72 + cfg.pos[0], sproutY + cfg.pos[1], 0.008 * S + cfg.pos[2]);
        leaf.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    // 7. Floating Faceted Jade Spirit Core under core_pivot (with Volumetric Halo)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 1.2 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    const volCore = makeVolumetricShellPair('staff_jade_core', gemGeo, matJade, matHalo, {
        coreScale: 0.84, gltfSafeOpaqueCore: true
    });
    volCore.coreMesh.userData.allowFloat = true;
    volCore.haloMesh.userData.allowFloat = true;
    corePivot.add(volCore.group);
    gemGeo.dispose();

    // 8. Structure Variants: Orbital Lotus Halo Ring OR Khakkhara Monk Jingle Rings
    if (crownStyle === 'lotus_halo') {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: -14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOff = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0, 0.22, 0] });
        const haloGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHaloRing * 0.62, 0.010 * S, 8, 24), 0.14);
        haloGeo.rotateY(Math.PI * 0.5);
        const haloMesh = makeMesh('staff_halo_ring', haloGeo, matBrass);
        haloMesh.userData.allowFloat = true;
        ringOff.add(haloMesh);
        haloGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const bead = makeMesh(`staff_halo_bead_${i + 1}`, beadGeo, matJade, false);
            bead.position.set(0, Math.sin(ang) * L.rHaloRing * 0.62, Math.cos(ang) * L.rHaloRing * 0.62);
            bead.userData.allowFloat = true;
            ringOff.add(bead);
        }
        beadGeo.dispose();
    } else if (crownStyle === 'monk_rings') {
        const jingleGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.032 * S, 0.007 * S, 8, 16), 0.14);
        jingleGeo.rotateY(Math.PI * 0.5);
        for (const sz of [-1, 1]) {
            for (let k = 0; k < 2; k++) {
                const jRing = makeMesh(`staff_monk_ring_${sz > 0 ? 'f' : 'b'}_${k + 1}`, jingleGeo, matBrass);
                jRing.position.set(0, L.crownY + 0.042 * S + ch * (0.34 + k * 0.34), sz * (hw * (0.90 - k * 0.06)));
                animGroup.add(jRing);
            }
        }
        jingleGeo.dispose();
    }

    // 9. Skinned Pommel Silk Tassel (on lotus_halo & monk_rings; omitted on compact twin_crescent)
    if (crownStyle !== 'twin_crescent') {
        const pRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('staff_pommel_ring', pRingGeo, matBrass);
        pommelRing.position.set(0, L.ferruleBotY - 0.024 * S, 0);
        animGroup.add(pommelRing);
        pRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.ferruleBotY - 0.030 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tLen = Math.min(0.148, 0.132 * S);
        const tassel = makeSkinnedTube('staff_pommel_tassel', [
            [0, 0, 0], [0.008 * S, -tLen * 0.48, -0.010 * S], [0.014 * S, -tLen, -0.014 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 10. Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
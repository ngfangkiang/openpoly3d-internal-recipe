// Asset: stylized_leaf_rake | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed vinyl_chibi leaf rake with fanned spring-steel tines, riveted yoke, wrapped grips, and optional lanyard + autumn leaves.
// Rig: handheld_showcase (grip-center at [0,0,0], +Y toward rake head, +Z curved raking edge).

export const meta = {
    id: 'stylized_leaf_rake',
    name: 'Stylized Leaf Rake',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_tool', 'two_handed_optional', 'garden_raking'],
    sceneTags: ['tool', 'rake', 'leaf_rake', 'garden', 'farm', 'autumn', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_harvest', options: ['autumn_harvest', 'emerald_garden', 'iron_orchard'] },
        handleLength: { type: 'number', group: 'proportion', default: 1.24, min: 1.04, max: 1.44, step: 0.08 },
        fanWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.60, step: 0.06 },
        tineCount: { type: 'number', group: 'structure', default: 11, min: 7, max: 15, step: 2 },
        hasCordAndLeaves: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Harvest Rake', values: { colorway: 'autumn_harvest', handleLength: 1.24, fanWidth: 0.48, tineCount: 11, hasCordAndLeaves: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Handy Shrub Rake', values: { colorway: 'emerald_garden', handleLength: 1.04, fanWidth: 0.36, tineCount: 7, hasCordAndLeaves: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Orchard Wide Rake', values: { colorway: 'autumn_harvest', handleLength: 1.44, fanWidth: 0.60, tineCount: 15, hasCordAndLeaves: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Firefly Dusk Rake', values: { colorway: 'iron_orchard', handleLength: 1.28, fanWidth: 0.48, tineCount: 11, hasCordAndLeaves: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Narrow Lawn Rake', values: { colorway: 'emerald_garden', handleLength: 1.16, fanWidth: 0.42, tineCount: 9, hasCordAndLeaves: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_garden_shovel', 'cozy_wooden_wheelbarrow', 'autumn_leaf_pile_scatter', 'rustic_watering_can'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, inferEquipmentRoleProfile,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_harvest', 'emerald_garden', 'iron_orchard'], 'autumn_harvest');
    const handleLength = clamp(options.handleLength, 1.04, 1.44, 1.24);
    const fanWidth = clamp(options.fanWidth, 0.36, 0.60, 0.48);
    const tineCountRaw = clampInt(options.tineCount, 7, 15, 11);
    const tineCount = tineCountRaw % 2 === 0 ? Math.min(15, tineCountRaw + 1) : tineCountRaw;
    const hasCordAndLeaves = options.hasCordAndLeaves !== undefined ? Boolean(options.hasCordAndLeaves) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, handleLength, fanWidth, tineCount, hasCordAndLeaves, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        autumn_harvest: {
            wood: '#A67242',
            grip: '#5A3A22',
            tine: '#C46838',
            iron: '#3D444E',
            brass: '#D4A24C',
            leafA: '#D95338',
            leafB: '#E69F2E',
            cord: '#7A4C2A',
            glow: '#FF9E2C'
        },
        emerald_garden: {
            wood: '#B07D4B',
            grip: '#3E5C45',
            tine: '#3B8C5A',
            iron: '#3A414A',
            brass: '#D8AB54',
            leafA: '#56A846',
            leafB: '#C98A32',
            cord: '#6E4726',
            glow: '#7CE868'
        },
        iron_orchard: {
            wood: '#7A5030',
            grip: '#3B3430',
            tine: '#8E9AA8',
            iron: '#2E343D',
            brass: '#C99642',
            leafA: '#C9443A',
            leafB: '#D98632',
            cord: '#5A3A22',
            glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_harvest;

    const handleLenS = handleLength * S;
    const shaftBotY = -handleLenS * 0.34;
    const shaftTopY = handleLenS * 0.66;
    const fanWS = fanWidth * S;
    const headLenS = 0.34 * S;

    const L = strictLayout({
        S,
        handleLen: handleLenS,
        shaftBotY,
        shaftTopY,
        offhandY: handleLenS * 0.24,
        rShaft: 0.022 * S,
        rGrip: 0.028 * S,
        rFerrule: 0.032 * S,
        rBrace: 0.0085 * S,
        rRivet: 0.009 * S,
        rRing: 0.022 * S,
        fanW: fanWS,
        headLen: headLenS,
        ferruleH: 0.13 * S,
        yokeY: shaftTopY + 0.09 * S,
        spreaderY: shaftTopY + 0.24 * S,
        tipY: shaftTopY + headLenS + 0.065 * S,
        tineCount,
        hasCordAndLeaves
    });

    const matWood = makeMat('mat_rake_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_rake_grip', 'secondary_trim', { color: pal.grip, roughness: 0.78, metalness: 0.03, microKind: 'leather' });
    const matTine = makeMat('mat_rake_tine', 'metal_hardware', { color: pal.tine, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.84 });
    const matIron = makeMat('mat_rake_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80 });
    const matBrass = makeMat('mat_rake_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCord = makeMat('mat_rake_cord', 'cloth_accent', { color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeafA = makeMat('mat_rake_leaf_a', 'cloth_accent', { color: pal.leafA, roughness: 0.60, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeafB = makeMat('mat_rake_leaf_b', 'cloth_accent', { color: pal.leafB, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_rake_gem', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_harvest;
        if (matByName.mat_rake_wood) matByName.mat_rake_wood.color.set(p.wood);
        if (matByName.mat_rake_grip) matByName.mat_rake_grip.color.set(p.grip);
        if (matByName.mat_rake_tine) matByName.mat_rake_tine.color.set(p.tine);
        if (matByName.mat_rake_iron) matByName.mat_rake_iron.color.set(p.iron);
        if (matByName.mat_rake_brass) matByName.mat_rake_brass.color.set(p.brass);
        if (matByName.mat_rake_cord) matByName.mat_rake_cord.color.set(p.cord);
        if (matByName.mat_rake_leaf_a) matByName.mat_rake_leaf_a.color.set(p.leafA);
        if (matByName.mat_rake_leaf_b) matByName.mat_rake_leaf_b.color.set(p.leafB);
        if (matByName.mat_rake_gem) {
            matByName.mat_rake_gem.color.set(p.glow);
            setDayEmissive(matByName.mat_rake_gem, p.glow, 0.22);
            setNightEmissive(matByName.mat_rake_gem, p.glow, 1.45);
        }
    });

    // 1. Sculpted Ash Wood Handle Shaft
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY - 0.025 * S],
        [L.rShaft * 1.32, L.shaftBotY - 0.020 * S],
        [L.rShaft * 1.42, L.shaftBotY + 0.012 * S],
        [L.rShaft * 1.06, L.shaftBotY + 0.055 * S],
        [L.rShaft * 1.02, -0.14 * S],
        [L.rShaft * 1.12, 0],
        [L.rShaft * 1.00, 0.16 * S],
        [L.rShaft * 0.96, L.offhandY],
        [L.rShaft * 0.94, L.shaftTopY - 0.06 * S],
        [L.rShaft * 1.06, L.shaftTopY + 0.02 * S],
        [0, L.shaftTopY + 0.03 * S]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('rake_handle_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Pommel brass cap & eyelet collar
    const pommelGeo = makeLatheProfile([
        [0, L.shaftBotY - 0.048 * S],
        [L.rShaft * 1.10, L.shaftBotY - 0.044 * S],
        [L.rShaft * 1.48, L.shaftBotY - 0.018 * S],
        [L.rShaft * 1.50, L.shaftBotY + 0.016 * S],
        [L.rShaft * 1.24, L.shaftBotY + 0.028 * S],
        [0, L.shaftBotY + 0.028 * S]
    ], 14);
    const pommelCap = markNamedPart(makeMesh('rake_pommel_cap', pommelGeo, matBrass));
    animGroup.add(pommelCap);
    pommelGeo.dispose();

    // Primary ergonomic leather grip centered at [0, 0, 0]
    const primaryGripGeo = makeLatheProfile([
        [0, -0.125 * S],
        [L.rGrip * 0.96, -0.120 * S],
        [L.rGrip * 1.04, -0.060 * S],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 1.04, 0.060 * S],
        [L.rGrip * 0.96, 0.120 * S],
        [0, 0.125 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('rake_grip_primary', primaryGripGeo, matGrip)));
    primaryGripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.02 + 0.06 * Math.cos((y / (0.12 * S)) * Math.PI * 0.5)),
        -0.112 * S, 0.112 * S,
        { turns: 4.5, samples: 44, thickness: 0.005 * S, width: 0.026 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    animGroup.add(makeMesh('rake_grip_spiral_wrap', wrapGeo, matCord));
    wrapGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rGrip * 1.14, -0.014 * S],
        [L.rGrip * 1.20, 0],
        [L.rGrip * 1.14, 0.014 * S],
        [0, 0.014 * S]
    ], 14);
    for (const [tag, cy] of [['bot', -0.128 * S], ['top', 0.128 * S], ['off_bot', L.offhandY - 0.095 * S], ['off_top', L.offhandY + 0.095 * S]]) {
        const collar = makeMesh(`rake_grip_collar_${tag}`, collarGeo, matBrass);
        collar.position.set(0, cy, 0);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    // Secondary two-handed grip sleeve at offhandY
    const offhandGripGeo = makeLatheProfile([
        [0, L.offhandY - 0.090 * S],
        [L.rGrip * 0.94, L.offhandY - 0.086 * S],
        [L.rGrip * 1.02, L.offhandY],
        [L.rGrip * 0.94, L.offhandY + 0.086 * S],
        [0, L.offhandY + 0.090 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('rake_grip_offhand', offhandGripGeo, matGrip)));
    offhandGripGeo.dispose();

    // 2. Riveted Metal Ferrule Socket & Stamped Crest Plate
    const ferruleGeo = makeLatheProfile([
        [0, L.shaftTopY - 0.055 * S],
        [L.rFerrule * 0.90, L.shaftTopY - 0.052 * S],
        [L.rFerrule * 1.04, L.shaftTopY - 0.015 * S],
        [L.rFerrule * 1.18, L.shaftTopY + 0.045 * S],
        [L.rFerrule * 1.32, L.shaftTopY + 0.082 * S],
        [0, L.shaftTopY + 0.085 * S]
    ], 14);
    const ferruleMesh = markNamedPart(makeMesh('rake_neck_ferrule', ferruleGeo, matIron));
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [idx, ry] of [L.shaftTopY - 0.022 * S, L.shaftTopY + 0.024 * S].entries()) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`ferrule_rivet_${idx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(0, ry, sz * (L.rFerrule * 0.98));
            animGroup.add(riv);
        }
    }

    // 3. Chunky Fan Yoke Plate, Twin Diagonal Brace Struts & Arched Spreader Bar
    const yokeHalfBot = L.rFerrule * 1.28;
    const yokeHalfTop = L.fanW * 0.24;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-yokeHalfBot, -0.022 * S],
        [yokeHalfBot, -0.022 * S],
        [yokeHalfTop, 0.088 * S],
        [yokeHalfTop * 0.72, 0.112 * S],
        [0, 0.102 * S],
        [-yokeHalfTop * 0.72, 0.112 * S],
        [-yokeHalfTop, 0.088 * S]
    ], 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const yokeMesh = markNamedPart(makeMesh('rake_head_yoke', yokeGeo, matIron));
    yokeMesh.position.set(0, L.yokeY, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    // Maker's badge plate + 256px canvas leaf emblem on yoke front (+Z)
    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.014 * S, 0.006 * S, 2, 2.5));
    const badgeMesh = markNamedPart(makeMesh('rake_yoke_badge', badgeGeo, matBrass));
    badgeMesh.position.set(0, L.yokeY + 0.044 * S, 0.020 * S);
    animGroup.add(badgeMesh);
    badgeGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_rake_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.glow;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.18);
        ctx2d.quadraticCurveTo(w * 0.80, h * 0.42, w * 0.50, h * 0.82);
        ctx2d.quadraticCurveTo(w * 0.20, h * 0.42, w * 0.50, h * 0.18);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.iron;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.28);
        ctx2d.lineTo(w * 0.50, h * 0.78);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('rake_badge_decal', badgeMesh, emblemMat, [0.052 * S, 0.044 * S], { face: '+z', surfaceOffset: 0.004 * S, parent: animGroup });

    // Energy core firefly charm gem under core_pivot on rear/crown of yoke
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yokeY + 0.044 * S, -0.024 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    corePivot.add(makeMesh('rake_charm_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Bowed heavy-duty spreader bar across fan width
    const spreaderPts = [];
    const spreadSteps = 9;
    for (let i = 0; i <= spreadSteps; i++) {
        const u = (i / spreadSteps) * 2 - 1;
        const sx = u * (L.fanW * 0.46);
        const sy = L.spreaderY - u * u * 0.026 * S;
        const sz = 0.008 * S + (1 - u * u) * 0.006 * S;
        spreaderPts.push([sx, sy, sz]);
    }
    const spreaderGeo = bakeConvexEdgeHighlight(makeTaperedTube(spreaderPts, 0.0135 * S, 16, 8, {
        profile: 'rect', aspect: 0.72, normalHint: [0, 0, 1]
    }), 0.12);
    const spreaderBar = markNamedPart(makeMesh('rake_spreader_bar', spreaderGeo, matIron));
    animGroup.add(spreaderBar);
    spreaderGeo.dispose();

    // Spreader bar brass end-caps and twin diagonal reinforcement braces
    for (const side of [-1, 1]) {
        const tag = side > 0 ? 'l' : 'r';
        const endX = side * L.fanW * 0.46;
        const endY = L.spreaderY - 0.026 * S;
        const capGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.026 * S, 0.007 * S, 2, 2.4);
        const cap = makeMesh(`rake_spreader_cap_${tag}`, capGeo, matBrass);
        cap.position.set(endX, endY, 0.008 * S);
        animGroup.add(cap);
        capGeo.dispose();

        makeStrutBetween(
            `rake_side_brace_${tag}`,
            [side * L.rFerrule * 0.85, L.shaftTopY + 0.032 * S, 0],
            [endX * 0.84, L.spreaderY - 0.018 * S, 0.008 * S],
            [L.rBrace * 1.15, L.rBrace * 0.95],
            matBrass,
            { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Central spring-tension clamp on spreader bar
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.034 * S, 0.008 * S, 2, 2.5));
    const clampMesh = markNamedPart(makeMesh('rake_spreader_clamp', clampGeo, matBrass));
    clampMesh.position.set(0, L.spreaderY, 0.014 * S);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    // 4. Individual Fan-Spread Spring-Steel Tines with Curved +Z Raking Hooks
    const leafAnchors = [];
    for (let i = 0; i < L.tineCount; i++) {
        const u = L.tineCount > 1 ? (i / (L.tineCount - 1)) * 2 - 1 : 0;
        const rootX = u * (yokeHalfTop * 0.72);
        const rootY = L.yokeY + 0.072 * S;
        const midX = u * (L.fanW * 0.43);
        const midY = L.spreaderY - u * u * 0.025 * S;
        const tipX = u * (L.fanW * 0.50);
        const tipTopY = L.shaftTopY + L.headLen - u * u * 0.032 * S;
        const hookEndY = tipTopY + 0.044 * S;
        const hookZ = 0.072 * S - Math.abs(u) * 0.010 * S;

        const tinePts = [
            [rootX, rootY, 0],
            [(rootX + midX) * 0.5, (rootY + midY) * 0.5, 0.004 * S],
            [midX, midY, 0.010 * S],
            [tipX * 0.96, (midY + tipTopY) * 0.52, 0.016 * S],
            [tipX, tipTopY, 0.028 * S],
            [tipX, hookEndY, hookZ]
        ];
        const tineGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            tinePts,
            [0.0068 * S, 0.0066 * S, 0.0065 * S, 0.0062 * S, 0.0058 * S, 0.0048 * S],
            12, 6,
            { profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1] }
        ), 0.12);
        animGroup.add(makeMesh(`rake_tine_${i + 1}`, tineGeo, matTine));
        tineGeo.dispose();

        if (i === 2 || i === L.tineCount - 2) {
            leafAnchors.push({ x: tipX * 0.97, y: (midY + tipTopY) * 0.56, z: 0.024 * S, u });
        }
    }

    // 5. Optional Hanging Loop + Skinned Lanyard Cord & Asymmetric Autumn Leaves
    if (L.hasCordAndLeaves) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.006 * S, 6, 12);
        const eyeRing = markNamedPart(makeMesh('rake_pommel_eyelet', ringGeo, matBrass));
        eyeRing.position.set(0, L.shaftBotY - 0.056 * S, 0);
        animGroup.add(eyeRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.shaftBotY - 0.068 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const cordRig = makeSkinnedTube('rake_hanging_cord', [
            [0, 0, 0],
            [0.010 * S, -0.055 * S, -0.008 * S],
            [0.016 * S, -0.125 * S, -0.014 * S]
        ], [0.009 * S, 0.011 * S, 0.007 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.45
        });
        for (const b of cordRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.036 * S],
            [0.022 * S, -0.016 * S],
            [0.036 * S, 0.006 * S],
            [0.018 * S, 0.016 * S],
            [0.024 * S, 0.038 * S],
            [0, 0.054 * S],
            [-0.024 * S, 0.038 * S],
            [-0.018 * S, 0.016 * S],
            [-0.036 * S, 0.006 * S],
            [-0.022 * S, -0.016 * S]
        ], 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);

        for (const [idx, anchor] of leafAnchors.entries()) {
            const leaf = markNamedPart(makeMesh(`rake_caught_leaf_${idx + 1}`, leafGeo, idx === 0 ? matLeafA : matLeafB));
            leaf.position.set(anchor.x, anchor.y, anchor.z);
            leaf.rotation.set(0.28, anchor.u * 0.35, idx === 0 ? -0.42 : 0.36);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    rivetGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0.055 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_rake_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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
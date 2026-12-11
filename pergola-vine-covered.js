// Asset: pergola_vine_covered | Pack: nature | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'pergola_vine_covered',
    name: 'Pergola Vine Covered',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_nature', 'night_glow', 'walkable_ground'],
    sceneTags: ['nature', 'structure', 'garden', 'pergola', 'vine', 'grapes', 'wood', 'cozy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_harvest', options: ['spring_blossom', 'summer_grape', 'autumn_harvest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        foliageSpread: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 2.8, step: 0.1 },
        hasPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Harvest Pergola', values: { colorway: 'autumn_harvest', accentColor: '', canopyTiers: 4, foliageSpread: 2.4, hasPlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Garden Corner', values: { colorway: 'spring_blossom', accentColor: '', canopyTiers: 2, foliageSpread: 2.0, hasPlinth: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Vineyard Archway', values: { colorway: 'summer_grape', accentColor: '', canopyTiers: 6, foliageSpread: 2.8, hasPlinth: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Enchanted Vineyard', values: { colorway: 'summer_grape', accentColor: '#3FB950', canopyTiers: 5, foliageSpread: 2.5, hasPlinth: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rustic Bare Pergola', values: { colorway: 'autumn_harvest', accentColor: '#FF9E2C', canopyTiers: 3, foliageSpread: 2.2, hasPlinth: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'golden_highland_ore_hex', 'golden_dungeon_arch_wall', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        makeBeveledExtrude, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spring_blossom', 'summer_grape', 'autumn_harvest'], 'autumn_harvest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyTiers = clampInt(options.canopyTiers, 2, 6, 4);
    const foliageSpread = clamp(options.foliageSpread, 2.0, 2.8, 2.4);
    const hasPlinth = options.hasPlinth !== undefined ? Boolean(options.hasPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, canopyTiers, foliageSpread, hasPlinth, nightMode, scale: S });

    // 60-30-10 Color Palettes representing organic growth stages
    const PALETTES = {
        spring_blossom: { wood: '#8E6743', vines: '#6B8E23', leaves: '#98FB98', fruit: '#FFB7C5', glow: '#FFC0CB' },
        summer_grape: { wood: '#6E4726', vines: '#4C7A34', leaves: '#3F7D20', fruit: '#5D2B8A', glow: '#AB72FF' },
        autumn_harvest: { wood: '#54361C', vines: '#82562E', leaves: '#CE933C', fruit: '#8A203E', glow: '#FFA500' }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_harvest;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Strict Layout sizing matching chibi visual weight guidelines
    const L = strictLayout({
        S,
        plinthW: 3.4 * S, plinthH: 0.18 * S, plinthD: 3.4 * S,
        postW: 0.18 * S, postH: 2.25 * S, postD: 0.18 * S,
        postDistX: 2.2 * S, postDistZ: 2.2 * S,
        beamW: 0.22 * S, beamH: 0.14 * S, beamL: 2.9 * S,
        slatW: 0.08 * S, slatH: 0.10 * S, slatL: 2.8 * S
    });

    // PBR Materials
    const matWood = makeMat('mat_perg_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matVines = makeMat('mat_perg_vines', 'wood_natural', { color: pal.vines, roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matLeaves = makeMat('mat_perg_leaves', 'primary_surface', { color: pal.leaves, roughness: 0.88, metalness: 0.02 });
    const matSoil = makeMat('mat_perg_soil', 'stone_mineral', { color: '#4E3A28', roughness: 0.90, metalness: 0.02 });
    const matStone = makeMat('mat_perg_stone', 'stone_mineral', { color: '#8A929C', roughness: 0.84, metalness: 0.03 });
    const matIron = makeMat('mat_perg_iron', 'metal_hardware', { color: '#32373F', roughness: 0.32, metalness: 0.55, hdrMetalness: 0.85 });
    
    // Fruit with beautiful emissive parameters
    const matFruit = makeMat('mat_perg_fruit', 'emissive_core', {
        color: pal.fruit, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    // Style updates
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_harvest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_perg_wood) matByName.mat_perg_wood.color.set(p.wood);
        if (matByName.mat_perg_vines) matByName.mat_perg_vines.color.set(p.vines);
        if (matByName.mat_perg_leaves) matByName.mat_perg_leaves.color.set(p.leaves);
        if (matByName.mat_perg_fruit) {
            matByName.mat_perg_fruit.color.set(p.fruit);
            setDayEmissive(matByName.mat_perg_fruit, g, 0.35);
            setNightEmissive(matByName.mat_perg_fruit, g, 1.65);
        }
    });

    // 1. Optional Rounded Stone Plinth
    let baseOffset = 0;
    if (hasPlinth) {
        const plinth = markNamedPart(makeMesh('pergola_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4), matStone));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);
        baseOffset = L.plinthH - 0.02 * S;
    }

    // 2. 4 Pillar Posts with Beveled Brackets
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.024 * S, 1, 2.5));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, L.postH + 0.06 * S, 0.24 * S, 0.012 * S, 1, 2.5));
    
    const halfX = L.postDistX * 0.5;
    const halfZ = L.postDistZ * 0.5;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const sideStr = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
            
            // Core pillar
            const post = makeMesh(`pergola_post_${sideStr}`, postGeo, matWood);
            post.position.set(sx * halfX, baseOffset + L.postH * 0.5, sz * halfZ);
            animGroup.add(post);

            // Metal anchor cuff at base (Pristine zero-floating rules)
            const cuff = makeMesh(`pergola_post_cuff_${sideStr}`, makeRoundedBox(L.postW + 0.04 * S, 0.14 * S, L.postD + 0.04 * S, 0.01 * S, 1, 2.5), matIron);
            cuff.position.set(sx * halfX, baseOffset + 0.07 * S, sz * halfZ);
            animGroup.add(cuff);

            // Decorative wood bracket details
            const bracket = makeMesh(`pergola_bracket_${sideStr}`, bracketGeo, matWood);
            bracket.position.set(sx * halfX, baseOffset + L.postH - 0.03 * S, sz * halfZ);
            animGroup.add(bracket);
        }
    }
    postGeo.dispose();
    bracketGeo.dispose();

    // 3. Overhead Beams Structure
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamL, 0.024 * S, 1, 2.5));
    
    // Main longitudinal beams running along Z
    const beamY = baseOffset + L.postH - L.beamH * 0.5;
    const b1 = makeMesh('pergola_beam_l', beamGeo, matWood);
    b1.position.set(-halfX, beamY, 0);
    const b2 = makeMesh('pergola_beam_r', beamGeo, matWood);
    b2.position.set(halfX, beamY, 0);
    animGroup.add(b1, b2);
    beamGeo.dispose();

    // Cross rafters running along X
    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamL, L.slatH, L.slatW, 0.016 * S, 1, 2.5));
    const rafterY = beamY + L.beamH * 0.5 + L.slatH * 0.5;
    const slatCount = 5;
    for (let i = 0; i < slatCount; i++) {
        const rZ = -L.postDistZ * 0.5 + (i / (slatCount - 1)) * L.postDistZ;
        const rafter = makeMesh(`pergola_rafter_${i + 1}`, rafterGeo, matWood);
        rafter.position.set(0, rafterY, rZ);
        animGroup.add(rafter);
    }
    rafterGeo.dispose();

    // 4. Vine Trunks Climbing Columns (Procedurally wrapping spiral tubes)
    const spiralPointsLeft = [];
    const spiralPointsRight = [];
    const vineHeightSteps = 16;
    for (let k = 0; k <= vineHeightSteps; k++) {
        const ratio = k / vineHeightSteps;
        const yVal = baseOffset + ratio * L.postH;
        const theta = ratio * Math.PI * 4; // 2 Full spirals
        const sprR = L.postW * 0.52 + 0.012 * S;

        // Spiral wrapping left post (front-left)
        const lx = -halfX + Math.cos(theta) * sprR;
        const lz = halfZ + Math.sin(theta) * sprR;
        spiralPointsLeft.push([lx, yVal, lz]);

        // Spiral wrapping right post (front-right)
        const rx = halfX + Math.cos(theta + Math.PI) * sprR; // offset spiral phase
        const rz = halfZ + Math.sin(theta + Math.PI) * sprR;
        spiralPointsRight.push([rx, yVal, rz]);
    }

    const vineRadiusArr = [];
    for (let j = 0; j <= vineHeightSteps; j++) {
        // Taper slightly as it climbs
        vineRadiusArr.push((0.026 - (j / vineHeightSteps) * 0.012) * S);
    }

    const vineTrunkL = makeMesh('pergola_vine_trunk_l', makeTaperedTube(spiralPointsLeft.map(p => new THREE.Vector3(...p)), vineRadiusArr, 16, 6), matVines);
    const vineTrunkR = makeMesh('pergola_vine_trunk_r', makeTaperedTube(spiralPointsRight.map(p => new THREE.Vector3(...p)), vineRadiusArr, 16, 6), matVines);
    animGroup.add(vineTrunkL, vineTrunkR);

    // 5. Overhead Foliage Canopies, Leaves & Grapes
    // Lush leafy domes
    const foliageGeo = makeSmoothBlob(0.38 * S * foliageSpread, { wSeg: 12, hSeg: 8, amp: 0.14 * S, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.25 });
    const leafClusterGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.06 * S });
    const grapeGeo = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.03 * S, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85 });

    // Place layered canopy layers across rafters
    for (let t = 0; t < canopyTiers; t++) {
        const canZ = -halfZ + (t / (canopyTiers - 1)) * L.postDistZ * 0.95;
        const canX = (rand() - 0.5) * 0.45 * S;
        
        const canopy = makeMesh(`pergola_foliage_canopy_${t + 1}`, foliageGeo, matLeaves);
        canopy.position.set(canX, rafterY + 0.22 * S, canZ);
        canopy.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
        animGroup.add(canopy);

        // Hanging details: Grape bunches & low leafy clumps
        if (t > 0 && t < canopyTiers) {
            // Hanging grape clusters
            const gX = canX + (rand() - 0.5) * 0.65 * S;
            const gZ = canZ + (rand() - 0.5) * 0.65 * S;
            const gY = rafterY - 0.26 * S - (t % 2) * 0.08 * S;

            const stem = makeMesh(`grape_stem_${t}`, makeRoundedBox(0.016 * S, 0.18 * S, 0.016 * S, 0.005 * S, 1, 2.4), matVines);
            stem.position.set(gX, gY + 0.08 * S, gZ);
            
            const cluster = makeMesh(`grape_bunch_${t}`, grapeGeo, matFruit, false);
            cluster.position.set(gX, gY, gZ);
            animGroup.add(stem, cluster);

            // Tiny organic secondary leaves hanging under rafters
            const hangingLeaf = makeMesh(`hanging_leaf_${t}`, leafClusterGeo, matLeaves);
            hangingLeaf.position.set(gX - 0.18 * S, gY + 0.14 * S, gZ + 0.12 * S);
            animGroup.add(hangingLeaf);
        }
    }
    foliageGeo.dispose();
    leafClusterGeo.dispose();
    grapeGeo.dispose();

    // 6. Base Planter Accents (Asymmetrical Ground Details)
    const barrelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.42 * S, 0.48 * S, 0.04 * S, 2, 2.4));
    const planter = makeMesh('planter_barrel_l', barrelGeo, matWood);
    planter.position.set(-halfX - 0.35 * S, baseOffset + 0.21 * S, halfZ + 0.15 * S);
    const planterSoil = makeMesh('planter_soil_l', makeRoundedBox(0.44 * S, 0.04 * S, 0.44 * S, 0.02 * S, 1, 2.4), matSoil);
    planterSoil.position.set(-halfX - 0.35 * S, baseOffset + 0.39 * S, halfZ + 0.15 * S);
    animGroup.add(planter, planterSoil);
    barrelGeo.dispose();

    const dirtPuffGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.05 * S });
    const pLeaf = makeMesh('planter_vine_leaves', dirtPuffGeo, matLeaves);
    pLeaf.position.set(-halfX - 0.35 * S, baseOffset + 0.46 * S, halfZ + 0.15 * S);
    animGroup.add(pLeaf);
    dirtPuffGeo.dispose();

    // Sockets and Colliders
    addSocket('front_entry', animGroup, [0, baseOffset, halfZ + 0.35 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addAutoCollider(animGroup, { name: 'col_pergola_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
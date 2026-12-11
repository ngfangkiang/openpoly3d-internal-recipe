// Asset: stylized_butcher_block | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center
// Description: Stylized, heavy-duty butcher block with a meat cleaver embedded and hanging sausages.

export const meta = {
    id: 'stylized_butcher_block',
    name: 'Stylized Butcher Chopping Block',
    pack: 'food_pack',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['crafting_outdoor_station', 'surface_placement'],
    sceneTags: ['kitchen', 'butcher', 'chopping_block', 'wood', 'food', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rustic_maple', options: ['rustic_maple', 'dark_mahogany', 'weathered_oak'] },
        cleaverState: { type: 'select', group: 'structure', default: 'embedded', options: ['embedded', 'absent', 'resting'] },
        hasSausages: { type: 'boolean', group: 'structure', default: true },
        blockWear: { type: 'number', group: 'proportion', default: 0.5, min: 0.1, max: 1.0, step: 0.1 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rustic Maple Butcher Block', values: { colorway: 'rustic_maple', cleaverState: 'embedded', hasSausages: true, blockWear: 0.5, scale: 1.0 } },
        compact_min: { label: 'Small Clean Chopping Block', values: { colorway: 'weathered_oak', cleaverState: 'resting', hasSausages: false, blockWear: 0.1, scale: 0.85 } },
        grand_max: { label: 'Heavy Mahogany Station', values: { colorway: 'dark_mahogany', cleaverState: 'embedded', hasSausages: true, blockWear: 0.9, scale: 1.15 } },
        night_or_state: { label: 'Haunted Tavern Block', values: { colorway: 'dark_mahogany', cleaverState: 'embedded', hasSausages: true, blockWear: 0.8, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Weathered Prep Block', values: { colorway: 'weathered_oak', cleaverState: 'absent', hasSausages: false, blockWear: 0.2, scale: 1.0 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'golden_loot_pickup', 'stylized_treasure_chest', 'golden_artisan_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rustic_maple', 'dark_mahogany', 'weathered_oak'], 'rustic_maple');
    const cleaverState = pick(options.cleaverState, ['embedded', 'absent', 'resting'], 'embedded');
    const hasSausages = options.hasSausages !== undefined ? Boolean(options.hasSausages) : true;
    const blockWear = clamp(options.blockWear, 0.1, 1.0, 0.5);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, cleaverState, hasSausages, blockWear, scale: S });

    const PALETTES = {
        rustic_maple: { wood_main: '#C38B53', wood_wear: '#E6C29E', iron: '#4B4F56', brass: '#CFA851', sausage: '#A34339' },
        dark_mahogany: { wood_main: '#652D1F', wood_wear: '#934C3D', iron: '#32363D', brass: '#AB8435', sausage: '#822D24' },
        weathered_oak: { wood_main: '#8F8F8F', wood_wear: '#CCCCCC', iron: '#5C626C', brass: '#E2BF7A', sausage: '#B55A4C' }
    };
    const pal = PALETTES[colorway] || PALETTES.rustic_maple;

    const L = strictLayout({
        S,
        blockW: 0.70 * S,
        blockH: 0.40 * S,
        blockD: 0.70 * S,
        legH: 0.45 * S,
        legRadius: 0.055 * S,
        apronH: 0.08 * S,
        totalH: 0.85 * S
    });

    // --- MATERIALS ---
    const matWoodMain = makeMat('mat_block_wood_main', 'wood_natural', { color: pal.wood_main, roughness: 0.78, metalness: 0.03 });
    const matWoodWear = makeMat('mat_block_wood_wear', 'wood_natural', { color: pal.wood_wear, roughness: 0.88, metalness: 0.02 });
    const matIron = makeMat('mat_block_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.85 });
    const matBrass = makeMat('mat_block_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matSausage = makeMat('mat_sausage', 'organic_skin', { color: pal.sausage, roughness: 0.48, metalness: 0.02, microKind: 'leather' });

    registerStyleUpdater((applied, { matByName }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rustic_maple;
        if (matByName.mat_block_wood_main) matByName.mat_block_wood_main.color.set(p.wood_main);
        if (matByName.mat_block_wood_wear) matByName.mat_block_wood_wear.color.set(p.wood_wear);
        if (matByName.mat_block_iron) matByName.mat_block_iron.color.set(p.iron);
        if (matByName.mat_block_brass) matByName.mat_block_brass.color.set(p.brass);
        if (matByName.mat_sausage) matByName.mat_sausage.color.set(p.sausage);
    });

    // --- BASE STRUCTURE ---
    const blockCenterY = L.legH + L.blockH * 0.5;
    const blockBody = markNamedPart(makeMesh('block_body', bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.03 * S, 3, 2.3)), matWoodMain));
    blockBody.position.set(0, blockCenterY, 0);
    animGroup.add(blockBody);

    // Wear/Chopping scoop detail
    const scoopW = L.blockW * 0.52;
    const scoopD = L.blockD * 0.52;
    const scoopH = 0.035 * S * blockWear;
    const chopScoop = makeMesh('block_chop_scoop', makeRoundedBox(scoopW, scoopH, scoopD, 0.02 * S, 2, 2.1), matWoodWear);
    chopScoop.position.set(0, L.legH + L.blockH - scoopH * 0.45, 0);
    animGroup.add(chopScoop);

    // Iron Band Wrapping the Block (Chunky pop aesthetic)
    const bandThick = 0.012 * S;
    const bandH = L.blockH * 0.18;
    const outerBand = makeMesh('block_iron_band', makeRoundedBox(L.blockW + bandThick * 2, bandH, L.blockD + bandThick * 2, 0.032 * S, 2, 2.1), matIron);
    outerBand.position.set(0, blockCenterY, 0);
    animGroup.add(outerBand);

    // Hardware Bolts on iron band corners
    const boltGeo = makeLatheProfile([[0.012 * S, 0], [0.012 * S, 0.008 * S], [0.006 * S, 0.014 * S], [0, 0.014 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.blockW * 0.5 + bandThick);
            const bz = sz * (L.blockD * 0.5 + bandThick);
            const bolt = makeMesh(`band_bolt_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(bx, blockCenterY, bz);
            bolt.rotation.set(0, (sx > 0 ? 0 : Math.PI) + (sz > 0 ? 0 : Math.PI * 0.5), 0);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // --- HEAVY FOUR-LEGGED FRAME ---
    const legGeo = makeLatheProfile([
        [L.legRadius * 0.85, 0],
        [L.legRadius * 1.05, L.legH * 0.35],
        [L.legRadius * 1.15, L.legH * 0.85],
        [L.legRadius * 1.0, L.legH],
        [0, L.legH]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.blockW * 0.5 - L.legRadius * 1.25);
            const lz = sz * (L.blockD * 0.5 - L.legRadius * 1.25);
            const leg = markNamedPart(makeMesh(`block_leg_${tag}`, legGeo, matWoodMain));
            leg.position.set(lx, 0, lz);
            // Angle the legs slightly outward for organic, stable structural look
            leg.rotation.set(sz * 0.07, 0, -sx * 0.07);
            animGroup.add(leg);
        }
        // Heavy wooden stretchers between legs
        const stretchY = L.legH * 0.32;
        makeStrutBetween(
            `block_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.blockW * 0.5 - L.legRadius * 1.25), stretchY, -L.blockD * 0.35],
            [sx * (L.blockW * 0.5 - L.legRadius * 1.25), stretchY, L.blockD * 0.35],
            0.024 * S,
            matWoodMain,
            { parent: animGroup, embed: 0.02 * S }
        );
    }
    legGeo.dispose();

    // --- MEAT CLEAVER DETAIL ---
    if (cleaverState !== 'absent') {
        const cleaverPivot = markNamedPart(mountPivotAtLocal('cleaver_pivot', animGroup, [0, 0, 0]));
        const cleaverOffset = makeOffsetGroup(cleaverPivot, 'cleaver_offset');

        // Cleaver blade
        const bladeW = 0.22 * S;
        const bladeH = 0.11 * S;
        const bladeD = 0.014 * S;
        const blade = makeMesh('cleaver_blade', bakeConvexEdgeHighlight(makeRoundedBox(bladeW, bladeH, bladeD, 0.005 * S, 2, 2.3)), matIron);

        // Cleaver handle
        const handleLength = 0.16 * S;
        const handleRadius = 0.015 * S;
        const handleGeo = makeLatheProfile([
            [handleRadius * 0.7, 0],
            [handleRadius * 1.0, handleLength * 0.5],
            [handleRadius * 0.8, handleLength],
            [0, handleLength]
        ], 8);
        const handle = makeMesh('cleaver_handle', handleGeo, matWoodMain);
        handle.rotation.z = -Math.PI * 0.45; // Oriented cleanly off blade rear
        handle.position.set(-bladeW * 0.5, bladeH * 0.3, 0);
        cleaverOffset.add(blade, handle);
        handleGeo.dispose();

        if (cleaverState === 'embedded') {
            // Chopped into center scoop
            cleaverPivot.position.set(0.04 * S, L.legH + L.blockH - 0.01 * S, 0.02 * S);
            cleaverOffset.rotation.set(0.12, -0.35, -0.18); // Tilted, aggressive chunk
        } else if (cleaverState === 'resting') {
            // Lying flat on surface
            cleaverPivot.position.set(-L.blockW * 0.18, L.legH + L.blockH + bladeD * 0.5, L.blockD * 0.16);
            cleaverOffset.rotation.set(Math.PI * 0.5, 0.42, 0);
        }
    }

    // --- ORGANIC HANGING SAUSAGES (Optional structure decoration) ---
    if (hasSausages) {
        // Sausage hook mounted to side apron
        const hookBaseY = blockCenterY;
        const hookX = L.blockW * 0.5;
        const hookZ = -L.blockD * 0.15;
        const hookBase = makeMesh('sausage_hook_base', makeRoundedBox(0.02 * S, 0.04 * S, 0.04 * S, 0.005 * S, 1, 2.1), matIron);
        hookBase.position.set(hookX + 0.005 * S, hookBaseY, hookZ);

        // Curving ring peg strut
        const peg = makeStrutBetween(
            'sausage_hook_peg',
            [hookX, hookBaseY, hookZ],
            [hookX + 0.08 * S, hookBaseY + 0.04 * S, hookZ],
            0.008 * S,
            matIron,
            { parent: animGroup }
        );

        // Multi-segment linked sausage loop hanging down organically
        const linkLength = 0.12 * S;
        const linkRadius = 0.018 * S;
        const sausageGeo = makeLatheProfile([
            [0, 0],
            [linkRadius * 0.8, linkLength * 0.1],
            [linkRadius * 1.0, linkLength * 0.5],
            [linkRadius * 0.8, linkLength * 0.9],
            [0, linkLength]
        ], 10);

        const sausageChainGroup = makeOffsetGroup(animGroup, 'sausage_chain_offset', { pos: [hookX + 0.07 * S, hookBaseY + 0.02 * S, hookZ] });

        const sausage1 = makeMesh('sausage_link_1', sausageGeo, matSausage);
        sausage1.rotation.set(0.1, 0, -1.85); // Swings downward off hook
        sausage1.position.set(0, 0, 0);

        const sausage2 = makeMesh('sausage_link_2', sausageGeo, matSausage);
        sausage2.rotation.set(-0.25, 0.15, -0.65);
        sausage2.position.set(linkLength * 0.92, -0.01 * S, 0); // Chain nested offset
        sausage1.add(sausage2);

        sausageChainGroup.add(sausage1);
        animGroup.add(hookBase);
        sausageGeo.dispose();
    }

    // --- AFFORDANCE SOCKETS ---
    addSocket('chopping_surface', animGroup, [0, L.legH + L.blockH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('sausage_hook_slot', animGroup, [L.blockW * 0.5, blockCenterY, -L.blockD * 0.15], [0, 0, 0], { accepts: ['pickup'] });

    // --- COLLIDERS ---
    addAutoCollider(animGroup, { name: 'col_block_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
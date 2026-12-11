// Asset: wooden_tavern_bench | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_tavern_bench',
    name: 'Wooden Tavern Bench',
    pack: 'medieval_kingdom',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ergonomic_seating', 'surface_placement'],
    sceneTags: ['bench', 'seating', 'furniture', 'tavern', 'wood', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dark_oak', options: ['dark_oak', 'rustic_pine', 'weathered_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.90, max: 1.50, step: 0.10 },
        hasCushion: { type: 'boolean', group: 'structure', default: false },
        woodGrainIntensity: { type: 'number', group: 'style', default: 0.5, min: 0.0, max: 1.0, step: 0.1 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tavern Oak Bench', values: { colorway: 'dark_oak', accentColor: '', widthSpan: 1.20, hasCushion: false, woodGrainIntensity: 0.5, scale: 1.0 } },
        compact_min: { label: 'Stool-Bench', values: { colorway: 'rustic_pine', accentColor: '', widthSpan: 0.90, hasCushion: false, woodGrainIntensity: 0.3, scale: 0.90 } },
        grand_max: { label: 'Long Feast Bench', values: { colorway: 'dark_oak', accentColor: '', widthSpan: 1.50, hasCushion: true, woodGrainIntensity: 0.8, scale: 1.10 } },
        night_or_state: { label: 'Cozy Hearth Bench', values: { colorway: 'weathered_ash', accentColor: '#FF9E2C', widthSpan: 1.20, hasCushion: true, woodGrainIntensity: 0.5, scale: 1.0 } },
        alt_silhouette: { label: 'Rustic Pine Seat', values: { colorway: 'rustic_pine', accentColor: '#3B8C5A', widthSpan: 1.30, hasCushion: false, woodGrainIntensity: 0.7, scale: 1.0 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'stylized_mug_ale', 'stylized_tavern_table', 'stylized_wooden_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dark_oak', 'rustic_pine', 'weathered_ash'], 'dark_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.90, 1.50, 1.20);
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : false;
    const woodGrainIntensity = clamp(options.woodGrainIntensity, 0.0, 1.0, 0.5);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCushion, woodGrainIntensity, scale: S });

    const PALETTES = {
        dark_oak: { wood: '#54361C', iron: '#2A2E33', trim: '#9E744A', cushion: '#C93B4B' },
        rustic_pine: { wood: '#9C6B3F', iron: '#3A414A', trim: '#D4A24C', cushion: '#2F6FD6' },
        weathered_ash: { wood: '#6B6862', iron: '#22262E', trim: '#8E8B83', cushion: '#3B8C5A' }
    };
    const pal = PALETTES[colorway] || PALETTES.dark_oak;
    const cushionColor = resolveHex(accentColor, pal.cushion);

    const L = strictLayout({
        S, benchW: widthSpan * S, benchH: 0.44 * S, benchD: 0.36 * S,
        seatThick: 0.045 * S, supportH: 0.395 * S, supportW: 0.28 * S, supportThick: 0.04 * S,
        cushionThick: 0.03 * S, stretcherY: 0.12 * S
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', { color: pal.wood, roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', { color: pal.iron, roughness: 0.52, metalness: 0.58, hdrMetalness: 0.82 });
    const matTrim = makeMat('mat_bench_trim', 'metal_hardware', { color: pal.trim, roughness: 0.32, metalness: 0.45 });
    const matCushion = makeMat('mat_bench_cushion', 'cloth_accent', { color: cushionColor, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dark_oak;
        const c = rHex(applied.accentColor, p.cushion);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_trim) matByName.mat_bench_trim.color.set(p.trim);
        if (matByName.mat_bench_cushion) matByName.mat_bench_cushion.color.set(c);
    });

    // Seat plank
    const seatMesh = markNamedPart(makeMesh('bench_seat_plank', makeRoundedBox(L.benchW, L.seatThick, L.benchD, 0.012 * S, 2, 2.2), matWood));
    seatMesh.position.set(0, L.benchH - L.seatThick * 0.5, 0);
    animGroup.add(seatMesh);

    // Optional upholstered cushion on top
    if (hasCushion) {
        const cushionMesh = makeMesh('bench_seat_cushion', makeRoundedBox(L.benchW * 0.94, L.cushionThick, L.benchD * 0.90, 0.010 * S, 2, 2.5), matCushion);
        cushionMesh.position.set(0, L.benchH + L.cushionThick * 0.5 - 0.002 * S, 0);
        animGroup.add(cushionMesh);
    }

    // Heavy trestle wood legs (A-frame/H-frame style supports)
    const legInset = 0.16 * S;
    const leftLegX = -L.benchW * 0.5 + legInset;
    const rightLegX = L.benchW * 0.5 - legInset;

    for (const lx of [leftLegX, rightLegX]) {
        const sideTag = lx > 0 ? 'r' : 'l';
        
        // Main structural vertical leg board
        const supportLeg = markNamedPart(makeMesh(`bench_support_leg_${sideTag}`, makeRoundedBox(L.supportThick, L.supportH, L.supportW, 0.01 * S, 2, 2.0), matWood));
        supportLeg.position.set(lx, L.supportH * 0.5, 0);
        
        // Base runner shoe (increases stability and looks chunky)
        const shoe = makeMesh(`bench_shoe_${sideTag}`, makeRoundedBox(L.supportThick * 1.4, 0.05 * S, L.supportW + 0.04 * S, 0.008 * S, 1, 2.2), matWood);
        shoe.position.set(lx, 0.025 * S, 0);

        // Iron bracket detail attaching shoe to vertical support
        const bracket = makeMesh(`bench_bracket_${sideTag}`, makeRoundedBox(L.supportThick * 1.5, 0.06 * S, 0.06 * S, 0.004 * S, 1, 2.2), matIron);
        bracket.position.set(lx, 0.05 * S, 0);

        animGroup.add(supportLeg, shoe, bracket);
    }

    // Horizontal heavy wood stretcher beam linking both leg structures
    makeStrutBetween('bench_stretcher', [leftLegX, L.stretcherY, 0], [rightLegX, L.stretcherY, 0], 0.045 * S, matWood, { parent: animGroup, embed: 0.015 * S });

    // Decorative iron support bars linking stretcher to the underside of seat
    const ironStrutGeo = makeLatheProfile([[0.008 * S, 0], [0.012 * S, 0.04 * S], [0.008 * S, L.supportH * 0.6], [0, L.supportH * 0.6]], 8);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'r' : 'l';
        const ironStrut = makeMesh(`bench_iron_brace_${tag}`, ironStrutGeo, matIron);
        ironStrut.position.set(sx * L.benchW * 0.18, L.stretcherY, 0);
        ironStrut.rotation.z = -sx * 0.45; // Angled upward supporting outer seat ends
        animGroup.add(ironStrut);
    }
    ironStrutGeo.dispose();

    // Sockets for cups/plates, or player seating references
    addSocket('seat_point', animGroup, [0, L.benchH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('left_seat_point', animGroup, [leftLegX * 0.5, L.benchH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('right_seat_point', animGroup, [rightLegX * 0.5, L.benchH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
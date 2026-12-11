// Asset: scarred_wooden_pell | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Role: cozy_artisan_wood

export const meta = {
    id: 'scarred_wooden_pell',
    name: 'Scarred Wooden Pell',
    pack: 'dungeon_pack',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_training', 'destructible_prop'],
    sceneTags: ['training_dummy', 'combat', 'target', 'wood', 'dungeon', 'cozy_artisan_wood'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_oak', options: ['weathered_oak', 'ancient_yew', 'ironwood_black'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        heightSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.10 },
        scarIntensity: { type: 'number', group: 'structure', default: 0.6, min: 0.1, max: 1.0, step: 0.1 },
        hasIronBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Weathered Oak Pell', values: { colorway: 'weathered_oak', accentColor: '', heightSpan: 1.80, scarIntensity: 0.6, hasIronBands: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Practice Post', values: { colorway: 'ancient_yew', accentColor: '', heightSpan: 1.50, scarIntensity: 0.2, hasIronBands: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Ironwood Quintain', values: { colorway: 'ironwood_black', accentColor: '', heightSpan: 2.10, scarIntensity: 1.0, hasIronBands: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Glowing Spectral Dummy', values: { colorway: 'weathered_oak', accentColor: '#00E5FF', heightSpan: 1.80, scarIntensity: 0.8, hasIronBands: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ancient Splintered Log', values: { colorway: 'ancient_yew', accentColor: '#FF3B6B', heightSpan: 1.90, scarIntensity: 0.9, hasIronBands: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'stylized_treasure_chest', 'golden_medieval_tavern', 'golden_artisan_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_oak', 'ancient_yew', 'ironwood_black'], 'weathered_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const heightSpan = clamp(options.heightSpan, 1.50, 2.10, 1.80);
    const scarIntensity = clamp(options.scarIntensity, 0.1, 1.0, 0.6);
    const hasIronBands = options.hasIronBands !== undefined ? Boolean(options.hasIronBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, heightSpan, scarIntensity, hasIronBands, nightMode, scale: S });

    const PALETTES = {
        weathered_oak: { wood: '#9C6B3F', trim: '#525964', iron: '#3A414A', runic: '#FF9E2C' },
        ancient_yew: { wood: '#C96D4B', trim: '#4A3B32', iron: '#4E535C', runic: '#FF3B6B' },
        ironwood_black: { wood: '#2C2520', trim: '#8E9AA8', iron: '#202226', runic: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_oak;
    const glowHex = resolveHex(accentColor, pal.runic);

    const L = strictLayout({
        S,
        totalH: heightSpan * S,
        postR: 0.16 * S,
        baseH: 0.15 * S,
        baseW: 0.90 * S,
        braceW: 0.12 * S,
        topCapH: 0.04 * S,
        bandW: 0.035 * S,
        bandThick: 0.009 * S
    });

    // PBR Roughness & Metalness ladder mappings
    const matWood = makeMat('mat_pell_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.03, microKind: 'bark'
    });
    const matIron = makeMat('mat_pell_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_pell_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.65, metalness: 0.05
    });
    const matRunic = makeMat('mat_pell_runic', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
        const g = rHex(applied.accentColor, p.runic);
        if (matByName.mat_pell_wood) matByName.mat_pell_wood.color.set(p.wood);
        if (matByName.mat_pell_iron) matByName.mat_pell_iron.color.set(p.iron);
        if (matByName.mat_pell_trim) matByName.mat_pell_trim.color.set(p.trim);
        if (matByName.mat_pell_runic) {
            matByName.mat_pell_runic.color.set(g);
            setDayEmissive(matByName.mat_pell_runic, g, 0.10);
            setNightEmissive(matByName.mat_pell_runic, g, 1.80);
        }
    });

    // --- Base Platform (Cross Beams) ---
    const beamW = L.baseW;
    const beamH = L.baseH;
    const beamD = 0.16 * S;

    const baseGroup = makeOffsetGroup(animGroup, 'pell_base_group');
    
    // Bottom Cross Beam (Z Axis)
    const beamZ = makeMesh('pell_beam_z', makeRoundedBox(beamD, beamH, beamW, 0.012 * S, 2, 2.5), matWood);
    beamZ.position.set(0, beamH * 0.5, 0);
    // Top Cross Beam (X Axis) overlapping slightly with organic offset
    const beamX = makeMesh('pell_beam_x', makeRoundedBox(beamW, beamH, beamD, 0.012 * S, 2, 2.5), matWood);
    beamX.position.set(0, beamH * 1.5 - 0.005 * S, 0);
    
    baseGroup.add(beamZ, beamX);

    // Diagonal Braces support
    const braceAngle = Math.PI / 4;
    const braceLen = 0.42 * S;
    const braceMatGeo = makeRoundedBox(L.braceW, braceLen, L.braceW, 0.008 * S, 2, 2.4);

    for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const bracePivot = makeOffsetGroup(baseGroup, `brace_pivot_${i}`, { rot: [0, angle, 0] });
        const braceOffset = makeOffsetGroup(bracePivot, `brace_offset_${i}`, { rot: [braceAngle, 0, 0] });
        
        const braceMesh = makeMesh(`pell_brace_${i}`, braceMatGeo, matWood);
        // Position offset along brace length axis
        braceMesh.position.set(0, braceLen * 0.45, 0);
        braceOffset.add(braceMesh);
        
        // Iron Brackets on base ends
        const bracketMesh = makeMesh(`pell_bracket_${i}`, makeRoundedBox(L.braceW + 0.015 * S, 0.014 * S, 0.12 * S, 0.004 * S, 1, 2.1), matIron);
        bracketMesh.position.set(0, 0.007 * S, braceLen * 0.7);
        bracePivot.add(bracketMesh);
    }
    braceMatGeo.dispose();

    // --- The Main Vertical Post ---
    const postH = L.totalH - beamH * 1.5;
    // Lathe a gorgeous organic trunk silhouette with tapering and neck collars
    const trunkSegments = [
        [0, 0],
        [L.postR * 1.15, 0],
        [L.postR * 1.08, postH * 0.15],
        [L.postR * 0.98, postH * 0.45],
        [L.postR * 0.95, postH * 0.75],
        [L.postR * 1.05, postH * 0.95],
        [L.postR * 0.75, postH],
        [0, postH]
    ];
    const postGeo = makeLatheProfile(trunkSegments, 12);
    const verticalPost = markNamedPart(makeMesh('pell_vertical_trunk', postGeo, matWood));
    verticalPost.position.set(0, beamH * 1.5 - 0.005 * S, 0);
    animGroup.add(verticalPost);
    postGeo.dispose();

    // --- Decorative Top Cap ---
    const topCapGeo = makeLatheProfile([
        [0, 0],
        [L.postR * 0.85, 0],
        [L.postR * 0.95, L.topCapH * 0.5],
        [L.postR * 0.50, L.topCapH],
        [0, L.topCapH]
    ], 12);
    const topCap = makeMesh('pell_top_cap', topCapGeo, matIron);
    topCap.position.set(0, L.totalH - 0.002 * S, 0);
    animGroup.add(topCap);
    topCapGeo.dispose();

    // --- Iron Reinforcing Bands ---
    if (hasIronBands) {
        const bandOuterR = L.postR * 1.02;
        const bandH = L.bandW;
        
        // Lower Reinforcing Band
        const lowerBandGeo = makeLatheProfile([
            [bandOuterR - L.bandThick, 0],
            [bandOuterR, 0],
            [bandOuterR, bandH],
            [bandOuterR - L.bandThick, bandH],
            [bandOuterR - L.bandThick, 0]
        ], 12);
        const lowerBand = makeMesh('pell_lower_iron_band', lowerBandGeo, matIron);
        lowerBand.position.set(0, beamH * 1.5 + postH * 0.2, 0);
        
        // Upper Reinforcing Band
        const upperBand = makeMesh('pell_upper_iron_band', lowerBandGeo, matIron);
        upperBand.position.set(0, beamH * 1.5 + postH * 0.8, 0);
        
        animGroup.add(lowerBand, upperBand);
        lowerBandGeo.dispose();
    }

    // --- Organic Weapon Scars & Gashes ---
    // Procedurally scatter beveled deep slashes using a deterministic rand seed
    const numScars = Math.floor(6 + scarIntensity * 10);
    const scarGeo = makeRoundedBox(0.18 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.3);

    for (let s = 0; s < numScars; s++) {
        const scarY = beamH * 1.5 + postH * (0.25 + 0.55 * (s / numScars) + (rand() - 0.5) * 0.08);
        const scarAzimuth = s * 1.45 + (rand() - 0.5) * 0.35;
        
        // Construct offset frame wrapping around the post surface radius
        const currentPostR = L.postR * (1.05 - 0.1 * (scarY / L.totalH));
        const scarGroup = makeOffsetGroup(animGroup, `scar_group_${s}`, { rot: [0, scarAzimuth, 0] });
        const scarOffset = makeOffsetGroup(scarGroup, `scar_offset_${s}`, { 
            rot: [(rand() - 0.5) * 0.6, 0, (rand() - 0.5) * 0.4],
            pos: [0, scarY, currentPostR - 0.008 * S]
        });

        // Deep recessed scar backing (Dark Trim)
        const scarBacking = makeMesh(`pell_scar_back_${s}`, scarGeo, matTrim);
        // Slightly tilt and push slightly inside
        scarBacking.position.set(0, 0, -0.002 * S);
        
        // Bright exposed wood heartwood scar (Wood Natural with high roughness)
        const matHeartwood = makeMat(`mat_heartwood_${s}`, 'wood_natural', {
            color: '#D29C6C', roughness: 0.90, metalness: 0.01
        });
        const scarGash = makeMesh(`pell_scar_gash_${s}`, makeRoundedBox(0.14 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.1), matHeartwood);
        
        scarOffset.add(scarBacking, scarGash);
    }
    scarGeo.dispose();

    // --- Embedded Runic Affordance (Focal Indicator) ---
    // Embed a glowing training target crest into the main post front (+Z direction)
    const runicPlateGeo = makeLatheProfile([
        [0, 0],
        [L.postR * 0.55, 0],
        [L.postR * 0.55, 0.016 * S],
        [0, 0.016 * S]
    ], 8); // Octagonal cut
    const runicPlate = makeMesh('pell_runic_target_plate', runicPlateGeo, matIron);
    runicPlate.rotation.x = Math.PI / 2;
    runicPlate.position.set(0, beamH * 1.5 + postH * 0.52, L.postR * 0.96);

    const runeSymbolGeo = makeRoundedBox(0.04 * S, 0.08 * S, 0.008 * S, 0.002 * S, 1, 2.0);
    const runeSymbol = makeMesh('pell_runic_glow_glyph', runeSymbolGeo, matRunic);
    runeSymbol.position.set(0, 0, 0.010 * S);
    
    // Parent the glow target onto the metal backing plate
    runicPlate.add(runeSymbol);
    animGroup.add(runicPlate);
    runicPlateGeo.dispose();
    runeSymbolGeo.dispose();

    // --- Sockets, Colliders and Metadata Finalization ---
    addSocket('post_summit', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_signifier'] });
    addSocket('target_front', animGroup, [0, beamH * 1.5 + postH * 0.52, L.postR * 1.05], [0, 0, 0], { accepts: ['prop_small'] });
    
    addAutoCollider(animGroup, { name: 'col_pell_post', type: 'capsule', axis: 'y', layer: 'prop' });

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
// Asset: wall_heated_towel_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Wall-mounted Heated Towel Rack
export const meta = {
    id: 'wall_heated_towel_rack',
    name: 'Wall Heated Towel Rack',
    pack: 'interior',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'wall-back',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wall_mount', 'heating_appliance', 'towel_hanging'],
    sceneTags: ['towel_rack', 'bathroom', 'appliance', 'interior', 'metal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chrome_polished', options: ['chrome_polished', 'matte_black', 'brushed_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        heightSpan: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.10, step: 0.10 },
        railCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasHangingTowel: { type: 'boolean', group: 'structure', default: true },
        heatingActive: { type: 'boolean', group: 'state', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Polished Chrome Rack', values: { colorway: 'chrome_polished', accentColor: '', heightSpan: 0.90, railCount: 5, hasHangingTowel: true, heatingActive: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Matte Black', values: { colorway: 'matte_black', accentColor: '', heightSpan: 0.70, railCount: 4, hasHangingTowel: false, heatingActive: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Brushed Gold', values: { colorway: 'brushed_gold', accentColor: '', heightSpan: 1.10, railCount: 7, hasHangingTowel: true, heatingActive: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cozy Night Heating', values: { colorway: 'chrome_polished', accentColor: '#FF3B6B', heightSpan: 0.90, railCount: 6, hasHangingTowel: true, heatingActive: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Gold Minimalist', values: { colorway: 'brushed_gold', accentColor: '#00E5FF', heightSpan: 0.80, railCount: 4, hasHangingTowel: false, heatingActive: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['toilet_paper_roll', 'designer_bathtub', 'luxury_vanity_mirror', 'bathroom_wastebasket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chrome_polished', 'matte_black', 'brushed_gold'], 'chrome_polished');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const heightSpan = clamp(options.heightSpan, 0.70, 1.10, 0.90);
    const railCount = clamp(Math.round(options.railCount), 4, 7, 5);
    const hasHangingTowel = options.hasHangingTowel !== undefined ? Boolean(options.hasHangingTowel) : true;
    const heatingActive = Boolean(options.heatingActive);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, heightSpan, railCount, hasHangingTowel, heatingActive, nightMode, scale: S });

    const PALETTES = {
        chrome_polished: { metal: '#E8ECEF', bracket: '#B8C4D0', towel: '#EEF5FB', glow: '#FF3B6B' },
        matte_black: { metal: '#262A30', bracket: '#1E2125', towel: '#7A828E', glow: '#00E5FF' },
        brushed_gold: { metal: '#D4A24C', bracket: '#AA7F38', towel: '#FFF6E5', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.chrome_polished;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        widthW: 0.54 * S,
        heightH: heightSpan * S,
        depthD: 0.12 * S,
        railRadius: 0.016 * S,
        barRadius: 0.009 * S,
        bracketRadius: 0.024 * S,
        bracketLength: 0.09 * S
    });

    // Material Declarations
    const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: colorway === 'matte_black' ? 0.78 : 0.18,
        metalness: colorway === 'matte_black' ? 0.20 : 0.90,
        hdrMetalness: colorway === 'matte_black' ? 0.20 : 0.98
    });
    const matBracket = makeMat('mat_rack_bracket', 'metal_hardware', {
        color: pal.bracket,
        roughness: colorway === 'matte_black' ? 0.82 : 0.24,
        metalness: colorway === 'matte_black' ? 0.15 : 0.85,
        hdrMetalness: colorway === 'matte_black' ? 0.15 : 0.92
    });
    const matTowel = makeMat('mat_rack_towel', 'cloth_accent', {
        color: pal.towel,
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.15,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: (heatingActive || nightMode) ? 1.60 : 0.10,
        dayEmissive: glowHex,
        dayEmissiveIntensity: heatingActive ? 1.0 : 0.10,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chrome_polished;
        const g = rHex(applied.accentColor, p.glow);
        const isActive = Boolean(applied.heatingActive);
        
        if (matByName.mat_rack_metal) {
            matByName.mat_rack_metal.color.set(p.metal);
            matByName.mat_rack_metal.roughness = applied.colorway === 'matte_black' ? 0.78 : 0.18;
            matByName.mat_rack_metal.metalness = applied.colorway === 'matte_black' ? 0.20 : 0.90;
        }
        if (matByName.mat_rack_bracket) {
            matByName.mat_rack_bracket.color.set(p.bracket);
            matByName.mat_rack_bracket.roughness = applied.colorway === 'matte_black' ? 0.82 : 0.24;
        }
        if (matByName.mat_rack_towel) {
            matByName.mat_rack_towel.color.set(p.towel);
        }
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_glow, g, isActive ? 1.0 : 0.10);
            setNightEmissive(matByName.mat_rack_glow, g, 1.60);
        }
    });

    // Main structural offset (Wall-back pivot expects geometry constructed relative to wall surface at z = 0, proud in +Z)
    const rackOffset = makeOffsetGroup(animGroup, 'rack_offset', { pos: [0, 0, 0] });

    // 1. Vertical Side Tubes
    const sideTubeGeo = makeRoundedBox(L.railRadius * 2, L.heightH, L.railRadius * 2, L.railRadius * 0.4, 2, 2.2);
    const leftRail = markNamedPart(makeMesh('rack_side_rail_l', sideTubeGeo, matMetal));
    leftRail.position.set(-L.widthW * 0.5 + L.railRadius, 0, L.depthD);
    const rightRail = markNamedPart(makeMesh('rack_side_rail_r', sideTubeGeo, matMetal));
    rightRail.position.set(L.widthW * 0.5 - L.railRadius, 0, L.depthD);
    rackOffset.add(leftRail, rightRail);

    // 2. Wall Mount Bracket Tubes & Flanges
    const flangeGeo = makeLatheProfile([[L.bracketRadius * 1.3, 0], [L.bracketRadius * 1.3, 0.008 * S], [L.bracketRadius * 0.8, 0.016 * S], [0, 0.016 * S]], 12);
    const bracketYOffsets = [-L.heightH * 0.38, L.heightH * 0.38];
    for (const sx of [-1, 1]) {
        const xPos = sx * (L.widthW * 0.5 - L.railRadius);
        const prefix = sx > 0 ? 'r' : 'l';
        for (let i = 0; i < bracketYOffsets.length; i++) {
            const yPos = bracketYOffsets[i];
            const bTag = `${prefix}_${i === 0 ? 'bot' : 'top'}`;
            
            // Wall plate
            const flange = makeMesh(`rack_flange_${bTag}`, flangeGeo, matBracket);
            flange.rotation.x = Math.PI / 2;
            flange.position.set(xPos, yPos, 0.001 * S);
            
            // Wall-to-rail standoff strut
            const standoff = makeMesh(`rack_standoff_${bTag}`, makeRoundedBox(L.bracketRadius * 2, L.bracketRadius * 2, L.bracketLength, L.bracketRadius * 0.3, 1, 2.2), matBracket);
            standoff.position.set(xPos, yPos, L.bracketLength * 0.5);
            
            rackOffset.add(flange, standoff);
        }
    }
    flangeGeo.dispose();

    // 3. Horizontal Bars (Rails)
    const barGeo = makeRoundedBox(L.widthW - L.railRadius * 2, L.barRadius * 2, L.barRadius * 2, L.barRadius * 0.3, 1, 2.2);
    const barSpacing = L.heightH / (railCount - 1);
    const topBarY = L.heightH * 0.5;
    for (let r = 0; r < railCount; r++) {
        const barY = topBarY - r * barSpacing;
        const bar = markNamedPart(makeMesh(`rack_horizontal_bar_${r}`, barGeo, matMetal));
        bar.position.set(0, barY, L.depthD);
        rackOffset.add(bar);
    }

    // 4. LED Accent Indicator & Heating elements
    const ledIndicator = makeMesh('rack_status_led', makeLatheProfile([[0.009 * S, 0], [0.009 * S, 0.005 * S], [0, 0.005 * S]], 8), matGlow, false);
    ledIndicator.rotation.x = Math.PI / 2;
    // Mounted prominently on the bottom-right leg front face
    ledIndicator.position.set(L.widthW * 0.5 - L.railRadius, -L.heightH * 0.44, L.depthD + L.railRadius);
    rackOffset.add(ledIndicator);

    // 5. Stylized Fluffy Towel (Hanging drape effect)
    if (hasHangingTowel && railCount >= 3) {
        // Positioned hanging over the 2nd/3rd horizontal bar down
        const hangY = topBarY - 1.5 * barSpacing;
        
        // Front drop
        const towelFront = makeMesh('rack_towel_front', makeRoundedBox(L.widthW * 0.48, 0.44 * S, 0.02 * S, 0.008 * S, 2, 2.2), matTowel);
        towelFront.position.set(-L.widthW * 0.08, hangY - 0.22 * S, L.depthD + L.barRadius + 0.016 * S);
        
        // Loop over the bar
        const towelLoop = makeMesh('rack_towel_loop', makeRoundedBox(L.widthW * 0.48, 0.06 * S, L.barRadius * 2 + 0.038 * S, 0.008 * S, 1, 2.2), matTowel);
        towelLoop.position.set(-L.widthW * 0.08, hangY, L.depthD + 0.008 * S);

        // Rear back-drop
        const towelBack = makeMesh('rack_towel_back', makeRoundedBox(L.widthW * 0.48, 0.32 * S, 0.02 * S, 0.008 * S, 2, 2.2), matTowel);
        towelBack.position.set(-L.widthW * 0.08, hangY - 0.16 * S, L.depthD - L.barRadius - 0.016 * S);
        
        rackOffset.add(towelFront, towelLoop, towelBack);
    }

    // Attach functional sockets
    addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('towel_drape', rackOffset, [0, topBarY, L.depthD], [0, 0, 0], { accepts: ['pickup'] });

    // Analytical Colliders (Low poly physics envelope wrapping the frame)
    addAutoCollider(animGroup, { name: 'col_rack_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'wall-back', rigMetrics: {}
    });
}
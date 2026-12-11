// Asset: curved_brick_sewer | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// S-Tier Curving Sewer Arch Tunnel Section - 2m Grid-Locked Modular Kit

export const meta = {
    id: 'curved_brick_sewer',
    name: 'Curved Brick Sewer',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'water_channel'],
    sceneTags: ['sewer', 'brick', 'tunnel', 'modular', 'water', 'dungeon'],
    region: [],
    cameraPreset: { fov: 38, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_drip', options: ['mossy_drip', 'crimson_rust', 'toxic_sludge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sewerRadius: { type: 'number', group: 'proportion', default: 0.95, min: 0.85, max: 1.05, step: 0.05 },
        waterDepth: { type: 'number', group: 'proportion', default: 0.12, min: 0.06, max: 0.20, step: 0.02 },
        hasIronGrate: { type: 'boolean', group: 'structure', default: true },
        hasAlgaeDrips: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Mossy Brick Sewer', values: { colorway: 'mossy_drip', accentColor: '', sewerRadius: 0.95, waterDepth: 0.12, hasIronGrate: true, hasAlgaeDrips: true, nightMode: false } },
        compact_min: { label: 'Narrow Bare Tunnel', values: { colorway: 'crimson_rust', accentColor: '', sewerRadius: 0.85, waterDepth: 0.06, hasIronGrate: false, hasAlgaeDrips: false, nightMode: false } },
        grand_max: { label: 'Wide Sludge Aqueduct', values: { colorway: 'toxic_sludge', accentColor: '', sewerRadius: 1.05, waterDepth: 0.20, hasIronGrate: true, hasAlgaeDrips: true, nightMode: false } },
        night_or_state: { label: 'Glowing Toxic Night', values: { colorway: 'toxic_sludge', accentColor: '#39FF14', sewerRadius: 0.95, waterDepth: 0.16, hasIronGrate: true, hasAlgaeDrips: true, nightMode: true } },
        alt_silhouette: { label: 'Ruined Crimson Tunnel', values: { colorway: 'crimson_rust', accentColor: '#FF3B30', sewerRadius: 1.00, waterDepth: 0.10, hasIronGrate: false, hasAlgaeDrips: true, nightMode: false } }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Knob Parsing and Registration
    const colorway = pick(options.colorway, ['mossy_drip', 'crimson_rust', 'toxic_sludge'], 'mossy_drip');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sewerRadius = clamp(options.sewerRadius, 0.85, 1.05, 0.95);
    const waterDepth = clamp(options.waterDepth, 0.06, 0.20, 0.12);
    const hasIronGrate = options.hasIronGrate !== undefined ? Boolean(options.hasIronGrate) : true;
    const hasAlgaeDrips = options.hasAlgaeDrips !== undefined ? Boolean(options.hasAlgaeDrips) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, sewerRadius, waterDepth, hasIronGrate, hasAlgaeDrips, nightMode });

    // 2. Master Palette Definition (Vinyl Pop/Chibi Aesthetic)
    const PALETTES = {
        mossy_drip: { stone: '#4D5451', trim: '#353A38', brick: '#5A635F', water: '#2B4A3F', sludge: '#1C362A', iron: '#2E3236', glow: '#4AF2A1' },
        crimson_rust: { stone: '#5A4E46', trim: '#3E342F', brick: '#6D5C52', water: '#53231F', sludge: '#3A1411', iron: '#3D2F28', glow: '#FF453A' },
        toxic_sludge: { stone: '#464952', trim: '#2F3138', brick: '#545963', water: '#3C6326', sludge: '#254215', iron: '#2A2E33', glow: '#66FF00' }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_drip;
    const glowHex = resolveHex(accentColor, pal.glow);

    // 3. Strict Layout Configuration (Exactly 2m width for modular tileability)
    const L = strictLayout({
        tileW: 2.0,       // Fixed 2m width
        tileD: 2.0,       // Fixed 2m length
        baseH: 0.32,      // Solid modular deck
        sidewalkW: 0.44,  // Side platform width
        canalW: 1.12,     // Water channel width
        archH: 2.4,       // Tunnel arch max height
        crownRadius: sewerRadius
    });

    // 4. PBR Materials Spread (Roughness spread >= 0.22)
    const matStone = makeMat('mat_sewer_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.archH] });
    const matTrim = makeMat('mat_sewer_trim', 'stone_mineral', { color: pal.trim, roughness: 0.82, metalness: 0.03, aoYRange: [0, L.archH] });
    const matBrick = makeMat('mat_sewer_brick', 'stone_mineral', { color: pal.brick, roughness: 0.90, metalness: 0.01, aoYRange: [0, L.archH] });
    const matWater = makeMat('mat_sewer_water', 'glass_clear', { color: pal.water, roughness: 0.14, metalness: 0.08 });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.84 });
    
    // Slime & bioluminescence emission
    const matSlime = makeMat('mat_sewer_slime', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.68 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.68, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_drip;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sewer_stone) matByName.mat_sewer_stone.color.set(p.stone);
        if (matByName.mat_sewer_trim) matByName.mat_sewer_trim.color.set(p.trim);
        if (matByName.mat_sewer_brick) matByName.mat_sewer_brick.color.set(p.brick);
        if (matByName.mat_sewer_water) matByName.mat_sewer_water.color.set(p.water);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_slime) {
            matByName.mat_sewer_slime.color.set(g);
            setDayEmissive(matByName.mat_sewer_slime, g, 0.42);
            setNightEmissive(matByName.mat_sewer_slime, g, 1.68);
        }
    });

    // 5. Geometry Construction - Solid Base / Sidewalk Platform
    const platformY = L.baseH * 0.5;
    const sideW = L.sidewalkW;
    const baseGeo = makeRoundedBox(sideW, L.baseH, L.tileD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const platform = markNamedPart(makeMesh(`platform_${tag}`, baseGeo, matStone));
        platform.position.set(sgn * (L.tileW * 0.5 - sideW * 0.5), platformY, 0);
        animGroup.add(platform);

        // Decorative stone curb
        const curb = makeMesh(`curb_${tag}`, makeRoundedBox(0.06, L.baseH + 0.04, L.tileD, 0.008, 1, 2.5), matTrim);
        curb.position.set(sgn * (L.tileW * 0.5 - sideW + 0.03), (L.baseH + 0.04) * 0.5, 0);
        animGroup.add(curb);
    }
    baseGeo.dispose();

    // 6. Tunnel Arch Wall (Curved Tunnel Section)
    // Left and Right Curved Arch Pillars constructed of thick masonry
    const archThick = 0.36;
    const outerR = L.tileW * 0.5;
    const innerR = L.crownRadius;

    // Generate arc geometry using 2D points for Beveled Extrude (Tunnel Shell)
    const arcPoints = [];
    const segments = 12;
    for (let i = 0; i <= segments; i++) {
        const theta = Math.PI * (i / segments); // Arch spans top semi-circle from left to right
        const cos = Math.cos(theta);
        const sin = Math.sin(theta);
        arcPoints.push([cos * outerR, sin * (L.archH - L.baseH) + L.baseH]);
    }
    // Loop back with inner diameter
    for (let i = segments; i >= 0; i--) {
        const theta = Math.PI * (i / segments);
        const cos = Math.cos(theta);
        const sin = Math.sin(theta);
        arcPoints.push([cos * innerR, sin * (L.archH - L.baseH - archThick) + L.baseH]);
    }

    const tunnelArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arcPoints, L.tileD, 0.015, { axis: 'z', cornerRadius: 0.012 }));
    const mainArch = markNamedPart(makeMesh('main_sewer_tunnel', tunnelArchGeo, matBrick));
    mainArch.position.set(0, 0, 0);
    animGroup.add(mainArch);
    tunnelArchGeo.dispose();

    // Front/Back decorative trim/arch ribs
    const trimPoints = [];
    const ribOuterR = outerR + 0.04;
    const ribInnerR = innerR - 0.02;
    for (let i = 0; i <= segments; i++) {
        const theta = Math.PI * (i / segments);
        const cos = Math.cos(theta);
        const sin = Math.sin(theta);
        trimPoints.push([cos * ribOuterR, sin * (L.archH - L.baseH + 0.02) + L.baseH]);
    }
    for (let i = segments; i >= 0; i--) {
        const theta = Math.PI * (i / segments);
        const cos = Math.cos(theta);
        const sin = Math.sin(theta);
        trimPoints.push([cos * ribInnerR, sin * (L.archH - L.baseH - archThick - 0.02) + L.baseH]);
    }

    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trimPoints, 0.18, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    for (const zLoc of [-L.tileD * 0.5 + 0.09, L.tileD * 0.5 - 0.09]) {
        const tag = zLoc > 0 ? 'fwd' : 'aft';
        const rib = makeMesh(`arch_rib_${tag}`, ribGeo, matTrim);
        rib.position.set(0, 0, zLoc);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 7. Water / Sludge Channel
    const waterW = L.canalW + 0.02;
    const waterY = waterDepth * 0.5;
    const waterGeo = makeRoundedBox(waterW, waterDepth, L.tileD, 0.006, { segments: 1, smoothness: 2.2, flatAxes: ['x', 'z'] });
    const waterPlane = markNamedPart(makeMesh('sewer_water', waterGeo, matWater));
    waterPlane.position.set(0, waterY, 0);
    animGroup.add(waterPlane);
    waterGeo.dispose();

    // 8. Structure Accents - Iron Grate
    if (hasIronGrate) {
        const gratePivot = makeOffsetGroup(animGroup, 'grate_placement', { rot: [0, 0, 0], pos: [0, L.baseH + 0.01, 0] });
        const barFrame = makeMesh('grate_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.canalW - 0.08, 0.04, 0.06, 0.008, 1, 2.5)), matIron);
        gratePivot.add(barFrame);

        // Grate Bars
        const barGeo = makeRoundedBox(0.02, 0.03, L.tileD * 0.9, 0.004, 1, 2.0);
        for (let i = -3; i <= 3; i++) {
            const bar = makeMesh(`grate_bar_${i + 3}`, barGeo, matIron);
            bar.position.set(i * 0.12, 0, 0);
            gratePivot.add(bar);
        }
        barGeo.dispose();
    }

    // 9. Moss/Algae Slime Drips (Dynamic accent)
    if (hasAlgaeDrips) {
        const dripGeo = makeRoundedBox(0.04, 0.38, 0.02, 0.008, 1, 2.2);
        for (const [idx, pos] of [
            [-0.82, L.baseH + 1.2, L.tileD * 0.5 - 0.05],
            [0.82, L.baseH + 1.4, -L.tileD * 0.5 + 0.05],
            [-0.78, L.baseH + 0.8, -L.tileD * 0.2]
        ].entries()) {
            const drip = makeMesh(`slime_drip_${idx}`, dripGeo, matSlime);
            drip.position.set(pos[0], pos[1], pos[2]);
            animGroup.add(drip);
        }
        dripGeo.dispose();
    }

    // 10. Sockets & Autocolliders (Left/Right Tiling Connectors)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'sewer_tile'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'sewer_tile'] });
    
    addAutoCollider(animGroup, { name: 'col_sewer_floor', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
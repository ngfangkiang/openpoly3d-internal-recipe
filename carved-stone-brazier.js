// Asset: carved_stone_brazier | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'carved_stone_brazier',
    name: 'Carved Stone Brazier',
    pack: 'dungeon_pack',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['luminaire_signage', 'heat_source', 'night_beacon'],
    sceneTags: ['brazier', 'stone', 'fire', 'dungeon', 'lighting', 'prop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_granite', options: ['ancient_granite', 'mossy_ruin', 'obsidian_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        baseWidth: { type: 'number', group: 'proportion', default: 0.65, min: 0.50, max: 0.85, step: 0.05 },
        brazierHeight: { type: 'number', group: 'proportion', default: 0.95, min: 0.75, max: 1.15, step: 0.10 },
        stoneWeathering: { type: 'select', group: 'style', default: 'medium', options: ['subtle', 'medium', 'heavy'] },
        hasVesselChains: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ancient Granite Brazier', values: { colorway: 'ancient_granite', accentColor: '', baseWidth: 0.65, brazierHeight: 0.95, stoneWeathering: 'medium', hasVesselChains: true, nightMode: false } },
        compact_min: { label: 'Small Ruined Beacon', values: { colorway: 'mossy_ruin', accentColor: '', baseWidth: 0.50, brazierHeight: 0.75, stoneWeathering: 'heavy', hasVesselChains: false, nightMode: false } },
        grand_max: { label: 'Grand Citadel Firepan', values: { colorway: 'obsidian_ash', accentColor: '', baseWidth: 0.85, brazierHeight: 1.15, stoneWeathering: 'subtle', hasVesselChains: true, nightMode: false } },
        night_or_state: { label: 'Blazing Sanctum Flame', values: { colorway: 'ancient_granite', accentColor: '#FF9E2C', baseWidth: 0.65, brazierHeight: 1.00, stoneWeathering: 'medium', hasVesselChains: true, nightMode: true } },
        alt_silhouette: { label: 'Obsidian Fire Bowl', values: { colorway: 'obsidian_ash', accentColor: '#00E5FF', baseWidth: 0.75, brazierHeight: 0.85, stoneWeathering: 'subtle', hasVesselChains: false, nightMode: false } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_medieval_tavern', 'golden_arcane_vortex_rune', 'golden_artisan_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVolumetricShellPair,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeFaceted, registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_granite', 'mossy_ruin', 'obsidian_ash'], 'ancient_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const baseWidth = clamp(options.baseWidth, 0.50, 0.85, 0.65);
    const brazierHeight = clamp(options.brazierHeight, 0.75, 1.15, 0.95);
    const stoneWeathering = pick(options.stoneWeathering, ['subtle', 'medium', 'heavy'], 'medium');
    const hasVesselChains = options.hasVesselChains !== undefined ? Boolean(options.hasVesselChains) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, baseWidth, brazierHeight, stoneWeathering, hasVesselChains, nightMode });

    const PALETTES = {
        ancient_granite: { stone: '#7A828E', metal: '#3A414A', coal: '#1E222A', glow: '#FF6B4A' },
        mossy_ruin: { stone: '#5A6355', metal: '#2D353F', coal: '#141A1E', glow: '#FF9E2C' },
        obsidian_ash: { stone: '#2B2F38', metal: '#525964', coal: '#111317', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ancient_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        W: baseWidth,
        H: brazierHeight,
        bowlY: brazierHeight * 0.74,
        bowlOuterR: baseWidth * 0.46,
        bowlInnerR: baseWidth * 0.38,
        bowlThick: brazierHeight * 0.22,
        pillarTopW: baseWidth * 0.62,
        pillarBotW: baseWidth * 0.82,
        plinthH: brazierHeight * 0.16
    });

    const texFlame = makeVfxAlphaGradient('brazier_flame_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: [ '#FFFFFF', '#FFD166', '#EF476F', '#111115' ] });

    const matStone = makeMat('mat_brazier_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'hide_wrinkle' });
    const matIron = makeMat('mat_brazier_iron', 'metal_hardware', { color: pal.metal, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.85 });
    const matCoal = makeMat('mat_brazier_coal', 'stone_mineral', { color: pal.coal, roughness: 0.90, metalness: 0.05 });
    const matFlameSolid = makeMat('mat_flame_solid', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.32, side: THREE.DoubleSide,
        roughness: 0.15, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.0, transparent: true, opacity: 0.40,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerMaterialEffect(matFlameSolid, { scrollUV: [0.0, -0.95], pulseHz: 2.1, pulseAmpRange: [0.82, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
        if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.metal);
        if (matByName.mat_brazier_coal) matByName.mat_brazier_coal.color.set(p.coal);
        if (matByName.mat_flame_solid) {
            setDayEmissive(matByName.mat_flame_solid, g, 0.85);
            setNightEmissive(matByName.mat_flame_solid, g, 1.75);
        }
        if (matByName.mat_flame_halo) {
            matByName.mat_flame_halo.color.set(g);
            setDayEmissive(matByName.mat_flame_halo, g, 0.60);
            setNightEmissive(matByName.mat_flame_halo, g, 1.45);
        }
    });

    // Base Plinth
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.pillarBotW, L.plinthH, L.pillarBotW, 0.035 * L.W, 2, 2.5)));
    const basePlinth = markNamedPart(makeMesh('brazier_stone_plinth', plinthGeo, matStone));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);
    plinthGeo.dispose();

    // Central Pillar Column
    const pillarH = L.bowlY - L.plinthH;
    const pillarGeo = makeLatheProfile([
        [L.pillarBotW * 0.44, 0],
        [L.pillarBotW * 0.38, pillarH * 0.15],
        [L.pillarTopW * 0.38, pillarH * 0.85],
        [L.pillarTopW * 0.42, pillarH],
        [0, pillarH]
    ], 16);
    const pillarColumn = markNamedPart(makeMesh('brazier_pillar_column', pillarGeo, matStone));
    pillarColumn.position.set(0, L.plinthH, 0);
    animGroup.add(pillarColumn);
    pillarGeo.dispose();

    // Secondary Pillar Accent Brackets (asymmetrical rotation tilts for organic stone look)
    const bracketGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.08 * L.W, pillarH * 0.65, 0.12 * L.W, 0.015 * L.W, 1, 2.3)));
    const tiltAngles = [0, 1.25, -2.1, 0.8];
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const bracket = makeMesh(`brazier_stone_buttress_${i + 1}`, bracketGeo, matStone);
        bracket.position.set(Math.cos(ang) * L.pillarTopW * 0.34, L.plinthH + pillarH * 0.46, Math.sin(ang) * L.pillarTopW * 0.34);
        bracket.rotation.set(0.05, ang + tiltAngles[i % 4] * (Math.PI / 18), 0.05);
        animGroup.add(bracket);
    }
    bracketGeo.dispose();

    // Iron Fire Bowl Support Ring & Rim Band
    const ironBowlSupportGeo = makeRecessedPanel(L.bowlOuterR * 2.08, L.bowlThick, L.bowlOuterR * 2.08, 0.024 * L.W, L.bowlThick * 0.72, 0.012 * L.W, { upAxis: '+y' });
    const ironVesselSupport = markNamedPart(makeMesh('brazier_iron_support', ironBowlSupportGeo, matIron));
    ironVesselSupport.position.set(0, L.bowlY, 0);
    animGroup.add(ironVesselSupport);
    ironBowlSupportGeo.dispose();

    // Inner Coal / Ember Bed (Inside Recessed Fire Vessel)
    const coalGeo = makeFaceted(new THREE.IcosahedronGeometry(L.bowlInnerR * 0.95, 1));
    const coalBed = makeMesh('brazier_coal_bed', coalGeo, matCoal);
    coalBed.position.set(0, L.bowlY + L.bowlThick * 0.24, 0);
    coalBed.scale.set(1.0, 0.45, 1.0);
    animGroup.add(coalBed);
    coalGeo.dispose();

    // Small Ember Shards Scatter (Tertiary Detail)
    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.038 * L.W, 0));
    for (let c = 0; c < 5; c++) {
        const ca = (c / 5) * Math.PI * 2 + 0.5;
        const ember = makeMesh(`brazier_ember_stone_${c + 1}`, emberGeo, matCoal);
        ember.position.set(Math.cos(ca) * L.bowlInnerR * 0.72, L.bowlY + L.bowlThick * 0.36, Math.sin(ca) * L.bowlInnerR * 0.72);
        animGroup.add(ember);
    }
    emberGeo.dispose();

    // Structure Toggle: Optional Hanging Vessel Strut Chains
    if (hasVesselChains) {
        for (let j = 0; j < 3; j++) {
            const chainAngle = (j / 3) * Math.PI * 2;
            const originPt = [
                Math.cos(chainAngle) * L.bowlOuterR * 0.92,
                L.bowlY + L.bowlThick * 0.35,
                Math.sin(chainAngle) * L.bowlOuterR * 0.92
            ];
            const targetPt = [
                Math.cos(chainAngle) * L.pillarBotW * 0.36,
                L.plinthH + 0.02 * L.H,
                Math.sin(chainAngle) * L.pillarBotW * 0.36
            ];
            makeStrutBetween(`brazier_support_chain_${j + 1}`, originPt, targetPt, 0.014 * L.W, matIron, { parent: animGroup, embed: 0.010 * L.W });
        }
    }

    // Volumetric Flame Core (Bobbing and Spinning VFX)
    const flameBaseY = L.bowlY + L.bowlThick * 0.32;
    const flameVfxPivot = markNamedPart(mountPivotAtLocal('flame_vfx_pivot', animGroup, [0, flameBaseY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.02, 0.02] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.022, bobHz: 1.10 }
    }));
    const flameCoreGeo = makeFaceted(new THREE.ConeGeometry(L.bowlInnerR * 0.68, L.H * 0.34, 5, 2));
    flameCoreGeo.translate(0, L.H * 0.17, 0);

    const flameShell = makeVolumetricShellPair('brazier_vfx_flame', flameCoreGeo, matFlameSolid, matFlameHalo, { coreScale: 0.80 });
    flameShell.coreMesh.userData.allowFloat = true;
    flameShell.haloMesh.userData.allowFloat = true;
    flameVfxPivot.add(flameShell.group);
    flameCoreGeo.dispose();

    // Sockets & Colliders
    addSocket('flame_origin', animGroup, [0, flameBaseY + 0.12 * L.H, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_brazier_body', type: 'cylinder', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
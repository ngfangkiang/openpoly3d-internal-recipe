// Asset: morel_sponge_mushroom | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: 15 (nature_structure) | Rig Class: static_diorama | Sub: biome_rock_scatter
// Mode: Vinyl Chibi Miniature Toy Diorama

export const meta = {
    id: 'morel_sponge_mushroom',
    name: 'Morel Sponge Mushroom',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_scatter', 'bioluminescent_glow', 'magic_ingredient'],
    sceneTags: ['nature', 'mushroom', 'morel', 'fungus', 'forest', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_amber', options: ['forest_amber', 'deep_purple_biolum', 'crimson_coral'] },
        growthStage: { type: 'select', group: 'proportion', default: 'mature', options: ['sprout', 'mature', 'ancient_colossal'] },
        sporeGlowPower: { type: 'number', group: 'style', default: 1.0, min: 0.0, max: 2.0, step: 0.2 },
        hasUndergrowthDebris: { type: 'boolean', group: 'structure', default: true },
        stemHeightFactor: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.4, step: 0.1 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Amber Morel', values: { colorway: 'forest_amber', growthStage: 'mature', sporeGlowPower: 1.0, hasUndergrowthDebris: true, stemHeightFactor: 1.0, scale: 1.0 } },
        compact_min: { label: 'Tiny Sprout', values: { colorway: 'forest_amber', growthStage: 'sprout', sporeGlowPower: 0.3, hasUndergrowthDebris: false, stemHeightFactor: 0.8, scale: 0.8 } },
        grand_max: { label: 'Colossal Ancient Morel', values: { colorway: 'forest_amber', growthStage: 'ancient_colossal', sporeGlowPower: 1.5, hasUndergrowthDebris: true, stemHeightFactor: 1.3, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Beacon', values: { colorway: 'deep_purple_biolum', growthStage: 'mature', sporeGlowPower: 2.0, hasUndergrowthDebris: true, stemHeightFactor: 1.1, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Coral Fungus', values: { colorway: 'crimson_coral', growthStage: 'mature', sporeGlowPower: 0.8, hasUndergrowthDebris: true, stemHeightFactor: 1.4, scale: 1.05 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'nature_structure_rock_spire', 'forest_canopy_elm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeImplicitBlob,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_amber', 'deep_purple_biolum', 'crimson_coral'], 'forest_amber');
    const growthStage = pick(options.growthStage, ['sprout', 'mature', 'ancient_colossal'], 'mature');
    const sporeGlowPower = clamp(options.sporeGlowPower, 0.0, 2.0, 1.0);
    const hasUndergrowthDebris = options.hasUndergrowthDebris !== undefined ? Boolean(options.hasUndergrowthDebris) : true;
    const stemHeightFactor = clamp(options.stemHeightFactor, 0.8, 1.4, 1.0);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, growthStage, sporeGlowPower, hasUndergrowthDebris, stemHeightFactor, scale: S });

    // Color palettes obeying 60-30-10 ratio
    const PALETTES = {
        forest_amber: { soil: '#4B3E2F', stem: '#E5D3B3', outerCap: '#8E6239', innerGlow: '#FF9100', glowIntensity: 1.5 },
        deep_purple_biolum: { soil: '#241F31', stem: '#CDC5E8', outerCap: '#3E3456', innerGlow: '#00E5FF', glowIntensity: 2.0 },
        crimson_coral: { soil: '#3A322F', stem: '#F0D1C8', outerCap: '#C93B4B', innerGlow: '#FFA07A', glowIntensity: 1.2 }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_amber;

    // Dimensions derived from growth stages
    let stageScale = 1.0;
    if (growthStage === 'sprout') stageScale = 0.65;
    if (growthStage === 'ancient_colossal') stageScale = 1.45;

    const L = strictLayout({
        S,
        plinthRadius: 0.88 * stageScale * S,
        plinthHeight: 0.14 * stageScale * S,
        stemBaseRadius: 0.22 * stageScale * S,
        stemTopRadius: 0.16 * stageScale * S,
        stemHeight: 0.72 * stemHeightFactor * stageScale * S,
        capBaseRadius: 0.38 * stageScale * S,
        capHeight: 0.95 * stageScale * S
    });

    // PBR Materials conforming to the roughness ladder
    const matSoil = makeMat('mat_morel_soil', 'primary_surface', { color: pal.soil, roughness: 0.92, metalness: 0.02 });
    const matStem = makeMat('mat_morel_stem', 'organic_skin', { color: pal.stem, roughness: 0.76, metalness: 0.04, microKind: 'bark' });
    const matCapOuter = makeMat('mat_morel_cap_outer', 'primary_surface', { color: pal.outerCap, roughness: 0.82, metalness: 0.03, microKind: 'leather' });
    const matGlow = makeMat('mat_morel_glow', 'emissive_core', {
        color: pal.innerGlow, roughness: 0.22, metalness: 0.05,
        emissive: pal.innerGlow, emissiveIntensity: pal.glowIntensity * sporeGlowPower,
        dayEmissive: pal.innerGlow, dayEmissiveIntensity: 0.18 * sporeGlowPower,
        nightEmissive: pal.innerGlow, nightEmissiveIntensity: pal.glowIntensity * sporeGlowPower,
        nightUseAccent: true
    });
    const matFlora = makeMat('mat_morel_flora', 'primary_surface', { color: '#56A846', roughness: 0.85, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_amber;
        const gPower = applied.sporeGlowPower !== undefined ? Number(applied.sporeGlowPower) : 1.0;
        
        if (matByName.mat_morel_soil) matByName.mat_morel_soil.color.set(p.soil);
        if (matByName.mat_morel_stem) matByName.mat_morel_stem.color.set(p.stem);
        if (matByName.mat_morel_cap_outer) matByName.mat_morel_cap_outer.color.set(p.outerCap);
        if (matByName.mat_morel_glow) {
            matByName.mat_morel_glow.color.set(p.innerGlow);
            setDayEmissive(matByName.mat_morel_glow, p.innerGlow, 0.18 * gPower);
            setNightEmissive(matByName.mat_morel_glow, p.innerGlow, p.glowIntensity * gPower);
        }
    });

    // 1. Plinth (Forest soil mound with rounded vinyl chibi design)
    const plinthMesh = markNamedPart(makeMesh('morel_soil_plinth', makeRoundedBox(L.plinthRadius * 2, L.plinthHeight, L.plinthRadius * 2, 0.08 * S, 2, 2.4), matSoil));
    plinthMesh.position.set(0, L.plinthHeight * 0.5, 0);
    animGroup.add(plinthMesh);

    // 2. Stem (Organic, beveled, and tapered stem with 1.6x flared roots)
    const stemPoints = [
        [0, 0, 0],
        [0, L.stemHeight * 0.25, 0],
        [0, L.stemHeight * 0.55, 0],
        [0, L.stemHeight * 0.90, 0]
    ];
    const stemRadii = [
        L.stemBaseRadius * 1.6, // Root flare
        L.stemBaseRadius * 1.1,
        L.stemBaseRadius * 0.95,
        L.stemTopRadius
    ];
    const stemGeo = makeTaperedTube(stemPoints, stemRadii, 8, 8, { profile: 'round', capEnds: true });
    const stemMesh = markNamedPart(makeMesh('morel_stem', stemGeo, matStem));
    stemMesh.position.set(0, L.plinthHeight * 0.8, 0);
    animGroup.add(stemMesh);

    // 3. Spongy Morel Cap (Using makeImplicitBlob for organic porous structures)
    const capYOffset = L.plinthHeight * 0.8 + L.stemHeight * 0.85;
    
    // Create the primary body and subtractive honeycomb cavities
    const blobPrimitives = [
        // Primary main bulb of the Morel Cap
        { op: 'add', pos: [0, 0, 0], posB: [0, L.capHeight * 0.85, 0], r: [L.capBaseRadius * 0.6, L.capBaseRadius * 1.1, L.capBaseRadius * 0.3], blend: 0.14 }
    ];

    // Procedural generation of organic honeycomb indents (porous subtraction nodes)
    const seedValue = 42;
    const numRows = 6;
    for (let r = 0; r < numRows; r++) {
        const u = r / (numRows - 1); // Vertically spanning the cap
        const currY = L.capHeight * (0.12 + u * 0.72);
        const ringRadius = L.capBaseRadius * (1.1 - Math.pow(u - 0.4, 2) * 1.5);
        const cavitiesOnRing = 5 + Math.round(u * 4); // Denser cavities towards the top
        
        for (let c = 0; c < cavitiesOnRing; c++) {
            const angle = (c / cavitiesOnRing) * Math.PI * 2 + (r * 0.42); // Offset spirals
            const cx = Math.sin(angle) * ringRadius;
            const cz = Math.cos(angle) * ringRadius;
            const cavityR = 0.08 * stageScale * S * (0.85 + 0.3 * Math.sin(r + c + seedValue));
            
            blobPrimitives.push({
                op: 'sub',
                pos: [cx, currY, cz],
                r: cavityR,
                blend: 0.065
            });
        }
    }

    const capOuterGeo = makeImplicitBlob(blobPrimitives, { resolution: 28, noiseAmp: 0.015, noiseFreq: 3.5, seed: seedValue });
    const capOuterMesh = markNamedPart(makeMesh('morel_cap_outer', capOuterGeo, matCapOuter));
    capOuterMesh.position.set(0, capYOffset, 0);
    animGroup.add(capOuterMesh);

    // Bioluminescent core nestled inside that peeps through the subtracted spongy pores
    const innerCoreGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.03 * S, 0], posB: [0, L.capHeight * 0.82, 0], r: [L.capBaseRadius * 0.52, L.capBaseRadius * 1.0, L.capBaseRadius * 0.22], blend: 0.12 }
    ], { resolution: 18 });
    const capInnerMesh = makeMesh('morel_cap_inner_glow', innerCoreGeo, matGlow, false);
    capInnerMesh.position.set(0, capYOffset, 0);
    animGroup.add(capInnerMesh);

    // 4. Ground Undergrowth Scatter Debris (Moss clumps & fallen forest debris)
    if (hasUndergrowthDebris) {
        const mossGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.1, scaleY: 0.7, scaleZ: 1.2 });
        for (const [mi, mx, mz, mScale] of [
            [1, L.plinthRadius * 0.55, L.plinthRadius * 0.4, 1.2],
            [2, -L.plinthRadius * 0.6, L.plinthRadius * 0.25, 0.95],
            [3, -L.plinthRadius * 0.2, -L.plinthRadius * 0.65, 1.1],
            [4, L.plinthRadius * 0.45, -L.plinthRadius * 0.5, 0.8]
        ]) {
            const moss = makeMesh(`morel_moss_patch_${mi}`, mossGeo, matFlora);
            moss.position.set(mx, L.plinthHeight * 0.9, mz);
            moss.scale.set(mScale, mScale, mScale);
            animGroup.add(moss);
        }
        mossGeo.dispose();
    }

    // 5. Autonav Sockets and Rig Colliders
    addSocket('gathering_node', animGroup, [0, L.plinthHeight * 0.9, 0], [0, 0, 0], { accepts: ['gather_basket'] });
    addSocket('flora_glow_vfx', animGroup, [0, capYOffset + L.capHeight * 0.5, 0], [0, 0, 0], { accepts: ['vfx_glow_puffs'] });
    
    addAutoCollider(animGroup, { name: 'col_morel_mushroom', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
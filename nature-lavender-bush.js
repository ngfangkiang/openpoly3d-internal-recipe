// Asset: nature_lavender_bush | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Style: vinyl_chibi | rigClass: static_diorama
// Hand-sculpted procedural high-detail miniature Lavender Bush diorama on a rustic stone plinth.

export const meta = {
    id: 'nature_lavender_bush',
    name: 'Lavender Bush',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_scatter', 'interactive_gather', 'nature_diorama'],
    sceneTags: ['nature', 'foliage', 'bush', 'flower', 'lavender', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_purple', options: ['royal_purple', 'deep_magenta', 'soft_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bushHeight: { type: 'number', group: 'proportion', default: 1.1, min: 0.85, max: 1.45, step: 0.1 },
        bushSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        flowerDensity: { type: 'number', group: 'structure', default: 8, min: 5, max: 12, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Purple Bush', values: { colorway: 'royal_purple', accentColor: '', bushHeight: 1.1, bushSpread: 1.0, flowerDensity: 8, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Violet Tuft', values: { colorway: 'soft_violet', accentColor: '', bushHeight: 0.85, bushSpread: 0.8, flowerDensity: 5, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Flourishing Field Bush', values: { colorway: 'royal_purple', accentColor: '', bushHeight: 1.45, bushSpread: 1.3, flowerDensity: 12, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Bloom', values: { colorway: 'deep_magenta', accentColor: '#00FFCC', bushHeight: 1.1, bushSpread: 1.0, flowerDensity: 9, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dense Wild Violet', values: { colorway: 'soft_violet', accentColor: '#FF66B2', bushHeight: 1.25, bushSpread: 1.1, flowerDensity: 10, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['nature_ancient_oak', 'nature_wild_shroom', 'nature_mossy_boulder', 'nature_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_purple', 'deep_magenta', 'soft_violet'], 'royal_purple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bushHeight = clamp(options.bushHeight, 0.85, 1.45, 1.1);
    const bushSpread = clamp(options.bushSpread, 0.8, 1.3, 1.0);
    const flowerDensity = clamp(options.flowerDensity, 5, 12, 8);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bushHeight, bushSpread, flowerDensity, nightMode, scale: S });

    // 60-30-10 Color Ratio Palette
    const PALETTES = {
        royal_purple: { soil: '#4B3621', stem: '#3B5E2B', leaf: '#557A46', flower: '#6C48C5', glow: '#B1AFFF' },
        deep_magenta: { soil: '#3D2B1F', stem: '#2E4C1F', leaf: '#436850', flower: '#D80032', glow: '#FF9EAA' },
        soft_violet: { soil: '#523A28', stem: '#406030', leaf: '#658864', flower: '#A594F9', glow: '#CDC1FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_purple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.6 * S,
        plinthH: 0.16 * S,
        plinthD: 1.6 * S,
        soilR: 0.72 * S,
        soilH: 0.12 * S,
        bushH: bushHeight * S,
        bushW: bushSpread * S
    });

    // PBR Roughness Ladder (matte soil, organic bark/leaves, glossy petals)
    const matStone = makeMat('mat_bush_stone', 'stone_mineral', { color: '#7A828E', roughness: 0.88, metalness: 0.04 });
    const matSoil = makeMat('mat_bush_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.02 });
    const matStem = makeMat('mat_bush_stem', 'wood_natural', { color: pal.stem, roughness: 0.82, metalness: 0.02 });
    const matLeaf = makeMat('mat_bush_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.78, metalness: 0.02 });
    
    // Flower petals are glossy and slightly translucent-looking PBR
    const matFlower = makeMat('mat_bush_flower', 'cloth_accent', {
        color: pal.flower, roughness: 0.45, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: nightMode ? 1.35 : 0.0,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_purple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bush_soil) matByName.mat_bush_soil.color.set(p.soil);
        if (matByName.mat_bush_stem) matByName.mat_bush_stem.color.set(p.stem);
        if (matByName.mat_bush_leaf) matByName.mat_bush_leaf.color.set(p.leaf);
        if (matByName.mat_bush_flower) {
            matByName.mat_bush_flower.color.set(p.flower);
            setDayEmissive(matByName.mat_bush_flower, g, 0.12);
            setNightEmissive(matByName.mat_bush_flower, g, applied.nightMode ? 1.35 : 0.0);
        }
    });

    // Step 1: Rounded Miniature Diorama Plinth
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.5));
    const plinth = markNamedPart(makeMesh('lavender_plinth', plinthGeo, matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // Step 2: Soil Mound (Perfect boundary fit, no overhangs)
    const soilGeo = makeSmoothBlob(L.soilR, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.0, scaleY: 0.35, scaleZ: 1.0 });
    const soil = makeMesh('lavender_soil', soilGeo, matSoil);
    soil.position.set(0, L.plinthH - 0.01 * S, 0);
    animGroup.add(soil);

    // Step 3: Bush Base Foliage (Cloud-Puff Vinyl Canopies First)
    const baseBushGeo = makeSmoothBlob(0.48 * L.bushW, { wSeg: 14, hSeg: 10, amp: 0.08, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.1 });
    const baseBushY = L.plinthH + 0.18 * S;
    const baseBush = markNamedPart(makeMesh('lavender_base_bush', baseBushGeo, matLeaf));
    baseBush.position.set(0, baseBushY, 0);
    animGroup.add(baseBush);

    // Cluster secondary foliage tufts around base for volumetric asymmetric variety
    const secondaryTuftGeo = makeSmoothBlob(0.28 * L.bushW, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.8, scaleZ: 1.0 });
    const tuftOffsets = [
        [0.34 * L.bushW, -0.04 * S, 0.28 * L.bushW, 1.05],
        [-0.38 * L.bushW, 0.02 * S, -0.22 * L.bushW, 0.9],
        [-0.18 * L.bushW, -0.02 * S, 0.38 * L.bushW, 1.1],
        [0.26 * L.bushW, 0.04 * S, -0.34 * L.bushW, 0.95]
    ];
    for (let i = 0; i < tuftOffsets.length; i++) {
        const [tx, ty, tz, tScale] = tuftOffsets[i];
        const tuft = makeMesh(`lavender_base_tuft_${i}`, secondaryTuftGeo, matLeaf);
        tuft.position.set(tx, baseBushY + ty, tz);
        tuft.scale.setScalar(tScale);
        animGroup.add(tuft);
    }

    // Step 4: Sprouting Lavender Flower Stalks (Thicker, chunkier stylized aesthetic)
    const stalkSegs = 6;
    const maxStalks = flowerDensity;
    for (let s = 0; s < maxStalks; s++) {
        // Distribute stalks in a semi-spherical spray pattern
        const fraction = s / maxStalks;
        const angle = fraction * Math.PI * 2 + (rand() * 0.4);
        const radiusDist = 0.25 * L.bushW + (rand() * 0.15 * L.bushW);
        const sx = Math.sin(angle) * radiusDist;
        const sz = Math.cos(angle) * radiusDist;

        // Custom stylized spline curve stretching upwards and outwards
        const stalkH = (L.bushH * 0.72) + (rand() * 0.32 * S);
        const tiltX = Math.sin(angle) * (0.22 + rand() * 0.14);
        const tiltZ = Math.cos(angle) * (0.22 + rand() * 0.14);

        const pt0 = [sx, baseBushY, sz];
        const pt1 = [sx + tiltX * 0.3 * stalkH, baseBushY + 0.3 * stalkH, sz + tiltZ * 0.3 * stalkH];
        const pt2 = [sx + tiltX * 0.7 * stalkH, baseBushY + 0.7 * stalkH, sz + tiltZ * 0.7 * stalkH];
        const pt3 = [sx + tiltX * stalkH, baseBushY + stalkH, sz + tiltZ * stalkH];

        // Format path as standard Vec3 array
        const points = [pt0, pt1, pt2, pt3];
        const radii = [0.038 * S, 0.032 * S, 0.024 * S, 0.016 * S];

        // Make the bent woody stem structure
        const stemGeo = makeTaperedTube(points, radii, stalkSegs, 6, { profile: 'round' });
        const stemMesh = makeMesh(`lavender_stem_${s}`, stemGeo, matStem);
        animGroup.add(stemMesh);

        // Step 5: Stacked Shingled Flower Buds (Procedurally placed up the upper half of the stem)
        const flowerBudGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.2, scaleY: 1.8, scaleZ: 1.2 });
        const budCount = 4 + Math.floor(rand() * 4);
        for (let b = 0; b < budCount; b++) {
            const t = 0.52 + (b / (budCount - 1)) * 0.44; // Anchor along the top half
            const bx = pt0[0] * (1 - t) * (1 - t) * (1 - t) + 3 * pt1[0] * t * (1 - t) * (1 - t) + 3 * pt2[0] * t * t * (1 - t) + pt3[0] * t * t * t;
            const by = pt0[1] * (1 - t) * (1 - t) * (1 - t) + 3 * pt1[1] * t * (1 - t) * (1 - t) + 3 * pt2[1] * t * t * (1 - t) + pt3[1] * t * t * t;
            const bz = pt0[2] * (1 - t) * (1 - t) * (1 - t) + 3 * pt1[2] * t * (1 - t) * (1 - t) + 3 * pt2[2] * t * t * (1 - t) + pt3[2] * t * t * t;

            // Form cute circular clusters of three petite round vinyl blooms per node
            const petalGroup = K.makeGroup(`lavender_node_${s}_bud_${b}`);
            petalGroup.position.set(bx, by, bz);

            const clusterRadius = 0.045 * S;
            for (let petal = 0; petal < 3; petal++) {
                const pAngle = (petal / 3) * Math.PI * 2 + (b * 0.5);
                const px = Math.sin(pAngle) * clusterRadius;
                const pz = Math.cos(pAngle) * clusterRadius;

                const petalMesh = makeMesh(`lavender_petal_${s}_${b}_${petal}`, flowerBudGeo, matFlower);
                petalMesh.position.set(px, (rand() - 0.5) * 0.02 * S, pz);
                petalMesh.rotation.set(rand() * 0.3, pAngle, rand() * 0.3);
                petalGroup.add(petalMesh);
            }
            animGroup.add(petalGroup);
        }
        flowerBudGeo.dispose();
    }

    // Step 6: Socket Tags & Clean Ground Physics
    addSocket('gather_point', animGroup, [0, baseBushY, 0], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('vfx_status', animGroup, [0, baseBushY + L.bushH, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_lavender_bush_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
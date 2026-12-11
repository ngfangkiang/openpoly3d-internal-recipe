// Asset: yucca_desert_plant | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Description: Stylized chunky Yucca plant with segmented rosettes, sword leaves, and cream-white bloom stalks on a diorama plinth.

export const meta = {
    id: 'yucca_desert_plant',
    name: 'Yucca Desert Plant',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['placeable_floor', 'destructible_debris', 'customizable_colorway'],
    sceneTags: ['nature', 'foliage', 'desert', 'shrub', 'yucca', 'arid', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_oasis', options: ['desert_oasis', 'sunburnt_clay', 'mystic_cactus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 0.82, min: 0.50, max: 1.20, step: 0.1 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.10, min: 0.80, max: 1.40, step: 0.1 },
        hasFlowers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oasis Yucca', values: { colorway: 'desert_oasis', accentColor: '', trunkHeight: 0.82, foliageSpread: 1.10, hasFlowers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Yucca', values: { colorway: 'desert_oasis', accentColor: '', trunkHeight: 0.50, foliageSpread: 0.80, hasFlowers: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Elder Joshua Tree', values: { colorway: 'sunburnt_clay', accentColor: '', trunkHeight: 1.20, foliageSpread: 1.40, hasFlowers: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Bloom', values: { colorway: 'mystic_cactus', accentColor: '#00E5FF', trunkHeight: 0.85, foliageSpread: 1.15, hasFlowers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunburnt Dry Shrub', values: { colorway: 'sunburnt_clay', accentColor: '#FF9E2C', trunkHeight: 0.90, foliageSpread: 1.20, hasFlowers: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['saguaro_cactus', 'desert_ruin_pillar', 'sand_dune_scatter', 'clay_oil_urn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeOffsetGroup, makeMat, makeMesh, makeRoundedBox,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_oasis', 'sunburnt_clay', 'mystic_cactus'], 'desert_oasis');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 0.50, 1.20, 0.82);
    const foliageSpread = clamp(options.foliageSpread, 0.80, 1.40, 1.10);
    const hasFlowers = options.hasFlowers !== undefined ? Boolean(options.hasFlowers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, foliageSpread, hasFlowers, nightMode, scale: S });

    const PALETTES = {
        desert_oasis: { bark: '#5E4633', leaf: '#4A7A3E', dryLeaf: '#B58E58', bloom: '#FFFFE0', soil: '#D2A172', glow: '#FFEAA7' },
        sunburnt_clay: { bark: '#4E3629', leaf: '#827D3B', dryLeaf: '#A5683C', bloom: '#FFF5E1', soil: '#BC7B54', glow: '#FF9E2C' },
        mystic_cactus: { bark: '#2D3142', leaf: '#1B4D3E', dryLeaf: '#5F506B', bloom: '#E8EAFF', soil: '#4F5D75', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_oasis;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthRadius: 0.94 * S, plinthHeight: 0.16 * S,
        trunkH: trunkHeight * S, trunkR: 0.08 * S, flareR: 0.16 * S,
        spread: foliageSpread * S,
        bloomH: 0.62 * S, bloomR: 0.045 * S
    });

    // 5-Tier PBR Roughness & Metalness Mapping
    const matPlinth = makeMat('mat_yucca_soil', 'primary_surface', { color: pal.soil, roughness: 0.90, metalness: 0.02 });
    const matBark = makeMat('mat_yucca_bark', 'wood_natural', { color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matLeaf = makeMat('mat_yucca_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.52, metalness: 0.04 });
    const matDryLeaf = makeMat('mat_yucca_dry', 'primary_surface', { color: pal.dryLeaf, roughness: 0.76, metalness: 0.02 });
    const matBloom = makeMat('mat_yucca_bloom', 'organic_skin', { color: pal.bloom, roughness: 0.42, metalness: 0.05 });
    const matGlow = makeMat('mat_yucca_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_oasis;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_yucca_soil) matByName.mat_yucca_soil.color.set(p.soil);
        if (matByName.mat_yucca_bark) matByName.mat_yucca_bark.color.set(p.bark);
        if (matByName.mat_yucca_leaf) matByName.mat_yucca_leaf.color.set(p.leaf);
        if (matByName.mat_yucca_dry) matByName.mat_yucca_dry.color.set(p.dryLeaf);
        if (matByName.mat_yucca_bloom) matByName.mat_yucca_bloom.color.set(p.bloom);
        if (matByName.mat_yucca_glow) {
            matByName.mat_yucca_glow.color.set(g);
            setDayEmissive(matByName.mat_yucca_glow, g, 0.10);
            setNightEmissive(matByName.mat_yucca_glow, g, 1.50);
        }
    });

    // Step 1: Base Diorama Soil Plinth
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthRadius * 2, L.plinthHeight, L.plinthRadius * 2, 0.06 * S, 2, 2.4));
    const plinthMesh = markNamedPart(makeMesh('yucca_soil_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthHeight * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    // Small decorative rocks on the sandy soil plinth
    const rockMat = makeMat('mat_yucca_pebble', 'stone_mineral', { color: '#8F857D', roughness: 0.88, metalness: 0.05 });
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.03 })));
    for (const [ri, rx, rz, scaleFactor] of [[1, 0.44, -0.32, 1.1], [2, -0.52, 0.28, 0.8]]) {
        const rock = makeMesh(`yucca_sand_pebble_${ri}`, rockGeo, rockMat);
        rock.scale.setScalar(scaleFactor);
        rock.position.set(rx * L.plinthRadius, L.plinthHeight - 0.01 * S, rz * L.plinthRadius);
        animGroup.add(rock);
    }

    // Step 2: Thick Fibrous Bark Trunk & Branches (Joshua Tree style)
    const trunkGroup = makeOffsetGroup(animGroup, 'yucca_trunk_base', { pos: [0, L.plinthHeight - 0.01 * S, 0] });
    
    // Main Trunk with 1.6x Flared Roots (watertight, embedded)
    const mainTrunkPts = [
        new THREE.Vector3(0, -0.02 * S, 0),
        new THREE.Vector3(0, L.trunkH * 0.4, 0),
        new THREE.Vector3(0, L.trunkH * 0.8, 0)
    ];
    const mainTrunkRadii = [L.flareR, L.trunkR * 1.2, L.trunkR];
    const mainTrunkGeo = makeTaperedTube(mainTrunkPts, mainTrunkRadii, 8, 6, { profile: 'round', closed: true });
    const mainTrunkMesh = markNamedPart(makeMesh('yucca_main_trunk', mainTrunkGeo, matBark));
    trunkGroup.add(mainTrunkMesh);
    mainTrunkGeo.dispose();

    // Branched Rosette Heads (Asymmetrical offsets)
    const rosettes = [
        { name: 'main_head', pos: [0, L.trunkH * 0.8, 0], scale: 1.0, angleY: 0 },
        { name: 'sub_head_l', pos: [-0.18 * S, L.trunkH * 0.72, -0.08 * S], scale: 0.74, angleY: 1.2 },
        { name: 'sub_head_r', pos: [0.16 * S, L.trunkH * 0.65, 0.12 * S], scale: 0.66, angleY: -1.8 }
    ];

    rosettes.forEach((head) => {
        const headOffset = makeOffsetGroup(trunkGroup, `yucca_rosette_${head.name}`, { pos: head.pos });
        
        // Secondary Bark Neck
        if (head.name !== 'main_head') {
            const neckPts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(head.pos[0] * -0.4, 0.08 * S, head.pos[2] * -0.4)];
            const neckGeo = makeTaperedTube(neckPts, [L.trunkR * 0.9 * head.scale, L.trunkR * 0.7 * head.scale], 4, 6, { profile: 'round', closed: true });
            const neckMesh = makeMesh(`yucca_neck_${head.name}`, neckGeo, matBark);
            headOffset.add(neckMesh);
            neckGeo.dispose();
        }

        // Rosette leaves construction (Sword leaves spiralling out)
        const numLeafTiers = 5;
        const leavesPerTier = 8;
        
        for (let t = 0; t < numLeafTiers; t++) {
            const tFrac = t / (numLeafTiers - 1);
            // Lower leaves are longer, sunburnt/dried. Upper are crisp green.
            const leafLen = L.spread * 0.38 * (1.1 - tFrac * 0.3) * head.scale;
            const leafW = 0.035 * S * (1.2 - tFrac * 0.4) * head.scale;
            const tiltAngle = -0.15 + tFrac * 1.05; // Outwards to upright
            const activeMat = t < 2 ? matDryLeaf : matLeaf; // Base dry leaves

            const leafPts = [
                new THREE.Vector3(0, 0, 0),
                new THREE.Vector3(0, leafLen * 0.4, leafLen * 0.14),
                new THREE.Vector3(0, leafLen, leafLen * 0.05)
            ];
            const leafRadii = [leafW, leafW * 0.7, 0.003 * S];
            const leafGeo = makeTaperedTube(leafPts, leafRadii, 6, 4, { profile: 'strap', aspect: 1.6, closed: true });

            for (let i = 0; i < leavesPerTier; i++) {
                const stepRad = (i / leavesPerTier) * Math.PI * 2 + (t * 0.38) + head.angleY;
                const leafPosOffset = makeOffsetGroup(headOffset, `yucca_leaf_${head.name}_t${t}_i${i}`, {
                    rot: [tiltAngle, stepRad, 0.04 * Math.sin(stepRad)],
                    pos: [Math.sin(stepRad) * 0.02 * S, tFrac * 0.06 * S, Math.cos(stepRad) * 0.02 * S]
                });
                const leafMesh = makeMesh(`leaf_mesh_${head.name}_t${t}_i${i}`, leafGeo, activeMat);
                leafPosOffset.add(leafMesh);
            }
            leafGeo.dispose();
        }

        // Step 3: Tall Cream-White Bloom Stalk (Central flower spike)
        if (hasFlowers && head.name === 'main_head') {
            const bloomOffset = makeOffsetGroup(headOffset, 'yucca_bloom_stalk', { pos: [0, 0.12 * S, 0] });
            
            // Fleshy green core stalk
            const stalkPts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, L.bloomH, 0)];
            const stalkGeo = makeTaperedTube(stalkPts, [0.016 * S, 0.005 * S], 6, 5, { profile: 'round', closed: true });
            const stalkMesh = makeMesh('yucca_bloom_stalk_stem', stalkGeo, matLeaf);
            bloomOffset.add(stalkMesh);
            stalkGeo.dispose();

            // Shingled bell blossoms (clustered heavy on bottom, tapering to top)
            const numBlossoms = 22;
            const bellGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.012, scaleY: 1.4 }));

            for (let b = 0; b < numBlossoms; b++) {
                const bFrac = b / (numBlossoms - 1);
                const bHeight = 0.10 * S + bFrac * (L.bloomH - 0.12 * S);
                const bRadius = 0.14 * S * (1.0 - bFrac * 0.85); // Concentrated near base
                const bAngle = b * 2.39996; // Golden angle phyllotaxis distribution
                
                const bX = Math.sin(bAngle) * bRadius;
                const bZ = Math.cos(bAngle) * bRadius;

                // Alternate emissive bell blossoms during night Mode
                const assignedMat = (nightMode && b % 3 === 0) ? matGlow : matBloom;

                const blossom = makeMesh(`yucca_bell_${b}`, bellGeo, assignedMat);
                blossom.position.set(bX, bHeight, bZ);
                blossom.rotation.set(0.6 + bFrac * 0.3, bAngle, 0); // Nodding downwards
                bloomOffset.add(blossom);
            }
            bellGeo.dispose();
        }
    });

    // Step 4: Sockets and Physics Colliders
    addSocket('front_entry', animGroup, [0, L.plinthHeight, L.plinthRadius * 0.82], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('top_mount', animGroup, [0, L.plinthHeight + L.trunkH + (hasFlowers ? L.bloomH : 0.2 * S), 0], [0, 0, 0], { accepts: ['vfx_status'] });

    // Precise Capsule collider centered around the trunk base
    addAutoCollider(animGroup, { name: 'col_yucca_trunk', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });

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
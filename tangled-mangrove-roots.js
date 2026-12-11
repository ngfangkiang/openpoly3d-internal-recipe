// Asset: tangled_mangrove_roots | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Description: Gnarled, looping mangrove roots rising from a smooth swampy plinth base.
// Includes mossy clumping overlays and organic wet-bark textures.

export const meta = {
    id: 'tangled_mangrove_roots',
    name: 'Tangled Mangrove Roots',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_scatter', 'understory_cover', 'water_contact'],
    sceneTags: ['nature', 'roots', 'swamp', 'marsh', 'mangrove', 'mossy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'murky_estuary', options: ['murky_estuary', 'overgrown_bayou', 'toxic_mire'] },
        rootDensity: { type: 'select', group: 'structure', default: 'dense_tangle', options: ['sparse_loop', 'dense_tangle', 'ultra_overgrown'] },
        gnarledTwist: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.1 },
        mossyGrowth: { type: 'number', group: 'structure', default: 0.8, min: 0.0, max: 1.5, step: 0.1 },
        bioLuminescence: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tangled Estuary Roots', values: { colorway: 'murky_estuary', rootDensity: 'dense_tangle', gnarledTwist: 1.0, mossyGrowth: 0.8, bioLuminescence: false, scale: 1.0 } },
        compact_min: { label: 'Sparse Swamp Arch', values: { colorway: 'overgrown_bayou', rootDensity: 'sparse_loop', gnarledTwist: 0.7, mossyGrowth: 0.4, bioLuminescence: false, scale: 0.8 } },
        grand_max: { label: 'Overgrown Root Throne', values: { colorway: 'overgrown_bayou', rootDensity: 'ultra_overgrown', gnarledTwist: 1.3, mossyGrowth: 1.2, bioLuminescence: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Mire', values: { colorway: 'toxic_mire', rootDensity: 'dense_tangle', gnarledTwist: 1.1, mossyGrowth: 1.0, bioLuminescence: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Muddy Archway', values: { colorway: 'murky_estuary', rootDensity: 'dense_tangle', gnarledTwist: 1.4, mossyGrowth: 0.0, bioLuminescence: false, scale: 1.0 } }
    },
    relatedAssets: ['swamp_marsh_hex_tile', 'mossy_ruin_pillar', 'swamp_willow_tree', 'firefly_signifier_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['murky_estuary', 'overgrown_bayou', 'toxic_mire'], 'murky_estuary');
    const rootDensity = pick(options.rootDensity, ['sparse_loop', 'dense_tangle', 'ultra_overgrown'], 'dense_tangle');
    const gnarledTwist = clamp(options.gnarledTwist, 0.6, 1.4, 1.0);
    const mossyGrowth = clamp(options.mossyGrowth, 0.0, 1.5, 0.8);
    const bioLuminescence = Boolean(options.bioLuminescence);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, rootDensity, gnarledTwist, mossyGrowth, bioLuminescence, scale: S });

    const PALETTES = {
        murky_estuary: { bark: '#523A28', mud: '#3A2E2B', water: '#3C402E', moss: '#5B693A', glow: '#00E5FF' },
        overgrown_bayou: { bark: '#3D2F23', mud: '#2B231D', water: '#273427', moss: '#6E853C', glow: '#FF9E2C' },
        toxic_mire: { bark: '#353A47', mud: '#1F222B', water: '#3D5535', moss: '#39A35D', glow: '#4DFF4D' }
    };
    const pal = PALETTES[colorway] || PALETTES.murky_estuary;
    const glowHex = resolveHex(options.accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 2.8 * S, plinthH: 0.18 * S, plinthD: 2.8 * S,
        centralHeight: 1.8 * S,
        coreRadius: 0.22 * S,
        rootCount: rootDensity === 'sparse_loop' ? 3 : (rootDensity === 'dense_tangle' ? 5 : 8)
    });

    // materials setup
    const matBark = makeMat('mat_mangrove_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.72, metalness: 0.05, microKind: 'bark', aoBottom: 0.35
    });
    const matWaterPlinth = makeMat('mat_mangrove_water', 'primary_surface', {
        color: pal.water, roughness: 0.12, metalness: 0.25, surfaceFinish: 'glossy', clearcoat: 0.8, clearcoatRoughness: 0.1
    });
    const matMud = makeMat('mat_mangrove_mud', 'primary_surface', {
        color: pal.mud, roughness: 0.88, metalness: 0.02, aoBottom: 0.45
    });
    const matMoss = makeMat('mat_mangrove_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.90, metalness: 0.01, aoMode: 'cool'
    });
    const matFungusGlow = makeMat('mat_mangrove_glow', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: bioLuminescence ? 1.6 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.murky_estuary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mangrove_bark) matByName.mat_mangrove_bark.color.set(p.bark);
        if (matByName.mat_mangrove_water) matByName.mat_mangrove_water.color.set(p.water);
        if (matByName.mat_mangrove_mud) matByName.mat_mangrove_mud.color.set(p.mud);
        if (matByName.mat_mangrove_moss) matByName.mat_mangrove_moss.color.set(p.moss);
        if (matByName.mat_mangrove_glow) {
            matByName.mat_mangrove_glow.color.set(g);
            setDayEmissive(matByName.mat_mangrove_glow, g, 0.15);
            setNightEmissive(matByName.mat_mangrove_glow, g, 1.6);
        }
    });

    // 1. Water Plinth Base
    const plinth = markNamedPart(makeMesh('mangrove_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.5), matWaterPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Mud mounds seating at bottom
    const moundGeo = makeSmoothBlob(0.68 * S, { wSeg: 12, hSeg: 10, amp: 0.15, scaleX: 1.4, scaleY: 0.44, scaleZ: 1.2 });
    const mudCenter = makeMesh('mangrove_mud_center', moundGeo, matMud);
    mudCenter.position.set(0, L.plinthH * 0.9, 0);
    animGroup.add(mudCenter);
    moundGeo.dispose();

    // 3. Generating the Tangled Roots (Beveled Tapered Tubes looping down)
    // Primary trunk hub from which roots sweep outwards and downwards
    const trunkHubGeo = makeRoundedBox(L.coreRadius * 2.1, L.centralHeight * 0.45, L.coreRadius * 2.1, L.coreRadius * 0.4, 2, 2.45, 0.86);
    const trunkHub = makeMesh('mangrove_trunk_hub', trunkHubGeo, matBark);
    trunkHub.position.set(0, (L.plinthH + L.centralHeight * 0.72), 0);
    animGroup.add(trunkHub);
    trunkHubGeo.dispose();

    // Loop geometries defining natural organic arches
    const generateRootSplinePoints = (index, total) => {
        const angle = (index / total) * Math.PI * 2 + (index * 0.12 * gnarledTwist);
        const radiusOut = (0.78 + (index % 3) * 0.15) * S * gnarledTwist;
        
        // Arc points starting high at the trunk hub and curling down below the water plinth level
        const startX = 0.05 * Math.sin(angle) * S;
        const startY = (L.plinthH + L.centralHeight * 0.76);
        const startZ = 0.05 * Math.cos(angle) * S;

        const midX = Math.sin(angle) * radiusOut * 0.58;
        const midY = (L.plinthH + L.centralHeight * 0.44);
        const midZ = Math.cos(angle) * radiusOut * 0.58;

        const bowX = Math.sin(angle + 0.35 * gnarledTwist) * radiusOut * 1.05;
        const bowY = L.plinthH * 1.5;
        const bowZ = Math.cos(angle + 0.35 * gnarledTwist) * radiusOut * 1.05;

        // Embed root base securely into the mud plinth
        const endX = Math.sin(angle + 0.52 * gnarledTwist) * radiusOut * 1.15;
        const endY = L.plinthH * 0.42; 
        const endZ = Math.cos(angle + 0.52 * gnarledTwist) * radiusOut * 1.15;

        return [
            new THREE.Vector3(startX, startY, startZ),
            new THREE.Vector3(midX, midY, midZ),
            new THREE.Vector3(bowX, bowY, bowZ),
            new THREE.Vector3(endX, endY, endZ)
        ];
    };

    for (let i = 0; i < L.rootCount; i++) {
        const rootPoints = generateRootSplinePoints(i, L.rootCount);
        const rootRadii = [L.coreRadius * 0.76, L.coreRadius * 0.94, L.coreRadius * 0.74, L.coreRadius * 0.48];
        const rootGeo = makeTaperedTube(rootPoints, rootRadii, 14, 8, { capEnds: true, profile: 'round' });
        
        const rootMesh = markNamedPart(makeMesh(`mangrove_root_arch_${i}`, rootGeo, matBark));
        animGroup.add(rootMesh);
    }

    // 4. Moss Growth overlay blobs (Tertiary structure)
    if (mossyGrowth > 0.05) {
        const mossBlobGeo = makeSmoothBlob(0.38 * S * mossyGrowth, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.32, scaleY: 0.65, scaleZ: 1.1 });
        const mossCount = rootDensity === 'sparse_loop' ? 3 : 5;
        for (let j = 0; j < mossCount; j++) {
            const angle = (j / mossCount) * Math.PI * 2 + 0.45;
            const radius = 0.55 * S;
            const mx = Math.sin(angle) * radius;
            const my = L.plinthH + L.centralHeight * 0.48;
            const mz = Math.cos(angle) * radius;

            const mossPatch = makeMesh(`mangrove_moss_clump_${j}`, mossBlobGeo, matMoss);
            mossPatch.position.set(mx, my, mz);
            mossPatch.rotation.set(0.12 * j, 0.45 * j, -0.08 * j);
            animGroup.add(mossPatch);
        }
        mossBlobGeo.dispose();
    }

    // 5. Bio-Luminescent Marsh Mushrooms (Tertiary state glows)
    if (bioLuminescence) {
        const shroomCapGeo = makeSmoothBlob(0.12 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 0.62 });
        const shroomStemGeo = makeRoundedBox(0.03 * S, 0.16 * S, 0.03 * S, 0.01 * S, 1, 2.4);

        for (let k = 0; k < 4; k++) {
            const angle = (k / 4) * Math.PI * 2 + 0.22;
            const radius = 0.44 * S;
            const sx = Math.sin(angle) * radius;
            const sy = L.plinthH + 0.15 * S;
            const sz = Math.cos(angle) * radius;

            const cap = makeMesh(`mangrove_shroom_cap_${k}`, shroomCapGeo, matFungusGlow);
            cap.position.set(sx, sy + 0.08 * S, sz);
            const stem = makeMesh(`mangrove_shroom_stem_${k}`, shroomStemGeo, matBark);
            stem.position.set(sx, sy, sz);

            animGroup.add(cap, stem);
        }
        shroomCapGeo.dispose();
        shroomStemGeo.dispose();
    }

    // Standard game attachments and boundaries
    addSocket('nature_scatter', animGroup, [0, L.plinthH + L.centralHeight * 0.68, 0], [0, 0, 0], { accepts: ['prop_small', 'character_npc'] });
    addAutoCollider(animGroup, { name: 'col_mangrove_tangle', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
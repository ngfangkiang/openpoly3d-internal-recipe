// Asset: spiky_joshua_tree | Pack: arid_desert | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'spiky_joshua_tree',
    name: 'Spiky Joshua Tree',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_foliage', 'arid_biome', 'obstacle_hazard'],
    sceneTags: ['nature', 'tree', 'desert', 'spiky', 'joshua', 'cactus', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_sun', options: ['desert_sun', 'oasis_green', 'dusty_canyon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.2 },
        canopySpread: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.0, step: 0.2 },
        spikeDensity: { type: 'select', group: 'structure', default: 'normal', options: ['sparse', 'normal', 'dense'] },
        nightGlow: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Joshua Tree', values: { colorway: 'desert_sun', accentColor: '', trunkHeight: 3.2, canopySpread: 2.4, spikeDensity: 'normal', nightGlow: false, scale: 1.0 } },
        compact_min: { label: 'Baby Spiky Shrub', values: { colorway: 'oasis_green', accentColor: '', trunkHeight: 2.6, canopySpread: 1.8, spikeDensity: 'sparse', nightGlow: false, scale: 0.8 } },
        grand_max: { label: 'Ancient Desert Sentinel', values: { colorway: 'dusty_canyon', accentColor: '', trunkHeight: 3.8, canopySpread: 3.0, spikeDensity: 'dense', nightGlow: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Bloom', values: { colorway: 'desert_sun', accentColor: '#00E5FF', trunkHeight: 3.2, canopySpread: 2.4, spikeDensity: 'dense', nightGlow: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Sparse Cactus', values: { colorway: 'dusty_canyon', accentColor: '#FF9E2C', trunkHeight: 2.8, canopySpread: 3.0, spikeDensity: 'sparse', nightGlow: false, scale: 1.1 } }
    },
    relatedAssets: ['stylized_desert_rock', 'sandy_dune_terrain', 'arid_ruins_column', 'prickly_pear_cactus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_sun', 'oasis_green', 'dusty_canyon'], 'desert_sun');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.6, 3.8, 3.2);
    const canopySpread = clamp(options.canopySpread, 1.8, 3.0, 2.4);
    const spikeDensity = pick(options.spikeDensity, ['sparse', 'normal', 'dense'], 'normal');
    const nightGlow = Boolean(options.nightGlow);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopySpread, spikeDensity, nightGlow, scale: S });

    const PALETTES = {
        desert_sun: { bark: '#8B5A2B', leaves: '#5B8C4F', rock: '#D2B48C', bloom: '#FFFFE0', glow: '#00E5FF' },
        oasis_green: { bark: '#6E473B', leaves: '#3F704D', rock: '#CDAF95', bloom: '#FFFACD', glow: '#FF9E2C' },
        dusty_canyon: { bark: '#5C4033', leaves: '#6E8B3D', rock: '#BC8F8F', bloom: '#FDF5E6', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_sun;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 2.2 * S, plinthH: 0.16 * S, plinthD: 2.2 * S,
        trunkBaseR: 0.22 * S, trunkTopR: 0.14 * S,
        trunkH: trunkHeight * S,
        canopyW: canopySpread * S
    });

    // Material definitions
    const matBark = makeMat('mat_joshua_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.90, metalness: 0.02, microKind: 'bark'
    });
    const matLeaves = makeMat('mat_joshua_leaves', 'primary_surface', {
        color: pal.leaves, roughness: 0.82, metalness: 0.04
    });
    const matPlinth = makeMat('mat_joshua_plinth', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02
    });
    const matBloom = makeMat('mat_joshua_bloom', 'emissive_core', {
        color: pal.bloom, roughness: 0.35, metalness: 0.05
    });
    const matGlow = makeMat('mat_joshua_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightGlow ? 1.5 : 0.1,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.1,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_sun;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_joshua_bark) matByName.mat_joshua_bark.color.set(p.bark);
        if (matByName.mat_joshua_leaves) matByName.mat_joshua_leaves.color.set(p.leaves);
        if (matByName.mat_joshua_plinth) matByName.mat_joshua_plinth.color.set(p.rock);
        if (matByName.mat_joshua_bloom) matByName.mat_joshua_bloom.color.set(p.bloom);
        if (matByName.mat_joshua_glow) {
            matByName.mat_joshua_glow.color.set(g);
            setDayEmissive(matByName.mat_joshua_glow, g, 0.1);
            setNightEmissive(matByName.mat_joshua_glow, g, 1.5);
        }
    });

    // 1. Plinth / Ground Scatter
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4));
    const plinthMesh = markNamedPart(makeMesh('joshua_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    // Decorative pebbles on plinth
    const pebbleGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.06 });
    for (let i = 0; i < 3; i++) {
        const pebble = makeMesh(`joshua_pebble_${i}`, pebbleGeo, matPlinth);
        const ang = (i * Math.PI * 2) / 3 + 0.5;
        const dist = 0.65 * S;
        pebble.position.set(Math.cos(ang) * dist, L.plinthH * 0.9, Math.sin(ang) * dist);
        pebble.scale.set(1.2 - i * 0.15, 0.6 + i * 0.1, 0.9 + i * 0.1);
        pebble.rotation.set(0.1 * i, 0.5 * i, -0.1 * i);
        animGroup.add(pebble);
    }
    pebbleGeo.dispose();

    // 2. Trunk & Branching Structure
    const trunkBaseY = L.plinthH - 0.01 * S;
    const mainTrunkParts = [
        [0, 0, 0],
        [0, L.trunkH * 0.35, 0],
        [0.08 * L.canopyW, L.trunkH * 0.55, 0.04 * L.canopyW]
    ].map(p => new THREE.Vector3(...p));

    const trunkGeo = makeTaperedTube(mainTrunkParts, [L.trunkBaseR, L.trunkBaseR * 0.85, L.trunkBaseR * 0.7], 12, 8, { profile: 'round' });
    const mainTrunk = markNamedPart(makeMesh('joshua_main_trunk', trunkGeo, matBark));
    mainTrunk.position.set(0, trunkBaseY, 0);
    animGroup.add(mainTrunk);

    // 3. Branches (Classic Joshua Tree angular/scruffy branching)
    const branches = [
        // Left Branch
        {
            name: 'branch_l',
            pts: [
                [0, L.trunkH * 0.32, 0],
                [-0.22 * L.canopyW, L.trunkH * 0.52, -0.06 * L.canopyW],
                [-0.34 * L.canopyW, L.trunkH * 0.72, -0.12 * L.canopyW]
            ],
            radii: [L.trunkBaseR * 0.75, L.trunkBaseR * 0.6, L.trunkBaseR * 0.48],
            tipPos: [-0.34 * L.canopyW, trunkBaseY + L.trunkH * 0.72, -0.12 * L.canopyW],
            tipRot: [0.15, 0.25, 0.3]
        },
        // Right Branch
        {
            name: 'branch_r',
            pts: [
                [0.08 * L.canopyW, L.trunkH * 0.53, 0.04 * L.canopyW],
                [0.32 * L.canopyW, L.trunkH * 0.68, 0.12 * L.canopyW],
                [0.38 * L.canopyW, L.trunkH * 0.88, 0.16 * L.canopyW]
            ],
            radii: [L.trunkBaseR * 0.7, L.trunkBaseR * 0.55, L.trunkBaseR * 0.45],
            tipPos: [0.38 * L.canopyW, trunkBaseY + L.trunkH * 0.88, 0.16 * L.canopyW],
            tipRot: [-0.2, -0.1, -0.4]
        },
        // Central/Back Branch
        {
            name: 'branch_b',
            pts: [
                [0, L.trunkH * 0.32, 0],
                [-0.04 * L.canopyW, L.trunkH * 0.62, -0.28 * L.canopyW],
                [-0.08 * L.canopyW, L.trunkH * 0.82, -0.36 * L.canopyW]
            ],
            radii: [L.trunkBaseR * 0.75, L.trunkBaseR * 0.58, L.trunkBaseR * 0.46],
            tipPos: [-0.08 * L.canopyW, trunkBaseY + L.trunkH * 0.82, -0.36 * L.canopyW],
            tipRot: [0.4, -0.3, 0.1]
        }
    ];

    branches.forEach(b => {
        const ptsVec = b.pts.map(p => new THREE.Vector3(...p));
        const branchGeo = makeTaperedTube(ptsVec, b.radii, 10, 8, { profile: 'round' });
        const branchMesh = makeMesh(b.name, branchGeo, matBark);
        branchMesh.position.set(0, trunkBaseY, 0);
        animGroup.add(branchMesh);
    });

    // 4. Spiky Leaf Canopies (Clustered Spiky Knots)
    const spikeCounts = { sparse: 12, normal: 20, dense: 30 };
    const numSpikes = spikeCounts[spikeDensity] || 20;

    // Helper to generate a single needle cluster/crown
    const buildSpikyCrown = (name, tipPos, scaleFactor = 1.0) => {
        const crownGroup = K.makeGroup(name);
        crownGroup.position.set(...tipPos);

        // Core base globe for the cluster
        const coreGeo = makeSmoothBlob(0.18 * S * scaleFactor, { wSeg: 6, hSeg: 6, amp: 0.05 });
        const coreMesh = makeMesh(`${name}_core`, coreGeo, matLeaves);
        crownGroup.add(coreMesh);

        // Procedural needles spreading outwards
        for (let i = 0; i < numSpikes; i++) {
            const t = i / numSpikes;
            const phi = Math.acos(1 - 2 * t); // Spherical distribution
            const theta = t * Math.PI * 2 * 3.4;

            const x = Math.sin(phi) * Math.cos(theta);
            const y = Math.cos(phi);
            const z = Math.sin(phi) * Math.sin(theta);

            // Avoid downward pointing needles piercing the trunk heavily
            if (y < -0.3) continue;

            const spLen = (0.35 + K.rand() * 0.25) * S * scaleFactor;
            const spRad = (0.012 + K.rand() * 0.008) * S * scaleFactor;

            const needlePts = [
                new THREE.Vector3(0, 0, 0),
                new THREE.Vector3(x * spLen * 0.5, y * spLen * 0.5, z * spLen * 0.5),
                new THREE.Vector3(x * spLen, y * spLen, z * spLen)
            ];

            const needleGeo = makeTaperedTube(needlePts, [spRad, spRad * 0.5, 0.002 * S], 4, 4, { profile: 'round' });
            const needleMesh = makeMesh(`${name}_spike_${i}`, needleGeo, matLeaves);
            crownGroup.add(needleMesh);
        }

        // 5. Desert Bloom (At the center of each spiky crown)
        const bloomGeo = makeSmoothBlob(0.12 * S * scaleFactor, { wSeg: 8, hSeg: 6, amp: 0.03, scaleY: 1.4 });
        const bloomMesh = makeMesh(`${name}_bloom`, bloomGeo, matBloom);
        bloomMesh.position.set(0, 0.1 * S, 0);
        crownGroup.add(bloomMesh);

        // Bioluminescent neon accent center
        const glowGeo = makeSmoothBlob(0.06 * S * scaleFactor, { wSeg: 6, hSeg: 6, amp: 0.01 });
        const glowMesh = makeMesh(`${name}_glow_bulb`, glowGeo, matGlow);
        glowMesh.position.set(0, 0.16 * S, 0);
        crownGroup.add(glowMesh);

        animGroup.add(crownGroup);
    };

    // Build spiky crowns at the main trunk top and each branch end
    const mainTipPos = [0.08 * L.canopyW, trunkBaseY + L.trunkH * 0.55, 0.04 * L.canopyW];
    buildSpikyCrown('canopy_main', mainTipPos, 1.15);

    branches.forEach((b, idx) => {
        buildSpikyCrown(`canopy_${b.name}`, b.tipPos, 0.95 - idx * 0.08);
    });

    // Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, 0.7 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addAutoCollider(animGroup, { name: 'col_joshua_tree', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
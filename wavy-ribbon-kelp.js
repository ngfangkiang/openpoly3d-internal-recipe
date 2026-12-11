// Asset: wavy_ribbon_kelp | Pack: underwater | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wavy_ribbon_kelp',
    name: 'Wavy Ribbon Kelp',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage', 'marine_reef', 'water_sway'],
    sceneTags: ['nature', 'underwater', 'kelp', 'seaweed', 'reef', 'foliage'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_forest', options: ['emerald_forest', 'deep_sea_gold', 'bioluminescent_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.5, max: 3.5, step: 0.25 },
        foliageDensity: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Stately Ocean Giant', values: { colorway: 'emerald_forest', accentColor: '', stalkHeight: 2.2, foliageDensity: 5, hasPlinth: true, nightMode: false } },
        compact_min: { label: 'Tidal Pool Sapling', values: { colorway: 'deep_sea_gold', accentColor: '', stalkHeight: 1.5, foliageDensity: 3, hasPlinth: false, nightMode: false } },
        grand_max: { label: 'Deep Abyssal Canopy', values: { colorway: 'emerald_forest', accentColor: '', stalkHeight: 3.5, foliageDensity: 7, hasPlinth: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Reef Peak', values: { colorway: 'bioluminescent_neon', accentColor: '#00E5FF', stalkHeight: 2.5, foliageDensity: 6, hasPlinth: true, nightMode: true } },
        alt_silhouette: { label: 'Sunken Amber Kelp', values: { colorway: 'deep_sea_gold', accentColor: '#FF9E2C', stalkHeight: 3.0, foliageDensity: 4, hasPlinth: true, nightMode: false } }
    },
    relatedAssets: ['sea_anemone_cluster', 'coral_growth_reef', 'brain_coral_dome', 'sea_eroded_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_forest', 'deep_sea_gold', 'bioluminescent_neon'], 'emerald_forest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkHeight = clamp(options.stalkHeight, 1.5, 3.5, 2.2);
    const foliageDensity = clampInt(options.foliageDensity, 3, 7, 5);
    const hasPlinth = options.hasPlinth !== undefined ? Boolean(options.hasPlinth) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stalkHeight, foliageDensity, hasPlinth, nightMode });

    // Undersea / Kelp Theme Palettes
    const PALETTES = {
        emerald_forest: { main: '#2A7246', trim: '#43AA64', hardware: '#1E462F', glow: '#67E38C', plinth: '#5B626C' },
        deep_sea_gold: { main: '#A67026', trim: '#D69E3A', hardware: '#6E4513', glow: '#FF9E2C', plinth: '#4C4843' },
        bioluminescent_neon: { main: '#1A4D6B', trim: '#2C8EAD', hardware: '#0F2332', glow: '#00E5FF', plinth: '#2A2E35' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_forest;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        H: stalkHeight,
        rBase: 0.16,
        rStalk: 0.045,
        rLobe: 0.12,
        leafThickness: 0.008,
        plinthH: 0.12,
        plinthW: 0.65
    });

    // Material setups with microTextures for marine surface details
    const matStalk = makeMat('mat_kelp_stalk', 'wood_natural', {
        color: pal.main,
        roughness: 0.42,
        metalness: 0.03,
        microKind: 'bark',
        microTexture: true,
        normalScale: 0.35,
        surfaceFinish: 'satin'
    });

    const matFrond = makeMat('mat_kelp_frond', 'primary_surface', {
        color: pal.trim,
        roughness: 0.36,
        metalness: 0.02,
        microKind: 'leather',
        microTexture: true,
        normalScale: 0.25,
        surfaceFinish: 'glossy',
        side: THREE.DoubleSide
    });

    const matBulb = makeMat('mat_kelp_bulb', 'emissive_core', {
        color: pal.hardware,
        roughness: 0.16,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true,
        surfaceFinish: 'glossy'
    });

    const matBase = makeMat('mat_kelp_reef_rock', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.88,
        metalness: 0.05,
        microKind: 'stone',
        microTexture: true,
        normalScale: 0.85
    });

    // Animate bioluminescent pulse under neon theme
    if (colorway === 'bioluminescent_neon') {
        registerMaterialEffect(matBulb, { pulseHz: 0.85, pulseAmpRange: [0.65, 1.35] });
    }

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_forest;
        const g = rHex(applied.accentColor, p.glow);
        
        if (matByName.mat_kelp_stalk) matByName.mat_kelp_stalk.color.set(p.main);
        if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.trim);
        if (matByName.mat_kelp_reef_rock) matByName.mat_kelp_reef_rock.color.set(p.plinth);
        
        if (matByName.mat_kelp_bulb) {
            setDayEmissive(matByName.mat_kelp_bulb, g, 0.45);
            setNightEmissive(matByName.mat_kelp_bulb, g, 1.45);
            matByName.mat_kelp_bulb.color.set(p.hardware);
        }
    });

    // 1. Optional sea-floor plinth (Porous Reef Rock Cluster)
    let groundY = 0;
    if (hasPlinth) {
        groundY = L.plinthH * 0.75;
        const plinthPivot = markNamedPart(makeOffsetGroup(animGroup, 'plinth_pivot', [0, 0, 0], [0, 0, 0]));
        
        const reefGeo = makeImplicitBlob([
            { op: 'add', pos: [0, L.plinthH * 0.4, 0], r: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthW * 0.5] },
            { op: 'add', pos: [0.18, L.plinthH * 0.3, 0.12], r: L.plinthH * 0.45 },
            { op: 'add', pos: [-0.15, L.plinthH * 0.25, -0.14], r: L.plinthH * 0.42 },
            // Porous subsea reef voids
            { op: 'sub', pos: [0.22, L.plinthH * 0.5, 0.0], r: L.plinthH * 0.25 },
            { op: 'sub', pos: [-0.12, L.plinthH * 0.4, 0.15], r: L.plinthH * 0.22 }
        ], { resolution: 28, blend: 0.12, noiseAmp: 0.025, noiseFreq: 4 });
        
        const reefMesh = makeMesh('plinth_reef_rock', makeFaceted(reefGeo), matBase);
        plinthPivot.add(reefMesh);
        reefGeo.dispose();
    }

    // 2. Underwater Swaying Pivot setup for Organic marine kinematics
    const kelpTrunkPivot = markNamedPart(mountPivotAtLocal('kelp_trunk_pivot', animGroup, [0, groundY, 0], {
        role: 'water_sway', order: 'YXZ', axes: ['x', 'z'],
        idleMotion: { swayAmpDeg: 6.5, swayHz: 0.35, bobAmpMeters: 0.01, bobHz: 0.15 }
    }));

    // Generate sinusoidal ribbon path coordinates
    const pathPoints = [];
    const stepCount = 12;
    for (let i = 0; i <= stepCount; i++) {
        const u = i / stepCount;
        const currY = u * L.H;
        // Natural organic wave curves rising upward
        const currX = Math.sin(u * Math.PI * 2.5) * 0.22 * L.H * u;
        const currZ = Math.cos(u * Math.PI * 1.8) * 0.15 * L.H * u;
        pathPoints.push(new THREE.Vector3(currX, currY, currZ));
    }

    // Tapered Stalk geometry
    const radiiArr = [];
    for (let i = 0; i <= stepCount; i++) {
        const u = i / stepCount;
        radiiArr.push(THREE.MathUtils.lerp(L.rBase, L.rStalk, u));
    }

    const stalkGeo = makeTaperedTube(pathPoints, radiiArr, { profile: 'round', radialSeg: 10, capEnds: true });
    const stalkMesh = makeMesh('kelp_stalk', stalkGeo, matStalk);
    kelpTrunkPivot.add(stalkMesh);
    stalkGeo.dispose();

    // 3. Populate curly wavy ribbons (Kelp Fronds & Bulb Node Pods)
    const lobeGeo = makeSmoothBlob(L.rLobe, { scaleX: 1.0, scaleY: 2.2, scaleZ: 0.15 });
    const bulbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rLobe * 0.48, 1));

    for (let f = 0; f < foliageDensity; f++) {
        const u = 0.2 + (f / (foliageDensity - 1)) * 0.75;
        const indexVal = Math.min(Math.floor(u * stepCount), stepCount);
        const anchorNode = pathPoints[indexVal];

        const normalVec = new THREE.Vector3();
        if (indexVal > 0 && indexVal < stepCount) {
            normalVec.subVectors(pathPoints[indexVal + 1], pathPoints[indexVal - 1]).normalize();
        } else {
            normalVec.set(0, 1, 0);
        }

        const frondAngle = (f * (Math.PI * 2 / 2.3)) + 0.5;
        const frondDist = THREE.MathUtils.lerp(L.rBase, L.rStalk, u) * 0.85;
        const leafPosX = anchorNode.x + Math.cos(frondAngle) * frondDist;
        const leafPosZ = anchorNode.z + Math.sin(frondAngle) * frondDist;
        const leafPosY = anchorNode.y;

        const branchPivot = markNamedPart(mountPivotAtLocal(`frond_branch_pivot_${f + 1}`, kelpTrunkPivot, [leafPosX, leafPosY, leafPosZ], {
            role: 'water_sway', order: 'XYZ', axes: ['x', 'y'],
            idleMotion: { swayAmpDeg: 9.0, swayHz: 0.45 + (f * 0.05) }
        }));

        // Bioluminescent Float bulbs
        const bulb = makeMesh(`kelp_bulb_${f + 1}`, bulbGeo, matBulb);
        bulb.position.set(0, 0, 0);
        bulb.rotation.set(0, frondAngle, 0.45);
        branchPivot.add(bulb);

        // Sweeping wavy leaf frond blade attached to the bulb float
        const frond = makeMesh(`kelp_frond_blade_${f + 1}`, lobeGeo, matFrond);
        frond.position.set(0, L.rLobe * 1.5, 0);
        frond.rotation.set(0.15, frondAngle + Math.PI * 0.5, 0.22);
        branchPivot.add(frond);
    }

    lobeGeo.dispose();
    bulbGeo.dispose();

    // Sockets for marine integration and Auto Collider boundaries
    addSocket('reef_apex', kelpTrunkPivot, [0, L.H, 0], [0, 0, 0], { accepts: ['fish_nest', 'sea_urchin'] });
    addAutoCollider(animGroup, { name: 'col_kelp_foliage', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });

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
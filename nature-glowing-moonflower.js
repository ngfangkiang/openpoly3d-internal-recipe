// Asset: nature_glowing_moonflower | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | RigClass: rotary_mechanism | MIT License

export const meta = {
    id: 'nature_glowing_moonflower',
    name: 'Glowing Moonflower',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_scatter', 'glowing_botanical', 'night_beacon'],
    sceneTags: ['nature', 'foliage', 'glowing', 'flower', 'fantasy', 'elven'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonlight_blue', options: ['moonlight_blue', 'magic_magenta', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flowerScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.70, max: 1.30, step: 0.15 },
        petalCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasVfxSpores: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Moonlight Dream', values: { colorway: 'moonlight_blue', accentColor: '', flowerScale: 1.0, petalCount: 5, hasVfxSpores: true, nightMode: false } },
        compact_min: { label: 'Petite Bud', values: { colorway: 'magic_magenta', accentColor: '', flowerScale: 0.70, petalCount: 4, hasVfxSpores: false, nightMode: false } },
        grand_max: { label: 'Grand Astral Blossom', values: { colorway: 'solar_amber', accentColor: '', flowerScale: 1.30, petalCount: 6, hasVfxSpores: true, nightMode: false } },
        night_or_state: { label: 'Nocturnal Luminescence', values: { colorway: 'moonlight_blue', accentColor: '#00E5FF', flowerScale: 1.05, petalCount: 5, hasVfxSpores: true, nightMode: true } },
        alt_silhouette: { label: 'Crown of Wildfire', values: { colorway: 'magic_magenta', accentColor: '#FF3B6B', flowerScale: 1.15, petalCount: 7, hasVfxSpores: true, nightMode: false } }
    },
    relatedAssets: ['stylized_elven_archway', 'fantasy_forest_mushrooms', 'nature_ancient_relic', 'glowing_pixie_spire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVolumetricShellPair,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile, makeTaperedTube,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonlight_blue', 'magic_magenta', 'solar_amber'], 'moonlight_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flowerScale = clamp(options.flowerScale, 0.70, 1.30, 1.0);
    const petalCount = clampInt(options.petalCount, 4, 7, 5);
    const hasVfxSpores = options.hasVfxSpores !== undefined ? Boolean(options.hasVfxSpores) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, flowerScale, petalCount, hasVfxSpores, nightMode });

    const PALETTES = {
        moonlight_blue: { ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#110935'], glow: '#00E5FF', foliage: '#2E5040' },
        magic_magenta: { ramp: ['#FFFFFF', '#FFB3D1', '#FF2D55', '#2E0616'], glow: '#FF3B6B', foliage: '#3A2E44' },
        solar_amber: { ramp: ['#FFFFFF', '#FFF0B3', '#FF9500', '#4A2300'], glow: '#FF9E2C', foliage: '#4D4730' }
    };
    const pal = PALETTES[colorway] || PALETTES.moonlight_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: flowerScale,
        stemH: flowerScale * 0.58,
        stemR: flowerScale * 0.045,
        flowerCenterY: flowerScale * 0.62,
        leafLen: flowerScale * 0.35,
        bulbR: flowerScale * 0.16,
        petalL: flowerScale * 0.34,
        sporeReach: flowerScale * 0.44
    });

    const texSpore = makeVfxAlphaGradient('fresnel_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texPetal = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matStem = makeMat('mat_moonflower_stem', 'wood_natural', { color: pal.foliage, roughness: 0.88, metalness: 0.05 });
    const matLeaf = makeMat('mat_moonflower_leaf', 'wood_natural', { color: pal.foliage, roughness: 0.80, metalness: 0.06 });
    const matPetal = makeMat('mat_moonflower_petal', 'emissive_core', {
        color: '#FFFFFF', map: texPetal, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.35, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_moonflower_core', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.95 : 1.00,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.00, nightEmissive: glowHex, nightEmissiveIntensity: 1.95, nightUseAccent: true
    });
    const matCoreHalo = makeMat('mat_moonflower_halo', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.0, transparent: true, opacity: 0.42,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matSporeVfx = makeMat('mat_moonflower_spores', 'emissive_core', {
        color: '#FFFFFF', map: texSpore, alphaTest: 0.30, side: THREE.DoubleSide,
        roughness: 0.15, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });

    registerMaterialEffect(matPetal, { scrollUV: [0.15, 0.25], pulseHz: 1.2, pulseAmpRange: [0.80, 1.25] });
    registerMaterialEffect(matSporeVfx, { scrollUV: [0, -0.90], pulseHz: 1.6, pulseAmpRange: [0.60, 1.40] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonlight_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_moonflower_stem) matByName.mat_moonflower_stem.color.set(p.foliage);
        if (matByName.mat_moonflower_leaf) matByName.mat_moonflower_leaf.color.set(p.foliage);
        for (const [mName, dInt, nInt] of [
            ['mat_moonflower_petal', 0.80, 1.60],
            ['mat_moonflower_core', 1.00, 1.95],
            ['mat_moonflower_halo', 0.60, 1.40],
            ['mat_moonflower_spores', 0.90, 1.70]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const rootPlinthGeo = makeLatheProfile([[0, 0], [L.S * 0.44, 0], [L.S * 0.44, 0.024], [L.S * 0.28, 0.05], [0, 0.052]], 18);
    const rootPlinth = markNamedPart(makeMesh('moonflower_soil_plinth', rootPlinthGeo, matStem));
    animGroup.add(rootPlinth);
    rootPlinthGeo.dispose();

    const stemPoints = [
        new THREE.Vector3(0, 0.03, 0),
        new THREE.Vector3(0.04 * L.S, L.stemH * 0.35, -0.02 * L.S),
        new THREE.Vector3(-0.02 * L.S, L.stemH * 0.72, 0.03 * L.S),
        new THREE.Vector3(0, L.flowerCenterY, 0)
    ];
    const stemGeo = makeTaperedTube(stemPoints, [L.stemR, L.stemR * 0.86, L.stemR * 0.72, L.stemR * 0.64], 14, 8, { profile: 'round' });
    const stemMesh = markNamedPart(makeMesh('moonflower_main_stem', stemGeo, matStem));
    animGroup.add(stemMesh);
    stemGeo.dispose();

    for (let l = 0; l < 3; l++) {
        const leafAngle = (l / 3) * Math.PI * 2 + 0.52;
        const leafY = L.stemH * (0.28 + l * 0.20);
        const leafOffsetGroup = mountPivotAtLocal(`leaf_pivot_${l + 1}`, animGroup, [Math.cos(leafAngle) * L.stemR, leafY, Math.sin(leafAngle) * L.stemR]);
        
        const leafPoints = [
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(Math.cos(leafAngle) * L.leafLen * 0.54, 0.02 * L.S, Math.sin(leafAngle) * L.leafLen * 0.54),
            new THREE.Vector3(Math.cos(leafAngle) * L.leafLen, -0.06 * L.S, Math.sin(leafAngle) * L.leafLen)
        ];
        const leafGeo = makeTaperedTube(leafPoints, [0.015 * L.S, 0.045 * L.S, 0.005 * L.S], 8, 6, { profile: 'ribbon', aspect: 2.10 });
        const leafMesh = makeMesh(`moonflower_leaf_blade_${l + 1}`, leafGeo, matLeaf);
        leafMesh.userData.allowFloat = false;
        leafOffsetGroup.add(leafMesh);
        leafGeo.dispose();
    }

    const flowerHeadPivot = markNamedPart(mountPivotAtLocal('flower_head_pivot', animGroup, [0, L.flowerCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.015, bobHz: 0.64 }
    }));

    const budGeo = makeFaceted(new THREE.IcosahedronGeometry(L.bulbR, 1));
    const shellPair = makeVolumetricShellPair('moonflower_glowing_core', budGeo, matCoreSolid, matCoreHalo, { coreScale: 0.74 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    flowerHeadPivot.add(shellPair.group);
    budGeo.dispose();

    const petalJointGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.045 * L.S, 0)));
    for (let p = 0; p < petalCount; p++) {
        const petalAngle = (p / petalCount) * Math.PI * 2;
        
        const jointMesh = makeMesh(`moonflower_petal_joint_${p + 1}`, petalJointGeo, matStem);
        jointMesh.position.set(Math.cos(petalAngle) * L.bulbR * 0.88, 0, Math.sin(petalAngle) * L.bulbR * 0.88);
        jointMesh.rotation.set(0.18, -petalAngle, 0.12);
        flowerHeadPivot.add(jointMesh);

        const petalPoints = [
            new THREE.Vector3(Math.cos(petalAngle) * L.bulbR, 0, Math.sin(petalAngle) * L.bulbR),
            new THREE.Vector3(Math.cos(petalAngle) * (L.bulbR + L.petalL * 0.48), 0.14 * L.S, Math.sin(petalAngle) * (L.bulbR + L.petalL * 0.48)),
            new THREE.Vector3(Math.cos(petalAngle) * (L.bulbR + L.petalL), 0.32 * L.S, Math.sin(petalAngle) * (L.bulbR + L.petalL))
        ];
        const petalGeo = makeTaperedTube(petalPoints, [0.015 * L.S, 0.09 * L.S, 0.008 * L.S], 10, 6, { profile: 'ribbon', aspect: 3.20 });
        const petalMesh = makeMesh(`moonflower_petal_blade_${p + 1}`, petalGeo, matPetal, false);
        petalMesh.userData.allowFloat = true;
        flowerHeadPivot.add(petalMesh);
        petalGeo.dispose();
    }
    petalJointGeo.dispose();

    if (hasVfxSpores) {
        const sporePivot = markNamedPart(mountPivotAtLocal('spore_cloud_pivot', animGroup, [0, L.flowerCenterY + 0.16 * L.S, 0], {
            role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.04, 0.04] },
            idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.80 }
        }));

        const sporeGeo = new THREE.SphereGeometry(L.sporeReach, 14, 10);
        const sporeMesh = makeMesh('moonflower_spore_cloud_mesh', sporeGeo, matSporeVfx, false);
        sporeMesh.userData.allowFloat = true;
        sporePivot.add(sporeMesh);
        sporeGeo.dispose();
    }

    addSocket('botanical_vfx_node', animGroup, [0, L.flowerCenterY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_moonflower_bounds', type: 'capsule', axis: 'y', layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
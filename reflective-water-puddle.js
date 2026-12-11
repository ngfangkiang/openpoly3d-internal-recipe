// Asset: reflective_water_puddle | Pack: water_river | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | RigClass: static_diorama | AlignMode: locked
// Description: Interactive low-poly vinyl-styled water puddle with a stylized reflective glaze, surrounding wet pebbles, and procedural aquatic micro-caustics.

export const meta = {
    id: 'reflective_water_puddle',
    name: 'Reflective Water Puddle',
    pack: 'water_river',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0.5,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_surface', 'liquid_puddle', 'static_diorama', 'natural_scatter'],
    sceneTags: ['water', 'puddle', 'reflective', 'nature', 'wet_pebble', 'pond'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_pond', options: ['forest_pond', 'arcane_grotto', 'muddy_trail'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.70, max: 1.40, step: 0.10 },
        pebbleCount: { type: 'number', group: 'structure', default: 8, min: 4, max: 12, step: 2 },
        rippleIntensity: { type: 'number', group: 'structure', default: 1.0, min: 0.50, max: 2.00, step: 0.25 },
        hasSubmergedMoss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Forest Rain Lopak', values: { colorway: 'forest_pond', accentColor: '', radius: 1.0, pebbleCount: 8, rippleIntensity: 1.0, hasSubmergedMoss: true, nightMode: false } },
        compact_min: { label: 'Small Dripping Puddle', values: { colorway: 'forest_pond', accentColor: '', radius: 0.70, pebbleCount: 4, rippleIntensity: 0.50, hasSubmergedMoss: false, nightMode: false } },
        grand_max: { label: 'Flooded Forest Pool', values: { colorway: 'forest_pond', accentColor: '', radius: 1.40, pebbleCount: 12, rippleIntensity: 1.75, hasSubmergedMoss: true, nightMode: false } },
        night_or_state: { label: 'Midnight Bioluminescent Grotto', values: { colorway: 'arcane_grotto', accentColor: '#00E5FF', radius: 1.10, pebbleCount: 8, rippleIntensity: 1.25, hasSubmergedMoss: true, nightMode: true } },
        alt_silhouette: { label: 'Arid Oasis Mudpool', values: { colorway: 'muddy_trail', accentColor: '#E2C285', radius: 1.20, pebbleCount: 10, rippleIntensity: 0.75, hasSubmergedMoss: false, nightMode: false } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'golden_arcane_vortex_rune', 'stylized_treasure_chest'],
    trademarkNotice: 'MIT'
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeVfxAlphaGradient, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_pond', 'arcane_grotto', 'muddy_trail'], 'forest_pond');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.70, 1.40, 1.0);
    const pebbleCount = clampInt(options.pebbleCount, 4, 12, 8);
    const rippleIntensity = clamp(options.rippleIntensity, 0.50, 2.00, 1.0);
    const hasSubmergedMoss = options.hasSubmergedMoss !== undefined ? Boolean(options.hasSubmergedMoss) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pebbleCount, rippleIntensity, hasSubmergedMoss, nightMode });

    // 60-30-10 Color and Material Palette Definition
    const PALETTES = {
        forest_pond: {
            soil: '#2B1A09',       // Deep wet earth
            water: '#2C5E5A',      // Cool forest teal
            pebble: '#525964',     // Dark slate gray
            accent: '#56A846',     // Vibrant moss green
            glow: '#56A846',
            roughnessScale: 0.75
        },
        arcane_grotto: {
            soil: '#18122B',       // Mystical obsidian ground
            water: '#2E0249',      // Deep purple liquid
            pebble: '#3E3060',     // Arcane crystal core
            accent: '#00E5FF',     // Bioluminescent cyan glow
            glow: '#00E5FF',
            roughnessScale: 0.40
        },
        muddy_trail: {
            soil: '#4A3423',       // Oozy mud
            water: '#7E5A3C',      // Murky brown silt water
            pebble: '#7A828E',     // River clay stone
            accent: '#D4A24C',     // Wet sand brass
            glow: '#D4A24C',
            roughnessScale: 0.90
        }
    };

    const pal = PALETTES[colorway] || PALETTES.forest_pond;
    const activeGlowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rimR: radius * 0.96,
        depth: radius * 0.08,
        liquidY: radius * 0.035,
        waterScaleX: 1.0,
        waterScaleZ: 0.88, // Custom oval puddle shape for natural asymmetry
        pebbleMaxH: radius * 0.065
    });

    // Custom Canvas decals & gradient procedurals for caustics and natural vignettes
    const texCaustics = makeVfxAlphaGradient('voronoi_caustics', { size: 256, steps: 5, colorRamp: ['#FFFFFF', '#C3FAF3', '#40C2B4', '#1E3D39'] });

    // Tier PBR Materials (Standard & Physical Materials)
    const matBaseSoil = makeMat('mat_puddle_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.88,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.20
    });

    const matPebble = makeMat('mat_puddle_stone', 'stone_mineral', {
        color: pal.pebble,
        roughness: 0.32, // Sleek, wet pebble look
        metalness: 0.06,
        clearcoat: 0.85,
        clearcoatRoughness: 0.15
    });

    const matMoss = makeMat('mat_puddle_moss', 'primary_surface', {
        color: pal.accent,
        roughness: 0.92,
        metalness: 0.0
    });

    // Refined reflective PBR glass-like water plane
    const matWaterSurface = makeMat('mat_puddle_water', 'glass_clear', {
        color: pal.water,
        roughness: 0.06 * pal.roughnessScale, // Highly reflective mirror finish
        metalness: 0.12,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        emissive: activeGlowHex,
        emissiveIntensity: nightMode ? 0.70 : 0.08,
        dayEmissive: activeGlowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: activeGlowHex,
        nightEmissiveIntensity: 0.70,
        nightUseAccent: true
    });

    // Submerged caustic overlay layer
    const matCaustics = makeMat('mat_puddle_caustics', 'emissive_core', {
        color: activeGlowHex,
        map: texCaustics,
        alphaTest: 0.25,
        transparent: true,
        opacity: nightMode ? 0.90 : 0.50,
        blending: 'additive',
        emissive: activeGlowHex,
        emissiveIntensity: nightMode ? 1.40 : 0.40,
        dayEmissive: activeGlowHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: activeGlowHex,
        nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    // Animate caustics using texture scrolling and breathing
    registerMaterialEffect(matCaustics, {
        scrollUV: [0.08, 0.05],
        pulseHz: 0.65,
        pulseAmpRange: [0.85, 1.15]
    });

    // Style updates registration
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_pond;
        const glow = rHex(applied.accentColor, p.glow);

        if (matByName.mat_puddle_soil) matByName.mat_puddle_soil.color.set(p.soil);
        if (matByName.mat_puddle_stone) matByName.mat_puddle_stone.color.set(p.pebble);
        if (matByName.mat_puddle_moss) matByName.mat_puddle_moss.color.set(p.accent);
        if (matByName.mat_puddle_water) {
            matByName.mat_puddle_water.color.set(p.water);
            setDayEmissive(matByName.mat_puddle_water, glow, 0.08);
            setNightEmissive(matByName.mat_puddle_water, glow, 0.70);
            setBasePbr(matByName.mat_puddle_water, { roughness: 0.06 * p.roughnessScale });
        }
        if (matByName.mat_puddle_caustics) {
            setDayEmissive(matByName.mat_puddle_caustics, glow, 0.40);
            setNightEmissive(matByName.mat_puddle_caustics, glow, 1.40);
        }
    });

    // --- GEOMETRY CONSTRUCTION ---

    // 1. Soil Base Hollowed Basin (Puddle Bed)
    const baseGeo = makeLatheProfile([
        [0, 0],
        [L.rimR * 1.12, 0],
        [L.rimR * 1.12, 0.02],
        [L.rimR * 1.00, 0.02],
        [L.rimR * 0.90, -L.depth * 0.5],
        [L.rimR * 0.60, -L.depth],
        [0, -L.depth]
    ], 24);
    const soilBase = markNamedPart(makeMesh('soil_basin', baseGeo, matBaseSoil));
    animGroup.add(soilBase);
    baseGeo.dispose();

    // 2. Water Surface Group & Reflection Plane (Oval Shape)
    const waterGroup = makeOffsetGroup(animGroup, 'water_assembly', { rot: [0, 0, 0], pos: [0, L.liquidY, 0] });
    
    // Low-poly water surface plane with smooth subdivisions to capture specular glare cleanly
    const waterPlaneGeo = new THREE.CylinderGeometry(L.rimR * 0.94, L.rimR * 0.94, 0.008, 20, 2);
    waterPlaneGeo.scale(L.waterScaleX, 1.0, L.waterScaleZ);
    const waterSurface = makeMesh('reflective_water_surface_plane', waterPlaneGeo, matWaterSurface, false);
    waterGroup.add(waterSurface);
    waterPlaneGeo.dispose();

    // 3. Submerged Caustic Projection
    const causticPlaneGeo = new THREE.PlaneGeometry(L.rimR * 1.6, L.rimR * 1.6);
    causticPlaneGeo.rotateX(-Math.PI * 0.5);
    const causticsOverlay = makeMesh('submerged_caustics_vfx', causticPlaneGeo, matCaustics, false);
    causticsOverlay.position.y = -L.depth * 0.70;
    causticsOverlay.scale.set(L.waterScaleX, 1.0, L.waterScaleZ);
    causticsOverlay.userData.allowFloat = true;
    waterGroup.add(causticsOverlay);
    causticPlaneGeo.dispose();

    // 4. Wet River Pebbles and Rocks (Arranged around and inside the water basin boundary)
    const rawPebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.12, 1)));
    const pebbleSeed = 194.25;

    for (let i = 0; i < pebbleCount; i++) {
        // Distribute stones organically inside and overlapping the shoreline
        const angle = (i / pebbleCount) * Math.PI * 2 + (i * 0.45);
        const distanceRatio = 0.84 + (Math.sin(i * pebbleSeed) * 0.15);
        const radiusDist = L.rimR * distanceRatio;

        const pX = Math.cos(angle) * radiusDist * L.waterScaleX;
        const pZ = Math.sin(angle) * radiusDist * L.waterScaleZ;

        // Dynamic scale variation
        const scaleX = 0.45 + (Math.sin(i * 1.1) * 0.20);
        const scaleY = 0.25 + (Math.cos(i * 2.2) * 0.10);
        const scaleZ = 0.45 + (Math.sin(i * 3.3) * 0.20);

        const instancePebbleGeo = rawPebbleGeo.clone();
        instancePebbleGeo.scale(scaleX * L.R, scaleY * L.R, scaleZ * L.R);

        const rock = makeMesh(`wet_pebble_${i + 1}`, instancePebbleGeo, matPebble);
        
        // Random micro-tilts to emphasize the handcrafted "chibi-diorama" aesthetic
        rock.position.set(pX, -L.depth * 0.20 + (scaleY * 0.025), pZ);
        rock.rotation.set(
            (Math.sin(i) * 0.15),
            angle + (Math.cos(i) * 0.5),
            (Math.cos(i) * 0.15)
        );

        animGroup.add(rock);
        instancePebbleGeo.dispose();
    }
    rawPebbleGeo.dispose();

    // 5. Submerged and Coastal Moss Clumps (Adds depth and color variation)
    if (hasSubmergedMoss) {
        const mossRawGeo = makeFaceted(new THREE.IcosahedronGeometry(0.10, 1));
        
        for (let m = 0; m < 4; m++) {
            const mAngle = (m / 4) * Math.PI * 2 + 0.95;
            const mDistance = L.rimR * (0.65 + (m * 0.08));
            const mX = Math.cos(mAngle) * mDistance * L.waterScaleX;
            const mZ = Math.sin(mAngle) * mDistance * L.waterScaleZ;

            const msX = 0.70 + (m * 0.10);
            const msY = 0.28;
            const msZ = 0.70 + (m * 0.10);

            const mossGeo = mossRawGeo.clone();
            mossGeo.scale(msX * L.R, msY * L.R, msZ * L.R);

            const mossMesh = makeMesh(`coastal_moss_clump_${m + 1}`, mossGeo, matMoss);
            // Anchor moss firmly inside the water basin boundary
            mossMesh.position.set(mX, -L.depth * 0.60, mZ);
            mossMesh.rotation.set(0, mAngle, 0.1);
            animGroup.add(mossMesh);
            mossGeo.dispose();
        }
        mossRawGeo.dispose();
    }

    // 6. Natural ripples (Concentric water wave rings modeled via thin extruded circular bands)
    for (let r = 0; r < 2; r++) {
        const rippleGeo = makeShockwaveRingGeo(L.rimR * 0.15 * (r + 1), L.rimR * 0.28 * (r + 1), 0.005, {
            radialSeg: 24,
            ringSeg: 1,
            waveCount: r === 0 ? 3 : 4,
            waveAmp: 0.015 * rippleIntensity
        });
        rippleGeo.scale(L.waterScaleX, 1.0, L.waterScaleZ);
        
        const ripple = makeMesh(`puddle_ripple_ring_${r + 1}`, rippleGeo, matWaterSurface, false);
        ripple.position.set(0, L.liquidY + 0.004, 0);
        ripple.userData.allowFloat = true;
        animGroup.add(ripple);
        rippleGeo.dispose();
    }

    // Interactive Sockets and Colliders Definition
    addSocket('water_center_socket', animGroup, [0, L.liquidY, 0], [0, 0, 0], { accepts: ['fishing_lure', 'floating_flora'] });
    addAutoCollider(animGroup, { name: 'col_puddle_bounds', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
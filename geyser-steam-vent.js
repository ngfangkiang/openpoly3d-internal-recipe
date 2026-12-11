// Asset: geyser_steam_vent | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'geyser_steam_vent',
    name: 'Geyser Steam Vent',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_hazard', 'steam_geyser', 'volumetric_vfx', 'night_beacon'],
    sceneTags: ['volcanic', 'geyser', 'lava', 'steam', 'smoke', 'rock', 'scenic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ash', options: ['obsidian_ash', 'basalt_sulfur', 'magma_surge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.10, min: 0.80, max: 1.50, step: 0.15 },
        steamIntensity: { type: 'number', group: 'structure', default: 1.0, min: 0.5, max: 2.0, step: 0.25 },
        hasVolumetricMist: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Steaming Geyser', values: { colorway: 'obsidian_ash', accentColor: '', radius: 1.10, steamIntensity: 1.0, hasVolumetricMist: true, nightMode: false } },
        compact_min: { label: 'Small Fumarole Vent', values: { colorway: 'basalt_sulfur', accentColor: '', radius: 0.80, steamIntensity: 0.5, hasVolumetricMist: false, nightMode: false } },
        grand_max: { label: 'Giga Magma Geyser Caldera', values: { colorway: 'magma_surge', accentColor: '', radius: 1.50, steamIntensity: 2.0, hasVolumetricMist: true, nightMode: false } },
        night_or_state: { label: 'Nocturnal Magma Caldera', values: { colorway: 'magma_surge', accentColor: '#FF3D00', radius: 1.20, steamIntensity: 1.5, hasVolumetricMist: true, nightMode: true } },
        alt_silhouette: { label: 'Sulfuric Basalt Cone', values: { colorway: 'basalt_sulfur', accentColor: '#FFD600', radius: 1.35, steamIntensity: 1.25, hasVolumetricMist: true, nightMode: false } }
    },
    relatedAssets: ['modular_lava_river', 'cracked_lava_crust', 'volcanic_lava_pool', 'obsidian_rock_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeErodedVortexGeo, makeVolumetricShellPair,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile, makeRoundedBox,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ash', 'basalt_sulfur', 'magma_surge'], 'obsidian_ash');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.50, 1.10);
    const steamIntensity = clamp(options.steamIntensity, 0.5, 2.0, 1.0);
    const hasVolumetricMist = options.hasVolumetricMist !== undefined ? Boolean(options.hasVolumetricMist) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, steamIntensity, hasVolumetricMist, nightMode });

    // 60-30-10 Color Palettes
    const PALETTES = {
        obsidian_ash: { rock: '#2B2E33', trim: '#43474F', magma: '#FF4500', steamRamp: ['#FFFFFF', '#E0E3EB', '#A6ADB5', '#585C61'] },
        basalt_sulfur: { rock: '#3D3631', trim: '#E6C645', magma: '#FF8800', steamRamp: ['#FFFFCC', '#EBE0AC', '#C2BC97', '#6E6A56'] },
        magma_surge: { rock: '#1C1512', trim: '#5C1D13', magma: '#FF1100', steamRamp: ['#FFEBE6', '#FF9980', '#D66A5C', '#402724'] }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ash;
    const coreGlowHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        R: radius,
        coneBotR: radius * 1.0,
        coneTopR: radius * 0.46,
        coneH: radius * 0.58,
        calderaDepth: radius * 0.18,
        steamH: radius * 1.8 * steamIntensity,
        steamTopR: radius * 0.85 * steamIntensity,
        steamBotR: radius * 0.22
    });

    // VFX Alpha Textures for Steam
    const texSteam = makeVfxAlphaGradient('stylized_flame', { size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.steamRamp });
    const texMist = makeVfxAlphaGradient('soft_smoke_puff', { size: 128, steps: 4, colorRamp: pal.steamRamp });

    // Materials
    const matRock = makeMat('mat_cone_rock', 'stone_mineral', { color: pal.rock, roughness: 0.88, metalness: 0.15, microKind: 'stone' });
    const matTrim = makeMat('mat_vent_sulfur', 'stone_mineral', { color: pal.trim, roughness: 0.92, metalness: 0.05 });
    const matMagma = makeMat('mat_vent_magma', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.15, metalness: 0.1,
        emissive: coreGlowHex, emissiveIntensity: nightMode ? 2.50 : 1.25,
        dayEmissive: coreGlowHex, dayEmissiveIntensity: 1.25, nightEmissive: coreGlowHex, nightEmissiveIntensity: 2.50, nightUseAccent: true
    });
    const matSteamVortex = makeMat('mat_steam_vortex', 'emissive_core', {
        color: '#FFFFFF', map: texSteam, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.80, metalness: 0.0,
        emissive: coreGlowHex, emissiveIntensity: nightMode ? 0.35 : 0.08,
        dayEmissive: coreGlowHex, dayEmissiveIntensity: 0.08, nightEmissive: coreGlowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matSteamCloud = makeMat('mat_steam_cloud', 'emissive_core', {
        color: '#EBF1F5', map: texMist, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.90, metalness: 0.0
    });

    // UV scrolling effects for rising steam & volumetric smoke
    registerMaterialEffect(matSteamVortex, { scrollUV: [0, -1.35], pulseHz: 0.8, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ash;
        const g = rHex(applied.accentColor, p.magma);
        if (matByName.mat_cone_rock) matByName.mat_cone_rock.color.set(p.rock);
        if (matByName.mat_vent_sulfur) matByName.mat_vent_sulfur.color.set(p.trim);
        if (matByName.mat_vent_magma) {
            setDayEmissive(matByName.mat_vent_magma, g, 1.25);
            setNightEmissive(matByName.mat_vent_magma, g, 2.50);
        }
        if (matByName.mat_steam_vortex) {
            setDayEmissive(matByName.mat_steam_vortex, g, 0.08);
            setNightEmissive(matByName.mat_steam_vortex, g, 0.35);
        }
    });

    // STEP 2.1: Main Caldera Cone Base
    const pairs = [
        [0, 0],
        [L.coneBotR, 0],
        [L.coneBotR * 0.92, L.coneH * 0.22],
        [L.coneTopR, L.coneH],
        [L.coneTopR * 0.72, L.coneH],
        [L.coneTopR * 0.52, L.coneH - L.calderaDepth],
        [0, L.coneH - L.calderaDepth]
    ];
    const baseConeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pairs, 16)));
    const coneMesh = markNamedPart(makeMesh('nature_caldera_cone', baseConeGeo, matRock));
    animGroup.add(coneMesh);
    baseConeGeo.dispose();

    // STEP 2.2: Outer Volcanic Crag Accents (Asymmetry & Tapered Look)
    const cragGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.22 * L.R, 0.44 * L.R, 0.22 * L.R, 0.02 * L.R, { taper: 0.82 })));
    for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2 + 0.5;
        const dist = L.coneBotR * 0.76;
        const crag = makeMesh(`nature_basalt_crag_${i + 1}`, cragGeo, matRock);
        crag.position.set(Math.cos(angle) * dist, L.coneH * 0.15, Math.sin(angle) * dist);
        crag.rotation.set(0.12 * (i % 2 ? 1 : -1), angle, 0.15);
        coneMesh.add(crag);
    }
    cragGeo.dispose();

    // STEP 2.3: Sulfuric Rim & Brim Crusts
    const crustGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.coneTopR * 0.36, L.coneH * 0.09, L.coneTopR * 0.36, 0.015 * L.R)));
    for (let j = 0; j < 3; j++) {
        const ang = (j / 3) * Math.PI * 2 + 1.2;
        const crust = makeMesh(`nature_sulfur_crust_${j + 1}`, crustGeo, matTrim);
        crust.position.set(Math.cos(ang) * L.coneTopR * 0.88, L.coneH, Math.sin(ang) * L.coneTopR * 0.88);
        crust.rotation.set(0.05, ang, 0.05);
        coneMesh.add(crust);
    }
    crustGeo.dispose();

    // STEP 2.4: Magma Chamber Vent Floor
    const magmaGeo = makeLatheProfile([[0, L.coneH - L.calderaDepth + 0.005], [L.coneTopR * 0.62, L.coneH - L.calderaDepth + 0.005]], 12);
    const magmaMesh = markNamedPart(makeMesh('nature_magma_pool', magmaGeo, matMagma));
    coneMesh.add(magmaMesh);
    magmaGeo.dispose();

    // STEP 2.5: Volumetric Steam Columns (VFX Rigs)
    const steamPivot = markNamedPart(mountPivotAtLocal('steam_column_pivot', animGroup, [0, L.coneH - L.calderaDepth * 0.74, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const vortexGeo = makeErodedVortexGeo(L.steamBotR, L.steamTopR, L.steamH, { radialSeg: 16, heightSeg: 8, twistTurns: 1.15 });
    const steamVortex = markNamedPart(makeMesh('vfx_steam_cone', vortexGeo, matSteamVortex, false));
    steamVortex.userData.allowFloat = true;
    steamPivot.add(steamVortex);
    vortexGeo.dispose();

    // Secondary reverse-rotating outer core for depth
    const secondaryPivot = markNamedPart(mountPivotAtLocal('steam_outer_pivot', animGroup, [0, L.coneH - L.calderaDepth * 0.5, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerVortexGeo = makeErodedVortexGeo(L.steamBotR * 1.35, L.steamTopR * 1.15, L.steamH * 1.1, { radialSeg: 12, heightSeg: 6, twistTurns: -0.85 });
    const steamVortexOuter = makeMesh('vfx_steam_cone_outer', outerVortexGeo, matSteamVortex, false);
    steamVortexOuter.userData.allowFloat = true;
    secondaryPivot.add(steamVortexOuter);
    outerVortexGeo.dispose();

    // STEP 2.6: Stylized Volumetric Cloud Puffs at Vent Tip
    if (hasVolumetricMist) {
        const puffGeo = makeFaceted(new THREE.DodecahedronGeometry(0.18 * L.R, 0));
        const puffGroup = mountPivotAtLocal('steam_puff_group', animGroup, [0, L.coneH + L.steamH * 0.95, 0], {
            role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.05, 0.05] },
            idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0.12, bobHz: 0.65 }
        });

        for (let p = 0; p < 4; p++) {
            const pa = (p / 4) * Math.PI * 2;
            const puff = makeMesh(`vfx_steam_puff_${p + 1}`, puffGeo, matSteamCloud, false);
            puff.position.set(Math.cos(pa) * L.steamTopR * 0.46, (p % 2 === 0 ? 0.06 : -0.06) * L.R, Math.sin(pa) * L.steamTopR * 0.46);
            puff.scale.set(1.4, 1.1, 1.4);
            puff.userData.allowFloat = true;
            puffGroup.add(puff);
        }
        puffGeo.dispose();
    }

    // Sockets & Colliders
    addSocket('vfx_origin', animGroup, [0, L.coneH + 0.1, 0], [0, 0, 0], { accepts: ['vfx_hazard'] });
    addAutoCollider(animGroup, { name: 'col_caldera_bounds', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
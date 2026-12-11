// Asset: bleached_sand_dollar | Pack: underwater | OpenPoly3D V1.0 Recipe
// Description: A sun-bleached sand dollar with intricate marine carvings and subtle bio-luminescent details.

export const meta = {
    id: 'bleached_sand_dollar',
    name: 'Bleached Sand Dollar',
    pack: 'underwater',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.16, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_resource'],
    sceneTags: ['shell', 'ocean', 'fossil', 'beach', 'loot', 'pickup', 'marine', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        calcification: { type: 'number', group: 'proportion', default: 0.65, min: 0.30, max: 0.95, step: 0.05 },
        carvingType: { type: 'select', group: 'structure', default: 'petaloid', options: ['petaloid', 'starburst', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Petaloid Sand Dollar', values: { rarity: 'rare', calcification: 0.65, carvingType: 'petaloid', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Beach Pebble', values: { rarity: 'common', calcification: 0.35, carvingType: 'none', nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Gilded Leviathan Dollar', values: { rarity: 'epic', calcification: 0.88, carvingType: 'starburst', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Abyss Shell', values: { rarity: 'epic', calcification: 0.70, carvingType: 'petaloid', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Weathered Star Dollar', values: { rarity: 'rare', calcification: 0.50, carvingType: 'starburst', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['leviathan_trident', 'stylized_treasure_chest', 'golden_elixir_flask', 'coral_reef_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const calcification = clamp(options.calcification, 0.30, 0.95, 0.65);
    const carvingType = pick(options.carvingType, ['petaloid', 'starburst', 'none'], 'petaloid');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ rarity, calcification, carvingType, nightMode, scale: S });

    const PALETTES = {
        common: { base: '#FFF6E5', accent: '#D4B895', age: 0.82 },
        rare: { base: '#EEF5FB', accent: '#A8C3D8', age: 0.76 },
        epic: { base: '#FFFDF0', accent: '#D4A24C', age: 0.68 }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;

    // Strict Layout: diameter is roughly 24cm to 30cm, thickness is 3cm to 5cm
    const L = strictLayout({
        S,
        radius: 0.13 * S,
        thickness: (0.026 + 0.015 * calcification) * S,
        baseOffset: 0.005 * S
    });

    const matBase = makeMat('mat_sand_dollar_base', 'organic_skin', {
        color: pal.base,
        roughness: 0.88 - 0.15 * calcification,
        metalness: 0.02,
        microKind: 'horn_bone',
        aoMode: 'warm',
        aoBottom: 0.0,
        aoTop: L.thickness
    });

    const matFossil = makeMat('mat_sand_dollar_fossil', 'stone_mineral', {
        color: pal.accent,
        roughness: 0.74,
        metalness: rarity === 'epic' ? 0.45 : 0.08,
        hdrMetalness: rarity === 'epic' ? 0.75 : 0.10,
        microKind: 'stone'
    });

    const matGlow = makeMat('mat_sand_dollar_glow', 'emissive_core', {
        color: rarity === 'epic' ? '#00E5FF' : '#FF9E2C',
        roughness: 0.15,
        metalness: 0.1,
        emissive: rarity === 'epic' ? '#00E5FF' : '#FF9E2C',
        emissiveIntensity: nightMode ? 1.6 : 0.15,
        dayEmissive: rarity === 'epic' ? '#00E5FF' : '#FF9E2C',
        dayEmissiveIntensity: 0.15,
        nightEmissive: rarity === 'epic' ? '#00E5FF' : '#FF9E2C',
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        if (matByName.mat_sand_dollar_base) {
            matByName.mat_sand_dollar_base.color.set(p.base);
            matByName.mat_sand_dollar_base.roughness = 0.88 - 0.15 * applied.calcification;
        }
        if (matByName.mat_sand_dollar_fossil) {
            matByName.mat_sand_dollar_fossil.color.set(p.accent);
        }
        if (matByName.mat_sand_dollar_glow) {
            const glowColor = applied.rarity === 'epic' ? '#00E5FF' : '#FF9E2C';
            matByName.mat_sand_dollar_glow.color.set(glowColor);
            setDayEmissive(matByName.mat_sand_dollar_glow, glowColor, 0.15);
            setNightEmissive(matByName.mat_sand_dollar_glow, glowColor, 1.6);
        }
    });

    // Outer Shell main body profile: slightly domed, flattened bottom
    const shellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseOffset],
        [L.radius * 0.45, L.baseOffset * 0.8],
        [L.radius * 0.82, L.baseOffset + L.thickness * 0.12],
        [L.radius, L.baseOffset + L.thickness * 0.35],
        [L.radius * 0.94, L.baseOffset + L.thickness * 0.65],
        [L.radius * 0.70, L.baseOffset + L.thickness * 0.90],
        [L.radius * 0.35, L.baseOffset + L.thickness * 0.98],
        [0, L.baseOffset + L.thickness]
    ], 24));
    const mainShell = markNamedPart(makeMesh('dollar_main_shell', shellGeo, matBase));
    animGroup.add(mainShell);
    shellGeo.dispose();

    // Petaloid/Starburst design pattern
    if (carvingType !== 'none') {
        const petalCount = 5;
        const petalPoints = 8;
        const targetMat = nightMode ? matGlow : matFossil;

        for (let i = 0; i < petalCount; i++) {
            const angleOffset = (i * Math.PI * 2) / petalCount;
            const points = [];

            // Generate beautifully swept 3D tubes matching natural sand dollar "petal" ribs
            for (let j = 0; j <= petalPoints; j++) {
                const t = j / petalPoints;
                const distRatio = 0.12 + 0.68 * t;
                const rad = L.radius * distRatio;
                
                // Curve slightly in an arch to sit snug on the domed top face
                const u = rad / L.radius;
                const localY = L.baseOffset + L.thickness * Math.sqrt(Math.max(0, 1.0 - u * u * 0.92));

                // Add slight organic wave divergence
                const waveAmp = 0.015 * S * Math.sin(t * Math.PI);
                const angle = angleOffset + waveAmp;

                points.push([
                    Math.cos(angle) * rad,
                    localY + 0.002 * S,
                    Math.sin(angle) * rad
                ]);
            }

            // High-detail beveled structure
            const ribGeo = makeTaperedTube(points, [0.0035 * S, 0.006 * S, 0.001 * S], 10, 6, { profile: 'round' });
            animGroup.add(makeMesh(`dollar_carved_petal_${i + 1}`, ribGeo, targetMat));
            ribGeo.dispose();

            if (carvingType === 'starburst') {
                // Secondary branching lines for starburst effect
                for (const side of [-1, 1]) {
                    const branchPoints = [];
                    const branchAngle = angleOffset + side * 0.42;
                    for (let j = 0; j <= 4; j++) {
                        const t = j / 4;
                        const distRatio = 0.35 + 0.45 * t;
                        const rad = L.radius * distRatio;
                        const u = rad / L.radius;
                        const localY = L.baseOffset + L.thickness * Math.sqrt(Math.max(0, 1.0 - u * u * 0.92));

                        branchPoints.push([
                            Math.cos(branchAngle) * rad,
                            localY + 0.0015 * S,
                            Math.sin(branchAngle) * rad
                        ]);
                    }
                    const branchGeo = makeTaperedTube(branchPoints, [0.002 * S, 0.0035 * S, 0.001 * S], 6, 4, { profile: 'round' });
                    animGroup.add(makeMesh(`dollar_star_branch_${i + 1}_${side > 0 ? 'r' : 'l'}`, branchGeo, targetMat));
                    branchGeo.dispose();
                }
            }
        }
    }

    // Small organic central cavity (the primordial mouth/pore)
    const cavityGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseOffset + L.thickness * 0.94],
        [L.radius * 0.08, L.baseOffset + L.thickness * 0.96],
        [L.radius * 0.12, L.baseOffset + L.thickness + 0.001 * S],
        [L.radius * 0.15, L.baseOffset + L.thickness + 0.001 * S]
    ], 12));
    const centralCavity = makeMesh('dollar_central_cavity', cavityGeo, matFossil);
    animGroup.add(centralCavity);
    cavityGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.thickness * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_dollar_main', type: 'box', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
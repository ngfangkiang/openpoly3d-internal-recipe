// Asset: bubbling_glass_alembic | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// High-grade, procedurally generated bubbling glass alembic for alchemy stations.

export const meta = {
    id: 'bubbling_glass_alembic',
    name: 'Bubbling Glass Alembic',
    pack: 'crafting_resource',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['crafting_station', 'container_liquid', 'alchemical_apparatus'],
    sceneTags: ['alchemy', 'flask', 'alembic', 'potion', 'laboratory', 'steampunk', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        theme: { type: 'select', group: 'style', default: 'arcane_purple', options: ['arcane_purple', 'emerald_poison', 'crimson_boil', 'golden_elixir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.65, min: 0.35, max: 0.85, step: 0.05 },
        hasBrassPlinth: { type: 'boolean', group: 'structure', default: true },
        hasVaporVents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Alembic', values: { theme: 'arcane_purple', accentColor: '', fillRatio: 0.65, hasBrassPlinth: true, hasVaporVents: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimalist Retort', values: { theme: 'emerald_poison', accentColor: '', fillRatio: 0.35, hasBrassPlinth: false, hasVaporVents: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Great Sage Alembic', values: { theme: 'golden_elixir', accentColor: '', fillRatio: 0.85, hasBrassPlinth: true, hasVaporVents: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glow Alchemist Lamp', values: { theme: 'crimson_boil', accentColor: '#FF007F', fillRatio: 0.70, hasBrassPlinth: true, hasVaporVents: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spun Copper Condenser', values: { theme: 'golden_elixir', accentColor: '#FFA500', fillRatio: 0.50, hasBrassPlinth: true, hasVaporVents: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_mortar_pestle', 'alchemist_workbench_prop', 'mana_geode_node'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const theme = pick(options.theme, ['arcane_purple', 'emerald_poison', 'crimson_boil', 'golden_elixir'], 'arcane_purple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.85, 0.65);
    const hasBrassPlinth = options.hasBrassPlinth !== undefined ? Boolean(options.hasBrassPlinth) : true;
    const hasVaporVents = options.hasVaporVents !== undefined ? Boolean(options.hasVaporVents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ theme, accentColor, fillRatio, hasBrassPlinth, hasVaporVents, nightMode, scale: S });

    const THEMES = {
        arcane_purple: { liquid: '#8A2BE2', hardware: '#D4A24C', glass: '#E8F8FF', emission: 0.40 },
        emerald_poison: { liquid: '#00FA9A', hardware: '#7A828E', glass: '#F0FFF0', emission: 0.45 },
        crimson_boil: { liquid: '#FF2400', hardware: '#3A414A', glass: '#FFEAE6', emission: 0.50 },
        golden_elixir: { liquid: '#FFD700', hardware: '#B8C4D0', glass: '#FFFFF0', emission: 0.35 }
    };
    const activeTheme = THEMES[theme] || THEMES.arcane_purple;
    const activeLiquidHex = resolveHex(accentColor, activeTheme.liquid);

    const L = strictLayout({
        S,
        rBase: 0.16 * S,
        bodyH: 0.36 * S,
        condenserR: 0.09 * S,
        spoutLen: 0.22 * S,
        neckH: 0.08 * S,
        rNeck: 0.04 * S
    });

    const matGlass = makeMat('mat_alembic_glass', 'glass_clear', {
        color: activeTheme.glass, roughness: 0.06, metalness: 0.15, transparent: true, opacity: 0.35, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_alembic_liquid', 'emissive_core', {
        color: activeLiquidHex, roughness: 0.10, metalness: 0.05,
        emissive: activeLiquidHex, emissiveIntensity: nightMode ? 1.80 : activeTheme.emission,
        dayEmissive: activeLiquidHex, dayEmissiveIntensity: activeTheme.emission,
        nightEmissive: activeLiquidHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matBrass = makeMat('mat_alembic_brass', 'metal_hardware', {
        color: activeTheme.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGrate = makeMat('mat_alembic_grate', 'metal_hardware', {
        color: '#2E333B', roughness: 0.35, metalness: 0.52
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const th = THEMES[applied.theme] || THEMES.arcane_purple;
        const col = rHex(applied.accentColor, th.liquid);
        if (matByName.mat_alembic_brass) matByName.mat_alembic_brass.color.set(th.hardware);
        if (matByName.mat_alembic_liquid) {
            matByName.mat_alembic_liquid.color.set(col);
            setDayEmissive(matByName.mat_alembic_liquid, col, th.emission);
            setNightEmissive(matByName.mat_alembic_liquid, col, 1.80);
        }
    });

    // Alembic Main Glass Spherical Vessel
    const glassOuterGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.72, 0], [L.rBase, L.bodyH * 0.35], [L.rBase * 0.65, L.bodyH * 0.65],
        [L.rNeck, L.bodyH * 0.85], [L.rNeck, L.bodyH], [L.rNeck * 1.15, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH + L.neckH], [L.rNeck * 0.82, L.bodyH * 0.85]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('alembic_main_vessel', glassOuterGeo, matGlass, false)));
    glassOuterGeo.dispose();

    // Liquid Body within Vessel
    const liqMaxY = L.bodyH * 0.55;
    const liqCurrY = 0.012 * S + (liqMaxY - 0.012 * S) * fillRatio;
    const liquidGeo = makeLatheProfile([
        [0, 0.012 * S], [L.rBase * 0.68, 0.012 * S], [L.rBase * 0.94, Math.min(liqCurrY * 0.58, L.bodyH * 0.35)],
        [L.rBase * (0.12 + 0.88 * Math.sin((liqCurrY / (L.bodyH * 0.85)) * Math.PI)) * 0.88, liqCurrY], [0, liqCurrY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('alembic_liquid_vol', liquidGeo, matLiquid, false)));
    liquidGeo.dispose();

    // Alchemical Bubbles
    const bubbleMainGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    const bubblePatterns = [
        [1, 0.035, 0.22, 0.040, 1.0],
        [2, -0.045, 0.38, -0.025, 0.82],
        [3, 0.012, 0.50, -0.052, 0.75],
        [4, -0.022, 0.16, 0.048, 0.95],
        [5, 0.055, 0.33, -0.018, 1.12],
        [6, -0.018, 0.45, 0.038, 0.68]
    ];
    bubblePatterns.forEach(([bi, bx, by, bz, bs]) => {
        const bub = makeMesh(`alembic_bubble_${bi}`, bubbleMainGeo, matLiquid, false);
        bub.position.set(bx * S, Math.min(liqCurrY - 0.018 * S, L.bodyH * by), bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    });
    bubbleMainGeo.dispose();

    // Secondary Condenser Dome & Spout (Interlocking mechanism)
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + L.neckH - 0.012 * S], [L.rNeck * 1.30, L.bodyH + L.neckH - 0.008 * S],
        [L.condenserR, L.bodyH + L.neckH + L.neckH * 0.65], [L.condenserR * 0.54, L.bodyH + L.neckH + L.neckH * 1.35],
        [L.rNeck * 0.58, L.bodyH + L.neckH + L.neckH * 1.70], [0, L.bodyH + L.neckH + L.neckH * 1.82]
    ], 16));
    animGroup.add(makeMesh('alembic_condenser_dome', domeGeo, matGlass));
    domeGeo.dispose();

    // Curved Alchemical Spout / Delivery Tube
    const spoutPoints = [];
    const spoutSteps = 10;
    const domeTopY = L.bodyH + L.neckH + L.neckH * 0.92;
    for (let k = 0; k <= spoutSteps; k++) {
        const t = k / spoutSteps;
        const dx = L.condenserR * 0.85 + L.spoutLen * Math.sin(t * Math.PI * 0.45);
        const dy = domeTopY - L.bodyH * 0.38 * Math.sin(t * Math.PI * 0.35);
        const dz = -L.spoutLen * 0.28 * Math.sin(t * Math.PI * 0.55);
        spoutPoints.push([dx, dy, dz]);
    }
    const spoutGeo = makeTaperedTube(spoutPoints, [0.016 * S, 0.008 * S], 14, 6, { profile: 'round' });
    animGroup.add(makeMesh('alembic_delivery_spout', spoutGeo, matGlass));
    spoutGeo.dispose();

    // Plinth / Brass Frame Base
    if (hasBrassPlinth) {
        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBase * 1.15, 0], [L.rBase * 1.18, 0.015 * S], [L.rBase * 1.05, 0.030 * S],
            [L.rBase * 0.95, 0.035 * S], [L.rBase * 0.95, 0.065 * S], [0, 0.075 * S]
        ], 18));
        animGroup.add(makeMesh('alembic_brass_plinth', footGeo, matBrass));
        footGeo.dispose();

        // Support Brackets (Vertical rib straps conforming to alembic glass contours)
        for (let i = 0; i < 4; i++) {
            const angle = (i * 0.5) * Math.PI;
            const cx = Math.cos(angle), sz = Math.sin(angle);
            const strapPoints = [];
            for (let j = 0; j <= 5; j++) {
                const fraction = j / 5;
                const hVal = 0.065 * S + fraction * (L.bodyH * 0.58);
                const rVal = L.rBase * Math.sin((hVal / (L.bodyH * 0.85)) * Math.PI) + 0.008 * S;
                strapPoints.push([cx * rVal, hVal, sz * rVal]);
            }
            const strapGeo = makeTaperedTube(strapPoints, 0.009 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`alembic_bracket_strap_${i + 1}`, strapGeo, matBrass));
            strapGeo.dispose();
        }

        // Grate Base (Simulated heating furnace area)
        const gratePlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.045 * S], [L.rBase * 0.92, 0.045 * S], [L.rBase * 0.92, 0.060 * S], [0, 0.060 * S]
        ], 14));
        animGroup.add(makeMesh('alembic_furnace_grate', gratePlateGeo, matGrate));
        gratePlateGeo.dispose();
    }

    // Vent Nozzles and Pipes
    if (hasVaporVents) {
        const ventBaseY = L.bodyH + L.neckH + L.neckH * 1.70;
        const ventPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, ventBaseY], [L.rNeck * 0.92, ventBaseY], [L.rNeck * 1.05, ventBaseY + 0.016 * S],
            [L.rNeck * 0.65, ventBaseY + 0.035 * S], [0, ventBaseY + 0.038 * S]
        ], 12));
        animGroup.add(makeMesh('alembic_vent_escape_valve', ventPlateGeo, matBrass));
        ventPlateGeo.dispose();

        // Left and Right auxiliary ventilation gauges
        for (const side of [-1, 1]) {
            const gaugeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.035 * S, 0.035 * S, 0.022 * S, 0.006 * S, 1, 2.0));
            const gaugeMesh = makeMesh(`alembic_pressure_dial_${side > 0 ? 'r' : 'l'}`, gaugeBoxGeo, matBrass);
            gaugeMesh.position.set(side * L.rBase * 0.95, L.bodyH * 0.42, 0);
            animGroup.add(gaugeMesh);
            gaugeBoxGeo.dispose();
        }
    }

    addSocket('alchemy_interact', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'interactive_station' });
    addAutoCollider(animGroup, { name: 'col_alembic_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
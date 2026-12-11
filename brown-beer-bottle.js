// Asset: brown_beer_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Description: Stylized vinyl-chibi brown glass beer bottle with metal cap, liquid contents, and paper label.

export const meta = {
    id: 'brown_beer_bottle',
    name: 'Brown Beer Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['bottle', 'beer', 'glass', 'loot', 'pickup', 'tavern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.75 },
    parameters: {
        brewType: { type: 'select', group: 'style', default: 'lager', options: ['lager', 'stout', 'ale'] },
        labelColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.82, min: 0.50, max: 0.95, step: 0.05 },
        hasLabel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tavern Lager Bottle', values: { brewType: 'lager', labelColor: '', fillRatio: 0.82, hasLabel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Stubby Bottle', values: { brewType: 'ale', labelColor: '', fillRatio: 0.70, hasLabel: true, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Stout Bottle', values: { brewType: 'stout', labelColor: '', fillRatio: 0.90, hasLabel: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glowing Tavern Draft', values: { brewType: 'lager', labelColor: '#FF9E2C', fillRatio: 0.85, hasLabel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Unlabelled Bottle', values: { brewType: 'stout', labelColor: '', fillRatio: 0.75, hasLabel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_elixir_flask', 'wooden_beer_keg'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options
    const brewType = pick(options.brewType, ['lager', 'stout', 'ale'], 'lager');
    const labelColor = typeof options.labelColor === 'string' ? options.labelColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.50, 0.95, 0.82);
    const hasLabel = options.hasLabel !== undefined ? Boolean(options.hasLabel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ brewType, labelColor, fillRatio, hasLabel, nightMode, scale: S });

    // Archetype palette variables
    const BREW_PALETTES = {
        lager: { liquid: '#D4A24C', foam: '#FFF6E5', label: '#2E6F40' }, // Golden brew, green label
        stout: { liquid: '#3A281E', foam: '#E2C285', label: '#C93B4B' }, // Dark brew, red label
        ale: { liquid: '#9C6B3F', foam: '#EEF5FB', label: '#2F6FD6' }    // Amber brew, blue label
    };
    const pal = BREW_PALETTES[brewType] || BREW_PALETTES.lager;
    const labHex = resolveHex(labelColor, pal.label);

    // Height & profile dimensions
    const L = strictLayout({
        S,
        rBase: 0.075 * S,
        rBody: 0.082 * S,
        rNeck: 0.024 * S,
        rRim: 0.028 * S,
        bodyH: 0.20 * S,
        neckH: 0.12 * S,
        totH: 0.32 * S
    });

    // PBR Roughness & Metalness setup
    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: '#3E2510', // Authentic brown beer bottle glass
        roughness: 0.12,
        metalness: 0.15,
        transparent: true,
        opacity: 0.85,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matLiquid = makeMat('mat_bottle_liquid', 'emissive_core', {
        color: pal.liquid,
        roughness: 0.15,
        metalness: 0.05,
        emissive: pal.liquid,
        emissiveIntensity: nightMode ? 1.20 : 0.15,
        dayEmissive: pal.liquid,
        dayEmissiveIntensity: 0.15,
        nightEmissive: pal.liquid,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });

    const matFoam = makeMat('mat_bottle_foam', 'cloth_accent', {
        color: pal.foam,
        roughness: 0.75,
        metalness: 0.02
    });

    const matLabel = makeMat('mat_bottle_label', 'primary_surface', {
        color: labHex,
        roughness: 0.62,
        metalness: 0.03
    });

    const matCap = makeMat('mat_bottle_cap', 'metal_hardware', {
        color: '#B8C4D0', // Silver metal crown cap
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = BREW_PALETTES[applied.brewType] || BREW_PALETTES.lager;
        const g = rHex(applied.labelColor, p.label);
        if (matByName.mat_bottle_liquid) {
            matByName.mat_bottle_liquid.color.set(p.liquid);
            setDayEmissive(matByName.mat_bottle_liquid, p.liquid, 0.15);
            setNightEmissive(matByName.mat_bottle_liquid, p.liquid, 1.20);
        }
        if (matByName.mat_bottle_foam) {
            matByName.mat_bottle_foam.color.set(p.foam);
        }
        if (matByName.mat_bottle_label) {
            matByName.mat_bottle_label.color.set(g);
        }
    });

    // 1. Exterior Glass Shell
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.90, 0],
        [L.rBase, 0.008 * S],
        [L.rBody, 0.030 * S],
        [L.rBody, L.bodyH],
        [L.rNeck * 1.60, L.bodyH + L.neckH * 0.35],
        [L.rNeck, L.bodyH + L.neckH * 0.75],
        [L.rNeck, L.totH - 0.012 * S],
        [L.rRim, L.totH - 0.008 * S],
        [L.rRim, L.totH],
        [L.rRim * 0.82, L.totH],
        [L.rNeck * 0.85, L.totH - 0.010 * S],
        [L.rNeck * 0.85, 0.010 * S],
        [0, 0.008 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('beer_bottle_glass_hull', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Liquid Contents
    const liqTopY = 0.012 * S + (L.totH - 0.040 * S) * fillRatio;
    const bodyLimitH = L.bodyH;
    const isUpInNeck = liqTopY > bodyLimitH;

    const evalLiquidR = (y) => {
        if (y <= bodyLimitH) return L.rBody * 0.90;
        const u = (y - bodyLimitH) / (L.neckH * 0.75);
        return (L.rBody * 0.90) - (L.rBody * 0.90 - L.rNeck * 0.90) * Math.sin(Math.min(1, u) * Math.PI * 0.5);
    };

    const liqPts = [[0, 0.012 * S], [L.rBase * 0.85, 0.012 * S], [L.rBody * 0.90, 0.030 * S]];
    if (isUpInNeck) {
        liqPts.push([L.rBody * 0.90, bodyLimitH]);
        liqPts.push([evalLiquidR(liqTopY) * 0.95, liqTopY - 0.008 * S]);
        liqPts.push([0, liqTopY - 0.008 * S]);
    } else {
        liqPts.push([L.rBody * 0.90, liqTopY - 0.008 * S]);
        liqPts.push([0, liqTopY - 0.008 * S]);
    }

    const liqGeo = makeLatheProfile(liqPts, 16);
    animGroup.add(markNamedPart(makeMesh('beer_bottle_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    // 3. Foam / Head of the Beer
    const foamGeo = makeLatheProfile([
        [0, liqTopY - 0.009 * S],
        [evalLiquidR(liqTopY) * 0.96, liqTopY - 0.009 * S],
        [evalLiquidR(liqTopY + 0.010 * S) * 0.96, liqTopY],
        [evalLiquidR(liqTopY + 0.010 * S) * 0.80, liqTopY + 0.010 * S],
        [0, liqTopY + 0.008 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('beer_bottle_foam', foamGeo, matFoam, false)));
    foamGeo.dispose();

    // 4. Outer Paper Label
    if (hasLabel) {
        const labelStartH = L.bodyH * 0.22;
        const labelEndH = L.bodyH * 0.74;
        const labelGeo = makeLatheProfile([
            [L.rBody * 1.01, labelStartH],
            [L.rBody * 1.015, labelStartH + 0.004 * S],
            [L.rBody * 1.015, labelEndH - 0.004 * S],
            [L.rBody * 1.01, labelEndH]
        ], 16);
        animGroup.add(makeMesh('beer_bottle_paper_label', labelGeo, matLabel));
        labelGeo.dispose();

        // High contrast trim line on the label
        const trimGeo = makeLatheProfile([
            [L.rBody * 1.02, labelStartH + 0.010 * S],
            [L.rBody * 1.022, labelStartH + 0.016 * S],
            [L.rBody * 1.022, labelStartH + 0.020 * S],
            [L.rBody * 1.02, labelStartH + 0.022 * S]
        ], 16);
        animGroup.add(makeMesh('beer_bottle_label_trim', trimGeo, matCap));
        trimGeo.dispose();
    }

    // 5. Crown Cap (Chunky metal cap with crimped edge details)
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRim * 0.75, L.totH],
        [L.rRim * 1.08, L.totH],
        [L.rRim * 1.08, L.totH + 0.008 * S],
        [L.rRim * 0.60, L.totH + 0.014 * S],
        [0, L.totH + 0.014 * S]
    ], 12));
    animGroup.add(makeMesh('beer_bottle_crown_cap', capGeo, matCap));
    capGeo.dispose();

    // Crimped ridges on the crown cap
    const crimpGeo = new THREE.BoxGeometry(0.006 * S, 0.010 * S, 0.003 * S);
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const crimp = makeMesh(`beer_bottle_cap_crimp_${i + 1}`, crimpGeo, matCap);
        crimp.position.set(Math.cos(a) * L.rRim * 1.04, L.totH + 0.004 * S, Math.sin(a) * L.rRim * 1.04);
        crimp.rotation.y = -a;
        crimp.rotation.z = 0.08;
        animGroup.add(crimp);
    }
    crimpGeo.dispose();

    // 6. Condensation Bubbles (Detail on outer glass surface)
    const dropGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const [di, dx, dy, dz, ds] of [
        [1, 0.065, 0.08, 0.038, 1.0],
        [2, -0.054, 0.16, -0.052, 0.85],
        [3, -0.028, 0.24, 0.070, 0.70],
        [4, 0.045, 0.14, -0.055, 0.90],
        [5, 0.022, 0.26, 0.015, 0.65]
    ]) {
        const drop = makeMesh(`beer_bottle_glass_drop_${di}`, dropGeo, matGlass, false);
        drop.position.set(dx * S, L.bodyH * dy, dz * S);
        drop.scale.set(ds, ds, ds * 0.42); // Stylized droplet shape
        animGroup.add(drop);
    }
    dropGeo.dispose();

    // Affordances & Sockets
    addSocket('pickup_center', animGroup, [0, L.totH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bottle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
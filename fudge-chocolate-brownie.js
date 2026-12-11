// Asset: fudge_chocolate_brownie | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'fudge_chocolate_brownie',
    name: 'Fudge Chocolate Brownie',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['brownie', 'chocolate', 'fudge', 'cake', 'food', 'dessert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        brownieStyle: { type: 'select', group: 'style', default: 'fudge_dark', options: ['fudge_dark', 'double_choc', 'white_swirl'] },
        plateColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.4, step: 0.1 },
        hasNuts: { type: 'boolean', group: 'structure', default: true },
        hasChocolateChips: { type: 'boolean', group: 'structure', default: true },
        glisteningState: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chunky Fudge Brownie', values: { brownieStyle: 'fudge_dark', plateColor: '', stackHeight: 1.0, hasNuts: true, hasChocolateChips: true, glisteningState: false, scale: 1.0 } },
        compact_min: { label: 'Single Fudge Bite', values: { brownieStyle: 'double_choc', plateColor: '', stackHeight: 0.8, hasNuts: false, hasChocolateChips: true, glisteningState: false, scale: 0.85 } },
        grand_max: { label: 'Grand Brownie Tower', values: { brownieStyle: 'fudge_dark', plateColor: '#FF8A80', stackHeight: 1.4, hasNuts: true, hasChocolateChips: true, glisteningState: true, scale: 1.20 } },
        night_or_state: { label: 'Glistening Golden Drizzle', values: { brownieStyle: 'white_swirl', plateColor: '#00E5FF', stackHeight: 1.0, hasNuts: true, hasChocolateChips: false, glisteningState: true, scale: 1.0 } },
        alt_silhouette: { label: 'Double Nut Swirl', values: { brownieStyle: 'white_swirl', plateColor: '#FFF6E5', stackHeight: 1.2, hasNuts: true, hasChocolateChips: true, glisteningState: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_mug_cocoa', 'candy_gingerbread_house', 'golden_elixir_flask', 'cozy_wooden_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const brownieStyle = pick(options.brownieStyle, ['fudge_dark', 'double_choc', 'white_swirl'], 'fudge_dark');
    const plateColor = typeof options.plateColor === 'string' ? options.plateColor.trim() : '';
    const stackHeight = clamp(options.stackHeight, 0.8, 1.4, 1.0);
    const hasNuts = options.hasNuts !== undefined ? Boolean(options.hasNuts) : true;
    const hasChocolateChips = options.hasChocolateChips !== undefined ? Boolean(options.hasChocolateChips) : true;
    const glisteningState = Boolean(options.glisteningState);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ brownieStyle, plateColor, stackHeight, hasNuts, hasChocolateChips, glisteningState, scale: S });

    const STYLE_PALETTES = {
        fudge_dark: { mainChoc: '#3d2516', topGlaze: '#2b180d', nutTint: '#e2c285', chipTint: '#1c0f08' },
        double_choc: { mainChoc: '#301c10', topGlaze: '#1c0f08', nutTint: '#eeefeb', chipTint: '#FF8A80' },
        white_swirl: { mainChoc: '#442817', topGlaze: '#FFF6E5', nutTint: '#d4a24c', chipTint: '#2b180d' }
    };
    const pal = STYLE_PALETTES[brownieStyle] || STYLE_PALETTES.fudge_dark;
    const pColor = resolveHex(plateColor, '#EEF5FB');

    const L = strictLayout({
        S,
        plateR: 0.16 * S,
        plateH: 0.016 * S,
        cakeW: 0.11 * S,
        cakeH: 0.045 * S * stackHeight,
        cakeD: 0.11 * S
    });

    const matPlate = makeMat('mat_brownie_plate', 'primary_surface', { color: pColor, roughness: 0.12, metalness: 0.02, surfaceFinish: 'glossy' });
    const matCake = makeMat('mat_brownie_base', 'wood_natural', { color: pal.mainChoc, roughness: 0.88, metalness: 0.01, microKind: 'cork' });
    const matGlaze = makeMat('mat_brownie_glaze', 'primary_surface', {
        color: pal.topGlaze, roughness: glisteningState ? 0.15 : 0.35, metalness: 0.05,
        emissive: glisteningState ? pal.topGlaze : '#000000', emissiveIntensity: glisteningState ? 0.45 : 0.0,
        dayEmissive: glisteningState ? pal.topGlaze : '#000000', dayEmissiveIntensity: glisteningState ? 0.30 : 0.0,
        nightEmissive: glisteningState ? pal.topGlaze : '#000000', nightEmissiveIntensity: glisteningState ? 0.70 : 0.0
    });
    const matNut = makeMat('mat_brownie_nut', 'wood_natural', { color: pal.nutTint, roughness: 0.72, metalness: 0.0, microKind: 'bark' });
    const matChip = makeMat('mat_brownie_chip', 'primary_surface', { color: pal.chipTint, roughness: 0.22, metalness: 0.04, surfaceFinish: 'satin' });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const stylePal = STYLE_PALETTES[applied.brownieStyle] || STYLE_PALETTES.fudge_dark;
        const finalPlateHex = rHex(applied.plateColor, '#EEF5FB');

        if (matByName.mat_brownie_plate) matByName.mat_brownie_plate.color.set(finalPlateHex);
        if (matByName.mat_brownie_base) matByName.mat_brownie_base.color.set(stylePal.mainChoc);
        if (matByName.mat_brownie_glaze) {
            matByName.mat_brownie_glaze.color.set(stylePal.topGlaze);
            matByName.mat_brownie_glaze.roughness = applied.glisteningState ? 0.15 : 0.35;
            
            const em = applied.glisteningState ? stylePal.topGlaze : '#000000';
            setDayEmissive(matByName.mat_brownie_glaze, em, applied.glisteningState ? 0.30 : 0.0);
            setNightEmissive(matByName.mat_brownie_glaze, em, applied.glisteningState ? 0.70 : 0.0);
        }
        if (matByName.mat_brownie_nut) matByName.mat_brownie_nut.color.set(stylePal.nutTint);
        if (matByName.mat_brownie_chip) matByName.mat_brownie_chip.color.set(stylePal.chipTint);
    });

    const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.plateR * 0.52, 0], [L.plateR * 0.92, L.plateH * 0.15],
        [L.plateR, L.plateH * 0.65], [L.plateR, L.plateH], [L.plateR * 0.94, L.plateH * 0.88],
        [L.plateR * 0.80, L.plateH * 0.42], [L.plateR * 0.42, L.plateH * 0.35], [0, L.plateH * 0.35]
    ], 24));
    animGroup.add(makeMesh('plate_base', plateGeo, matPlate));
    plateGeo.dispose();

    const cakeY = L.plateH * 0.35;
    const brownieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cakeW, L.cakeH, L.cakeD, 0.008 * S, { segments: 2, smoothness: 2.15 }));
    const brownieMesh = makeMesh('brownie_cake_base', brownieGeo, matCake);
    brownieMesh.position.set(0, cakeY + L.cakeH * 0.5, 0);
    animGroup.add(markNamedPart(brownieMesh));
    brownieGeo.dispose();

    const glazeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cakeW * 0.98, 0.006 * S, L.cakeD * 0.98, 0.004 * S, { segments: 2, smoothness: 2.15 }));
    const glazeMesh = makeMesh('brownie_cake_glaze', glazeGeo, matGlaze);
    glazeMesh.position.set(0, cakeY + L.cakeH + 0.002 * S, 0);
    animGroup.add(glazeMesh);
    glazeGeo.dispose();

    if (hasNuts) {
        const nutGeo = new THREE.DodecahedronGeometry(0.007 * S);
        const nutPositions = [
            [-0.035, 0.038, 0.02],
            [0.028, 0.035, -0.032],
            [-0.015, 0.036, -0.025],
            [0.032, 0.037, 0.018],
            [-0.025, 0.034, -0.008]
        ];
        nutPositions.forEach((pos, i) => {
            const nut = makeMesh(`brownie_walnut_chunk_${i + 1}`, nutGeo, matNut);
            nut.position.set(pos[0] * S, cakeY + L.cakeH + 0.004 * S, pos[2] * S);
            nut.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
            animGroup.add(nut);
        });
        nutGeo.dispose();
    }

    if (hasChocolateChips) {
        const chipGeo = new THREE.ConeGeometry(0.006 * S, 0.008 * S, 5);
        chipGeo.rotateX(Math.PI * 0.5);
        const chipPositions = [
            [0.012, 0.036, 0.032],
            [-0.028, 0.038, 0.028],
            [0.024, 0.035, -0.012],
            [-0.012, 0.037, -0.035],
            [0.0, 0.034, 0.0]
        ];
        chipPositions.forEach((pos, i) => {
            const chip = makeMesh(`brownie_choc_chip_${i + 1}`, chipGeo, matChip);
            chip.position.set(pos[0] * S, cakeY + L.cakeH + 0.004 * S, pos[2] * S);
            chip.rotation.set(-Math.PI * 0.45, Math.random() * Math.PI, 0);
            animGroup.add(chip);
        });
        chipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, cakeY + L.cakeH * 0.6, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_brownie_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
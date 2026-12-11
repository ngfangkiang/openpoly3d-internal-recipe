// Asset: wooden_skis | Pack: holiday | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_skis',
    name: 'Wooden Skis',
    pack: 'holiday',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'wearable_gear'],
    sceneTags: ['skis', 'wooden', 'snow', 'winter', 'holiday', 'equipment', 'sports', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        woodType: { type: 'select', group: 'style', default: 'vintage_pine', options: ['vintage_pine', 'dark_oak', 'painted_red'] },
        skiLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasLeatherStraps: { type: 'boolean', group: 'structure', default: true },
        hasMetalTips: { type: 'boolean', group: 'structure', default: true },
        snowyState: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vintage Pine Skis', values: { woodType: 'vintage_pine', skiLength: 1.0, hasLeatherStraps: true, hasMetalTips: true, snowyState: false, scale: 1.0 } },
        compact_min: { label: 'Junior Slopes', values: { woodType: 'painted_red', skiLength: 0.8, hasLeatherStraps: false, hasMetalTips: true, snowyState: false, scale: 0.80 } },
        grand_max: { label: 'Nordic Explorer', values: { woodType: 'dark_oak', skiLength: 1.2, hasLeatherStraps: true, hasMetalTips: true, snowyState: true, scale: 1.20 } },
        night_or_state: { label: 'Powder-Dusted Pine', values: { woodType: 'vintage_pine', skiLength: 1.0, hasLeatherStraps: true, hasMetalTips: false, snowyState: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Carvers', values: { woodType: 'painted_red', skiLength: 1.1, hasLeatherStraps: true, hasMetalTips: true, snowyState: false, scale: 1.05 } }
    },
    relatedAssets: ['nordic_ski_poles', 'winter_beanie_cap', 'cozy_fireplace_hearth', 'snowy_pine_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodType = pick(options.woodType, ['vintage_pine', 'dark_oak', 'painted_red'], 'vintage_pine');
    const skiLength = clamp(options.skiLength, 0.8, 1.25, 1.0);
    const hasLeatherStraps = options.hasLeatherStraps !== undefined ? Boolean(options.hasLeatherStraps) : true;
    const hasMetalTips = options.hasMetalTips !== undefined ? Boolean(options.hasMetalTips) : true;
    const snowyState = Boolean(options.snowyState);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ woodType, skiLength, hasLeatherStraps, hasMetalTips, snowyState, scale: S });

    const WOOD_PALETTES = {
        vintage_pine: { base: '#9C6B3F', grain: '#7C532E', bindings: '#D4A24C' },
        dark_oak: { base: '#5C3E21', grain: '#3E2914', bindings: '#8E99A8' },
        painted_red: { base: '#C93B4B', grain: '#9C2532', bindings: '#D4A24C' }
    };
    const activePal = WOOD_PALETTES[woodType] || WOOD_PALETTES.vintage_pine;

    const L = strictLayout({
        S,
        skiW: 0.052 * S,
        skiT: 0.012 * S,
        skiL: 0.85 * S * skiLength,
        gapW: 0.076 * S
    });

    const matWood = makeMat('mat_ski_wood', 'wood_natural', { color: activePal.base, roughness: 0.76, metalness: 0.02 });
    const matGrain = makeMat('mat_ski_grain', 'secondary_trim', { color: activePal.grain, roughness: 0.82, metalness: 0.01 });
    const matMetal = makeMat('mat_ski_metal', 'metal_hardware', { color: activePal.bindings, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.85 });
    const matLeather = makeMat('mat_ski_leather', 'cloth_accent', { color: '#5A3A22', roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matSnow = makeMat('mat_ski_snow', 'primary_surface', { color: '#EEF5FB', roughness: 0.90, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName }) => {
        const pal = WOOD_PALETTES[applied.woodType] || WOOD_PALETTES.vintage_pine;
        if (matByName.mat_ski_wood) matByName.mat_ski_wood.color.set(pal.base);
        if (matByName.mat_ski_grain) matByName.mat_ski_grain.color.set(pal.grain);
        if (matByName.mat_ski_metal) matByName.mat_ski_metal.color.set(pal.bindings);
    });

    const makeSingleSkiGroup = (isLeft) => {
        const sideMult = isLeft ? -1 : 1;
        const xOffset = (L.gapW * 0.5) * sideMult;
        
        const skiGrp = new THREE.Group();
        skiGrp.name = `ski_group_${isLeft ? 'L' : 'R'}`;
        skiGrp.position.set(xOffset, 0, 0);

        const segments = 12;
        const pts = [];
        const flatLen = L.skiL * 0.72;
        const curveLen = L.skiL * 0.28;

        for (let i = 0; i <= segments; i++) {
            const ratio = i / segments;
            const z = -L.skiL * 0.45 + ratio * L.skiL;
            let y = 0;
            if (z > flatLen * 0.5) {
                const curveRatio = (z - flatLen * 0.5) / curveLen;
                y = 0.09 * S * Math.pow(curveRatio, 2.2);
            }
            pts.push([0, y + L.skiT * 0.5, z]);
        }

        const boardGeo = makeTaperedTube(pts, L.skiW, 6, 2, { profile: 'strap' });
        const boardMesh = makeMesh('ski_board', boardGeo, matWood);
        skiGrp.add(boardMesh);

        const noseRibbonGeo = makeRoundedBox(L.skiW * 1.08, 0.008 * S, 0.038 * S, 0.003 * S, 1, 2);
        const noseMesh = makeMesh('ski_nose_band', noseRibbonGeo, matGrain);
        const lastPt = pts[pts.length - 1];
        noseMesh.position.set(0, lastPt[1] + 0.004 * S, lastPt[2] - 0.01 * S);
        noseMesh.rotation.x = -0.35;
        skiGrp.add(noseMesh);

        const stripeGeo = makeRoundedBox(L.skiW * 0.42, L.skiT * 1.15, L.skiL * 0.88, 0.002 * S, 1, 2);
        const stripeMesh = makeMesh('ski_racing_stripe', stripeGeo, matGrain);
        stripeMesh.position.set(0, L.skiT * 0.1, 0);
        skiGrp.add(stripeMesh);

        const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skiW * 0.94, 0.016 * S, 0.16 * S, 0.004 * S, 1, 2));
        const footPlate = makeMesh('ski_binding_plate', footPlateGeo, matMetal);
        footPlate.position.set(0, L.skiT * 0.5 + 0.008 * S, -0.04 * S);
        skiGrp.add(footPlate);

        const heelPieceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skiW * 0.84, 0.024 * S, 0.046 * S, 0.003 * S, 1, 2));
        const heelPiece = makeMesh('ski_heel_binding', heelPieceGeo, matMetal);
        heelPiece.position.set(0, L.skiT * 0.5 + 0.022 * S, -0.10 * S);
        skiGrp.add(heelPiece);

        const toePieceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skiW * 0.84, 0.022 * S, 0.038 * S, 0.003 * S, 1, 2));
        const toePiece = makeMesh('ski_toe_binding', toePieceGeo, matMetal);
        toePiece.position.set(0, L.skiT * 0.5 + 0.020 * S, 0.02 * S);
        skiGrp.add(toePiece);

        if (hasMetalTips) {
            const protectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skiW * 1.12, L.skiT * 2.2, 0.018 * S, 0.002 * S, 1, 2));
            const tipMetal = makeMesh('ski_tip_protector', protectorGeo, matMetal);
            tipMetal.position.set(0, lastPt[1] + 0.004 * S, lastPt[2] + 0.008 * S);
            tipMetal.rotation.x = -0.38;
            skiGrp.add(tipMetal);

            const tailMetal = makeMesh('ski_tail_protector', protectorGeo, matMetal);
            tailMetal.position.set(0, L.skiT * 0.5, -L.skiL * 0.45 - 0.004 * S);
            skiGrp.add(tailMetal);
        }

        if (hasLeatherStraps) {
            const strapLoopGeo = makeTaperedTube([
                [-L.skiW * 0.48, L.skiT * 0.5 + 0.008 * S, -0.04 * S],
                [-L.skiW * 0.35, L.skiT * 0.5 + 0.076 * S, -0.04 * S],
                [0, L.skiT * 0.5 + 0.092 * S, -0.04 * S],
                [L.skiW * 0.35, L.skiT * 0.5 + 0.076 * S, -0.04 * S],
                [L.skiW * 0.48, L.skiT * 0.5 + 0.008 * S, -0.04 * S]
            ], 0.008 * S, 6, 2, { profile: 'strap' });

            const strapMesh = makeMesh('ski_leather_strap', strapLoopGeo, matLeather);
            skiGrp.add(strapMesh);

            const buckleGeo = makeRoundedBox(0.012 * S, 0.018 * S, 0.016 * S, 0.002 * S, 1, 2);
            const buckle = makeMesh('ski_strap_buckle', buckleGeo, matMetal);
            buckle.position.set(L.skiW * 0.38, L.skiT * 0.5 + 0.065 * S, -0.04 * S);
            skiGrp.add(buckle);
        }

        if (snowyState) {
            const snowGeo = makeRoundedBox(L.skiW * 0.85, 0.008 * S, L.skiL * 0.28, 0.003 * S, 1, 2);
            const snowPatch = makeMesh('ski_snow_drift', snowGeo, matSnow);
            snowPatch.position.set(0, L.skiT * 0.5 + 0.005 * S, L.skiL * 0.12);
            skiGrp.add(snowPatch);
        }

        return skiGrp;
    };

    const leftSki = makeSingleSkiGroup(true);
    const rightSki = makeSingleSkiGroup(false);

    animGroup.add(markNamedPart(leftSki));
    animGroup.add(markNamedPart(rightSki));

    const poleBasePtsL = [[-L.gapW * 0.85, 0.02 * S, -0.15 * S], [-L.gapW * 1.05, 0.36 * S, -0.06 * S]];
    const poleTubeL = makeTaperedTube(poleBasePtsL, 0.008 * S, 8, 2, { profile: 'clean' });
    const poleMeshL = makeMesh('vintage_ski_pole_L', poleTubeL, matWood);
    animGroup.add(poleMeshL);

    const poleBasePtsR = [[L.gapW * 0.85, 0.02 * S, -0.15 * S], [L.gapW * 1.05, 0.36 * S, -0.06 * S]];
    const poleTubeR = makeTaperedTube(poleBasePtsR, 0.008 * S, 8, 2, { profile: 'clean' });
    const poleMeshR = makeMesh('vintage_ski_pole_R', poleTubeR, matWood);
    animGroup.add(poleMeshR);

    const ringGeo = makeTaperedTube([
        [-0.038 * S, 0, 0],
        [0, 0, -0.038 * S],
        [0.038 * S, 0, 0],
        [0, 0, 0.038 * S],
        [-0.038 * S, 0, 0]
    ], 0.004 * S, 6, 2, { profile: 'clean' });

    const ringL = makeMesh('ski_pole_ring_L', ringGeo, matLeather);
    ringL.position.set(-L.gapW * 0.87, 0.05 * S, -0.14 * S);
    ringL.rotation.x = 0.12;
    animGroup.add(ringL);

    const ringR = makeMesh('ski_pole_ring_R', ringGeo, matLeather);
    ringR.position.set(L.gapW * 0.87, 0.05 * S, -0.14 * S);
    ringR.rotation.x = 0.12;
    animGroup.add(ringR);

    addSocket('pickup_center', animGroup, [0, 0.08 * S, -0.04 * S], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_skis_main', type: 'box', size: [L.gapW * 2.2, 0.18 * S, L.skiL * 1.05], parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-center', rigMetrics: {}
    });
}